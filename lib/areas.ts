/**
 * Local area pages: /courses-near/<slug>/
 * Each area has its own intro, travel notes, course focus and FAQs so the pages are genuinely different,
 * not one template with the area name swapped.
 */

export type AreaFaq = { q: string; a: string };

export type AreaCourseLink = { id: string; label: string; why: string };

export type Area = {
  slug: string;
  name: string;
  /** Short line used in titles and meta descriptions. */
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  travelHeading: string;
  travel: string[];
  focusHeading: string;
  focus: string;
  courses: AreaCourseLink[];
  faqs: AreaFaq[];
  /** Neighbouring areas that also have a page, for internal links. */
  nearby: string[];
};

export const AREAS: Area[] = [
  {
    slug: 'bhosari',
    name: 'Bhosari',
    metaTitle: 'Animation, VFX & Design Courses near Bhosari, Pune',
    metaDescription:
      'Animation, VFX, graphic design and video editing courses near Bhosari. ZICA ZIMA PCMC is right at Nashik Phata Metro Station. Free demo class.',
    h1: 'Animation, VFX and Design Courses near Bhosari',
    intro: [
      'If you live in Bhosari, Landewadi, Dighi or around Bhosari MIDC, ZICA ZIMA PCMC is one of the closest creative institutes you can reach. Our campus is at Gera\u2019s Imperium Gateway, right next to Nashik Phata Metro Station, which sits on the Bhosari side of the old Pune\u2013Mumbai highway.',
      'Many students from Bhosari join us straight after 10th or 12th, and many working people from the MIDC belt join weekend or short courses to move into design, video and digital marketing work.',
    ],
    travelHeading: 'Getting here from Bhosari',
    travel: [
      'The metro station next to our building is the Bhosari (Nashik Phata) station on Pune Metro\u2019s Purple Line, so the campus is a short walk once you reach Nashik Phata.',
      'From Bhosari gaon, Landewadi or Dighi Road you can come by PMPML bus, auto or two-wheeler to Nashik Phata. Ask for Gera\u2019s Imperium Gateway, C Tower, Office 701\u2013706.',
    ],
    focusHeading: 'Popular with Bhosari students',
    focus:
      'Short, job-focused programmes are a good fit if you want to start earning quickly: graphic design, motion graphics and video editing, and digital marketing. Students who want a full career in animation choose our long-term 3D Animation and VFX programmes.',
    courses: [
      { id: 'zica-13', label: 'Graphic Design (12 months)', why: 'Photoshop, Illustrator, branding and print work for local businesses and agencies.' },
      { id: 'zica-29', label: 'Motion Graphics and Editing (4 months)', why: 'A short course for reels, YouTube and ad videos.' },
      { id: 'zica-23', label: 'Digital Marketing (6 months)', why: 'SEO, Google and Meta ads, social media.' },
      { id: 'zica-1', label: '3D Animation and VFX (36 months)', why: 'The full career programme for animation and film VFX.' },
    ],
    faqs: [
      {
        q: 'How far is ZICA ZIMA PCMC from Bhosari?',
        a: 'Very close. The campus is next to the Bhosari (Nashik Phata) metro station at Gera\u2019s Imperium Gateway, so most of Bhosari can reach it by a short bus, auto or bike ride.',
      },
      {
        q: 'I work in Bhosari MIDC. Can I study part-time?',
        a: 'Short programmes such as Photoshop, After Effects, Premiere Pro and motion graphics are good options for working people. Call 90287 57041 to check the current batch timings.',
      },
      {
        q: 'Can I attend a demo class first?',
        a: 'Yes. Free demo lectures run every Saturday. You can register on our Demo Lectures page or send an enquiry below.',
      },
    ],
    nearby: ['chinchwad', 'akurdi'],
  },
  {
    slug: 'chinchwad',
    name: 'Chinchwad',
    metaTitle: 'Animation & Graphic Design Courses near Chinchwad, Pune',
    metaDescription:
      'Looking for animation, graphic design or VFX classes near Chinchwad? ZICA ZIMA PCMC is at Nashik Phata Metro, a short ride from Chinchwad. Free demo.',
    h1: 'Animation and Graphic Design Courses near Chinchwad',
    intro: [
      'Chinchwad has a big student population around Chinchwad Gaon, Chafekar Chowk, Thermax Chowk and the station area. ZICA ZIMA PCMC gives these students a full creative campus without the long trip into central Pune.',
      'We teach animation, VFX, graphic design, UI/UX, filmmaking and digital marketing under one roof, with labs, a shooting floor and trainers who work in the industry.',
    ],
    travelHeading: 'Getting here from Chinchwad',
    travel: [
      'By train: Chinchwad station is on the Pune\u2013Lonavala local line. Kasarwadi station on the same line is close to Nashik Phata, so you can take the local and come over from there.',
      'By metro: ride to PCMC (Pimpri) metro station and go two stops on the Purple Line to Bhosari (Nashik Phata). Our building is right next to the station.',
      'By road: the old Pune\u2013Mumbai highway runs straight from Chinchwad to Nashik Phata.',
    ],
    focusHeading: 'Popular with Chinchwad students',
    focus:
      'Chinchwad students often pick graphic design and UI/UX for agency and IT jobs, and 2D or 3D animation for studio careers. Degree-seekers choose our B.Voc Animation programme so they finish with both a degree and a portfolio.',
    courses: [
      { id: 'zica-13', label: 'Graphic Design (12 months)', why: 'Branding, social media creatives, packaging and print.' },
      { id: 'zica-14', label: 'UI and UX Design (12 months)', why: 'Figma, user research and app and web design for IT companies.' },
      { id: 'zica-10', label: '3D Animation (12 months)', why: 'Modelling, texturing, lighting and character animation.' },
      { id: 'zica-9', label: '2D Digital Animation (12 months)', why: 'Drawing, storyboarding and 2D animation.' },
    ],
    faqs: [
      {
        q: 'Is there a graphic design course near Chinchwad?',
        a: 'Yes. ZICA ZIMA PCMC at Nashik Phata offers a 12-month Professional Programme in Graphic Design, a 6-month programme, and short Photoshop, Illustrator and CorelDRAW courses.',
      },
      {
        q: 'Can I come from Chinchwad by local train?',
        a: 'Yes. Take the Pune\u2013Lonavala local from Chinchwad towards Pune and get down at Kasarwadi, which is close to Nashik Phata. You can also use the metro from PCMC station.',
      },
      {
        q: 'Do you offer a degree in animation?',
        a: 'Yes. We offer B.Voc degree programmes in Animation, Animation and VFX, and Graphics and Multimedia. See the degree pages for eligibility and details.',
      },
    ],
    nearby: ['akurdi', 'bhosari'],
  },
  {
    slug: 'nigdi',
    name: 'Nigdi',
    metaTitle: 'VFX, Animation & Video Editing Courses near Nigdi, Pune',
    metaDescription:
      'VFX, animation and video editing courses for Nigdi, Pradhikaran and Yamunanagar students at ZICA ZIMA PCMC, Nashik Phata Metro. Free demo class.',
    h1: 'VFX, Animation and Video Editing Courses near Nigdi',
    intro: [
      'Nigdi, Pradhikaran, Yamunanagar and Sector 24\u201327 have many families looking for a serious creative career option close to home. ZICA ZIMA PCMC is on the same highway, at Nashik Phata Metro Station.',
      'Our students build a real portfolio: short films, VFX shots, showreels and client-style projects, which is what studios and agencies ask for at interviews.',
    ],
    travelHeading: 'Getting here from Nigdi',
    travel: [
      'By road: take the old Pune\u2013Mumbai highway from Nigdi (Bhakti Shakti Chowk side) towards Pune and get down at Nashik Phata. PMPML buses run on this route through the day.',
      'By metro: reach PCMC (Pimpri) metro station and ride two stops to Bhosari (Nashik Phata).',
      'By train: Akurdi station is close to Nigdi. Take the local towards Pune and get down at Kasarwadi, near Nashik Phata.',
    ],
    focusHeading: 'Popular with Nigdi students',
    focus:
      'Students from Nigdi often choose VFX and filmmaking, and video editing for YouTube and ad work. Our ZIMA side adds direction, cinematography, editing and acting courses for those who want to work in films and OTT.',
    courses: [
      { id: 'zica-11', label: 'Visual Effects (12 months)', why: 'Compositing, Nuke, rotoscopy and film VFX.' },
      { id: 'zica-6', label: 'Filmmaking and VFX (24 months)', why: 'Shoot, edit and add VFX to your own short films.' },
      { id: 'zima-6', label: 'Film and TV Editing (6 months)', why: 'Premiere Pro, DaVinci Resolve, storytelling through edits.' },
      { id: 'zima-1', label: 'Filmmaking (12 months)', why: 'Direction, camera, sound and production basics.' },
    ],
    faqs: [
      {
        q: 'Which is the nearest VFX course to Nigdi?',
        a: 'ZICA ZIMA PCMC at Nashik Phata Metro Station runs a 12-month Professional Programme in Visual Effects and a 24-month Filmmaking and VFX programme, reachable from Nigdi along the old Pune\u2013Mumbai highway.',
      },
      {
        q: 'Do you teach video editing for YouTube and reels?',
        a: 'Yes. Our editing courses cover Premiere Pro, After Effects and DaVinci Resolve, with practice on reels, YouTube videos, ads and a short film.',
      },
      {
        q: 'Is there an entrance test?',
        a: 'No entrance exam is needed for most programmes. We do a free counselling session to help you pick the right course.',
      },
    ],
    nearby: ['akurdi', 'ravet'],
  },
  {
    slug: 'akurdi',
    name: 'Akurdi',
    metaTitle: 'Graphic Design & Animation Classes near Akurdi, Pune',
    metaDescription:
      'Graphic design, animation and digital marketing classes near Akurdi for college students and graduates. ZICA ZIMA PCMC, Nashik Phata Metro. Free demo.',
    h1: 'Graphic Design and Animation Classes near Akurdi',
    intro: [
      'Akurdi has many degree and engineering colleges, and a lot of their students want a creative skill alongside their degree. ZICA ZIMA PCMC runs short and long courses that fit around college timings.',
      'Whether you want to add graphic design or digital marketing to your CV, or switch fully into animation, we help you build work you can show to employers.',
    ],
    travelHeading: 'Getting here from Akurdi',
    travel: [
      'By train: Akurdi station is on the Pune\u2013Lonavala local line. Get down at Kasarwadi, which is close to Nashik Phata.',
      'By road: Akurdi connects to the old Pune\u2013Mumbai highway, which takes you straight to Nashik Phata.',
      'By metro: from PCMC (Pimpri) metro station it is two stops to Bhosari (Nashik Phata).',
    ],
    focusHeading: 'Popular with Akurdi students',
    focus:
      'College students from Akurdi usually start with a 6-month graphic design, UI/UX or digital marketing programme, or a 2-month software course like Photoshop or After Effects. Graduates who want a full switch choose 3D Animation or VFX.',
    courses: [
      { id: 'zica-20', label: 'Graphic Design (6 months)', why: 'A shorter design course that fits around college.' },
      { id: 'zica-27', label: 'UI and UX Design (6 months)', why: 'Useful for engineering and IT students.' },
      { id: 'zica-23', label: 'Digital Marketing (6 months)', why: 'SEO, ads and social media for marketing jobs.' },
      { id: 'zica-42', label: 'Adobe After Effects (2 months)', why: 'Motion graphics and video effects.' },
    ],
    faqs: [
      {
        q: 'Can I do a design course along with my degree in Akurdi?',
        a: 'Yes. Many of our students study in Akurdi colleges and attend our 6-month or 2-month courses in batches that suit their college timings.',
      },
      {
        q: 'How do I reach the campus from Akurdi station?',
        a: 'Take the local towards Pune and get down at Kasarwadi, which is close to Nashik Phata. Our campus is at Gera\u2019s Imperium Gateway, next to the metro station.',
      },
      {
        q: 'Do you help with internships or placements?',
        a: 'Yes, we provide placement assistance and guidance on building a portfolio. Ask our counsellor about recent hiring partners.',
      },
    ],
    nearby: ['nigdi', 'chinchwad'],
  },
  {
    slug: 'wakad',
    name: 'Wakad',
    metaTitle: 'UI/UX & Animation Courses near Wakad, Pune',
    metaDescription:
      'UI/UX, animation, VFX and digital marketing courses near Wakad and Hinjewadi at ZICA ZIMA PCMC, Nashik Phata Metro, Pimpri. Free demo class.',
    h1: 'UI/UX, Animation and Digital Marketing Courses near Wakad',
    intro: [
      'Wakad, Kalewadi, Thergaon and the Hinjewadi side are home to many young professionals and students. A lot of them want a design or digital skill that pays well and works with IT companies.',
      'ZICA ZIMA PCMC, at Nashik Phata Metro Station, teaches UI/UX design, graphic and web design, digital marketing, animation and VFX, with trainers who work on real client projects.',
    ],
    travelHeading: 'Getting here from Wakad',
    travel: [
      'By road: from Wakad, come via Kalewadi Phata and Pimpri towards Nashik Phata. Our building is Gera\u2019s Imperium Gateway, next to the metro station.',
      'By metro: reach PCMC (Pimpri) metro station and ride two stops to Bhosari (Nashik Phata).',
    ],
    focusHeading: 'Popular with Wakad students',
    focus:
      'UI/UX design and digital marketing are the most asked-for courses from Wakad, because they connect directly to IT and startup jobs. Working professionals often start with a short software course.',
    courses: [
      { id: 'zica-14', label: 'UI and UX Design (12 months)', why: 'Figma, research, prototyping and a case-study portfolio.' },
      { id: 'zica-17', label: 'Graphic and Web Design (12 months)', why: 'Design plus website building.' },
      { id: 'zica-15', label: 'Digital Design and Marketing (12 months)', why: 'Creatives plus SEO and ads in one programme.' },
      { id: 'zica-10', label: '3D Animation (12 months)', why: 'For a full career in animation.' },
    ],
    faqs: [
      {
        q: 'Is there a UI/UX design course near Wakad?',
        a: 'Yes. ZICA ZIMA PCMC at Nashik Phata, Pimpri runs a 12-month and a 6-month UI and UX Design programme with Figma and portfolio projects.',
      },
      {
        q: 'I work in Hinjewadi. Are there weekend batches?',
        a: 'Batch timings change through the year. Call 90287 57041 or send an enquiry below to check whether a weekend batch is running for the course you want.',
      },
      {
        q: 'How do I reach the institute from Wakad?',
        a: 'By road via Kalewadi Phata and Pimpri to Nashik Phata, or by metro from PCMC (Pimpri) station two stops to Bhosari (Nashik Phata).',
      },
    ],
    nearby: ['ravet', 'chinchwad'],
  },
  {
    slug: 'ravet',
    name: 'Ravet',
    metaTitle: 'Video Editing, Animation & VFX Courses near Ravet, Pune',
    metaDescription:
      'Video editing, animation and VFX courses near Ravet, Punawale and Kiwale at ZICA ZIMA PCMC, next to Nashik Phata Metro. Free demo class every Saturday.',
    h1: 'Video Editing, Animation and VFX Courses near Ravet',
    intro: [
      'Ravet, Punawale and Kiwale have grown fast, and many families there are looking for a good creative institute without travelling into Pune city. ZICA ZIMA PCMC brings ZICA animation courses and ZIMA film courses together on one campus in PCMC.',
      'Students from Ravet join us for video editing, animation, VFX and filmmaking, and build a showreel during the course.',
    ],
    travelHeading: 'Getting here from Ravet',
    travel: [
      'By road: from Ravet, come via Akurdi or Chinchwad to the old Pune\u2013Mumbai highway and continue to Nashik Phata.',
      'By train: Akurdi station is the closest local station to Ravet. Take the local towards Pune and get down at Kasarwadi, near Nashik Phata.',
      'By metro: from PCMC (Pimpri) metro station it is two stops to Bhosari (Nashik Phata).',
    ],
    focusHeading: 'Popular with Ravet students',
    focus:
      'Video editing and motion graphics are the most popular starting points for Ravet students, followed by 3D animation and VFX for those who want a long-term studio career.',
    courses: [
      { id: 'zica-29', label: 'Motion Graphics and Editing (4 months)', why: 'Reels, YouTube and ad videos.' },
      { id: 'zica-45', label: 'Adobe Premiere (1.5 months)', why: 'A quick start in video editing.' },
      { id: 'zica-4', label: '3D Animation and VFX (27 months)', why: 'A complete studio-ready programme.' },
      { id: 'zica-11', label: 'Visual Effects (12 months)', why: 'Compositing and film VFX.' },
    ],
    faqs: [
      {
        q: 'Where can I learn video editing near Ravet?',
        a: 'ZICA ZIMA PCMC at Nashik Phata Metro Station teaches video editing with Premiere Pro, After Effects and DaVinci Resolve, from a 1.5-month course up to a 4-month motion graphics and editing programme.',
      },
      {
        q: 'Which local station is closest to Ravet?',
        a: 'Akurdi station. From there, take the local towards Pune to Kasarwadi, which is close to our campus at Nashik Phata.',
      },
      {
        q: 'What are the fees?',
        a: 'Fees depend on the course and duration. Send an enquiry or call 90287 57041 and our counsellor will share the current fees and any offers.',
      },
    ],
    nearby: ['wakad', 'nigdi'],
  },
];

export function getArea(slug: string): Area | undefined {
  return AREAS.find((a) => a.slug === slug);
}
