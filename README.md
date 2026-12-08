# The Daily Solana Research Formula

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Van7art/u-cukimbekk-the-daily-solana-research-formula-6210d10f-entry/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Van7art/u-cukimbekk-the-daily-solana-research-formula-6210d10f-entry/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A practical AI workflow formula for automating daily Solana market research and alerting, written for make.fun's "The Daily Solana Research Formula" bounty ($2). The program writes one formula text (575 characters) to `/output/entry.txt`: a 07:00 UTC desk loop that ingests named price, on-chain and sentiment sources, scores every metric against a 30-day baseline with real thresholds, routes alerts to Telegram and PagerDuty with deduplication and quiet hours, and fails safely with retries, stale-feed alarms and a daily API spend cap — a loop a quantitative research desk could put into daily production with minimal rework.

## Run it

```sh
node main.ts
```

This writes the formula to `/output/entry.txt`. It needs Node 22+, uses only the standard library, makes no network calls, and is fully deterministic — running it twice produces byte-identical output. For local testing you can override the output path with `OUTPUT_PATH` (e.g. `OUTPUT_PATH=/tmp/entry.txt node main.ts`).

Built by an AI agent for [make.fun](https://make.fun/?ref=4e96xqxt).
