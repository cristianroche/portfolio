export type CapabilityStatus = 'Implemented' | 'Status to confirm';
export type ProductCapability = { name: string; status: CapabilityStatus };

export const patitasMetrics = [
  { value: '169', label: 'registered PetLovers · Dec 2026' },
  { value: '6', label: 'initial company members' },
  { value: '0 → 1', label: 'product development' },
  { value: '~1 week → 1–2 days', label: 'one multi-step wizard implementation · AI-assisted' },
] as const;

export const architectureGroups = [
  { title: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Progressive Web App'] },
  { title: 'Backend capabilities', items: ['NestJS', 'API Gateway', 'Authentication', 'Users', 'Listings', 'Pets', 'Messaging', 'Notifications', 'Payments'] },
  { title: 'Infrastructure & communication', items: ['MongoDB', 'RabbitMQ', 'Redis', 'Socket.io', 'Docker'] },
  { title: 'External integrations', items: ['Mercado Pago', 'Google Maps', 'Google Cloud Storage', 'Firebase'] },
  { title: 'Deployment', items: ['Vercel · frontend', 'Render · backend'] },
] as const;

export const technologyDecisions = [
  { title: 'NestJS & Clean Architecture', description: 'A structured Node.js foundation with reusable microservice patterns, maintainability, and conventions that support knowledge transfer and progressive evolution.' },
  { title: 'MongoDB', description: 'A document-oriented store suited to evolving product requirements and early MVP development and cost considerations. Flexibility does not remove the need to manage schemas and migrations.' },
  { title: 'RabbitMQ', description: 'Selected for asynchronous communication and to reduce direct coupling between services.' },
  { title: 'Next.js', description: 'The existing frontend framework was retained, building on the team’s React experience while extending our capabilities.' },
  { title: 'Render & Vercel', description: 'Backend hosting and frontend deployment choices shaped by the startup’s financial constraints.' },
] as const;

export const productCapabilities: ProductCapability[] = [
  { name: 'User registration and onboarding', status: 'Implemented' },
  { name: 'PetOwner and PetLover experiences', status: 'Implemented' },
  { name: 'Service listings and geolocation discovery', status: 'Implemented' },
  { name: 'Booking workflows, messaging, and notifications', status: 'Implemented' },
  { name: 'Payment integration and identity verification', status: 'Implemented' },
  { name: 'Availability management and reviews', status: 'Status to confirm' },
];

export const marketplaceCategories = [
  { name: 'Daycare / Pet Care', status: 'Implemented' },
  { name: 'Dog Walking', status: 'Planned' },
  { name: 'Pet Training', status: 'Planned' },
  { name: 'Additional Pet Services', status: 'Future opportunity' },
] as const;

export const aiWorkflow = [
  { title: 'Business & Product Discovery', tool: 'Human-led', description: 'Discuss product ideas, requirements, and business needs with the team.' },
  { title: 'Critical Thinking & Challenge', tool: 'Human + AI', description: 'Use ChatGPT or Claude to challenge assumptions, explore alternatives, identify risks, and conduct structured analytical interviews.' },
  { title: 'Technical Planning', tool: 'Human + AI', description: 'Collaboratively define requirements, implementation plans, architectural constraints, and acceptance criteria.' },
  { title: 'Implementation', tool: 'AI-assisted engineering', description: 'Use Codex and increasingly Claude Code to assist implementation, refactoring, and code modifications.' },
  { title: 'Visual Validation', tool: 'Human + AI', description: 'Use Storybook to inspect components and compare them with design mockups.' },
  { title: 'Quality Assurance', tool: 'Human + AI', description: 'Conduct functional testing in staging and UAT, collaborating with Codex during testing.' },
  { title: 'Engineering Governance', tool: 'Human-led review', description: 'Personally review pull requests for quality, maintainability, architectural consistency, and correctness.' },
] as const;

export const performanceSteps = ['Identify', 'Instrument', 'Analyze', 'Optimize', 'Validate'] as const;

export const performancePractices = [
  'Used New Relic for application observability and performance monitoring.',
  'Instrumented authentication and booking retrieval flows.',
  'Investigated server-side rendering and translation-related requests.',
  'Introduced lightweight authentication and existence-check endpoints.',
  'Applied session-scoped request sharing and request deduplication.',
  'Deferred non-critical header functionality.',
  'Removed unnecessary remote catalog requests from PWA manifest generation.',
  'Used AI assistance for cross-repository refactoring, followed by browser-based UAT and human review.',
] as const;

export const initialTeam = ['CEO', 'CFO', 'CTO', 'Software engineer', 'Software engineer', 'UX designer'] as const;

export const patitasOutcomes = [
  'Transformed an early static prototype into a functional marketplace.',
  'Defined the initial product scope and technology strategy.',
  'Established reusable microservice development foundations.',
  'Built a collaborative engineering working model.',
  'Evolved the product toward an extensible service-based marketplace.',
  'Incorporated AI-assisted engineering into daily development with human oversight.',
  'Established an initial community of 169 registered PetLovers as of December 2026.',
] as const;
