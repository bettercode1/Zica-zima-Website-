const COURSE_BROCHURE_IDS = new Set([
  'zica-1',
  'zica-2',
  'zica-3',
  'zica-4',
  'zica-5',
  'zica-6',
  'zica-7',
  'zica-8',
  'zica-9',
  'zica-10',
  'zica-11',
  'zica-12',
  'zica-13',
  'zica-14',
  'zica-15',
  'zica-16',
  'zica-17',
  'zica-18',
  'zica-19',
  'zica-20',
  'zica-21',
  'zica-23',
  'zica-24',
  'zica-25',
  'zica-26',
  'zica-27',
  'zica-28',
  'zica-29',
  'zica-30',
  'zica-31',
  'zica-32',
  'zica-33',
  'zica-35',
  'zica-38',
  'zica-39',
  'zica-40',
  'zica-42',
  'zica-45',
  'zica-46',
  'zima-1',
  'zima-2',
  'zima-3',
  'zima-4',
  'zima-5',
  'zima-6',
  'zima-7',
  'zima-8',
  'zima-9',
  'zima-10',
  'zima-11',
  'zima-12',
  'zima-13',
  'bvoc-animation',
  'bvoc-graphics-multimedia',
  'bvoc-animation-visual-effects',
]);

export function getCourseBrochureHref(courseId: string): string | null {
  if (!COURSE_BROCHURE_IDS.has(courseId)) return null;
  return `/brochures/courses/${courseId}.pdf`;
}

function getBrochureBrand(courseId: string): string {
  if (courseId.startsWith('zica-')) return 'ZICA';
  if (courseId.startsWith('zima-')) return 'ZIMA';
  return 'ZICA ZIMA';
}

export function getCourseBrochureFileName(courseId: string, courseName?: string): string {
  const cleanName = (courseName ?? '')
    .replace(/[\\/:*?"<>|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const title = cleanName || courseId;
  return `${getBrochureBrand(courseId)} PCMC - ${title} Brochure.pdf`;
}
