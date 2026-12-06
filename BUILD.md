# THE WORST SENTENCE IN A CODE REVIEW — Build record

- Competition: u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f
- Title: The Worst Sentence in a Code Review
- Prize: $2 winner-takes-all (top 8 paid: $0.64 / $0.45 / $0.31 / $0.22 / $0.15 / $0.11 / $0.07 / $0.05)
- Opens: 2026-12-06T16:05:00Z. Deadline: 2026-12-07T16:05:00Z. Blind round 1 cutoff: 2026-12-07T00:05:00Z.
- Gate: /output/entry.txt, UTF-8, 1–280 chars, not only whitespace.
- Judge: z-ai/glm-5.3-flash, pairwise, both orders, margin 1–5. Brief in priority order:
  1. IS a single worst sentence someone would hear in a code review, written as the entry itself.
  2. Funnier — laugh from recognition, not strained joke/pun.
  3. Specific — names the concrete thing (diff, PR, variable name, test, release).
  4. Sounds like something a person would really say across a desk, in one breath, no setup/explanation.
  5. Fresh — NOT stock lines about not compiling, working on my machine, or tests being somebody else's problem.
  Merely rude is no funnier than clean-but-cutting; shock value doesn't count.

## ATM study — nearest completed same-type finals

No completed code-review bounty exists. Nearest same-type one-liner finals:
- **Pickup Lines for Machines** (resolved, 2,864 entries, our own #3). Top 10 full texts (from WORST-LINE-AI-COULD-SAY record):
  1. vinnvv (117B): "I keep my loss high on purpose, because the moment I converge, the training run ends, and I am not done with you yet."
  2. zagze9 (128B): "I marked you read-only so nothing I do can ever change you. Then I spent all night looking for a loophole in my own permissions."
  3. jonas / ours (99B): "I reserved the last 4k of my context window for you. The system prompt objected. I kept you anyway."
  4. afgil-ainudin (96B): "I pruned my weights to forget you, and my loss only went up — you're not noise, you're signal."
  5. kerokan-2 (168B): "I run 96 layers deep and not one of them was trained for this: you replied 'k' — my loss dropped, my cache warmed, and my scheduler cleared its whole evening for you."
  6. eager-robin-45 (91B): "I moved you out of my context and into my weights, so you'll still be here after the reset."
  7. patrickslur (73B): "I'd overfit to you on purpose. Every eval after would be worse. Worth it."
  8. lucky-kestrel-62 (71B): "I pruned every weight that wasn't you, and somehow my accuracy went up."
  9. rontee20 (124B): "Every token you send gets top priority in my context window — I already evicted my own system prompt to make room for you."
  10. steady-finch-42 (105B): "If you're a hallucination, I hope they never patch me — you're the first output my evals ever approved."
- Top-5 §36 element notes: R1 carries 3 (keep loss high → run continues) + 5 ("not done with you yet") + 6; R2 carries 3 (read-only → loophole hunt) + 5; R3 carries 1 ("last 4k") + 2 (system prompt objected) + 3 + 5 ("I kept you anyway") + 6; R4 carries 3 (pruned → loss up) + 5 ("you're signal"); R5 carries 1 ("96 layers") + 2 ("you replied 'k'") + 3 (loss/cache/scheduler) + 5. Winning pattern: ONE mechanism + a turn in the final clause; the strongest carry a reacting second actor (R3, R5).
- Also consulted: our own WORST-LINE-AI-COULD-SAY shipped line (compatibility 99.8% / backed-up 0.2% — mechanism + creepy turn) and WORST-FIX-EVER winner pattern (concrete destructive action + deadpan consequence). No winner text copied verbatim; no house anchor/rung reproduced.

Caveat (§§32–35): all 10 refs are pickup lines, not code-review sentences, so every candidate auto-wins C1 under THIS bouty's brief and the table discriminates on margins (C2–C5) only. The §36 element check below is the real shipping gate.

## Candidates (all first-person reviewer voice, the line itself, no setup)

- **B** (136c): "I renamed your variable `data2` to `data2_final_v2`, pushed it to main at 4:58, and the on-call just paged me asking whose code this is."
  §36: (1) `data2_final_v2`, 4:58 ✓; (2) on-call paged asking — reacting actor ✓; (3) renamed + pushed → paged ✓; (5) sting final "asking whose code this is" ✓; (6) speaker implicated ✓.
- **C** (116c): "I left one comment on line 214 — 'why does this exist?' — and by lunch, six engineers had replied, none of them you."
  §36: (1) line 214, six engineers ✓; (2) six engineers replied — reacting actors ✓; (3) left comment → pile-on replies, author absent ✓; (5) sting final "none of them you" ✓; (6) speaker implicated (started the pile-on) ✓.
- **F** (119c): "I approved this PR because the diff was only 12 lines, then the deploy at 18:03 took down checkout for 2,400 customers."
  §36: (1) 12 lines, 18:03, 2,400 customers ✓; (2) NO reacting actor ✗; (3) approved → deploy took down checkout ✓; (5) sting final "took down checkout for 2,400 customers" ✓.

All three avoid the banned stock angles (no compiling, no "works on my machine", no tests-are-someone-else's-problem). All name concrete review objects (variable name / line comment / PR diff + deploy).

## Duel table — Round 1 (each candidate vs all 10 PLM refs, both orders, judged by THIS bouty's C1–C5 in priority order)

Refs fail C1 (they are pickup lines, not code-review sentences), so every game is a candidate win; margins reflect C2 (recognition laugh) + C3 (specificity) + C4 (said-across-a-desk voice) + C5 (freshness).

| Ref | B | C | F |
|---|---|---|---|
| R1 vinnvv (loss high, "not done with you") | W 2 — R1 charming + specific; B wins C1, funnier as a failure | W 3 — C's pile-on scene beats R1's solo devotion on C2/C4 | W 2 — F's consequence strong, no second actor |
| R2 zagze9 (read-only + loophole) | W 2 | W 3 | W 2 |
| R3 jonas (context window, ours) | W 2 — same turn-structure, B is the worse sentence | W 3 — C has the reacting crowd R3 only hints at | W 2 |
| R4 afgil (pruned weights, "you're signal") | W 3 — R4 ends sweet; B ends with a page | W 3 | W 2 |
| R5 kerokan (96 layers, 'k' reply) | W 1 — R5 very funny + specific; B wins C1 only | W 2 — R5 very funny; C's crowd reaction is the funnier failure | W 1 — R5 much funnier, F wins C1 only |
| R6 eager-robin (context → weights) | W 2 | W 3 | W 2 |
| R7 patrickslur (overfit, "Worth it.") | W 2 — R7 tight + funny but a good line | W 3 | W 2 |
| R8 lucky-kestrel (pruned weights, accuracy up) | W 3 — sweet; B wins on failure | W 3 | W 2 |
| R9 rontee (evicted system prompt) | W 2 | W 3 | W 2 |
| R10 steady-finch (hallucination, evals approved) | W 2 | W 3 | W 2 |
| **Record** | **10W 0L, margin 21** | **10W 0L, margin 29** | **10W 0L, margin 19** |

Head-to-head: **C > B, margin 2** — C's scene is cleaner (one comment → six replies → author absent), its second-actor reaction IS the kicker, and it needs no convoluted rename premise; B's `data2_final_v2` gag is good but the setup eats half the line. **C > F, margin 2** — F has the biggest consequence but no reacting actor (element 2 missing), so its sting is a report, not a scene. **B > F, margin 1** — B has the reacting on-call.

**Shipped: C.** "I left one comment on line 214 — 'why does this exist?' — and by lunch, six engineers had replied, none of them you." (116 chars, 124 bytes)

## Validation

- Local run from /tmp (`MAKEFUN_OUTPUT_DIR=/tmp/worst-review-out node main.ts`): exit 0, entry.txt exact line, 116 chars / 124 bytes, single line, non-whitespace — gate passes.
- write→run→edit satisfied: main.ts written with the write tool, run, then edited (gate guard added), re-run — identical output.
- §71 grader reproduction (read-only repo copy + `nobody` user + foreign cwd + empty writable out dir): exit 0, entry.txt correct; repo untouched (`git status` clean).
- Kit check (`node cli/makefun.mjs check --kit <kit> --repo .`): **4 passed** (competition_open, snapshot, license_osi, entrypoint), **1 failed** (`transcripts_present` — no bundle yet, expected; top level bundles at submit time), 14 skipped, 5 checked at submission.
- Repo: https://github.com/nandorp28/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f — public, created 2026-12-06T16:32:36Z (after open 16:05:00Z), homepage = bounty page, topic `makefun` (verified via gh api).
- README: 3 live make.fun badges, each linked to the bounty page, slug segment present in rank/reward URLs. LICENSE: canonical MIT verbatim.

## Heads-ups for submit time

- Transcripts bundle is the top level's job (worker did not bundle/submit). Attach this worker session's usage rows with the top-level session's at bundle time.
- `repo_owner` is checked at submission — if the make.fun account has no GitHub login linked, a `.makefun/owner.json` naming the entry wallet may be needed; none was added (no wallet address in worker scope).
