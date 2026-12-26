import { pageMeta } from '@/lib/seo';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gallery of Student Work and Campus',
  description: 'Student work, campus life, and events at ZICA ZIMA PCMC in Pimpri Chinchwad.',
  ...pageMeta('/gallery/', 'Gallery | ZICA ZIMA PCMC', 'Student work, campus life, and events at ZICA ZIMA PCMC in Pimpri Chinchwad.'),
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
