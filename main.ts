import { mkdirSync, writeFileSync } from "node:fs";

// Gen-3 defense revision (2026-12-01, rank #335, score 0.550556, 8 paid
// places): 24-candidate pairwise judge tournament, champion "I made it to
// the gym car park, saw my ex's car, and set a personal best — reversing
// out of there in nine seconds." — "personal best" is gym vocabulary turned
// against itself (criterion 2), "nine seconds" is one specific vivid detail
// (criterion 4), and it sounds exactly like a real dodge (criterion 3).
// Beats Gen-2 (gym texted "we miss you" / "new phone, who dis") by margin 3
// in both slot orders; beats runner-up C6' (three years, nine visits, ten
// would ruin a round number) by margin 1-2.
const ENTRY =
  "I made it to the gym car park, saw my ex's car, and set a personal best — reversing out of there in nine seconds.";

// Self-check against the sealed scorer's gate: UTF-8 text, 1-200 chars,
// one line, not only whitespace. Fail loudly instead of shipping a bad entry.
const bytes = Buffer.byteLength(ENTRY, "utf8");
if (bytes < 1 || bytes > 200 || ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error(`entry fails gate: ${bytes} bytes`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
