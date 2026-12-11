import Link from '@/i18n/navigation';
import { ArrowUpRight } from 'lucide-react';
import { careerProgression } from '@/data/portfolio';
import { getTranslations } from 'next-intl/server';
import { getLocale } from 'next-intl/server';
import { localizeDateRange } from '@/i18n/format';

const caseLinks: Record<string, string> = {
  'Patitas Seguras': '/work/patitas-seguras',
  FactoryFix: '/work/factoryfix',
  K4Connect: '/work/k4connect',
};

export async function CareerProgression({ compact = false }: { compact?: boolean }) {
  const t = await getTranslations('Career');
  const locale = await getLocale();
  const roles = t.raw('roles') as string[];
  const summaries = t.raw('summaries') as string[];
  const milestones = [...careerProgression].reverse();
  return (
    <div className={`progression-timeline${compact ? ' progression-compact' : ''}`} aria-label={t('label')}>
      {milestones.map((milestone, index) => (
        <article className="progression-entry" key={`${milestone.employer}-${milestone.client ?? ''}-${milestone.role}`}>
          <div className="progression-marker" aria-hidden="true"><span /></div>
          <div className="progression-copy">
            <span className="progression-date">{localizeDateRange(milestone.dates, locale)}</span>
            <h3>{roles[careerProgression.length - 1 - index] ?? milestone.role}</h3>
            <p className="progression-employer">{milestone.employer}{milestone.client && <span> · {t('clientEngagement', { client: milestone.client })}</span>}</p>
            {!compact && <p className="progression-summary">{summaries[careerProgression.length - 1 - index] ?? milestone.summary}</p>}
            {milestone.client && <small>{t('datesNotStated')}</small>}
            {caseLinks[milestone.client ?? milestone.employer] && <Link className="progression-case-link" href={caseLinks[milestone.client ?? milestone.employer]}>{milestone.client ?? milestone.employer} {t('caseStudy')} <ArrowUpRight size={13} /></Link>}
          </div>
          <span className="progression-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        </article>
      ))}
    </div>
  );
}
