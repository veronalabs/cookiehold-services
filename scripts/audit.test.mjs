import assert from 'node:assert/strict';
import { test } from 'node:test';
import { collectPrivacyUrls, findStaleServices, formatReport, parseArgs } from './audit.mjs';

test('parseArgs validates flags and rejects invalid inputs', () => {
  assert.deepEqual(parseArgs([]), { staleDays: 365, out: null, urlsOut: null });
  assert.deepEqual(parseArgs(['--stale-days', '180', '--out', 'report.md', '--urls-out', 'urls.txt']), {
    staleDays: 180,
    out: 'report.md',
    urlsOut: 'urls.txt',
  });
  assert.throws(() => parseArgs(['--stale-days', '0']), /between 1 and 3650/);
  assert.throws(() => parseArgs(['--stale-days', 'abc']), /whole number/);
  assert.throws(() => parseArgs(['--out']), /requires a file path/);
  assert.throws(() => parseArgs(['--out', '--urls-out']), /requires a file path/);
  assert.throws(() => parseArgs(['--urls-out']), /requires a file path/);
  assert.throws(() => parseArgs(['--unknown']), /Unknown option/);
});

test('findStaleServices flags live entries older than the threshold and skips retired ones', () => {
  const services = [
    { id: 'fresh', checked: '2026-10-01' },
    { id: 'boundary', checked: '2025-12-23' },
    { id: 'older', checked: '2025-06-01' },
    { id: 'oldest', checked: '2024-12-01' },
    { id: 'retired-old', checked: '2023-01-01', retired: true },
  ];
  assert.deepEqual(findStaleServices(services, 365, '2026-12-23'), [
    { id: 'oldest', checked: '2024-12-01', ageDays: 752 },
    { id: 'older', checked: '2025-06-01', ageDays: 570 },
  ]);
});

test('collectPrivacyUrls deduplicates live privacy URLs and skips empty or retired services', () => {
  const services = [
    { id: 'b-svc', privacyUrl: 'https://shared.example/privacy' },
    { id: 'a-svc', privacyUrl: 'https://shared.example/privacy' },
    { id: 'c-svc', privacyUrl: 'https://alpha.example/privacy' },
    { id: 'empty', privacyUrl: '' },
    { id: 'old', privacyUrl: 'https://retired.example/privacy', retired: true },
  ];
  assert.deepEqual(collectPrivacyUrls(services), [
    'https://alpha.example/privacy',
    'https://shared.example/privacy',
  ]);
});

test('formatReport outputs a Markdown freshness summary', () => {
  const clean = formatReport({ today: '2026-12-24', totalServices: 10, staleDays: 365, stale: [], urlCount: 9 });
  assert.match(clean, /# Catalog Freshness Audit \(2026-12-24\)/);
  assert.match(clean, /No stale services found\./);

  const stale = formatReport({
    today: '2026-12-24',
    totalServices: 10,
    staleDays: 365,
    stale: [{ id: 'old-svc', checked: '2025-01-01', ageDays: 722 }],
    urlCount: 9,
  });
  assert.match(stale, /\| `old-svc` \| 2025-01-01 \| 722 \|/);
});
