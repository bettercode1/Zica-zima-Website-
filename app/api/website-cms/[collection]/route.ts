import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const WEBSITE_CMS_COLLECTIONS = new Set([
  'website_gallery',
  'website_testimonials',
  'website_recruiters',
  'website_placements',
  'website_affiliations',
  'website_courses',
  'promotional_offers',
]);

function crmCmsBase(): string {
  const configured =
    process.env.CRM_CMS_URL?.replace(/\/$/, '') ||
    process.env.NEXT_PUBLIC_CRM_CMS_URL?.replace(/\/$/, '');
  if (configured) return configured;
  if (process.env.NODE_ENV !== 'production') return 'http://localhost:3000';
  return '';
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ collection: string }> }
) {
  const { collection } = await context.params;
  if (!WEBSITE_CMS_COLLECTIONS.has(collection)) {
    return NextResponse.json({ error: 'Unsupported collection' }, { status: 400 });
  }

  const base = crmCmsBase();
  if (!base) {
    return NextResponse.json({ items: [] });
  }

  try {
    const response = await fetch(`${base}/api/public/website-cms/${collection}`, {
      cache: 'no-store',
    });
    if (!response.ok) {
      return NextResponse.json({ items: [] });
    }

    const payload = (await response.json()) as { items?: unknown };
    return NextResponse.json({
      items: Array.isArray(payload.items) ? payload.items : [],
    });
  } catch {
    return NextResponse.json({ items: [] });
  }
}
