export type CourseRecord = {
  title: string;
  completionDate?: `${number}-${number}` | `${number}`;
  published: boolean;
  credentialUrl?: string;
  credentialId?: string;
  certificateImage?: string;
};

export type DevelopmentGroup = {
  title: string;
  provider?: string;
  type: 'courses' | 'self-directed';
  courses: readonly CourseRecord[];
  status?: 'Ongoing';
  description?: string;
};

export const formalEducation = {
  degree: 'Systems Engineer',
  institution: 'Universidad Tecnológica Nacional (UTN)',
  graduationYear: 2009,
} as const;

const anthropicCourses: readonly CourseRecord[] = [
  { title: 'Claude Academy: Introduction to Model Context Protocol', completionDate: '2026-11', published: true },
  { title: 'Claude Academy: Model Context Protocol: Advanced topics', completionDate: '2026-11', published: true },
  { title: 'Claude Code in Action', completionDate: '2026-11', published: true },
  { title: 'Claude Platform 101', completionDate: '2026-11', published: true },
  { title: 'Introduction to Claude Tag', completionDate: '2026-11', published: false },
  { title: 'Introduction to Claude Cowork', completionDate: '2026-11', published: true },
  { title: 'Claude Code 101', completionDate: '2026-10', published: true },
  { title: 'Claude 101', completionDate: '2026-10', published: true },
];

const udemyCourses: readonly CourseRecord[] = [
  { title: 'Vue.js 3: La Guía Completa (Composition, Pinia, MEVN)', completionDate: '2024-11', published: true },
  { title: 'Next JS: The Complete Developer\'s Guide', completionDate: '2024-10', published: true },
  { title: 'NestJS: The Complete Developer\'s Guide', completionDate: '2024-09', published: true },
];

export const professionalDevelopment: readonly DevelopmentGroup[] = [
  {
    title: 'Artificial Intelligence & AI-Assisted Engineering',
    provider: 'Anthropic',
    type: 'courses',
    courses: anthropicCourses,
  },
  {
    title: 'Software Engineering & Modern Frameworks',
    provider: 'Udemy',
    type: 'courses',
    courses: udemyCourses,
  },
  {
    title: 'Engineering Leadership & AI Management',
    type: 'self-directed',
    courses: [],
    status: 'Ongoing',
    description: 'An ongoing learning initiative focused on engineering management, technology strategy, organizational development, and the practical application of artificial intelligence in engineering organizations.',
  },
];

export function getPublishedCourses(group: DevelopmentGroup): CourseRecord[] {
  return group.courses
    .filter((course) => course.published)
    .sort((first, second) => (second.completionDate ?? '').localeCompare(first.completionDate ?? ''));
}

export function formatCompletionDate(value: string, locale = 'en'): string {
  const date = /^\d{4}-\d{2}$/.test(value) ? new Date(`${value}-01T00:00:00Z`) : new Date(`${value}-01-01T00:00:00Z`);
  return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
}
