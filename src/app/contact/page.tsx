import { ContactPage } from '@/components/pages/ContactPage';
import { absoluteUrl } from '@/data/site';
import { JsonLd, createBreadcrumbSchema } from '@/components/seo/JsonLd';
import { profile } from '@/data/portfolio';
import { createRouteMetadata } from '@/data/metadata';

export const metadata = createRouteMetadata({ title: 'Contact', description: 'Contact Cristian Roche about full-time engineering leadership, technology strategy, and software development opportunities.', path: '/contact', imageAlt: 'Cristian Roche — Engineering Leader, CTO and Engineering Manager' });

export default function Page() {
  const contactUrl = absoluteUrl('/contact');
  const homeUrl = absoluteUrl('/');
  return <>{contactUrl && <JsonLd value={{ '@context': 'https://schema.org', '@type': 'ContactPage', name: `Contact ${profile.name}`, url: contactUrl, mainEntity: { '@type': 'Person', name: profile.name, email: profile.email, sameAs: [profile.linkedin] } }} />}{contactUrl && homeUrl && <JsonLd value={createBreadcrumbSchema([{ name: 'Home', path: homeUrl }, { name: 'Contact', path: contactUrl }])} />}<ContactPage /></>;
}
