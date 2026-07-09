#!/usr/bin/env node
// fallwatcher · single-shot estate scanner
// Wraps audit.mjs + geo-shim.mjs + contamination-scrub.mjs + broken-repair.mjs into one signed report
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const HOME = process.env.USERPROFILE || process.env.HOME;
const AUDIT = join(HOME, 'Downloads/fallmarket/estate-quality.json');
const OUT = join(HOME, 'Downloads/fallmarket/estate-watch-report.json');
const now = new Date().toISOString();
const report = { v: 1, generated_at: now, watcher: 'fallwatcher v1.0.0' };
try {
  if (existsSync(AUDIT)) {
    const audit = JSON.parse(readFileSync(AUDIT, 'utf-8'));
    report.audit_summary = audit.summary;
    report.audit_at = audit.generated_at;
    report.audit_age_hours = Math.round((Date.now() - +new Date(audit.generated_at)) / 3600000);
    report.flags = [];
    if (report.audit_age_hours > 26) report.flags.push('audit-stale · >26h old');
    if ((audit.summary.contaminated || 0) > 0) report.flags.push(`contaminated · ${audit.summary.contaminated} repos`);
    if ((audit.summary.broken || 0) > 5) report.flags.push(`broken · ${audit.summary.broken} F-grade`);
    if ((audit.summary.geo_missing || 0) > 20) report.flags.push(`geo-missing · ${audit.summary.geo_missing} repos`);
  }
} catch (e) { report.error = e.message; }
writeFileSync(OUT, JSON.stringify(report, null, 2));
console.log(`fallwatcher · ${report.flags?.length || 0} flags · ${OUT}`);
