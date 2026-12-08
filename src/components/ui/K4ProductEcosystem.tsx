import { SectionLabel } from './SectionLabel';

const interfaces = [
  'React Native mobile application',
  'React web application',
  'Alexa Smart Home Skill',
  'Alexa Resident Services Skill',
];

export function K4ProductEcosystem() {
  return (
    <section className="k4-ecosystem" aria-labelledby="k4-ecosystem-title">
      <SectionLabel>CONCEPTUAL PRODUCT ECOSYSTEM</SectionLabel>
      <h3 id="k4-ecosystem-title">Connected experiences for residents</h3>
      <p className="k4-ecosystem-note">A product overview, not an infrastructure or system architecture diagram.</p>
      <div className="k4-resident-node">Senior Living Residents</div>
      <div className="k4-interface-grid" aria-label="Four product interfaces">
        {interfaces.map((item) => <div className="k4-interface-node" key={item}>{item}</div>)}
      </div>
      <div className="k4-capability-grid">
        <section className="k4-capability" aria-labelledby="k4-home-automation">
          <h4 id="k4-home-automation">Home Automation</h4>
          <p>Cameras · Windows · Doors · Gates · Doorbells · Connected devices</p>
        </section>
        <section className="k4-capability" aria-labelledby="k4-resident-services">
          <h4 id="k4-resident-services">Resident Services</h4>
          <p>Information · Activities · Communication</p>
        </section>
      </div>
    </section>
  );
}
