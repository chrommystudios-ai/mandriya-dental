import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { buildWhatsAppLink, CLINIC_CONFIG } from '../data/config';
import { IconArrowUpRight } from './PremiumIcons';
import { BotanicalGreenBackdrop, RevealWords } from './VisualAssets';
gsap.registerPlugin(ScrollTrigger);
export const Contact = ({ onBookClick, reducedMotion }) => {
    const sectionRef = useRef(null);
    useEffect(() => {
        const ctx = gsap.context(() => {
            const items = gsap.utils.toArray('.contact-cta-pop', sectionRef.current);
            if (reducedMotion) {
                gsap.fromTo(items, { opacity: 0 }, {
                    opacity: 1,
                    duration: 0.4,
                    stagger: 0.05,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 80%',
                        once: true,
                    },
                });
                return;
            }
            gsap.fromTo(items, { y: 14, opacity: 0 }, {
                y: 0,
                opacity: 1,
                duration: 0.55,
                stagger: 0.07,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 76%',
                    once: true,
                },
            });
        }, sectionRef);
        return () => ctx.revert();
    }, [reducedMotion]);
    const { address, contact, timings } = CLINIC_CONFIG;
    const hasConfirmedSunday = !timings.sundayHours.includes('[CONFIRM');
    const ctaPillClass = 'contact-cta-pop group inline-flex w-full min-w-0 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-white py-1.5 pl-2.5 pr-1 text-[11px] font-semibold text-slate-950 shadow-[0_14px_28px_-10px_rgba(20,46,8,0.32)] transition-all hover:bg-[#F1F8E9] hover:shadow-[0_18px_34px_-10px_rgba(20,46,8,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#7CB342] sm:gap-2 sm:pl-4 sm:pr-1.5 sm:text-xs lg:gap-1.5 lg:pl-3 lg:pr-1 xl:gap-2 xl:pl-4 xl:pr-1.5 xl:text-[13px]';
    const ctaArrowClass = 'flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#7CB342] text-white transition-transform duration-300 group-hover:rotate-45 sm:h-7 sm:w-7 xl:h-8 xl:w-8';
    const secondaryLinks = [
        {
            label: 'WhatsApp',
            href: buildWhatsAppLink(),
            external: true,
        },
        {
            label: 'Call Now',
            href: contact.mobileHref,
            external: false,
        },
        {
            label: 'Directions',
            href: address.googleMapsUrl,
            external: true,
        },
    ];
    return (_jsx("section", { id: "contact", ref: sectionRef, "aria-labelledby": "contact-heading", className: "relative w-full px-3 pt-4 pb-3 sm:px-5", children: _jsxs("div", { className: "relative w-full overflow-hidden rounded-[28px] bg-[#6EA336] px-6 py-10 text-white shadow-[0_24px_64px_-16px_rgba(72,121,30,0.38),0_0_44px_-8px_rgba(156,204,101,0.38)] ring-1 ring-[#AED581]/35 sm:px-10 sm:py-12 lg:px-10 lg:py-14 xl:px-14", children: [_jsx(BotanicalGreenBackdrop, {}), _jsxs("div", { className: "relative z-10 mx-auto max-w-[1240px]", children: [_jsxs("div", { className: "grid grid-cols-1 gap-6 border-b border-white/25 pb-7 lg:grid-cols-12 lg:items-end lg:gap-10", children: [_jsxs("div", { className: "lg:col-span-5", children: [_jsx("h2", { id: "contact-heading", "data-reveal-heading": true, className: "font-display text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-4xl lg:text-[2.5rem] xl:text-[2.75rem]", children: _jsx(RevealWords, { segments: [
                                                { text: 'Visit' },
                                                { text: 'Mandriya Dental', italic: true, className: 'text-[#F1F8E9]' },
                                                { text: 'in Sundarapuram' },
                                            ] }) }), _jsx("p", { className: "mt-3 text-sm leading-relaxed text-white/90 sm:text-[15px]", children: "Conveniently located on Madukkarai Road near Axis Bank. Schedule your visit by phone or WhatsApp." })] }), _jsxs("div", { className: "grid grid-cols-2 gap-2.5 lg:col-span-7 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-2 xl:gap-2.5", children: [_jsxs("button", { type: "button", onClick: onBookClick, className: ctaPillClass, children: [_jsx("span", { className: "flex-1 text-center", children: "Book Appointment" }), _jsx("span", { className: ctaArrowClass, children: _jsx(IconArrowUpRight, { className: "h-3.5 w-3.5 sm:h-4 sm:w-4" }) })] }), secondaryLinks.map(({ label, href, external }) => (_jsxs("a", { href: href, target: external ? '_blank' : undefined, rel: external ? 'noopener noreferrer' : undefined, className: ctaPillClass, children: [_jsx("span", { className: "flex-1 text-center", children: label }), _jsx("span", { className: ctaArrowClass, children: _jsx(IconArrowUpRight, { className: "h-3.5 w-3.5 sm:h-4 sm:w-4" }) })] }, label)))] })] }), _jsxs("div", { className: "mt-7 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-10", children: [_jsxs("div", { className: "flex flex-col justify-between gap-5 lg:col-span-5", children: [_jsx("div", { className: "overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_22px_46px_-12px_rgba(22,50,8,0.34),0_8px_18px_-6px_rgba(36,74,14,0.22)]", children: _jsx("img", { src: "/mandriya-dental-clinic-sundarapuram.webp", alt: "Mandriya Dental Clinic storefront entrance on Madukkarai Road, Sundarapuram", className: "aspect-[1600/744] w-full object-cover object-center", loading: "lazy", decoding: "async" }) }), _jsxs("dl", { className: "flex flex-col divide-y divide-white/25", children: [_jsxs("div", { className: "pb-3.5", children: [_jsx("dt", { className: "text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80", children: "Clinic Address" }), _jsxs("dd", { className: "mt-1 text-sm leading-relaxed text-white", children: [address.line1, ", ", address.line2] }), _jsx("p", { className: "mt-0.5 text-xs text-[#F1F8E9]/90", children: address.landmark })] }), _jsxs("div", { className: "py-3.5", children: [_jsx("dt", { className: "text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80", children: "Phone & Email" }), _jsxs("dd", { className: "mt-1 flex flex-col gap-1 text-sm text-white sm:flex-row sm:flex-wrap sm:gap-x-5", children: [_jsxs("span", { children: ["Mobile:", ' ', _jsx("a", { href: contact.mobileHref, className: "font-semibold text-white underline decoration-white/45 underline-offset-4 transition-colors hover:decoration-white", children: contact.mobileDisplay })] }), _jsxs("span", { children: ["Landline:", ' ', _jsx("a", { href: contact.landlineHref, className: "font-semibold text-white underline decoration-white/45 underline-offset-4 transition-colors hover:decoration-white", children: contact.landlineDisplay })] })] }), _jsxs("dd", { className: "mt-1.5 text-sm text-white", children: ["Email:", ' ', _jsx("a", { href: contact.emailHref, className: "font-semibold text-white underline decoration-white/45 underline-offset-4 transition-colors hover:decoration-white", children: contact.email })] })] }), _jsxs("div", { className: "pt-3.5", children: [_jsx("dt", { className: "text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80", children: "Clinic Timings" }), _jsxs("dd", { className: "mt-1 text-sm text-white", children: [timings.weekdaysFull, ":", ' ', _jsx("span", { className: "font-semibold text-white", children: timings.hours })] }), hasConfirmedSunday && (_jsxs("p", { className: "mt-0.5 text-sm text-white", children: [timings.sundayLabel, ":", ' ', _jsx("span", { className: "font-semibold text-white", children: timings.sundayHours })] }))] })] })] }), _jsx("div", { className: "overflow-hidden rounded-2xl border border-white/50 bg-white/10 shadow-[0_22px_46px_-12px_rgba(22,50,8,0.34),0_8px_18px_-6px_rgba(36,74,14,0.22)] lg:col-span-7", children: _jsx("iframe", { title: "Mandriya Dental Location Map \u2014 Madukkarai Road, Sundarapuram, Coimbatore", src: address.googleMapsEmbedUrl, className: "h-[240px] w-full border-0 sm:h-[280px] lg:h-full lg:min-h-[360px]", loading: "lazy", referrerPolicy: "no-referrer-when-downgrade" }) })] })] })] }) }));
};
