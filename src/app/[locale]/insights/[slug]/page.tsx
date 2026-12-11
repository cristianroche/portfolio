import type { Metadata } from 'next';
import Image from 'next/image';
import Link from '@/i18n/navigation';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { INSIGHT_CATEGORIES } from '@/data/insight-categories';
import { findPublishedInsight, getAllPublishedInsights, getRelatedInsights } from '@/data/insights';
import { JsonLd, createBreadcrumbSchema } from '@/components/seo/JsonLd';
import { absoluteUrl, publicCanonical } from '@/data/site';
import { routing, type Locale } from '@/i18n/routing';
import { getPathname } from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';

type InsightRouteProps = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [...new Set(getAllPublishedInsights().map(({ slug }) => slug))].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: InsightRouteProps): Promise<Metadata> {
  const { slug, locale } = await params;
  const article = findPublishedInsight(slug, locale);
  if (!article) return { title: 'Insight not found', robots: { index: false, follow: false } };

  const path = `/insights/${article.slug}`;
  const localizedPath = getPathname({ locale, href: path as never });
  const canonical = publicCanonical(localizedPath);
  const languages = Object.fromEntries(routing.locales.flatMap((item) => findPublishedInsight(slug, item)
    ? [[item, publicCanonical(getPathname({ locale: item, href: path as never }))]] : []));
  const defaultPath = getPathname({ locale: routing.defaultLocale, href: path as never });
  const image = article.coverImage ? absoluteUrl(article.coverImage) : absoluteUrl(`/og/insights/${article.slug}?locale=${locale}`);
  const images = image ? [{ url: image, alt: `${article.title} — an insight by ${profile.name}` }] : undefined;
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical, languages: { ...languages, 'x-default': findPublishedInsight(slug, routing.defaultLocale) ? publicCanonical(defaultPath) : canonical } },
    openGraph: {
      type: 'article',
      title: `${article.title} | ${profile.name}`,
      description: article.description,
      url: canonical,
      locale: locale === 'es' ? 'es_AR' : 'en_US',
      publishedTime: article.publicationDate,
      modifiedTime: article.updatedDate ?? article.publicationDate,
      authors: [profile.name],
      tags: article.tags,
      images,
    },
    twitter: { card: 'summary_large_image', title: `${article.title} | ${profile.name}`, description: article.description, images },
  };
}

export default async function InsightArticlePage({ params }: InsightRouteProps) {
  const { slug, locale } = await params;
  const article = findPublishedInsight(slug, locale);
  if (!article) notFound();

  const category = INSIGHT_CATEGORIES.find((item) => item.id === article.category);
  const t = await getTranslations({ locale, namespace: 'Insights' });
  const localizedCategories = t.raw('categories') as { name: string; description: string }[];
  const categoryIndex = INSIGHT_CATEGORIES.findIndex((item) => item.id === article.category);
  const related = getRelatedInsights(article);
  const canonical = publicCanonical(getPathname({ locale, href: `/insights/${article.slug}` as never }));
  const homeUrl = absoluteUrl(getPathname({ locale, href: '/' }));
  const insightsUrl = absoluteUrl(getPathname({ locale, href: '/insights' }));
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    datePublished: article.publicationDate,
    dateModified: article.updatedDate ?? article.publicationDate,
    author: { '@type': 'Person', name: profile.name, url: profile.linkedin },
    inLanguage: locale,
    mainEntityOfPage: canonical,
    keywords: article.tags,
    image: absoluteUrl(article.coverImage ?? `/og/insights/${article.slug}`),
  };
  const Content = article.Content;

  return (
    <>
      <JsonLd value={structuredData} />
      {homeUrl && insightsUrl && canonical && <JsonLd value={createBreadcrumbSchema([{ name: 'Home', path: homeUrl }, { name: 'Insights', path: insightsUrl }, { name: article.title, path: canonical }])} />}
      <article className="insight-reading wrap">
      <Link className="insight-back-link" href="/insights"><ArrowLeft size={15} /> {t('back')}</Link>
        <header className="insight-article-header">
          <span className="insight-category-label">{localizedCategories[categoryIndex]?.name ?? category?.name}</span>
          <h1>{article.title}</h1>
          <p className="insight-article-description">{article.description}</p>
          <div className="insight-article-byline">
            <span>{t('by')} {profile.name}</span><span aria-hidden="true">·</span>
            <time dateTime={article.publicationDate}>{new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${article.publicationDate}T00:00:00Z`))}</time>
            {article.updatedDate && <><span aria-hidden="true">·</span><span>{t('updated')} <time dateTime={article.updatedDate}>{new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(`${article.updatedDate}T00:00:00Z`))}</time></span></>}
            <span aria-hidden="true">·</span><span>{article.readingMinutes} {t('read')}</span>
          </div>
          <ul className="insight-tags" aria-label={t('topics')}>{article.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        </header>
        {article.coverImage && <figure className="insight-cover"><Image src={article.coverImage} alt={`${article.title} article cover`} fill sizes="(max-width: 800px) 100vw, 760px" /></figure>}
        <div className="insight-prose"><Content /></div>
        {article.references && article.references.length > 0 && <section className="insight-references" aria-labelledby="references-title"><h2 id="references-title">{t('references')}</h2><ol>{article.references.map((reference) => <li key={reference.url}><a href={reference.url} target="_blank" rel="noreferrer">{reference.title}<ArrowUpRight size={13} /></a></li>)}</ol></section>}
        {article.linkedinDiscussionUrl && <p className="insight-discussion"><a href={article.linkedinDiscussionUrl} target="_blank" rel="noreferrer">{t('discussion')} <ArrowUpRight size={15} /></a></p>}
        {related.length > 0 && <nav className="insight-related" aria-labelledby="related-title"><h2 id="related-title">{t('related')}</h2><ul>{related.map((item) => <li key={item.slug}><Link href={`/insights/${item.slug}`}>{item.title}<span aria-hidden="true">→</span></Link></li>)}</ul></nav>}
      </article>
    </>
  );
}
