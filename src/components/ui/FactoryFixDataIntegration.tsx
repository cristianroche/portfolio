import { SectionLabel } from './SectionLabel';

export function FactoryFixDataIntegration() {
  return (
    <section className="data-integration" aria-labelledby="factoryfix-data-title">
      <SectionLabel>CONCEPTUAL DATA INTEGRATION</SectionLabel>
      <h3 id="factoryfix-data-title">Automated acquisition to reduce manual entry</h3>
      <div className="data-flow" aria-label="Customer ATS and external REST APIs feed scheduled data ingestion, which connects to the FactoryFix platform">
        <div className="data-flow-sources">
          <div className="architecture-node">Customer ATS</div>
          <div className="architecture-node">External REST APIs</div>
        </div>
        <span className="architecture-arrow" aria-hidden="true">→</span>
        <div className="architecture-node architecture-service data-ingestion-node">
          Scheduled data ingestion
          <small>JavaScript integrations and scrapers</small>
          <small>Legacy Python scrapers · daily early-morning cron</small>
        </div>
        <span className="architecture-arrow" aria-hidden="true">→</span>
        <div className="architecture-node">FactoryFix platform</div>
      </div>
      <p className="architecture-note">Conceptual data flow only; specific vendors, scraper libraries, infrastructure, and synchronization guarantees are not represented.</p>
    </section>
  );
}
