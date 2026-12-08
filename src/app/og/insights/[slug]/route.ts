import { notFound } from 'next/navigation';
import { findPublishedInsight, getPublishedInsights } from '@/data/insights';
import { createSocialImage } from '@/components/seo/SocialImage';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedInsights().map(({ slug }) => ({ slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = findPublishedInsight(slug);
  if (!article) notFound();
  return createSocialImage({ eyebrow: `${article.category} · INSIGHTS`, title: article.title, description: article.description });
}
