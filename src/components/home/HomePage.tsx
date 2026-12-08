import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, BrainCircuit, BriefcaseBusiness, Download, MapPin } from 'lucide-react';
import { cases, resumeDownload } from '@/data/portfolio';
import { ExpertiseGrid } from './ExpertiseGrid';
import { CaseCard } from '@/components/ui/CaseCard';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { CareerProgression } from '@/components/ui/CareerProgression';
import { leadershipStatement, leadershipSupport, profile } from '@/data/portfolio';

export function HomePage() {
  return <>
    <section className="hero wrap">
      <div className="hero-content">
        <SectionLabel>ENGINEERING LEADERSHIP · PRODUCT THINKING</SectionLabel>
        <h1 className="hero-name">Cristian Roche</h1>
        <p className="hero-role">{profile.title.replaceAll(' | ', ' · ')}</p>
        <h2 className="hero-headline">Building teams.<br />Driving technology.<br /><span>Delivering business value.</span></h2>
        <p className="hero-summary">{profile.heroSummary}</p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/about">Explore my experience <ArrowUpRight size={16} /></Link>
          <a className="button button-quiet" href={resumeDownload.href} download={resumeDownload.filename}><Download size={16} /> Download résumé</a>
        </div>
        <p className="availability-indicator"><BriefcaseBusiness size={14} aria-hidden="true" /> Open to full-time opportunities</p>
        <div className="hero-location"><MapPin size={15} /> Mendoza, Argentina</div>
      </div>
      <div className="hero-visual">
        <div className="hero-image-backdrop" />
        <Image className="hero-portrait" src="/images/profile.png" alt="Cristian Roche" fill loading="eager" fetchPriority="high" sizes="(max-width: 800px) 90vw, 40vw" />
      </div>
    </section>

    <section className="fact-strip wrap" aria-label="Career highlights">
      <div><strong>16+</strong><span>years in software engineering</span></div>
      <div><strong>5+</strong><span>years in technical leadership</span></div>
      <div><strong>CTO</strong><span>hands-on engineering leadership</span></div>
    </section>

    <section className="section wrap expertise-section">
      <div className="section-intro compact-intro"><SectionLabel>WHERE I MAKE A DIFFERENCE</SectionLabel><h2>Leadership with<br />engineering depth.</h2></div>
      <ExpertiseGrid />
    </section>

    <section className="work-section">
      <div className="wrap">
        <div className="section-topline"><div><SectionLabel>SELECTED WORK</SectionLabel><h2>Building with intent.</h2></div><Link className="inline-link" href="/work">All case studies <ArrowUpRight size={16} /></Link></div>
        <div className="featured-work-grid"><CaseCard study={cases[0]} featured />{cases.slice(1).map(study => <CaseCard study={study} key={study.slug} />)}</div>
      </div>
    </section>

    <section className="section wrap career-section">
      <div className="career-intro"><SectionLabel>CAREER PROGRESSION</SectionLabel><h2>From building systems<br />to building teams.</h2><p>16+ years across software delivery, technical leadership, people management and product ownership.</p><Link className="inline-link" href="/about">My story <ArrowUpRight size={16} /></Link></div>
      <CareerProgression compact />
    </section>

    <section className="leadership-feature">
      <div className="leadership-copy"><SectionLabel>LEADERSHIP PHILOSOPHY</SectionLabel><h2>{leadershipStatement}</h2><p>{leadershipSupport}</p></div>
      <ol className="leadership-progression" aria-label="My leadership philosophy">
        <li><span>01</span><strong>Empathy</strong></li><li><span>02</span><strong>Trust</strong></li><li><span>03</span><strong>Ownership</strong></li><li><span>04</span><strong>Growth</strong></li>
      </ol>
    </section>

    <section className="ai-section wrap">
      <div className="ai-heading"><div className="ai-icon"><BrainCircuit size={27} strokeWidth={1.5} /></div><div className="ai-copy"><SectionLabel>AI-ASSISTED ENGINEERING</SectionLabel><h2>Human judgment at every step.</h2></div></div>
      <ol className="ai-workflow">
        <li><span>01</span><h3>Investigate</h3><p>Understand code paths, behavior and performance signals.</p></li>
        <li><span>02</span><h3>Plan</h3><p>Review options and define a scoped technical approach.</p></li>
        <li><span>03</span><h3>Implement</h3><p>Use AI assistance with engineering accountability.</p></li>
        <li><span>04</span><h3>Validate</h3><p>Run checks, review the code and verify behavior.</p></li>
      </ol>
      <p className="ai-accountability">AI can assist the work. Technical decisions and code review remain human responsibilities.</p>
    </section>

    <section className="home-insights-link wrap" aria-label="Insights">
      <p>Thinking across people, technology, and product.</p>
      <Link className="inline-link" href="/insights">Explore Insights <ArrowUpRight size={15} /></Link>
    </section>

    <section className="contact-cta"><div className="wrap contact-cta-inner"><div><SectionLabel>LET’S CONNECT</SectionLabel><h2>Good work starts<br />with a conversation.</h2></div><Link className="button button-light" href="/contact">Get in touch <ArrowUpRight size={16} /></Link></div></section>
  </>;
}
