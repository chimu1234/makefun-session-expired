// "Your Session Has Expired: The One-Line Version That Hurts"
// Writes exactly one line (149 chars, 151 bytes) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output). Writes ONLY to the output dir, never into the repo dir.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Your session expired at 12:00:00, the second you clicked Save. Please log in again — your work is gone, but the login screen remembers you perfectly.";

// Gate: 1-199 characters, exactly one line, UTF-8, not only whitespace.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 199) {
  throw new Error(`entry is ${charCount} chars, must be 1-199`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
const byteCount = Buffer.byteLength(ENTRY, "utf8");
if (byteCount > 199) {
  throw new Error(`entry is ${byteCount} bytes, must be at most 199`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Verify after write: re-read the file and check byte length and content
// match the entry exactly, with no trailing newline added.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("verify failed: entry.txt content does not match entry");
}
if (Buffer.byteLength(written, "utf8") !== byteCount) {
  throw new Error("verify failed: entry.txt byte length mismatch");
}
console.log(`verified ${outPath}: content and byte length match`);
console.log(`wrote ${charCount} chars (${byteCount} bytes) to ${outPath}`);
