import Link from 'next/link';
import { ArrowUpRight, BrainCircuit, BriefcaseBusiness, Compass, UsersRound } from 'lucide-react';
import { InsightCatalog } from '@/components/pages/InsightCatalog';
import { PageIntro } from '@/components/ui/PageIntro';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { INSIGHT_CATEGORIES } from '@/data/insight-categories';
import type { PublishedInsight } from '@/data/insights';
import { profile } from '@/data/portfolio';

const categoryIcons = [UsersRound, Compass, BrainCircuit, BriefcaseBusiness];

export function InsightsPage({ articles }: { articles: PublishedInsight[] }) {
  const catalogArticles = articles.map(({ slug, title, description, category, publicationDate, readingMinutes, featured, coverImage }) => ({
    slug, title, description, category, publicationDate, readingMinutes, featured, coverImage,
  }));

  return <div className="insights-page">
    <PageIntro label="INSIGHTS" title="Insights on Engineering, Leadership & AI">
      <p>Exploring the intersection of people, technology, product strategy, and artificial intelligence through practical experience and continuous learning.</p>
    </PageIntro>
    <section className="insights-topics wrap" aria-labelledby="insight-focus-heading">
      <div className="insight-editorial-intro"><SectionLabel>AREAS OF FOCUS</SectionLabel><h2 id="insight-focus-heading">What I write about</h2></div>
      <div className="topic-grid">
        {INSIGHT_CATEGORIES.map((category, index) => {
          const Icon = categoryIcons[index];
          return <article key={category.id}><Icon size={20} aria-hidden="true" /><h3>{category.name}</h3><p>{category.description}</p></article>;
        })}
      </div>
    </section>
    {catalogArticles.length > 0 ? <InsightCatalog articles={catalogArticles} /> : <section className="insights-empty wrap" aria-labelledby="insights-empty-title">
      <div className="empty-mark" aria-hidden="true"><BrainCircuit size={25} /></div>
      <SectionLabel>EDITORIAL NOTES</SectionLabel>
      <h2 id="insights-empty-title">A collection is taking shape.</h2>
      <p>I am currently developing a collection of articles exploring engineering leadership, technology strategy, product development, and the practical application of artificial intelligence in engineering organizations.</p>
      <p>These articles will combine professional experience, continuous learning, and critical reflection.</p>
      <Link className="inline-link" href={profile.linkedin} target="_blank" rel="noreferrer">Follow the conversation on LinkedIn <ArrowUpRight size={15} /></Link>
    </section>}
  </div>;
}
