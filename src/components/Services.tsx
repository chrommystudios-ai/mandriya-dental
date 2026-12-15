import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES, type DentalService } from '../data/services';
import { IconArrowUpRight } from './PremiumIcons';
import { RevealWords, SectionEyebrow } from './VisualAssets';

gsap.registerPlugin(ScrollTrigger);

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
  reducedMotion: boolean;
}

export const Services: React.FC<ServicesProps> = ({
  onSelectService,
  reducedMotion,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const scrollWrapRef = useRef<HTMLDivElement>(null);
  const curvedBgRef = useRef<SVGSVGElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // Smooth feathered left-to-right wave reveal for curved green backdrop
      if (curvedBgRef.current && scrollWrapRef.current) {
        gsap.fromTo(
          curvedBgRef.current,
          { '--mask-x': '100%' },
          {
            '--mask-x': '0%',
            duration: 1.6,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: scrollWrapRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      const mm = gsap.matchMedia();

      // Desktop: Horizontal pinned scroll with 3-degree tilt straightening at center
      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current;
        const pinWrap = pinWrapRef.current;
        const scrollWrap = scrollWrapRef.current;
        if (!track || !pinWrap || !scrollWrap) return;

        const cards = gsap.utils.toArray<HTMLElement>('.service-card-item', track);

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

  const renderCard = (service: DentalService) => {
    return (
      <article
        key={service.id}
        className="service-card-item group relative flex h-[360px] w-[300px] shrink-0 snap-center flex-col justify-between rounded-[24px] border border-white/80 bg-gradient-to-br from-white via-[#F7FBF3] to-[#E2F0D3] p-7 shadow-[0_14px_34px_-16px_rgba(24,48,12,0.28)] transition-all duration-300 hover:border-white hover:to-[#D5E9BC] sm:w-[340px] lg:h-[390px] lg:w-[365px]"
      >
        <div>
          <span className="font-display text-sm font-semibold tracking-wider text-[#558B2F]">
            {service.number}
          </span>

          <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-slate-900">
            {service.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            {service.description}
          </p>
        </div>

        <div className="mt-6 pt-2">
          <button
            type="button"
            onClick={() => onSelectService(service.title)}
            className="group/btn flex w-full items-center justify-between rounded-full bg-[#7CB342] py-1.5 pl-5 pr-1.5 text-sm font-semibold text-white shadow-[0_10px_22px_-10px_rgba(124,179,66,0.6)] transition-all duration-300 ease-out hover:bg-[#689F38] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CB342] focus-visible:ring-offset-2 lg:bg-transparent lg:pl-0 lg:text-[#558B2F] lg:shadow-none lg:group-hover:bg-[#7CB342] lg:group-hover:pl-5 lg:group-hover:text-white lg:group-hover:shadow-[0_10px_22px_-10px_rgba(124,179,66,0.6)] lg:group-hover:hover:bg-[#689F38] lg:focus-visible:bg-[#7CB342] lg:focus-visible:pl-5 lg:focus-visible:text-white"
          >
            <span>Book consultation</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#7CB342] transition-all duration-300 ease-out group-hover/btn:rotate-45 lg:scale-75 lg:opacity-0 lg:group-hover:scale-100 lg:group-hover:opacity-100 lg:group-focus-visible/btn:scale-100 lg:group-focus-visible/btn:opacity-100">
              <IconArrowUpRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      </article>
    );
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="relative py-20 lg:py-0"
    >
      <div
        ref={pinWrapRef}
        className="flex flex-col justify-center lg:min-h-screen lg:overflow-hidden lg:py-20"
      >
        {/* Section Header */}
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <SectionEyebrow label="Our Dental Services" />
              <h2
                id="services-heading"
                data-reveal-heading
                className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl"
              >
                <RevealWords
                  segments={[
                    { text: 'Comprehensive' },
                    { text: 'Dental Care', italic: true, className: 'text-[#7CB342]' },
                    { text: 'for Every Smile' },
                  ]}
                />
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
              Explore our full range of treatments planned with clarity, comfort, and
              attention to your oral health.
            </p>
          </div>
        </div>

        {/* Cards Track: Curved arch green backdrop following the tilted cards arc */}
        <div
          ref={scrollWrapRef}
          className="relative mt-8 w-full overflow-hidden py-12 sm:py-14 lg:mt-10 lg:py-16"
        >
          <svg
            ref={curvedBgRef}
            viewBox="0 0 1440 520"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            style={{
              WebkitMaskImage:
                'linear-gradient(90deg, #000 0%, #000 40%, transparent 58%, transparent 100%)',
              maskImage:
                'linear-gradient(90deg, #000 0%, #000 40%, transparent 58%, transparent 100%)',
              WebkitMaskSize: '250% 100%',
              maskSize: '250% 100%',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskPosition: 'var(--mask-x, 0%) 0%',
              maskPosition: 'var(--mask-x, 0%) 0%',
            }}
            aria-hidden="true"
          >
            <path
              d="M0,44 Q720,-22 1440,44 L1440,504 Q720,438 0,504 Z"
              fill="#7CB342"
            />
          </svg>

          <div
            ref={trackRef}
            className="no-scrollbar relative z-10 flex gap-5 overflow-x-auto px-5 pb-4 snap-x snap-mandatory sm:px-8 lg:w-max lg:overflow-visible lg:px-12 lg:pb-4 will-change-transform"
          >
            {SERVICES.map(renderCard)}
          </div>

          <p className="relative z-10 mt-2 px-5 text-xs font-medium text-white/90 sm:px-8 lg:hidden">
            Swipe sideways to explore all {SERVICES.length} services →
          </p>
        </div>
      </div>
    </section>
  );
};
