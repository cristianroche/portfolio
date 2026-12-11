import Image from 'next/image';
import Link from '@/i18n/navigation';
import { ArrowUpRight } from 'lucide-react';
import { CareerProgression } from '@/components/ui/CareerProgression';
import { PageIntro } from '@/components/ui/PageIntro';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { TechnicalStack } from '@/components/ui/TechnicalStack';
import { ProfessionalDevelopment } from '@/components/ui/ProfessionalDevelopment';
import { getTranslations } from 'next-intl/server';

export async function AboutPage() {
  const t = await getTranslations('About');
  return <>
    <PageIntro label={t('label')} title={t('title')}>
      <p>{t('intro')}</p>
    </PageIntro>

    <section className="about-profile wrap">
      <div className="about-portrait"><Image src="/images/profile.png" alt="Cristian Roche" fill sizes="(max-width: 800px) 90vw, 36vw" /></div>
      <div className="about-story"><SectionLabel>{t('leadership')}</SectionLabel><h2>{t('storyTitle')}</h2>
        <p>{t('story1')}</p>
        <p>{t('story2prefix')} <Link href="/work/k4connect">K4Connect</Link>, {t('story2suffix')}</p>
        <p>{t('story3')}</p>
        <p>{t('story4')}</p>
      </div>
    </section>

    <section className="about-approach-section">
      <div className="wrap about-editorial-grid">
        <div><SectionLabel>{t('approachLabel')}</SectionLabel><h2>{t('approachTitle')}</h2></div>
        <div><p>{t('approach1')}</p><p>{t('approach2')}</p></div>
      </div>
    </section>
    <TechnicalStack />

    <section className="about-ai-section wrap">
      <div><SectionLabel>{t('aiSection')}</SectionLabel><h2>{t('aiHeading')}</h2></div>
      <div><p>{t('ai1')}</p><p>{t('ai2')}</p><Link className="inline-link" href="/work/patitas-seguras#ai-assisted-engineering">{t('aiLink')} <ArrowUpRight size={15} /></Link></div>
    </section>

    <section className="about-leadership-section">
      <div className="wrap">
        <div className="about-leadership-intro"><SectionLabel>{t('leadershipLabel')}</SectionLabel><h2>{t('leadershipStatement')}</h2><p>{t('leadershipSupport')}</p></div>
        <ol className="about-principles-list">{(t.raw('principles') as {title:string;description:string}[]).map((principle, index) => <li key={principle.title}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{principle.title}</h3><p>{principle.description}</p></div></li>)}</ol>
        <div className="leadership-question"><h3>{t('leadershipQuestion')}</h3><p>{t('leadershipSuccess')}</p></div>
      </div>
    </section>

    <section className="about-beyond wrap"><SectionLabel>{t('beyondLabel')}</SectionLabel><h2>{t('beyondTitle')}</h2><p>{t('beyondBody')}</p></section>

    <div className="wrap about-development-wrap"><ProfessionalDevelopment /></div>

    <section className="section wrap about-career"><div><SectionLabel>{t('career')}</SectionLabel><h2>{t('careerTitle')}</h2><p>{t('careerDescription')}</p><Link className="inline-link" href="/resume">{t('viewResume')} <ArrowUpRight size={15} /></Link></div><CareerProgression /></section>
  </>;
}
