import { getPublishedInsights } from '@/data/insights';
import { absoluteUrl, siteConfig } from '@/data/site';
import type { Locale } from '@/i18n/routing';

export const dynamic = 'force-dynamic';

function escapeXml(value: string): string {
  return value.replace(/[<>&'\"]/g, (character) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '\"': '&quot;' })[character] ?? character);
}

export async function GET(request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale: requestedLocale } = await params;
  const locale: Locale = requestedLocale === 'es' ? 'es' : 'en';
  const origin = siteConfig.url ?? new URL(request.url).origin;
  const prefix = locale === 'es' ? '/es' : '';
  const insightsUrl = absoluteUrl(`${prefix}/insights`) ?? `${origin}${prefix}/insights`;
  const articles = getPublishedInsights(locale);
  const items = articles.map((article) => `
    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${escapeXml(`${origin}${prefix}/insights/${article.slug}`)}</link>
      <guid>${escapeXml(`${origin}${prefix}/insights/${article.slug}`)}</guid>
      <description>${escapeXml(article.description)}</description>
      <pubDate>${new Date(`${article.publicationDate}T00:00:00Z`).toUTCString()}</pubDate>
      <category>${escapeXml(article.category)}</category>
    </item>`).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0"><channel>
      <title>Cristian Roche — ${locale === 'es' ? 'Artículos' : 'Insights'}</title>
      <link>${escapeXml(insightsUrl)}</link>
      <description>${locale === 'es' ? 'Artículos sobre ingeniería, liderazgo, estrategia de producto e IA.' : 'Insights on engineering, leadership, product strategy, and AI.'}</description>
      <language>${locale}</language>${items}
    </channel></rss>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
