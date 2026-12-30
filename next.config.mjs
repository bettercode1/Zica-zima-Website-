const OLD_DUPLICATE_BLOG_SLUGS = [
  'how-to-build-a-professional-animation-showreel-skills-projects-and-portfolio-tips',
  'best-animation-institute-in-pune-and-pcmc-courses-skills-career-opportunities',
  'digital-marketing-course-after-12th-skills-career-opportunities-fees-and-future-scope',
  'top-career-opportunities-in-3d-animation-after-12th',
  'how-to-become-a-3d-animator-in-india-skills-courses-career-opportunities',
  'video-editing-course-in-pune-skills-software-career-opportunities-and-future-scope',
  'game-art-vs-game-design-whats-the-difference-skills-required-career-opportunities-in-2026',
  'technical-seo-skills-2026',
  'vfx-career-in-india-job-roles-skills-software-future-scope',
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: 'export',
  // Each deploy builds into a new folder, then points .next-current at it.
  // The running app writes cache files as root, so deploys must not delete the old folder.
  distDir: process.env.NEXT_BUILD_DIR || '.next-current',
  trailingSlash: true,
  compress: true,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: '/courses/degree/bvoc-animation-graphic-design',
        destination: '/courses/degree/bvoc-animation',
        permanent: true,
      },
      // Old duplicate addresses that Google still crawls and reports as 404.
      { source: '/blogs-1', destination: '/blogs/', permanent: true },
      ...OLD_DUPLICATE_BLOG_SLUGS.map((slug) => ({
        source: `/blogs/${slug}-2`,
        destination: `/blogs/${slug}/`,
        permanent: true,
      })),
    ];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    qualities: [55, 60, 70, 75],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.googleusercontent.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'ui-avatars.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.firebasestorage.app',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'zica-zima-crm.firebasestorage.app',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'zica-zima-testing.firebasestorage.app',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'ik.imagekit.io',
        pathname: '/**',
      },
    ],
  },
  experimental: {
    // Put the page CSS inside the HTML, so the browser does not wait for
    // separate CSS files before it can paint (big win on HTTP/1.1 + mobile).
    inlineCss: true,
    optimizePackageImports: [
      'lucide-react',
      'react-icons',
      '@tabler/icons-react',
      'framer-motion',
      'firebase/firestore',
      'firebase/app',
    ],
  },
}

export default nextConfig
