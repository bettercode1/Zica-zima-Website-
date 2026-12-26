import { courseHref, getCourseById, getCourseBySlug, getCourseSlug, getCourseTabName, zicaCourses, zimaCourses } from '@/lib/courses';
import { notFound, permanentRedirect } from 'next/navigation';
import { metaDescription, pageMeta } from '@/lib/seo';
import type { Metadata } from 'next';
import CourseDetailsClient from '@/components/portal/CourseDetailsClient';
import { getCourseFaqs } from '@/lib/courseExtras';

export const dynamicParams = false;

export async function generateStaticParams() {
  const allCourses = [...zicaCourses, ...zimaCourses];
  // New keyword slugs, plus the old ids so they can redirect permanently.
  return [
    ...allCourses.map((course) => ({ id: getCourseSlug(course) })),
    ...allCourses.map((course) => ({ id: course.id })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const course = getCourseBySlug(id) || getCourseById(id);
  if (!course) return { title: 'Course' };

  const title = `${getCourseTabName(course)} Course in Pimpri Chinchwad`;
  const description = metaDescription(
    `${getCourseTabName(course)} course in Pimpri Chinchwad, Pune (${course.duration}). ${course.description}`
  );
  return {
    title,
    description,
    ...pageMeta(courseHref(course), `${title} | ZICA ZIMA PCMC`, description),
  };
}

export default async function CourseDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const course = getCourseBySlug(resolvedParams.id);

  if (!course) {
    const old = getCourseById(resolvedParams.id);
    if (old) permanentRedirect(courseHref(old));
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.name,
    description: course.description,
    provider: {
      '@type': 'EducationalOrganization',
      name: 'ZICA ZIMA PCMC',
      sameAs: 'https://www.zicazimapcmc.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: "C701 - C706, Gera's Imperium Gateway, next to Nashik Phata Metro Station",
        addressLocality: 'Pimpri Chinchwad',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN',
      },
    },
    timeRequired: course.duration,
    url: `https://www.zicazimapcmc.com${courseHref(course)}`,
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: getCourseFaqs(course).map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <CourseDetailsClient course={course} />
    </>
  );
}
