import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { CaseStudy } from '@/data/portfolio';

export function CaseCard({ study, featured = false }: { study: CaseStudy; featured?: boolean }) {
  return (
    <Link className={`case-card${featured ? ' case-featured' : ''}`} href={`/work/${study.slug}`}>
      <div className={`case-art case-art-${study.slug}${study.slug === 'factoryfix' || study.slug === 'k4connect' ? ' case-art-cover' : ''}`} aria-label={`${study.company} project visual`}>
        {study.slug === 'patitas-seguras' ? (
          <div className="product-showcase" aria-label="Patitas Seguras marketplace displayed on desktop and mobile">
            <div className="browser-frame">
              <Image src="/images/projects/patitas-seguras/marketplace-desktop-sanitized.png" alt="Patitas Seguras marketplace and service discovery on desktop" width={1322} height={867} sizes="(max-width: 800px) 85vw, (max-width: 1440px) 48vw, 560px" />
            </div>
            <div className="phone-frame phone-marketplace"><Image src="/images/projects/patitas-seguras/marketplace-mobile-sanitized.png" alt="Patitas Seguras mobile marketplace" width={356} height={661} sizes="(max-width: 520px) 25vw, (max-width: 800px) 20vw, 150px" /></div>
            <div className="phone-frame phone-listing"><Image src="/images/projects/patitas-seguras/listing-mobile-sanitized.png" alt="Patitas Seguras mobile service listing with reservation entry point" width={356} height={661} sizes="(max-width: 520px) 25vw, (max-width: 800px) 20vw, 150px" /></div>
          </div>
        ) : study.slug === 'factoryfix' || study.slug === 'k4connect' ? (
          <Image
            className="project-cover-image"
            src={`/images/projects/${study.slug}/cover.png`}
            alt={`${study.client ? `${study.client} for ${study.employer}` : study.company} project cover illustration`}
            fill
            sizes="(max-width: 520px) 92vw, (max-width: 800px) 46vw, 42vw"
          />
        ) : null}
      </div>
      <div className="case-card-copy">
        <span className="case-company">{study.client ? `${study.client} · ${study.employer} client engagement` : study.company}</span>
        <h3>{study.title}</h3>
        <p>{study.summary}</p>
        {study.tags && <div className="case-card-tags">{study.tags.map(tag => <span key={tag}>{tag}</span>)}</div>}
        <span className="case-link">Read case study <ArrowUpRight size={16} /></span>
      </div>
    </Link>
  );
}
