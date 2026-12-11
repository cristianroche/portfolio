import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { MDXContent } from 'mdx/types';
import { INSIGHT_CATEGORIES, type InsightCategoryId } from './insight-categories';
import { routing, type Locale } from '@/i18n/routing';

export { INSIGHT_CATEGORIES };
export type { InsightCategoryId };
export type InsightReference = { title: string; url: string };

export type LocalizedInsightContent = {
  title: string;
  description: string;
  contentPath: string;
  Content: MDXContent;
  tags: string[];
  references?: InsightReference[];
  linkedinDiscussionUrl?: string;
};

/** Language-independent article facts stay separate from each localized editorial version. */
export type InsightDefinition = {
  slug: string;
  category: InsightCategoryId;
  publicationDate: string;
  updatedDate?: string;
  draft: boolean;
  coverImage?: string;
  featured?: boolean;
  localized: Partial<Record<Locale, LocalizedInsightContent>>;
};

export type PublishedInsight = Omit<InsightDefinition, 'localized'> & LocalizedInsightContent & {
  locale: Locale;
  readingMinutes: number;
};

// Add only approved articles here. Each locale must have its own editorial copy and local MDX file.
// Untranslated versions are not published in that locale, and drafts remain excluded everywhere.
export const insightRegistry: InsightDefinition[] = [];

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

function isSafeHttpsUrl(value: string): boolean {
  try { return new URL(value).protocol === 'https:'; } catch { return false; }
}

function isLinkedInUrl(value: string): boolean {
  if (!isSafeHttpsUrl(value)) return false;
  const hostname = new URL(value).hostname;
  return hostname === 'linkedin.com' || hostname.endsWith('.linkedin.com');
}

function validateContent(slug: string, locale: Locale, content: LocalizedInsightContent): void {
  if (content.title.trim().length < 5) throw new Error(`Insight ${slug} (${locale}) needs a descriptive title.`);
  if (content.description.trim().length < 20) throw new Error(`Insight ${slug} (${locale}) needs a description of at least 20 characters.`);
  if (!Array.isArray(content.tags) || content.tags.some((tag) => !tag.trim())) throw new Error(`Insight ${slug} (${locale}) has invalid tags.`);
  if (content.linkedinDiscussionUrl && !isLinkedInUrl(content.linkedinDiscussionUrl)) throw new Error(`Insight ${slug} has an invalid LinkedIn discussion URL.`);
  if (content.references?.some((reference) => !reference.title.trim() || !isSafeHttpsUrl(reference.url))) throw new Error(`Insight ${slug} has an invalid reference.`);
  if (!content.contentPath.startsWith(`content/insights/${locale}/`) || !content.contentPath.endsWith('.mdx')) {
    throw new Error(`Insight ${slug} (${locale}) content must be a local MDX file under content/insights/${locale}/.`);
  }
  const root = resolve(process.cwd(), `content/insights/${locale}`);
  const filePath = resolve(process.cwd(), content.contentPath);
  if (!filePath.startsWith(`${root}/`)) throw new Error(`Insight ${slug} content path must remain inside content/insights/${locale}/.`);
  if (!existsSync(filePath)) throw new Error(`Insight ${slug} (${locale}) is missing its MDX file at ${content.contentPath}.`);
}

function validateArticle(article: InsightDefinition): void {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) throw new Error(`Invalid insight slug: ${article.slug}`);
  if (!INSIGHT_CATEGORIES.some((category) => category.id === article.category)) throw new Error(`Insight ${article.slug} has an unknown category.`);
  if (!isValidDate(article.publicationDate)) throw new Error(`Insight ${article.slug} needs a valid YYYY-MM-DD publication date.`);
  if (article.updatedDate && (!isValidDate(article.updatedDate) || article.updatedDate < article.publicationDate)) throw new Error(`Insight ${article.slug} has an invalid updated date.`);
  for (const locale of routing.locales) {
    const content = article.localized[locale];
    if (content) validateContent(article.slug, locale, content);
  }
  if (!article.draft && !routing.locales.some((locale) => article.localized[locale])) throw new Error(`Published insight ${article.slug} needs at least one localized version.`);
  if (article.coverImage && (!article.coverImage.startsWith('/images/') || article.coverImage.includes('..'))) throw new Error(`Insight ${article.slug} cover images must be stored under public/images.`);
}

function calculateReadingMinutes(contentPath: string): number {
  const source = readFileSync(resolve(process.cwd(), contentPath), 'utf8').replace(/^import\s.+$/gm, ' ').replace(/```[\s\S]*?```/g, ' ').replace(/<[^>]+>/g, ' ');
  const wordCount = source.match(/[\p{L}\p{N}’'-]+/gu)?.length ?? 0;
  return Math.max(1, Math.ceil(wordCount / 200));
}

export function getPublishedInsights(locale: Locale = routing.defaultLocale): PublishedInsight[] {
  const seen = new Set<string>();
  for (const article of insightRegistry) {
    validateArticle(article);
    if (seen.has(article.slug)) throw new Error(`Duplicate insight slug: ${article.slug}`);
    seen.add(article.slug);
  }
  return insightRegistry.filter((article) => !article.draft && article.localized[locale])
    .map((article) => ({ ...article, ...article.localized[locale]!, locale, readingMinutes: calculateReadingMinutes(article.localized[locale]!.contentPath) }))
    .sort((first, second) => second.publicationDate.localeCompare(first.publicationDate));
}

export function getAllPublishedInsights(): PublishedInsight[] {
  return routing.locales.flatMap((locale) => getPublishedInsights(locale));
}

export function findPublishedInsight(slug: string, locale: Locale = routing.defaultLocale): PublishedInsight | undefined {
  return getPublishedInsights(locale).find((article) => article.slug === slug);
}

export function getRelatedInsights(article: PublishedInsight, limit = 3): PublishedInsight[] {
  return getPublishedInsights(article.locale)
    .filter((candidate) => candidate.slug !== article.slug)
    .sort((first, second) => {
      const firstScore = Number(first.category === article.category) + first.tags.filter((tag) => article.tags.includes(tag)).length;
      const secondScore = Number(second.category === article.category) + second.tags.filter((tag) => article.tags.includes(tag)).length;
      return secondScore - firstScore || second.publicationDate.localeCompare(first.publicationDate);
    })
    .slice(0, limit);
}
