import type { Metadata } from 'next';
import { cases } from '@/data/portfolio';
import { CaseStudyPage } from '@/components/pages/CaseStudyPage';
import { notFound } from 'next/navigation';
import { JsonLd, createBreadcrumbSchema } from '@/components/seo/JsonLd';
import { absoluteUrl, publicCanonical } from '@/data/site';

export function generateStaticParams() {
  return cases.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = cases.find(item => item.slug === slug);
  if (!study) return { title: 'Case study', robots: { index: false, follow: false } };
  const path = `/work/${study.slug}`;
  const image = absoluteUrl(`/og/work/${study.slug}`);
  return {
    title: study.title,
    description: study.subtitle ?? study.summary,
    alternates: { canonical: publicCanonical(path) },
    openGraph: { type: 'website', title: `${study.title} | Cristian Roche`, description: study.subtitle ?? study.summary, url: publicCanonical(path), images: image ? [{ url: image, alt: `${study.title} — ${study.company} case study` }] : undefined },
    twitter: { card: 'summary_large_image', title: `${study.title} | Cristian Roche`, description: study.subtitle ?? study.summary, images: image ? [{ url: image, alt: `${study.title} — ${study.company} case study` }] : undefined },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = cases.find(item => item.slug === slug);
  if (!study) notFound();
  const path = `/work/${study.slug}`;
  const homeUrl = absoluteUrl('/');
  const workUrl = absoluteUrl('/work');
  const caseUrl = absoluteUrl(path);
  const breadcrumb = homeUrl && workUrl && caseUrl ? createBreadcrumbSchema([{ name: 'Home', path: homeUrl }, { name: 'Selected Work', path: workUrl }, { name: study.company, path: caseUrl }]) : undefined;
  return <>{breadcrumb && <JsonLd value={breadcrumb} />}<CaseStudyPage slug={slug} /></>;
}
