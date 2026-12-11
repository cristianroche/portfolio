import { HomePage } from '@/components/home/HomePage';
import { getTranslations } from 'next-intl/server';
import { createRouteMetadata } from '@/data/metadata';

export async function generateMetadata() {
  const t = await getTranslations('Metadata');
  return createRouteMetadata({ title: t('title'), description: t('description'), path: '/', imageAlt: t('socialImageAlt') });
}

export default function Page() {
  return <HomePage />;
}
