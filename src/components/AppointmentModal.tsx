import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { ArrowLeft, X } from 'lucide-react';
import { buildWhatsAppLink, CLINIC_CONFIG } from '../data/config';
import { SERVICES } from '../data/services';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { IconArrowUpRight } from './PremiumIcons';
import { ServiceSelect } from './ServiceSelect';

interface AppointmentModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  initialService = '',
  onClose,
}) => {
  const reducedMotion = useReducedMotion();
  const [step, setStep] = useState<'choose' | 'whatsapp'>('choose');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [serviceOverride, setServiceOverride] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submitStage, setSubmitStage] = useState<'idle' | 'sending' | 'confirmed'>('idle');
  const nameInputRef = useRef<HTMLInputElement>(null);
  const stageTimerRef = useRef<number | null>(null);
  const redirectTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const service = serviceOverride ?? (initialService || SERVICES[0].title);
  const isSubmitted = Boolean(submittedUrl);

  const clearTimers = () => {
    if (stageTimerRef.current !== null) {
      window.clearTimeout(stageTimerRef.current);
      stageTimerRef.current = null;
    }
    if (redirectTimerRef.current !== null) {
      window.clearTimeout(redirectTimerRef.current);
      redirectTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleClose = () => {
    clearTimers();
    setStep('choose');
    setSubmittedUrl(null);
    setSubmitStage('idle');
    setServiceOverride(null);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;

    const timer =
      step === 'whatsapp' && !submittedUrl
        ? window.setTimeout(() => {
            nameInputRef.current?.focus();
          }, 220)
        : null;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearTimers();
        setStep('choose');
        setSubmittedUrl(null);
        setSubmitStage('idle');
        setServiceOverride(null);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      if (timer !== null) {
        window.clearTimeout(timer);
      }
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose, step, submittedUrl]);

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const lines = [
      "Hello, I'd like to book an appointment at Mandriya Dental.",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      preferredDate ? `Preferred Date: ${preferredDate}` : null,
      `Service: ${service}`,
      message.trim() ? `Message: ${message.trim()}` : null,
    ].filter(Boolean);

    const url = buildWhatsAppLink(lines.join('\n'));
    setSubmittedUrl(url);
    setSubmitStage(reducedMotion ? 'confirmed' : 'sending');

    clearTimers();
    if (!reducedMotion) {
      stageTimerRef.current = window.setTimeout(() => {
        setSubmitStage('confirmed');
      }, 720);
    }

    const delay = reducedMotion ? 600 : 2550;
    redirectTimerRef.current = window.setTimeout(() => {
      const opened = window.open(url, '_blank', 'noopener,noreferrer');
      if (opened) {
        closeTimerRef.current = window.setTimeout(() => {
          setName('');
          setPhone('');
          setPreferredDate('');
          setMessage('');
          setStep('choose');
          setSubmittedUrl(null);
          setSubmitStage('idle');
          setServiceOverride(null);
          onClose();
        }, 450);
      }
    }, delay);
  };

  const formContainerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.045,
        delayChildren: reducedMotion ? 0 : 0.06,
      },
    },
  };

  const formItemVariants: Variants = {
    hidden: reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reducedMotion ? 0.15 : 0.36,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="appointment-modal-root"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.24, ease: 'easeOut' }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="appointment-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.15 : 0.28, ease: 'easeOut' }}
            onClick={handleClose}
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.92, y: 24 }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    transition: {
                      type: 'spring',
                      stiffness: 360,
                      damping: 28,
                      mass: 0.85,
                    },
                  }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    scale: 0.95,
                    y: 16,
                    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] },
                  }
            }
            className={`relative z-10 w-full max-w-lg ${
              isSubmitted ? 'overflow-hidden' : 'overflow-visible'
            } rounded-[28px] border border-[#7CB342]/20 bg-white p-6 shadow-[0_32px_80px_-20px_rgba(15,23,42,0.35)] sm:p-8`}
          >
            <AnimatePresence mode="wait">
              {isSubmitted && submittedUrl ? (
                <motion.div
                  key="appointment-success"
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 10 }}
                  animate={
                    reducedMotion
                      ? { opacity: 1 }
                      : {
                          opacity: 1,
                          scale: 1,
                          y: 0,
                          transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                        }
                  }
                  exit={{ opacity: 0, transition: { duration: 0.18 } }}
                  className="relative flex flex-col items-center py-6 text-center sm:py-8"
                  aria-live="polite"
                >
                  <motion.button
                    type="button"
                    onClick={handleClose}
                    whileHover={reducedMotion ? undefined : { rotate: 90, scale: 1.05 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.92 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    aria-label="Close appointment confirmation"
                    className="absolute top-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CB342]"
                  >
                    <X className="h-4 w-4" />
                  </motion.button>

                  {/* Seamless Single-Origin Morphing Badge: Orbital Spinner -> Checkmark Bloom */}
                  <div className="relative flex h-32 w-32 items-center justify-center">
                    {/* Ambient Breathing Halo */}
                    {!reducedMotion && (
                      <motion.span
                        initial={{ scale: 0.55, opacity: 0 }}
                        animate={
                          submitStage === 'confirmed'
                            ? {
                                scale: [1, 1.16, 1],
                                opacity: [0.35, 0.6, 0.35],
                                transition: {
                                  duration: 2.4,
                                  repeat: Infinity,
                                  ease: 'easeInOut',
                                },
                              }
                            : { scale: 0.72, opacity: 0.25 }
                        }
                        aria-hidden="true"
                        className="absolute inset-4 rounded-full bg-[#7CB342]/25 blur-md"
                      />
                    )}

                    {/* Persistent Outer Orbital Ring that Spins then Seamlessly Closes */}
                    <motion.svg
                      viewBox="0 0 100 100"
                      className="pointer-events-none absolute inset-2 h-28 w-28"
                      animate={
                        !reducedMotion && submitStage === 'sending'
                          ? { rotate: 360 }
                          : { rotate: 0 }
                      }
                      transition={
                        !reducedMotion && submitStage === 'sending'
                          ? { duration: 1.05, repeat: Infinity, ease: 'linear' }
                          : { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
                      }
                      aria-hidden="true"
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r="44"
                        fill="none"
                        stroke="#E8F3DA"
                        strokeWidth="3"
                      />
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="44"
                        fill="none"
                        stroke="#7CB342"
                        strokeLinecap="round"
                        transform="rotate(-90 50 50)"
                        initial={{ pathLength: 0.32, strokeWidth: 4, strokeOpacity: 1 }}
                        animate={
                          submitStage === 'confirmed'
                            ? { pathLength: 1, strokeWidth: 2.5, strokeOpacity: 0.35 }
                            : { pathLength: 0.36, strokeWidth: 4, strokeOpacity: 1 }
                        }
                        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </motion.svg>

                    {/* Concentric Ripple Waves + Radial Sparks on Lock-In */}
                    {!reducedMotion && submitStage === 'confirmed' && (
                      <>
                        <motion.span
                          initial={{ scale: 0.78, opacity: 0.65 }}
                          animate={{ scale: 1.55, opacity: 0 }}
                          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                          aria-hidden="true"
                          className="absolute inset-4 rounded-full border-2 border-[#7CB342]"
                        />
                        <motion.span
                          initial={{ scale: 0.78, opacity: 0.45 }}
                          animate={{ scale: 1.9, opacity: 0 }}
                          transition={{ duration: 1.25, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                          aria-hidden="true"
                          className="absolute inset-4 rounded-full border border-[#9CCC65]"
                        />

                        {Array.from({ length: 12 }).map((_, idx) => {
                          const angle = (idx * 30 * Math.PI) / 180;
                          const startR = 38;
                          const endR = idx % 2 === 0 ? 60 : 52;
                          return (
                            <motion.span
                              key={idx}
                              initial={{
                                x: Math.cos(angle) * startR,
                                y: Math.sin(angle) * startR,
                                scale: 0,
                                opacity: 0,
                              }}
                              animate={{
                                x: Math.cos(angle) * endR,
                                y: Math.sin(angle) * endR,
                                scale: [0, 1.15, 0],
                                opacity: [0, 0.95, 0],
                              }}
                              transition={{
                                duration: 0.95,
                                delay: 0.12 + (idx % 3) * 0.04,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              aria-hidden="true"
                              className={`absolute rounded-full ${
                                idx % 2 === 0
                                  ? 'h-2 w-2 bg-[#7CB342]'
                                  : 'h-1.5 w-1.5 bg-[#C5E1A5]'
                              }`}
                            />
                          );
                        })}
                      </>
                    )}

                    {/* Persistent Core Seed -> Spring-Expanded Checkmark Badge */}
                    <motion.div
                      initial={reducedMotion ? { scale: 1, opacity: 1 } : { scale: 0.24, opacity: 0.9 }}
                      animate={
                        submitStage === 'confirmed'
                          ? { scale: 1, opacity: 1 }
                          : { scale: [0.24, 0.3, 0.24], opacity: 0.95 }
                      }
                      transition={
                        submitStage === 'confirmed'
                          ? { type: 'spring', stiffness: 260, damping: 20, mass: 0.9 }
                          : { duration: 1.1, repeat: Infinity, ease: 'easeInOut' }
                      }
                      className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#8BC34A] via-[#7CB342] to-[#558B2F] text-white shadow-[0_20px_42px_-10px_rgba(124,179,66,0.78)]"
                    >
                      {!reducedMotion && submitStage === 'confirmed' && (
                        <motion.span
                          initial={{ x: '-140%' }}
                          animate={{ x: '160%' }}
                          transition={{
                            duration: 0.85,
                            delay: 0.38,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                        />
                      )}

                      {submitStage === 'confirmed' && (
                        <svg
                          viewBox="0 0 36 36"
                          fill="none"
                          className="relative z-10 h-10 w-10"
                          aria-hidden="true"
                        >
                          <motion.path
                            d="M9 18.5L15.2 24.5L27 12"
                            stroke="currentColor"
                            strokeWidth={3.3}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{
                              duration: reducedMotion ? 0 : 0.52,
                              delay: reducedMotion ? 0 : 0.14,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                          />
                        </svg>
                      )}
                    </motion.div>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={submitStage}
                      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-3 flex flex-col items-center"
                    >
                      <h2
                        id="appointment-modal-title"
                        className="font-display text-2xl font-bold text-slate-900"
                      >
                        {submitStage === 'sending' ? 'Sending Request...' : 'Request Ready'}
                      </h2>
                      <p className="mt-1.5 text-sm font-semibold text-[#558B2F] sm:text-base">
                        Continue on WhatsApp
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-slate-500 sm:text-sm">
                    Your appointment details for <span className="font-semibold text-slate-700">{service}</span> are ready.
                  </p>

                  {/* Smooth Progress Bar with Shimmer */}
                  <div className="relative mt-6 h-1.5 w-52 overflow-hidden rounded-full bg-[#F1F8E9]">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: reducedMotion ? 0.5 : 2.45,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="relative h-full w-full origin-left overflow-hidden rounded-full bg-gradient-to-r from-[#7CB342] via-[#9CCC65] to-[#689F38]"
                    >
                      {!reducedMotion && (
                        <motion.span
                          initial={{ x: '-100%' }}
                          animate={{ x: '260%' }}
                          transition={{
                            duration: 1.25,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          aria-hidden="true"
                          className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                        />
                      )}
                    </motion.div>
                  </div>

                  {/* Direct Continue Link in case popup was blocked */}
                  <motion.a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleClose}
                    whileHover={reducedMotion ? undefined : { scale: 1.02 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32, delay: reducedMotion ? 0.1 : 0.65 }}
                    className="mt-6 inline-flex items-center justify-center rounded-full bg-[#7CB342] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_-10px_rgba(124,179,66,0.65)] transition-colors hover:bg-[#689F38] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CB342] focus-visible:ring-offset-2"
                  >
                    Continue on WhatsApp
                  </motion.a>
                </motion.div>
              ) : step === 'choose' ? (
                <motion.div
                  key="appointment-method-choice"
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={
                    reducedMotion
                      ? { opacity: 1 }
                      : {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                        }
                  }
                  exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.16 } }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2
                        id="appointment-modal-title"
                        className="font-display text-2xl font-bold text-slate-900"
                      >
                        Book Your Visit
                      </h2>
                      <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                        {initialService ? (
                          <>
                            Choose how you’d like to book{' '}
                            <span className="font-semibold text-slate-700">{initialService}</span>.
                          </>
                        ) : (
                          'Choose how you’d like to book your appointment.'
                        )}
                      </p>
                    </div>
                    <motion.button
                      type="button"
                      onClick={handleClose}
                      whileHover={reducedMotion ? undefined : { rotate: 90, scale: 1.05 }}
                      whileTap={reducedMotion ? undefined : { scale: 0.92 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      aria-label="Close booking options"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CB342]"
                    >
                      <X className="h-4 w-4" />
                    </motion.button>
                  </div>

                  <motion.div
                    variants={formContainerVariants}
                    initial="hidden"
                    animate="visible"
                    className="mt-6 space-y-3"
                  >
                    {/* Option 1: Book by Call */}
                    <motion.a
                      variants={formItemVariants}
                      href={CLINIC_CONFIG.contact.mobileHref}
                      whileHover={reducedMotion ? undefined : { y: -1 }}
                      whileTap={reducedMotion ? undefined : { scale: 0.99 }}
                      className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-left transition-all duration-200 hover:border-[#7CB342]/60 hover:bg-[#F7FBF3] hover:shadow-[0_12px_28px_-14px_rgba(85,139,47,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CB342] focus-visible:ring-offset-2 sm:p-5"
                    >
                      <div className="flex items-center gap-3.5 sm:gap-4">
                        <div>
                          <span className="block font-display text-base font-bold text-slate-900">
                            Book by Call
                          </span>
                          <span className="mt-0.5 block text-xs text-slate-600 sm:text-sm">
                            Call{' '}
                            <span className="font-semibold text-slate-800">
                              {CLINIC_CONFIG.contact.mobileDisplay}
                            </span>{' '}
                            to schedule directly
                          </span>
                        </div>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#558B2F] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#7CB342] group-hover:bg-[#7CB342] group-hover:text-white">
                        <IconArrowUpRight className="h-4 w-4" />
                      </span>
                    </motion.a>

                    {/* Option 2: Book on WhatsApp */}
                    <motion.button
                      variants={formItemVariants}
                      type="button"
                      onClick={() => setStep('whatsapp')}
                      whileHover={reducedMotion ? undefined : { y: -1 }}
                      whileTap={reducedMotion ? undefined : { scale: 0.99 }}
                      className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-[#7CB342]/35 bg-gradient-to-br from-[#F7FBF3] to-[#EAF5DD] p-4 text-left transition-all duration-200 hover:border-[#7CB342] hover:shadow-[0_14px_30px_-14px_rgba(124,179,66,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CB342] focus-visible:ring-offset-2 sm:p-5"
                    >
                      <div className="flex items-center gap-3.5 sm:gap-4">
                        <div>
                          <span className="block font-display text-base font-bold text-slate-900">
                            Book on WhatsApp
                          </span>
                          <span className="mt-0.5 block text-xs text-slate-600 sm:text-sm">
                            Fill in your details &amp; send on WhatsApp
                          </span>
                        </div>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#7CB342] text-white transition-transform duration-300 group-hover:rotate-45 group-hover:bg-[#689F38]">
                        <IconArrowUpRight className="h-4 w-4" />
                      </span>
                    </motion.button>
                  </motion.div>

                  {/* Landline & Clinic Hours Footer */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                    <span>
                      Landline:{' '}
                      <a
                        href={CLINIC_CONFIG.contact.landlineHref}
                        className="font-semibold text-slate-700 underline decoration-slate-300 underline-offset-2 transition-colors hover:text-[#558B2F] hover:decoration-[#7CB342]"
                      >
                        {CLINIC_CONFIG.contact.landlineDisplay}
                      </a>
                    </span>
                    <span>
                      {CLINIC_CONFIG.timings.weekdaysLabel} · {CLINIC_CONFIG.timings.hours}
                    </span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="appointment-form"
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={
                    reducedMotion
                      ? { opacity: 1 }
                      : {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                        }
                  }
                  exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.16 } }}
                >
                  <button
                    type="button"
                    onClick={() => setStep('choose')}
                    className="mb-3 inline-flex items-center gap-1.5 rounded-full text-xs font-semibold text-[#558B2F] transition-colors hover:text-[#33691E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CB342]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Back to booking options</span>
                  </button>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2
                        id="appointment-modal-title"
                        className="font-display text-2xl font-bold text-slate-900"
                      >
                        Book Your Visit
                      </h2>
                      <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                        Fill in your details and we’ll open WhatsApp with your appointment request ready to send.
                      </p>
                    </div>
                    <motion.button
                      type="button"
                      onClick={handleClose}
                      whileHover={reducedMotion ? undefined : { rotate: 90, scale: 1.05 }}
                      whileTap={reducedMotion ? undefined : { scale: 0.92 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      aria-label="Close appointment form"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CB342]"
                    >
                      <X className="h-4 w-4" />
                    </motion.button>
                  </div>

                  <motion.form
                    onSubmit={handleSubmit}
                    variants={formContainerVariants}
                    initial="hidden"
                    animate="visible"
                    className="mt-6 space-y-4"
                  >
              <motion.div variants={formItemVariants} className="relative z-20 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="appt-name"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="appt-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#7CB342] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7CB342]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="appt-phone"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="appt-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#7CB342] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7CB342]/20"
                  />
                </div>
              </motion.div>

              <motion.div variants={formItemVariants} className="relative z-20 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="appt-date"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="appt-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#7CB342] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7CB342]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="appt-service"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Service
                  </label>
                  <ServiceSelect
                    id="appt-service"
                    value={service}
                    options={SERVICES.map((s) => s.title)}
                    onChange={setServiceOverride}
                  />
                </div>
              </motion.div>

              <motion.div variants={formItemVariants}>
                <label
                  htmlFor="appt-message"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Message (Optional)
                </label>
                <textarea
                  id="appt-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Preferred time slot or any questions..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#7CB342] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7CB342]/20"
                />
              </motion.div>

              <motion.div variants={formItemVariants}>
                <motion.button
                  type="submit"
                  whileHover={reducedMotion ? undefined : { scale: 1.015 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className="flex w-full items-center justify-center rounded-full bg-[#7CB342] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_26px_-10px_rgba(124,179,66,0.65)] transition-colors hover:bg-[#689F38] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CB342] focus-visible:ring-offset-2"
                >
                  <span>Send Request on WhatsApp</span>
                </motion.button>
              </motion.div>
                  </motion.form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
