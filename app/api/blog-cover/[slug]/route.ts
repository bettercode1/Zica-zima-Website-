import { NextResponse } from 'next/server';
import { unstable_cache } from 'next/cache';
import { getBlogBySlug } from '@/lib/blogs';

function parseImageDataUri(dataUri: string): { contentType: string; bytes: Buffer } | null {
  const match = dataUri.match(/^data:(image\/[a-z0-9.+-]+);base64,(.+)$/i);
  if (!match) return null;
  return { contentType: match[1], bytes: Buffer.from(match[2], 'base64') };
}

const getCoverDataUri = unstable_cache(
  async (slug: string) => (await getBlogBySlug(slug))?.coverImage || '',
  ['blog-cover-v1'],
  { revalidate: 3600 }
);

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const cover = await getCoverDataUri(decodeURIComponent(slug));

    if (cover.startsWith('http') || cover.startsWith('/')) {
      return NextResponse.redirect(new URL(cover, request.url), 308);
    }

    const image = parseImageDataUri(cover);
    if (!image) {
      return new NextResponse(null, { status: 404 });
    }

    return new NextResponse(new Uint8Array(image.bytes), {
      headers: {
        'Content-Type': image.contentType,
        'Cache-Control': 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
      },
    });
  } catch {
    return new NextResponse(null, { status: 500 });
  }
}
