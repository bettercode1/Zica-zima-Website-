import dynamic from 'next/dynamic';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

import Navbar from '@/components/portal/Navbar';
import { Breadcrumb } from '@/components/portal/Breadcrumb';
import BlogLeadSection from '@/components/portal/BlogLeadSection';
import QuickEnquiryForm from '@/components/portal/QuickEnquiryForm';
import { AREAS, getArea } from '@/lib/areas';
import { courseHrefById } from '@/lib/courses';
import { CAMPUS_ADDRESS_FULL, CAMPUS_MAPS_URL } from '@/lib/campus';
import { pageMeta } from '@/lib/seo';

const Footer = dynamic(() => import('@/components/portal/Footer'));

const SITE_URL = 'https://www.zicazimapcmc.com';

export const dynamicParams = false;

export function generateStaticParams() {
  return AREAS.map((area) => ({ area: area.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ area: string }> }): Promise<Metadata> {
  const { area: slug } = await params;
  const area = getArea(slug);
  if (!area) return { title: 'Courses near you' };
  return {
    title: area.metaTitle,
    description: area.metaDescription,
    keywords: [
      `animation course near ${area.name}`,
      `graphic design course ${area.name}`,
      `VFX course near ${area.name}`,
      `video editing classes ${area.name}`,
      `${area.name} Pune`,
      'Pimpri Chinchwad',
      'PCMC',
    ],
    ...pageMeta(`/courses-near/${area.slug}/`, `${area.metaTitle} | ZICA ZIMA PCMC`, area.metaDescription),
  };
}

export default async function AreaPage({ params }: { params: Promise<{ area: string }> }) {
  const { area: slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const pageUrl = `${SITE_URL}/courses-near/${area.slug}/`;
  const nearby = area.nearby.map((s) => getArea(s)).filter((a): a is NonNullable<typeof a> => Boolean(a));

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'EducationalOrganization',
      name: 'ZICA ZIMA PCMC',
      url: SITE_URL,
      telephone: '+91-9028757041',
      email: 'admissions@zicazimapcmc.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: "C701 - C706, Gera's Imperium Gateway, next to Nashik Phata Metro Station",
        addressLocality: 'Pimpri Chinchwad',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN',
      },
      areaServed: [area.name, 'Pimpri Chinchwad', 'Pune'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `Courses for students from ${area.name}`,
        itemListElement: area.courses.map((c) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Course', name: c.label, url: `${SITE_URL}${courseHrefById(c.id)}` },
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      url: pageUrl,
      mainEntity: area.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  return (
    <main className="min-h-screen bg-surface-bright selection:bg-primary/20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      <section className="px-4 pb-10 pt-28 sm:px-8 md:pt-36 lg:px-24">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[minmax(0,1fr)_340px] md:gap-x-10">
          <div className="md:col-start-1 md:row-start-1">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Courses', href: '/courses' },
              { label: `Near ${area.name}`, href: `/courses-near/${area.slug}` },
            ]}
          />
          <span className="mb-4 block text-xs font-black uppercase tracking-[0.35em] text-orange-600">
            For students from {area.name}
          </span>
          <h1 className="font-headline text-4xl font-black leading-tight tracking-tight text-slate-900 md:text-5xl">
            {area.h1}
          </h1>
          </div>
          <div className="md:col-start-2 md:row-span-2 md:row-start-1 md:self-start">
            <QuickEnquiryForm area={area.name} source={`area:${area.slug}:top`} />
          </div>
          <div className="md:col-start-1 md:row-start-2">
          <div className="space-y-4 text-lg font-medium leading-relaxed text-slate-600">
            {area.intro.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#blog-enquiry"
              className="rounded-full bg-orange-600 px-6 py-3 font-bold text-white shadow-lg shadow-orange-500/20 transition-transform hover:scale-[1.02]"
            >
              Get fees and batch dates
            </a>
            <Link
              href="/workshop"
              className="rounded-full border-2 border-slate-900 px-6 py-3 font-bold text-slate-900 transition-colors hover:bg-slate-900 hover:text-white"
            >
              Free Saturday demo class
            </Link>
          </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-8 lg:px-24">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="mb-4 text-2xl font-bold text-slate-900">{area.travelHeading}</h2>
            <ul className="space-y-3 text-slate-600">
              {area.travel.map((t) => (
                <li key={t.slice(0, 24)} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 flex-none rounded-full bg-orange-500" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm font-semibold text-slate-900">{CAMPUS_ADDRESS_FULL}</p>
            <a
              href={CAMPUS_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm font-bold text-orange-600 hover:underline"
            >
              Open in Google Maps
            </a>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="mb-4 text-2xl font-bold text-slate-900">{area.focusHeading}</h2>
            <p className="text-slate-600">{area.focus}</p>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-8 lg:px-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-6 text-2xl font-bold text-slate-900 md:text-3xl">Courses students from {area.name} choose</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {area.courses.map((c) => (
              <Link
                key={c.id}
                href={courseHrefById(c.id)}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-orange-400"
              >
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-orange-600">{c.label}</h3>
                <p className="mt-2 text-sm text-slate-600">{c.why}</p>
                <span className="mt-3 inline-block text-sm font-bold text-orange-600">View course</span>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-slate-600">
            See all programmes on the{' '}
            <Link href="/courses/" className="font-bold text-orange-600 hover:underline">
              courses page
            </Link>
            , including{' '}
            <Link href="/courses/degree/bvoc-animation/" className="font-bold text-orange-600 hover:underline">
              B.Voc Animation
            </Link>{' '}
            degree options.
          </p>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-8 lg:px-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-6 text-2xl font-bold text-slate-900 md:text-3xl">Questions from {area.name} students</h2>
          <div className="space-y-4">
            {area.faqs.map((f) => (
              <details key={f.q} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm" open>
                <summary className="cursor-pointer text-lg font-bold text-slate-900">{f.q}</summary>
                <p className="mt-3 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-8 lg:px-24">
        <div className="mx-auto max-w-5xl">
          <BlogLeadSection
            slug={area.slug}
            title={`Courses near ${area.name}`}
            source={`area:${area.slug}`}
            heading={`Join from ${area.name}`}
            whatsappMessage={`Hi ZICA ZIMA PCMC, I live near ${area.name} and want to know about courses, fees and batch dates.`}
          />
          {nearby.length > 0 && (
            <p className="mb-20 text-slate-600">
              Also see courses near{' '}
              {nearby.map((n, i) => (
                <span key={n.slug}>
                  {i > 0 && ' and '}
                  <Link href={`/courses-near/${n.slug}/`} className="font-bold text-orange-600 hover:underline">
                    {n.name}
                  </Link>
                </span>
              ))}
              .
            </p>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
