import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppLink, CLINIC_CONFIG } from '../data/config';

/**
 * Sticky bottom bar on mobile screens with quick Call and WhatsApp actions.
 */
export const MobileStickyBar: React.FC = () => {
  return (
    <div
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#616161]/25 bg-white/95 px-3 py-2.5 shadow-[0_-8px_28px_-10px_rgba(23,23,23,0.18)] backdrop-blur-lg md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={CLINIC_CONFIG.contact.mobileHref}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#4B4B4B] bg-[#616161] px-4 py-2.5 text-sm font-semibold text-white shadow-sm active:scale-[0.98]"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={buildWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4B4B4B] px-4 py-2.5 text-sm font-semibold text-white shadow-sm active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
};
