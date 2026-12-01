import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Student work, campus, and events at ZICA ZIMA PCMC.',
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
