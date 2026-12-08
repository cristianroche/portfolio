import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { cases, experience } from '@/data/portfolio';
import { notFound } from 'next/navigation';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { FactoryFixArchitecture } from '@/components/ui/FactoryFixArchitecture';
import { K4ProductEcosystem } from '@/components/ui/K4ProductEcosystem';
import { K4LeadershipProgression } from '@/components/ui/K4LeadershipProgression';
import { FactoryFixDataIntegration } from '@/components/ui/FactoryFixDataIntegration';
import { PatitasSegurasCaseStudy } from './PatitasSegurasCaseStudy';

export function CaseStudyPage({ slug }: { slug: string }) {
  const study = cases.find(item => item.slug === slug);
  if (!study) notFound();
  const role = study.role ?? experience.find(item => item.company === study.company)?.role ?? 'Technical Lead';

  return <>
    <section className="case-hero wrap">
      <Link className="back-link" href="/work"><ArrowLeft size={15} /> Selected work</Link>
      <SectionLabel>{study.client ? `${study.client} · CLIENT ENGAGEMENT` : `${study.company} · CASE STUDY`}</SectionLabel>
      <h1>{study.title}</h1><p className="case-deck">{study.subtitle ?? study.summary}</p>
      <div className="case-role">{study.employer && <><span>EMPLOYER</span><strong>{study.employer}</strong></>}<span>ROLE</span><strong>{role}</strong>{study.period && <><span>PERIOD</span><strong>{study.period}</strong></>}</div>
    </section>
    {study.slug === 'factoryfix' || study.slug === 'k4connect' ? (
      <div className="case-cover-banner wrap">
        <Image
          src={`/images/projects/${study.slug}/cover.png`}
          alt={`${study.company} project cover illustration`}
          fill
          priority
          sizes="(max-width: 800px) 100vw, 1320px"
        />
      </div>
    ) : study.slug !== 'patitas-seguras' ? (
      <div className={`case-banner case-art-${study.slug}`} aria-hidden="true"><span>{study.company}</span><strong>Care, connected.</strong><i /></div>
    ) : null}
    {study.slug === 'patitas-seguras' ? <article className="wrap patitas-case-article"><PatitasSegurasCaseStudy /></article> : <article className="case-article wrap">
      <div className="case-overview"><SectionLabel>CONTEXT</SectionLabel><p>{study.summary}</p>{study.slug === 'k4connect' && <div className="factoryfix-pillars"><span>Connected Living &amp; Technical Leadership</span><span>Engineering Excellence &amp; Team Growth</span><span>People Development &amp; Succession</span></div>}</div>
      <div className="case-sections">
        {study.slug === 'factoryfix' ? <>
          <section className="factoryfix-overview"><SectionLabel>OVERVIEW</SectionLabel><h2>Engineering leadership across three connected priorities.</h2><p>{study.body}</p><div className="factoryfix-pillars"><span>Platform Modernization</span><span>Engineering Management</span><span>Growth Engineering</span></div></section>
          {study.sections?.map((section, index) => <section className="factoryfix-detail" key={section.label}>
            <SectionLabel>{section.label}</SectionLabel><h2>{section.heading}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {index === 2 && <FactoryFixArchitecture />}
            {index === 5 && <FactoryFixDataIntegration />}
          </section>)}
          <section><SectionLabel>KEY OUTCOMES</SectionLabel><h2>Completed work and supported outcomes.</h2><ul className="outcome-list">{study.outcomes?.map(outcome => <li key={outcome}>{outcome}</li>)}</ul></section>
          <section><SectionLabel>TECHNOLOGY & METHODOLOGY</SectionLabel><h2>Tools used in the work.</h2><div className="technology-tags">{[...new Set([...study.stack.split(', '), ...(study.technologyTags ?? []), ...(study.tags?.filter(tag => tag === 'Shape Up') ?? [])])].map(tag => <span key={tag}>{tag}</span>)}</div></section>
        </> : study.slug === 'k4connect' ? <>
          <section className="factoryfix-overview"><SectionLabel>OVERVIEW</SectionLabel><h2>Technical leadership across a connected living ecosystem.</h2><p>{study.body}</p></section>
          {study.sections?.map((section, index) => <section className="factoryfix-detail" key={section.label}>
            <SectionLabel>{section.label}</SectionLabel><h2>{section.heading}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {index === 0 && <K4ProductEcosystem />}
            {index === 2 && <K4LeadershipProgression />}
          </section>)}
          <section><SectionLabel>KEY OUTCOMES</SectionLabel><h2>Technical contributions and team development.</h2><ul className="outcome-list">{study.outcomes?.map(outcome => <li key={outcome}>{outcome}</li>)}</ul></section>
          <section><SectionLabel>TECHNOLOGY &amp; LEADERSHIP</SectionLabel><h2>Tools and practices in context.</h2><div className="technology-tags">{study.stack.split(', ').map(tag => <span key={tag}>{tag}</span>)}</div></section>
        </> : <>
          <section><SectionLabel>MY CONTRIBUTION</SectionLabel><h2>Where I focused.</h2><p>{study.body}</p></section>
          <section><SectionLabel>DECISIONS & APPROACH</SectionLabel><h2>How the work moved forward.</h2><p>{study.implemented}</p>{study.planned && <p>{study.planned}</p>}</section>
          <section><SectionLabel>TOOLS & DISCIPLINES</SectionLabel><h2>Technology in context.</h2><p>{study.stack}</p>{study.slug === 'patitas-seguras' && <div className="technology-tags">{study.stack.split(', ').map(tag => <span key={tag}>{tag}</span>)}</div>}</section>
        </>}
      </div>
    </article>}
    <section className="case-next"><Link href="/work">Explore the other case studies <ArrowUpRight size={16} /></Link></section>
  </>;
}

