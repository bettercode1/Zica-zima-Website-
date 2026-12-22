'use client';

import type { ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { ThemeProvider } from '@/components/theme-provider';
import { MaterialSymbolsFont } from '@/components/ui/MaterialSymbolsFont';

const SmoothScroll = dynamic(() => import('@/components/ui/SmoothScroll'));
const OffersRoamingStrip = dynamic(
  () => import('@/components/portal/OffersRoamingStrip'),
  { ssr: false }
);
const ChatbotEnquiry = dynamic(
  () => import('@/components/portal/ChatbotEnquiry'),
  { ssr: false }
);

interface ClientShellProps {
  children: ReactNode;
}

export function ClientShell({ children }: ClientShellProps) {
  return (
    <>
      <MaterialSymbolsFont />
      <ThemeProvider>
        <OffersRoamingStrip />
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <ChatbotEnquiry />
      </ThemeProvider>
    </>
  );
}
