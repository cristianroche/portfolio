import { InsightsPage } from '@/components/pages/InsightsPage';
import { getPublishedInsights } from '@/data/insights';
import { absoluteUrl } from '@/data/site';
import { JsonLd, createBreadcrumbSchema } from '@/components/seo/JsonLd';
import { createRouteMetadata } from '@/data/metadata';

export const metadata = createRouteMetadata({
  title: 'Insights on Engineering, Leadership & AI',
  description: 'Exploring the intersection of people, technology, product strategy, and artificial intelligence through practical experience and continuous learning.',
  path: '/insights',
  imageAlt: 'Cristian Roche — insights on engineering, leadership, and AI',
  rss: { url: '/insights/feed.xml', title: 'Cristian Roche — Insights RSS' },
});

export default function Page() {
  const homeUrl = absoluteUrl('/');
  const insightsUrl = absoluteUrl('/insights');
  return <>{homeUrl && insightsUrl && <JsonLd value={{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Insights on Engineering, Leadership & AI', url: insightsUrl }} />}{homeUrl && insightsUrl && <JsonLd value={createBreadcrumbSchema([{ name: 'Home', path: homeUrl }, { name: 'Insights', path: insightsUrl }])} />}<InsightsPage articles={getPublishedInsights()} /></>;
}
