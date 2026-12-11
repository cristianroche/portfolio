import Image from 'next/image';
import Link from '@/i18n/navigation';
import { ArrowUpRight, BrainCircuit, BriefcaseBusiness, Download, MapPin } from 'lucide-react';
import { cases, resumeDownload } from '@/data/portfolio';
import { ExpertiseGrid } from './ExpertiseGrid';
import { CaseCard } from '@/components/ui/CaseCard';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { CareerProgression } from '@/components/ui/CareerProgression';
import { getTranslations } from 'next-intl/server';
import { Fragment } from 'react';

export async function HomePage() {
  const t = await getTranslations('Home');
  return <>
    <section className="hero wrap">
      <div className="hero-content">
        <SectionLabel>{t('label')}</SectionLabel>
        <h1 className="hero-name">Cristian Roche</h1>
        <p className="hero-role">{t('role')}</p>
        <h2 className="hero-headline">{(t.raw('headlineLines') as string[]).slice(0, 2).map((line, index) => <Fragment key={line}>{index > 0 && <br />}{line}</Fragment>)}<br /><span>{(t.raw('headlineLines') as string[])[2]}</span></h2>
        <p className="hero-summary">{t('summary')}</p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/about">{t('explore')} <ArrowUpRight size={16} /></Link>
          <a className="button button-quiet" href={resumeDownload.href} download={resumeDownload.filename}><Download size={16} /> {t('download')}</a>
        </div>
        <p className="availability-indicator"><BriefcaseBusiness size={14} aria-hidden="true" /> {t('availability')}</p>
        <div className="hero-location"><MapPin size={15} /> {t('location')}</div>
      </div>
      <div className="hero-visual">
        <div className="hero-image-backdrop" />
        <Image className="hero-portrait" src="/images/profile.png" alt="Cristian Roche" fill loading="eager" fetchPriority="high" sizes="(max-width: 800px) 90vw, 40vw" />
      </div>
    </section>

    <section className="fact-strip wrap" aria-label={t('careerHighlights')}>
      <div><strong>16+</strong><span>{t('yearsLabel')}</span></div>
      <div><strong>5+</strong><span>{t('leadershipYearsLabel')}</span></div>
      <div><strong>CTO</strong><span>{t('ctoLabel')}</span></div>
    </section>

    <section className="section wrap expertise-section">
      <div className="section-intro compact-intro"><SectionLabel>{t('impactLabel')}</SectionLabel><h2>{t('impactTitle')}</h2></div>
      <ExpertiseGrid />
    </section>

    <section className="work-section">
      <div className="wrap">
        <div className="section-topline"><div><SectionLabel>{t('workEyebrow')}</SectionLabel><h2>{t('workTitle')}</h2></div><Link className="inline-link" href="/work">{t('allCaseStudies')} <ArrowUpRight size={16} /></Link></div>
        <div className="featured-work-grid"><CaseCard study={cases[0]} featured />{cases.slice(1).map(study => <CaseCard study={study} key={study.slug} />)}</div>
      </div>
    </section>

    <section className="section wrap career-section">
      <div className="career-intro"><SectionLabel>{t('career')}</SectionLabel><h2>{t('careerTitle')}</h2><p>{t('careerText')}</p><Link className="inline-link" href="/about">{t('myStory')} <ArrowUpRight size={16} /></Link></div>
      <CareerProgression compact />
    </section>

    <section className="leadership-feature">
      <div className="leadership-copy"><SectionLabel>{t('leadership')}</SectionLabel><h2>{t('leadershipTitle')}</h2><p>{t('leadershipSupport')}</p></div>
      <ol className="leadership-progression" aria-label={t('leadership')}>
        <li><span>01</span><strong>{t('empathy')}</strong></li><li><span>02</span><strong>{t('trust')}</strong></li><li><span>03</span><strong>{t('ownership')}</strong></li><li><span>04</span><strong>{t('growth')}</strong></li>
      </ol>
    </section>

    <section className="ai-section wrap">
      <div className="ai-heading"><div className="ai-icon"><BrainCircuit size={27} strokeWidth={1.5} /></div><div className="ai-copy"><SectionLabel>{t('ai')}</SectionLabel><h2>{t('aiTitle')}</h2></div></div>
      <ol className="ai-workflow">
        {(t.raw('aiSteps') as string[]).map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span><h3>{step}</h3><p>{(t.raw('aiDescriptions') as string[])[index]}</p></li>)}
      </ol>
      <p className="ai-accountability">{t('aiAccountability')}</p>
    </section>

    <section className="home-insights-link wrap" aria-label={t('insightsLabel')}>
      <p>{t('insightsTeaser')}</p>
      <Link className="inline-link" href="/insights">{t('exploreInsights')} <ArrowUpRight size={15} /></Link>
    </section>

    <section className="contact-cta"><div className="wrap contact-cta-inner"><div><SectionLabel>{t('connectLabel')}</SectionLabel><h2>{t('connectTitle')}</h2></div><Link className="button button-light" href="/contact">{t('getInTouch')} <ArrowUpRight size={16} /></Link></div></section>
  </>;
}
