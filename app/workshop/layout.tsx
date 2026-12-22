import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Saturday Workshops',
  description:
    'Register for free 2-hour workshops in Animation, Digital Marketing, VFX, Filmmaking, and Acting at ZICA & ZIMA PCMC. Every Saturday from 2 January 2027.',
};

export default function WorkshopLayout({ children }: { children: React.ReactNode }) {
  return children;
}
