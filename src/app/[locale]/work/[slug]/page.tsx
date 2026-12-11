import type { Metadata } from 'next';
import { cases } from '@/data/portfolio';
import { CaseStudyPage } from '@/components/pages/CaseStudyPage';
import { notFound } from 'next/navigation';
import { JsonLd, createBreadcrumbSchema } from '@/components/seo/JsonLd';
import { absoluteUrl, publicCanonical } from '@/data/site';
import { routing, type Locale } from '@/i18n/routing';
import { getPathname } from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';
import { getLocalizedCaseCopy } from '@/data/case-locales';

export function generateStaticParams() {
  return cases.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }): Promise<Metadata> {
  const { slug, locale } = await params;
  const study = cases.find(item => item.slug === slug);
  if (!study) return { title: 'Case study', robots: { index: false, follow: false } };
  const copy = getLocalizedCaseCopy(slug, locale) ?? study;
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  const path = `/work/${study.slug}`;
  const localizedPath = getPathname({ locale, href: path as never });
  const canonical = publicCanonical(localizedPath);
  const languages = Object.fromEntries(routing.locales.map(item => [item, publicCanonical(getPathname({ locale: item, href: path as never }))]));
  const image = absoluteUrl(`/og/work/${study.slug}?locale=${locale}`);
  return {
    title: copy.title,
    description: copy.subtitle ?? copy.summary,
    alternates: { canonical, languages: { ...languages, 'x-default': publicCanonical(getPathname({ locale: routing.defaultLocale, href: path as never })) } },
    openGraph: { type: 'website', title: `${copy.title} | ${t('siteName')}`, description: copy.subtitle ?? copy.summary, url: canonical, locale: locale === 'es' ? 'es_AR' : 'en_US', images: image ? [{ url: image, alt: `${copy.title} — ${study.company}` }] : undefined },
    twitter: { card: 'summary_large_image', title: `${copy.title} | ${t('siteName')}`, description: copy.subtitle ?? copy.summary, images: image ? [{ url: image, alt: `${copy.title} — ${study.company}` }] : undefined },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { slug, locale } = await params;
  const study = cases.find(item => item.slug === slug);
  if (!study) notFound();
  const path = `/work/${study.slug}`;
  const homeUrl = absoluteUrl(getPathname({ locale, href: '/' }));
  const workUrl = absoluteUrl(getPathname({ locale, href: '/work' }));
  const caseUrl = absoluteUrl(getPathname({ locale, href: path as never }));
  const t = await getTranslations({ locale, namespace: 'Common' });
  const breadcrumb = homeUrl && workUrl && caseUrl ? createBreadcrumbSchema([{ name: t('home'), path: homeUrl }, { name: t('work'), path: workUrl }, { name: study.company, path: caseUrl }]) : undefined;
  return <>{breadcrumb && <JsonLd value={breadcrumb} />}<CaseStudyPage slug={slug} /></>;
}
