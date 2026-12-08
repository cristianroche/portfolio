import type { ReactNode } from 'react';
import { SectionLabel } from './SectionLabel';

export function PageIntro({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <section className="page-intro wrap"><SectionLabel>{label}</SectionLabel><h1>{title}</h1>{children && <div className="page-intro-copy">{children}</div>}</section>;
}
