import { notFound } from 'next/navigation';
import { cases } from '@/data/portfolio';
import { createSocialImage } from '@/components/seo/SocialImage';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map(({ slug }) => ({ slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = cases.find((item) => item.slug === slug);
  if (!study) notFound();
  return createSocialImage({ eyebrow: `${study.company} · CASE STUDY`, title: study.title, description: study.subtitle ?? study.summary });
}
