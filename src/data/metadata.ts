import type { Metadata } from 'next';
import { absoluteUrl, publicCanonical, siteConfig } from '@/data/site';

type RouteMetadataInput = {
  title: string;
  description: string;
  path: string;
  imageAlt: string;
  imagePath?: string;
  openGraphType?: 'website' | 'profile' | 'article';
  rss?: { url: string; title: string };
};

export function createRouteMetadata({
  title,
  description,
  path,
  imageAlt,
  imagePath = '/og',
  openGraphType = 'website',
  rss,
}: RouteMetadataInput): Metadata {
  const canonical = publicCanonical(path);
  const image = absoluteUrl(imagePath);
  const imageMetadata = image ? [{ url: image, alt: imageAlt }] : undefined;
  const sharingTitle = `${title} | ${siteConfig.name}`;

  return {
    title,
    description,
    alternates: {
      canonical,
      ...(rss ? { types: { 'application/rss+xml': [rss] } } : {}),
    },
    robots: siteConfig.noIndex ? { index: false, follow: false, noarchive: true } : undefined,
    openGraph: {
      type: openGraphType,
      title: sharingTitle,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: 'en_US',
      images: imageMetadata,
    },
    twitter: { card: 'summary_large_image', title: sharingTitle, description, images: imageMetadata },
  };
}
