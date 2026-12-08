import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { MobileMenu } from './MobileMenu';
import { DesktopNavigation } from './DesktopNavigation';

const links = [
  ['About', '/about'],
  ['Work', '/work'],
  ['Resume', '/resume'],
  ['Insights', '/insights'],
  ['Contact', '/contact'],
] as const;

export function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="CR. — Cristian Roche home">CR<span>.</span></Link>
        <DesktopNavigation links={links} />
        <Link className="header-contact" href="/contact">Let’s talk <ArrowUpRight size={15} /></Link>
        <MobileMenu links={links} />
      </div>
    </header>
  );
}
