import { pageMeta } from '@/lib/seo';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Blog',
    template: '%s | ZICA ZIMA PCMC',
  },
  description: 'Articles on animation, VFX, design, and filmmaking from ZICA ZIMA PCMC.',
  ...pageMeta('/blogs/', 'Blogs | ZICA ZIMA PCMC', 'Articles on animation, VFX, design, and filmmaking from ZICA ZIMA PCMC.'),
};

export default function BlogsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
