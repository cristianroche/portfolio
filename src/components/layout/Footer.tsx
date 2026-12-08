import { ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/portfolio';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="site-footer wrap">
      <Link href="/" aria-label="CR. — Cristian Roche home" className="brand">CR<span>.</span></Link>
      <span>Mendoza, Argentina</span>
      <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
      <span>© {new Date().getFullYear()} Cristian Roche</span>
    </footer>
  );
}

