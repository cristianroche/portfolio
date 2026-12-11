import { technicalStack } from '@/data/portfolio';
import { SectionLabel } from './SectionLabel';
import { getTranslations } from 'next-intl/server';

export async function TechnicalStack() {
  const t = await getTranslations('Stack');
  return (
    <section className="technical-stack-section wrap" aria-labelledby="technical-stack-title">
      <div><SectionLabel>{t('label')}</SectionLabel><h2 id="technical-stack-title">{t('title')}</h2></div>
      <dl>{technicalStack.map((group, index) => <div key={group.area}><dt>{(t.raw('areas') as string[])[index]}</dt><dd>{group.items.join(' · ')}</dd></div>)}</dl>
    </section>
  );
}
