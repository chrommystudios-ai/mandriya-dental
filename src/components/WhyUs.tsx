import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { CLINIC_CONFIG } from '../data/config';
import { RevealWords } from './VisualAssets';
import { IconArrowUpRight } from './PremiumIcons';

gsap.registerPlugin(ScrollTrigger);

interface WhyUsProps {
  reducedMotion: boolean;
}

const AUTO_ADVANCE_MS = 4200;

export const WhyUs: React.FC<WhyUsProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const items = CLINIC_CONFIG.whyChooseUs;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Scroll reveal for rows + left column
  useEffect(() => {
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>('.why-card', sectionRef.current);
      const left = gsap.utils.toArray<HTMLElement>('.why-left', sectionRef.current);

      if (reducedMotion) {
        gsap.fromTo(
          [...left, ...rows],
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.45,
            stagger: 0.06,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
          }
        );
        return;
      }

      gsap.fromTo(
        rows,
        { x: 70, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.11,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Auto-advance highlight (pauses while hovering the list)
  useEffect(() => {
    if (reducedMotion || paused) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % items.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion, items.length]);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      aria-labelledby="why-us-heading"
      className="relative w-full px-3 pt-4 pb-3 sm:px-5"
    >
      <div className="relative w-full overflow-hidden rounded-[28px] bg-[#7CB342] px-6 py-14 text-white sm:px-10 sm:py-16 lg:px-10 lg:py-20 xl:px-14">
        {/* Decorative pulsing rings */}
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px]">
          <span className="absolute inset-0 rounded-full border border-white/15 animate-ping [animation-duration:6s]" />
          <span className="absolute inset-[70px] rounded-full border border-white/20" />
          <span className="absolute inset-[140px] rounded-full border border-white/25" />
          <span className="absolute inset-[210px] rounded-full bg-white/[0.06]" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -right-24 h-[380px] w-[380px] rounded-full bg-gradient-to-tr from-[#9CCC65]/60 to-transparent blur-2xl"
        />

        <div className="relative mx-auto grid max-w-[1240px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: heading + progress */}
          <div className="why-left lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <h2
              id="why-us-heading"
              data-reveal-heading
              className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl"
            >
              <RevealWords
                segments={[
                  { text: 'Thoughtful Care,' },
                  { text: 'Every Visit', italic: true, className: 'text-[#F1F8E9]' },
                ]}
              />
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
              From your first consultation to follow-up care, we keep every visit calm,
              hygienic, and easy to schedule.
            </p>

            {/* Big live counter */}
            <div className="mt-8 hidden items-end gap-3 lg:flex" aria-hidden="true">
              <div className="relative h-[120px] overflow-hidden font-display text-[110px] font-extrabold leading-[120px] text-white/90">
                <motion.div
                  animate={{ y: `-${active * 120}px` }}
                  transition={{ duration: reducedMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  {items.map((it, i) => (
                    <div key={it.id} className="h-[120px]">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                  ))}
                </motion.div>
              </div>
              <span className="mb-4 font-display text-2xl font-semibold text-white/60">
                / {String(items.length).padStart(2, '0')}
              </span>
            </div>

            {/* Progress segments */}
            <div className="mt-6 hidden max-w-xs gap-1.5 lg:flex" aria-hidden="true">
              {items.map((it, i) => (
                <button
                  key={it.id}
                  type="button"
                  tabIndex={-1}
                  onClick={() => setActive(i)}
                  className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/25"
                >
                  <motion.span
                    className="absolute inset-y-0 left-0 rounded-full bg-white"
                    initial={false}
                    animate={{ width: i <= active ? '100%' : '0%' }}
                    transition={{ duration: reducedMotion ? 0 : 0.5, ease: 'easeOut' }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: interactive accordion list */}
          <div
            className="lg:col-span-7"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <ul className="flex flex-col gap-3">
              {items.map((item, idx) => {
                const isActive = idx === active;
                return (
                  <li key={item.id} className="why-card">
                    <motion.button
                      type="button"
                      layout={!reducedMotion}
                      onClick={() => setActive(idx)}
                      onMouseEnter={() => setActive(idx)}
                      onFocus={() => setActive(idx)}
                      aria-expanded={isActive}
                      transition={{ layout: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }}
                      className={`group relative flex w-full items-start gap-4 overflow-hidden rounded-2xl border px-5 py-5 text-left transition-colors duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:gap-6 sm:px-7 ${
                        isActive
                          ? 'border-white bg-white text-slate-900 shadow-[0_20px_44px_-18px_rgba(24,48,12,0.5)]'
                          : 'border-white/30 bg-white/[0.07] text-white hover:bg-white/[0.14]'
                      }`}
                    >
                      <span
                        className={`font-display text-sm font-bold tabular-nums tracking-wider transition-colors duration-500 sm:text-base ${
                          isActive ? 'text-[#7CB342]' : 'text-white/60'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-lg font-semibold leading-snug sm:text-xl">
                          {item.title}
                        </span>
                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.span
                              key="desc"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                              className="block overflow-hidden"
                            >
                              <span className="mt-2 block text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                                {item.description}
                              </span>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </span>

                      <span
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${
                          isActive
                            ? 'rotate-45 bg-[#7CB342] text-white'
                            : 'border border-white/40 text-white'
                        }`}
                      >
                        <IconArrowUpRight className="h-4 w-4" />
                      </span>

                      {/* Auto-advance timer bar on the active row */}
                      {isActive && !paused && !reducedMotion && (
                        <motion.span
                          key={`timer-${idx}`}
                          aria-hidden="true"
                          className="absolute bottom-0 left-0 h-[3px] bg-[#7CB342]"
                          initial={{ width: '0%' }}
                          animate={{ width: '100%' }}
                          transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
                        />
                      )}
                    </motion.button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
