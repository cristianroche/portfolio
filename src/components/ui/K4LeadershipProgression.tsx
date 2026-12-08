import { SectionLabel } from './SectionLabel';

const stages = ['Software Engineering', 'Technical Leadership', 'Team Development', 'Leadership Development'];
const context = ['4 → 8 team members', '4 product interfaces', '2 Alexa Skills', 'Apple · Google · Amazon distribution'];

export function K4LeadershipProgression() {
  return (
    <section className="k4-progression" aria-labelledby="k4-progression-title">
      <SectionLabel>ROLE & LEADERSHIP DEVELOPMENT</SectionLabel>
      <h3 id="k4-progression-title">A progression from hands-on work to growing leaders</h3>
      <ol className="k4-stage-list">
        {stages.map((stage) => <li key={stage}>{stage}</li>)}
      </ol>
      <div className="k4-context-list" aria-label="Team and product scope context">
        {context.map((item) => <span key={item}>{item}</span>)}
      </div>
      <p className="k4-ecosystem-note">These figures describe team and product scope, not business performance metrics.</p>
    </section>
  );
}
