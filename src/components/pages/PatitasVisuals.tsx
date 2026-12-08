import Image from 'next/image';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { aiWorkflow, architectureGroups, marketplaceCategories } from '@/data/patitas-seguras';

export function PatitasArchitecture() {
  return (
    <section className="ps-architecture" aria-labelledby="ps-architecture-title">
      <div className="ps-section-heading">
        <SectionLabel>PLATFORM ARCHITECTURE</SectionLabel>
        <h3 id="ps-architecture-title">A conceptual architecture overview</h3>
        <p>Components are grouped by role. This is not an exact infrastructure topology and does not show specific service communication paths.</p>
      </div>
      <div className="ps-architecture-groups">
        {architectureGroups.map((group) => (
          <section className="ps-architecture-group" key={group.title} aria-label={group.title}>
            <h4>{group.title}</h4>
            <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        ))}
      </div>
    </section>
  );
}

export function PatitasProductEvolution() {
  return (
    <section className="ps-evolution" aria-labelledby="ps-evolution-title">
      <div className="ps-section-heading">
        <SectionLabel>PRODUCT EVOLUTION</SectionLabel>
        <h3 id="ps-evolution-title">From focused MVP to extensible marketplace</h3>
      </div>
      <div className="ps-evolution-flow">
        <div className="ps-evolution-stage"><span>Initial product</span><strong>Pet Care MVP</strong><small>Service discovery and booking for pet care</small></div>
        <span className="ps-evolution-arrow" aria-hidden="true">→</span>
        <div className="ps-evolution-stage ps-evolution-stage-current"><span>Long-term direction</span><strong>Pet Services Marketplace</strong><small>A listing model designed to accommodate additional service categories</small></div>
      </div>
      <ul className="ps-category-list" aria-label="Service category status">
        {marketplaceCategories.map((category) => <li key={category.name}><strong>{category.name}</strong><span className={`ps-status ps-status-${category.status.toLowerCase().replaceAll(/[^a-z]+/g, '-')}`}>{category.status}</span></li>)}
      </ul>
    </section>
  );
}

export function PatitasProductExperience() {
  return (
    <section className="ps-product-experience" aria-labelledby="ps-product-title">
      <div className="ps-section-heading">
        <SectionLabel>PRODUCT EXPERIENCE</SectionLabel>
        <h3 id="ps-product-title">Marketplace discovery across screens</h3>
        <p>The screenshots show the product experience behind service discovery, geospatial search, and the reservation entry point.</p>
      </div>
      <figure className="product-figure product-figure-desktop">
        <Image src="/images/projects/patitas-seguras/marketplace-desktop-sanitized.png" alt="Patitas Seguras desktop marketplace with pet care listings and service discovery" width={1322} height={867} sizes="(max-width: 900px) 100vw, 780px" />
        <figcaption>Desktop marketplace · service discovery and listings</figcaption>
      </figure>
      <figure className="product-figure product-figure-desktop">
        <Image src="/images/projects/patitas-seguras/geospatial-search-sanitized.png" alt="Patitas Seguras marketplace results with a map showing geospatial service discovery" width={1322} height={867} sizes="(max-width: 900px) 100vw, 780px" />
        <figcaption>Geospatial search · listings and nearby locations</figcaption>
      </figure>
      <div className="product-mobile-grid">
        <figure className="product-figure">
          <Image src="/images/projects/patitas-seguras/marketplace-mobile-sanitized.png" alt="Patitas Seguras mobile marketplace with search and pet care services" width={356} height={661} sizes="(max-width: 520px) 72vw, 260px" />
          <figcaption>Mobile marketplace · service discovery</figcaption>
        </figure>
        <figure className="product-figure">
          <Image src="/images/projects/patitas-seguras/listing-mobile-sanitized.png" alt="Patitas Seguras mobile service listing details and reservation entry point" width={356} height={661} sizes="(max-width: 520px) 72vw, 260px" />
          <figcaption>Service listing · details and reservation entry point</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function PatitasAiWorkflow() {
  return (
    <section className="ps-ai-workflow" aria-labelledby="ps-ai-workflow-title">
      <div className="ps-section-heading">
        <SectionLabel>AI-ASSISTED DEVELOPMENT WORKFLOW</SectionLabel>
        <h3 id="ps-ai-workflow-title">From discovery to accountable delivery</h3>
      </div>
      <ol className="ps-ai-steps">
        {aiWorkflow.map((stage, index) => (
          <li key={stage.title}>
            <span className="ps-step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <div><h4>{stage.title}</h4><p>{stage.description}</p><span className="ps-step-tool">{stage.tool}</span></div>
          </li>
        ))}
      </ol>
      <p className="ps-human-accountability">AI assists execution. I retain responsibility for technical decisions, implementation quality, and review.</p>
    </section>
  );
}
