export const WORKSHOP_SOURCE = 'website-workshop-form';
export const WORKSHOP_ENQUIRY_TYPE = 'workshop';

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

export const WORKSHOP_SLOTS = ['11:00 AM to 1:00 PM', '3:00 PM to 5:00 PM'] as const;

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
