import type { Metadata } from 'next';

const enquiryUrl = 'https://www.zicazimapcmc.com/enquiry/';
const enquiryTitle = 'Course Enquiry';
const enquiryDescription =
  'Send a course enquiry to ZICA ZIMA PCMC. Tell us what you want to learn and your area, and the admissions team will contact you.';

export const metadata: Metadata = {
  title: enquiryTitle,
  description: enquiryDescription,
  alternates: {
    canonical: enquiryUrl,
  },
  openGraph: {
    title: `${enquiryTitle} | ZICA ZIMA PCMC`,
    description: enquiryDescription,
    url: enquiryUrl,
    siteName: 'ZICA ZIMA PCMC',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${enquiryTitle} | ZICA ZIMA PCMC`,
    description: enquiryDescription,
  },
};

export default function EnquiryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
