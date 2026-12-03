// Wallet Horoscopes for Next Week — make.fun entry
// Competition: u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969
// Writes one line (at most 20 words) to /output/entry.txt.
// Node 22+, no dependencies. Run: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Mercury retrograde: next week your stablecoin wobbles, your gas spikes, and your bags stay bags.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
