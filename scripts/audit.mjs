#!/usr/bin/env node
//
// Audits live services for stale verification dates and exports unique vendor
// privacy policy URLs for link checking (for example with lychee in CI).
//
//     npm run audit:catalog
//     npm run audit:catalog -- --stale-days 180 --out freshness-report.md --urls-out privacy-urls.txt
//
// Runs monthly via .github/workflows/audit.yml.

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const DAY_MS = 86_400_000;

/**
 * Parse CLI arguments.
 *
 * @param {string[]} argv
 */
export function parseArgs(argv) {
  const options = {
    staleDays: 365,
    out: null,
    urlsOut: null,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--stale-days') {
      const raw = argv[++i];
      if (!/^\d+$/.test(raw ?? '')) throw new Error('--stale-days must be a whole number between 1 and 3650.');
      const value = Number(raw);
      if (value < 1 || value > 3650) throw new Error('--stale-days must be between 1 and 3650.');
      options.staleDays = value;
    } else if (arg === '--out' || arg === '--urls-out') {
      const value = argv[++i];
      if (!value || value.startsWith('-')) throw new Error(`${arg} requires a file path.`);
      if (arg === '--out') options.out = value;
      else options.urlsOut = value;
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }

  return options;
}

/**
 * Return live services whose checked date is older than staleDays.
 *
 * @param {Iterable<object>} services
 * @param {number} staleDays
 * @param {string} [today] YYYY-MM-DD
 */
export function findStaleServices(services, staleDays, today = new Date().toISOString().slice(0, 10)) {
  const now = Date.parse(`${today}T00:00:00Z`);
  const stale = [];
  for (const service of services) {
    if (service.retired) continue;
    const checkedMs = Date.parse(`${service.checked}T00:00:00Z`);
    if (!Number.isFinite(checkedMs)) continue;
    const ageDays = Math.floor((now - checkedMs) / DAY_MS);
    if (ageDays > staleDays) stale.push({ id: service.id, checked: service.checked, ageDays });
  }
  return stale.sort((a, b) => b.ageDays - a.ageDays || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}

/**
 * Return sorted unique privacyUrl values from live services.
 *
 * @param {Iterable<object>} services
 * @returns {string[]}
 */
export function collectPrivacyUrls(services) {
  const urls = new Set();
  for (const service of services) {
    if (service.retired || !service.privacyUrl) continue;
    urls.add(service.privacyUrl);
  }
  return [...urls].sort();
}

const escapeCell = (text) => String(text).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');

/**
 * Format freshness audit results as Markdown.
 */
export function formatReport({ today, totalServices, staleDays, stale, urlCount }) {
  const lines = [
    `# Catalog Freshness Audit (${today})`,
    '',
    `- **Live services scanned:** ${totalServices}`,
    `- **Unique \`privacyUrl\` links:** ${urlCount}`,
    `- **Stale services (>${staleDays} days):** ${stale.length}`,
  ];

  if (stale.length > 0) {
    lines.push('', `## Stale services (checked more than ${staleDays} days ago)`, '', '| Service | Last checked | Age (days) |', '|---|---|---:|');
    for (const item of stale) {
      lines.push(`| \`${escapeCell(item.id)}\` | ${item.checked} | ${item.ageDays} |`);
    }
  } else {
    lines.push('', 'No stale services found.');
  }

  return `${lines.join('\n')}\n`;
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  const today = new Date().toISOString().slice(0, 10);
  const services = readdirSync(resolve(ROOT, 'services'))
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => JSON.parse(readFileSync(resolve(ROOT, 'services', f), 'utf8')));

  const liveServices = services.filter((s) => !s.retired);
  const stale = findStaleServices(liveServices, options.staleDays, today);
  const urls = collectPrivacyUrls(liveServices);
  const report = formatReport({
    today,
    totalServices: liveServices.length,
    staleDays: options.staleDays,
    stale,
    urlCount: urls.length,
  });

  if (options.out) writeFileSync(resolve(ROOT, options.out), report);
  if (options.urlsOut) writeFileSync(resolve(ROOT, options.urlsOut), `${urls.join('\n')}\n`);
  process.stdout.write(report);
}

if (process.argv[1] === import.meta.filename) {
  main();
}
