// Host-side source snapshot for the SYNC drawer: reads this Space's own
// source files (an explicit allowlist — code and config only, never
// app.db, blobs, audits, node_modules, build output, or any secret file)
// so Riss or Dayne themselves can download a source-only zip, and so the
// drawer can label the snapshot honestly (dated, file count, size).
//
// The root is pinned to this Space's slug: the action passes ctx.spaceDir
// and the handler refuses anything that does not end with the slug, then
// only ever reads the allowlisted relative paths under it.

import { readdir, readFile, stat } from "node:fs/promises";
import { join, sep } from "node:path";
import { definePrivilegedContracts, definePrivilegedHandlers, z } from "@hatch/space-sdk";

const SPACE_SLUG = "revolving-hearts-bird-construction";

// The contract argument is copied verbatim into the generated descriptor
// module (only `z` is in scope there), so the schemas must be
// self-contained.
export const contracts = definePrivilegedContracts({
  readSourceSnapshot: {
    request: z.object({ spaceDir: z.string().min(1).max(1024) }),
    response: z.object({
      snapshotAt: z.string(),
      fileCount: z.number(),
      totalBytes: z.number(),
      files: z.array(z.string()),
    }),
    timeoutMs: 30000,
  },
  readSourceZip: {
    request: z.object({ spaceDir: z.string().min(1).max(1024) }),
    response: z.object({
      snapshotAt: z.string(),
      fileCount: z.number(),
      totalBytes: z.number(),
      zipBase64: z.string(),
    }),
    timeoutMs: 60000,
  },
});

/* Source-only allowlist: directories walked for code files, plus named
   root files. Everything else in the Space folder — database, blobs,
   audits, build output, harness state — is never read. */
const SOURCE_DIRS = ["client/src", "server/src", "drizzle"];
const SOURCE_FILES = [
  "space.json",
  "package.json",
  "bunfig.toml",
  "tsconfig.base.json",
  "client/index.html",
  "client/build.mjs",
  "client/tsconfig.json",
  "server/tsconfig.json",
  "DATA-PLAN.md",
  "CHANGELOG.md",
  "AGENTS.md",
  "drizzle/meta/_journal.json",
];
const SOURCE_EXTENSIONS = new Set([
  ".ts", ".tsx", ".css", ".html", ".json", ".sql", ".mjs", ".toml", ".md",
]);

type SourceFile = { path: string; bytes: Uint8Array; modifiedAt: Date };

function checkedRoot(spaceDir: string): string {
  const root = spaceDir.replace(/[/\\]+$/, "");
  if (!root.endsWith(`${sep}${SPACE_SLUG}`) && root !== SPACE_SLUG) {
    throw new Error("Source snapshot is only available for this Space itself.");
  }
  return root;
}

async function collectSourceFiles(spaceDir: string): Promise<SourceFile[]> {
  const root = checkedRoot(spaceDir);
  const relPaths: string[] = [...SOURCE_FILES];
  for (const dir of SOURCE_DIRS) {
    let entries;
    try {
      entries = await readdir(join(root, dir), { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      if (!entry.isFile()) continue;
      const dot = entry.name.lastIndexOf(".");
      const ext = dot >= 0 ? entry.name.slice(dot) : "";
      if (!SOURCE_EXTENSIONS.has(ext)) continue;
      if (entry.name.startsWith(".env") || /secret|credential/i.test(entry.name)) continue;
      relPaths.push(`${dir}/${entry.name}`);
    }
  }
  const files: SourceFile[] = [];
  for (const rel of [...new Set(relPaths)].sort()) {
    try {
      const [bytes, info] = await Promise.all([
        readFile(join(root, rel)),
        stat(join(root, rel)),
      ]);
      files.push({ path: rel, bytes: new Uint8Array(bytes), modifiedAt: info.mtime });
    } catch {
      // A listed file that is not on disk is simply not in the snapshot.
    }
  }
  if (files.length === 0) {
    throw new Error("No source files could be read for this Space on this host.");
  }
  return files;
}

function snapshotMeta(files: SourceFile[]) {
  const newest = files.reduce(
    (max, f) => Math.max(max, f.modifiedAt.getTime()),
    0,
  );
  return {
    snapshotAt: new Date(newest).toISOString(),
    fileCount: files.length,
    totalBytes: files.reduce((sum, f) => sum + f.bytes.length, 0),
  };
}

/* Minimal ZIP writer (STORE, no compression) so the snapshot needs no
   extra dependency. Source is mostly text; the honest size is shown in
   the drawer either way. */
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc = (CRC_TABLE[(crc ^ byte) & 0xff] ?? 0) ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function dosDateTime(date: Date): { time: number; day: number } {
  const year = Math.max(1980, date.getFullYear());
  return {
    time:
      (date.getHours() << 11) |
      (date.getMinutes() << 5) |
      Math.floor(date.getSeconds() / 2),
    day:
      ((year - 1980) << 9) |
      ((date.getMonth() + 1) << 5) |
      date.getDate(),
  };
}

function buildZip(files: SourceFile[]): Uint8Array {
  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let offset = 0;
  for (const file of files) {
    const name = encoder.encode(`${SPACE_SLUG}/${file.path}`);
    const crc = crc32(file.bytes);
    const { time, day } = dosDateTime(file.modifiedAt);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(6, 0x0800, true); // UTF-8 names
    local.setUint16(8, 0, true); // STORE
    local.setUint16(10, time, true);
    local.setUint16(12, day, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, file.bytes.length, true);
    local.setUint32(22, file.bytes.length, true);
    local.setUint16(26, name.length, true);
    local.setUint16(28, 0, true);
    chunks.push(new Uint8Array(local.buffer), name, file.bytes);

    const entry = new DataView(new ArrayBuffer(46));
    entry.setUint32(0, 0x02014b50, true);
    entry.setUint16(4, 20, true);
    entry.setUint16(6, 20, true);
    entry.setUint16(8, 0x0800, true);
    entry.setUint16(10, 0, true);
    entry.setUint16(12, time, true);
    entry.setUint16(14, day, true);
    entry.setUint32(16, crc, true);
    entry.setUint32(20, file.bytes.length, true);
    entry.setUint32(24, file.bytes.length, true);
    entry.setUint16(28, name.length, true);
    entry.setUint32(42, offset, true);
    central.push(new Uint8Array(entry.buffer), name);

    offset += 30 + name.length + file.bytes.length;
  }
  const centralSize = central.reduce((sum, c) => sum + c.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, centralSize, true);
  end.setUint32(16, offset, true);
  const all = [...chunks, ...central, new Uint8Array(end.buffer)];
  const zip = new Uint8Array(all.reduce((sum, c) => sum + c.length, 0));
  let at = 0;
  for (const chunk of all) {
    zip.set(chunk, at);
    at += chunk.length;
  }
  return zip;
}

function toBase64(bytes: Uint8Array): string {
  let binary = "";
  const step = 0x8000;
  for (let i = 0; i < bytes.length; i += step) {
    binary += String.fromCharCode(...bytes.subarray(i, i + step));
  }
  return btoa(binary);
}

export const handlers = definePrivilegedHandlers(contracts, {
  async readSourceSnapshot(args) {
    const files = await collectSourceFiles(args.spaceDir);
    return { ...snapshotMeta(files), files: files.map((f) => f.path) };
  },
  async readSourceZip(args) {
    const files = await collectSourceFiles(args.spaceDir);
    return { ...snapshotMeta(files), zipBase64: toBase64(buildZip(files)) };
  },
});
