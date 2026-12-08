import { technicalStack } from '@/data/portfolio';
import { SectionLabel } from './SectionLabel';

export function TechnicalStack() {
  return (
    <section className="technical-stack-section wrap" aria-labelledby="technical-stack-title">
      <div><SectionLabel>TECHNICAL STACK</SectionLabel><h2 id="technical-stack-title">Tools behind the work.</h2></div>
      <dl>{technicalStack.map((group) => <div key={group.area}><dt>{group.area}</dt><dd>{group.items.join(' · ')}</dd></div>)}</dl>
    </section>
  );
}
