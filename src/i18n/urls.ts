import { getLocale } from 'next-intl/server';
import { getPathname } from '@/i18n/navigation';
import { absoluteUrl, publicCanonical } from '@/data/site';
import type { Locale } from './routing';

export async function getLocalizedPath(path: string, locale?: Locale): Promise<string> {
  const activeLocale = locale ?? await getLocale() as Locale;
  return getPathname({ locale: activeLocale, href: path as never });
}

export async function getLocalizedUrl(path: string, locale?: Locale): Promise<string | undefined> {
  return absoluteUrl(await getLocalizedPath(path, locale));
}

export async function getLocalizedCanonical(path: string, locale?: Locale): Promise<string | undefined> {
  return publicCanonical(await getLocalizedPath(path, locale));
}
