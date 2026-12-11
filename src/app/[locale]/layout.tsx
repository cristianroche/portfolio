import type { Metadata } from 'next';
import localFont from 'next/font/local';
import '../globals.css';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { JsonLd } from '@/components/seo/JsonLd';
import { absoluteUrl, publicCanonical, siteConfig } from '@/data/site';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { getPathname } from '@/i18n/navigation';

const interLatin = localFont({
  src: '../fonts/inter/PortfolioText.woff2',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  adjustFontFallback: false,
  variable: '--font-inter-latin',
});

// Keep the full Inter face available for characters outside the preloaded subset.
const inter = localFont({
  src: '../fonts/inter/InterVariable.woff2',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  preload: false,
  variable: '--font-inter',
});
const jakarta = localFont({
  src: '../fonts/plus-jakarta-sans/PlusJakartaSans-latin.woff2',
  weight: '200 800',
  style: 'normal',
  display: 'swap',
  variable: '--font-jakarta',
});

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  const socialAlt = t('socialImageAlt');
  const socialImage = absoluteUrl(`/og?locale=${locale}`);
  const canonical = publicCanonical(getPathname({ locale: locale as 'en' | 'es', href: '/' }));
  const languageAlternates = Object.fromEntries(routing.locales.map((item) => [item, absoluteUrl(getPathname({ locale: item, href: '/' }))]));
  return {
    metadataBase: siteConfig.url ? new URL(siteConfig.url) : undefined,
    title: { default: t('title'), template: '%s | Cristian Roche' },
    description: t('description'),
    alternates: { canonical, languages: { ...languageAlternates, 'x-default': absoluteUrl('/') } },
    robots: siteConfig.noIndex ? { index: false, follow: false, noarchive: true } : { index: true, follow: true },
    openGraph: { type: 'website', title: t('title'), description: t('description'), url: canonical, siteName: 'Cristian Roche', locale: locale === 'es' ? 'es_AR' : 'en_US', images: socialImage ? [{ url: socialImage, alt: socialAlt }] : undefined },
    twitter: { card: 'summary_large_image', title: t('title'), description: t('description'), images: socialImage ? [{ url: socialImage, alt: socialAlt }] : undefined },
  };
}

export function generateStaticParams() { return routing.locales.map((locale) => ({ locale })); }

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  const [common, home, resume] = await Promise.all([getTranslations({ locale, namespace: 'Common' }), getTranslations({ locale, namespace: 'Home' }), getTranslations({ locale, namespace: 'Resume' })]);
  const homeUrl = publicCanonical(getPathname({ locale, href: '/' }));
  const personSchema = {
    '@context': 'https://schema.org', '@type': 'Person', name: siteConfig.name,
    jobTitle: resume('title'), url: homeUrl, image: absoluteUrl('/images/profile.png'),
    sameAs: [siteConfig.linkedin], email: siteConfig.email,
    address: { '@type': 'PostalAddress', addressLocality: 'Mendoza', addressRegion: 'Mendoza', addressCountry: 'Argentina' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Tecnológica Nacional' },
    knowsAbout: (home.raw('expertise') as {title:string}[]).map(({ title }) => title),
  };
  const websiteSchema = { '@context': 'https://schema.org', '@type': 'WebSite', name: siteConfig.name, url: homeUrl, inLanguage: locale, publisher: { '@type': 'Person', name: siteConfig.name, sameAs: [siteConfig.linkedin] } };
  const clientMessages = { Common: messages.Common, Navigation: messages.Navigation, Insights: messages.Insights };
  return (
    <html lang={locale} data-scroll-behavior="smooth" className={`${interLatin.variable} ${inter.variable} ${jakarta.variable}`}>
      <body className="site-shell"><NextIntlClientProvider locale={locale} messages={clientMessages}>
        <a className="skip-link" href="#main">{common('skip')}</a>
        <JsonLd value={personSchema} />
        <JsonLd value={websiteSchema} />
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </NextIntlClientProvider></body>
    </html>
  );
}
