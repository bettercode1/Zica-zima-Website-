import { pageMeta } from '@/lib/seo';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Director of ZICA ZIMA PCMC',
  description: 'Meet the centre director of ZICA ZIMA PCMC in Pimpri Chinchwad.',
  ...pageMeta('/director/', 'Director | ZICA ZIMA PCMC', 'Meet the centre director of ZICA ZIMA PCMC in Pimpri Chinchwad.'),
};

export default function DirectorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
