import { AboutPage } from '@/components/pages/AboutPage';
import { JsonLd, createBreadcrumbSchema } from '@/components/seo/JsonLd';
import { profile } from '@/data/portfolio';
import { absoluteUrl } from '@/data/site';
import { createRouteMetadata } from '@/data/metadata';

export const metadata = createRouteMetadata({ title: 'About', description: 'The career, leadership philosophy, and hands-on engineering approach of Cristian Roche.', path: '/about', imageAlt: `${profile.name}, engineering leader`, openGraphType: 'profile' });

export default function Page() {
  const aboutUrl = absoluteUrl('/about');
  const homeUrl = absoluteUrl('/');
  return <>{aboutUrl && <JsonLd value={{ '@context': 'https://schema.org', '@type': 'ProfilePage', name: `About ${profile.name}`, url: aboutUrl, mainEntity: { '@type': 'Person', name: profile.name, jobTitle: profile.title } }} />}{aboutUrl && homeUrl && <JsonLd value={createBreadcrumbSchema([{ name: 'Home', path: homeUrl }, { name: 'About', path: aboutUrl }])} />}<AboutPage /></>;
}
