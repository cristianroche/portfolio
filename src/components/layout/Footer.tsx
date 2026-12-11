import { ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/portfolio';
import Link from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';

export async function Footer() {
  const t = await getTranslations('Footer');
  const common = await getTranslations('Common');
  return (
    <footer className="site-footer wrap">
      <Link href="/" aria-label={common('brandHome')} className="brand">CR<span>.</span></Link>
      <span>{common('location')}</span>
      <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
      <span>© {new Date().getFullYear()} Cristian Roche. {t('rights')}</span>
    </footer>
  );
}

