// Christmas Day Bitcoin Call: The Best-Reasoned BTC Forecast
// make.fun bounty u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e
// Writes the entry analysis to /output/entry.txt (1-800 chars, UTF-8).
// Node + Bun compatible: node:fs only, no Bun.* APIs.

import { mkdirSync, writeFileSync } from "node:fs";

const entry: string =
  "BTC: $47,235 on 7 Dec, after a $40,833 low on 5 Dec. The 38% fall flushed leverage (open interest $34.6B, -20.5%): long liquidations fell $1.22B to $348M, SOPR 0.937, MVRV-Z -0.284. Cap: spot ETFs lost $1.8B (-13,531 BTC on 3 Dec, more than miners issue by then), a 25bp hike is priced for 9 Dec, sellers at the $71,539 cost basis. Christmas Day is settlement day: the 25 Dec 08:00 UTC expiry is $11.5B (41% of options), put strike $50,000, max pain $65,000; in a thin book dealer hedging pulls spot to that strike, last ETF prints land 23 Dec. Assumes the hike lands as priced. Wrong if outflows surge after 10 Dec CPI, BTC loses $40,833, or three inflow days arrive by 20 Dec. Christmas Day 2026 call: $51,500, range $46,000-$57,000, 60% confidence — expiry gravity is dated, flows are the risk.";

if (entry.length < 1 || entry.length > 800) {
  throw new Error(`entry length ${entry.length} outside 1-800 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
