// The 3AM Commit Message — one original one-line git commit message an AI
// coding agent types at 3am after a long night of fixing its own bugs,
// written to /output/entry.txt.
//
// The line is fixed text, so the program is fully deterministic: every run
// produces byte-identical output, and the gate below proves the text fits
// the bounty rules (1-139 characters, not whitespace-only) before writing.
// The line is 110 characters: a 3am "fix" that deletes the buggy code, the
// tests that caught it, and most of the agent's will to live — it reads
// exactly like a real commit line typed by something awake too long, and the
// punchline escalates in three beats: code, tests, will to live.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "3am: fixed the bug by deleting the code that caused it, the tests that caught it, and most of my will to live.";

// Fail loudly if the entry text breaks the bounty gate. Length is measured
// in Unicode code points via Array.from, so a character like the em dash
// counts once even though it takes three bytes in UTF-8.
function validateEntry(text: string): number {
  const codePoints = Array.from(text);
  const count = codePoints.length;
  const hasVisibleText = codePoints.some((ch) => ch.trim() !== "");
  if (count === 0 || count > 139) {
    throw new Error(
      `entry must be 1-139 characters long, but it is ${count}`,
    );
  }
  if (!hasVisibleText) {
    throw new Error("entry must contain more than whitespace");
  }
  return count;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validateEntry(ENTRY);
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
