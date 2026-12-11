import { SectionLabel } from './SectionLabel';
import { getTranslations } from 'next-intl/server';

export async function K4LeadershipProgression() {
  const t = await getTranslations('CaseStudy.k4Progression');
  const stages = t.raw('stages') as string[];
  const context = t.raw('context') as string[];
  return (
    <section className="k4-progression" aria-labelledby="k4-progression-title">
      <SectionLabel>{t('label')}</SectionLabel>
      <h3 id="k4-progression-title">{t('title')}</h3>
      <ol className="k4-stage-list">
        {stages.map((stage) => <li key={stage}>{stage}</li>)}
      </ol>
      <div className="k4-context-list" aria-label={t('contextLabel')}>
        {context.map((item) => <span key={item}>{item}</span>)}
      </div>
      <p className="k4-ecosystem-note">{t('note')}</p>
    </section>
  );
}
