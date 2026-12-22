export const WORKSHOP_SOURCE = 'website-workshop-form';
export const WORKSHOP_ENQUIRY_TYPE = 'workshop';
export const WORKSHOP_START_DATE = '2027-01-02';
export const WORKSHOP_SEAT_LIMIT = 25;
export const WORKSHOP_SATURDAY_COUNT = 16;

export const WORKSHOP_COURSE_GROUPS = {
  ZICA: [
    'B.Voc Degree in 3D Animation & VFX',
    '2D Animation',
    'Visual Effects (VFX)',
    'Graphic Design',
    'UI/UX',
    'Web Design',
    'Digital Marketing',
    'Game Art & Design',
    'Architectural Design & Animation',
    'Visual Promotion & AD Design',
    'Photography',
    'Blender',
    'Houdini',
  ],
  ZIMA: [
    'Film Making',
    'Screen Writing',
    'Direction',
    'Cinematography',
    'Vertical Cinematography',
    'Film & TV Editing',
    'Film & TV Production',
    'Sound Recording',
    'Sound Engineering',
    'Audio Production',
    'Music Production',
    'Film Acting',
    'Fashion Modelling Personal Grooming',
    'Dancing',
  ],
  MODULAR: [
    'ILLUSTRATOR',
    'PHOTOSHOP',
    'AFTER EFFECTS',
    'PREMIER PRO',
    'COREL DRAW',
    'ZBRUSH',
    'NOTION',
    'FIGMA',
    'MAYA',
    'UNREAL ENGINE',
    'BLENDER',
  ],
  DEGREE: [
    'B.Voc in Graphics & Multimedia',
    'B.Voc in Animation',
    'B.Voc in Animation & Visual Effects',
  ],
} as const;

export const WORKSHOP_BRANDS = ['ZICA', 'ZIMA', 'MODULAR', 'DEGREE'] as const;

export const WORKSHOP_COURSES = [
  ...WORKSHOP_COURSE_GROUPS.ZICA,
  ...WORKSHOP_COURSE_GROUPS.ZIMA,
  ...WORKSHOP_COURSE_GROUPS.MODULAR,
  ...WORKSHOP_COURSE_GROUPS.DEGREE,
] as const;

export const WORKSHOP_SLOTS = ['11 AM to 1 PM', '3 PM to 5 PM'] as const;

export const WORKSHOP_STAGES = [
  'After 10th',
  'After 12th',
  'Diploma',
  'Undergraduate',
  'Graduate',
  'Postgraduate',
  'Other',
] as const;

export type WorkshopCourse = string;
export type WorkshopBrand = (typeof WORKSHOP_BRANDS)[number];
export type WorkshopSlot = (typeof WORKSHOP_SLOTS)[number];
export type WorkshopStage = (typeof WORKSHOP_STAGES)[number];

export interface WorkshopDateOption {
  value: string;
  label: string;
}

function parseYmd(dateStr: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    return null;
  }
  return parsed;
}

function formatYmd(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function todayIstYmd(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

export function isSaturdayYmd(dateStr: string): boolean {
  const parsed = parseYmd(dateStr);
  return parsed !== null && parsed.getUTCDay() === 6;
}

export function formatWorkshopDateLabel(dateStr: string): string {
  const parsed = parseYmd(dateStr);
  if (!parsed) return dateStr;
  return parsed.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatWorkshopDateShortLabel(dateStr: string): string {
  const parsed = parseYmd(dateStr);
  if (!parsed) return dateStr;
  const weekday = parsed.toLocaleDateString('en-IN', { weekday: 'short', timeZone: 'UTC' });
  const month = parsed.toLocaleDateString('en-IN', { month: 'short', timeZone: 'UTC' });
  return `${weekday}, ${parsed.getUTCDate()} ${month} ${parsed.getUTCFullYear()}`;
}

export function isAllowedWorkshopDate(dateStr: string, now: Date = new Date()): boolean {
  if (!isSaturdayYmd(dateStr)) return false;
  if (dateStr < WORKSHOP_START_DATE) return false;
  return dateStr >= todayIstYmd(now);
}

export function listUpcomingWorkshopSaturdays(now: Date = new Date()): WorkshopDateOption[] {
  const today = todayIstYmd(now);
  const firstDate = today > WORKSHOP_START_DATE ? today : WORKSHOP_START_DATE;
  const cursor = parseYmd(firstDate);
  if (!cursor) return [];

  while (cursor.getUTCDay() !== 6) {
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  const options: WorkshopDateOption[] = [];
  while (options.length < WORKSHOP_SATURDAY_COUNT) {
    const value = formatYmd(cursor);
    if (value >= today && value >= WORKSHOP_START_DATE) {
      options.push({ value, label: formatWorkshopDateLabel(value) });
    }
    cursor.setUTCDate(cursor.getUTCDate() + 7);
  }
  return options;
}

export function isWorkshopBrand(value: string): value is WorkshopBrand {
  return (WORKSHOP_BRANDS as readonly string[]).includes(value);
}

export function isWorkshopCourse(value: string, brand?: string): boolean {
  if (brand && isWorkshopBrand(brand)) {
    return (WORKSHOP_COURSE_GROUPS[brand] as readonly string[]).includes(value);
  }
  return (WORKSHOP_COURSES as readonly string[]).includes(value);
}

export function isWorkshopSlot(value: string): value is WorkshopSlot {
  return (WORKSHOP_SLOTS as readonly string[]).includes(value);
}

export function isWorkshopStage(value: string): value is WorkshopStage {
  return (WORKSHOP_STAGES as readonly string[]).includes(value);
}
