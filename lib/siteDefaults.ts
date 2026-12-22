export type GalleryCategory = 'Student works' | 'Events' | 'Campus' | 'Alumni';

export type GalleryImageItem = {
  id: string | number;
  type: 'image';
  category: GalleryCategory;
  src: string;
  title: string;
};

export type GalleryYoutubeItem = {
  id: string | number;
  type: 'youtube';
  category: GalleryCategory;
  youtubeId: string;
  title: string;
};

export type GalleryItem = GalleryImageItem | GalleryYoutubeItem;

export type AlumniEntry = {
  name: string;
  title: string;
  image: string;
  link: string;
  secondaryLink?: string;
  details: string;
};

export type AffiliationPartner = {
  src: string;
  alt: string;
  label: string;
  sublabel: string;
  labelColor: string;
  imageScale?: string;
};

export const galleryItems: GalleryItem[] = [
  { id: 1, type: 'image', category: 'Student works', src: '/image/studentwork/00.png', title: 'Character Art' },
  { id: 2, type: 'image', category: 'Student works', src: '/image/studentwork/005.jpg', title: '3D Visualization' },
  { id: 3, type: 'image', category: 'Student works', src: '/image/studentwork/011.jpg', title: 'Digital Painting' },
  { id: 4, type: 'image', category: 'Student works', src: '/image/studentwork/02.jpg', title: 'Concept Art' },
  { id: 5, type: 'image', category: 'Student works', src: '/image/studentwork/03.jpg', title: 'VFX Scene' },
  { id: 6, type: 'image', category: 'Student works', src: '/image/studentwork/04.jpg', title: 'Motion Graphics' },
  { id: 7, type: 'image', category: 'Student works', src: '/image/studentwork/1.jpg', title: 'Character Design' },
  { id: 8, type: 'image', category: 'Student works', src: '/image/studentwork/2.jpg', title: 'Environmental Design' },
  { id: 9, type: 'image', category: 'Student works', src: '/image/studentwork/Cafe posterr.jpg', title: 'Advertising Design' },
  { id: 10, type: 'image', category: 'Student works', src: '/image/studentwork/IMG_20241218_095827.jpg', title: 'Sketch Work' },
  { id: 11, type: 'image', category: 'Student works', src: '/image/studentwork/Print advertisment222.jpg', title: 'Commercial Design' },
  { id: 12, type: 'image', category: 'Student works', src: '/image/studentwork/Social Media posts 1-1.jpg', title: 'Social Media Campaign' },
  { id: 13, type: 'image', category: 'Student works', src: '/image/studentwork/Social Media posts 1-4.jpg', title: 'Social Media Strategy' },
  {
    id: 14,
    type: 'image',
    category: 'Student works',
    src: '/image/studentwork/WhatsApp Image 2026-02-11 at 12.49.12 PM (1).jpeg',
    title: 'Photography & Composition',
  },
  {
    id: 15,
    type: 'image',
    category: 'Student works',
    src: '/image/studentwork/WhatsApp Image 2026-02-11 at 12.53.04 PM.jpeg',
    title: 'Creative Composition',
  },
  { id: 16, type: 'image', category: 'Student works', src: '/image/studentwork/final render_scifi.jpg', title: 'Sci-Fi Render' },
  { id: 17, type: 'image', category: 'Student works', src: '/image/studentwork/glasss.png', title: 'Product Visualization' },
  { id: 18, type: 'youtube', category: 'Events', youtubeId: '4wXdYwJY2j8', title: 'Zica Zima PCMC (YouTube Short)' },
  { id: 19, type: 'image', category: 'Events', src: '/image/Reel/gallery-events/event-01.jpeg', title: 'Campus Event' },
  { id: 20, type: 'image', category: 'Events', src: '/image/Reel/gallery-events/event-02.jpeg', title: 'Workshop Moment' },
  { id: 30, type: 'image', category: 'Events', src: '/image/Reel/gallery-events/event-03.jpeg', title: 'Student Showcase' },
  { id: 31, type: 'image', category: 'Events', src: '/image/Reel/gallery-events/event-04.jpeg', title: 'Industry Visit' },
  { id: 32, type: 'image', category: 'Events', src: '/image/Reel/gallery-events/event-05.jpeg', title: 'Creative Meetup' },
  { id: 24, type: 'image', category: 'Events', src: '/image/Reel/gallery-events/event-06.jpeg', title: 'Studio Session' },
  { id: 25, type: 'image', category: 'Events', src: '/image/Reel/gallery-events/event-07.jpeg', title: 'Celebration Day' },
  { id: 26, type: 'image', category: 'Events', src: '/image/Reel/gallery-events/event-08.jpeg', title: 'Guest Lecture' },
  { id: 27, type: 'image', category: 'Events', src: '/image/Reel/gallery-events/event-09.jpeg', title: 'Open House' },
  { id: 21, type: 'image', category: 'Campus', src: '/image/Reel/student-reel-08.jpg', title: 'Creative Labs' },
  { id: 22, type: 'image', category: 'Campus', src: '/image/Reel/student-reel-10.jpg', title: 'Student Lounge' },
  { id: 23, type: 'image', category: 'Campus', src: '/image/Reel/student-reel-04.jpg', title: 'Recording Studio' },
  { id: 28, type: 'image', category: 'Alumni', src: '/image/Reel/student-reel-09.jpg', title: 'Success Stories' },
  { id: 29, type: 'image', category: 'Alumni', src: '/image/Reel/student-reel-02.jpg', title: 'Alumni Meetup' },
];

export const recruiterLogos: string[] = [
  '/image/Our Recruter/slogo1.png',
  '/image/Our Recruter/slogo2.png',
  '/image/Our Recruter/slogo3.jpg',
  '/image/Our Recruter/slogo4.png',
  '/image/Our Recruter/slogo5.png',
  '/image/Our Recruter/slogo6.jpg',
  '/image/Our Recruter/slogo7.png',
  '/image/Our Recruter/slogo8.jpg',
  '/image/Our Recruter/slogo9.jpg',
  '/image/Our Recruter/slogo10.png',
  '/image/Our Recruter/slogo11.jpg',
  '/image/Our Recruter/slogo12.jpg',
  '/image/Our Recruter/slogo13.png',
  '/image/Our Recruter/slogo14.png',
  '/image/Our Recruter/slogo15.jpg',
  '/image/Our Recruter/slogo16.jpg',
  '/image/Our Recruter/slogo17.png',
  '/image/Our Recruter/slogo18.png',
  '/image/Our Recruter/slogo19.png',
];

export const alumniData: AlumniEntry[] = [
  {
    name: 'Shravni Sahay',
    title: 'Actress',
    image: '/image/Star Alumni/Shravani Sahay.png',
    link: 'https://www.imdb.com/name/nm8853149/',
    details: 'Award-winning actress with notable roles across film & television.',
  },
  {
    name: 'Rohit Makwana',
    title: 'Film Editor',
    image: '/image/Star Alumni/Rohit Makwana.jpeg',
    link: 'https://www.imdb.com/name/nm7046574/',
    details: 'Known for Saiyaara, Aashiqui and The Villain.',
  },
  {
    name: 'Tanuuj Shrivastava',
    title: 'Chief AD',
    image: '/image/Star Alumni/Tanuuj Shrivastava.jpeg',
    link: 'https://www.imdb.com/name/nm10430781/',
    details: 'Known for Bhool Bhulaiyaa 2, Pagalpanti and Bhool Bhulaiyaa 3.',
  },
  {
    name: 'Sujay Pawar',
    title: 'DOP · AD Film',
    image: '/image/Star Alumni/Sujay Pawar.png',
    link: 'https://vimeo.com/dopsujaypawar',
    secondaryLink: 'https://www.youtube.com/playlist?list=PLZpWegUIqz5CUNFvGxuDyrrW4XOw8fMhR',
    details: 'Cinematographer & Director of Photography with an acclaimed portfolio.',
  },
  {
    name: 'Shahnawaz Mosani',
    title: 'AD Film Editor',
    image: '/image/Star Alumni/shahnawaz-mosani.jpeg',
    link: 'https://www.imdb.com/name/nm5305933/',
    secondaryLink: 'https://vimeo.com/user16506706',
    details: 'Acclaimed ad film editor known for high-impact commercial work.',
  },
  {
    name: 'Khanjan Kishore Nath',
    title: 'Director · Writer · Producer',
    image: '/image/Star Alumni/Khanjan Kishor Nath.png',
    link: 'https://www.imdb.com/name/nm8534005/',
    details:
      'National Award winner — Rajat Kamal at 68th National Film Awards 2021 for Best Short Fiction "Kachichinithu".',
  },
  {
    name: 'Omkar Kharat',
    title: 'Director · Cinematographer · Editor',
    image: '/image/Star Alumni/Omkar Kharat.jpg',
    link: 'https://www.imdb.com/name/nm14485749/',
    details: 'Known for The Life Journey of a Forest Jewel, Naad and Gandhada Gudi.',
  },
  {
    name: 'Jayesh Malkapure',
    title: 'VFX Supervisor',
    image: '/image/Star Alumni/Jayesh Malkapure.jpeg',
    link: 'https://www.imdb.com/name/nm9753105/',
    details: 'Founder & VFX Supervisor at WOT Studios.',
  },
  {
    name: 'Rohan Kantak',
    title: 'Editor · Cinematographer',
    image: '/image/Star Alumni/Rohan Kantak.jpeg',
    link: 'https://www.imdb.com/name/nm7605337/',
    details: 'Founder & Creative Head of QRAZI Studio.',
  },
];

export const affiliationPartners: AffiliationPartner[] = [
  {
    src: '/image/affilations/ZEE_Media.png',
    alt: 'Zee Media Corporation Limited',
    label: 'Media Partner',
    sublabel: 'Zee Media Corporation Limited',
    labelColor: 'text-violet-700',
    imageScale: 'scale-[1.15]',
  },
  {
    src: '/image/affilations/Savitribai_Phule_Pune_University_Logo.png',
    alt: 'Savitribai Phule Pune University',
    label: 'University Partner',
    sublabel: 'Savitribai Phule Pune University',
    labelColor: 'text-amber-600',
    imageScale: 'scale-[0.95]',
  },
  {
    src: '/image/affilations/Medhavi.png',
    alt: 'Medhavi Skills University',
    label: 'University Partner',
    sublabel: 'Academic Excellence',
    labelColor: 'text-sky-600',
    imageScale: '',
  },
  {
    src: '/image/affilations/PA_Inamdar_University.png',
    alt: 'Dr. P. A. Inamdar University',
    label: 'University Partner',
    sublabel: 'Dr. P. A. Inamdar University',
    labelColor: 'text-blue-700',
    imageScale: '',
  },
  {
    src: '/image/affilations/Gedu_Logo_Extended_RGB.svg',
    alt: 'Gedu Global Education',
    label: 'Education Partner',
    sublabel: 'Global Education',
    labelColor: 'text-lime-700',
    imageScale: '',
  },
  {
    src: '/image/affilations/mkcl.svg',
    alt: 'MKCL',
    label: 'Knowledge Partner',
    sublabel: 'MKCL Certified',
    labelColor: 'text-orange-600',
    imageScale: '',
  },
  {
    src: '/image/affilations/skill_india.svg',
    alt: 'Skill India',
    label: 'Government Affiliation',
    sublabel: 'Skill Development',
    labelColor: 'text-orange-600',
    imageScale: 'brightness-90 contrast-125',
  },
  {
    src: '/image/affilations/wadhwani.svg',
    alt: 'Wadhwani Foundation',
    label: 'Skill Partner',
    sublabel: 'Wadhwani Foundation',
    labelColor: 'text-rose-700',
    imageScale: '',
  },
];
