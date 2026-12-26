import { pageMeta } from '@/lib/seo';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About ZICA ZIMA PCMC in Pimpri Chinchwad',
  description: 'Learn about ZICA ZIMA PCMC, an animation, VFX, design, and filmmaking institute in Pimpri Chinchwad, Pune.',
  ...pageMeta('/about/', 'About ZICA ZIMA PCMC', 'Learn about ZICA ZIMA PCMC, an animation, VFX, design, and filmmaking institute in Pimpri Chinchwad, Pune.'),
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
