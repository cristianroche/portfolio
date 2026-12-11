import { SectionLabel } from './SectionLabel';
import { getTranslations } from 'next-intl/server';

export async function FactoryFixDataIntegration() {
  const t = await getTranslations('CaseStudy.dataIntegration');
  return (
    <section className="data-integration" aria-labelledby="factoryfix-data-title">
      <SectionLabel>{t('label')}</SectionLabel>
      <h3 id="factoryfix-data-title">{t('title')}</h3>
      <div className="data-flow" aria-label={t('aria')}>
        <div className="data-flow-sources">
          <div className="architecture-node">{t('customerAts')}</div>
          <div className="architecture-node">{t('externalApis')}</div>
        </div>
        <span className="architecture-arrow" aria-hidden="true">→</span>
        <div className="architecture-node architecture-service data-ingestion-node">
          {t('ingestion')}
          <small>{t('javascript')}</small>
          <small>{t('python')}</small>
        </div>
        <span className="architecture-arrow" aria-hidden="true">→</span>
        <div className="architecture-node">{t('platform')}</div>
      </div>
      <p className="architecture-note">{t('note')}</p>
    </section>
  );
}
