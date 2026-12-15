import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CLINIC_CONFIG } from '../data/config';
import { RevealWords, SectionEyebrow } from './VisualAssets';

gsap.registerPlugin(ScrollTrigger);

interface WhyUsProps {
  reducedMotion: boolean;
}

export const WhyUs: React.FC<WhyUsProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.why-card', sectionRef.current);

      if (reducedMotion) {
        gsap.fromTo(
          cards,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.45,
            stagger: 0.06,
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
        cards,
        {
          y: 32,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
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

  return (
    <section
      id="why-us"
      ref={sectionRef}
      aria-labelledby="why-us-heading"
      className="relative w-full px-3 pt-4 pb-3 sm:px-5"
    >
      <div className="relative w-full overflow-hidden rounded-[28px] bg-[#7CB342] px-6 py-14 text-white sm:px-10 sm:py-16 lg:px-10 lg:py-20 xl:px-14">
        <div className="mx-auto max-w-[1240px]">
          <div className="max-w-2xl">
            <SectionEyebrow label="Why Choose Mandriya Dental" variant="light" />
            <h2
              id="why-us-heading"
              data-reveal-heading
              className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl"
            >
              <RevealWords
                segments={[
                  { text: 'Thoughtful Care,' },
                  { text: 'Every Visit', italic: true, className: 'text-[#F1F8E9]' },
                ]}
              />
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
              From your first consultation to follow-up care, we keep every visit calm,
              hygienic, and easy to schedule.
            </p>
          </div>

          {/* Cards Grid (all 5 clinic pillars) */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {CLINIC_CONFIG.whyChooseUs.map((item, idx) => {
              // Balanced 6-column bento: first 3 span 2 cols each; last 2 span 3 cols each on desktop
              const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
              return (
                <div
                  key={item.id}
                  className={`why-card group flex flex-col justify-between rounded-2xl border border-white/80 bg-white p-7 text-slate-900 shadow-[0_14px_34px_-16px_rgba(24,48,12,0.28)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-16px_rgba(24,48,12,0.36)] ${spanClass}`}
                >
                  <div>
                    <h3 className="font-display text-xl font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 h-1 w-12 rounded-full bg-gradient-to-r from-[#7CB342] to-[#C5E1A5] opacity-70 transition-all duration-300 group-hover:w-20 group-hover:opacity-100" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
