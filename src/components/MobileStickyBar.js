import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppLink, CLINIC_CONFIG } from '../data/config';
/**
 * Sticky bottom bar on mobile screens with quick Call and WhatsApp actions.
 */
export const MobileStickyBar = () => {
    return (_jsx("div", { "aria-label": "Quick contact actions", className: "fixed inset-x-0 bottom-0 z-50 border-t border-[#7CB342]/25 bg-white/95 px-3 py-2.5 shadow-[0_-8px_28px_-10px_rgba(46,79,22,0.2)] backdrop-blur-lg md:hidden", children: _jsxs("div", { className: "mx-auto grid max-w-md grid-cols-2 gap-2.5", children: [_jsxs("a", { href: CLINIC_CONFIG.contact.mobileHref, className: "inline-flex items-center justify-center gap-2 rounded-full border border-[#689F38] bg-[#7CB342] px-4 py-2.5 text-sm font-semibold text-white shadow-sm active:scale-[0.98]", children: [_jsx(Phone, { className: "h-4 w-4", "aria-hidden": "true" }), _jsx("span", { children: "Call Now" })] }), _jsxs("a", { href: buildWhatsAppLink(), target: "_blank", rel: "noopener noreferrer", className: "inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white shadow-sm active:scale-[0.98]", children: [_jsx(MessageCircle, { className: "h-4 w-4", "aria-hidden": "true" }), _jsx("span", { children: "WhatsApp" })] })] }) }));
};
