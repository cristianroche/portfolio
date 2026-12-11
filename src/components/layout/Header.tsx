import Link from '@/i18n/navigation';
import { ArrowUpRight } from 'lucide-react';
import { MobileMenu } from './MobileMenu';
import { DesktopNavigation } from './DesktopNavigation';
import { LanguageSwitcher } from './LanguageSwitcher';
import { getTranslations } from 'next-intl/server';

export async function Header() {
  const t = await getTranslations('Common');
  const nav = await getTranslations('Navigation');
  const links = [
    [t('about'), '/about'], [t('work'), '/work'], [t('resume'), '/resume'], [t('insights'), '/insights'], [t('contact'), '/contact'],
  ] as const;
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label={t('brandHome')}>CR<span>.</span></Link>
        <DesktopNavigation links={links} />
        <div className="desktop-language-switcher"><LanguageSwitcher /></div>
        <Link className="header-contact" href="/contact">{t('talk')} <ArrowUpRight size={15} /></Link>
        <MobileMenu links={links} label={nav('mobile')} />
      </div>
    </header>
  );
}
