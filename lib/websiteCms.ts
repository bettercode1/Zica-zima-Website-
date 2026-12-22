import { collection, getDocs, query } from "firebase/firestore";
import { db } from "./firebase";
import { logger } from "./logger";
import type { Testimonial } from "./testimonials";
import { testimonials as LOCAL_TESTIMONIALS } from "./testimonials";
import type { Course } from "./courses";
import { zicaCourses as LOCAL_ZICA, zimaCourses as LOCAL_ZIMA } from "./courses";

function firebaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID !== "your_project_id"
  );
}

function sortByPriority<T extends { priority?: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => (b.priority || 0) - (a.priority || 0));
}

function crmCmsBase(): string {
  const configured = process.env.NEXT_PUBLIC_CRM_CMS_URL?.replace(/\/$/, "");
  if (configured) return configured;
  if (process.env.NODE_ENV !== "production") return "http://localhost:3000";
  return "";
}

function cmsRequestUrl(collectionName: string): string | null {
  // Browser requests stay on the website origin so preview tunnels and HTTPS
  // pages never call localhost CRM directly.
  if (typeof window !== "undefined") {
    return `/api/website-cms/${collectionName}/`;
  }

  const base = crmCmsBase();
  if (!base) return null;
  return `${base}/api/public/website-cms/${collectionName}`;
}

async function fetchActiveCollectionViaCrmApi<T extends { id: string; active?: boolean; priority?: number }>(
  collectionName: string
): Promise<T[] | null> {
  const url = cmsRequestUrl(collectionName);
  if (!url) return null;
  try {
    const res = await fetch(url, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const payload = (await res.json()) as { items?: T[] };
    if (!Array.isArray(payload.items)) return null;
    return sortByPriority(
      payload.items.filter((item) => (item as { active?: boolean }).active !== false)
    );
  } catch (error) {
    logger.warn(`CRM CMS API fetch failed for ${collectionName}:`, error);
    return null;
  }
}

async function fetchActiveCollection<T extends { id: string; active?: boolean; priority?: number }>(
  collectionName: string
): Promise<T[]> {
  const fromApi = await fetchActiveCollectionViaCrmApi<T>(collectionName);
  if (fromApi && fromApi.length > 0) return fromApi;
  if (fromApi && fromApi.length === 0) {
    // Empty but reachable API means "no CMS content yet" — still try Firestore, then fallbacks.
  }

  if (!firebaseConfigured()) return fromApi ?? [];
  try {
    const snap = await getDocs(query(collection(db, collectionName)));
    const items: T[] = [];
    snap.forEach((docSnap) => {
      const data = docSnap.data() as Omit<T, "id">;
      if ((data as { active?: boolean }).active === false) return;
      items.push({ id: docSnap.id, ...data } as T);
    });
    const sorted = sortByPriority(items);
    return sorted.length > 0 ? sorted : fromApi ?? [];
  } catch (error) {
    logger.error(`Error fetching ${collectionName}:`, error);
    return fromApi ?? [];
  }
}

export type CmsGalleryItem = {
  id: string;
  type: "image" | "youtube";
  category: "Student works" | "Events" | "Campus" | "Alumni";
  title: string;
  src?: string;
  youtubeId?: string;
  priority?: number;
  active?: boolean;
};

export type CmsRecruiter = {
  id: string;
  name: string;
  logoUrl: string;
  priority?: number;
  active?: boolean;
};

export type CmsPlacement = {
  id: string;
  studentName: string;
  photoUrl: string;
  company: string;
  role: string;
  course: string;
  year: string;
  link?: string;
  secondaryLink?: string;
  details?: string;
  featured?: boolean;
  priority?: number;
  active?: boolean;
};

export type CmsAffiliation = {
  id: string;
  name: string;
  logoUrl: string;
  label: string;
  sublabel: string;
  labelColor?: string;
  imageScale?: string;
  priority?: number;
  active?: boolean;
};

export type CmsCourse = {
  id: string;
  slug: string;
  name: string;
  duration: string;
  description: string;
  category: "zica" | "zima";
  imageUrl?: string;
  icon?: string;
  color?: string;
  priority?: number;
  active?: boolean;
};

export async function getCmsGalleryItems(): Promise<CmsGalleryItem[]> {
  return fetchActiveCollection<CmsGalleryItem>("website_gallery");
}

export async function getCmsTestimonials(): Promise<Testimonial[]> {
  const rows = await fetchActiveCollection<
    Testimonial & { id: string; priority?: number; active?: boolean }
  >("website_testimonials");
  if (rows.length === 0) return LOCAL_TESTIMONIALS;
  return rows.map(({ quote, name, designation, src }) => ({ quote, name, designation, src }));
}

export async function getCmsRecruiters(): Promise<string[]> {
  const rows = await fetchActiveCollection<CmsRecruiter>("website_recruiters");
  if (rows.length === 0) return [];
  return rows.map((r) => r.logoUrl).filter(Boolean);
}

export async function getCmsPlacements(): Promise<CmsPlacement[]> {
  return fetchActiveCollection<CmsPlacement>("website_placements");
}

export function mapPlacementToAlumniCard(row: CmsPlacement) {
  return {
    name: row.studentName,
    title: [row.role, row.company].filter(Boolean).join(" · ") || row.company,
    image: row.photoUrl,
    link: row.link || "#",
    secondaryLink: row.secondaryLink,
    details:
      row.details ||
      [row.course, row.year].filter(Boolean).join(" · ") ||
      `${row.role} at ${row.company}`,
  };
}

export async function getCmsAffiliations(): Promise<
  {
    src: string;
    alt: string;
    label: string;
    sublabel: string;
    labelColor: string;
    imageScale?: string;
  }[]
> {
  const rows = await fetchActiveCollection<CmsAffiliation>("website_affiliations");
  if (rows.length === 0) return [];
  return rows.map((row) => ({
    src: row.logoUrl,
    alt: row.name,
    label: row.label,
    sublabel: row.sublabel,
    labelColor: row.labelColor || "text-violet-700",
    imageScale: row.imageScale,
  }));
}

function cmsToCourse(row: CmsCourse, local?: Course): Course {
  // An unchanged card image must not replace the course's separate hero background.
  const imageChanged = Boolean(row.imageUrl) && row.imageUrl !== local?.image;
  return {
    id: row.slug || row.id,
    name: row.name,
    duration: row.duration,
    description: row.description,
    category: row.category,
    icon: row.icon || local?.icon || "animation",
    color: row.color || local?.color || "from-blue-400 to-indigo-600",
    image: row.imageUrl || local?.image,
    backgroundImage: imageChanged
      ? row.imageUrl
      : local?.backgroundImage || row.imageUrl || local?.image,
    curriculum: local?.curriculum,
    studentProfile: local?.studentProfile,
    breakingNews: local?.breakingNews,
    level: local?.level,
    feeRange: local?.feeRange,
  };
}

/**
 * Merge CMS course cards over local curriculum data.
 * If CMS is empty, return local arrays unchanged.
 */
export async function getMergedCourses(): Promise<{ zica: Course[]; zima: Course[] }> {
  const rows = await fetchActiveCollection<CmsCourse>("website_courses");
  if (rows.length === 0) {
    return { zica: LOCAL_ZICA, zima: LOCAL_ZIMA };
  }

  const localById = new Map(
    [...LOCAL_ZICA, ...LOCAL_ZIMA].map((course) => [course.id, course] as const)
  );

  const zica: Course[] = [];
  const zima: Course[] = [];

  for (const row of rows) {
    const local = localById.get(row.slug);
    const merged = cmsToCourse(row, local);
    if (merged.category === "zima") zima.push(merged);
    else zica.push(merged);
  }

  // Keep any local-only courses that were not overridden (preserve deep curriculum pages)
  const cmsSlugs = new Set(rows.map((r) => r.slug));
  for (const course of LOCAL_ZICA) {
    if (!cmsSlugs.has(course.id)) zica.push(course);
  }
  for (const course of LOCAL_ZIMA) {
    if (!cmsSlugs.has(course.id)) zima.push(course);
  }

  return { zica, zima };
}
