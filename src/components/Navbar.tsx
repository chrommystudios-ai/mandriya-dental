import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { CLINIC_CONFIG } from '../data/config';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { IconArrowUpRight } from './PremiumIcons';

interface NavbarProps {
  onBookClick: () => void;
  onNavigate: (href: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBookClick, onNavigate }) => {
  const reducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(CLINIC_CONFIG.navLinks[0].href);
  const scrollSpyLockUntilRef = useRef(0);

  useEffect(() => {
    const updateActiveSection = () => {
      setScrolled(window.scrollY > 24);

      if (Date.now() < scrollSpyLockUntilRef.current) return;

      if (window.scrollY < 40) {
        setActiveSection('#home');
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection(CLINIC_CONFIG.navLinks[CLINIC_CONFIG.navLinks.length - 1].href);
        return;
      }

      const header = document.querySelector('header');
      const probeY = (header ? header.getBoundingClientRect().height : 80) + 120;

      let current: string = CLINIC_CONFIG.navLinks[0].href;
      for (const link of CLINIC_CONFIG.navLinks) {
        const section = document.querySelector(link.href);
        if (section && section.getBoundingClientRect().top <= probeY) {
          current = link.href;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    updateActiveSection();
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollSpyLockUntilRef.current = Date.now() + 900;
    setActiveSection(href);
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 pb-2 sm:px-5 sm:pt-4 sm:pb-3">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex w-full items-center justify-between rounded-full border px-3 py-2 sm:px-5 sm:py-2.5 transition-all duration-300 ${
          scrolled
            ? 'border-[#7CB342]/30 bg-white/95 shadow-[0_12px_36px_-10px_rgba(124,179,66,0.22)] backdrop-blur-xl'
            : 'border-white/80 bg-white/92 shadow-[0_8px_24px_-10px_rgba(46,79,22,0.12)] backdrop-blur-lg'
        }`}
      >
        {/* Left: Clinic Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="inline-flex items-center rounded-full pl-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CB342]"
          aria-label="Mandriya Dental Home"
        >
          <img
            src="/Mandriya-logo.webp"
            alt="Mandriya Dental — The Modern Dentistry"
            className="h-9 w-auto object-contain sm:h-11"
            loading="eager"
            decoding="async"
          />
        </a>

        {/* Center: Navigation Links (Desktop) */}
        <LayoutGroup id="desktop-nav">
          <ul className="hidden items-center gap-1 lg:flex">
            {CLINIC_CONFIG.navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <li key={link.href}>
                  <motion.a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CB342] ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-700 hover:bg-[#F1F8E9] hover:text-[#558B2F]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 32, mass: 0.85 }
                        }
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[#7CB342] shadow-[0_6px_16px_-6px_rgba(124,179,66,0.55)]"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </motion.a>
                </li>
              );
            })}
          </ul>
        </LayoutGroup>

        {/* Right: Book Appointment Pill Button + Mobile Menu Trigger */}
        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={onBookClick}
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#7CB342] py-1.5 pl-4 pr-1.5 text-xs font-semibold text-white shadow-[0_8px_20px_-6px_rgba(124,179,66,0.55)] transition-colors hover:bg-[#689F38] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CB342] focus-visible:ring-offset-2 sm:py-2 sm:pl-5 sm:pr-2 sm:text-sm"
          >
            <span>Book Appointment</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#7CB342] transition-transform duration-300 group-hover:rotate-45 sm:h-8 sm:w-8">
              <IconArrowUpRight className="h-4 w-4" />
            </span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-[#F1F8E9] hover:text-[#558B2F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CB342] lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu (positioned out of flow so opening/closing never shifts page scroll targets) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="absolute inset-x-3 top-full z-50 mt-1 overflow-hidden rounded-3xl border border-[#7CB342]/20 bg-white/96 p-4 shadow-2xl backdrop-blur-xl sm:inset-x-5 lg:hidden"
          >
            <LayoutGroup id="mobile-nav">
              <ul className="flex flex-col gap-1">
                {CLINIC_CONFIG.navLinks.map((link) => {
                  const isActive = activeSection === link.href;
                  return (
                    <li key={link.href}>
                      <motion.a
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                        aria-current={isActive ? 'location' : undefined}
                        className={`relative block rounded-2xl px-4 py-3 text-base font-medium transition-colors duration-200 ${
                          isActive
                            ? 'text-white'
                            : 'text-slate-800 hover:bg-[#F1F8E9] hover:text-[#558B2F]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="mobile-navbar-active-pill"
                            transition={
                              reducedMotion
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 420, damping: 32, mass: 0.85 }
                            }
                            aria-hidden="true"
                            className="absolute inset-0 rounded-2xl bg-[#7CB342] shadow-[0_6px_16px_-6px_rgba(124,179,66,0.45)]"
                          />
                        )}
                        <span className="relative z-10">{link.label}</span>
                      </motion.a>
                    </li>
                  );
                })}
              </ul>
            </LayoutGroup>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
