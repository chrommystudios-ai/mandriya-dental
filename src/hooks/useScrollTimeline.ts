import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface UseScrollTimelineOptions {
  reducedMotion: boolean;
}

/**
 * Sets up global scroll-linked animations:
 * - Page backdrop transition from light grey (#F2F2F2) -> soft off-white grey (#F8F8F8)
 * - Split-word masked heading reveals across all sections
 */
export function useScrollTimeline({ reducedMotion }: UseScrollTimelineOptions) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Word-level masked heading reveals
      const headings = gsap.utils.toArray<HTMLElement>('[data-reveal-heading]');
      headings.forEach((heading) => {
        const words = heading.querySelectorAll<HTMLElement>('.reveal-word');
        if (!words.length) return;

        if (reducedMotion) {
          gsap.fromTo(
            words,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.45,
              stagger: 0.03,
              scrollTrigger: {
                trigger: heading,
                start: 'top 88%',
                once: true,
              },
            }
          );
        } else {
          gsap.fromTo(
            words,
            { yPercent: 115, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.85,
              ease: 'power3.out',
              stagger: 0.055,
              scrollTrigger: {
                trigger: heading,
                start: 'top 86%',
                once: true,
              },
            }
          );
        }
      });

      // 2. Smooth page background shift: Hero (#F2F2F2) -> Services/Doctor/WhyUs (#F8F8F8 soft grey/white)
      if (!reducedMotion) {
        const bodyEl = document.body;
        const servicesSection = document.getElementById('services');
        if (servicesSection) {
          gsap.to(bodyEl, {
            backgroundColor: '#F8F8F8',
            ease: 'none',
            scrollTrigger: {
              trigger: servicesSection,
              start: 'top 85%',
              end: 'top 25%',
              scrub: true,
            },
          });
        }
      }
    });

    return () => ctx.revert();
  }, [reducedMotion]);
}
