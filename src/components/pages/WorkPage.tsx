import { cases } from '@/data/portfolio';
import { CaseCard } from '@/components/ui/CaseCard';
import { PageIntro } from '@/components/ui/PageIntro';
import { getTranslations } from 'next-intl/server';

export async function WorkPage() {
  const t = await getTranslations('Work');
  return <>
    <PageIntro label={t('label')} title={t('title')}>
      <p>{t('intro')}</p>
    </PageIntro>
    <section className="section wrap work-list">
      <CaseCard study={cases[0]} featured />
      <div className="secondary-cases">{cases.slice(1).map(study => <CaseCard study={study} key={study.slug} />)}</div>
    </section>
  </>;
}
