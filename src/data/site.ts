import { expertiseAreas, profile } from '@/data/portfolio';

function isLocalHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  return host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') || host.startsWith('127.') || host === '::1' || host === '0.0.0.0';
}

function getConfiguredSiteUrl(): string | undefined {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const isPreview = process.env.VERCEL_ENV === 'preview';
  const vercelHost = isPreview
    ? process.env.VERCEL_URL
    : process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  const candidate = isPreview && vercelHost ? `https://${vercelHost}` : explicit || (vercelHost ? `https://${vercelHost}` : undefined);

  if (!candidate) return process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : undefined;

  const parsed = new URL(candidate.includes('://') ? candidate : `https://${candidate}`);
  const localHost = isLocalHost(parsed.hostname);

  if (parsed.protocol !== 'https:' && !(process.env.NODE_ENV !== 'production' && localHost && parsed.protocol === 'http:')) {
    throw new Error('NEXT_PUBLIC_SITE_URL must use HTTPS outside local development.');
  }
  if (parsed.username || parsed.password || parsed.search || parsed.hash || parsed.pathname !== '/') {
    throw new Error('NEXT_PUBLIC_SITE_URL must contain only the canonical site origin.');
  }
  if (process.env.NODE_ENV === 'production' && localHost) {
    throw new Error('A localhost URL cannot be used for public production metadata. Set NEXT_PUBLIC_SITE_URL.');
  }

  return parsed.origin;
}

const resolvedSiteUrl = getConfiguredSiteUrl();
const previewDeployment = process.env.VERCEL_ENV === 'preview';
const noIndexDeployment = previewDeployment || (process.env.NODE_ENV === 'production' && !resolvedSiteUrl);

export const siteConfig = {
  name: profile.name,
  title: profile.title,
  location: profile.location,
  experience: '16+ years',
  language: 'en',
  linkedin: profile.linkedin,
  email: profile.email,
  url: resolvedSiteUrl,
  isPreview: previewDeployment,
  noIndex: noIndexDeployment,
  expertise: expertiseAreas.map(({ title }) => title),
} as const;

export function absoluteUrl(path: string): string | undefined {
  return siteConfig.url ? new URL(path, siteConfig.url).toString() : undefined;
}

export function publicCanonical(path: string): string | undefined {
  if (!siteConfig.url || isLocalHost(new URL(siteConfig.url).hostname)) {
    return undefined;
  }
  return absoluteUrl(path);
}
