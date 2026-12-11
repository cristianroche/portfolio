import { AboutPage } from '@/components/pages/AboutPage';
import { JsonLd, createBreadcrumbSchema } from '@/components/seo/JsonLd';
import { profile } from '@/data/portfolio';
import { createRouteMetadata } from '@/data/metadata';
import { getLocalizedUrl } from '@/i18n/urls';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata() { const t = await getTranslations('Metadata'); return createRouteMetadata({ title: t('aboutTitle'), description: t('aboutDescription'), path: '/about', imageAlt: t('socialImageAlt'), openGraphType: 'profile' }); }

export default async function Page() {
  const [aboutUrl, homeUrl, common, resume] = await Promise.all([getLocalizedUrl('/about'), getLocalizedUrl('/'), getTranslations('Common'), getTranslations('Resume')]);
  return <>{aboutUrl && <JsonLd value={{ '@context': 'https://schema.org', '@type': 'ProfilePage', name: `${common('about')} ${profile.name}`, url: aboutUrl, mainEntity: { '@type': 'Person', name: profile.name, jobTitle: resume('title') } }} />}{aboutUrl && homeUrl && <JsonLd value={createBreadcrumbSchema([{ name: common('home'), path: homeUrl }, { name: common('about'), path: aboutUrl }])} />}<AboutPage /></>;
}
