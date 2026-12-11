'use client';

import Link from '@/i18n/navigation';
import { usePathname } from '@/i18n/navigation';

import { navigationLinkState, type NavigationLinks } from './navigation';
import { useTranslations } from 'next-intl';

export function DesktopNavigation({ links }: { links: NavigationLinks }) {
  const pathname = usePathname();
  const t = useTranslations('Navigation');

  return (
    <nav className="desktop-nav" aria-label={t('main')}>
      {links.map(([label, href]) => (
        <Link href={href} key={href} {...navigationLinkState(pathname, href)}>{label}</Link>
      ))}
    </nav>
  );
}
