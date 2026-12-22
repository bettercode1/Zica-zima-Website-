import type { Metadata } from 'next';

const workshopUrl = 'https://www.zicazimapcmc.com/workshop/';
const workshopTitle = 'Saturday Demo Lectures';
const workshopDescription =
  'Register for a complimentary course demo lecture every Saturday at ZICA & ZIMA PCMC. Sessions run from 11:00 AM to 1:00 PM and 3:00 PM to 5:00 PM.';

export const metadata: Metadata = {
  title: workshopTitle,
  description: workshopDescription,
  alternates: {
    canonical: workshopUrl,
  },
  openGraph: {
    title: `${workshopTitle} | ZICA ZIMA PCMC`,
    description: workshopDescription,
    url: workshopUrl,
    siteName: 'ZICA ZIMA PCMC',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${workshopTitle} | ZICA ZIMA PCMC`,
    description: workshopDescription,
  },
};

export default function WorkshopLayout({ children }: { children: React.ReactNode }) {
  return children;
}
