import Link from '@/i18n/navigation';
import { ArrowUpRight, BrainCircuit, BriefcaseBusiness, Boxes, Compass, Gauge, UsersRound } from 'lucide-react';
import { expertiseAreas } from '@/data/portfolio';
import { getTranslations } from 'next-intl/server';

const icons = [UsersRound, Compass, Boxes, BriefcaseBusiness, Gauge, BrainCircuit];

export async function ExpertiseGrid() {
  const t = await getTranslations('Home');
  const localized = t.raw('expertise') as { title: string; description: string; capabilities: string[] }[];
  return <div className="expertise-grid">{expertiseAreas.map((area, index) => {
    const copy = localized[index];
    const Icon = icons[index];
    return <article className="expertise-area" key={area.title}>
      <span className="expertise-icon"><Icon size={19} strokeWidth={1.7} /></span>
      <h3>{copy.title}</h3>
      <p>{copy.description}</p>
      <ul>{copy.capabilities.map((capability) => <li key={capability}>{capability}</li>)}</ul>
      <div className="expertise-links">{area.caseStudies.map((study) => <Link href={study.href} key={study.href}>{study.label}<ArrowUpRight size={13} /></Link>)}</div>
    </article>;
  })}</div>;
}
