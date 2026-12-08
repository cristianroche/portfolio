import { cases } from '@/data/portfolio';
import { CaseCard } from '@/components/ui/CaseCard';
import { PageIntro } from '@/components/ui/PageIntro';

export function WorkPage() {
  return <>
    <PageIntro label="SELECTED WORK" title="The work is the product. The team is how it gets there.">
      <p>Three chapters in product building, engineering management and technical leadership.</p>
    </PageIntro>
    <section className="section wrap work-list">
      <CaseCard study={cases[0]} featured />
      <div className="secondary-cases">{cases.slice(1).map(study => <CaseCard study={study} key={study.slug} />)}</div>
    </section>
  </>;
}
