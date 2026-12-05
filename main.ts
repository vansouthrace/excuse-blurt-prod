// The Excuse You Blurt Out After Wiping Production
// One line (<=140 chars): the excuse a developer blurts the instant the
// production database is gone. Writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Wait — undo! Ctrl+Z, Ctrl+Z, Ctrl+Z — why isn't it working? Oh. Oh no. This isn't a text editor.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

// The sealed gate only accepts 1–140 characters, a single line, not blank.
// Fail loudly instead of writing an entry that could never score.
if (ENTRY.length === 0 || ENTRY.length > 140 || ENTRY.includes("\n")) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-140, single line`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
