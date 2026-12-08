'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';

import { navigationLinkState, type NavigationLinks } from './navigation';

export function MobileMenu({ links }: { links: NavigationLinks }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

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
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!open}>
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
      </nav>
    </div>
  );
}
