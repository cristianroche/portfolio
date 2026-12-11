import Link from '@/i18n/navigation';
import { ArrowUpRight, BrainCircuit, BriefcaseBusiness, Compass, UsersRound } from 'lucide-react';
import { InsightCatalog } from '@/components/pages/InsightCatalog';
import { PageIntro } from '@/components/ui/PageIntro';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { INSIGHT_CATEGORIES } from '@/data/insight-categories';
import type { PublishedInsight } from '@/data/insights';
import { profile } from '@/data/portfolio';
import { getTranslations } from 'next-intl/server';

const categoryIcons = [UsersRound, Compass, BrainCircuit, BriefcaseBusiness];

export async function InsightsPage({ articles }: { articles: PublishedInsight[] }) {
  const t = await getTranslations('Insights');
  const categories = t.raw('categories') as { name: string; description: string }[];
  const catalogArticles = articles.map(({ slug, title, description, category, publicationDate, readingMinutes, featured, coverImage }) => ({
    slug, title, description, category, publicationDate, readingMinutes, featured, coverImage,
  }));

  return <div className="insights-page">
    <PageIntro label={t('label')} title={t('title')}>
      <p>{t('description')}</p>
    </PageIntro>
    <section className="insights-topics wrap" aria-labelledby="insight-focus-heading">
      <div className="insight-editorial-intro"><SectionLabel>{t('focus')}</SectionLabel><h2 id="insight-focus-heading">{t('focusTitle')}</h2></div>
      <div className="topic-grid">
        {INSIGHT_CATEGORIES.map((category, index) => {
          const Icon = categoryIcons[index];
          return <article key={category.id}><Icon size={20} aria-hidden="true" /><h3>{categories[index].name}</h3><p>{categories[index].description}</p></article>;
        })}
      </div>
    </section>
    {catalogArticles.length > 0 ? <InsightCatalog articles={catalogArticles} /> : <section className="insights-empty wrap" aria-labelledby="insights-empty-title">
      <div className="empty-mark" aria-hidden="true"><BrainCircuit size={25} /></div>
      <SectionLabel>{t('emptyLabel')}</SectionLabel>
      <h2 id="insights-empty-title">{t('emptyTitle')}</h2>
      <p>{t('empty1')}</p>
      <p>{t('empty2')}</p>
      <Link className="inline-link" href={profile.linkedin} target="_blank" rel="noreferrer">{t('follow')} <ArrowUpRight size={15} /></Link>
    </section>}
  </div>;
}
