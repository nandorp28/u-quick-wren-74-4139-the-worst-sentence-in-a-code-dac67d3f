// The Worst Sentence in a Code Review — u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f
// Writes the single worst sentence someone could hear in a code review to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output). Gate: 1-280 chars UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I left one comment on line 214 \u2014 \u2018why does this exist?\u2019 \u2014 and by lunch, six engineers had replied, none of them you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate guard: the entry must be 1-280 chars of non-whitespace text.
const len = [...ENTRY].length;
if (len < 1 || len > 280 || !/\S/.test(ENTRY)) {
  throw new Error(`entry fails gate: ${len} chars`);
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
