import { getTranslations } from 'next-intl/server';
import { WorkPage } from '@/components/pages/WorkPage';
import { JsonLd, createBreadcrumbSchema } from '@/components/seo/JsonLd';
import { createRouteMetadata } from '@/data/metadata';
import { getLocalizedUrl } from '@/i18n/urls';

export async function generateMetadata() { const t = await getTranslations('Metadata'); return createRouteMetadata({ title: t('workTitle'), description: t('workDescription'), path: '/work', imageAlt: t('socialImageAlt') }); }

export default async function Page() {
  const [homeUrl, workUrl, common] = await Promise.all([getLocalizedUrl('/'), getLocalizedUrl('/work'), getTranslations('Common')]);
  return <>{homeUrl && workUrl && <JsonLd value={createBreadcrumbSchema([{ name: common('home'), path: homeUrl }, { name: common('work'), path: workUrl }])} />}<WorkPage /></>;
}
