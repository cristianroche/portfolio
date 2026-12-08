import { ResumePage } from '@/components/pages/ResumePage';
import { absoluteUrl } from '@/data/site';
import { JsonLd, createBreadcrumbSchema } from '@/components/seo/JsonLd';
import { createRouteMetadata } from '@/data/metadata';

export const metadata = createRouteMetadata({ title: 'Resume', description: 'ATS-friendly professional resume for Cristian Roche, Engineering Leader, CTO, and Engineering Manager.', path: '/resume', imageAlt: 'Cristian Roche — Engineering Leader, CTO and Engineering Manager', openGraphType: 'profile' });

export default function Page() {
  const resumeUrl = absoluteUrl('/resume');
  const homeUrl = absoluteUrl('/');
  return <>{resumeUrl && <JsonLd value={{ '@context': 'https://schema.org', '@type': 'ProfilePage', name: 'Professional resume — Cristian Roche', url: resumeUrl }} />}{resumeUrl && homeUrl && <JsonLd value={createBreadcrumbSchema([{ name: 'Home', path: homeUrl }, { name: 'Resume', path: resumeUrl }])} />}<ResumePage /></>;
}
