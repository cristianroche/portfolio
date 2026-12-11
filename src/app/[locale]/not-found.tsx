import Link from '@/i18n/navigation';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('404');
  return { title: t('title'), robots: { index: false, follow: false } };
}

export default async function NotFound() {
  const t = await getTranslations('404');
  return (
    <section className="page-intro wrap" aria-labelledby="not-found-title">
      <span className="section-label">{t('label')}</span>
      <h1 id="not-found-title">{t('heading')}</h1>
      <div className="page-intro-copy">
        <p>{t('body')}</p>
        <p><Link href="/">{t('home')}</Link></p>
      </div>
    </section>
  );
}
