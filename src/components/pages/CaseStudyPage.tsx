import Link from '@/i18n/navigation';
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
import { getLocale, getTranslations } from 'next-intl/server';
import { getLocalizedCaseCopy } from '@/data/case-locales';
import { localizeDateRange } from '@/i18n/format';

export async function CaseStudyPage({ slug }: { slug: string }) {
  const locale = await getLocale();
  const t = await getTranslations('CaseStudy');
  const localized = getLocalizedCaseCopy(slug, locale);
  const study = cases.find(item => item.slug === slug);
  if (!study) notFound();
  const copy = localized ?? study;
  const role = localized?.role ?? (locale === 'es' && slug === 'patitas-seguras' ? 'CTO y cofundador' : undefined) ?? study.role ?? experience.find(item => item.company === study.company)?.role ?? 'Technical Lead';

  return <>
    <section className="case-hero wrap">
      <Link className="back-link" href="/work"><ArrowLeft size={15} /> {t('back')}</Link>
      <SectionLabel>{study.client ? `${study.client} · ${t('clientEngagement').toUpperCase()}` : `${study.company} · ${t('caseStudy').toUpperCase()}`}</SectionLabel>
      <h1>{copy.title}</h1><p className="case-deck">{copy.subtitle ?? copy.summary}</p>
      <div className="case-role">{study.employer && <><span>{t('employer')}</span><strong>{study.employer}</strong></>}<span>{t('role')}</span><strong>{role}</strong>{study.period && <><span>{t('period')}</span><strong>{localizeDateRange(study.period, locale)}</strong></>}</div>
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
    {study.slug === 'patitas-seguras' ? <article className="wrap patitas-case-article"><PatitasSegurasCaseStudy locale={locale} /></article> : <article className="case-article wrap">
      <div className="case-overview"><SectionLabel>{t('context')}</SectionLabel><p>{copy.summary}</p>{study.slug === 'k4connect' && <div className="factoryfix-pillars"><span>{t('k4Pillars.0')}</span><span>{t('k4Pillars.1')}</span><span>{t('k4Pillars.2')}</span></div>}</div>
      <div className="case-sections">
        {study.slug === 'factoryfix' ? <>
          <section className="factoryfix-overview"><SectionLabel>{t('overview')}</SectionLabel><h2>{t('factoryOverview')}</h2><p>{copy.body}</p><div className="factoryfix-pillars">{(t.raw('factoryPillars') as string[]).map(item => <span key={item}>{item}</span>)}</div></section>
          {copy.sections?.map((section, index) => <section className="factoryfix-detail" key={section.label}>
            <SectionLabel>{section.label}</SectionLabel><h2>{section.heading}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {index === 2 && <FactoryFixArchitecture />}
            {index === 5 && <FactoryFixDataIntegration />}
          </section>)}
          <section><SectionLabel>{t('outcomesLabel')}</SectionLabel><h2>{t('outcomesTitle')}</h2><ul className="outcome-list">{copy.outcomes?.map(outcome => <li key={outcome}>{outcome}</li>)}</ul></section>
          <section><SectionLabel>{t('technology')}</SectionLabel><h2>{t('toolsTitle')}</h2><div className="technology-tags">{[...new Set([...(copy.stack ?? study.stack).split(', '), ...(copy.technologyTags ?? study.technologyTags ?? []), ...(study.tags?.filter(tag => tag === 'Shape Up') ?? [])])].map(tag => <span key={tag}>{tag}</span>)}</div></section>
        </> : study.slug === 'k4connect' ? <>
          <section className="factoryfix-overview"><SectionLabel>{t('overview')}</SectionLabel><h2>{t('k4Overview')}</h2><p>{copy.body}</p></section>
          {copy.sections?.map((section, index) => <section className="factoryfix-detail" key={section.label}>
            <SectionLabel>{section.label}</SectionLabel><h2>{section.heading}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {index === 0 && <K4ProductEcosystem />}
            {index === 2 && <K4LeadershipProgression />}
          </section>)}
          <section><SectionLabel>{t('outcomesLabel')}</SectionLabel><h2>{t('k4Outcomes')}</h2><ul className="outcome-list">{copy.outcomes?.map(outcome => <li key={outcome}>{outcome}</li>)}</ul></section>
          <section><SectionLabel>{t('k4Tools')}</SectionLabel><h2>{t('k4ToolsTitle')}</h2><div className="technology-tags">{(copy.stack ?? study.stack).split(', ').map(tag => <span key={tag}>{tag}</span>)}</div></section>
        </> : <>
          <section><SectionLabel>{t('contribution')}</SectionLabel><h2>{t('contributionTitle')}</h2><p>{copy.body}</p></section>
          <section><SectionLabel>{t('approach')}</SectionLabel><h2>{t('approachTitle')}</h2><p>{copy.implemented}</p>{copy.planned && <p>{copy.planned}</p>}</section>
          <section><SectionLabel>{t('tools')}</SectionLabel><h2>{t('toolsContext')}</h2><p>{copy.stack ?? study.stack}</p></section>
        </>}
      </div>
    </article>}
    <section className="case-next"><Link href="/work">{t('next')} <ArrowUpRight size={16} /></Link></section>
  </>;
}

