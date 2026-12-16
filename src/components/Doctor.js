import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import { motion } from 'framer-motion';
import { CLINIC_CONFIG } from '../data/config';
import { IconArrowUpRight } from './PremiumIcons';
const EASE_OUT = [0.22, 1, 0.36, 1];
export const Doctor = ({ onBookClick, reducedMotion }) => {
    const { doctor } = CLINIC_CONFIG;
    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: reducedMotion ? 0 : 0.08,
            },
        },
    };
    const itemVariants = {
        hidden: reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: reducedMotion ? 0.25 : 0.6,
                ease: EASE_OUT,
            },
        },
    };
    return (_jsx("section", { id: "doctor", "aria-labelledby": "doctor-heading", className: "bg-[#FAFBF7] py-32", children: _jsx("div", { className: "mx-auto max-w-[1320px] px-6 sm:px-8", children: _jsxs("div", { className: "grid grid-cols-1 items-center gap-12 min-[900px]:grid-cols-12 min-[900px]:gap-16", children: [_jsx(motion.div, { initial: reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 }, transition: {
                            duration: reducedMotion ? 0.25 : 0.6,
                            ease: EASE_OUT,
                        }, className: "min-[900px]:col-span-5", children: _jsx("div", { className: "pr-4 pb-4", children: _jsxs("div", { className: "relative w-full", children: [_jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-0 translate-x-4 translate-y-4 rounded-xl border border-[#7CB342]" }), _jsx("div", { className: "relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-white", children: _jsx(motion.div, { initial: reducedMotion ? false : { scale: 1.03 }, whileInView: { scale: 1 }, viewport: { once: true, amount: 0.2 }, transition: {
                                                duration: reducedMotion ? 0 : 1.1,
                                                ease: EASE_OUT,
                                            }, className: "h-full w-full", children: doctor.photoPath ? (_jsx("img", { src: doctor.photoPath, alt: `${doctor.fullName}, ${doctor.role} at Mandriya Dental`, className: "h-full w-full object-cover object-top", loading: "lazy", decoding: "async" })) : (_jsx("div", { role: "img", "aria-label": `${doctor.fullName} portrait placeholder`, className: "h-full w-full bg-[#E8ECE4]" })) }) })] }) }) }), _jsxs(motion.div, { variants: containerVariants, initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.2 }, className: "min-[900px]:col-span-7", children: [_jsxs(motion.h2, { id: "doctor-heading", variants: itemVariants, className: "font-display text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-slate-900 sm:text-5xl", children: ["Care Led by", ' ', _jsxs("span", { className: "font-serif-italic font-normal text-[#7CB342]", children: [doctor.name, ","] }), ' ', doctor.qualification] }), _jsxs(motion.div, { variants: itemVariants, className: "mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-slate-200 pb-6 text-sm text-slate-700", children: [_jsx("span", { className: "font-medium text-slate-900", children: doctor.role }), _jsx("span", { className: "h-3.5 w-px bg-slate-300", "aria-hidden": "true" }), _jsx("span", { children: doctor.registrationLabel })] }), _jsxs(motion.div, { variants: itemVariants, className: "mt-6", children: [_jsx("p", { className: "max-w-[46ch] text-base leading-[1.7] text-slate-600 sm:text-lg sm:leading-[1.7]", children: doctor.bio }), _jsxs("p", { className: "mt-4 font-serif-italic text-xl text-slate-700", children: ["\u2014 ", doctor.fullName] })] }), _jsxs(motion.dl, { variants: itemVariants, className: "mt-8 grid grid-cols-1 border-y border-slate-200 min-[480px]:grid-cols-2", children: [_jsxs("div", { className: "border-b border-slate-200 py-4 min-[480px]:border-r min-[480px]:border-b-0 min-[480px]:pr-6", children: [_jsx("dt", { className: "text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500", children: "Qualification" }), _jsx("dd", { className: "mt-1.5 font-display text-base font-semibold text-slate-900", children: doctor.qualification })] }), _jsxs("div", { className: "py-4 min-[480px]:pl-6", children: [_jsx("dt", { className: "text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500", children: "Clinic Location" }), _jsx("dd", { className: "mt-1.5 font-display text-base font-semibold text-slate-900", children: "Sundarapuram, Coimbatore" })] })] }), _jsx(motion.div, { variants: itemVariants, className: "mt-8", children: _jsxs("button", { type: "button", onClick: onBookClick, className: "group inline-flex items-center gap-3 rounded-full bg-[#7CB342] py-2 pl-6 pr-2 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(124,179,66,0.6)] transition-colors hover:bg-[#689F38] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CB342] focus-visible:ring-offset-2", children: [_jsx("span", { children: "Book a Consultation" }), _jsx("span", { className: "flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#7CB342] transition-transform duration-300 group-hover:rotate-45", children: _jsx(IconArrowUpRight, { className: "h-4 w-4" }) })] }) })] })] }) }) }));
};
