import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One deterministic line: Scorpio's intensity studies a diff for an
// hour, approves it — and meets the bug again later that night, in the
// shower at 11 p.m., where every escaped bug eventually confesses.
const entry =
  "Scorpio: intensity serves you well; you will study the diff for an hour, approve it, and meet the bug again in the shower at 11 p.m.";

// Fail loudly rather than write an entry the gate refuses: the scorer
// wants UTF-8 text of 1–159 characters, not only whitespace, one line.
const charCount = [...entry].length;
if (
  charCount < 1 ||
  charCount > 159 ||
  entry.trim() === "" ||
  entry.includes("\n") ||
  entry.includes("\r")
) {
  throw new Error(`entry out of gate: ${charCount} characters`);
}

const OUTPUT_PATH = "/output/entry.txt";
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, entry, "utf8");
