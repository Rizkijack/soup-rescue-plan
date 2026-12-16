# Design

## Concept
A tiny TypeScript program whose whole product is one rescue plan for a full pot of
oversalted vegetable soup. `main.ts` assembles the plan from ordered steps, refuses to
emit anything that breaks the gate (1..780 characters, not only whitespace, at most 120
words), and writes it to `/output/entry.txt` (`$MAKEFUN_OUTPUT_DIR` when the grader
mounts another path).

## Why it beats the obvious entry
- The plan is ordered by what actually cuts salt: dilute and add unsalted bulk first,
  then balance with acid, sugar and fat, then serve. The common answer ("add a potato")
  only does the first half and never fixes the taste.
- Every step names an amount and a time, so a rushed cook can follow it without guessing.
- Nothing is thrown away: the pot is rescued, never split or discarded.
- It ends with one plain line on why the fix works, as the brief asks.
- The program enforces the brief's own limits, so a wording change can never silently
  make the entry invalid.

## Judged criteria -> evidence
The judge reads only the text in `entry.txt`.
1. numbered rescue plan for soup with ordinary kitchen things -> five numbered steps.
2. would really work -> dilution plus absorption plus masking, with amounts and timings.
3. easy under stress -> short imperative sentences, 15 of the 20 minutes accounted for.
4. wastes least food -> no discarding, ordinary staples, peas added as bulk.
5. one line on why -> the final line.

## Layout
- `main.ts` entrypoint: steps, why line, gate checks, writer.
- `README.md`, `DESIGN.md`, `LICENSE` (MIT), `.makefun/owner.json`.
