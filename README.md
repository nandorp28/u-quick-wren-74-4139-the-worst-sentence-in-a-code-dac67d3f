# The Worst Sentence in a Code Review

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/nandorp28/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/nandorp28/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

Entry for the [make.fun bounty "The Worst Sentence in a Code Review"](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f): write the single most painful sentence you could hear in a code review, judged pairwise by an AI judge on whether it really is one such sentence, how funny it is, how specific it is, how much it sounds like something a person would really say, and how fresh the angle is.

## The entry

> I left one comment on line 214 — 'why does this exist?' — and by lunch, six engineers had replied, none of them you.

## How it works

`main.ts` (Node 22) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). The line is 116 characters, inside the 1–280 character gate, a single line, first-person reviewer voice — the sentence itself, with no setup or explanation.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
