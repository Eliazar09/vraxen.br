/* i18n / hreflang, estrutura de subpastas
   PT-BR  → https://www.vraxen.online/
   ES     → https://www.vraxen.online/es
   EN     → https://www.vraxen.online/en
   x-default → PT-BR
*/

export const LOCALE = 'pt-BR' as const;

const ORIGIN = 'https://www.vraxen.online';
const BASE = { 'pt-BR': '', es: '/es', en: '/en' } as const;

/* Mapa de rotas equivalentes entre idiomas.
   chave = caminho PT (sem barra final, '' = home) */
const ROUTE_MAP: Record<string, { es: string; en: string }> = {
  '': { es: '', en: '' },
  '/servicos': { es: '/servicios', en: '/services' },
  '/servicos/sites': { es: '/servicios/sitios', en: '/services/websites' },
  '/servicos/sistemas': { es: '/servicios/sistemas', en: '/services/systems' },
  '/servicos/automacao': { es: '/servicios/automatizacion', en: '/services/automation' },
  '/projetos': { es: '/proyectos', en: '/projects' },
  '/sobre': { es: '/nosotros', en: '/about' },
  '/vagas': { es: '/empleos', en: '/careers' },
  '/contato': { es: '/contacto', en: '/contact' },
  '/politica-de-privacidade': { es: '/politica-de-privacidad', en: '/privacy-policy' },
};

/** Bloco `alternates.languages` (hreflang) para uma rota PT. */
export function hreflang(ptPath: string): Record<string, string> {
  const key = ptPath.replace(/\/$/, '');
  const map = ROUTE_MAP[key] ?? { es: key, en: key };
  return {
    'pt-BR': `${ORIGIN}${BASE['pt-BR']}${key || '/'}`,
    es: `${ORIGIN}${BASE.es}${map.es || '/'}`,
    en: `${ORIGIN}${BASE.en}${map.en || '/'}`,
    'x-default': `${ORIGIN}${key || '/'}`,
  };
}

/** Helper para `alternates` completo (canonical + languages). */
export function alternates(ptPath: string) {
  const key = ptPath.replace(/\/$/, '');
  return {
    canonical: key || '/',
    languages: hreflang(key),
  };
}
