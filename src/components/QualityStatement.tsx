import React, { useEffect, useId, useRef, useState } from 'react';
import { motion, MotionConfig, useInView } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';
import BlurText from './BlurText';
import { SlidingNumber } from './ui/sliding-number';

const TARGET_PATIENTS = 3000;

interface CurvedAccentLineProps {
  mirrored?: boolean;
  className?: string;
}

const CurvedAccentLine: React.FC<CurvedAccentLineProps> = ({
  mirrored = false,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const curveGradId = `qs-curve-${uid}`;
  const pathD = mirrored ? 'M12 22 Q180 0 348 22' : 'M12 6 Q180 28 348 6';

  return (
    <MotionConfig reducedMotion="user">
      <svg
        viewBox="0 0 360 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`h-6 w-52 sm:w-72 md:w-80 ${className}`}
      >
        <defs>
          <linearGradient id={curveGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9CCC65" stopOpacity="0.15" />
            <stop offset="20%" stopColor="#7CB342" stopOpacity="0.92" />
            <stop offset="50%" stopColor="#689F38" stopOpacity="1" />
            <stop offset="80%" stopColor="#7CB342" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#9CCC65" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <motion.path
          d={pathD}
          stroke={`url(#${curveGradId})`}
          strokeWidth={2.5}
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </MotionConfig>
  );
};

/**
 * Open editorial promise section directly beneath the Hero section,
 * rendered in Instrument Serif italic on the page backdrop with BlurText animations
 * and an animated 3000+ patients attended counter.
 */
export const QualityStatement: React.FC = () => {
  const statRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(statRef, { once: true, amount: 0.35 });
  const reducedMotion = useReducedMotion();
  const [patientCount, setPatientCount] = useState(0);

  useEffect(() => {
    if (!isInView || reducedMotion) return;

    const duration = 1250;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setPatientCount(Math.round(TARGET_PATIENTS * eased));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isInView, reducedMotion]);

  const displayedCount = reducedMotion ? TARGET_PATIENTS : patientCount;

  return (
    <section
      aria-label="Clinic Quality Promise"
      className="relative w-full px-5 pt-10 pb-6 text-center sm:px-8 sm:pt-14 sm:pb-6 lg:pt-14 lg:pb-2"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col items-center">
        <BlurText
          text="We Don’t Compromise on Quality,"
          effect="blur"
          animateBy="words"
          direction="top"
          staggerFrom="start"
          trigger="view"
          delay={110}
          stepDuration={0.35}
          blur={10}
          distance={36}
          threshold={0.25}
          className="justify-center text-center font-serif-italic font-normal text-3xl leading-[1.15] text-slate-900 sm:text-4xl lg:text-5xl"
        />
        <BlurText
          text="Because You Don’t Compromise on Your Smile."
          effect="blur"
          animateBy="words"
          direction="top"
          staggerFrom="start"
          trigger="view"
          delay={130}
          stepDuration={0.38}
          blur={10}
          distance={36}
          threshold={0.25}
          className="mt-2 justify-center text-center font-serif-italic font-normal text-3xl leading-[1.15] text-[#7CB342] sm:mt-3 sm:text-4xl lg:text-5xl"
        />

        <CurvedAccentLine className="mt-4 sm:mt-5" />

        <motion.div
          ref={statRef}
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{
            duration: reducedMotion ? 0 : 0.6,
            delay: reducedMotion ? 0 : 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-3 inline-flex items-center gap-3 rounded-full border border-[#7CB342]/25 bg-white/85 px-6 py-2.5 shadow-[0_12px_30px_-14px_rgba(62,107,28,0.25)] backdrop-blur-sm sm:mt-3.5"
        >
          <span
            className="inline-flex items-center font-display text-xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-2xl"
            aria-label="3000 plus"
          >
            <SlidingNumber value={displayedCount} />
            <span className="ml-0.5 text-[#7CB342]">+</span>
          </span>
          <span className="h-4 w-px bg-[#7CB342]/25" aria-hidden="true" />
          <span className="font-sans text-sm font-medium text-slate-700 sm:text-base">
            Patients Attended
          </span>
        </motion.div>

        <CurvedAccentLine mirrored className="mt-3 sm:mt-3.5" />
      </div>
    </section>
  );
};
