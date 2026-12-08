import { HomePage } from '@/components/home/HomePage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Cristian Roche — Engineering Leader, CTO & Engineering Manager' },
  description: 'Engineering leader and hands-on CTO with 16+ years of software development experience, specializing in engineering management, technology strategy, software architecture, and AI-augmented engineering. Based in Argentina, open to international opportunities.',
};

export default function Page() {
  return <HomePage />;
}
