'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import CardNav from '@/components/ui/CardNav';
import { PhoneCallIcon } from '@/components/ui/phone-call-icon';
import { GetInButton } from '@/components/ui/GetInButton';
import { OPEN_CHATBOT_EVENT } from '@/components/portal/ChatbotEnquiry';
import { SocialIcon } from 'react-social-icons';
import { zicaCourses as LOCAL_ZICA, zimaCourses as LOCAL_ZIMA } from '@/lib/courses';
import { getMergedCourses } from '@/lib/websiteCms';

export default function Navbar() {
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const [hoveredBrand, setHoveredBrand] = useState<'zica' | 'zima' | 'degree' | null>(null);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isValueAdditionOpen, setIsValueAdditionOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null);
  const [zicaCourses, setZicaCourses] = useState(LOCAL_ZICA);
  const [zimaCourses, setZimaCourses] = useState(LOCAL_ZIMA);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    getMergedCourses()
      .then(({ zica, zima }) => {
        if (cancelled) return;
        setZicaCourses(zica);
        setZimaCourses(zima);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const navItems = [
    {
      label: "About",
      bgColor: "#f8fafc",
      textColor: "#0f172a",
      links: [
        { label: "About Us", href: "/about", ariaLabel: "About Us" },
        { label: "Faculty", href: "/about#team", ariaLabel: "Faculty" },
        { label: "Director", href: "/director", ariaLabel: "Director" },
        { label: "Alumni", href: "/alumni", ariaLabel: "Alumni" }
      ]
    },
    {
      label: "Courses",
      bgColor: "#eff6ff",
      textColor: "#1d4ed8",
      links: [
        { label: "ZICA Courses", href: "/courses?brand=zica", ariaLabel: "ZICA Courses" },
        { label: "ZIMA Courses", href: "/courses?brand=zima", ariaLabel: "ZIMA Courses" },
        { label: "B.Voc Graphics & Multimedia", href: "/courses/degree/bvoc-graphics-multimedia", ariaLabel: "B.Voc in Graphics & Multimedia" },
        { label: "B.Voc Animation", href: "/courses/degree/bvoc-animation", ariaLabel: "B.Voc in Animation" },
        { label: "B.Voc Animation & Visual Effects", href: "/courses/degree/bvoc-animation-visual-effects", ariaLabel: "B.Voc in Animation & Visual Effects" },
        { label: "All Courses", href: "/courses", ariaLabel: "All Courses" }
      ]
    },
    {
      label: "Explore",
      bgColor: "#fff7ed",
      textColor: "#c2410c",
      links: [
        { label: "Free Workshops", href: "/workshop", ariaLabel: "Free Saturday workshops" },
        { label: "Blog", href: "/blogs", ariaLabel: "Read our blogs" },
        { label: "Gallery", href: "/gallery", ariaLabel: "Gallery" },
        { label: "MKCL (Govt. Certification)", href: "https://klic.mkcl.org/klic-courses", ariaLabel: "MKCL Govt. Certification" },
        { label: "Bettercode (Technical Partner)", href: "https://bettercode.co.in/", ariaLabel: "Bettercode Technologies Pvt. Ltd. - Technical Partner" },
        { label: "AIGT (Technical Courses)", href: "https://aiglobtech.com/", ariaLabel: "AIGT Technical Courses" },
        { label: "Global Education (GEDU)", href: "https://gedu.global/", ariaLabel: "Global Education - GEDU Global" },
        { label: "NMIET (Engineering & Technology)", href: "https://www.nmiet.edu.in/", ariaLabel: "Nutan Maharashtra Institute of Engineering and Technology" },
        { label: "PA Inamdar University", href: "https://drpaiu.edu.in/", ariaLabel: "Dr. P. A. Inamdar University" },
        { label: "Wadhwani Foundation", href: "https://www.wadhwanifoundation.org/", ariaLabel: "Wadhwani Foundation" },
        { label: "Placement", href: "/#placement", ariaLabel: "Placement" },
        { label: "Get In", href: "https://wa.me/919028757041?text=Need%20to%20Know%20More%20about%20Courses", ariaLabel: "Contact admissions on WhatsApp" }
      ]
    }
  ];

  const scrollToHash = (hash: string) => {
    const id = hash.replace(/^#/, '');
    const el = document.getElementById(id);
    if (!el) return false;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `/#${id}`);
    setActiveSection(id);
    return true;
  };

  useEffect(() => {
    let ticking = false;
    const sections = ['home', 'about', 'courses', 'placement', 'blogs', 'admissions'];

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          setIsScrolled(scrollY > 20);

          const scrollPosition = scrollY + 200;

          for (const section of sections) {
            const element = document.getElementById(section);
            if (element) {
              const { offsetTop, offsetHeight } = element;
              if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                setActiveSection(section);
                break;
              }
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleHashScroll = () => {
      if (window.location.hash) {
        // Wait a tick for layout/dynamic sections
        requestAnimationFrame(() => scrollToHash(window.location.hash));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('hashchange', handleHashScroll);
    handleScroll();
    handleHashScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashScroll);
    };
  }, []);

  // Sync active section with pathname for separate pages
  useEffect(() => {
    if (pathname === '/') {
      // Home page is handled by scroll listener, but reset to home initially if at top
      if (typeof window !== 'undefined' && window.scrollY < 100) {
        setActiveSection('home');
      }
    } else if (pathname.startsWith('/blogs')) {
      setActiveSection('blogs');
    } else if (pathname.startsWith('/gallery')) {
      setActiveSection('gallery');
    } else if (pathname.startsWith('/about') || pathname.startsWith('/director') || pathname.startsWith('/alumni')) {
      setActiveSection('about');
    } else if (pathname.startsWith('/courses')) {
      setActiveSection('courses');
    } else if (pathname.startsWith('/workshop')) {
      setActiveSection('workshop');
    }
  }, [pathname]);

  // Close menu when clicking a link
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleNavLinkClick = (section: string) => {
    setActiveSection(section);
  };

  return (
    <>
      {/* Small Top Bar for Social Icons & Contact */}
      <div className="bg-slate-950 w-full border-b border-slate-900 relative z-50">
        <div className="max-w-[1580px] mx-auto px-4 sm:px-8 py-1.5 flex flex-col sm:flex-row justify-between items-center gap-2 relative">
          {/* Contact Info */}
          <div className="order-2 sm:order-1 flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3 text-[11px] sm:text-xs font-medium text-slate-300">
            <span className="text-slate-400">Contact Us:</span>
            <a href="tel:+919028757041" className="hover:text-orange-600 transition-colors font-semibold">+91 90287 57041</a>
            <span className="text-slate-700">|</span>
            <a href="tel:+919028757042" className="hover:text-orange-600 transition-colors font-semibold">+91 90287 57042</a>
          </div>

          {/* Admissions Open Announcement */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden lg:block">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-1 rounded-full flex items-center gap-2 text-[10px] font-extrabold text-white tracking-wider animate-pulse border border-white/10">
              <span className="text-xs">📢</span>
              <span>ADMISSIONS OPEN 2026-27</span>
            </div>
          </div>

          {/* Social Icons including WhatsApp */}
          <div className="order-1 sm:order-3 flex items-center gap-3">
            {[
              { id: 'wa', url: "https://wa.me/919028757041?text=Need%20to%20Know%20More%20about%20Courses" },
              { id: 'li', url: "https://www.linkedin.com/company/zee-institue-of-creative-media-arts-pimpri-chinchwad/" },
              { id: 'ig', url: "https://www.instagram.com/zicazima_pcmc/" },
              { id: 'fb', url: "https://www.facebook.com/zicazimapcmcpune/" },
              { id: 'yt', url: "https://www.youtube.com/@ZICAZIMAInstitutePCMCPune" }
            ].map((social) => (
              <div 
                key={social.id}
                onMouseEnter={() => setHoveredSocial(social.id)}
                onMouseLeave={() => setHoveredSocial(null)}
                className="transition-transform duration-200 hover:scale-110 flex items-center justify-center"
              >
                <SocialIcon 
                  url={social.url} 
                  style={{ height: 20, width: 20 }} 
                  bgColor={hoveredSocial === social.id ? '#ea580c' : 'rgba(255, 255, 255, 0.1)'}
                  fgColor={hoveredSocial === social.id ? '#ffffff' : '#94a3b8'}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop Navbar */}
      <nav className={`hidden xl:block sticky top-[var(--offers-strip-height,0px)] w-full z-50 transition-all duration-500 font-headline tracking-tight ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-xl py-2 shadow-xl shadow-slate-900/5' 
          : 'bg-white/80 backdrop-blur-md py-4 border-b border-white/10'
      }`}>

        <div className="max-w-[1580px] mx-auto px-3 xl:px-4 2xl:px-8 flex justify-between items-center gap-3 min-w-0">
          {/* Logos */}
          <div className="flex-shrink-0 flex items-center gap-0">
            <Link href="/" onClick={(e) => {
              if (pathname === '/') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }} className={`block relative transition-all duration-500 ${
              isScrolled ? 'h-[40px] w-[120px] xl:w-[140px] 2xl:h-[50px] 2xl:w-[160px]' : 'h-[48px] w-[140px] xl:h-[56px] xl:w-[168px] 2xl:h-[64px] 2xl:w-[200px]'
            }`}>
              <Image 
                src="/image/ZICA ZIMA PCMC LOGO.png" 
                alt="ZICA ZIMA PCMC" 
                fill
                sizes="(max-width: 768px) 160px, 200px"
                className="object-contain object-left"
                priority
              />
            </Link>

            {/* Zee Learn Logo */}
            <div className={`hidden xl:flex flex-col justify-center relative transition-all duration-500 ml-1 ${
              isScrolled ? 'h-[36px] w-[88px] 2xl:h-[40px] 2xl:w-[100px]' : 'h-[44px] w-[100px] 2xl:h-[50px] 2xl:w-[140px]'
            }`}>
              <span className="text-[8px] font-extrabold text-slate-400 uppercase tracking-[0.2em] mb-0">Backed by</span>
              <div className="relative w-full h-full -ml-1">
                <Image 
                  src="/image/zee learn.png"
                  alt="Zee Learn Logo"
                  fill
                  sizes="(max-width: 768px) 100px, 140px"
                  className="object-contain object-left"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden xl:flex items-center justify-center gap-2 xl:gap-2.5 2xl:gap-4 min-w-0 flex-1 px-2 whitespace-nowrap">
            <Link
              href="/"
              onClick={(e) => {
                setActiveSection('home');
                if (pathname === '/') {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className={`relative py-2 text-[12px] 2xl:text-sm font-bold tracking-wide 2xl:tracking-wider uppercase transition-all duration-300 group ${
                activeSection === 'home' ? 'text-orange-600' : 'text-slate-900 hover:text-blue-600'
              }`}
            >
              Home
              {activeSection === 'home' && (
                <motion.span 
                  layoutId="active-nav-underline"
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-600"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {activeSection !== 'home' && (
                <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 transition-all duration-300 group-hover:w-full bg-blue-600`} />
              )}
            </Link>

            {/* About Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsAboutOpen(true)}
              onMouseLeave={() => setIsAboutOpen(false)}
            >
              <button
                onClick={() => setActiveSection('about')}
                className={`flex items-center gap-1 py-2 text-[12px] 2xl:text-sm font-bold tracking-wide 2xl:tracking-wider uppercase transition-all duration-300 ${
                  activeSection === 'about' ? 'text-orange-600' : 'text-slate-900 group-hover:text-blue-600'
                }`}
              >
                About
                <svg className={`w-4 h-4 transition-transform duration-300 ${isAboutOpen ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                </svg>
                {activeSection === 'about' && (
                  <motion.span 
                    layoutId="active-nav-underline"
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-600"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {activeSection !== 'about' && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full" />
                )}
              </button>

              {/* About Mega Dropdown Menu */}
              <div className={`absolute top-full left-0 w-[360px] bg-white/95 backdrop-blur-xl rounded-xl shadow-[0_20px_70px_-15px_rgba(0,0,0,0.18)] border border-white/40 p-3 transition-all duration-500 origin-top-left overflow-hidden ${isAboutOpen ? 'opacity-100 scale-100 translate-y-0 visible' : 'hidden'}`}>
                  <div className="flex flex-col gap-1">
                    {[
                      { label: "About Us", desc: "Our journey and mission in creative education.", href: "/about", icon: "auto_awesome", gradient: "from-orange-500 via-orange-500 to-amber-500", glow: "group-hover/link:shadow-orange-500/40" },
                      { label: "Faculty", desc: "The creative minds behind our success.", href: "/about#team", icon: "diversity_3", gradient: "from-sky-500 via-sky-500 to-blue-600", glow: "group-hover/link:shadow-sky-500/40" },
                      { label: "Director", desc: "Leadership guiding the centre.", href: "/director", icon: "rocket_launch", gradient: "from-indigo-500 via-violet-500 to-purple-600", glow: "group-hover/link:shadow-indigo-500/40" },
                      { label: "Alumni", desc: "Graduate stories and achievements.", href: "/alumni", icon: "emoji_events", gradient: "from-amber-400 via-amber-500 to-yellow-500", glow: "group-hover/link:shadow-amber-500/40" }
                    ].map((item) => (
                      <Link key={item.label} href={item.href} className="group/link relative flex items-start gap-4 p-3 rounded-lg hover:bg-slate-50/80 transition-all duration-300">
                        <div className={`relative shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white shadow-[0_8px_20px_-6px_rgba(15,23,42,0.25)] ${item.glow} group-hover/link:scale-110 group-hover/link:shadow-lg transition-all duration-300`}>
                          <span className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover/link:opacity-100 transition-opacity duration-300" />
                          <span className="material-symbols-outlined text-[26px] relative drop-shadow-sm" style={{ fontVariationSettings: "'FILL' 1, 'wght' 500, 'GRAD' 0, 'opsz' 24" }}>{item.icon}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-black text-slate-950 group-hover/link:text-orange-600 transition-colors text-[15px] leading-tight mb-1">{item.label}</div>
                          <div className="text-[11px] text-slate-700 font-bold leading-snug uppercase tracking-widest opacity-80">{item.desc}</div>
                        </div>
                        <span className="material-symbols-outlined text-base text-slate-300 self-center opacity-0 -translate-x-1 group-hover/link:opacity-100 group-hover/link:translate-x-0 group-hover/link:text-orange-500 transition-all duration-300">arrow_forward</span>
                      </Link>
                    ))}
                  </div>
              </div>
            </div>

            {/* Courses Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => {
                setIsCoursesOpen(true);
                setHoveredBrand((prev) => prev || 'zica');
              }}
              onMouseLeave={() => setIsCoursesOpen(false)}
            >
              <Link
                href="/courses"
                onClick={() => {
                  setActiveSection('courses');
                  setIsCoursesOpen(false);
                }}
                className={`flex items-center gap-1 py-2 text-[12px] 2xl:text-sm font-bold tracking-wide 2xl:tracking-wider uppercase transition-all duration-300 ${
                  activeSection === 'courses' ? 'text-orange-600' : 'text-slate-900 group-hover:text-blue-600'
                }`}
              >
                Courses
                <svg className={`w-4 h-4 transition-transform duration-300 ${isCoursesOpen ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                </svg>
                {activeSection === 'courses' && (
                  <motion.span 
                    layoutId="active-nav-underline"
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-600"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {activeSection !== 'courses' && (
                  <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 transition-all duration-300 group-hover:w-full bg-blue-600`} />
                )}
              </Link>

              {/* Courses Mega Dropdown Menu */}
              <div 
                className={`absolute top-full left-0 w-[620px] max-w-[90vw] bg-white/95 backdrop-blur-xl rounded-xl shadow-[0_20px_70px_-15px_rgba(0,0,0,0.18)] border border-slate-200/80 p-3 transition-all duration-200 origin-top-left ${isCoursesOpen ? 'opacity-100 scale-100 translate-y-0 visible' : 'hidden'}`}
              >
                <div className="grid grid-cols-[210px_1fr] gap-3">
                  {/* Left: Brand Tabs */}
                  <div className="space-y-1.5 border-r border-slate-100 pr-3">
                    <Link
                      href="/courses?brand=zica"
                      onMouseEnter={() => setHoveredBrand('zica')}
                      onClick={() => setIsCoursesOpen(false)}
                      className={`flex items-center gap-3 p-2.5 rounded-lg transition-all duration-200 border ${
                        (hoveredBrand || 'zica') === 'zica'
                          ? 'bg-orange-50 border-orange-200'
                          : 'bg-transparent border-transparent hover:bg-slate-50'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200 ${
                        (hoveredBrand || 'zica') === 'zica' ? 'bg-orange-600 shadow-md shadow-orange-600/20' : 'bg-white shadow-sm border border-slate-100'
                      }`}>
                        <div className="relative w-7 h-7">
                          <Image src="/image/zica_logo.png" alt="ZICA" fill sizes="28px" className="object-contain" />
                        </div>
                      </div>
                      <div className="min-w-0">
                        <div className={`font-black text-sm tracking-tight ${(hoveredBrand || 'zica') === 'zica' ? 'text-orange-600' : 'text-slate-900'}`}>ZICA</div>
                        <div className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Digital Arts</div>
                      </div>
                    </Link>

                    <Link
                      href="/courses?brand=zima"
                      onMouseEnter={() => setHoveredBrand('zima')}
                      onClick={() => setIsCoursesOpen(false)}
                      className={`flex items-center gap-3 p-2.5 rounded-lg transition-all duration-200 border ${
                        hoveredBrand === 'zima'
                          ? 'bg-blue-50 border-blue-200'
                          : 'bg-transparent border-transparent hover:bg-slate-50'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200 ${
                        hoveredBrand === 'zima' ? 'bg-blue-700 shadow-md shadow-blue-700/20' : 'bg-white shadow-sm border border-slate-100'
                      }`}>
                        <div className="relative w-7 h-7">
                          <Image src="/image/zima_logo.png" alt="ZIMA" fill sizes="28px" className="object-contain" />
                        </div>
                      </div>
                      <div className="min-w-0">
                        <div className={`font-black text-sm tracking-tight ${hoveredBrand === 'zima' ? 'text-blue-700' : 'text-slate-900'}`}>ZIMA</div>
                        <div className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Film &amp; Media</div>
                      </div>
                    </Link>

                    <Link
                      href="/courses?brand=degree"
                      onMouseEnter={() => setHoveredBrand('degree')}
                      onClick={() => setIsCoursesOpen(false)}
                      className={`flex items-center gap-3 p-2.5 rounded-lg transition-all duration-200 border ${
                        hoveredBrand === 'degree'
                          ? 'bg-emerald-50 border-emerald-200'
                          : 'bg-transparent border-transparent hover:bg-slate-50'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200 ${
                        hoveredBrand === 'degree' ? 'bg-emerald-600 shadow-md shadow-emerald-600/20' : 'bg-white shadow-sm border border-slate-200'
                      }`}>
                        <span className={`material-symbols-outlined text-[22px] ${
                          hoveredBrand === 'degree' ? 'text-white' : 'text-emerald-600'
                        }`}>school</span>
                      </div>
                      <div className="min-w-0">
                        <div className={`font-black text-sm tracking-tight ${hoveredBrand === 'degree' ? 'text-emerald-700' : 'text-slate-900'}`}>Degree Courses</div>
                        <div className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">B.Voc Programs</div>
                      </div>
                    </Link>
                  </div>

                  {/* Right: Active Brand Courses */}
                  <div className="flex flex-col justify-between max-h-[60vh] overflow-y-auto pr-1">
                    {(hoveredBrand || 'zica') === 'zica' && (
                      <>
                        <div className="flex flex-col">
                          {zicaCourses.slice(0, 8).map((course) => (
                            <Link
                              key={course.id}
                              href={`/courses/${course.id}`}
                              onClick={() => setIsCoursesOpen(false)}
                              className="py-1.5 px-2.5 rounded-md text-[13px] text-slate-800 font-bold hover:text-orange-600 hover:bg-orange-50/70 transition-colors"
                            >
                              {course.name}
                            </Link>
                          ))}
                        </div>
                        <Link
                          href="/courses?brand=zica"
                          onClick={() => setIsCoursesOpen(false)}
                          className="mt-2 pt-2 border-t border-slate-100 inline-flex items-center gap-1 px-2.5 text-xs font-black text-orange-600 hover:text-orange-700"
                        >
                          Explore All ZICA Courses →
                        </Link>
                      </>
                    )}

                    {hoveredBrand === 'zima' && (
                      <>
                        <div className="flex flex-col">
                          {zimaCourses.slice(0, 8).map((course) => (
                            <Link
                              key={course.id}
                              href={`/courses/${course.id}`}
                              onClick={() => setIsCoursesOpen(false)}
                              className="py-1.5 px-2.5 rounded-md text-[13px] text-slate-800 font-bold hover:text-blue-700 hover:bg-blue-50/70 transition-colors"
                            >
                              {course.name}
                            </Link>
                          ))}
                        </div>
                        <Link
                          href="/courses?brand=zima"
                          onClick={() => setIsCoursesOpen(false)}
                          className="mt-2 pt-2 border-t border-slate-100 inline-flex items-center gap-1 px-2.5 text-xs font-black text-blue-700 hover:text-blue-800"
                        >
                          Explore All ZIMA Courses →
                        </Link>
                      </>
                    )}

                    {hoveredBrand === 'degree' && (
                      <>
                        <div className="flex flex-col">
                          {[
                            { name: "B.Voc in Graphics & Multimedia", href: "/courses/degree/bvoc-graphics-multimedia" },
                            { name: "B.Voc in Animation", href: "/courses/degree/bvoc-animation" },
                            { name: "B.Voc in Animation & Visual Effects", href: "/courses/degree/bvoc-animation-visual-effects" },
                          ].map((course) => (
                            <Link
                              key={course.name}
                              href={course.href}
                              onClick={() => setIsCoursesOpen(false)}
                              className="py-1.5 px-2.5 rounded-md text-[13px] text-slate-800 font-bold hover:text-emerald-700 hover:bg-emerald-50/70 transition-colors"
                            >
                              {course.name}
                            </Link>
                          ))}
                        </div>
                        <Link
                          href="/courses?brand=degree"
                          onClick={() => setIsCoursesOpen(false)}
                          className="mt-2 pt-2 border-t border-slate-100 inline-flex items-center gap-1 px-2.5 text-xs font-black text-emerald-700 hover:text-emerald-800"
                        >
                          Explore All Degree Courses →
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              </div>

            </div>

            <Link
              href="/workshop"
              onClick={() => setActiveSection('workshop')}
              className={`relative py-2 text-[12px] 2xl:text-sm font-bold tracking-wide 2xl:tracking-wider uppercase transition-all duration-300 group ${
                activeSection === 'workshop' ? 'text-orange-600' : 'text-slate-900 hover:text-blue-600'
              }`}
            >
              Workshops
              {activeSection === 'workshop' && (
                <motion.span 
                  layoutId="active-nav-underline"
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-600"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {activeSection !== 'workshop' && (
                <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 transition-all duration-300 group-hover:w-full bg-blue-600`} />
              )}
            </Link>

            <Link
              href="/#placement"
              onClick={(e) => {
                setActiveSection('placement');
                if (pathname === '/' || pathname === '') {
                  e.preventDefault();
                  scrollToHash('placement');
                }
              }}
              className={`relative py-2 text-[12px] 2xl:text-sm font-bold tracking-wide 2xl:tracking-wider uppercase transition-all duration-300 group ${
                activeSection === 'placement' ? 'text-orange-600' : 'text-slate-900 hover:text-blue-600'
              }`}
            >
              Placement
              {activeSection === 'placement' && (
                <motion.span
                  layoutId="active-nav-underline"
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-600"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {activeSection !== 'placement' && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 transition-all duration-300 group-hover:w-full bg-blue-600" />
              )}
            </Link>

            <Link
              href="/blogs"
              onClick={() => setActiveSection('blogs')}
              className={`relative py-2 text-[12px] 2xl:text-sm font-bold tracking-wide 2xl:tracking-wider uppercase transition-all duration-300 group ${
                activeSection === 'blogs' ? 'text-orange-600' : 'text-slate-900 hover:text-blue-600'
              }`}
            >
              Blog
              {activeSection === 'blogs' && (
                <motion.span
                  layoutId="active-nav-underline"
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-600"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {activeSection !== 'blogs' && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 transition-all duration-300 group-hover:w-full bg-blue-600" />
              )}
            </Link>

            <Link
              href="/gallery"
              onClick={() => setActiveSection('gallery')}
              className={`relative py-2 text-[12px] 2xl:text-sm font-bold tracking-wide 2xl:tracking-wider uppercase transition-all duration-300 group ${
                activeSection === 'gallery' ? 'text-orange-600' : 'text-slate-900 hover:text-blue-600'
              }`}
            >
              Gallery
              {activeSection === 'gallery' && (
                <motion.span
                  layoutId="active-nav-underline"
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-600"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {activeSection !== 'gallery' && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 transition-all duration-300 group-hover:w-full bg-blue-600" />
              )}
            </Link>

            <div
              className="relative group"
              onMouseEnter={() => setIsValueAdditionOpen(true)}
              onMouseLeave={() => setIsValueAdditionOpen(false)}
            >
              <button
                type="button"
                aria-expanded={isValueAdditionOpen}
                aria-haspopup="true"
                onClick={() => setIsValueAdditionOpen(true)}
                className={`relative flex items-center gap-1 py-2 text-[12px] 2xl:text-sm font-bold tracking-wide 2xl:tracking-wider uppercase transition-all duration-300 ${
                  isValueAdditionOpen ? 'text-orange-600' : 'text-slate-900 group-hover:text-blue-600'
                }`}
              >
                Value Addition
                <svg className={`w-3.5 h-3.5 transition-transform duration-300 ${isValueAdditionOpen ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                </svg>
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full" />
              </button>
              <div className={`absolute top-full right-0 mt-2 w-[280px] bg-white rounded-xl shadow-[0_20px_70px_-15px_rgba(0,0,0,0.18)] border border-slate-100 p-2 transition-all duration-300 origin-top-right ${isValueAdditionOpen ? 'opacity-100 scale-100 translate-y-0 visible' : 'hidden'} z-50`}>
                {[
                  { href: "https://klic.mkcl.org/klic-courses", label: "MKCL", desc: "Govt. Certification" },
                  { href: "https://bettercode.co.in/", label: "Bettercode", desc: "Technical Partner", ariaLabel: "Bettercode Technologies Pvt. Ltd. - Technical Partner" },
                  { href: "https://aiglobtech.com/", label: "AIGT", desc: "Technical Courses" },
                  { href: "https://gedu.global/", label: "Global Education", desc: "GEDU Global", ariaLabel: "Global Education - GEDU Global" },
                  { href: "https://www.nmiet.edu.in/", label: "NMIET", desc: "Engineering & Technology", ariaLabel: "Nutan Maharashtra Institute of Engineering and Technology" },
                  { href: "https://drpaiu.edu.in/", label: "PA Inamdar University", desc: "Academic partner", ariaLabel: "Dr. P. A. Inamdar University" },
                  { href: "https://www.wadhwanifoundation.org/", label: "Wadhwani Foundation", desc: "Skill partner", ariaLabel: "Wadhwani Foundation" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.ariaLabel}
                    onClick={() => setIsValueAdditionOpen(false)}
                    className="block px-3 py-2.5 hover:bg-slate-50 rounded-lg"
                  >
                    <span className="block text-[13px] font-black text-slate-800">{item.label}</span>
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mt-0.5">{item.desc}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* CTA: Enquiry opens the student form; Get In is call / WhatsApp */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_CHATBOT_EVENT))}
              className="hidden sm:flex items-center gap-2 border-2 border-orange-500 text-orange-600 bg-white px-3 2xl:px-4 py-2 rounded-full font-extrabold text-sm shadow-lg hover:bg-orange-50 transition-all active:scale-95 duration-200"
              aria-label="Open enquiry form to send your enquiry"
            >
              Enquiry
            </button>
            <GetInButton
              className="hidden sm:flex items-center gap-2 kinetic-gradient text-on-primary px-3 2xl:px-4 py-2 rounded-full font-extrabold text-sm shadow-lg hover:shadow-orange-500/30 transition-all active:scale-95 duration-200 group"
              iconSize={20}
            />
          </div>
        </div>
      </nav>

      {/* Mobile CardNav - Only visible on small screens */}
      <div className="xl:hidden sticky top-[var(--offers-strip-height,0px)] w-full z-50">
        <CardNav
          logo="/image/ZICA ZIMA PCMC LOGO.png"
          logoAlt="ZICA ZIMA PCMC"
          items={navItems}
          quickLinks={[
            { label: 'Workshops', href: '/workshop', ariaLabel: 'Free Saturday workshops' },
            { label: 'Gallery', href: '/gallery', ariaLabel: 'Gallery' },
          ]}
          baseColor={isScrolled ? "rgba(255, 255, 255, 0.95)" : "rgba(255, 255, 255, 0.85)"}
          menuColor="#000"
          buttonBgColor="#f97316"
          buttonTextColor="#fff"
          ease="power3.out"
          className={isScrolled ? 'shadow-lg' : ''}
        />
      </div>
    </>
  );
}

