import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="page-intro wrap" aria-labelledby="not-found-title">
      <span className="section-label">PAGE NOT FOUND</span>
      <h1 id="not-found-title">This page isn’t available.</h1>
      <div className="page-intro-copy">
        <p>The page may have moved or the address may be incorrect.</p>
        <p><Link href="/">Return to the homepage</Link></p>
      </div>
    </section>
  );
}
