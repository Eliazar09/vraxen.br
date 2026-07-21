import type { MetadataRoute } from 'next';
import { services } from '@/content/services';
import { projects } from '@/content/projects';
import { hreflang } from '@/config/i18n';

const BASE_URL = 'https://www.vraxen.online';

/** hreflang languages para o sitemap (sem x-default, que não é aceito aqui). */
function langs(ptPath: string) {
  const { ['x-default']: _xd, ...rest } = hreflang(ptPath);
  return rest as Record<string, string>;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'weekly', priority: 1, alternates: { languages: langs('') } },
    { url: `${BASE_URL}/servicos`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9, alternates: { languages: langs('/servicos') } },
    { url: `${BASE_URL}/projetos`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8, alternates: { languages: langs('/projetos') } },
    { url: `${BASE_URL}/sobre`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7, alternates: { languages: langs('/sobre') } },
    { url: `${BASE_URL}/vagas`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.6, alternates: { languages: langs('/vagas') } },
    { url: `${BASE_URL}/contato`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8, alternates: { languages: langs('/contato') } },
    { url: `${BASE_URL}/politica-de-privacidade`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3, alternates: { languages: langs('/politica-de-privacidade') } },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${BASE_URL}/servicos/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.85,
    alternates: { languages: langs(`/servicos/${s.slug}`) },
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${BASE_URL}/projetos/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes];
}
