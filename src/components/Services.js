import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { SERVICES } from '../data/services';
import { IconArrowUpRight } from './PremiumIcons';
import { BotanicalGreenSvgLayers, RevealWords } from './VisualAssets';
gsap.registerPlugin(ScrollTrigger);
export const Services = ({ onSelectService, reducedMotion, }) => {
    const sectionRef = useRef(null);
    const pinWrapRef = useRef(null);
    const scrollWrapRef = useRef(null);
    const curvedBgRef = useRef(null);
    const trackRef = useRef(null);
    useEffect(() => {
        if (reducedMotion)
            return;
        const ctx = gsap.context(() => {
            // Smooth feathered left-to-right wave reveal for curved green backdrop
            if (curvedBgRef.current && scrollWrapRef.current) {
                gsap.fromTo(curvedBgRef.current, { '--mask-x': '100%' }, {
                    '--mask-x': '0%',
                    duration: 1.6,
                    ease: 'power2.inOut',
                    scrollTrigger: {
                        trigger: scrollWrapRef.current,
                        start: 'top 82%',
                        once: true,
                    },
                });
            }
            const mm = gsap.matchMedia();
            // Desktop: Horizontal pinned scroll with 3-degree tilt straightening at center
            mm.add('(min-width: 1024px)', () => {
                const track = trackRef.current;
                const pinWrap = pinWrapRef.current;
                const scrollWrap = scrollWrapRef.current;
                if (!track || !pinWrap || !scrollWrap)
                    return;
                const cards = gsap.utils.toArray('.service-card-item', track);
                const getScrollAmount = () => {
                    const totalWidth = track.scrollWidth;
                    const containerWidth = scrollWrap.clientWidth;
                    return Math.max(0, totalWidth - containerWidth);
                };
                const updateCardTilts = () => {
                    const centerX = window.innerWidth / 2;
                    cards.forEach((card) => {
                        const rect = card.getBoundingClientRect();
                        const cardCenter = rect.left + rect.width / 2;
                        const norm = Math.max(-1, Math.min(1, (cardCenter - centerX) / (window.innerWidth * 0.45)));
                        // Tilts 3deg away from center and straightens to 0deg right at center
                        const angle = norm * 3.2;
                        const yOffset = Math.abs(norm) * 14;
                        gsap.set(card, {
                            rotation: angle,
                            y: yOffset,
                        });
                    });
                };
                updateCardTilts();
                gsap.to(track, {
                    x: () => -getScrollAmount(),
                    ease: 'none',
                    scrollTrigger: {
                        trigger: pinWrap,
                        start: 'top top',
                        end: () => `+=${getScrollAmount() * 1.15}`,
                        pin: true,
                        scrub: 0.75,
                        invalidateOnRefresh: true,
                        onUpdate: updateCardTilts,
                    },
                });
            });
        }, sectionRef);
        return () => ctx.revert();
    }, [reducedMotion]);
    const renderCard = (service) => {
        const waveGradId = `service-wave-${service.id}`;
        return (_jsxs("article", { className: "service-card-item group relative flex h-[430px] w-[300px] shrink-0 snap-center flex-col overflow-hidden rounded-[24px] border border-white/90 bg-white shadow-[0_22px_48px_-12px_rgba(22,50,8,0.36),0_8px_18px_-6px_rgba(36,74,14,0.22)] transition-shadow duration-300 hover:shadow-[0_28px_56px_-12px_rgba(18,44,6,0.44),0_12px_24px_-6px_rgba(32,68,12,0.26)] sm:h-[450px] sm:w-[335px] lg:h-[446px] lg:w-[355px] xl:h-[466px] xl:w-[365px]", children: [_jsxs("div", { className: "relative z-10 min-h-[134px] px-6 pt-5 pb-2 sm:min-h-[142px]", children: [_jsx("span", { className: "font-display text-sm font-semibold tracking-wider text-[#558B2F]", children: service.number }), _jsx("h3", { className: "mt-1 font-display text-[1.32rem] font-semibold leading-snug tracking-tight text-slate-900 sm:text-2xl lg:text-[1.35rem] xl:text-2xl", children: service.title }), _jsx("p", { className: "mt-1.5 text-[13px] leading-[1.48] text-slate-600 sm:text-[13.5px]", children: service.description })] }), _jsxs("div", { className: "relative mt-1 min-h-0 w-full flex-1 overflow-hidden bg-white", children: [_jsx("img", { src: service.image, alt: `${service.title} at Mandriya Dental Clinic`, className: `h-full w-full object-cover ${service.imagePosition ?? 'object-center'}`, loading: "lazy", decoding: "async" }), _jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-x-0 top-0 z-10 h-9 bg-gradient-to-b from-white via-white/65 to-transparent" }), _jsxs("svg", { viewBox: "0 0 360 38", preserveAspectRatio: "none", className: "pointer-events-none absolute inset-x-0 -bottom-px z-10 h-8 w-full", "aria-hidden": "true", children: [_jsx("defs", { children: _jsxs("linearGradient", { id: waveGradId, x1: "0%", y1: "0%", x2: "100%", y2: "0%", children: [_jsx("stop", { offset: "0%", stopColor: "#AED581" }), _jsx("stop", { offset: "55%", stopColor: "#8BC34A" }), _jsx("stop", { offset: "100%", stopColor: "#7CB342" })] }) }), _jsx("path", { d: "M0,12 C100,31 230,30 360,6 L360,38 L0,38 Z", fill: `url(#${waveGradId})` }), _jsx("path", { d: "M0,17 C100,36 230,35 360,12 L360,38 L0,38 Z", fill: "#FFFFFF" })] })] }), _jsx("div", { className: "relative z-10 mt-auto flex items-center bg-white px-5 pt-2 pb-4 sm:px-6 sm:pt-2.5 sm:pb-5", children: _jsxs(motion.button, { whileHover: reducedMotion ? undefined : { scale: 1.02 }, whileTap: reducedMotion ? undefined : { scale: 0.98 }, type: "button", onClick: () => onSelectService(service.title), className: "group/btn relative isolate flex w-full items-center justify-between gap-2.5 overflow-hidden rounded-full bg-[#F1F8E9] py-1.5 pl-5 pr-1.5 text-sm font-semibold text-[#3E6B1C] shadow-none transition-[color,box-shadow] duration-300 group-hover:text-white group-hover:shadow-[0_8px_20px_-6px_rgba(124,179,66,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CB342] focus-visible:ring-offset-2 sm:py-2 sm:pl-6 sm:pr-2", children: [_jsx("span", { "aria-hidden": "true", className: "absolute inset-0 -z-10 origin-left scale-x-0 rounded-full bg-[#7CB342] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" }), _jsx("span", { children: "Book Appointment" }), _jsx("span", { className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#7CB342] text-white transition-all duration-300 group-hover:bg-white group-hover:text-[#7CB342] group-hover/btn:rotate-45 sm:h-8 sm:w-8", children: _jsx(IconArrowUpRight, { className: "h-4 w-4" }) })] }) })] }, service.id));
    };
    return (_jsx("section", { id: "services", ref: sectionRef, "aria-labelledby": "services-heading", className: "relative py-20 lg:py-0", children: _jsxs("div", { ref: pinWrapRef, className: "flex flex-col justify-center lg:min-h-screen lg:overflow-hidden lg:pt-20 lg:pb-6", children: [_jsx("div", { className: "mx-auto w-full max-w-[1320px] px-5 sm:px-8", children: _jsxs("div", { className: "flex flex-col justify-between gap-4 md:flex-row md:items-end", children: [_jsx("div", { children: _jsx("h2", { id: "services-heading", "data-reveal-heading": true, className: "font-display text-3xl font-semibold leading-[1.1] tracking-tight text-slate-900 sm:text-4xl xl:text-5xl", children: _jsx(RevealWords, { segments: [
                                            { text: 'Comprehensive' },
                                            { text: 'Dental Care', italic: true, className: 'text-[#7CB342]' },
                                            { text: 'for Every Smile' },
                                        ] }) }) }), _jsx("p", { className: "max-w-md text-sm leading-relaxed text-slate-600 sm:text-base", children: "Explore our full range of treatments planned with clarity, comfort, and attention to your oral health." })] }) }), _jsxs("div", { ref: scrollWrapRef, className: "relative mt-6 w-full overflow-hidden py-14 sm:py-16 lg:mt-5 lg:py-12 xl:mt-8 xl:py-16", children: [_jsxs("svg", { ref: curvedBgRef, viewBox: "0 0 1440 520", preserveAspectRatio: "none", className: "pointer-events-none absolute inset-0 h-full w-full", style: {
                                filter: 'drop-shadow(0 12px 26px rgba(104, 159, 56, 0.28))',
                                WebkitMaskImage: 'linear-gradient(90deg, #000 0%, #000 40%, transparent 58%, transparent 100%)',
                                maskImage: 'linear-gradient(90deg, #000 0%, #000 40%, transparent 58%, transparent 100%)',
                                WebkitMaskSize: '250% 100%',
                                maskSize: '250% 100%',
                                WebkitMaskRepeat: 'no-repeat',
                                maskRepeat: 'no-repeat',
                                WebkitMaskPosition: 'var(--mask-x, 0%) 0%',
                                maskPosition: 'var(--mask-x, 0%) 0%',
                            }, "aria-hidden": "true", children: _jsx(BotanicalGreenSvgLayers, { height: 520, clipPathD: "M0,44 Q720,-22 1440,44 L1440,504 Q720,438 0,504 Z" }) }), _jsx("div", { ref: trackRef, className: "no-scrollbar relative z-10 flex gap-5 overflow-x-auto px-5 pb-4 snap-x snap-mandatory sm:px-8 lg:w-max lg:overflow-visible lg:px-12 lg:pb-4 will-change-transform", children: SERVICES.map(renderCard) })] }), _jsxs("p", { className: "relative z-10 px-5 pt-2 pb-2 text-center text-xs font-medium text-[#3E6B1C] sm:px-8 lg:hidden", children: ["Swipe sideways to explore all ", SERVICES.length, " services \u2192"] })] }) }));
};
