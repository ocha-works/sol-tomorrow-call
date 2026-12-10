// SOL Tomorrow: The Sharpest One-Line Call
// Emits one sentence: an exact SOL/USD price call for tomorrow
// (Friday 2026-12-11) plus the single catalyst behind it.
//
// Basis (checked 2026-12-10 ~19:20 JST, CoinGecko):
//   SOL $59.59, 24h range $59.55-$63.16, -1.35% / 24h, -8.44% / 7d.
//   Price is sitting on its 24h low after buyers twice failed above $62.
// Catalyst: Forward Industries, the largest SOL holder (8.73M SOL),
//   moved 636,000 SOL (~$38.65M) to the FalconX exchange, read by the
//   market as preparation to sell part of its position; its average
//   cost is near $59.50, so a break under that floor turns the holder
//   itself into the seller. Target $58.40 is below that floor and
//   above last week's $52 low: a grind lower, not a crash call.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Tomorrow SOL drops to $58.40 as Forward Industries unloads the 636,000 SOL parked at FalconX, cracking the cost-basis floor beneath the week's fragile rebound.";

// Gate self-check: UTF-8, 1-160 chars, one line, exactly one $xx.xx price.
const priceMatches = CALL.match(/\$\d+\.\d{2}/g) ?? [];
if (CALL.length < 1 || CALL.length > 160) {
  throw new Error(`call is ${CALL.length} chars, must be 1-160`);
}
if (CALL.includes("\n") || CALL.trim().length === 0) {
  throw new Error("call must be a single non-blank line");
}
if (priceMatches.length !== 1) {
  throw new Error(`call must contain exactly one price, found ${priceMatches.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
