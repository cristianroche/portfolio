import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { MDXContent } from 'mdx/types';
import { INSIGHT_CATEGORIES, type InsightCategoryId } from './insight-categories';

export { INSIGHT_CATEGORIES };
export type { InsightCategoryId };
export type InsightReference = { title: string; url: string };
export type InsightMetadata = {
  title: string;
  slug: string;
  description: string;
  category: InsightCategoryId;
  tags: string[];
  publicationDate: string;
  updatedDate?: string;
  draft: boolean;
  linkedinDiscussionUrl?: string;
  references?: InsightReference[];
  coverImage?: string;
  featured?: boolean;
};

export type InsightDefinition = InsightMetadata & {
  contentPath: string;
  Content: MDXContent;
};

export type PublishedInsight = InsightMetadata & {
  readingMinutes: number;
  Content: MDXContent;
};

// Add only approved articles here. Imports make the content a local, statically compiled MDX module.
// Draft entries are validated but filtered from every public surface below.
export const insightRegistry: InsightDefinition[] = [];

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

function isSafeHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

function isLinkedInUrl(value: string): boolean {
  if (!isSafeHttpsUrl(value)) return false;
  const hostname = new URL(value).hostname;
  return hostname === 'linkedin.com' || hostname.endsWith('.linkedin.com');
}

function validateMetadata(article: InsightDefinition): void {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) throw new Error(`Invalid insight slug: ${article.slug}`);
  if (article.title.trim().length < 5) throw new Error(`Insight ${article.slug} needs a descriptive title.`);
  if (article.description.trim().length < 20) throw new Error(`Insight ${article.slug} needs a description of at least 20 characters.`);
  if (!INSIGHT_CATEGORIES.some((category) => category.id === article.category)) throw new Error(`Insight ${article.slug} has an unknown category.`);
  if (!Array.isArray(article.tags) || article.tags.some((tag) => !tag.trim())) throw new Error(`Insight ${article.slug} has invalid tags.`);
  if (!isValidDate(article.publicationDate)) throw new Error(`Insight ${article.slug} needs a valid YYYY-MM-DD publication date.`);
  if (article.updatedDate && (!isValidDate(article.updatedDate) || article.updatedDate < article.publicationDate)) {
    throw new Error(`Insight ${article.slug} has an invalid updated date.`);
  }
  if (article.linkedinDiscussionUrl && !isLinkedInUrl(article.linkedinDiscussionUrl)) {
    throw new Error(`Insight ${article.slug} has an invalid LinkedIn discussion URL.`);
  }
  if (article.references?.some((reference) => !reference.title.trim() || !isSafeHttpsUrl(reference.url))) {
    throw new Error(`Insight ${article.slug} has an invalid reference.`);
  }
  if (article.coverImage && (!article.coverImage.startsWith('/images/') || article.coverImage.includes('..'))) throw new Error(`Insight ${article.slug} cover images must be stored under public/images.`);
  if (!article.contentPath.startsWith('content/insights/') || !article.contentPath.endsWith('.mdx')) {
    throw new Error(`Insight ${article.slug} content must be a local MDX file under content/insights/.`);
  }
  const filePath = resolve(process.cwd(), article.contentPath);
  if (!filePath.startsWith(resolve(process.cwd(), 'content/insights') + '/')) throw new Error(`Insight ${article.slug} content path must remain inside content/insights/.`);
  if (!existsSync(filePath)) throw new Error(`Insight ${article.slug} is missing its MDX file at ${article.contentPath}.`);
}

function calculateReadingMinutes(contentPath: string): number {
  const source = readFileSync(resolve(process.cwd(), contentPath), 'utf8')
    .replace(/^import\s.+$/gm, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ');
  const wordCount = source.match(/[\p{L}\p{N}’'-]+/gu)?.length ?? 0;
  return Math.max(1, Math.ceil(wordCount / 200));
}

export function getPublishedInsights(): PublishedInsight[] {
  const seen = new Set<string>();
  for (const article of insightRegistry) {
    validateMetadata(article);
    if (seen.has(article.slug)) throw new Error(`Duplicate insight slug: ${article.slug}`);
    seen.add(article.slug);
  }

  return insightRegistry
    .filter((article) => !article.draft)
    .map((article) => ({ ...article, readingMinutes: calculateReadingMinutes(article.contentPath) }))
    .sort((first, second) => second.publicationDate.localeCompare(first.publicationDate));
}

export function findPublishedInsight(slug: string): PublishedInsight | undefined {
  return getPublishedInsights().find((article) => article.slug === slug);
}

export function getRelatedInsights(article: PublishedInsight, limit = 3): PublishedInsight[] {
  return getPublishedInsights()
    .filter((candidate) => candidate.slug !== article.slug)
    .sort((first, second) => {
      const firstScore = Number(first.category === article.category) + first.tags.filter((tag) => article.tags.includes(tag)).length;
      const secondScore = Number(second.category === article.category) + second.tags.filter((tag) => article.tags.includes(tag)).length;
      return secondScore - firstScore || second.publicationDate.localeCompare(first.publicationDate);
    })
    .slice(0, limit);
}
