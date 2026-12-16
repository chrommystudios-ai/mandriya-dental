import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { buildWhatsAppLink, CLINIC_CONFIG } from '../data/config';
import { IconArrowUpRight } from './PremiumIcons';
import { RevealWords, SectionEyebrow } from './VisualAssets';

gsap.registerPlugin(ScrollTrigger);

interface ContactProps {
  onBookClick: () => void;
  reducedMotion: boolean;
}

export const Contact: React.FC<ContactProps> = ({ onBookClick, reducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('.contact-cta-pop', sectionRef.current);
      if (reducedMotion) {
        gsap.fromTo(
          items,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.4,
            stagger: 0.05,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
        return;
      }

      gsap.fromTo(
        items,
        { y: 14, opacity: 0 },
        {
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
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const { address, contact, timings } = CLINIC_CONFIG;
  const hasConfirmedSunday = !timings.sundayHours.includes('[CONFIRM');

  const ctaPillClass =
    'contact-cta-pop group inline-flex w-full min-w-0 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-white py-1.5 pl-2.5 pr-1 text-[11px] font-semibold text-slate-950 transition-colors hover:bg-[#F2F2F2] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#616161] sm:gap-2 sm:pl-4 sm:pr-1.5 sm:text-xs lg:gap-1.5 lg:pl-3 lg:pr-1 xl:gap-2 xl:pl-4 xl:pr-1.5 xl:text-[13px]';
  const ctaArrowClass =
    'flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#616161] text-white transition-transform duration-300 group-hover:rotate-45 sm:h-7 sm:w-7 xl:h-8 xl:w-8';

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

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="relative w-full px-3 pt-4 pb-3 sm:px-5"
    >
      <div className="relative w-full overflow-hidden rounded-[28px] bg-[#616161] px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-10 lg:py-14 xl:px-14">
        <div className="mx-auto max-w-[1240px]">
          {/* Top Editorial Header + Right-Aligned Single-Line Action Bar (aligned to 5/7 grid below) */}
          <div className="grid grid-cols-1 gap-6 border-b border-white/25 pb-7 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-5">
              <SectionEyebrow label="Location & Contact" variant="light" />
              <h2
                id="contact-heading"
                data-reveal-heading
                className="mt-3.5 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-4xl lg:text-[2.5rem] xl:text-[2.75rem]"
              >
                <RevealWords
                  segments={[
                    { text: 'Visit' },
                    { text: 'Mandriya Dental', italic: true, className: 'text-[#E5E5E5]' },
                    { text: 'in Sundarapuram' },
                  ]}
                />
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-[15px]">
                Conveniently located on Madukkarai Road near Axis Bank. Schedule your visit
                by phone or WhatsApp.
              </p>
            </div>

            {/* Cohesive Action Grid: 2 rows (2x2) on mobile/tablet, single row aligned to Map on desktop */}
            <div className="grid grid-cols-2 gap-2.5 lg:col-span-7 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-2 xl:gap-2.5">
              <button
                type="button"
                onClick={onBookClick}
                className={ctaPillClass}
              >
                <span className="flex-1 text-center">Book Appointment</span>
                <span className={ctaArrowClass}>
                  <IconArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </span>
              </button>

              {secondaryLinks.map(({ label, href, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className={ctaPillClass}
                >
                  <span className="flex-1 text-center">{label}</span>
                  <span className={ctaArrowClass}>
                    <IconArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Lower Split: Clinic Storefront + Hairline Details | Framed Map */}
          <div className="mt-7 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Storefront Photo + Details List */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-5">
              {/* Clinic Exterior Photo so visitors easily recognize the storefront */}
              <div className="overflow-hidden rounded-2xl border border-white/30 bg-white shadow-sm">
                <img
                  src="/mandriya-dental-clinic-sundarapuram.webp"
                  alt="Mandriya Dental Clinic storefront entrance on Madukkarai Road, Sundarapuram"
                  className="aspect-[1600/744] w-full object-cover object-center"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Details List (no stacked glass boxes — crisp 1px hairlines) */}
              <dl className="flex flex-col divide-y divide-white/25">
                <div className="pb-3.5">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">
                    Clinic Address
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-white">
                    {address.line1}, {address.line2}
                  </dd>
                  <p className="mt-0.5 text-xs text-[#E5E5E5]/90">{address.landmark}</p>
                </div>

                <div className="py-3.5">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">
                    Phone Numbers
                  </dt>
                  <dd className="mt-1 flex flex-col gap-1 text-sm text-white sm:flex-row sm:flex-wrap sm:gap-x-5">
                    <span>
                      Mobile:{' '}
                      <a
                        href={contact.mobileHref}
                        className="font-semibold text-white underline decoration-white/45 underline-offset-4 transition-colors hover:decoration-white"
                      >
                        {contact.mobileDisplay}
                      </a>
                    </span>
                    <span>
                      Landline:{' '}
                      <a
                        href={contact.landlineHref}
                        className="font-semibold text-white underline decoration-white/45 underline-offset-4 transition-colors hover:decoration-white"
                      >
                        {contact.landlineDisplay}
                      </a>
                    </span>
                  </dd>
                </div>

                <div className="pt-3.5">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">
                    Clinic Timings
                  </dt>
                  <dd className="mt-1 text-sm text-white">
                    {timings.weekdaysFull}:{' '}
                    <span className="font-semibold text-white">{timings.hours}</span>
                  </dd>
                  {hasConfirmedSunday && (
                    <p className="mt-0.5 text-sm text-white">
                      {timings.sundayLabel}:{' '}
                      <span className="font-semibold text-white">{timings.sundayHours}</span>
                    </p>
                  )}
                </div>
              </dl>
            </div>

            {/* Right Embedded Google Map */}
            <div className="overflow-hidden rounded-2xl border border-white/30 bg-white/10 lg:col-span-7">
              {/* TODO: [CONFIRM] Update googleMapsEmbedUrl in src/data/config.ts with verified Place ID embed */}
              <iframe
                title="Mandriya Dental Location Map — Madukkarai Road, Sundarapuram, Coimbatore"
                src={address.googleMapsEmbedUrl}
                className="h-[240px] w-full border-0 sm:h-[280px] lg:h-full lg:min-h-[360px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
