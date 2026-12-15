import React, { useEffect, useRef } from 'react';
import { REVIEWS, type PatientReview } from '../data/reviews';
import { IconStar } from './PremiumIcons';
import { RevealWords, SectionEyebrow } from './VisualAssets';

interface ReviewsProps {
  scrollVelocityRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

const ReviewCard: React.FC<{ review: PatientReview }> = ({ review }) => (
  <article className="w-[310px] shrink-0 rounded-[22px] border border-[#7CB342]/22 bg-white/90 p-6 shadow-[0_14px_34px_-18px_rgba(124,179,66,0.2)] backdrop-blur-md sm:w-[360px]">
    <div className="flex items-baseline justify-between gap-2">
      <h3 className="font-display text-base font-semibold tracking-tight text-slate-900">
        {review.theme}
      </h3>
      <span className="shrink-0 text-xs font-medium text-slate-400">{review.source}</span>
    </div>

    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{review.text}</p>

    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
      <span className="font-display text-sm font-semibold text-slate-900">
        {review.name}
      </span>
      <div className="flex items-center gap-0.5 text-amber-400" aria-label="Rated 5 out of 5">
        {Array.from({ length: 5 }).map((_, i) => (
          <IconStar key={i} className="h-3.5 w-3.5" />
        ))}
      </div>
    </div>
  </article>
);

export const Reviews: React.FC<ReviewsProps> = ({
  scrollVelocityRef,
  reducedMotion,
}) => {
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  const row1Items = [...REVIEWS, ...REVIEWS];
  const row2Items = [...REVIEWS.slice(3), ...REVIEWS.slice(0, 3), ...REVIEWS.slice(3), ...REVIEWS.slice(0, 3)];

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    let x1 = 0;
    let x2 = 0;
    let initialized = false;

    const baseSpeed = 0.45; // slow calm drift

    const tick = () => {
      const r1 = row1Ref.current;
      const r2 = row2Ref.current;
      if (r1 && r2) {
        const half1 = r1.scrollWidth / 2;
        const half2 = r2.scrollWidth / 2;

        if (!initialized && half2 > 0) {
          x2 = -half2;
          initialized = true;
        }

        // Speeds up subtly with Lenis scroll velocity
        const velocityBoost = Math.min(3.5, Math.abs(scrollVelocityRef.current) * 0.08);
        const step = baseSpeed + velocityBoost;

        x1 -= step;
        if (half1 > 0 && Math.abs(x1) >= half1) {
          x1 += half1;
        }

        x2 += step * 0.92;
        if (half2 > 0 && x2 >= 0) {
          x2 -= half2;
        }

        r1.style.transform = `translate3d(${x1}px, 0, 0)`;
        r2.style.transform = `translate3d(${x2}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, scrollVelocityRef]);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="relative overflow-hidden py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div>
          <SectionEyebrow label="What Our Patients Say" />
          <h2
            id="reviews-heading"
            data-reveal-heading
            className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl"
          >
            <RevealWords
              segments={[
                { text: 'Trusted by' },
                { text: 'Patients', italic: true, className: 'text-[#7CB342]' },
                { text: 'in Sundarapuram' },
              ]}
            />
          </h2>
        </div>
      </div>

      {/* Marquee Rows (or clean static grid when prefers-reduced-motion is enabled) */}
      {reducedMotion ? (
        <div className="mx-auto mt-12 grid max-w-[1320px] grid-cols-1 items-start gap-5 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          {REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      ) : (
        <div className="relative mt-12 space-y-5">
          {/* Soft edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#F7FBF3] to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#F7FBF3] to-transparent sm:w-28"
          />

          {/* Row 1 -> moves left */}
          <div className="overflow-hidden">
            <div ref={row1Ref} className="flex w-max items-start gap-5 will-change-transform">
              {row1Items.map((rev, i) => (
                <ReviewCard key={`r1-${rev.id}-${i}`} review={rev} />
              ))}
            </div>
          </div>

          {/* Row 2 -> moves right */}
          <div className="overflow-hidden">
            <div ref={row2Ref} className="flex w-max items-start gap-5 will-change-transform">
              {row2Items.map((rev, i) => (
                <ReviewCard key={`r2-${rev.id}-${i}`} review={rev} />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
