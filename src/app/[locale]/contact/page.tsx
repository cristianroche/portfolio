import { getTranslations } from 'next-intl/server';
import { ContactPage } from '@/components/pages/ContactPage';
import { JsonLd, createBreadcrumbSchema } from '@/components/seo/JsonLd';
import { profile } from '@/data/portfolio';
import { createRouteMetadata } from '@/data/metadata';
import { getLocalizedUrl } from '@/i18n/urls';

export async function generateMetadata() { const t = await getTranslations('Metadata'); return createRouteMetadata({ title: t('contactTitle'), description: t('contactDescription'), path: '/contact', imageAlt: t('socialImageAlt') }); }

export default async function Page() {
  const [contactUrl, homeUrl, common] = await Promise.all([getLocalizedUrl('/contact'), getLocalizedUrl('/'), getTranslations('Common')]);
  return <>{contactUrl && <JsonLd value={{ '@context': 'https://schema.org', '@type': 'ContactPage', name: `${common('contact')} ${profile.name}`, url: contactUrl, mainEntity: { '@type': 'Person', name: profile.name, email: profile.email, sameAs: [profile.linkedin] } }} />}{contactUrl && homeUrl && <JsonLd value={createBreadcrumbSchema([{ name: common('home'), path: homeUrl }, { name: common('contact'), path: contactUrl }])} />}<ContactPage /></>;
}
