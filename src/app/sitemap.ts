import type { MetadataRoute } from 'next';
import { cases } from '@/data/portfolio';
import { getPublishedInsights } from '@/data/insights';
import { absoluteUrl, siteConfig } from '@/data/site';
import { getPathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.url) return [];
  const staticRoutes = ['', 'about', 'work', 'resume', 'insights', 'contact', ...cases.map((item) => `work/${item.slug}`)];
  const localized = (path: string, options: { lastModified?: Date; changeFrequency?: 'monthly'; priority?: number } = {}) => {
    const languages = Object.fromEntries(routing.locales.map((locale) => [locale, absoluteUrl(getPathname({ locale, href: (path || '/') as never }))!]));
    return routing.locales.map((locale) => ({
      url: absoluteUrl(getPathname({ locale, href: (path || '/') as never }))!,
      alternates: { languages },
      ...options,
    }));
  };
  const articleRoutes = routing.locales.flatMap((locale) => getPublishedInsights(locale).map((article) => {
    const languages = Object.fromEntries(routing.locales.flatMap((alternateLocale) => getPublishedInsights(alternateLocale).some((candidate) => candidate.slug === article.slug)
      ? [[alternateLocale, absoluteUrl(getPathname({ locale: alternateLocale, href: `/insights/${article.slug}` as never }))!]] : []));
    return {
      url: absoluteUrl(getPathname({ locale, href: `/insights/${article.slug}` as never }))!,
      alternates: { languages },
      lastModified: new Date(`${article.updatedDate ?? article.publicationDate}T00:00:00Z`),
      changeFrequency: 'monthly' as const,
      priority: 0.65,
    };
  }));

  return [...staticRoutes.flatMap((path) => localized(path)), ...articleRoutes];
}
