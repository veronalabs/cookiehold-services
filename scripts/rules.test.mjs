import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { build, FORMAT } from './build.mjs';
import { convert } from './convert-cookies.mjs';
import { parseCsv } from './lib/csv.mjs';
import { checkCommon, checkCookieTranslation, checkCookieTranslationCompleteness, checkLogo, checkLogoCredits, checkPublic, checkServices, checkTranslation, checkTranslationCompleteness, cookieKey, format, openCookieKeys } from './lib/rules.mjs';

const service = (overrides = {}) => ({
  $schema: 'https://cdn.jsdelivr.net/gh/veronalabs/cookiehold-services@1/schema/service.json',
  id: 'example',
  version: 1,
  name: 'Example',
  provider: 'Example Ltd.',
  category: 'statistics',
  purpose: 'Measures visits.',
  privacyUrl: 'https://example.com/privacy',
  dataCountry: 'EU (Ireland)',
  legalBasis: 'consent',
  match: { hosts: ['cdn.example.com'] },
  cookies: [{ name: '_ex', lifetime: '1 year', purpose: 'Tells visitors apart.' }],
  storage: [],
  consentMode: { google: false, advanced: false },
  placeholder: null,
  wordpress: { plugins: [], handles: [] },
  sources: ['https://example.com/docs/cookies'],
  checked: '2026-10-27',
  ...overrides,
});

const files = (...services) => new Map(services.map((s) => [s.id, { text: format(s), data: s }]));
const only = (problems, text) => problems.filter((p) => p.includes(text));

test('a valid service passes', () => {
  assert.deepEqual(checkServices(files(service())), []);
});

test('storage keys allow @ and $ and cookie names allow % and $ while rejecting invalid characters', () => {
  const valid = service({
    cookies: [
      { name: 'crisp-client%2Fsession%2F*', lifetime: '6 months', purpose: 'Stores the chat session.' },
      { name: '$ice-conf', lifetime: 'Session', purpose: 'Stores widget settings.' },
    ],
    storage: ['@vlibras-widget', '@tripetto/runner-*', '$__or__*'],
  });
  assert.deepEqual(checkServices(files(valid)), []);

  for (const badCookie of ['bad name', 'a;b', 'a=b', 'a,b']) {
    const problems = checkServices(files(service({ cookies: [{ name: badCookie, lifetime: 'Session', purpose: 'Test.' }] })));
    assert.equal(only(problems, '/cookies/0/name').length, 1, badCookie);
  }
  for (const badStorage of ['bad key', 'a;b', 'a=b', '<script>']) {
    const problems = checkServices(files(service({ storage: [badStorage] })));
    assert.equal(only(problems, '/storage/0').length, 1, badStorage);
  }
});

test('WordPress plugin names can use capitals in the main file only', () => {
  const check = (path) => checkServices(files(service({ wordpress: { plugins: [path], handles: [] } })));
  assert.deepEqual(check('zoho-forms/zohoForms.php'), []);
  assert.deepEqual(check('pinterest-pin-it-button-on-image-hover-and-post/pinterest-pin-It-button.php'), []);
  for (const path of ['Zoho-forms/zohoForms.php', 'zoho-forms/zohoForms.PHP', 'zoho-forms/sub/zohoForms.php']) {
    assert.equal(only(check(path), '/wordpress/plugins/0').length, 1, path);
  }
});

test('a service must say where its facts come from and when they were checked', () => {
  const { sources, checked, ...rest } = service();
  const problems = checkServices(files(rest));
  assert.equal(only(problems, "'sources'").length, 1);
  assert.equal(only(problems, "'checked'").length, 1);
});

test('the id must match the file name', () => {
  const s = service();
  assert.equal(only(checkServices(new Map([['other', { text: format(s), data: s }]])), 'named "other"').length, 1);
});

test('two services may not claim one host', () => {
  const problems = checkServices(files(service(), service({ id: 'second' })));
  assert.equal(only(problems, 'already claimed by example').length, 1);
});

test('two services may not claim the same inline pattern or WordPress handle', () => {
  const first = service({ match: { hosts: ['a.example.com'], inline: ['window.FooInit('] }, wordpress: { plugins: [], handles: ['foo-sdk'] } });
  const second = service({ id: 'second', match: { hosts: ['b.example.com'], inline: ['window.FooInit('] }, wordpress: { plugins: [], handles: ['foo-sdk'] } });
  const problems = checkServices(files(first, second));
  assert.equal(only(problems, 'inline pattern "window.FooInit(" is already claimed by example').length, 1);
  assert.equal(only(problems, 'WordPress handle "foo-sdk" is already claimed by example').length, 1);
});

test('an inline pattern may not be a substring of another service\'s inline pattern', () => {
  const cal = service({ id: 'cal-com', match: { hosts: ['cal.com'], inline: ['Cal("init"'] } });
  const savvy = service({ id: 'savvycal', match: { hosts: ['savvycal.com'], inline: ['SavvyCal("init"'] } });
  assert.equal(only(checkServices(files(cal, savvy)), 'also matches savvycal\'s "SavvyCal("init""').length, 1);
  assert.equal(only(checkServices(files(savvy, cal)), 'also matches savvycal\'s "SavvyCal("init""').length, 1);
});

test('cal-com and savvycal inline patterns match their own snippets without colliding', () => {
  const cal = JSON.parse(readFileSync(new URL('../services/cal-com.json', import.meta.url), 'utf8'));
  const savvy = JSON.parse(readFileSync(new URL('../services/savvycal.json', import.meta.url), 'utf8'));
  const matches = (svc, snippet) => (svc.match.inline ?? []).some((p) => snippet.includes(p));
  for (const snippet of [
    'window.Cal("init", {});',
    'document.addEventListener("DOMContentLoaded", () => Cal("init", {}));',
    '\nCal("init", {origin:"https://cal.example"});',
    'fn();Cal(\'init\', {});',
    '()=>Cal("init", {});',
    'window.Cal("inline", {elementOrSelector:"#booking"});',
  ]) {
    assert.equal(matches(cal, snippet), true, snippet);
    assert.equal(matches(savvy, snippet), false, snippet);
  }
  const savvySnippet = 'SavvyCal("init"); SavvyCal("inline", {link:"team/intro", selector:"#booking"});';
  assert.equal(matches(savvy, savvySnippet), true);
  assert.equal(matches(cal, savvySnippet), false);
  for (const unrelated of [
    'const options = {canonicalLink: location.href};',
    'const options = {localLink: "/booking"};',
  ]) {
    assert.equal(matches(cal, unrelated), false, unrelated);
  }
});

test('a frame pattern is claimed like a host, across both lists', () => {
  const booking = service({ match: { hosts: ['assets.booking.example/js/'], frames: ['book.booking.example'] } });
  assert.deepEqual(checkServices(files(booking)), []);
  const takesFrame = service({ id: 'second', match: { hosts: ['book.booking.example'] } });
  assert.equal(only(checkServices(files(booking, takesFrame)), 'the host "book.booking.example" is already claimed by example').length, 1);
  const both = service({ match: { hosts: ['book.booking.example'], frames: ['book.booking.example'] } });
  assert.equal(only(checkServices(files(both)), 'is already claimed by example').length, 1);
});

test('a service may be known by its frames alone', () => {
  assert.deepEqual(checkServices(files(service({ match: { frames: ['book.booking.example'] } }))), []);
});

test('a consent-aware first-party WordPress plugin may have empty match and cookies', () => {
  const consentAware = service({
    id: 'wp-statistics',
    name: 'WP Statistics',
    provider: 'This website',
    privacyUrl: '',
    dataCountry: 'Stays on this website',
    match: {},
    cookies: [],
    storage: [],
    wordpress: { plugins: ['wp-statistics/wp-statistics.php'], handles: [] },
  });
  assert.deepEqual(checkServices(files(consentAware)), []);
  assert.notDeepEqual(checkServices(files(service({ match: {}, cookies: [], wordpress: { plugins: [], handles: [] } }))), []);
  assert.notDeepEqual(checkServices(files(service({ match: {}, cookies: [], wordpress: { plugins: ['wp-statistics/wp-statistics.php'], handles: ['wps-tracker'] } }))), []);
});

test('a wildcard may not cover another service\'s pattern', () => {
  const wild = service({ match: { hosts: ['cdn.example.com/*/x.js'] } });
  const literal = service({ id: 'second', match: { hosts: ['cdn.example.com/en/x.js'] } });
  const otherWild = service({ id: 'second', match: { hosts: ['cdn.example.com/en/*'] } });
  assert.equal(only(checkServices(files(wild, literal)), 'also covers "cdn.example.com/en/x.js", already claimed by second').length, 1);
  assert.equal(only(checkServices(files(wild, otherWild)), 'also covers').length, 2);
});

test('a wildcard may sit beside its own literal patterns, and a longer path beside it', () => {
  const own = service({ match: { hosts: ['cdn.example.com/*/x.js', 'cdn.example.com/en/x.js'] } });
  const deeper = service({ id: 'second', match: { hosts: ['cdn.example.com/a/b/x.js', 'cdn.example.com/en/y.js'] } });
  assert.deepEqual(checkServices(files(own, deeper)), []);
});

test('links must be https', () => {
  assert.notDeepEqual(checkServices(files(service({ privacyUrl: 'http://example.com/privacy' }))), []);
  assert.notDeepEqual(checkServices(files(service({ sources: ['http://example.com'] }))), []);
});

test('unconfirmed facts may be empty, never invented', () => {
  assert.deepEqual(checkServices(files(service({ provider: '', privacyUrl: '', dataCountry: '' }))), []);
});

test('texts have length limits', () => {
  assert.notDeepEqual(checkServices(files(service({ purpose: 'x'.repeat(141) }))), []);
});

test('files must be in the canonical layout', () => {
  const s = service();
  assert.equal(only(checkServices(new Map([['example', { text: JSON.stringify(s), data: s }]])), 'not formatted').length, 1);
});

test('no service may hold back what a WooCommerce shop needs', () => {
  assert.equal(only(checkServices(files(service({ storage: ['wc_*'] }))), 'WooCommerce').length, 3);
  for (const name of ['wc_fragments_9a8b7c6d', 'wc_cart_hash_9a8b7c6d', 'wp_woocommerce_session_9a8b7c6d', 'wp_woocommerce_session_*']) {
    assert.equal(only(checkServices(files(service({ cookies: [{ name, lifetime: 'Session', purpose: 'Cart.' }] }))), 'WooCommerce').length, 1, name);
  }
  assert.deepEqual(checkServices(files(service({ cookies: [{ name: 'wc_visitor', lifetime: 'Session', purpose: 'Visits.' }] }))), []);
});

test('no service may claim a name many sites share, or a very short one', () => {
  for (const name of [
    '__cf_bm',
    'cf_chl_rc_m',
    'cf_chl_rc_i',
    'cf_chl_2',
    'wp-settings-1',
    'wp-settings-42',
    'wp-settings-*',
    'wp-settings-time-42',
    'wp-settings-time-*',
    'wordpress_logged_in_9a8b7c6d',
    'wordpress_sec_9a8b7c6d',
    'wordpress_rec_9a8b7c6d',
    'wordpress_86a9106ae65537651a8e456835b316ab',
    'wordpress_86*',
    'wp-postpass_9a8b7c6d',
    'wp-resetpass-9a8b7c6d',
    'wp-saving-post',
    'comment_author_9a8b7c6d',
    'comment_author_email_9a8b7c6d',
    'comment_author_url_*',
  ]) {
    assert.equal(only(checkServices(files(service({ cookies: [{ name, lifetime: 'Session', purpose: 'Shared.' }] }))), 'many sites').length, 1, name);
  }
  for (const key of ['wp-autosave-1', 'WP_DATA_USER_42']) {
    assert.equal(only(checkServices(files(service({ storage: [key] }))), 'many sites').length, 1, key);
  }
  for (const name of ['wordpress_ck_subscriber_id', 'wordpress_ck*']) {
    assert.deepEqual(checkServices(files(service({ cookies: [{ name, lifetime: '1 year', purpose: 'Subscriber.' }] }))), [], name);
  }
  assert.equal(only(checkServices(files(service({ storage: ['zz'] }))), 'too short').length, 1);
});

test('replacedBy must name a live service', () => {
  assert.equal(only(checkServices(files(service({ replacedBy: 'missing' }))), 'does not exist').length, 1);
  const problems = checkServices(files(service({ replacedBy: 'next' }), service({ id: 'next', match: { hosts: ['next.example.com'] }, retired: true })));
  assert.equal(only(problems, 'is retired').length, 1);
});

test('common.json names live, non-essential services once, in order', () => {
  const live = new Map([
    ['a-one', service({ id: 'a-one' })],
    ['b-two', service({ id: 'b-two' })],
    ['gone', service({ id: 'gone', retired: true })],
    ['needed', service({ id: 'needed', category: 'essential' })],
  ]);
  const common = (ids) => {
    const data = { description: 'Kept on every page.', services: ids };
    return { text: format(data), data };
  };
  assert.deepEqual(checkCommon(common(['a-one', 'b-two']), live), []);
  assert.equal(only(checkCommon(common(['b-two', 'a-one']), live), 'alphabetical').length, 1);
  assert.equal(only(checkCommon(common(['a-one', 'a-one']), live), 'alphabetical').length, 1);
  assert.equal(only(checkCommon(common(['missing']), live), 'not a service').length, 1);
  assert.equal(only(checkCommon(common(['needed']), live), 'essential').length, 1);
  assert.equal(only(checkCommon(common(['gone']), live), 'retired').length, 1);
  assert.equal(checkCommon({ text: '[]', data: [] }, live).length, 1);
});

const services = new Map([['example', service()]]);
const translation = (data) => ({ text: format(data), data });

test('a valid translation passes', () => {
  assert.deepEqual(checkTranslation('de', translation({ example: { purpose: 'Misst Besuche.', country: 'EU (Irland)', cookies: { _ex: 'Unterscheidet Besucher.' }, machine: true } }), services), []);
  const selfHosted = new Map([['local', service({ id: 'local', provider: 'This website', dataCountry: '', cookies: [{ name: '_x', lifetime: 'Until cleared', purpose: 'Stores setting.' }] })]]);
  assert.deepEqual(checkTranslation('de', translation({ local: { provider: 'Diese Website', purpose: 'Misst Besuche.', cookies: { _x: 'Speichert Einstellung.' }, lifetimes: { _x: 'Bis zum Löschen' }, machine: true } }), selfHosted), []);
});

test('a translation must match a real service, cookie, generic provider, country and non-standard lifetime', () => {
  assert.equal(only(checkTranslation('de', translation({ nope: { purpose: 'X.' } }), services), 'not a service').length, 1);
  assert.equal(only(checkTranslation('de', translation({ example: { purpose: 'X.', cookies: { _other: 'Y.' } } }), services), 'no cookie').length, 1);
  assert.equal(only(checkTranslation('de', translation({ example: { purpose: 'X.', provider: 'Beispiel GmbH' } }), services), 'brand names').length, 1);
  assert.equal(only(checkTranslation('de', translation({ example: { purpose: 'X.', lifetimes: { _ex: '1 Jahr' } } }), services), 'standard lifetime').length, 1);
  assert.equal(only(checkTranslation('de', translation({ example: { purpose: 'X.', lifetimes: { _other: 'Bis zum Löschen' } } }), services), 'no cookie').length, 1);
  const noCountry = new Map([['example', service({ dataCountry: '' })]]);
  assert.equal(only(checkTranslation('de', translation({ example: { purpose: 'X.', country: 'EU' } }), noCountry), 'no dataCountry').length, 1);
});

test('translation completeness flags missing live services, cookies, generic providers, countries and non-standard lifetimes', () => {
  const catalog = new Map([
    ['example', service()],
    ['local', service({ id: 'local', match: { hosts: ['local.example.com'] }, provider: 'This website', dataCountry: '', cookies: [{ name: '_x', lifetime: 'Until cleared', purpose: 'Stores setting.' }] })],
    ['retired-one', service({ id: 'retired-one', match: { hosts: ['old.example.com'] }, retired: true })],
  ]);
  const full = {
    example: { purpose: 'Misst Besuche.', country: 'EU (Irland)', cookies: { _ex: 'Unterscheidet Besucher.' } },
    local: { provider: 'Diese Website', purpose: 'Misst Besuche.', cookies: { _x: 'Speichert Einstellung.' }, lifetimes: { _x: 'Bis zum Löschen' } },
  };
  assert.deepEqual(checkTranslationCompleteness('de', translation(full), catalog), []);
  assert.equal(only(checkTranslationCompleteness('de', translation({}), catalog), 'missing service').length, 2);
  const partial = {
    example: { purpose: 'Misst Besuche.' },
    local: { purpose: 'Misst Besuche.', cookies: { _x: 'Speichert Einstellung.' } },
  };
  const missing = checkTranslationCompleteness('de', translation(partial), catalog);
  assert.equal(only(missing, 'missing cookie "_ex"').length, 1);
  assert.equal(only(missing, 'missing country translation').length, 1);
  assert.equal(only(missing, 'missing provider translation').length, 1);
  assert.equal(only(missing, 'missing lifetime translation for "_x"').length, 1);
  assert.deepEqual(checkTranslationCompleteness('de', translation({ example: null, local: null }), catalog), []);
  assert.equal(only(checkTranslationCompleteness('de', translation({ example: { purpose: 'Misst Besuche.', country: 'EU (Irland)', cookies: 'bad' }, local: full.local }), catalog), 'missing cookie "_ex"').length, 1);
  const protoCatalog = new Map([
    ['constructor', service({ id: 'constructor', match: { hosts: ['ctor.example.com'] }, dataCountry: '', cookies: [] })],
    ['example', service({ dataCountry: '', cookies: [{ name: 'toString', lifetime: 'Until cleared', purpose: 'Test.' }] })],
  ]);
  const protoProblems = checkTranslationCompleteness('de', translation({ example: { purpose: 'Misst Besuche.' } }), protoCatalog);
  assert.equal(only(protoProblems, 'missing service "constructor"').length, 1);
  assert.equal(only(protoProblems, 'missing cookie "toString"').length, 1);
  assert.equal(only(protoProblems, 'missing lifetime translation for "toString"').length, 1);
});

test('every logo must be credited under Logos in CREDITS.md', () => {
  const credits = [
    '# Credits',
    '',
    '## Intro',
    '',
    'ignored-id (`ignored`)',
    '',
    '## Logos',
    '',
    '### Simple Icons',
    '',
    'example (`example-slug`), second-one (`second`)',
    '',
    '### Press kits',
    '',
    '- group-a, group-b: Press kit https://reviews.io/front/brand-guidelines',
    '',
    '## Other',
    '',
    '- outside-id: https://example.com',
  ].join('\n');
  assert.deepEqual(checkLogoCredits(['example', 'second-one', 'group-a', 'group-b'], credits), []);
  assert.equal(only(checkLogoCredits(['front', 'example-slug', 'missing-logo', 'ignored-id', 'outside-id'], credits), 'not credited').length, 5);
});

test('a translation holds no HTML or links', () => {
  assert.equal(only(checkTranslation('de', translation({ example: { purpose: '<b>X</b>.' } }), services), 'HTML').length, 1);
  assert.equal(only(checkTranslation('de', translation({ example: { purpose: 'Siehe https://x.example.' } }), services), 'web address').length, 1);
  assert.equal(only(checkTranslation('de', translation({ example: { purpose: 'X.', country: '<b>EU</b>' } }), services), 'HTML').length, 1);
  const custom = new Map([['local', service({ id: 'local', provider: 'This website', dataCountry: '', cookies: [{ name: '_x', lifetime: 'Until cleared', purpose: 'X.' }] })]]);
  assert.equal(only(checkTranslation('de', translation({ local: { purpose: 'X.', provider: 'https://x.example', lifetimes: { _x: '<i>Nie</i>' } } }), custom), 'web address').length, 1);
  assert.equal(only(checkTranslation('de', translation({ local: { purpose: 'X.', provider: 'https://x.example', lifetimes: { _x: '<i>Nie</i>' } } }), custom), 'HTML').length, 1);
});

test('a translation file is named after a WordPress locale', () => {
  assert.equal(only(checkTranslation('German', translation({}), services), 'WordPress locale').length, 1);
  assert.deepEqual(checkTranslation('pt_BR', translation({}), services), []);
});

test('public files carry no private links or internal words', () => {
  assert.equal(checkPublic('README.md', `See https://github.com/veronalabs/${'cookiehold'}/issues/1`).length, 1);
  assert.equal(checkPublic('README.md', `See https://github.com/navidkashani/${'cookiehold'}/issues/1`).length, 1);
  assert.equal(checkPublic('README.md', 'See https://github.com/veronalabs/cookiehold-services').length, 0);
  for (const word of ['TO' + 'DO', 'FIX' + 'ME', 'P' + 'ro', 'Nex' + 'us', 'A' + 'DR']) {
    assert.equal(checkPublic('README.md', `A ${word} here.`).length, 1, word);
  }
  assert.equal(checkPublic('README.md', 'A process, a product, provider.').length, 0);
  assert.equal(checkPublic('services/muslim-pro.json', '"name": "Muslim Pro prayer times widget",').length, 0);
  assert.equal(checkPublic('README.md', `Muslim Pro, and the ${'P'}ro edition.`).length, 1);
});

test('a purpose\'s first sentence fits on a card', () => {
  assert.deepEqual(checkServices(files(service({ purpose: 'Measures visits. Then says a great deal more about what it does.' }))), []);
  assert.equal(only(checkServices(files(service({ purpose: 'Measures visits, conversions, audiences and a lot more.' }))), 'first sentence').length, 1);
  const translation = { example: { purpose: `${'Mesure les visites '.repeat(4)}.` } };
  assert.equal(only(checkTranslation('fr', { text: format(translation), data: translation }, new Map([['example', service()]])), 'first sentence').length, 1);
});

const svg = (inner, viewBox = '0 0 24 24') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${inner}</svg>\n`;
const ids = new Set(['example']);

test('a logo is one colour of path data on a 24×24 grid', () => {
  assert.deepEqual(checkLogo('example', svg('<path d="M0 0h24v24H0z"/><path d="M1 1L2 2z"/>'), ids), { problems: [], d: 'M0 0h24v24H0z M1 1L2 2z' });
  assert.deepEqual(checkLogo('example', svg('<path fill="#000" d="M0 0h24z"/>'), ids).problems, []);
  const fails = (text, word, id = 'example') => assert.equal(only(checkLogo(id, text, ids).problems, word).length, 1, `${text} should fail on ${word}`);
  fails(svg('<path d="M0 0h24z"/>'), 'no service', 'unknown');
  fails(svg('<path d="M0 0h24z"/>', '0 0 48 48'), 'viewBox');
  fails(svg('<circle r="4"/>'), 'only <svg');
  fails(svg('<path d="M0 0h24z"/><script>alert(1)</script>'), 'only <svg');
  fails(svg('<path d="M0 0h24z" onload="x()"/>'), '"onload"');
  fails(svg('<path d="M0 0h24z" style="fill:red"/>'), '"style"');
  fails(svg('<path fill="#000" d="M0 0z"/><path fill="#fff" d="M1 1z"/>'), 'fill colours');
  fails(svg('<path d="M0 0 url(#x)"/>'), 'path commands');
  fails(svg(`<path d="M0 0${' L1 1'.repeat(1000)}"/>`), 'larger than');
});

test('the CSV reader handles quotes and line breaks', () => {
  assert.deepEqual(parseCsv('a,"b,""c""\nd",e\r\nf,g,h\n'), [['a', 'b,"c"\nd', 'e'], ['f', 'g', 'h']]);
});

test('the cookie conversion maps categories and drops duplicates', () => {
  const csv = [
    'ID,Platform,Category,Cookie / Data Key name,Domain,Description,Retention period,Data Controller,User Privacy & GDPR Rights Portals,Wildcard match',
    '1,Google,Analytics,_ga,,Tells  users apart. ,2 years,Google,,0',
    '2,Google,Analytics,_ga,,Again.,2 years,Google,,0',
    '3,Hotjar,Marketing,_hj,,Prefix.,1 year,Hotjar,,1',
    '4,Odd,Unknown,odd,,Skipped.,1 year,Odd,,0',
    '5,Site,Security,,,No name.,1 year,Site,,0',
  ].join('\n');
  assert.deepEqual(convert(csv), [
    ['_ga', 0, 'statistics', 'Google', '2 years', 'Tells users apart.'],
    ['_hj', 1, 'marketing', 'Hotjar', '1 year', 'Prefix.'],
  ]);
});

test('cookie keys map exact and matchable wildcard entries from the Open Cookie Database', () => {
  assert.equal(cookieKey(['PHPSESSID', 0]), 'PHPSESSID');
  assert.equal(cookieKey(['wp-settings-', 1]), 'wp-settings-*');
  const keys = openCookieKeys([
    ['PHPSESSID', 0, 'essential', 'PHP.net', 'Sessions', 'Session.'],
    ['wp-settings-', 1, 'essential', 'WordPress', '1 year', 'Settings.'],
    ['_s', 1, 'statistics', 'Marfeel', 'Session', 'Short wildcard skipped.'],
    ['', 0, 'essential', 'Site', 'Session', 'Empty name skipped.'],
  ]);
  assert.deepEqual([...keys].sort(), ['PHPSESSID', 'wp-settings-*']);
});

test('cookie translations must match real Open Cookie Database entries and follow formatting rules', () => {
  const keys = new Set(['PHPSESSID', 'wp-settings-*']);
  const locales = new Set(['de', 'pt_BR']);
  const valid = {
    PHPSESSID: { description: 'Behält die PHP-Sitzung bei.', machine: true },
    'wp-settings-*': { description: 'Speichert WordPress-Einstellungen.' },
  };
  assert.deepEqual(checkCookieTranslation('de', translation(valid), keys, locales), []);
  assert.deepEqual(checkCookieTranslation('pt_BR', translation({}), keys, locales), []);
  assert.equal(only(checkCookieTranslation('German', translation(valid), keys, new Set(['German'])), 'WordPress locale').length, 1);
  assert.equal(only(checkCookieTranslation('sv', translation(valid), keys, locales), 'no matching translations/sv.json').length, 1);
  assert.equal(only(checkCookieTranslation('de', { text: JSON.stringify(valid), data: valid }, keys, locales), 'not formatted').length, 1);
  assert.equal(only(checkCookieTranslation('de', translation({ unknown_cookie: { description: 'Test.' } }), keys, locales), 'not in cookies/open-cookie-database.json').length, 1);
  assert.equal(only(checkCookieTranslation('de', translation({ PHPSESSID: { description: '<b>Test</b>.' } }), keys, locales), 'HTML').length, 1);
  assert.equal(only(checkCookieTranslation('de', translation({ PHPSESSID: { description: 'Siehe https://example.com.' } }), keys, locales), 'web address').length, 1);
  assert.notDeepEqual(checkCookieTranslation('de', translation({ PHPSESSID: { description: 'x'.repeat(151) } }), keys, locales), []);
  assert.notDeepEqual(checkCookieTranslation('de', translation({ '': { description: 'Empty key.' } }), keys, locales), []);
  assert.notDeepEqual(checkCookieTranslation('de', translation({ PHPSESSID: { purpose: 'Wrong field.' } }), keys, locales), []);
});

test('cookie translation completeness checks locale parity safely', () => {
  const locales = new Set(['de', 'fr']);
  assert.deepEqual(checkCookieTranslationCompleteness(new Map(), locales), []);
  const full = new Map([
    ['de', translation({ PHPSESSID: { description: 'Sitzung.' }, constructor: { description: 'Proto.' } })],
    ['fr', translation({ PHPSESSID: { description: 'Session.' }, constructor: { description: 'Proto.' } })],
  ]);
  assert.deepEqual(checkCookieTranslationCompleteness(full, locales), []);
  const partial = new Map([
    ['de', translation({ PHPSESSID: { description: 'Sitzung.' }, constructor: { description: 'Proto.' }, toString: { description: 'Proto.' } })],
    ['fr', translation({ PHPSESSID: { description: 'Session.' } })],
  ]);
  const problems = checkCookieTranslationCompleteness(partial, locales);
  assert.equal(only(problems, 'missing cookie "constructor"').length, 1);
  assert.equal(only(problems, 'missing cookie "toString"').length, 1);
  const missingLocale = new Map([['de', translation({ PHPSESSID: { description: 'Sitzung.' } })]]);
  assert.equal(only(checkCookieTranslationCompleteness(missingLocale, locales), 'missing cookie translations file').length, 1);
});

test('build embeds cookie translations in i18n bundles with machine stripped', () => {
  const out = build();
  const runtimeIndex = JSON.parse(out['index.json']);
  assert.equal(runtimeIndex.format, FORMAT);
  for (const entry of runtimeIndex.files) {
    assert.match(entry.path, /^(services|cookies|logos)\.json$|^i18n\/[a-z]{2,3}(_[A-Za-z0-9]+)*\.json$/);
  }
  for (const locale of ['ar', 'de', 'es', 'fr', 'it', 'nl', 'pl', 'pt']) {
    const bundle = JSON.parse(out[`i18n/${locale}.json`]);
    assert.equal(bundle.format, FORMAT);
    assert.equal(bundle.locale, locale);
    assert.ok(bundle.cookies && typeof bundle.cookies === 'object' && !Array.isArray(bundle.cookies), `i18n/${locale}.json has cookies map`);
    const source = JSON.parse(readFileSync(new URL(`../translations/cookies/${locale}.json`, import.meta.url), 'utf8'));
    assert.deepEqual(Object.keys(bundle.cookies), Object.keys(source));
    for (const [key, value] of Object.entries(bundle.cookies)) {
      assert.equal(typeof value, 'string');
      assert.equal(value, source[key].description);
    }
  }
});
