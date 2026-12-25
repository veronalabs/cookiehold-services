#!/usr/bin/env node
//
// Checks every service, guidance entry, translation and public file.
//
//     npm run check
//     npm run format     # rewrite source JSON in the canonical layout
//
// Runs on every pull request (.github/workflows/check.yml).

import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { checkCommon, checkCookieTranslation, checkCookieTranslationCompleteness, checkLogo, checkLogoCredits, checkPublic, checkServices, checkTranslation, checkTranslationCompleteness, format, openCookieKeys } from './lib/rules.mjs';
import { checkGuidance, parseGuidance } from './lib/guidance.mjs';

const ROOT = resolve(import.meta.dirname, '..');
const fix = process.argv.includes('--fix');
const strictI18n = process.argv.includes('--i18n');

function read(dir) {
  const files = new Map();
  for (const name of readdirSync(resolve(ROOT, dir)).filter((f) => f.endsWith('.json')).sort()) {
    const path = resolve(ROOT, dir, name);
    let text = readFileSync(path, 'utf8');
    let data;
    try {
      data = dir === 'guidance' ? parseGuidance(text) : JSON.parse(text);
    } catch (error) {
      data = { error: String(error) };
    }
    if (fix && !(data && typeof data === 'object' && 'error' in data)) {
      text = format(data);
      writeFileSync(path, text);
    }
    files.set(name.replace(/\.json$/, ''), { text, data });
  }

  return files;
}

const problems = [];
const services = read('services');
problems.push(...checkServices(services));

const valid = new Map([...services].filter(([, f]) => !('error' in f.data)).map(([id, f]) => [id, f.data]));
for (const [id, { data }] of services) {
  if ('error' in data) problems.push(`services/${id}.json: ${data.error}`);
}

const guidance = read('guidance');
problems.push(...checkGuidance(guidance, valid));

const commonPath = resolve(ROOT, 'common.json');
const commonText = readFileSync(commonPath, 'utf8');
let common;
try {
  common = JSON.parse(commonText);
  if (fix) writeFileSync(commonPath, format(common));
  problems.push(...checkCommon({ text: fix ? format(common) : commonText, data: common }, valid));
} catch (error) {
  problems.push(`common.json: ${error}`);
}

const translations = read('translations');
for (const [locale, file] of translations) {
  if ('error' in file.data) {
    problems.push(`translations/${locale}.json: ${file.data.error}`);
    continue;
  }
  problems.push(...checkTranslation(locale, file, valid));
  if (strictI18n) problems.push(...checkTranslationCompleteness(locale, file, valid));
}

const openCookies = JSON.parse(readFileSync(resolve(ROOT, 'cookies/open-cookie-database.json'), 'utf8'));
const cookieKeys = openCookieKeys(openCookies.cookies);
const cookieTranslations = existsSync(resolve(ROOT, 'translations/cookies')) ? read('translations/cookies') : new Map();
const validCookieTranslations = new Map();
const translationLocales = new Set(translations.keys());
for (const [locale, file] of cookieTranslations) {
  if ('error' in file.data) {
    problems.push(`translations/cookies/${locale}.json: ${file.data.error}`);
    continue;
  }
  validCookieTranslations.set(locale, file);
  problems.push(...checkCookieTranslation(locale, file, cookieKeys, translationLocales));
}
if (strictI18n) problems.push(...checkCookieTranslationCompleteness(validCookieTranslations, translationLocales));

const logos = existsSync(resolve(ROOT, 'logos')) ? readdirSync(resolve(ROOT, 'logos')).filter((f) => f !== '.gitkeep') : [];
const logoIds = [];
for (const name of logos) {
  if (!name.endsWith('.svg')) {
    problems.push(`logos/${name}: only <id>.svg files belong here.`);
    continue;
  }
  const id = name.replace(/\.svg$/, '');
  logoIds.push(id);
  problems.push(...checkLogo(id, readFileSync(resolve(ROOT, 'logos', name), 'utf8'), new Set(services.keys())).problems);
}
problems.push(...checkLogoCredits(logoIds, readFileSync(resolve(ROOT, 'CREDITS.md'), 'utf8')));

// Every file that is or would be committed. The rules file names the words it
// looks for, so it is the one file left out.
const tracked = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { cwd: ROOT, encoding: 'utf8' })
  .split('\n')
  .filter((path) => path !== '' && path !== 'scripts/lib/rules.mjs');
for (const path of tracked) {
  let text;
  try {
    text = readFileSync(resolve(ROOT, path), 'utf8');
  } catch {
    continue;
  }
  problems.push(...checkPublic(path, text));
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problem${problems.length === 1 ? '' : 's'}.`);
  process.exit(1);
}

console.log(`${services.size} services, ${guidance.size} guidance entries, ${logos.length} logos, ${translations.size} translations, ${cookieTranslations.size} cookie translations and ${tracked.length} files checked.`);
