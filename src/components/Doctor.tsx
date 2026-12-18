import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { CLINIC_CONFIG } from '../data/config';
import { IconArrowUpRight } from './PremiumIcons';
import { DoctorWaveBackdrop, RevealWords } from './VisualAssets';

interface DoctorProps {
  onBookClick: () => void;
  reducedMotion: boolean;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const Doctor: React.FC<DoctorProps> = ({ onBookClick, reducedMotion }) => {
  const { doctors } = CLINIC_CONFIG;

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants: Variants = {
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

  return (
    <section
      id="doctor"
      aria-labelledby="doctor-heading"
      className="relative overflow-hidden bg-[#FAFBF7] py-24 sm:py-32"
    >
      <DoctorWaveBackdrop />
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 sm:px-8">
        <div className="mb-12 max-w-2xl sm:mb-16">
          <h2
            id="doctor-heading"
            data-reveal-heading
            className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-slate-900 sm:text-5xl"
          >
            <RevealWords
              segments={[
                { text: 'Care Led by' },
                { text: 'Our Dentists', italic: true, className: 'text-[#7CB342]' },
              ]}
            />
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            Comprehensive, gentle chairside care in Sundarapuram with clear
            communication and personalized treatment planning.
          </p>
        </div>

        <div className="space-y-16 sm:space-y-20">
          {doctors.map((doc, idx) => (
            <article
              key={doc.id}
              className={`grid grid-cols-1 items-center gap-10 min-[820px]:grid-cols-12 min-[820px]:gap-12 lg:gap-16 ${
                idx > 0 ? 'border-t border-slate-200/80 pt-16 sm:pt-20' : ''
              }`}
            >
              {/* Left: Tall 4:5 Portrait Frame with 16px Green Offset Outline */}
              <motion.div
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: reducedMotion ? 0.25 : 0.6,
                  ease: EASE_OUT,
                }}
                className="mx-auto w-full max-w-[440px] min-[820px]:col-span-5 min-[820px]:max-w-none"
              >
                <div className="pr-4 pb-4">
                  <div className="relative w-full">
                    {/* 16px offset outline frame in brand green */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 translate-x-4 translate-y-4 rounded-xl border border-[#7CB342]"
                    />

                    {/* Portrait Slot */}
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_24px_60px_-20px_rgba(62,107,28,0.18)]">
                      <motion.div
                        initial={reducedMotion ? false : { scale: 1.03 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{
                          duration: reducedMotion ? 0 : 1.1,
                          ease: EASE_OUT,
                        }}
                        className="h-full w-full"
                      >
                        {doc.photoPath ? (
                          <img
                            src={doc.photoPath}
                            alt={`${doc.fullName}, ${doc.role} at Mandriya Dental`}
                            className="h-full w-full object-cover object-top"
                            loading="lazy"
                            decoding="async"
                          />
                        ) : (
                          <div
                            role="img"
                            aria-label={`${doc.fullName} portrait placeholder`}
                            className="h-full w-full bg-[#E8ECE4]"
                          />
                        )}
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right: Editorial Bio & Credentials */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 'some' }}
                className="min-[820px]:col-span-7"
              >
                <motion.h3
                  variants={itemVariants}
                  className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-slate-900 sm:text-4xl lg:text-[2.65rem]"
                >
                  <span className="font-serif-italic font-normal text-[#7CB342]">
                    {doc.name},
                  </span>{' '}
                  {doc.qualification}
                </motion.h3>

                <motion.div
                  variants={itemVariants}
                  className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-slate-200 pb-5 text-sm text-slate-700"
                >
                  <span className="font-medium text-slate-900">{doc.role}</span>
                  {doc.registrationLabel && (
                    <>
                      <span className="h-3.5 w-px bg-slate-300" aria-hidden="true" />
                      <span>{doc.registrationLabel}</span>
                    </>
                  )}
                </motion.div>

                <motion.div variants={itemVariants} className="mt-6">
                  <p className="max-w-[48ch] text-base leading-[1.7] text-slate-600 sm:text-lg sm:leading-[1.7]">
                    {doc.bio}
                  </p>
                  <p className="mt-4 font-serif-italic text-xl text-slate-700">
                    — {doc.fullName}
                  </p>
                </motion.div>

                <motion.dl
                  variants={itemVariants}
                  className={`mt-6 grid grid-cols-1 border-y border-slate-200 ${
                    doc.showLocation ? 'min-[480px]:grid-cols-2' : ''
                  }`}
                >
                  <div
                    className={`py-3.5 ${
                      doc.showLocation
                        ? 'border-b border-slate-200 min-[480px]:border-r min-[480px]:border-b-0 min-[480px]:pr-6'
                        : ''
                    }`}
                  >
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                      Qualification
                    </dt>
                    <dd className="mt-1 font-display text-base font-semibold text-slate-900">
                      {doc.qualification}
                    </dd>
                  </div>
                  {doc.showLocation && (
                    <div className="py-3.5 min-[480px]:pl-6">
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                        Clinic Location
                      </dt>
                      <dd className="mt-1 font-display text-base font-semibold text-slate-900">
                        Sundarapuram, Coimbatore
                      </dd>
                    </div>
                  )}
                </motion.dl>

                {doc.showBookButton && (
                  <motion.div variants={itemVariants} className="mt-7">
                    <button
                      type="button"
                      onClick={onBookClick}
                      className="group inline-flex items-center gap-3 rounded-full bg-[#7CB342] py-2 pl-6 pr-2 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(124,179,66,0.6)] transition-colors hover:bg-[#689F38] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CB342] focus-visible:ring-offset-2"
                    >
                      <span>Book a Consultation</span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#7CB342] transition-transform duration-300 group-hover:rotate-45">
                        <IconArrowUpRight className="h-4 w-4" />
                      </span>
                    </button>
                  </motion.div>
                )}
              </motion.div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
