/**
 * Internal links from course pages and the footer to the matching blog guides,
 * so Google sees which guide belongs to which course keyword.
 */

export interface CourseGuide {
  /** Link text: the keyword the guide targets. */
  title: string;
  href: string;
}

const G = {
  videoEditing: {
    title: 'Video Editing Course in Pune: Skills, Software and Careers',
    href: '/blogs/video-editing-course-in-pune-skills-software-career-opportunities-and-future-scope/',
  },
  videoEditingNear: {
    title: 'Video Editing Classes near Pimpri, Pune',
    href: '/blogs/video-editing-classes-near-pimpri-pune-courses-software-and-career-guide/',
  },
  motionGraphics: {
    title: 'Motion Graphics and Video Editing Course in Pune',
    href: '/blogs/motion-graphics-and-video-editing-course-in-pune-premiere-pro-after-effects-and-reels-editing/',
  },
  digitalMarketingPcmc: {
    title: 'Digital Marketing Course in Pimpri Chinchwad',
    href: '/blogs/digital-marketing-course-in-pimpri-chinchwad-syllabus-duration-tools-and-career-scope/',
  },
  digitalMarketing12th: {
    title: 'Digital Marketing Course after 12th',
    href: '/blogs/digital-marketing-course-after-12th-skills-career-opportunities-fees-and-future-scope/',
  },
  uiux: {
    title: 'UI UX Design Course in Pune',
    href: '/blogs/uiux-design-course-in-pune-tools-portfolio-and-career-scope/',
  },
  filmmaking: {
    title: 'Filmmaking Course in Pune',
    href: '/blogs/filmmaking-course-in-pune-direction-cinematography-editing-and-career-paths/',
  },
  filmmaking12th: {
    title: 'Career in Filmmaking after 12th',
    href: '/blogs/how-to-start-your-career-in-filmmaking-after-12th-a-complete-guide-for-beginners/',
  },
  animationVfx: {
    title: 'Animation and VFX Course in Pimpri Chinchwad',
    href: '/blogs/animation-and-vfx-course-in-pimpri-chinchwad-which-programme-should-you-choose/',
  },
  animationInstitute: {
    title: 'Animation Institute in Pune and PCMC',
    href: '/blogs/best-animation-institute-in-pune-and-pcmc-courses-skills-career-opportunities/',
  },
  vfxCareer: {
    title: 'VFX Career in India',
    href: '/blogs/vfx-career-in-india-job-roles-skills-software-future-scope/',
  },
  animator3d: {
    title: 'How to Become a 3D Animator in India',
    href: '/blogs/how-to-become-a-3d-animator-in-india-skills-courses-career-opportunities/',
  },
  graphicDesign12th: {
    title: 'Graphic Design Course after 12th in Pune',
    href: '/blogs/graphic-design-course-after-12th-software-portfolio-and-career-options-in-pune/',
  },
  graphicDesignInstitute: {
    title: 'Graphic Design Institute in Pune',
    href: '/blogs/best-graphic-design-institute-in-pune-what-students-should-look-for/',
  },
  bvoc: {
    title: 'B.Voc Animation after 12th in Pune',
    href: '/blogs/bvoc-animation-after-12th-in-pune-what-the-degree-is-eligibility-and-careers/',
  },
  bvocAdmission: {
    title: 'B.Voc Admission 2027 in Pimpri Chinchwad',
    href: '/blogs/bvoc-admission-2027-in-pimpri-chinchwad-animation-vfx-and-graphics-degree-guide/',
  },
  gameArt: {
    title: 'Game Art vs Game Design',
    href: '/blogs/game-art-vs-game-design-whats-the-difference-skills-required-career-opportunities-in-2026/',
  },
} satisfies Record<string, CourseGuide>;

/** First match wins; tested against the course name and curriculum title. */
const RULES: { test: RegExp; guides: CourseGuide[] }[] = [
  { test: /degree/i, guides: [G.bvoc, G.bvocAdmission, G.animationVfx] },
  { test: /edit|premiere|final cut|fusion/i, guides: [G.videoEditing, G.videoEditingNear, G.motionGraphics] },
  { test: /motion graphics|after effects/i, guides: [G.motionGraphics, G.videoEditing, G.videoEditingNear] },
  { test: /digital marketing|digital design and marketing/i, guides: [G.digitalMarketingPcmc, G.digitalMarketing12th] },
  { test: /ui and ux|ui\/ux|web design/i, guides: [G.uiux, G.graphicDesign12th] },
  {
    test: /film|direction|screenwriting|cinematograph|acting/i,
    guides: [G.filmmaking, G.filmmaking12th, G.videoEditing],
  },
  {
    test: /graphic|photoshop|illustrator|coreldraw|ad design|visual promotion/i,
    guides: [G.graphicDesign12th, G.graphicDesignInstitute],
  },
  { test: /game/i, guides: [G.gameArt, G.animationVfx] },
  { test: /visual effects|vfx|nuke|houdini/i, guides: [G.vfxCareer, G.animationVfx, G.animationInstitute] },
  {
    test: /animation|maya|blender|3ds max|zbrush|unreal|animate/i,
    guides: [G.animationVfx, G.animationInstitute, G.animator3d],
  },
];

export function getCourseGuides(course: { name: string; curriculum?: { title: string } }): CourseGuide[] {
  const text = `${course.name} ${course.curriculum?.title || ''}`;
  return RULES.find((rule) => rule.test.test(text))?.guides || [];
}

/** Short keyword links shown in the footer on every page. */
export const FOOTER_GUIDES: CourseGuide[] = [
  { title: 'Video Editing Course in Pune', href: G.videoEditing.href },
  { title: 'Digital Marketing Course in PCMC', href: G.digitalMarketingPcmc.href },
  { title: 'UI UX Design Course', href: G.uiux.href },
  { title: 'Filmmaking Course in Pune', href: G.filmmaking.href },
  { title: 'Animation and VFX Course', href: G.animationVfx.href },
  { title: 'Graphic Design Course', href: G.graphicDesign12th.href },
  { title: 'B.Voc Animation', href: G.bvoc.href },
];
