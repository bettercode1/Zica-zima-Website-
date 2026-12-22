'use client';

import { useEffect, useRef, useState } from 'react';
import { IconArrowUpRight, IconChevronDown } from '@tabler/icons-react';
import Image from 'next/image';
import { SocialIcon } from 'react-social-icons';
import Link from 'next/link';
import { GetInButton } from '@/components/ui/GetInButton';
import { OPEN_CHATBOT_EVENT } from '@/components/portal/ChatbotEnquiry';
import './CardNav.css';

interface NavLink {
  label: string;
  ariaLabel?: string;
  href?: string;
}

interface NavItem {
  label: string;
  bgColor: string;
  textColor: string;
  links: NavLink[];
}

interface CardNavProps {
  logo: string;
  logoAlt?: string;
  items: NavItem[];
  quickLinks?: NavLink[];
  className?: string;
  ease?: string;
  baseColor?: string;
  menuColor?: string;
  buttonBgColor?: string;
  buttonTextColor?: string;
}

const SOCIALS = [
  { id: 'wa', url: 'https://wa.me/919028757041?text=Need%20to%20Know%20More%20about%20Courses' },
  { id: 'li', url: 'https://www.linkedin.com/company/zee-institue-of-creative-media-arts-pimpri-chinchwad/' },
  { id: 'ig', url: 'https://www.instagram.com/zicazima_pcmc/' },
  { id: 'fb', url: 'https://www.facebook.com/zicazimapcmcpune/' },
  { id: 'yt', url: 'https://www.youtube.com/@ZICAZIMAInstitutePCMCPune' },
] as const;

function isExternalHref(href?: string) {
  return Boolean(href && (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('tel:')));
}

const CardNav = ({
  logo,
  logoAlt = 'Logo',
  items,
  quickLinks = [],
  className = '',
  baseColor = '#fff',
  menuColor,
}: CardNavProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [openGroup, setOpenGroup] = useState(items[0]?.label ?? '');
  const menuContentRef = useRef<HTMLDivElement>(null);

  const closeMenu = () => setIsExpanded(false);

  const toggleMenu = () => {
    setIsExpanded((current) => {
      const next = !current;
      if (next) {
      setOpenGroup(items[0]?.label ?? '');
      requestAnimationFrame(() => {
        if (menuContentRef.current) menuContentRef.current.scrollTop = 0;
      });
    }
      return next;
    });
  };

  const openEnquiry = () => {
    closeMenu();
    window.dispatchEvent(new Event(OPEN_CHATBOT_EVENT));
  };

  useEffect(() => {
    if (!isExpanded) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('nav-menu-open');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove('nav-menu-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isExpanded]);

  return (
    <div className={`card-nav-container ${className}`}>
      <nav className={`card-nav ${isExpanded ? 'open' : ''}`}>
        <div className="card-nav-top">
          <div className="logo-container flex items-center gap-1 sm:gap-4">
            <Link
              href="/"
              onClick={(e) => {
                closeMenu();
                if (window.location.pathname === '/') {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="relative w-[100px] h-8 xs:w-32 xs:h-10 sm:w-48 sm:h-14 lg:w-56 lg:h-16 flex-shrink-0 cursor-pointer"
            >
              <Image
                src={logo}
                alt={logoAlt}
                fill
                sizes="(max-width: 640px) 150px, 350px"
                className="object-contain"
              />
            </Link>
            <div className="hidden sm:flex flex-col justify-center relative w-12 h-5 xs:w-20 xs:h-8 sm:w-32 sm:h-10 lg:w-40 lg:h-12 flex-shrink-0">
              <span className="text-[5px] xs:text-[6px] sm:text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0 leading-none">
                Backed by
              </span>
              <div className="relative w-full h-full -mt-0.5">
                <Image
                  src="/image/zee learn.png"
                  alt="Zee Learn Logo"
                  fill
                  sizes="(max-width: 475px) 80px, 200px"
                  className="object-contain object-left"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 order-2 ml-auto mr-1">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href ?? '#'}
                aria-label={link.ariaLabel ?? link.label}
                className="hidden lg:inline-flex items-center px-2 py-1.5 sm:px-3 sm:py-2 rounded-full text-[10px] xs:text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 hover:text-orange-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={openEnquiry}
              className="flex items-center gap-1 kinetic-gradient text-on-primary px-2.5 py-1.5 xs:px-4 xs:py-2 rounded-full font-bold shadow-lg transition-all active:scale-95 duration-200 text-[10px] xs:text-xs sm:text-sm"
              aria-label="Open enquiry form to send your enquiry"
            >
              <span className="hidden xs:inline">Enquiry Now</span>
              <span className="inline xs:hidden">Enquiry</span>
            </button>
            <GetInButton
              showSplitLabels
              iconSize={12}
              className="flex items-center gap-1 border border-orange-500 text-orange-600 bg-white px-2.5 py-1.5 xs:px-3 xs:py-2 rounded-full font-bold transition-all active:scale-95 duration-200 text-[10px] xs:text-xs sm:text-sm"
            />
          </div>

          <button
            type="button"
            className={`hamburger-menu order-3 ${isExpanded ? 'open' : ''}`}
            onClick={toggleMenu}
            aria-label={isExpanded ? 'Close menu' : 'Open menu'}
            aria-expanded={isExpanded}
            style={{ color: menuColor || '#000' }}
          >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>
        </div>

        <div ref={menuContentRef} className="card-nav-content" aria-hidden={!isExpanded}>
          <div className="nav-menu-intro">
            <p className="nav-menu-kicker">Navigate</p>
            <h2 className="nav-menu-title">Where do you want to go?</h2>
            <div className="nav-menu-actions">
              <button type="button" className="nav-menu-action nav-menu-action-primary" onClick={openEnquiry}>
                Send enquiry
              </button>
              <a className="nav-menu-action" href="tel:+919028757041" onClick={closeMenu}>
                Call us
              </a>
              <a
                className="nav-menu-action"
                href="https://wa.me/919028757041?text=Need%20to%20Know%20More%20about%20Courses"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="nav-menu-groups">
            {(items || []).map((item) => {
              const expanded = openGroup === item.label;
              return (
                <section key={item.label} className={`nav-group ${expanded ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="nav-group-toggle"
                    aria-expanded={expanded}
                    onClick={() => setOpenGroup(expanded ? '' : item.label)}
                  >
                    <span>{item.label}</span>
                    <IconChevronDown className="nav-group-chevron" aria-hidden="true" />
                  </button>
                  {expanded ? (
                    <div className="nav-group-links">
                      {item.links?.map((lnk) => {
                        const href = lnk.href ?? '#';
                        const content = (
                          <>
                            <span>{lnk.label}</span>
                            <IconArrowUpRight className="nav-card-link-icon" aria-hidden="true" />
                          </>
                        );
                        if (isExternalHref(href)) {
                          return (
                            <a
                              key={lnk.label}
                              className="nav-group-link"
                              href={href}
                              aria-label={lnk.ariaLabel}
                              target={href.startsWith('http') ? '_blank' : undefined}
                              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                              onClick={closeMenu}
                            >
                              {content}
                            </a>
                          );
                        }
                        return (
                          <Link
                            key={lnk.label}
                            className="nav-group-link"
                            href={href}
                            aria-label={lnk.ariaLabel}
                            onClick={closeMenu}
                          >
                            {content}
                          </Link>
                        );
                      })}
                    </div>
                  ) : null}
                </section>
              );
            })}
          </div>

          <section className="nav-contact-card">
            <p className="nav-menu-kicker">Contact</p>
            <h3 className="nav-contact-title">Talk to admissions</h3>
            <a href="tel:+919028757041" className="nav-contact-phone" onClick={closeMenu}>
              +91 90287 57041
            </a>
            <a href="tel:+919028757042" className="nav-contact-phone" onClick={closeMenu}>
              +91 90287 57042
            </a>
            <div className="nav-contact-socials">
              {SOCIALS.map((social) => (
                <SocialIcon
                  key={social.id}
                  url={social.url}
                  style={{ height: 32, width: 32 }}
                  bgColor="rgba(255, 255, 255, 0.12)"
                  fgColor="#ffffff"
                />
              ))}
            </div>
          </section>
        </div>
      </nav>
    </div>
  );
};

export default CardNav;
