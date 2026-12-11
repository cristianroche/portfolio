import { notFound } from 'next/navigation';
import { cases } from '@/data/portfolio';
import { createSocialImage } from '@/components/seo/SocialImage';
import { getLocalizedCaseCopy } from '@/data/case-locales';
import { routing, type Locale } from '@/i18n/routing';

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map(({ slug }) => ({ slug }));
}

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = cases.find((item) => item.slug === slug);
  if (!study) notFound();
  const requestedLocale = new URL(request.url).searchParams.get('locale');
  const locale: Locale = routing.locales.includes(requestedLocale as Locale) ? requestedLocale as Locale : 'en';
  const copy = getLocalizedCaseCopy(slug, locale) ?? study;
  return createSocialImage({ eyebrow: `${study.company} · ${locale === 'es' ? 'CASO DE ESTUDIO' : 'CASE STUDY'}`, title: copy.title, description: copy.subtitle ?? copy.summary, locale });
}
