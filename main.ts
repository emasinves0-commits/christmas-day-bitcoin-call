import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const CHRISTMAS_CALL_TEXT =
  "BTC $46,975 (Binance, 02:02 UTC 8 Dec), faded from $48,767 on 7 Dec. Capitulation: liquidations $1.22B-$348M, open interest -20.5%, DVOL 132%-75%, SOPR 0.937. ETF selling caps rallies: -$6.2B in Nov, -$715.6M on 3 Dec, -$535.7M on 4 Dec (IBIT 98.6%), 59 days of 450 BTC/day issuance in two sessions. Dec 25 futures $48,178 price Christmas flat. 25 Dec expiry (198,735 BTC, $9.58B) $50,000 put wall is upside risk, not a magnet: $51,876 realized price is breakeven supply; $65,000 max pain needs a blocked rally. Assumes the 9 Dec hike (97% priced to 4.00%-4.25%) lands, DVOL under 85%. Wrong if BTC closes under $45,000 on $500M/day outflows for three sessions or a 50bp hike, or over $52,500 on $1B of five-day inflows. Christmas Day 2026 call: $48,000, range $45,000-$52,500, 66% confidence.";

const EXPECTED_ENTRY_CHARS = 793;

function assertEntryIsLegal(text: string): void {
  const chars = [...text].length;
  if (chars !== EXPECTED_ENTRY_CHARS) {
    throw new Error(`entry must be exactly ${EXPECTED_ENTRY_CHARS} chars, got ${chars}`);
  }
  if (chars < 1 || chars > 800) {
    throw new Error(`entry must be 1..800 chars, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (!text.includes("Christmas Day 2026 call:")) {
    throw new Error("entry must end with a Christmas Day 2026 price call");
  }
}

function emitEntry(): void {
  assertEntryIsLegal(CHRISTMAS_CALL_TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, CHRISTMAS_CALL_TEXT, "utf8");
  chmodSync(outPath, 0o644);
}

emitEntry();
