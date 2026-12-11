import { SectionLabel } from './SectionLabel';
import { getTranslations } from 'next-intl/server';

export async function K4ProductEcosystem() {
  const t = await getTranslations('CaseStudy.k4Ecosystem');
  const interfaces = t.raw('interfaces') as string[];
  return (
    <section className="k4-ecosystem" aria-labelledby="k4-ecosystem-title">
      <SectionLabel>{t('label')}</SectionLabel>
      <h3 id="k4-ecosystem-title">{t('title')}</h3>
      <p className="k4-ecosystem-note">{t('note')}</p>
      <div className="k4-resident-node">{t('residents')}</div>
      <div className="k4-interface-grid" aria-label={t('interfacesLabel')}>
        {interfaces.map((item) => <div className="k4-interface-node" key={item}>{item}</div>)}
      </div>
      <div className="k4-capability-grid">
        <section className="k4-capability" aria-labelledby="k4-home-automation">
          <h4 id="k4-home-automation">{t('homeAutomation')}</h4>
          <p>{t('homeAutomationItems')}</p>
        </section>
        <section className="k4-capability" aria-labelledby="k4-resident-services">
          <h4 id="k4-resident-services">{t('residentServices')}</h4>
          <p>{t('residentServicesItems')}</p>
        </section>
      </div>
    </section>
  );
}
