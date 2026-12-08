import { SectionLabel } from './SectionLabel';

function Flow({ items }: { items: string[] }) {
  return <div className="architecture-flow">{items.map((item, index) => <div className="architecture-step" key={item}><div className="architecture-node">{item}</div>{index < items.length - 1 && <span className="architecture-arrow" aria-hidden="true">→</span>}</div>)}</div>;
}

export function FactoryFixArchitecture() {
  return (
    <section className="architecture-overview" aria-labelledby="factoryfix-architecture-title">
      <SectionLabel>CONCEPTUAL ARCHITECTURE OVERVIEW</SectionLabel>
      <h2 id="factoryfix-architecture-title">Separating subscription management.</h2>
      <div className="architecture-comparison">
        <section className="architecture-state" aria-labelledby="architecture-before-title">
          <h3 id="architecture-before-title">Before</h3>
          <Flow items={['Stripe subscriptions and payments', 'Legacy Node.js monolithic API\nSubscription management embedded']} />
        </section>
        <section className="architecture-state architecture-after" aria-labelledby="architecture-after-title">
          <h3 id="architecture-after-title">After</h3>
          <div className="architecture-flow architecture-flow-after">
            <div className="architecture-step"><div className="architecture-node">Legacy Node.js API</div><span className="architecture-arrow" aria-hidden="true">→ REST</span></div>
            <div className="architecture-step"><div className="architecture-node architecture-service">NestJS subscription microservice<br /><small>Clean Architecture · TypeScript</small></div><span className="architecture-arrow" aria-hidden="true">→</span></div>
            <div className="architecture-integrations">
              <div className="architecture-node">Google Cloud Firestore</div>
              <div className="architecture-node">Maxio<br /><small>Subscription management · REST and webhooks</small></div>
              <div className="architecture-node">Stripe<br /><small>Payment gateway</small></div>
            </div>
          </div>
        </section>
      </div>
      <div className="decomposition-map" aria-label="Conceptual view of incremental monolith decomposition">
        <h3>Broader incremental decomposition</h3>
        <div className="decomposition-grid">
          <div className="architecture-node">Legacy Node.js monolith</div>
          <span className="architecture-arrow" aria-hidden="true">→</span>
          <div className="decomposition-targets">
            <div className="architecture-node architecture-service">Subscription microservice</div>
            <div className="architecture-node">Additional progressively extracted microservices</div>
            <div className="architecture-node">Remaining monolith functionality</div>
          </div>
        </div>
        <p className="architecture-note">A conceptual representation of incremental extraction, not an exact infrastructure diagram or a completed monolith replacement.</p>
      </div>
      <p className="architecture-note">The subscription view summarizes application responsibilities and integrations. Cloud infrastructure details are intentionally omitted.</p>
    </section>
  );
}
