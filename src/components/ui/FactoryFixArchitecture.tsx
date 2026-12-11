import { SectionLabel } from './SectionLabel';
import { getTranslations } from 'next-intl/server';

function Flow({ items }: { items: string[] }) {
  return <div className="architecture-flow">{items.map((item, index) => <div className="architecture-step" key={item}><div className="architecture-node">{item}</div>{index < items.length - 1 && <span className="architecture-arrow" aria-hidden="true">→</span>}</div>)}</div>;
}

export async function FactoryFixArchitecture() {
  const t = await getTranslations('CaseStudy.architecture');
  const before = t.raw('beforeNodes') as string[];
  const after = t.raw('integrationNodes') as string[];
  const decomposition = t.raw('decompositionNodes') as string[];
  return (
    <section className="architecture-overview" aria-labelledby="factoryfix-architecture-title">
      <SectionLabel>{t('label')}</SectionLabel>
      <h2 id="factoryfix-architecture-title">{t('title')}</h2>
      <div className="architecture-comparison">
        <section className="architecture-state" aria-labelledby="architecture-before-title">
          <h3 id="architecture-before-title">{t('before')}</h3>
          <Flow items={before} />
        </section>
        <section className="architecture-state architecture-after" aria-labelledby="architecture-after-title">
          <h3 id="architecture-after-title">{t('after')}</h3>
          <div className="architecture-flow architecture-flow-after">
            <div className="architecture-step"><div className="architecture-node">{t('legacyApi')}</div><span className="architecture-arrow" aria-hidden="true">→ REST</span></div>
            <div className="architecture-step"><div className="architecture-node architecture-service">{t('service')}<br /><small>{t('clean')}</small></div><span className="architecture-arrow" aria-hidden="true">→</span></div>
            <div className="architecture-integrations">
              <div className="architecture-node">{after[0]}</div>
              <div className="architecture-node">Maxio<br /><small>{t('maxio')}</small></div>
              <div className="architecture-node">Stripe<br /><small>{t('stripe')}</small></div>
            </div>
          </div>
        </section>
      </div>
      <div className="decomposition-map" aria-label={t('decompositionLabel')}>
        <h3>{t('decompositionTitle')}</h3>
        <div className="decomposition-grid">
          <div className="architecture-node">{decomposition[0]}</div>
          <span className="architecture-arrow" aria-hidden="true">→</span>
          <div className="decomposition-targets">
            <div className="architecture-node architecture-service">{decomposition[1]}</div>
            <div className="architecture-node">{decomposition[2]}</div>
            <div className="architecture-node">{decomposition[3]}</div>
          </div>
        </div>
        <p className="architecture-note">{t('decompositionNote')}</p>
      </div>
      <p className="architecture-note">{t('note')}</p>
    </section>
  );
}
