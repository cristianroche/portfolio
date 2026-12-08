import type { MetadataRoute } from 'next';
import { absoluteUrl, siteConfig } from '@/data/site';

export default function robots(): MetadataRoute.Robots {
  if (siteConfig.isPreview) return { rules: { userAgent: '*', allow: '/' } };
  if (siteConfig.noIndex || process.env.NODE_ENV !== 'production') return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/' }, sitemap: absoluteUrl('/sitemap.xml') };
}
