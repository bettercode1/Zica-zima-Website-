import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Director',
  description: 'Meet the director of ZICA ZIMA PCMC.',
};

export default function DirectorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
