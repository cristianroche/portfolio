'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import Link from '@/i18n/navigation';
import { Menu, X } from 'lucide-react';
import { usePathname } from '@/i18n/navigation';

import { navigationLinkState, type NavigationLinks } from './navigation';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useTranslations } from 'next-intl';

export function MobileMenu({ links, label }: { links: NavigationLinks; label: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const t = useTranslations('Navigation');

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!open || event.key !== 'Escape') return;
    event.preventDefault();
    setOpen(false);
    toggle.current?.focus();
  }

  return (
    <div className="mobile-menu" onKeyDown={handleKeyDown}>
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? t('close') : t('open')}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
      <nav id="mobile-navigation" aria-label={label} hidden={!open}>
        {links.map(([label, href]) => (
          <Link
            href={href}
            key={href}
            {...navigationLinkState(pathname, href)}
            onClick={() => {
              setOpen(false);
              if (pathname === href) toggle.current?.focus();
            }}
          >
            {label}
          </Link>
        ))}
        <LanguageSwitcher onLocaleChange={() => {
          setOpen(false);
          toggle.current?.focus();
        }} />
      </nav>
    </div>
  );
}
