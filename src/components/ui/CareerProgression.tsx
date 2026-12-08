import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { careerProgression } from '@/data/portfolio';

const caseLinks: Record<string, string> = {
  'Patitas Seguras': '/work/patitas-seguras',
  FactoryFix: '/work/factoryfix',
  K4Connect: '/work/k4connect',
};

export function CareerProgression({ compact = false }: { compact?: boolean }) {
  const milestones = [...careerProgression].reverse();
  return (
    <div className={`progression-timeline${compact ? ' progression-compact' : ''}`} aria-label="Career progression">
      {milestones.map((milestone, index) => (
        <article className="progression-entry" key={`${milestone.employer}-${milestone.client ?? ''}-${milestone.role}`}>
          <div className="progression-marker" aria-hidden="true"><span /></div>
          <div className="progression-copy">
            <span className="progression-date">{milestone.dates}</span>
            <h3>{milestone.role}</h3>
            <p className="progression-employer">{milestone.employer}{milestone.client && <span> · Client engagement: {milestone.client}</span>}</p>
            {!compact && <p className="progression-summary">{milestone.summary}</p>}
            {milestone.client && <small>Client engagement dates are not separately stated.</small>}
            {caseLinks[milestone.client ?? milestone.employer] && <Link className="progression-case-link" href={caseLinks[milestone.client ?? milestone.employer]}>{milestone.client ?? milestone.employer} case study <ArrowUpRight size={13} /></Link>}
          </div>
          <span className="progression-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        </article>
      ))}
    </div>
  );
}
