import type { Metadata } from 'next';
import { absoluteUrl, publicCanonical, siteConfig } from '@/data/site';
import { getLocale } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

type RouteMetadataInput = {
  title: string;
  description: string;
  path: string;
  imageAlt: string;
  imagePath?: string;
  openGraphType?: 'website' | 'profile' | 'article';
  rss?: { url: string; title: string };
};

export async function createRouteMetadata({
  title,
  description,
  path,
  imageAlt,
  imagePath = '/og',
  openGraphType = 'website',
  rss,
}: RouteMetadataInput): Promise<Metadata> {
  const locale = await getLocale();
  const localizedPath = getPathname({ locale: locale as 'en' | 'es', href: path as never });
  const canonical = publicCanonical(localizedPath);
  const languages = Object.fromEntries(routing.locales.map(item => [item, publicCanonical(getPathname({ locale: item, href: path as never }))]));
  const image = absoluteUrl(imagePath);
  const imageMetadata = image ? [{ url: image, alt: imageAlt }] : undefined;
  const sharingTitle = `${title} | ${siteConfig.name}`;
  const rssPath = rss ? getPathname({ locale: locale as 'en' | 'es', href: rss.url as never }) : undefined;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: { ...languages, 'x-default': publicCanonical(getPathname({ locale: routing.defaultLocale, href: path as never })) },
      ...(rssPath ? { types: { 'application/rss+xml': rssPath } } : {}),
    },
    robots: siteConfig.noIndex ? { index: false, follow: false, noarchive: true } : undefined,
    openGraph: {
      type: openGraphType,
      title: sharingTitle,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: locale === 'es' ? 'es_AR' : 'en_US',
      images: imageMetadata,
    },
    twitter: { card: 'summary_large_image', title: sharingTitle, description, images: imageMetadata },
  };
}
