// Defend Your Weirdest Food Combo in One Line — make.fun entry (program/v1).
// Writes one defense line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The line is a single sentence defending a strange food pairing:
// peanut butter and pickles, argued on flavor logic (brine cuts fat),
// texture (crunch vs cream), and memory. Deterministic: the same line
// is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Peanut butter and pickles on white bread: the brine cuts the fat, the crunch keeps the cream honest, and every bite tastes like the picnic where I first stopped apologizing for it.";

// Sealed gate: entry.txt must be UTF-8 text of 1 to 199 characters.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-199 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length + 1} bytes to ${outDir}/entry.txt`);
