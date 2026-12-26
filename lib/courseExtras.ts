import { Course, getCourseTabName } from '@/lib/courses';

export type CourseFaq = { q: string; a: string };

/** Job roles by course family. Matched on the course name, first match wins. */
const CAREER_RULES: Array<{ test: RegExp; roles: string[] }> = [
  { test: /ui and ux|ui\/ux/i, roles: ['UI designer', 'UX designer', 'Product designer', 'Interaction designer'] },
  { test: /web design/i, roles: ['Web designer', 'UI designer', 'Front-end designer', 'Freelance web designer'] },
  { test: /digital (design and )?marketing|visual promotion/i, roles: ['Digital marketing executive', 'Social media manager', 'SEO executive', 'Performance marketer', 'Content creator'] },
  { test: /game/i, roles: ['Game artist', '3D environment artist', 'Character artist', 'Level designer', 'Unreal Engine artist'] },
  { test: /2d digital animation|adobe animate/i, roles: ['2D animator', 'Storyboard artist', 'Character designer', 'Motion graphics artist'] },
  { test: /film making visual effects|filmmaking visual effects/i, roles: ['VFX artist', 'Compositor', 'Video editor', 'Assistant director', 'Content filmmaker'] },
  { test: /3d animation|animation visual effects/i, roles: ['3D modeller', 'Texturing artist', 'Lighting artist', '3D animator', 'VFX artist', 'Compositor'] },
  { test: /visual effects|nuke|fusion/i, roles: ['Compositor', 'Roto and paint artist', 'Matchmove artist', 'FX artist'] },
  { test: /interior/i, roles: ['Interior designer', '3D visualiser', 'Design coordinator', 'Freelance interior designer'] },
  { test: /fashion styling/i, roles: ['Fashion stylist', 'Wardrobe stylist', 'Personal stylist', 'Styling assistant for shoots'] },
  { test: /fashion design/i, roles: ['Fashion designer', 'Assistant designer', 'Fashion illustrator', 'Merchandiser'] },
  { test: /modelling and personal grooming/i, roles: ['Fashion and ad model', 'Ramp model', 'Brand promoter'] },
  { test: /architectural|autocad|3ds max/i, roles: ['Architectural visualiser', '3D visualiser', 'Draughtsperson', 'Interior and architecture renderer'] },
  { test: /photography/i, roles: ['Photographer', 'Product photographer', 'Event and wedding photographer', 'Photo editor'] },
  { test: /motion graphics|after effects/i, roles: ['Motion graphics artist', 'Video editor', 'YouTube and reels editor', 'Promo editor'] },
  { test: /premiere|final cut|film and tv editing/i, roles: ['Video editor', 'Film editor', 'YouTube and reels editor', 'News and TV editor'] },
  { test: /graphic|photoshop|illustrator|coreldraw/i, roles: ['Graphic designer', 'Social media designer', 'Brand designer', 'Packaging designer', 'Freelance designer'] },
  { test: /unreal/i, roles: ['Unreal Engine artist', 'Virtual production artist', 'Game environment artist', 'Real-time visualiser'] },
  { test: /blender|maya|zbrush|houdini/i, roles: ['3D artist', '3D modeller', '3D animator', 'FX artist'] },
  { test: /screenwriting/i, roles: ['Screenwriter', 'Script writer for web and OTT', 'Content writer for YouTube and ads'] },
  { test: /direction|filmmaking/i, roles: ['Assistant director', 'Filmmaker', 'Content producer', 'Ad film director'] },
  { test: /cinematography/i, roles: ['Camera assistant', 'Cinematographer (DOP)', 'Videographer'] },
  { test: /music production/i, roles: ['Music producer', 'Audio editor', 'Jingle and background score creator'] },
  { test: /sound|audio/i, roles: ['Sound engineer', 'Recording engineer', 'Audio editor', 'Dubbing and mixing assistant'] },
  { test: /production/i, roles: ['Production assistant', 'Production coordinator', 'Line producer (with experience)'] },
  { test: /acting/i, roles: ['Actor for film, TV and web series', 'Ad and commercial actor', 'Voice and theatre artist'] },
  { test: /danc/i, roles: ['Dancer', 'Dance instructor', 'Assistant choreographer', 'Event and stage performer'] },
];

export function getCareerRoles(course: Course): string[] {
  const rule = CAREER_RULES.find((r) => r.test.test(course.name));
  return rule ? rule.roles : [];
}

/** All software named in the course modules, in order, without repeats. */
export function getCourseSoftware(course: Course): string[] {
  const seen = new Set<string>();
  const list: string[] = [];
  for (const m of course.curriculum?.modules || []) {
    for (const sw of m.software || []) {
      const key = sw.trim().toLowerCase();
      if (!key || seen.has(key)) continue;
      seen.add(key);
      list.push(sw.trim());
    }
  }
  return list;
}

function listText(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

export function getCourseFaqs(course: Course): CourseFaq[] {
  const name = getCourseTabName(course);
  const modules = course.curriculum?.modules || [];
  const software = getCourseSoftware(course);
  const roles = getCareerRoles(course);
  const faqs: CourseFaq[] = [];

  faqs.push({
    q: `How long is the ${name} course?`,
    a:
      modules.length > 1
        ? `The ${name} course at ZICA ZIMA PCMC runs for ${course.duration.toLowerCase()} and is split into ${modules.length} modules, starting with ${modules[0].name.toLowerCase()}.`
        : `The ${name} course at ZICA ZIMA PCMC runs for ${course.duration.toLowerCase()}.`,
  });

  if (software.length > 0) {
    faqs.push({
      q: `Which software will I learn in this course?`,
      a: `You will work on ${listText(software.slice(0, 10))}${software.length > 10 ? ', and more' : ''}, with hands-on lab practice.`,
    });
  }

  if (roles.length > 0) {
    faqs.push({
      q: `What jobs can I get after the ${name} course?`,
      a: `Common roles include ${listText(roles)}. Your portfolio matters most, so the course is built around projects you can show at interviews.`,
    });
  }

  faqs.push({
    q: `Where is the ${name} course taught?`,
    a: `At the ZICA ZIMA PCMC campus, C701\u2013C706, Gera\u2019s Imperium Gateway, next to Nashik Phata Metro Station, Pimpri Chinchwad, Pune. Students come from Pimpri, Chinchwad, Bhosari, Akurdi, Nigdi, Wakad and Ravet.`,
  });

  faqs.push({
    q: 'Can I attend a demo class before joining?',
    a: 'Yes. Free demo lectures run every Saturday, 11 AM to 1 PM and 3 PM to 5 PM. You can register on the Demo Lectures page or call 90287 57041.',
  });

  faqs.push({
    q: `What are the fees for the ${name} course?`,
    a: 'Fees depend on the programme and the batch. Send an enquiry or WhatsApp 90287 57041 and our counsellor will share the current fees and any offers.',
  });

  return faqs;
}
