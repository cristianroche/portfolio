'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { INSIGHT_CATEGORIES } from '@/data/insight-categories';
import type { PublishedInsight } from '@/data/insights';

type CatalogArticle = Pick<PublishedInsight, 'slug' | 'title' | 'description' | 'category' | 'publicationDate' | 'readingMinutes' | 'featured' | 'coverImage'>;

export function InsightCatalog({ articles }: { articles: CatalogArticle[] }) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const filteredArticles = useMemo(() => activeCategory === 'all'
    ? articles
    : articles.filter((article) => article.category === activeCategory), [activeCategory, articles]);
  const featuredArticle = filteredArticles.find((article) => article.featured);
  const gridArticles = filteredArticles.filter((article) => article.slug !== featuredArticle?.slug);

  return (
    <section className="insight-catalog wrap" aria-label="Published insights">
      <div className="insight-filters" aria-label="Filter articles by category">
        <button type="button" aria-pressed={activeCategory === 'all'} onClick={() => setActiveCategory('all')}>All topics</button>
        {INSIGHT_CATEGORIES.map((category) => {
          const hasArticles = articles.some((article) => article.category === category.id);
          return hasArticles && <button type="button" key={category.id} aria-pressed={activeCategory === category.id} onClick={() => setActiveCategory(category.id)}>{category.name}</button>;
        })}
      </div>
      <div aria-live="polite">
        {featuredArticle && <article className="insight-featured-article">
          <div className="insight-featured-copy">
            <span>Featured insight</span>
            <h2><Link href={`/insights/${featuredArticle.slug}`}>{featuredArticle.title}</Link></h2>
            <p>{featuredArticle.description}</p>
            <div className="insight-card-meta"><time dateTime={featuredArticle.publicationDate}>{new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(`${featuredArticle.publicationDate}T00:00:00Z`))}</time><span>{featuredArticle.readingMinutes} min read</span></div>
            <Link className="insight-read-link" href={`/insights/${featuredArticle.slug}`}>Read featured insight <span aria-hidden="true">→</span></Link>
          </div>
          {featuredArticle.coverImage && <Link className="insight-featured-media" href={`/insights/${featuredArticle.slug}`} aria-label={`Read ${featuredArticle.title}`}><Image src={featuredArticle.coverImage} alt="" fill sizes="(max-width: 700px) 100vw, 40vw" /></Link>}
        </article>}
        <div className="insight-article-grid">
        {gridArticles.map((article) => {
          const category = INSIGHT_CATEGORIES.find((item) => item.id === article.category);
          return <article className="insight-article-card" key={article.slug}>
            <span>{category?.name}</span>
            <h2><Link href={`/insights/${article.slug}`}>{article.title}</Link></h2>
            <p>{article.description}</p>
            <div className="insight-card-meta"><time dateTime={article.publicationDate}>{new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(`${article.publicationDate}T00:00:00Z`))}</time><span>{article.readingMinutes} min read</span></div>
            <Link className="insight-read-link" href={`/insights/${article.slug}`}>Read insight <span aria-hidden="true">→</span></Link>
          </article>;
        })}
        </div>
      </div>
      {filteredArticles.length === 0 && <p className="insight-filter-empty" role="status">No published insights are available in this area yet.</p>}
    </section>
  );
}
