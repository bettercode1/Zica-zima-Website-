import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics"
import { GoogleTagManagerBody, GoogleTagManagerHead } from "@/components/analytics/GoogleTagManager"
import { ClientShell } from "@/components/layout/ClientShell"

const inter = Inter({subsets:['latin'],variable:'--font-sans', display: 'swap'})
const plusJakarta = Plus_Jakarta_Sans({subsets:['latin'],variable:'--font-headline', display: 'swap'})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.zicazimapcmc.com'),
  title: {
    default: 'ZICA ZIMA PCMC | Animation, VFX and Filmmaking Institute in Pimpri Chinchwad',
    template: '%s | ZICA ZIMA PCMC',
  },
  description:
    'ZICA ZIMA PCMC is an animation, VFX, design, and filmmaking institute in Pimpri Chinchwad, Pune. Explore courses, Saturday demo workshops, and admissions.',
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
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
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
        <GoogleAnalytics />
        <GoogleTagManagerHead />
      </head>
      <body suppressHydrationWarning>
        <GoogleTagManagerBody />
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  )
}

