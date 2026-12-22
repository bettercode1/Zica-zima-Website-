export interface StudioTrack {
  step: string;
  title: string;
  outcome: string;
  tools: string[];
  href: string;
}

export interface CampusStat {
  value: number;
  suffix?: string;
  label: string;
}

export interface ShowcaseCharacter {
  src: string;
  title: string;
  style: string;
  tools: string[];
  alt: string;
}

export interface ShowcaseGame {
  src: string;
  title: string;
  genre: string;
  role: string;
  tools: string[];
  alt: string;
}

export const STUDIO_TRACKS: StudioTrack[] = [
  {
    step: '01',
    title: '3D Animation & Character Art',
    outcome: 'Sculpt, rig, and animate characters for films, series, and commercials.',
    tools: ['Maya', 'ZBrush', 'Blender'],
    href: '/courses?brand=zica',
  },
  {
    step: '02',
    title: 'VFX & Compositing',
    outcome: 'Build photorealistic effects, rotoscoping, matchmoving, and CGI shots.',
    tools: ['Nuke', 'Houdini', 'After Effects'],
    href: '/courses?brand=zica',
  },
  {
    step: '03',
    title: 'Game Art & Environments',
    outcome: 'Design playable worlds, props, lighting, and real-time game assets.',
    tools: ['Unreal Engine', 'Unity', 'Substance'],
    href: '/courses?brand=zica',
  },
  {
    step: '04',
    title: 'Filmmaking & Post-Production',
    outcome: 'Direct, shoot, edit, and grade cinema-ready stories at the studio.',
    tools: ['Premiere Pro', 'DaVinci', 'Sound Design'],
    href: '/courses?brand=zima',
  },
];

export const CAMPUS_STATS: CampusStat[] = [
  { value: 58, label: 'Studio programmes' },
  { value: 3, label: 'B.Voc degrees' },
  { value: 25, label: 'Saturday demo seats' },
  { value: 2, suffix: ' hr', label: 'Free demo class' },
];

export const CHARACTERS: ShowcaseCharacter[] = [
  {
    src: '/image/showcase/anim-explorer.jpg',
    title: 'Feature-film Hero',
    style: '3D feature animation',
    tools: ['Maya', 'ZBrush', 'Arnold'],
    alt: 'Original 3D animated girl explorer character in feature-film style',
  },
  {
    src: '/image/showcase/anim-comic-hero.jpg',
    title: 'Comic-verse Rider',
    style: 'Stylised 2D/3D hybrid',
    tools: ['Blender', 'Photoshop', 'After Effects'],
    alt: 'Original comic-book style hero riding a hoverboard over a neon city',
  },
  {
    src: '/image/showcase/anim-myth-hero.jpg',
    title: 'Mythic Warrior',
    style: 'Indian mythology 3D',
    tools: ['Maya', 'Substance Painter', 'Nuke'],
    alt: 'Original Indian mythological warrior prince holding a glowing bow',
  },
  {
    src: '/image/showcase/anim-anime-hero.jpg',
    title: 'Anime Swordsman',
    style: 'Anime cel-shading',
    tools: ['Toon Boom', 'Clip Studio', 'After Effects'],
    alt: 'Original anime swordsman with a glowing blue blade among cherry blossoms',
  },
  {
    src: '/image/showcase/char-hero-animator.jpg',
    title: 'Studio Animator',
    style: '3D character animation',
    tools: ['Maya', 'Arnold'],
    alt: 'Original 3D animated studio animator character',
  },
  {
    src: '/image/showcase/char-creature.jpg',
    title: 'Creature Design',
    style: 'Creature & concept art',
    tools: ['ZBrush', 'Photoshop'],
    alt: 'Original fantasy creature character',
  },
  {
    src: '/image/showcase/char-robot.jpg',
    title: 'Sci-fi Robot',
    style: 'Hard-surface modelling',
    tools: ['Blender', 'Substance Painter'],
    alt: 'Original sci-fi robot character',
  },
  {
    src: '/image/showcase/char-teen-hero.jpg',
    title: '2D Hero',
    style: '2D character animation',
    tools: ['Toon Boom', 'Animate'],
    alt: 'Original 2D animated teenage hero character',
  },
];

export const GAMES: ShowcaseGame[] = [
  {
    src: '/image/showcase/game-open-world.jpg',
    title: 'Open-world Adventure',
    genre: 'Action RPG',
    role: 'Environment artist',
    tools: ['Unreal Engine', 'Maya', 'SpeedTree'],
    alt: 'Original open-world fantasy valley with floating islands and a lone hero',
  },
  {
    src: '/image/showcase/game-battle-royale.jpg',
    title: 'Battle Royale',
    genre: 'Multiplayer shooter',
    role: 'Character & prop artist',
    tools: ['Blender', 'Substance Painter', 'Unity'],
    alt: 'Original battle royale squad parachuting onto a tropical island',
  },
  {
    src: '/image/showcase/game-rpg.jpg',
    title: 'Dragon Siege',
    genre: 'Fantasy RPG',
    role: 'Concept & VFX artist',
    tools: ['Photoshop', 'Houdini', 'Unreal Engine'],
    alt: 'Original fantasy RPG knight and mage facing a dragon in a burning castle',
  },
  {
    src: '/image/showcase/game-racing.jpg',
    title: 'Neon Racing',
    genre: 'Arcade racing',
    role: 'Vehicle & lighting artist',
    tools: ['3ds Max', 'Unreal Engine'],
    alt: 'Original cyberpunk sports car drifting through a rainy neon city',
  },
  {
    src: '/image/showcase/game-scifi-city.jpg',
    title: 'Sci-fi City',
    genre: 'Sci-fi action',
    role: 'Level designer',
    tools: ['Unreal Engine', 'Blender'],
    alt: 'Original sci-fi city game key art',
  },
  {
    src: '/image/showcase/game-fantasy-world.jpg',
    title: 'Fantasy World',
    genre: 'Adventure',
    role: 'World builder',
    tools: ['Unity', 'Maya'],
    alt: 'Original fantasy game world key art',
  },
];
