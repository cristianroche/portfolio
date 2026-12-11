import { notFound } from 'next/navigation';
import { findPublishedInsight, getAllPublishedInsights } from '@/data/insights';
import { createSocialImage } from '@/components/seo/SocialImage';
import { routing, type Locale } from '@/i18n/routing';

export const dynamicParams = false;

export function generateStaticParams() {
  return [...new Set(getAllPublishedInsights().map(({ slug }) => slug))].map((slug) => ({ slug }));
}

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const requestedLocale = new URL(request.url).searchParams.get('locale');
  const locale: Locale = routing.locales.includes(requestedLocale as Locale) ? requestedLocale as Locale : 'en';
  const article = findPublishedInsight(slug, locale);
  if (!article) notFound();
  return createSocialImage({ eyebrow: `${article.category} · ${locale === 'es' ? 'ARTÍCULOS' : 'INSIGHTS'}`, title: article.title, description: article.description, locale });
}
