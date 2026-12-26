import { pageMeta } from '@/lib/seo';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Animation, VFX and Filmmaking Courses in Pimpri Chinchwad',
    template: '%s | ZICA ZIMA PCMC',
  },
  description: 'Browse ZICA, ZIMA, modular, and B.Voc courses in animation, VFX, design, and filmmaking at ZICA ZIMA PCMC.',
  ...pageMeta('/courses/', 'Courses | ZICA ZIMA PCMC', 'Browse ZICA, ZIMA, modular, and B.Voc courses in animation, VFX, design, and filmmaking at ZICA ZIMA PCMC.'),
};

export default function CoursesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
