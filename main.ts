// The Funniest Thing Your Washing Machine Would Say — make.fun one-liner entry.
//
// A tiny program with one job: take the washing machine's line, make sure
// it is a well-formed single-line entry, and drop it into the output file
// the grader reads. Everything here uses only the Node standard library.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself. This exact wording is the whole entry, so it lives
// in exactly one place and every check below runs against this value.
// (Kept verbatim on purpose: the competition grades this line as-is.)
const LINE =
  "I spin at 1,400 rpm, swallow one sock a week, and yet somehow I'm the unreliable one in this relationship.";

// Longest an entry is allowed to be, measured in code points.
// The gate for this competition: /output/entry.txt, 1 to 280 characters.
const MAX_ENTRY_LENGTH = 280;

// Where the finished entry goes. The harness sets MAKEFUN_OUTPUT_DIR;
// fall back to /output/entry.txt when it does not.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// A line is only usable when it has real content, fits the length cap,
// stays on a single line — no embedded newlines or carriage returns —
// and carries no leading or trailing whitespace, so the graded text is
// exactly the line as written, nothing more.
function entryIsUsable(text: string): boolean {
  if (text.trim().length === 0) return false;
  if (text !== text.trim()) return false;
  if ([...text].length > MAX_ENTRY_LENGTH) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  return true;
}

// Bail out loudly instead of writing a bad entry.
function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  if (!entryIsUsable(LINE)) {
    fail("entry failed validation before writing");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, `${LINE}\n`, "utf8");

  // Read the file back and confirm what landed on disk is exactly the
  // line we meant to write — trailing newline aside.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  const roundTripped = written.replace(/\n$/, "");
  if (roundTripped !== LINE || !entryIsUsable(roundTripped)) {
    fail("written entry does not match the validated entry");
  }

  console.log(`entry written to ${OUTPUT_FILE}`);
}

main();
