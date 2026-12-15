import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseStoredLanguage,
  getLanguageDirection,
  normalizeRoutePath,
  getMatchedEditionId,
  getTranslatedPageDetails,
} from './i18nRouting';
import { TRANSLATIONS } from '../i18n/translations';
import { EDITIONS } from '../data/editions';

const BANNED_PATTERN = /pearos|spatial liquid|liquid gel|garuda|linux|sovereign|خودمختار|لینکس|السياد|سياد|لينكس/i;

function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(collectStrings);
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(collectStrings);
  }
  return [];
}

test('parseStoredLanguage defaults safely to en and accepts ur/ar', () => {
  assert.equal(parseStoredLanguage(null), 'en');
  assert.equal(parseStoredLanguage('fr'), 'en');
  assert.equal(parseStoredLanguage('ur'), 'ur');
  assert.equal(parseStoredLanguage('ar'), 'ar');
  assert.equal(parseStoredLanguage('en'), 'en');
});

test('getLanguageDirection returns rtl for Urdu and Arabic, ltr for English', () => {
  assert.equal(getLanguageDirection('en'), 'ltr');
  assert.equal(getLanguageDirection('ur'), 'rtl');
  assert.equal(getLanguageDirection('ar'), 'rtl');
});

test('normalizeRoutePath strips trailing slashes and maps aliases cleanly', () => {
  assert.equal(normalizeRoutePath('/'), '/');
  assert.equal(normalizeRoutePath('/downloads/'), '/downloads');
  assert.equal(normalizeRoutePath('/download/'), '/downloads');
  assert.equal(normalizeRoutePath('/edition/core/'), '/editions/core');
  assert.equal(normalizeRoutePath('/editions/server/'), '/editions/server');
  assert.equal(normalizeRoutePath('/editions/organization/'), '/editions/organization');
});

test('getMatchedEditionId extracts edition slug', () => {
  assert.equal(getMatchedEditionId('/editions/core'), 'core');
  assert.equal(getMatchedEditionId('/editions/ultra'), 'ultra');
  assert.equal(getMatchedEditionId('/editions/organization'), 'organization');
  assert.equal(getMatchedEditionId('/downloads'), undefined);
});

test('EDITIONS lists Organization under Enterprise & Core with 8 total editions', () => {
  assert.equal(EDITIONS.length, 8);
  const org = EDITIONS.find(e => e.id === 'organization');
  assert.ok(org, 'Expected organization edition to exist');
  assert.equal(org.category, 'Enterprise & Core');
  const enterpriseIds = EDITIONS.filter(e => e.category === 'Enterprise & Core').map(e => e.id);
  assert.deepEqual(enterpriseIds, ['core', 'server', 'organization']);
});

test('getTranslatedPageDetails resolves Urdu and Arabic translations for routes', () => {
  const urDownload = getTranslatedPageDetails('ur', '/downloads/');
  assert.equal(urDownload.cleanPath, '/downloads');
  assert.ok(urDownload.title.includes('ڈاؤن لوڈ'));

  const arCore = getTranslatedPageDetails('ar', '/editions/core');
  assert.equal(arCore.matchedEditionId, 'core');
  assert.equal(arCore.title, 'DeguOS Core');
  assert.ok(arCore.action.includes('تنزيل'));

  const enOrg = getTranslatedPageDetails('en', '/editions/organization');
  assert.equal(enOrg.matchedEditionId, 'organization');
  assert.equal(enOrg.title, 'DeguOS Organization Edition');
  assert.equal(enOrg.category, 'Enterprise & Core');
});

test('footer editions and communication links are translated in Urdu and Arabic', () => {
  for (const lang of ['ur', 'ar'] as const) {
    const f = TRANSLATIONS[lang].footer;
    for (const val of Object.values(f.editionsLinks)) {
      assert.ok(!/^[A-Za-z\s]+$/.test(val), `Expected translated edition link for ${lang}, got ${val}`);
    }
    for (const val of Object.values(f.communicationLinks)) {
      assert.ok(!/^[A-Za-z\s]+$/.test(val), `Expected translated communication link for ${lang}, got ${val}`);
    }
  }
});

test('no user-facing edition or translation strings contain removed terminology', () => {
  for (const text of collectStrings(EDITIONS)) {
    assert.equal(BANNED_PATTERN.test(text), false, `Banned term found in EDITIONS: ${text}`);
  }
  for (const lang of ['en', 'ur', 'ar'] as const) {
    for (const text of collectStrings(TRANSLATIONS[lang])) {
      assert.equal(BANNED_PATTERN.test(text), false, `Banned term found in TRANSLATIONS[${lang}]: ${text}`);
    }
  }
});
