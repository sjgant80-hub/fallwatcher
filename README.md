# fallwatcher · the watcher-of-watchers

**Ring 5 (observation) flagship** · fills a structural gap in the estate ring topology (per DEEP-AUDIT-2026-07-07 · resolution/ground/observation rings identified as thin).

## What it watches

- Every FallMarket listing's Pages availability (nightly curl)
- Benchmark score freshness (>30d stale = warn)
- Public-safe drift (cosmology creeping into README)
- Broken files (missing README/LICENSE/package.json)
- Fork-tree health (upstreams still exist)
- Nightly audit → shim → scrub → repair chain execution

## Emits

A signed `estate-watch-report.json` at daily 04:30 UTC. Deltas from the prior report are the actionable signal. Simon's session-open reads this.

## Wired into

- FallMarket `quality.html` dashboard (already exists · fallwatcher becomes its runner)
- `.github/workflows/nightly-watch.yml` (chained: audit → geo-shim → contam-scrub → broken-repair → build-catalog → build-report → commit)

## Relation

Peer to [[fallresolve]] (resolution ring · already shipped) and future [[fallseed-generator]] (ground ring · queued). Together they close the 3 thin rings the estate audit flagged.

## Install

```bash
npx @ai-native-solutions/fallwatcher scan
```

MIT · AI-Native Solutions
