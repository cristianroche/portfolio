import { InsightsPage } from '@/components/pages/InsightsPage';
import { getPublishedInsights } from '@/data/insights';
import { JsonLd, createBreadcrumbSchema } from '@/components/seo/JsonLd';
import { createRouteMetadata } from '@/data/metadata';
import { getLocale, getTranslations } from 'next-intl/server';
import { getLocalizedUrl } from '@/i18n/urls';
import type { Locale } from '@/i18n/routing';

export async function generateMetadata() { const t = await getTranslations('Metadata'); return createRouteMetadata({ title: t('insightsTitle'), description: t('insightsDescription'), path: '/insights', imageAlt: t('socialImageAlt'), rss: { url: '/insights/feed.xml', title: 'Cristian Roche — Insights RSS' } }); }

export default async function Page() {
  const locale = await getLocale() as Locale;
  const [homeUrl, insightsUrl, common, t] = await Promise.all([getLocalizedUrl('/'), getLocalizedUrl('/insights'), getTranslations('Common'), getTranslations('Insights')]);
  return <>{homeUrl && insightsUrl && <JsonLd value={{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: t('title'), inLanguage: locale, url: insightsUrl }} />}{homeUrl && insightsUrl && <JsonLd value={createBreadcrumbSchema([{ name: common('home'), path: homeUrl }, { name: t('label'), path: insightsUrl }])} />}<InsightsPage articles={getPublishedInsights(locale)} /></>;
}
