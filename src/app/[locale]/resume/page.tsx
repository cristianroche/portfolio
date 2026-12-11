import { getTranslations } from 'next-intl/server';
import { ResumePage } from '@/components/pages/ResumePage';
import { JsonLd, createBreadcrumbSchema } from '@/components/seo/JsonLd';
import { createRouteMetadata } from '@/data/metadata';
import { getLocalizedUrl } from '@/i18n/urls';

export async function generateMetadata() { const t = await getTranslations('Metadata'); return createRouteMetadata({ title: t('resumeTitle'), description: t('resumeDescription'), path: '/resume', imageAlt: t('socialImageAlt'), openGraphType: 'profile' }); }

export default async function Page() {
  const [resumeUrl, homeUrl, common] = await Promise.all([getLocalizedUrl('/resume'), getLocalizedUrl('/'), getTranslations('Common')]);
  return <>{resumeUrl && <JsonLd value={{ '@context': 'https://schema.org', '@type': 'ProfilePage', name: `${common('resume')} — Cristian Roche`, url: resumeUrl }} />}{resumeUrl && homeUrl && <JsonLd value={createBreadcrumbSchema([{ name: common('home'), path: homeUrl }, { name: common('resume'), path: resumeUrl }])} />}<ResumePage /></>;
}
