import { WorkPage } from '@/components/pages/WorkPage';
import { JsonLd, createBreadcrumbSchema } from '@/components/seo/JsonLd';
import { absoluteUrl } from '@/data/site';
import { createRouteMetadata } from '@/data/metadata';

export const metadata = createRouteMetadata({ title: 'Selected Work', description: 'Selected case studies in engineering leadership, platform modernization, and zero-to-one product development.', path: '/work', imageAlt: 'Cristian Roche — selected engineering leadership case studies' });

export default function Page() {
  const homeUrl = absoluteUrl('/');
  const workUrl = absoluteUrl('/work');
  return <>{homeUrl && workUrl && <JsonLd value={createBreadcrumbSchema([{ name: 'Home', path: homeUrl }, { name: 'Selected Work', path: workUrl }])} />}<WorkPage /></>;
}
