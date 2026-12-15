import { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

export function parseStoredLanguage(raw: string | null | undefined): Language {
  if (raw === 'ur' || raw === 'ar' || raw === 'en') {
    return raw;
  }
  return 'en';
}

export function getLanguageDirection(lang: Language): 'ltr' | 'rtl' {
  return lang === 'en' ? 'ltr' : 'rtl';
}

export function normalizeRoutePath(path: string): string {
  const withLeadingSlash = path.startsWith('/') ? path : `/${path}`;
  let clean = withLeadingSlash !== '/' && withLeadingSlash.endsWith('/')
    ? withLeadingSlash.slice(0, -1)
    : withLeadingSlash;

  clean = clean.replace(/^\/edition\//, '/editions/');
  if (clean === '/download') {
    clean = '/downloads';
  }
  return clean;
}

export function getMatchedEditionId(cleanPath: string): string | undefined {
  const match = cleanPath.match(/^\/editions\/([a-z-]+)$/);
  return match ? match[1] : undefined;
}

export function getPageCategoryKey(
  cleanPath: string
): keyof (typeof TRANSLATIONS)['en']['pages']['categories'] | null {
  if (cleanPath === '/editions') return 'editions';
  if (
    cleanPath === '/editions/core' ||
    cleanPath === '/editions/server' ||
    cleanPath === '/editions/organization'
  ) {
    return 'enterpriseCore';
  }
  if (
    cleanPath === '/editions/lite' ||
    cleanPath === '/editions/desktop' ||
    cleanPath === '/editions/premium' ||
    cleanPath === '/editions/ultra'
  ) {
    return 'flagshipPersonal';
  }
  if (cleanPath === '/editions/education') return 'academic';
  if (cleanPath === '/downloads') return 'downloads';
  if (cleanPath.startsWith('/resources')) return 'resources';
  if (cleanPath.startsWith('/legal')) return 'legal';
  if (cleanPath.startsWith('/trust')) return 'trust';
  return null;
}

export function getTranslatedPageDetails(lang: Language, rawPath: string) {
  const cleanPath = normalizeRoutePath(rawPath);
  const matchedEditionId = getMatchedEditionId(cleanPath);
  const pages = TRANSLATIONS[lang].pages;
  const fallbackRoute = pages.routes['/resources'] || Object.values(pages.routes)[0];
  const route = pages.routes[cleanPath] || fallbackRoute;
  const catKey = getPageCategoryKey(cleanPath);
  const category = catKey ? pages.categories[catKey] : TRANSLATIONS[lang].footer.khwarizmTitle;

  return {
    cleanPath,
    matchedEditionId,
    category,
    title: route.title,
    desc: route.desc,
    action: route.action,
    content: route.content,
  };
}
