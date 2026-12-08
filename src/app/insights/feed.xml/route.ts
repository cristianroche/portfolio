import { getPublishedInsights } from '@/data/insights';
import { absoluteUrl, siteConfig } from '@/data/site';

export const dynamic = 'force-dynamic';

function escapeXml(value: string): string {
  return value.replace(/[<>&'\"]/g, (character) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '\"': '&quot;' })[character] ?? character);
}

export function GET(request: Request) {
  const origin = siteConfig.url ?? new URL(request.url).origin;
  const insightsUrl = absoluteUrl('/insights') ?? `${origin}/insights`;
  const articles = getPublishedInsights();
  const items = articles.map((article) => `
    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${escapeXml(`${origin}/insights/${article.slug}`)}</link>
      <guid>${escapeXml(`${origin}/insights/${article.slug}`)}</guid>
      <description>${escapeXml(article.description)}</description>
      <pubDate>${new Date(`${article.publicationDate}T00:00:00Z`).toUTCString()}</pubDate>
      <category>${escapeXml(article.category)}</category>
    </item>`).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0"><channel>
      <title>Cristian Roche — Insights</title>
      <link>${escapeXml(insightsUrl)}</link>
      <description>Insights on engineering, leadership, product strategy, and AI.</description>
      <language>en</language>${items}
    </channel></rss>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
