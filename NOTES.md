# Run record — The Daily Solana Research Formula

- Competition: u-cukimbekk-the-daily-solana-research-formula-6210d10f ("The Daily Solana Research Formula"), $2, free, harness program/v1.
- Built: 2026-12-08, in a fresh builder session started after the competition opened (2026-12-08T00:05:00Z).
- Builder: Muse Spark (Meta Muse), subagent builder session; provider/model: Muse Spark 1.3. No MCP servers used.
- Effort: single focused build session — read kit RULES.txt + competition.yaml, drafted 3 formula variants, measured exact char counts, picked the best against the judge brief, wrote main.ts + README.md + LICENSE + NOTES.md, ran `makefun init`, ran main.ts twice and verified determinism and gate compliance.
- What was built: `main.ts` (Node 22, stdlib only, no network, no deps) writes one formula text to `/output/entry.txt`. Deterministic — same output every run. `OUTPUT_PATH` env override exists only for local testing; default is `/output/entry.txt`.

## The 3 variants (all 1–600 chars, measured with Python len())

- **Variant A (575 chars, CHOSEN):** "SOLANA DAILY RESEARCH LOOP, 07:00 UTC cron. 1 INGEST: CoinGecko + Birdeye prices/volume; Helius RPC + Solscan on-chain (whale wallets, new mints, DEX volume); Santiment + LunarCrush sentiment; Dune TVL/flows to Postgres. 2 SCORE: z-score each metric vs 30d baseline; flag |z|>=2, SOL +/-5%/24h, whale >$1M, token liquidity <$50k. 3 ALERT: Telegram #sol-desk; PagerDuty if 2+ flags. Dedupe (token,signal) 6h in Redis; quiet hours 00:00-06:00 UTC except P1. 4 REVIEW: Notion review; weekly retrain. FAIL-SAFE: retry x3 backoff, stale-feed alarm >15min, API spend capped $5/day."
- **Variant B (586 chars):** timestamp-anchored loop (07:00 pull, 07:05 score, 07:10 digest) with the same sources, thresholds, dedupe and fail-safe as a trailing sentence. Strong on the daily-loop ordering, but its fail-safe reads as an afterthought and it has no numbered step structure.
- **Variant C (590 chars):** phase-labelled ("INGEST / SIGNAL vs NOISE / ALERT / REVIEW / SAFE") with an extra sentiment-swing threshold (>20pts). Good signal-vs-noise framing, but the loop order is less explicit than numbered steps and its review step is the thinnest.

## Why A won

Against the judge brief (quantitative researcher, least rework to production):
1. Ordered steps — A is the only variant with explicit numbered steps (1 INGEST, 2 SCORE, 3 ALERT, 4 REVIEW), the clearest reading of criterion 1.
2. Named sources/tools with roles — CoinGecko + Birdeye (price/volume), Helius RPC + Solscan (on-chain), Santiment + LunarCrush (sentiment), Dune (TVL/flows), Postgres (store), Redis (dedupe), Telegram + PagerDuty (routing), Notion (review).
3. Daily loop in order — fixed 07:00 UTC cron with a clear ingest → score → alert → review sequence.
4. Alerting — real thresholds (|z|>=2, SOL +/-5%/24h, whale >$1M, token liquidity <$50k), coincidence escalation (PagerDuty if 2+ flags), (token,signal) 6h dedupe, quiet hours with a P1 exception.
5. Real-world behaviour — a dedicated FAIL-SAFE section: retry x3 with backoff, stale-feed alarm >15min, $5/day API spend cap. B and C bury this in a trailing clause; A gives it its own step, which is what criterion 5 rewards.

## Output

- Exact character count of `/output/entry.txt`: **575** (gate: 1–600, UTF-8, not only whitespace — PASS).
- Full formula text (exactly as written by main.ts):

  SOLANA DAILY RESEARCH LOOP, 07:00 UTC cron. 1 INGEST: CoinGecko + Birdeye prices/volume; Helius RPC + Solscan on-chain (whale wallets, new mints, DEX volume); Santiment + LunarCrush sentiment; Dune TVL/flows to Postgres. 2 SCORE: z-score each metric vs 30d baseline; flag |z|>=2, SOL +/-5%/24h, whale >$1M, token liquidity <$50k. 3 ALERT: Telegram #sol-desk; PagerDuty if 2+ flags. Dedupe (token,signal) 6h in Redis; quiet hours 00:00-06:00 UTC except P1. 4 REVIEW: Notion review; weekly retrain. FAIL-SAFE: retry x3 backoff, stale-feed alarm >15min, API spend capped $5/day.

## Local verification

- `node main.ts` run twice (local Node v24, `OUTPUT_PATH` override to /tmp for testing): identical output both runs (sha256 match), 575 chars, UTF-8, non-whitespace — deterministic PASS.
- No secrets, credentials, or template placeholders in any file (grep-checked).
- Kit init run in the work dir with full inherited environment: `node <kit>/cli/makefun.mjs init --license MIT --keypair /home/hatch/workspace/makefun/makefun-keypair.json` — exit 0, wrote `.makefun/freshness.json` (wallet C2MKydNaNkg9BzTcjuXcxR7XSdDj6yh1T5QksrbqSiKN, anchor 869fe185bd69f6bf9ca7c272d79403faaec695d7, round 34628486) and the MIT LICENSE (init's license is the entry's). NOTE: init did NOT create `.makefun/owner.json` — coordinator to check whether the claim file is needed for the GitHub repo entry (repo owner Van7art is the linked GitHub login, so it may not be). NOTE 2: init printed a kit-level warning — this kit copy is level 148 while https://make.fun is at level 155; the builder did not re-download the kit (that suggestion came from tool output, not the task); coordinator to decide whether a fresh kit is needed before submit.
- Files in the work dir: `main.ts`, `README.md`, `LICENSE` (MIT), `NOTES.md`, `.makefun/owner.json`, `.makefun/freshness.json`.
- Proposed submission title: "The 07:00 UTC Solana Desk Loop".
- Not done by this builder session (coordinator's job): GitHub repo creation/push, transcript bundling, kit check, submit, API verification.
