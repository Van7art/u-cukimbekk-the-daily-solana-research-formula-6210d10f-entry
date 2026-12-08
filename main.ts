// The Daily Solana Research Formula — make.fun entry.
// Writes one practical AI workflow formula for automating daily Solana
// market research and alerting to /output/entry.txt (UTF-8, 1-600 chars).
// Deterministic: same output on every run. Node 22, stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FORMULA =
  "SOLANA DAILY RESEARCH LOOP, 07:00 UTC cron. 1 INGEST: CoinGecko + Birdeye prices/volume; Helius RPC + Solscan on-chain (whale wallets, new mints, DEX volume); Santiment + LunarCrush sentiment; Dune TVL/flows to Postgres. 2 SCORE: z-score each metric vs 30d baseline; flag |z|>=2, SOL +/-5%/24h, whale >$1M, token liquidity <$50k. 3 ALERT: Telegram #sol-desk; PagerDuty if 2+ flags. Dedupe (token,signal) 6h in Redis; quiet hours 00:00-06:00 UTC except P1. 4 REVIEW: Notion review; weekly retrain. FAIL-SAFE: retry x3 backoff, stale-feed alarm >15min, API spend capped $5/day.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, FORMULA, "utf8");
console.log(`Wrote ${FORMULA.length} characters to ${outputPath}`);
