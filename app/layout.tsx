import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils";
import { DeferredAnalytics } from "@/components/analytics/DeferredAnalytics"
import { GoogleTagManagerBody } from "@/components/analytics/GoogleTagManager"
import { ClientShell } from "@/components/layout/ClientShell"
import { MaterialSymbolsFont } from "@/components/ui/MaterialSymbolsFont"

const inter = Inter({subsets:['latin'],variable:'--font-sans', display: 'swap', adjustFontFallback: true})
const plusJakarta = Plus_Jakarta_Sans({subsets:['latin'],variable:'--font-headline', display: 'swap', adjustFontFallback: true})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.zicazimapcmc.com'),
  title: {
    default: 'ZICA ZIMA PCMC | Animation, VFX & Filmmaking Institute',
    template: '%s | ZICA ZIMA PCMC',
  },
  description:
    'ZICA ZIMA PCMC is an animation, VFX, design, and filmmaking institute in Pimpri Chinchwad, Pune. Explore courses, Saturday demo lectures, and admissions.',
  keywords: [
    'ZICA ZIMA PCMC',
    'Animation Institute in Pimpri Chinchwad',
    'VFX Course in Pune',
    'Video Editing Course PCMC',
    'Graphic Design Course Pimpri Chinchwad',
    'Digital Marketing Course Pune',
    'Acting and Scripting Institute Pune',
    'Filmmaking Course PCMC',
    'Game Design Course Pune',
    'Photography Course Pimpri Chinchwad',
    'B.Voc Animation Degree Pune',
  ],
  authors: [{ name: 'ZICA ZIMA PCMC', url: 'https://www.zicazimapcmc.com' }],
  creator: 'ZICA ZIMA PCMC',
  publisher: 'ZICA ZIMA PCMC',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.zicazimapcmc.com/',
    siteName: 'ZICA ZIMA PCMC',
    title: 'ZICA ZIMA PCMC | Animation, VFX & Filmmaking Institute',
    description:
      'ZICA ZIMA PCMC is an animation, VFX, design, and filmmaking institute in Pimpri Chinchwad, Pune. Explore courses, Saturday demo lectures, and admissions.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ZICA ZIMA PCMC | Animation, VFX & Filmmaking Institute',
    description:
      'ZICA ZIMA PCMC is an animation, VFX, design, and filmmaking institute in Pimpri Chinchwad, Pune. Explore courses, Saturday demo lectures, and admissions.',
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      'CnZ7sBHio1f9I0-0MVEVsRoTJLg5a8j8fcLORPJho3g',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased scroll-smooth", inter.variable, plusJakarta.variable)}
    >
      <head>
        <MaterialSymbolsFont />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'EducationalOrganization',
              name: 'ZICA ZIMA PCMC',
              alternateName: 'Zee Institute of Creative Art & Zee Institute of Media Arts PCMC',
              url: 'https://www.zicazimapcmc.com',
              email: 'admissions@zicazimapcmc.com',
              telephone: ['+91-9028757041', '+91-9028757042'],
              address: {
                '@type': 'PostalAddress',
                streetAddress: "C701-C706, Gera's Imperium Gateway, Nashik Phata Metro Station, Pimpri",
                addressLocality: 'Pune',
                addressRegion: 'MH',
                addressCountry: 'IN',
              },
            }),
          }}
        />
        <DeferredAnalytics />
      </head>
      <body suppressHydrationWarning>
        <GoogleTagManagerBody />
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  )
}

