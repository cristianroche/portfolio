'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { navigationLinkState, type NavigationLinks } from './navigation';

export function DesktopNavigation({ links }: { links: NavigationLinks }) {
  const pathname = usePathname();

  return (
    <nav className="desktop-nav" aria-label="Main navigation">
      {links.map(([label, href]) => (
        <Link href={href} key={href} {...navigationLinkState(pathname, href)}>{label}</Link>
      ))}
    </nav>
  );
}
