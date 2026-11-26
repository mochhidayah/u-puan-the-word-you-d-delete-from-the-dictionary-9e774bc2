// Entry point: pick the single funniest word to erase from the dictionary
// and write exactly that word — nothing else — to /output/entry.txt.
// The gate allows 1 to 77 UTF-8 characters, so one short word is safest.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { CANDIDATES } from "./src/wordbank.ts";
import { pickWord } from "./src/picker.ts";

const word = pickWord(CANDIDATES);

// Mirror the competition gate locally: one word, 1-77 chars, not blank.
// Fail loudly instead of writing an entry the judge would never see.
if (!/^[a-z]+$/.test(word) || word.length < 1 || word.length > 77) {
  throw new Error(`picked word fails the gate: ${JSON.stringify(word)}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), word, "utf8");
console.log(`deleted from the dictionary: ${word}`);
