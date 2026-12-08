import Link from 'next/link';
import { ArrowUpRight, BrainCircuit, BriefcaseBusiness, Boxes, Compass, Gauge, UsersRound } from 'lucide-react';
import { expertiseAreas } from '@/data/portfolio';

const icons = [UsersRound, Compass, Boxes, BriefcaseBusiness, Gauge, BrainCircuit];

export function ExpertiseGrid() {
  return <div className="expertise-grid">{expertiseAreas.map((area, index) => {
    const Icon = icons[index];
    return <article className="expertise-area" key={area.title}>
      <span className="expertise-icon"><Icon size={19} strokeWidth={1.7} /></span>
      <h3>{area.title}</h3>
      <p>{area.description}</p>
      <ul>{area.capabilities.map((capability) => <li key={capability}>{capability}</li>)}</ul>
      <div className="expertise-links">{area.caseStudies.map((study) => <Link href={study.href} key={study.href}>{study.label}<ArrowUpRight size={13} /></Link>)}</div>
    </article>;
  })}</div>;
}
