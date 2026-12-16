import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { CLINIC_CONFIG } from '../data/config';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { IconArrowUpRight } from './PremiumIcons';
export const Navbar = ({ onBookClick, onNavigate, preloaderPhase = 'done', }) => {
    const reducedMotion = useReducedMotion();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeSection, setActiveSection] = useState(CLINIC_CONFIG.navLinks[0].href);
    const scrollSpyLockUntilRef = useRef(0);
    useEffect(() => {
        const updateActiveSection = () => {
            setScrolled(window.scrollY > 24);
            if (Date.now() < scrollSpyLockUntilRef.current)
                return;
            if (window.scrollY < 40) {
                setActiveSection('#home');
                return;
            }
            const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
            if (nearBottom) {
                setActiveSection(CLINIC_CONFIG.navLinks[CLINIC_CONFIG.navLinks.length - 1].href);
                return;
            }
            const header = document.querySelector('header');
            const probeY = (header ? header.getBoundingClientRect().height : 80) + 120;
            let current = CLINIC_CONFIG.navLinks[0].href;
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
    const handleNavClick = (e, href) => {
        e.preventDefault();
        scrollSpyLockUntilRef.current = Date.now() + 900;
        setActiveSection(href);
        setMobileOpen(false);
        onNavigate(href);
    };
    const isPreloading = preloaderPhase !== 'done';
    const showBarShell = preloaderPhase !== 'counting';
    const showNavContent = preloaderPhase === 'landed' || preloaderPhase === 'done';
    return (_jsxs("header", { className: `sticky top-0 w-full px-3 pt-3 pb-2 sm:px-5 sm:pt-4 sm:pb-3 ${isPreloading ? 'z-[100]' : 'z-50'}`, children: [_jsxs(motion.nav, { "aria-label": "Primary navigation", initial: false, animate: reducedMotion || !isPreloading
                    ? { y: 0, opacity: 1 }
                    : showBarShell
                        ? { y: 0, opacity: 1 }
                        : { y: '-135%', opacity: 0 }, transition: reducedMotion || !isPreloading
                    ? { duration: 0 }
                    : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }, className: `mx-auto flex w-full items-center justify-between rounded-full border px-3 py-2 sm:px-5 sm:py-2.5 transition-colors duration-300 ${scrolled
                    ? 'border-[#7CB342]/30 bg-white/95 shadow-[0_12px_36px_-10px_rgba(124,179,66,0.22)] backdrop-blur-xl'
                    : 'border-white/80 bg-white/92 shadow-[0_8px_24px_-10px_rgba(46,79,22,0.12)] backdrop-blur-lg'}`, children: [_jsx(motion.a, { href: "#home", onClick: (e) => handleNavClick(e, '#home'), initial: false, animate: reducedMotion || preloaderPhase === 'done'
                            ? { opacity: 1 }
                            : showNavContent
                                ? { opacity: 1 }
                                : { opacity: 0 }, transition: reducedMotion || preloaderPhase === 'done'
                            ? { duration: 0 }
                            : { duration: 0.06, ease: 'linear' }, className: "inline-flex items-center rounded-full pl-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CB342]", "aria-label": "Mandriya Dental Home", children: _jsx("img", { "data-navbar-logo": true, src: "/Mandriya-logo.webp", alt: "Mandriya Dental \u2014 The Modern Dentistry", width: 600, height: 200, className: "h-9 w-auto object-contain sm:h-11", loading: "eager", decoding: "async" }) }), _jsx(LayoutGroup, { id: "desktop-nav", children: _jsx(motion.ul, { initial: false, animate: reducedMotion || preloaderPhase === 'done'
                                ? { opacity: 1, y: 0 }
                                : showNavContent
                                    ? { opacity: 1, y: 0 }
                                    : { opacity: 0, y: 6 }, transition: reducedMotion || preloaderPhase === 'done'
                                ? { duration: 0 }
                                : { duration: 0.32, delay: 0.08, ease: [0.22, 1, 0.36, 1] }, className: "hidden items-center gap-1 lg:flex", children: CLINIC_CONFIG.navLinks.map((link) => {
                                const isActive = activeSection === link.href;
                                return (_jsx("li", { children: _jsxs(motion.a, { href: link.href, onClick: (e) => handleNavClick(e, link.href), whileTap: reducedMotion ? undefined : { scale: 0.96 }, "aria-current": isActive ? 'location' : undefined, className: `relative inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CB342] ${isActive
                                            ? 'text-white'
                                            : 'text-slate-700 hover:bg-[#F1F8E9] hover:text-[#558B2F]'}`, children: [isActive && (_jsx(motion.span, { layoutId: "navbar-active-pill", transition: reducedMotion
                                                    ? { duration: 0 }
                                                    : { type: 'spring', stiffness: 420, damping: 32, mass: 0.85 }, "aria-hidden": "true", className: "absolute inset-0 rounded-full bg-[#7CB342] shadow-[0_6px_16px_-6px_rgba(124,179,66,0.55)]" })), _jsx("span", { className: "relative z-10", children: link.label })] }) }, link.href));
                            }) }) }), _jsxs(motion.div, { initial: false, animate: reducedMotion || preloaderPhase === 'done'
                            ? { opacity: 1, y: 0 }
                            : showNavContent
                                ? { opacity: 1, y: 0 }
                                : { opacity: 0, y: 6 }, transition: reducedMotion || preloaderPhase === 'done'
                            ? { duration: 0 }
                            : { duration: 0.32, delay: 0.14, ease: [0.22, 1, 0.36, 1] }, className: "flex items-center gap-2", children: [_jsxs(motion.button, { whileHover: { scale: 1.02 }, whileTap: { scale: 0.98 }, type: "button", onClick: onBookClick, className: "group inline-flex items-center gap-2.5 rounded-full bg-[#7CB342] py-1.5 pl-4 pr-1.5 text-xs font-semibold text-white shadow-[0_8px_20px_-6px_rgba(124,179,66,0.55)] transition-colors hover:bg-[#689F38] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CB342] focus-visible:ring-offset-2 sm:py-2 sm:pl-5 sm:pr-2 sm:text-sm", children: [_jsx("span", { children: "Book Appointment" }), _jsx("span", { className: "flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#7CB342] transition-transform duration-300 group-hover:rotate-45 sm:h-8 sm:w-8", children: _jsx(IconArrowUpRight, { className: "h-4 w-4" }) })] }), _jsx("button", { type: "button", onClick: () => setMobileOpen((prev) => !prev), className: "inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-[#F1F8E9] hover:text-[#558B2F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CB342] lg:hidden", "aria-label": mobileOpen ? 'Close navigation menu' : 'Open navigation menu', "aria-expanded": mobileOpen, children: mobileOpen ? _jsx(X, { className: "h-5 w-5" }) : _jsx(Menu, { className: "h-5 w-5" }) })] })] }), _jsx(AnimatePresence, { children: mobileOpen && (_jsx(motion.div, { initial: { opacity: 0, y: -12, scale: 0.98 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: -10, scale: 0.98 }, transition: { duration: 0.22, ease: 'easeOut' }, className: "absolute inset-x-3 top-full z-50 mt-1 overflow-hidden rounded-3xl border border-[#7CB342]/20 bg-white/96 p-4 shadow-2xl backdrop-blur-xl sm:inset-x-5 lg:hidden", children: _jsx(LayoutGroup, { id: "mobile-nav", children: _jsx("ul", { className: "flex flex-col gap-1", children: CLINIC_CONFIG.navLinks.map((link) => {
                                const isActive = activeSection === link.href;
                                return (_jsx("li", { children: _jsxs(motion.a, { href: link.href, onClick: (e) => handleNavClick(e, link.href), whileTap: reducedMotion ? undefined : { scale: 0.98 }, "aria-current": isActive ? 'location' : undefined, className: `relative block rounded-2xl px-4 py-3 text-base font-medium transition-colors duration-200 ${isActive
                                            ? 'text-white'
                                            : 'text-slate-800 hover:bg-[#F1F8E9] hover:text-[#558B2F]'}`, children: [isActive && (_jsx(motion.span, { layoutId: "mobile-navbar-active-pill", transition: reducedMotion
                                                    ? { duration: 0 }
                                                    : { type: 'spring', stiffness: 420, damping: 32, mass: 0.85 }, "aria-hidden": "true", className: "absolute inset-0 rounded-2xl bg-[#7CB342] shadow-[0_6px_16px_-6px_rgba(124,179,66,0.45)]" })), _jsx("span", { className: "relative z-10", children: link.label })] }) }, link.href));
                            }) }) }) })) })] }));
};
