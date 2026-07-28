/* i18n / hreflang, subdomain structure (same routes in all 3 languages).
   PT-BR  -> https://www.vraxen.online/
   ES     -> https://es.vraxen.online/
   EN     -> https://en.vraxen.online/
   x-default -> PT-BR
*/

export const LOCALE = 'pt-BR' as const;

const BASE = {
  'pt-BR': 'https://www.vraxen.online',
  es: 'https://es.vraxen.online',
  en: 'https://en.vraxen.online',
} as const;

function build(base: string, path: string): string {
  const p = path.replace(/\/$/, '');
  return `${base}${p || '/'}`;
}

/** `alternates.languages` (hreflang) block for a route (absolute per-subdomain URLs). */
export function hreflang(path: string): Record<string, string> {
  return {
    'pt-BR': build(BASE['pt-BR'], path),
    es: build(BASE.es, path),
    en: build(BASE.en, path),
    'x-default': build(BASE['pt-BR'], path),
  };
}

/** Full `alternates` (relative canonical resolved by metadataBase + languages). */
export function alternates(path: string) {
  const p = path.replace(/\/$/, '');
  return {
    canonical: p || '/',
    languages: hreflang(path),
  };
}
