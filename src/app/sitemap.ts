import type { MetadataRoute } from 'next';
import { cases } from '@/data/portfolio';
import { getPublishedInsights } from '@/data/insights';
import { absoluteUrl, siteConfig } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.url) return [];
  const staticRoutes = ['', 'about', 'work', 'resume', 'insights', 'contact', ...cases.map((item) => `work/${item.slug}`)];
  const articleRoutes = getPublishedInsights().map((article) => ({
    url: absoluteUrl(`/insights/${article.slug}`)!,
    lastModified: new Date(`${article.updatedDate ?? article.publicationDate}T00:00:00Z`),
    changeFrequency: 'monthly' as const,
    priority: 0.65,
  }));

  return [
    ...staticRoutes.map((path) => ({ url: absoluteUrl(`/${path}`)! })),
    ...articleRoutes,
  ];
}
