import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Blogs',
    template: '%s | Blogs | ZICA ZIMA PCMC',
  },
  description: 'Stories and insights from ZICA ZIMA PCMC.',
};

export default function BlogsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
