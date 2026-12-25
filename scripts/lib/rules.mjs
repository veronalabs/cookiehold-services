// The rules every service and translation must pass. scripts/check.mjs runs
// them over the repository; scripts/rules.test.mjs proves each one fails when
// it should.

import Ajv2020 from 'ajv/dist/2020.js';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '../..');
const load = (path) => JSON.parse(readFileSync(resolve(ROOT, path), 'utf8'));
const ajv = new Ajv2020({ allErrors: true, strict: true });
const validateService = ajv.compile(load('schema/service.json'));
const validateTranslation = ajv.compile(load('schema/translation.json'));
const validateCookieTranslation = ajv.compile(load('schema/cookie-translation.json'));

const describe = (errors) => (errors ?? []).map((e) => `${e.instancePath || '/'} ${e.message}`);

// The canonical text of a JSON file. `npm run format` writes it.
export const format = (value) => `${JSON.stringify(value, null, 2)}\n`;

// The first sentence of a purpose: what a site owner sees on the service's
// card, in two lines at most.
export const firstSentence = (text) => text.match(/^.*?[.!?](?=\s|$)/s)?.[0] ?? text;
export const CARD_TEXT = 50;
// Other languages run longer than English; two card lines still hold this.
export const CARD_TEXT_TRANSLATED = 70;

// Two cookie or storage patterns overlap when they can match the same name.
// A trailing * matches any suffix; otherwise the name must be equal.
export const nameMatches = (a, b) => {
  if (a.endsWith('*') && b.endsWith('*')) {
    const [x, y] = [a.slice(0, -1), b.slice(0, -1)];
    return x.startsWith(y) || y.startsWith(x);
  }
  if (a.endsWith('*')) return b.startsWith(a.slice(0, -1));
  if (b.endsWith('*')) return a.startsWith(b.slice(0, -1));
  return a === b;
};

// What WooCommerce keeps in the browser for the cart and checkout. A shop must
// work before the visitor chooses, so no service may claim any of these.
const SHOP_KEYS = [
  'wc_fragments_*',
  'wc_cart_hash_*',
  'wc_cart_created',
  'woocommerce_items_in_cart',
  'woocommerce_cart_hash',
  'wp_woocommerce_session_*',
  'storeApiNonce',
  'storeApiCartHash',
  'storeApiCartData',
  'wc',
];

// Names set by infrastructure many sites share (Cloudflare, load balancers,
// PHP, WordPress itself). A site that doesn't use a service still has these, so
// naming one would pin the site's own cookie on that service.
const SHARED_NAMES = [
  '__cf_bm',
  '_cf_bm',
  '_cfuvid',
  'cf_clearance',
  '__cflb',
  'cf_chl_*',
  'INGRESSCOOKIE',
  'AWSALB',
  'AWSALBCORS',
  'PHPSESSID',
  'wordpress_test_cookie',
  'wordpress_logged_in_*',
  'wordpress_sec_*',
  'wordpress_rec_*',
  'wp-settings-*',
  'wp-postpass_*',
  'wp-resetpass-*',
  'wp-saving-post',
  'wp-autosave-*',
  'WP_DATA_USER_*',
  'wp_lang',
  'comment_author_*',
];

// WordPress's HTTP auth cookie is wordpress_<md5>, which can't use a plain
// wordpress_* prefix because plugins like Kit set wordpress_ck_subscriber_id.
const WP_AUTH_COOKIE = /^wordpress_(?:[0-9a-f]{32}|[0-9a-f]{1,32}\*)$/i;

// Whether a pattern with a * segment and another pattern claim the same
// addresses. A * stands for exactly one non-empty path segment, never the query.
// (A plain longer path is not this: the longest pattern wins, as for
// google.com/recaptcha, so it may sit under another service's host.)
export const sameAddresses = (a, b) => {
  const [x, y] = [a.split('/'), b.split('/')];
  return x.length === y.length && x.every((segment, i) => segment === y[i] || (i > 0 && (segment === '*' || y[i] === '*')));
};

// Deliberate cross-service inline overlaps that cannot be disambiguated by a
// single substring alone. Each pair is stored in sorted order as "id:pattern".
const ALLOWED_INLINE_OVERLAPS = new Set([
  'matomo:_paq.push(|piano-analytics:_paq.push(["sendEvent",',
]);

/**
 * @param {Map<string, {text: string, data: unknown}>} files services/<id>.json, keyed by id
 * @returns {string[]} problems, each naming the file
 */
export function checkServices(files) {
  const problems = [];
  const hosts = new Map();
  const inlines = new Map();
  const handles = new Map();
  const services = new Map();

  for (const [id, { text, data }] of files) {
    const where = `services/${id}.json`;
    if (!validateService(data)) {
      problems.push(...describe(validateService.errors).map((e) => `${where}: ${e}`));
      continue;
    }
    services.set(id, data);
    if (data.id !== id) problems.push(`${where}: the id is "${data.id}", but the file is named "${id}".`);
    if (text !== format(data)) problems.push(`${where}: not formatted. Run npm run format.`);

    // Hosts and frames share one space: a pattern is claimed once, by one list of one service.
    for (const host of [...(data.match.hosts ?? []), ...(data.match.frames ?? [])]) {
      if (hosts.has(host)) problems.push(`${where}: the host "${host}" is already claimed by ${hosts.get(host)}.`);
      hosts.set(host, id);
    }

    for (const pattern of data.match.inline ?? []) {
      if (inlines.has(pattern)) problems.push(`${where}: the inline pattern "${pattern}" is already claimed by ${inlines.get(pattern)}.`);
      inlines.set(pattern, id);
    }

    for (const handle of data.wordpress.handles) {
      if (handles.has(handle)) problems.push(`${where}: the WordPress handle "${handle}" is already claimed by ${handles.get(handle)}.`);
      handles.set(handle, id);
    }

    const cookieNames = data.cookies.map((c) => c.name);
    for (const name of new Set(cookieNames.filter((n, i) => cookieNames.indexOf(n) !== i))) {
      problems.push(`${where}: the cookie "${name}" is listed twice.`);
    }

    for (const pattern of [...data.storage, ...cookieNames]) {
      for (const key of SHOP_KEYS.filter((k) => nameMatches(k, pattern))) {
        problems.push(`${where}: "${pattern}" would hold back WooCommerce's "${key}", which a shop needs before any choice.`);
      }
    }

    // Storage keys live on the site's own origin, so a short one could be
    // the site's. Cookies a service sets on its own domain may be short.
    for (const key of data.storage.filter((k) => k.replace(/\*$/, '').length < 3)) problems.push(`${where}: "${key}" is too short to belong to one service.`);
    for (const pattern of [...data.storage, ...cookieNames]) {
      for (const name of SHARED_NAMES.filter((n) => nameMatches(n, pattern))) {
        problems.push(`${where}: "${pattern}" names "${name}", which many sites set without this service.`);
      }
      if (WP_AUTH_COOKIE.test(pattern)) {
        problems.push(`${where}: "${pattern}" names "wordpress_<hash>", which many sites set without this service.`);
      }
    }

    if (data.replacedBy === id) problems.push(`${where}: replacedBy points to itself.`);
    if (firstSentence(data.purpose).length > CARD_TEXT) problems.push(`${where}: the purpose's first sentence is longer than ${CARD_TEXT} characters.`);
  }

  // One service may keep literal patterns beside its own wildcard; two may not meet.
  for (const [pattern, id] of hosts) {
    if (!pattern.includes('/*')) continue;
    for (const [other, owner] of hosts) {
      if (owner !== id && sameAddresses(pattern, other)) problems.push(`services/${id}.json: the host "${pattern}" also covers "${other}", already claimed by ${owner}.`);
    }
  }

  // Inline patterns match by substring, so one service's pattern must not be
  // contained inside another's.
  for (const [pattern, id] of inlines) {
    for (const [other, owner] of inlines) {
      if (owner === id || pattern === other || !other.includes(pattern)) continue;
      const pair = [`${id}:${pattern}`, `${owner}:${other}`].sort().join('|');
      if (!ALLOWED_INLINE_OVERLAPS.has(pair)) problems.push(`services/${id}.json: the inline pattern "${pattern}" also matches ${owner}'s "${other}".`);
    }
  }

  for (const [id, data] of services) {
    const target = data.replacedBy === undefined ? undefined : services.get(data.replacedBy);
    if (data.replacedBy !== undefined && target === undefined) problems.push(`services/${id}.json: replacedBy names "${data.replacedBy}", which does not exist.`);
    if (target?.retired) problems.push(`services/${id}.json: replacedBy names "${data.replacedBy}", which is retired.`);
  }

  return problems;
}

/**
 * common.json: the trackers a consent tool may keep on every page.
 *
 * @param {{text: string, data: unknown}} file
 * @param {Map<string, object>} services valid services, keyed by id
 * @returns {string[]}
 */
export function checkCommon({ text, data }, services) {
  const where = 'common.json';
  if (typeof data?.description !== 'string' || !Array.isArray(data?.services) || Object.keys(data).length !== 2) {
    return [`${where}: an object with only "description" and "services" (a list of ids).`];
  }
  const problems = [];
  if (text !== format(data)) problems.push(`${where}: not formatted. Run npm run format.`);
  const ids = data.services;
  if (ids.some((id, i) => typeof id !== 'string' || (i > 0 && ids[i - 1] >= id))) problems.push(`${where}: list each id once, in alphabetical order.`);
  for (const id of ids.filter((id) => typeof id === 'string')) {
    const service = services.get(id);
    if (service === undefined) problems.push(`${where}: "${id}" is not a service.`);
    else if (service.category === 'essential') problems.push(`${where}: "${id}" is essential, so nothing about it is ever held back.`);
    else if (service.retired) problems.push(`${where}: "${id}" is retired.`);
  }

  return problems;
}

// Generic non-brand provider labels that should be translated per language.
// Real vendor legal names are never translated.
export const TRANSLATABLE_PROVIDERS = new Set(['This website']);

// Standard cookie lifetimes that plugins format directly with native plurals.
// Only lifetimes outside this set belong in translations/<locale>.json's lifetimes map.
export const STANDARD_LIFETIME = /^(Session|(?:Up to )?\d+ (?:second|minute|hour|day|week|month|year)s?)$/;

/**
 * @param {string} locale
 * @param {{text: string, data: unknown}} file translations/<locale>.json
 * @param {Map<string, object>} services valid services, keyed by id
 * @returns {string[]}
 */
export function checkTranslation(locale, { text, data }, services) {
  const where = `translations/${locale}.json`;
  const problems = [];

  if (!/^[a-z]{2,3}(_[A-Z]{2})?$/.test(locale)) problems.push(`${where}: name the file after a WordPress locale, such as de or pt_BR.`);
  if (!validateTranslation(data)) return [...problems, ...describe(validateTranslation.errors).map((e) => `${where}: ${e}`)];
  if (text !== format(data)) problems.push(`${where}: not formatted. Run npm run format.`);

  for (const [id, entry] of Object.entries(data)) {
    const service = services.get(id);
    if (service === undefined) {
      problems.push(`${where}: "${id}" is not a service.`);
      continue;
    }
    if (firstSentence(entry.purpose).length > CARD_TEXT_TRANSLATED) problems.push(`${where}: ${id}'s purpose's first sentence is longer than ${CARD_TEXT_TRANSLATED} characters.`);
    if (entry.provider !== undefined && !TRANSLATABLE_PROVIDERS.has(service.provider)) {
      problems.push(`${where}: ${id} has vendor provider "${service.provider}"; do not translate brand names.`);
    }
    if (entry.country !== undefined && service.dataCountry === '') {
      problems.push(`${where}: ${id} has no dataCountry to translate.`);
    }
    const cookieMap = new Map(service.cookies.map((c) => [c.name, c]));
    for (const name of Object.keys(entry.cookies ?? {})) {
      if (!cookieMap.has(name)) problems.push(`${where}: ${id} has no cookie "${name}".`);
    }
    for (const name of Object.keys(entry.lifetimes ?? {})) {
      const cookie = cookieMap.get(name);
      if (cookie === undefined) problems.push(`${where}: ${id} has no cookie "${name}".`);
      else if (STANDARD_LIFETIME.test(cookie.lifetime)) problems.push(`${where}: ${id}'s cookie "${name}" has standard lifetime "${cookie.lifetime}"; omit it from lifetimes.`);
    }
    const texts = [
      entry.purpose,
      ...(entry.provider === undefined ? [] : [entry.provider]),
      ...(entry.country === undefined ? [] : [entry.country]),
      ...Object.values(entry.cookies ?? {}),
      ...Object.values(entry.lifetimes ?? {}),
    ];
    for (const value of texts) {
      if (/[<>]/.test(value)) problems.push(`${where}: ${id} contains HTML: "${value}".`);
      if (/https?:\/\//.test(value)) problems.push(`${where}: ${id} contains a web address: "${value}".`);
    }
  }

  return problems;
}

/**
 * Checks that a translation covers every live service, cookie, generic provider,
 * dataCountry and non-standard cookie lifetime.
 * Run before releases (`npm run check:i18n`) rather than blocking contributor PRs.
 *
 * @param {string} locale
 * @param {{data: Record<string, {provider?: string, country?: string, cookies?: Record<string, string>, lifetimes?: Record<string, string>}>}} file
 * @param {Map<string, object>} services valid services, keyed by id
 * @returns {string[]}
 */
export function checkTranslationCompleteness(locale, { data }, services) {
  const where = `translations/${locale}.json`;
  const problems = [];
  if (!data || typeof data !== 'object' || Array.isArray(data)) return problems;

  for (const [id, service] of services) {
    if (service.retired) continue;
    if (!Object.hasOwn(data, id)) {
      problems.push(`${where}: missing service "${id}".`);
      continue;
    }
    const entry = data[id];
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
    if (TRANSLATABLE_PROVIDERS.has(service.provider) && !Object.hasOwn(entry, 'provider')) {
      problems.push(`${where}: ${id} is missing provider translation.`);
    }
    if (service.dataCountry !== '' && !Object.hasOwn(entry, 'country')) {
      problems.push(`${where}: ${id} is missing country translation.`);
    }
    const cookies = entry.cookies && typeof entry.cookies === 'object' && !Array.isArray(entry.cookies) ? entry.cookies : {};
    const lifetimes = entry.lifetimes && typeof entry.lifetimes === 'object' && !Array.isArray(entry.lifetimes) ? entry.lifetimes : {};
    for (const cookie of service.cookies) {
      if (!Object.hasOwn(cookies, cookie.name)) problems.push(`${where}: ${id} is missing cookie "${cookie.name}".`);
      if (!STANDARD_LIFETIME.test(cookie.lifetime) && !Object.hasOwn(lifetimes, cookie.name)) {
        problems.push(`${where}: ${id} is missing lifetime translation for "${cookie.name}".`);
      }
    }
  }

  return problems;
}

/**
 * Canonical lookup key for a row in cookies/open-cookie-database.json:
 * exact name when wildcard is 0, or prefix followed by `*` when wildcard is 1.
 *
 * @param {[string, number, ...unknown[]]} row
 * @returns {string}
 */
export const cookieKey = ([name, wildcard]) => (wildcard === 1 ? `${name}*` : name);

/**
 * Matchable pattern keys from cookies/open-cookie-database.json. Wildcards
 * shorter than 3 characters are skipped so they cannot claim unrelated cookies.
 *
 * @param {Array<[string, number, ...unknown[]]>} cookies
 * @returns {Set<string>}
 */
export function openCookieKeys(cookies) {
  const keys = new Set();
  for (const row of cookies) {
    if (!Array.isArray(row) || typeof row[0] !== 'string' || row[0] === '') continue;
    if (row[1] === 1 && row[0].length < 3) continue;
    keys.add(cookieKey(row));
  }
  return keys;
}

/**
 * @param {string} locale
 * @param {{text: string, data: unknown}} file translations/cookies/<locale>.json
 * @param {Set<string>} cookieKeys matchable keys from cookies/open-cookie-database.json
 * @param {Set<string>} [locales] locales that have translations/<locale>.json
 * @returns {string[]}
 */
export function checkCookieTranslation(locale, { text, data }, cookieKeys, locales) {
  const where = `translations/cookies/${locale}.json`;
  const problems = [];

  if (!/^[a-z]{2,3}(_[A-Z]{2})?$/.test(locale)) problems.push(`${where}: name the file after a WordPress locale, such as de or pt_BR.`);
  if (locales !== undefined && !locales.has(locale)) problems.push(`${where}: no matching translations/${locale}.json file.`);
  if (!validateCookieTranslation(data)) return [...problems, ...describe(validateCookieTranslation.errors).map((e) => `${where}: ${e}`)];
  if (text !== format(data)) problems.push(`${where}: not formatted. Run npm run format.`);

  for (const [name, entry] of Object.entries(data)) {
    if (!cookieKeys.has(name)) {
      problems.push(`${where}: "${name}" is not in cookies/open-cookie-database.json.`);
    }
    if (/[<>]/.test(entry.description)) problems.push(`${where}: ${name} contains HTML: "${entry.description}".`);
    if (/https?:\/\//.test(entry.description)) problems.push(`${where}: ${name} contains a web address: "${entry.description}".`);
  }

  return problems;
}

/**
 * Checks that every bundled locale covers the same set of translated Open
 * Cookie Database cookies. Run before releases (`npm run check:i18n`) rather
 * than blocking contributor PRs.
 *
 * @param {Map<string, {data: Record<string, {description: string}>}>} cookieTranslations
 * @param {Iterable<string>} locales bundled locales from translations/<locale>.json
 * @returns {string[]}
 */
export function checkCookieTranslationCompleteness(cookieTranslations, locales) {
  const keys = new Set();
  for (const { data } of cookieTranslations.values()) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) continue;
    for (const key of Object.keys(data)) keys.add(key);
  }
  if (keys.size === 0) return [];

  const sorted = [...keys].sort();
  const problems = [];
  for (const locale of locales) {
    const where = `translations/cookies/${locale}.json`;
    const file = cookieTranslations.get(locale);
    if (!file || !file.data || typeof file.data !== 'object' || Array.isArray(file.data)) {
      problems.push(`${where}: missing cookie translations file.`);
      continue;
    }
    for (const key of sorted) {
      if (!Object.hasOwn(file.data, key)) problems.push(`${where}: missing cookie "${key}".`);
    }
  }

  return problems;
}

/**
 * Checks that every logo in logos/ is credited under "## Logos" in CREDITS.md.
 *
 * @param {Iterable<string>} logoIds
 * @param {string} creditsText
 * @returns {string[]}
 */
export function checkLogoCredits(logoIds, creditsText) {
  const start = creditsText.search(/^## Logos\b/m);
  if (start < 0) return [...logoIds].map((id) => `logos/${id}.svg: not credited under "## Logos" in CREDITS.md.`);
  const rest = creditsText.slice(start + '## Logos'.length);
  const end = rest.search(/^## /m);
  const section = end < 0 ? rest : rest.slice(0, end);
  const credited = new Set();
  for (const [, list] of section.matchAll(/^- ([a-z0-9-]+(?:,\s*[a-z0-9-]+)*):/gm)) {
    for (const id of list.split(',')) credited.add(id.trim());
  }
  for (const [, id] of section.matchAll(/(?:^|,\s*)([a-z0-9]+(?:-[a-z0-9]+)*)\s+\(`[^`]+`\)/gm)) {
    credited.add(id);
  }
  return [...logoIds]
    .filter((id) => !credited.has(id))
    .map((id) => `logos/${id}.svg: not credited under "## Logos" in CREDITS.md.`);
}

// A logo is one colour on a 24×24 grid, made of path data only, so a site can
// draw it with no SVG parser and nothing in it can run.
export const LOGO_MAX = 4096;
const LOGO_PATH = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s+-]+$/;
const LOGO_FILE = /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="([^"]*)">\s*((?:<path\b[^<>]*\/>\s*)+)<\/svg>\s*$/;

/**
 * @param {string} id the file's name without .svg
 * @param {string} text logos/<id>.svg
 * @param {Set<string>} services every service id
 * @returns {{problems: string[], d: string}} the paths joined into one
 */
export function checkLogo(id, text, services) {
  const where = `logos/${id}.svg`;
  const problems = [];
  if (!services.has(id)) problems.push(`${where}: there is no service "${id}".`);
  if (Buffer.byteLength(text) > LOGO_MAX) problems.push(`${where}: larger than ${LOGO_MAX} bytes.`);
  const file = text.match(LOGO_FILE);
  if (file === null) return { problems: [...problems, `${where}: only <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"> with <path d="…"/> elements inside.`], d: '' };
  if (file[1] !== '0 0 24 24') problems.push(`${where}: the viewBox is "${file[1]}", not "0 0 24 24".`);

  const paths = [];
  const fills = new Set();
  for (const [, attributes] of file[2].matchAll(/<path\b([^<>]*)\/>/g)) {
    const pairs = [...attributes.matchAll(/\s*([a-z-]+)="([^"]*)"/g)];
    if (pairs.map((m) => m[0]).join('') !== attributes.replace(/\s+$/, '')) problems.push(`${where}: a path's attributes can't be read.`);
    for (const [, name, value] of pairs) {
      if (name === 'd') paths.push(value);
      else if (name === 'fill') fills.add(value);
      else problems.push(`${where}: a path has "${name}"; only d (and one fill colour) are allowed.`);
    }
  }
  if (fills.size > 1) problems.push(`${where}: ${fills.size} fill colours; a logo has one.`);
  if (paths.length === 0) problems.push(`${where}: no path data.`);
  for (const d of paths.filter((d) => !LOGO_PATH.test(d))) problems.push(`${where}: path data may hold only path commands and numbers: "${d.slice(0, 40)}…".`);

  const d = paths.map((p) => p.trim().replace(/\s+/g, ' ')).join(' ');
  return { problems, d: problems.length ? '' : d };
}

// Words and links that belong in no public file of this repository.
const PRIVATE = [
  [/github\.com\/(?:navidkashani|veronalabs)\/cookiehold(?![-\w])/, 'a link to a private repository'],
  [/\bTODO\b/, 'TODO'],
  [/\bFIXME\b/, 'FIXME'],
  // A service's own name may hold the word ("Muslim Pro"); the plugin's edition may not.
  [/(?<!\bMuslim )\bPro\b/, '"Pro"'],
  [/\bNexus\b/, '"Nexus"'],
  [/\bADRs?\b/, '"ADR"'],
];

/**
 * @param {string} path
 * @param {string} text
 * @returns {string[]}
 */
export function checkPublic(path, text) {
  const problems = [];
  text.split('\n').forEach((line, index) => {
    for (const [pattern, label] of PRIVATE) {
      if (pattern.test(line)) problems.push(`${path}:${index + 1}: ${label} has no place in a public file.`);
    }
  });

  return problems;
}
