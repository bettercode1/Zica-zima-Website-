import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Courses',
    template: '%s | Courses | ZICA ZIMA PCMC',
  },
  description: 'Animation, VFX, game art, design, and filmmaking programmes at ZICA ZIMA PCMC.',
};

export default function CoursesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
