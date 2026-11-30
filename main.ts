import { mkdirSync, writeFileSync } from "node:fs";

// Champion line from the pairwise judge tournament (mean game score 0.61,
// rewrite game 0.65 vs the original): a plain one-line gym excuse whose
// payoff — alphabetizing the spice rack — lands on the last few words.
const ENTRY =
  "I was going to go, but my pre-workout kicked in and now I'm alphabetizing the spice rack.";

// Self-check against the sealed scorer's gate: UTF-8 text, 1-200 chars,
// one line, not only whitespace. Fail loudly instead of shipping a bad entry.
const bytes = Buffer.byteLength(ENTRY, "utf8");
if (bytes < 1 || bytes > 200 || ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error(`entry fails gate: ${bytes} bytes`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
