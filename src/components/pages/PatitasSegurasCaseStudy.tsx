import { SectionLabel } from '@/components/ui/SectionLabel';
import {
  PatitasAiWorkflow,
  PatitasArchitecture,
  PatitasProductEvolution,
  PatitasProductExperience,
} from './PatitasVisuals';
import {
  initialTeam,
  patitasMetrics,
  patitasOutcomes,
  performancePractices,
  performanceSteps,
  productCapabilities,
  technologyDecisions,
} from '@/data/patitas-seguras';

export function PatitasSegurasCaseStudy() {
  return (
    <div className="patitas-case-study">
      <section className="ps-executive" aria-labelledby="ps-executive-title">
        <div className="ps-executive-copy">
          <SectionLabel>EXECUTIVE OVERVIEW</SectionLabel>
          <h2 id="ps-executive-title">Turning an early concept into a working marketplace.</h2>
          <p>When I joined Patitas Seguras, the company had an initial, largely static Next.js prototype to introduce the business concept. There was no backend or established backend architecture.</p>
          <p>As CTO and co-owner, I defined the technology strategy, software architecture, initial MVP scope, engineering practices, and technical direction required to transform the prototype into a functional marketplace. My responsibilities combine technology leadership, product definition, team development, architecture, and hands-on engineering.</p>
        </div>
        <div className="ps-metrics" aria-label="Verified project highlights">
          {patitasMetrics.map((metric) => <div className="ps-metric" key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}
        </div>
        <p className="ps-metric-note">The registration wizard comparison reflects my personal experience on one multi-step flow, not a controlled benchmark or company-wide productivity measure. PetLovers are registered providers, not a count of active or paying customers.</p>
      </section>

      <section className="ps-section" aria-labelledby="ps-strategy-title">
        <div className="ps-section-heading ps-section-heading-wide"><SectionLabel>TECHNOLOGY STRATEGY</SectionLabel><h2 id="ps-strategy-title">Architecture shaped by the product’s stage.</h2><p>My experience helping incrementally decompose a large Node.js monolith at FactoryFix informed an early focus on clear service boundaries and conventions. Having seen maintainability and scaling challenges emerge in monolithic systems, I wanted a platform that could evolve with the business. These are context-specific decisions for an early-stage startup, not universal technology prescriptions.</p></div>
        <div className="ps-decision-grid">
          {technologyDecisions.map((decision) => <article className="ps-decision" key={decision.title}><h3>{decision.title}</h3><p>{decision.description}</p></article>)}
        </div>
      </section>

      <PatitasArchitecture />

      <section className="ps-section" aria-labelledby="ps-product-strategy-title">
        <div className="ps-section-heading ps-section-heading-wide"><SectionLabel>PRODUCT STRATEGY &amp; MVP</SectionLabel><h2 id="ps-product-strategy-title">A focused pet care product with room to grow.</h2><p>I defined the initial MVP scope around the needs of pet owners and service providers. The product evolved from a static concept toward a functional marketplace.</p></div>
        <div className="ps-audience-line"><span>Product audiences</span><strong>PetOwner</strong><strong>PetLover</strong></div>
        <div className="ps-capabilities" aria-label="Product capabilities and implementation status">
          {productCapabilities.map((capability) => <div className="ps-capability" key={capability.name}><span>{capability.name}</span><small className={capability.status === 'Implemented' ? 'ps-status-implemented' : 'ps-status-pending'}>{capability.status}</small></div>)}
        </div>
        <p className="ps-status-note">Availability management and reviews are listed with status to confirm, not described as shipped features, because their current implementation status is not established in the available project information.</p>
      </section>

      <PatitasProductExperience />
      <PatitasProductEvolution />

      <section className="ps-section" aria-labelledby="ps-leadership-title">
        <div className="ps-section-heading ps-section-heading-wide"><SectionLabel>ENGINEERING LEADERSHIP &amp; TEAM DEVELOPMENT</SectionLabel><h2 id="ps-leadership-title">A working model for a six-person startup.</h2><p>The initial company included a CEO, CFO, CTO, two software engineers, and a UX designer. I initially focused on backend architecture and development while coordinating frontend responsibilities across the two engineers.</p></div>
        <ul className="ps-team-list" aria-label="Initial company roles">{initialTeam.map((role, index) => <li key={`${role}-${index}`}><span>{String(index + 1).padStart(2, '0')}</span>{role}</li>)}</ul>
        <div className="ps-leadership-copy"><h3>Collaboration over imposed process.</h3><p>Rather than prescribe a development methodology, I established working practices suited to the team’s size and needs: daily open virtual coworking, collaborative problem-solving, knowledge sharing, informal connection, and one-on-ones when appropriate.</p><p>As one engineer progressed professionally and pursued an opportunity at another company, I expanded my own work to include frontend development. That transition encouraged broader use of AI-assisted engineering; AI did not replace the engineer, and we did not formally measure equivalent team productivity.</p></div>
      </section>

      <section className="ps-ai-section" id="ai-assisted-engineering" aria-labelledby="ps-ai-title">
        <div className="ps-section-heading ps-section-heading-wide"><SectionLabel>AI-ASSISTED ENGINEERING STRATEGY</SectionLabel><h2 id="ps-ai-title">AI-Augmented Engineering: From Critical Thinking to Execution</h2><p>Over recent months, I have incorporated AI progressively into software delivery. I began using ChatGPT to discuss technical ideas, challenge decisions, and review code. I later adopted Codex for daily implementation and refactoring while continuing to use ChatGPT for critical thinking and planning. I am progressively exploring Claude and Claude Code. Across engineering and design, our team experiments with ChatGPT, Codex, Claude, Claude Code, and Figma AI to assess their fit at different stages.</p></div>
        <PatitasAiWorkflow />
        <div className="ps-qa-grid">
          <article><SectionLabel>QUALITY ASSURANCE</SectionLabel><h3>Human review throughout delivery.</h3><p>Analytical evaluation and structured technical planning are followed by Storybook component checks against design mockups, functional validation in staging and UAT, and human pull request review.</p></article>
          <article className="ps-initiative"><SectionLabel>ONGOING INITIATIVE</SectionLabel><h3>Automated Code Review Skills</h3><p>I am exploring Claude Code Skills to support automated code review and more consistent review practices. This work is exploratory; it does not replace human review.</p></article>
        </div>
        <div className="ps-productivity">
          <div><SectionLabel>ENGINEERING PRODUCTIVITY EXAMPLE</SectionLabel><h3>Multi-step user registration wizard</h3><p>An experience-based comparison for one type of functionality, not a controlled benchmark or organization-wide measure.</p></div>
          <div className="ps-productivity-comparison"><div><span>Traditional development</span><strong>~1 working week</strong></div><span className="ps-productivity-arrow" aria-hidden="true">→</span><div><span>AI-assisted development</span><strong>~1–2 working days</strong></div></div>
        </div>
      </section>

      <section className="ps-section" aria-labelledby="ps-performance-title">
        <div className="ps-section-heading ps-section-heading-wide"><SectionLabel>PERFORMANCE ENGINEERING</SectionLabel><h2 id="ps-performance-title">Measure the path, then improve it.</h2><p>Recent work investigates application behavior across repositories, instruments important flows, and validates changes in a browser before human review. No latency or infrastructure savings are claimed.</p></div>
        <ol className="ps-performance-steps" aria-label="Performance engineering approach">{performanceSteps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span><strong>{step}</strong></li>)}</ol>
        <ul className="ps-performance-list">{performancePractices.map((practice) => <li key={practice}>{practice}</li>)}</ul>
      </section>

      <section className="ps-adoption" aria-labelledby="ps-adoption-title">
        <div><SectionLabel>PRODUCT VALIDATION &amp; EARLY ADOPTION</SectionLabel><h2 id="ps-adoption-title">Learning directly from early users.</h2><p>We ran pilot testing with a group of known users, collected feedback, and used it to identify product improvements, including onboarding refinements. As of December 2026, the platform had 169 registered PetLovers, representing early supply-side marketplace adoption. This does not indicate active customers, paying customers, transaction volume, revenue growth, or Product-Market Fit.</p></div>
        <div className="ps-adoption-stat"><strong>169</strong><span>registered PetLovers<br />December 2026</span></div>
      </section>

      <section className="ps-section ps-outcomes" aria-labelledby="ps-outcomes-title">
        <div className="ps-section-heading ps-section-heading-wide"><SectionLabel>KEY OUTCOMES</SectionLabel><h2 id="ps-outcomes-title">Building a foundation for the next stage.</h2></div>
        <ul>{patitasOutcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>
      </section>
    </div>
  );
}
