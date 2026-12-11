import { experience } from '@/data/portfolio';
import { getTranslations } from 'next-intl/server';
import { getLocale } from 'next-intl/server';
import { localizeDateRange } from '@/i18n/format';

export async function Timeline({ compact = false, resume = false }: { compact?: boolean; resume?: boolean }) {
  const t = await getTranslations('Timeline');
  const locale = await getLocale();
  const descriptions = t.raw('descriptions') as string[];
  const localizedHighlights = t.raw('highlights') as string[][];
  const roles = t.raw('roles') as string[];
  return (
    <div className={`career-timeline${compact ? ' timeline-compact' : ''}`}>
      {experience.map((item, index) => (
        <article className="career-entry" key={`${item.company}-${item.dates}`}>
          <div className="career-marker" aria-hidden="true"><span /></div>
          {resume ? (
            <div className="resume-career-details">
              <div className="career-date">{localizeDateRange(item.dates, locale)}</div>
              <div className="career-content">
                {item.highlights?.length ? (
                  <div className="resume-career-opening">
                    <div className="resume-career-heading">
                      <h3>{roles[index] ?? item.role}</h3><span className="career-company">{item.company}</span>
                    </div>
                  <ul className="resume-highlights"><li>{localizedHighlights[index][0]}</li></ul>
                  </div>
                ) : (
                  <div className="resume-career-heading">
                    <h3>{roles[index] ?? item.role}</h3><span className="career-company">{item.company}</span>
                  </div>
                )}
                {!compact && <p>{descriptions[index]}</p>}
                {item.highlights && item.highlights.length > 1 && (
                  <ul className="resume-highlights">{localizedHighlights[index].slice(1).map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="career-date">{localizeDateRange(item.dates, locale)}</div>
              <div className="career-content">
                <h3>{roles[index] ?? item.role}</h3><span className="career-company">{item.company}</span>
                {!compact && <p>{descriptions[index]}</p>}
              </div>
            </>
          )}
        </article>
      ))}
    </div>
  );
}
