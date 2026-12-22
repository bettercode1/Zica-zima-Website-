'use client';

import type { ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { ThemeProvider } from '@/components/theme-provider';
import OffersRoamingStrip from '@/components/portal/OffersRoamingStrip';

const SmoothScroll = dynamic(() => import('@/components/ui/SmoothScroll'));
const DeferredChatbot = dynamic(
  () => import('@/components/portal/DeferredHomeSections').then((mod) => mod.DeferredChatbot),
  { ssr: false }
);

interface ClientShellProps {
  children: ReactNode;
}

export function ClientShell({ children }: ClientShellProps) {
  return (
    <ThemeProvider>
      <OffersRoamingStrip />
      <SmoothScroll>
        {children}
      </SmoothScroll>
      <DeferredChatbot />
    </ThemeProvider>
  );
}
