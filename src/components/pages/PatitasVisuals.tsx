import Image from 'next/image';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { aiWorkflow, architectureGroups, marketplaceCategories } from '@/data/patitas-seguras';
import { getTranslations } from 'next-intl/server';

export async function PatitasArchitecture() {
  const t = await getTranslations('PatitasVisuals');
  return (
    <section className="ps-architecture" aria-labelledby="ps-architecture-title">
      <div className="ps-section-heading">
        <SectionLabel>{t('architecture')}</SectionLabel>
        <h3 id="ps-architecture-title">{t('architectureTitle')}</h3>
        <p>{t('architectureNote')}</p>
      </div>
      <div className="ps-architecture-groups">
        {architectureGroups.map((group, index) => (
          <section className="ps-architecture-group" key={group.title} aria-label={(t.raw('architectureGroups') as string[])[index]}>
            <h4>{(t.raw('architectureGroups') as string[])[index]}</h4>
            <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        ))}
      </div>
    </section>
  );
}

export async function PatitasProductEvolution() {
  const t = await getTranslations('PatitasVisuals');
  const categories = t.raw('categories') as string[];
  const statuses = t.raw('statuses') as string[];
  return (
    <section className="ps-evolution" aria-labelledby="ps-evolution-title">
      <div className="ps-section-heading">
        <SectionLabel>{t('evolution')}</SectionLabel>
        <h3 id="ps-evolution-title">{t('evolutionTitle')}</h3>
      </div>
      <div className="ps-evolution-flow">
        <div className="ps-evolution-stage"><span>{t('initial')}</span><strong>{t('mvp')}</strong><small>{t('initialDesc')}</small></div>
        <span className="ps-evolution-arrow" aria-hidden="true">→</span>
        <div className="ps-evolution-stage ps-evolution-stage-current"><span>{t('longTerm')}</span><strong>{t('marketplace')}</strong><small>{t('longDesc')}</small></div>
      </div>
      <ul className="ps-category-list" aria-label={t('categoryStatus')}>
        {marketplaceCategories.map((category, index) => <li key={category.name}><strong>{categories[index]}</strong><span className={`ps-status ps-status-${category.status.toLowerCase().replaceAll(/[^a-z]+/g, '-')}`}>{statuses[index]}</span></li>)}
      </ul>
    </section>
  );
}

export async function PatitasProductExperience() {
  const t = await getTranslations('PatitasVisuals');
  return (
    <section className="ps-product-experience" aria-labelledby="ps-product-title">
      <div className="ps-section-heading">
        <SectionLabel>{t('experience')}</SectionLabel>
        <h3 id="ps-product-title">{t('experienceTitle')}</h3>
        <p>{t('experienceIntro')}</p>
      </div>
      <figure className="product-figure product-figure-desktop">
        <Image src="/images/projects/patitas-seguras/marketplace-desktop-sanitized.png" alt={t('altDesktop')} width={1322} height={867} sizes="(max-width: 900px) 100vw, 780px" />
        <figcaption>{t('desktop')}</figcaption>
      </figure>
      <figure className="product-figure product-figure-desktop">
        <Image src="/images/projects/patitas-seguras/geospatial-search-sanitized.png" alt={t('altMap')} width={1322} height={867} sizes="(max-width: 900px) 100vw, 780px" />
        <figcaption>{t('map')}</figcaption>
      </figure>
      <div className="product-mobile-grid">
        <figure className="product-figure">
          <Image src="/images/projects/patitas-seguras/marketplace-mobile-sanitized.png" alt={t('altMobile')} width={356} height={661} sizes="(max-width: 520px) 72vw, 260px" />
          <figcaption>{t('mobile')}</figcaption>
        </figure>
        <figure className="product-figure">
          <Image src="/images/projects/patitas-seguras/listing-mobile-sanitized.png" alt={t('altListing')} width={356} height={661} sizes="(max-width: 520px) 72vw, 260px" />
          <figcaption>{t('listing')}</figcaption>
        </figure>
      </div>
    </section>
  );
}

export async function PatitasAiWorkflow() {
  const t = await getTranslations('PatitasVisuals');
  const titles = t.raw('workflowTitles') as string[];
  const descriptions = t.raw('workflowDescriptions') as string[];
  const tools = t.raw('workflowTools') as string[];
  return (
    <section className="ps-ai-workflow" aria-labelledby="ps-ai-workflow-title">
      <div className="ps-section-heading">
        <SectionLabel>{t('workflow')}</SectionLabel>
        <h3 id="ps-ai-workflow-title">{t('workflowTitle')}</h3>
      </div>
      <ol className="ps-ai-steps">
        {aiWorkflow.map((stage, index) => (
          <li key={stage.title}>
            <span className="ps-step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <div><h4>{titles[index]}</h4><p>{descriptions[index]}</p><span className="ps-step-tool">{tools[index]}</span></div>
          </li>
        ))}
      </ol>
      <p className="ps-human-accountability">{t('accountability')}</p>
    </section>
  );
}
