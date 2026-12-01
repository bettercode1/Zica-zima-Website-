import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: 'About ZICA ZIMA PCMC, a premier animation, VFX, and film making institute in Pimpri Chinchwad.',
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
