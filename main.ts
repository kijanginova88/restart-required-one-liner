// Restart Required to Update: The Honest One-Line Popup — make.fun bounty
// u-bryanphan-restart-required-to-update-the-honest-one-38780de7
//
// The entry: one brutally honest "Restart Required to Install Updates"
// popup line, written to /output/entry.txt for the pairwise judge.
//
// Why this line, against the published judge brief:
//   - Plainly on subject: it IS the restart-required popup, naming the
//     update and the 40 unsaved tabs it is about to kill.
//   - Instant laugh: the popup itself delivers the bad news in its own
//     voice, then grants "10 minutes to grieve" — mourning time for
//     browser tabs, as if they were loved ones.
//   - Painfully realistic: the three tabs named are the exact three
//     everyone has open — the answer you finally hunted down, the form
//     you almost finished, the article open since March.
//   - Sharp comedic timing: the restart arrives in 10 minutes, mid-work,
//     and the countdown is also the eulogy.
//   - Vivid specificity over generic dread: a list of concrete losses,
//     not "your work will be lost".
//   - 195 characters, inside the 1-199 gate, plain ASCII throughout so
//     character count and byte count agree.
//
// The program is deterministic: it always writes the same line, with
// no network, no randomness, and the same output on every run.
// The output path defaults to /output/entry.txt and can be overridden
// with ENTRY_OUTPUT (handy for a local dry run without touching /output).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

const LINE =
  "Restart required to install updates. All 40 unsaved tabs will close in 10 minutes: the answer you found, the form you almost finished, the article open since March. You have 10 minutes to grieve.";

// The gate requires /output/entry.txt to be UTF-8 text of 1 to 199
// characters, not only white space. Count characters as code points
// (what the gate counts), not UTF-16 code units: [...LINE].length.
// The line is plain ASCII, so code points and bytes agree.
const CHAR_COUNT = [...LINE].length;
if (CHAR_COUNT < 1 || CHAR_COUNT > 199 || LINE.trim().length === 0) {
  throw new Error("entry line must be 1-199 non-whitespace characters");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");

// Read the file back and confirm the gate sees exactly the line above:
// same text, same character count, no trailing newline added.
const WRITTEN = readFileSync(OUTPUT_PATH, "utf8");
if (WRITTEN !== LINE || [...WRITTEN].length !== CHAR_COUNT) {
  throw new Error("written entry does not match the line");
}
console.log(`Wrote ${CHAR_COUNT} characters to ${OUTPUT_PATH}`);
