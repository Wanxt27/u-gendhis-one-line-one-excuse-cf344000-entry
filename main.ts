// One Line, One Excuse — entry program.
//
// Writes a single funny sentence to /output/entry.txt: the studio's excuse
// for delaying its biggest game again. The in-game sun set in March, nobody
// can find the switch, and the entire final act is still waiting for
// morning. One line, 146 characters, plus a trailing newline.
//
// Deterministic: every run writes the exact same bytes. The program never
// deletes the output directory itself, only its known file, and it verifies
// the written bytes by reading them back.

import { readFileSync, rmSync, mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const LINE =
  "We delayed the game again because the in-game sun set in March, nobody can find the switch, and the entire final act is still waiting for morning.";

const EXPECTED_CHARS = 146;
const EXPECTED_BYTES = 147;
const EXPECTED_SHA256 =
  "b959484f8976217eff6d700bd8d37b0ffbf9bf4894e352cb10f1568d08e69061";

function fail(message: string): never {
  throw new Error(message);
}

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");

  // The excuse itself must already satisfy the gate before we write it.
  if (LINE.length !== EXPECTED_CHARS) {
    fail(`entry line is ${LINE.length} chars, expected ${EXPECTED_CHARS}`);
  }
  if (LINE.trim().length === 0) fail("entry line is only whitespace");
  if (LINE.includes("\n")) fail("entry line must be a single line");
  if (LINE !== LINE.trim()) {
    fail("entry line must not start or end with a space");
  }
  if (LINE.length < 1 || LINE.length > 200) {
    fail(`entry line is ${LINE.length} chars, outside the 1-200 gate`);
  }
  if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
    fail("entry line must be exactly one sentence ending in a period");
  }

  mkdirSync(outDir, { recursive: true });
  // Remove only the known output file, never the output directory.
  rmSync(outFile, { force: true });

  const text = LINE + "\n";
  writeFileSync(outFile, text, "utf-8");

  // Verify by read-back: exact bytes, length, and hash.
  const written = readFileSync(outFile, "utf-8");
  const bytes = Buffer.byteLength(written, "utf-8");
  if (bytes !== EXPECTED_BYTES) {
    fail(`entry.txt is ${bytes} bytes, expected ${EXPECTED_BYTES}`);
  }
  const hash = createHash("sha256").update(written, "utf-8").digest("hex");
  if (hash !== EXPECTED_SHA256) {
    fail(`entry.txt sha256 ${hash} does not match the pinned value`);
  }
  if (written !== text) fail("entry.txt read-back does not match the line");
  const lines = written.split("\n");
  if (lines.length !== 2 || lines[1] !== "") {
    fail("entry.txt must be exactly one line with exactly one trailing newline");
  }
  if (lines[0].length !== EXPECTED_CHARS) {
    fail(`entry.txt line is ${lines[0].length} chars, expected ${EXPECTED_CHARS}`);
  }
  console.log(`wrote ${outFile} (${EXPECTED_CHARS} chars, sha256 ${hash})`);
}

main();
