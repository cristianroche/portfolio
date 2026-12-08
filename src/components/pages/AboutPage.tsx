import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CareerProgression } from '@/components/ui/CareerProgression';
import { PageIntro } from '@/components/ui/PageIntro';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { TechnicalStack } from '@/components/ui/TechnicalStack';
import { ProfessionalDevelopment } from '@/components/ui/ProfessionalDevelopment';
import { leadershipPrinciples, leadershipStatement, leadershipSuccessQuestion, leadershipSupport } from '@/data/portfolio';

export function AboutPage() {
  return <>
    <PageIntro label="ABOUT CRISTIAN" title="Engineering leadership with a hands-on mindset.">
      <p>I am a Systems Engineer, Engineering Leader, and CTO with 16+ years of experience in software development.</p>
    </PageIntro>

    <section className="about-profile wrap">
      <div className="about-portrait"><Image src="/images/profile.png" alt="Cristian Roche" fill sizes="(max-width: 800px) 90vw, 36vw" /></div>
      <div className="about-story"><SectionLabel>ENGINEER · LEADER · BUILDER</SectionLabel><h2>From Software Engineer to Technology Leader</h2>
        <p>Throughout my career, I have evolved from a software engineer into a technical leader, engineering manager, and technology executive, while maintaining a strong connection to hands-on engineering. My experience has taught me that successful engineering organizations are built at the intersection of people, technology, product, and business. I bring that mix to CTO, Head of Engineering, Engineering Manager, and Senior Engineering Manager opportunities.</p>
        <p>My journey into leadership began with technical challenges and gradually evolved into a responsibility for helping others grow. At <Link href="/work/k4connect">K4Connect</Link>, I led a multidisciplinary engineering team building connected living experiences for senior living communities in the United States. This experience shaped my approach to technical leadership, engineering excellence, and professional development.</p>
        <p>At <Link href="/work/factoryfix">FactoryFix</Link>, I expanded my responsibilities into engineering management, platform modernization, growth engineering, and collaborative technical direction. I learned to balance business priorities, technical debt, engineering autonomy, and hands-on contributions.</p>
        <p>As CTO and co-owner of <Link href="/work/patitas-seguras">Patitas Seguras</Link>, I bring these experiences together to define technology strategy, shape product development, establish architectural foundations, and build a functional marketplace from an early-stage prototype.</p>
      </div>
    </section>

    <section className="about-approach-section">
      <div className="wrap about-editorial-grid">
        <div><SectionLabel>MY APPROACH TO ENGINEERING</SectionLabel><h2>Context before convention.</h2></div>
        <div><p>Technology decisions should be driven by context rather than trends. Architecture, development methodologies, engineering practices, and infrastructure investments should reflect the needs of the business, the capabilities of the team, and the maturity of the product.</p><p>I remain actively involved in software development because technical depth helps me make better strategic decisions, understand engineering challenges, and support the people I lead.</p></div>
      </div>
    </section>
    <TechnicalStack />

    <section className="about-ai-section wrap">
      <div><SectionLabel>ENGINEERING IN THE AGE OF AI</SectionLabel><h2>Use AI to extend human capability.</h2></div>
      <div><p>I am actively exploring how artificial intelligence can improve engineering execution and decision-making. My current approach combines human-led product discovery, AI-assisted critical thinking, structured technical planning, software implementation, quality assurance, and human code review.</p><p>I see AI as a tool for augmenting human capabilities, not replacing engineering judgment, accountability, or professional development.</p><Link className="inline-link" href="/work/patitas-seguras#ai-assisted-engineering">Explore my AI-assisted engineering workflow <ArrowUpRight size={15} /></Link></div>
    </section>

    <section className="about-leadership-section">
      <div className="wrap">
        <div className="about-leadership-intro"><SectionLabel>LEADERSHIP PHILOSOPHY</SectionLabel><h2>{leadershipStatement}</h2><p>{leadershipSupport}</p></div>
        <ol className="about-principles-list">{leadershipPrinciples.map((principle, index) => <li key={principle.title}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{principle.title}</h3><p>{principle.description}</p></div></li>)}</ol>
        <div className="leadership-question"><h3>How do I measure my success as a leader?</h3><p>{leadershipSuccessQuestion}</p></div>
      </div>
    </section>

    <section className="about-beyond wrap"><SectionLabel>BEYOND TECHNOLOGY</SectionLabel><h2>What motivates me most is helping people grow.</h2><p>I believe that leadership is not about becoming indispensable. It is about creating an environment where people develop the confidence, knowledge, and autonomy to make decisions and eventually become leaders themselves. My goal is to build teams that deliver meaningful results while becoming stronger, more capable, and more independent over time.</p></section>

    <div className="wrap about-development-wrap"><ProfessionalDevelopment /></div>

    <section className="section wrap about-career"><div><SectionLabel>CAREER PROGRESSION</SectionLabel><h2>Increasing scope.<br />One connected path.</h2><p>Client assignments sit within employer tenures; project-specific dates are shown only where established.</p><Link className="inline-link" href="/resume">View the online résumé <ArrowUpRight size={15} /></Link></div><CareerProgression /></section>
  </>;
}
