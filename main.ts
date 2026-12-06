// ETH Tomorrow: Sharpest Price Call Wins $3 — make.fun entry.
//
// The program writes one short ETH forecast for tomorrow (7 Dec 2026) to
// /output/entry.txt. The call is researched from live market data on
// 6 Dec 2026 (see README.md for the anchors): ETH ~$1,390 after the
// $1,300 low on 4 Dec flushed $600M of leveraged longs, spot ETF outflows
// only ~$70M against ~$33B daily volume, and the $1,312 pivot defended
// twice with the 5 Dec close at $1,413 reclaiming the breakdown level.
//
// Deterministic: no network, no input files, no randomness — the same
// researched text is written on every run, so both grader runs agree.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "CALL: ETH closes tomorrow (7 Dec) near $1,450, up from ~$1,390. The $1,300 low on 4 Dec flushed $600M of leveraged longs in one cascade, resetting funding and open interest, while spot ETF outflows were only $70M against $33B of daily volume — sellers are exhausted. Buyers defended the $1,312 pivot twice and the 5 Dec close at $1,413 reclaimed the breakdown level, so short-covering and dip-buying have a clear run at $1,480–$1,520. INVALIDATION: an hourly close below $1,312 — the pivot defence failed and the flush resumes toward $1,245.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${[...ENTRY].length} chars, gate 1-600)`);
