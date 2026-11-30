/**
 * Book cover transport (book shelves — 2026-11-30).
 *
 * The My Books shelf (books.html) shows the author's real cover
 * artwork from images/books/book-N-cover.jpg. Those JPGs are binary,
 * and the repository's file-push channel is text-only, so the covers
 * travel through the repo as base64 text
 * (images/books/book-N-cover.jpg.b64) and are decoded back to the
 * exact original bytes here, before the test chain and the site
 * build run (see the "pretest" and "build" scripts in package.json).
 *
 * This shelf carries ONE book — Book 3, Credit the Simple Way (each
 * of Luders' books lives only on its own company's page). The decode
 * is verified: the cover's byte length and MD5 must match the table
 * below, or the build stops loudly instead of shipping a corrupted
 * cover. The step is idempotent — a cover already on disk with the
 * right checksum is left untouched.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const booksDir = join(root, "images", "books");

const COVERS = [
  { n: 3, bytes: 389941, md5: "e0d73d9aa7dd428fec2e95b01f09774a" },
];

function md5(buf) {
  return createHash("md5").update(buf).digest("hex");
}

let failures = 0;
for (const cover of COVERS) {
  const target = join(booksDir, `book-${cover.n}-cover.jpg`);
  if (existsSync(target)) {
    const existing = readFileSync(target);
    if (existing.length === cover.bytes && md5(existing) === cover.md5) {
      continue; // already the exact original bytes
    }
  }
  const b64Path = `${target}.b64`;
  if (!existsSync(b64Path)) {
    console.error(`decode-book-covers: missing ${b64Path}`);
    failures += 1;
    continue;
  }
  const decoded = Buffer.from(readFileSync(b64Path, "utf8"), "base64");
  if (decoded.length !== cover.bytes || md5(decoded) !== cover.md5) {
    console.error(
      `decode-book-covers: checksum mismatch for book ${cover.n} ` +
        `(got ${decoded.length} bytes, md5 ${md5(decoded)})`,
    );
    failures += 1;
    continue;
  }
  writeFileSync(target, decoded);
  console.log(
    `decode-book-covers: wrote book-${cover.n}-cover.jpg (${decoded.length} bytes, md5 verified)`,
  );
}

if (failures > 0) {
  console.error(`decode-book-covers: ${failures} cover(s) failed — stopping.`);
  process.exit(1);
}
