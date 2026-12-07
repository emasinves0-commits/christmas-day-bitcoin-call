import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const CHRISTMAS_CALL_TEXT =
  "BTC is $47,182 on 7 Dec, off a $40,833 low on 5 Dec, down 21% from 1 Dec. Flows decide it: spot ETFs lost a record $6.2B in November, then $715.6M on 3 Dec, $535.7M on 4 Dec. The 2 Dec NSA/CISA quantum warning caps upside: 6.04M BTC exposed; Core's fix is due January 2027. Christmas Day is settlement: $11.5B options expire; max pain $65,000 is 39% above spot, too far to magnetise price; hedging amplifies flow. A 9 Dec Fed hike (89-90% priced) tightens books; I assume it lands as priced. Counterweight: $2.2-2.8B liquidations (83% longs) flushed leverage; price is under $53,000 realised cost. Christmas Day 2026 call: $51,500, range $44,000-$57,000, 55% confidence. Wrong if ETF flows turn positive two weeks running by 20 Dec, or BTC breaks $40,833 on renewed outflows after the 10 Dec CPI.";

const EXPECTED_ENTRY_CHARS = 796;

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
