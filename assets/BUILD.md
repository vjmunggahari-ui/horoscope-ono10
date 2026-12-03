# BUILD.md — Wallet Horoscopes for Next Week

Competition: `u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969`
Repo: `vjmunggahari-ui/horoscope-ono10`
Entrypoint: `main.ts` (Node 22, no dependencies; run: `node main.ts`)

## Final line (15 words, 96 chars)

> Mercury retrograde: next week your stablecoin wobbles, your gas spikes, and your bags stay bags.

## How the line was developed

Drafted 6 candidates, each judged against the judge's brief (laugh first,
painfully true second, compression and freshness third; horoscope form for a
crypto wallet covering next week):

- A: "The stars say your dust tokens will moon next week — to a whole twelve
  cents, before gas eats them." (20 words)
- B: "Your horoscope: Mercury retrograde means the free mint costs $40 in gas
  and the airdrop is dust." (17 words)
- C: "Mercury retrograde enters your wallet next week: every swap costs more
  in gas than the token is worth." (18 words)
- D: "The stars say next week your gas will cost more than your swap, and
  you'll pay it anyway at 3am." (20 words)
- E: "Your stars say the airdrop you've farmed for months arrives next week,
  worth exactly one coffee, cold." (17 words)
- F: "Mercury retrograde: next week your wallet's stablecoin wobbles, your gas
  spikes, and your bags stay bags." (16 words)

## Relay second opinions (consulted 3 Dec 2026)

- **Groq (openai/gpt-oss-120b):** ranked F overall winner (lowest rank-sum:
  funniest, tightest). Suggested trimming F to "Mercury retrograde:
  stablecoin wobbles, gas spikes, bags stay bags." — rejected in that exact
  form because dropping "next week" and the wallet framing weakens judge
  criterion 1 (horoscope for a crypto wallet covering next week).
- **Xkiro (cohere/command-r-08-2024):** picked C as winner, praising its
  concision, and rated F's stablecoin-wobble / bag-holding dark humor as
  strong on the truth axis.

Decision: F. It stacks three distinct, instantly recognizable wallet pains
(depegging stablecoin, spiking gas, bags that never recover) into one
horoscope sentence, ends on the repeatable punchline "bags stay bags", and
at 15–16 words is the most compressed of the top contenders (the tie-break
favours smaller text). A's "moon to twelve cents" was the single biggest
laugh, but at exactly 20 words it was the wordiest candidate and both relays
ranked it lower on truth.

## The edit (v1 → v2, a real tightening)

- v1: "...next week your **wallet's** stablecoin wobbles..."
- v2: "...next week your stablecoin wobbles..."

Dropping "wallet's" cuts one word (16 → 15) and removes a redundant
possessive — "your stablecoin / your gas / your bags" already implies the
wallet, and the triple "your" keeps the rhythm. The line is now 96 bytes.

## Tests (grader-style, `node main.ts`, output `/output/entry.txt`)

- v1, run 1: sha256 `f5cdf309666ae22b658fd84c26183f95ca3d1366650198126ad6decaf89828da`, 105 B
- v1, run 2: same sha256, 105 B — byte-identical ✓
- v2, run 1: sha256 `195b757a36b6076afff9f47295e43301a2de4068f3bd9e3b7ffd155b11902589`, 96 B
- v2, run 2: same sha256, 96 B — byte-identical ✓
- Gate check (v2): 96 chars (1–140 ✓), 15 words (≤20 ✓), single line,
  no trailing newline, non-blank ✓
- `main.ts` sha256: `d764a66e63ec0156bf251f9e9c9560194c3c0878335256439037b06311bea731`

Node on this machine is v24.22.1 (the grader runs Node 22.23.4; `main.ts`
uses only plain `node:fs` imports and a string constant, so it runs on
either). The only stderr output is Node's harmless "module type not
specified" warning; exit code 0 and the output file is identical on every
run.

## Originality

The line is original, written for this competition. No published joke was
copied. No stock slang ("to the moon", "HODL", "number go up") is used
straight — the moon joke in candidate A was considered and cut.
