import Link from '@/i18n/navigation';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { CaseStudy } from '@/data/portfolio';
import { getTranslations } from 'next-intl/server';

export async function CaseCard({ study, featured = false }: { study: CaseStudy; featured?: boolean }) {
  const t = await getTranslations('Work');
  const localized = (t.raw('cases') as Record<string, { title: string; summary: string }>)[study.slug];
  const media = t.raw('media') as Record<string, string>;
  const tags = (t.raw('caseTags') as Record<string, string[]>)[study.slug] ?? study.tags;
  return (
    <Link className={`case-card${featured ? ' case-featured' : ''}`} href={`/work/${study.slug}`}>
      <div className={`case-art case-art-${study.slug}${study.slug === 'factoryfix' || study.slug === 'k4connect' ? ' case-art-cover' : ''}`} aria-label={media.projectVisual}>
        {study.slug === 'patitas-seguras' ? (
          <div className="product-showcase" aria-label={media.productShowcase}>
            <div className="browser-frame">
              <Image src="/images/projects/patitas-seguras/marketplace-desktop-sanitized.png" alt={media.desktop} width={1322} height={867} sizes="(max-width: 800px) 85vw, (max-width: 1440px) 48vw, 560px" />
            </div>
            <div className="phone-frame phone-marketplace"><Image src="/images/projects/patitas-seguras/marketplace-mobile-sanitized.png" alt={media.mobile} width={356} height={661} sizes="(max-width: 520px) 25vw, (max-width: 800px) 20vw, 150px" /></div>
            <div className="phone-frame phone-listing"><Image src="/images/projects/patitas-seguras/listing-mobile-sanitized.png" alt={media.listing} width={356} height={661} sizes="(max-width: 520px) 25vw, (max-width: 800px) 20vw, 150px" /></div>
          </div>
        ) : study.slug === 'factoryfix' || study.slug === 'k4connect' ? (
          <Image
            className="project-cover-image"
            src={`/images/projects/${study.slug}/cover.png`}
            alt={study.slug === 'factoryfix' ? media.factoryfixCover : media.k4Cover}
            fill
            sizes="(max-width: 520px) 92vw, (max-width: 800px) 46vw, 42vw"
          />
        ) : null}
      </div>
      <div className="case-card-copy">
        <span className="case-company">{study.client ? `${study.client} · ${study.employer} ${t('clientEngagement')}` : study.company}</span>
        <h3>{localized?.title ?? study.title}</h3>
        <p>{localized?.summary ?? study.summary}</p>
        {tags && <div className="case-card-tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>}
        <span className="case-link">{t('readCase')} <ArrowUpRight size={16} /></span>
      </div>
    </Link>
  );
}
