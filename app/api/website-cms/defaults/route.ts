import { NextResponse } from 'next/server';
import { zicaCourses, zimaCourses } from '@/lib/courses';
import { testimonials } from '@/lib/testimonials';
import { affiliationPartners, alumniData, galleryItems, recruiterLogos } from '@/lib/siteDefaults';

/** Priority runs high-to-low so CRM sorting reproduces the site's current order. */
function ranked<T>(rows: T[]): (T & { priority: number; active: true })[] {
  return rows.map((row, index) => ({ ...row, priority: rows.length - index, active: true }));
}

function logoName(path: string, index: number): string {
  const file = path.split('/').pop() ?? '';
  return file.replace(/\.[a-z0-9]+$/i, '') || `Recruiter ${index + 1}`;
}

function buildDefaults() {
  return {
    website_courses: ranked(
      [...zicaCourses, ...zimaCourses].map((course) => ({
        slug: course.id,
        name: course.name,
        duration: course.duration,
        description: course.description,
        category: course.category,
        imageUrl: course.image ?? '',
        icon: course.icon,
        color: course.color,
      }))
    ),
    website_gallery: ranked(
      galleryItems.map((item) =>
        item.type === 'youtube'
          ? { type: item.type, category: item.category, title: item.title, youtubeId: item.youtubeId }
          : { type: item.type, category: item.category, title: item.title, src: item.src }
      )
    ),
    website_testimonials: ranked(testimonials.map(({ quote, name, designation, src }) => ({ quote, name, designation, src }))),
    website_recruiters: ranked(recruiterLogos.map((logoUrl, index) => ({ name: logoName(logoUrl, index), logoUrl }))),
    website_placements: ranked(
      alumniData.map((alumnus, index) => ({
        studentName: alumnus.name,
        photoUrl: alumnus.image,
        company: '',
        role: alumnus.title,
        course: '',
        year: '',
        link: alumnus.link,
        secondaryLink: alumnus.secondaryLink ?? '',
        details: alumnus.details,
        featured: index < 4,
      }))
    ),
    website_affiliations: ranked(
      affiliationPartners.map((partner) => ({
        name: partner.alt,
        logoUrl: partner.src,
        label: partner.label,
        sublabel: partner.sublabel,
        labelColor: partner.labelColor,
        imageScale: partner.imageScale ?? '',
      }))
    ),
  };
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Cache-Control': 'public, max-age=300',
};

export function GET() {
  return NextResponse.json(buildDefaults(), { headers: CORS_HEADERS });
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}
