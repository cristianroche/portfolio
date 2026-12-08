import { experience } from '@/data/portfolio';

export function Timeline({ compact = false, resume = false }: { compact?: boolean; resume?: boolean }) {
  return (
    <div className={`career-timeline${compact ? ' timeline-compact' : ''}`}>
      {experience.map(item => (
        <article className="career-entry" key={`${item.company}-${item.dates}`}>
          <div className="career-marker" aria-hidden="true"><span /></div>
          {resume ? (
            <div className="resume-career-details">
              <div className="career-date">{item.dates}</div>
              <div className="career-content">
                {item.highlights?.length ? (
                  <div className="resume-career-opening">
                    <div className="resume-career-heading">
                      <h3>{item.role}</h3><span className="career-company">{item.company}</span>
                    </div>
                    <ul className="resume-highlights"><li>{item.highlights[0]}</li></ul>
                  </div>
                ) : (
                  <div className="resume-career-heading">
                    <h3>{item.role}</h3><span className="career-company">{item.company}</span>
                  </div>
                )}
                {!compact && <p>{item.description}</p>}
                {item.highlights && item.highlights.length > 1 && (
                  <ul className="resume-highlights">{item.highlights.slice(1).map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="career-date">{item.dates}</div>
              <div className="career-content">
                <h3>{item.role}</h3><span className="career-company">{item.company}</span>
                {!compact && <p>{item.description}</p>}
              </div>
            </>
          )}
        </article>
      ))}
    </div>
  );
}
