import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { JsonLd } from '@/components/seo/JsonLd';
import { absoluteUrl, publicCanonical, siteConfig } from '@/data/site';

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.name,
  jobTitle: siteConfig.title,
  url: publicCanonical('/'),
  image: absoluteUrl('/images/profile.png'),
  sameAs: [siteConfig.linkedin],
  email: siteConfig.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Mendoza', addressRegion: 'Mendoza', addressCountry: 'Argentina' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Tecnológica Nacional' },
  knowsAbout: siteConfig.expertise,
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: siteConfig.name,
  url: publicCanonical('/'),
  inLanguage: siteConfig.language,
  publisher: { '@type': 'Person', name: siteConfig.name, sameAs: [siteConfig.linkedin] },
};

const defaultSocialImage = absoluteUrl('/og');
const defaultSocialImages = defaultSocialImage
  ? [{ url: defaultSocialImage, alt: 'Cristian Roche — Engineering Leader, CTO and Engineering Manager' }]
  : undefined;

const interLatin = localFont({
  src: './fonts/inter/PortfolioText.woff2',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  adjustFontFallback: false,
  variable: '--font-inter-latin',
});

// Keep the full Inter face available for characters outside the preloaded subset.
const inter = localFont({
  src: './fonts/inter/InterVariable.woff2',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  preload: false,
  variable: '--font-inter',
});
const jakarta = localFont({
  src: './fonts/plus-jakarta-sans/PlusJakartaSans-latin.woff2',
  weight: '200 800',
  style: 'normal',
  display: 'swap',
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  metadataBase: siteConfig.url ? new URL(siteConfig.url) : undefined,
  title: { default: 'Cristian Roche — Engineering Leader, CTO & Engineering Manager', template: '%s | Cristian Roche' },
  description: 'Engineering leader and hands-on CTO with 16+ years of software development experience, specializing in engineering management, technology strategy, software architecture, and AI-augmented engineering. Based in Argentina, open to international opportunities.',
  alternates: { canonical: publicCanonical('/') },
  robots: siteConfig.noIndex ? { index: false, follow: false, noarchive: true } : { index: true, follow: true },
  openGraph: {
    type: 'website',
    title: 'Cristian Roche — Engineering Leader, CTO & Engineering Manager',
    description: 'Engineering leader and hands-on CTO with 16+ years of experience in people leadership, technology strategy, software architecture and AI-augmented engineering.',
    url: publicCanonical('/'),
    siteName: 'Cristian Roche',
    locale: 'en_US',
    images: defaultSocialImages,
  },
  twitter: { card: 'summary_large_image', title: 'Cristian Roche — Engineering Leader, CTO & Engineering Manager', description: 'Building teams. Driving technology. Delivering business value.', images: defaultSocialImages },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${interLatin.variable} ${inter.variable} ${jakarta.variable}`}>
      <body className="site-shell">
        <a className="skip-link" href="#main">Skip to content</a>
        <JsonLd value={personSchema} />
        <JsonLd value={websiteSchema} />
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
