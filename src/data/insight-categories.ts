export const INSIGHT_CATEGORIES = [
  { id: 'engineering-leadership', name: 'Engineering Leadership', description: 'People management, mentoring, autonomy, succession planning, and engineering culture.' },
  { id: 'technology-strategy', name: 'Technology Strategy', description: 'Architectural decisions, platform modernization, technical debt, and technology investments.' },
  { id: 'ai-engineering-management', name: 'AI & Engineering Management', description: 'AI-assisted decision making, engineering productivity, quality assurance, and human oversight.' },
  { id: 'product-business', name: 'Product & Business', description: 'Zero-to-one development, MVP strategy, growth engineering, and business alignment.' },
] as const;

export type InsightCategoryId = (typeof INSIGHT_CATEGORIES)[number]['id'];
