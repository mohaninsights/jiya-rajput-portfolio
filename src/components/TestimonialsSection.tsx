import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Play, Sparkles, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const TestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const emblemRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      if (emblemRef.current) {
        gsap.fromTo(
          emblemRef.current,
          { y: 40, opacity: 0, rotation: -6 },
          {
            y: 0,
            opacity: 1,
            rotation: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[index];

  return (
    <section id="testimonials" ref={sectionRef} className="relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Slider Column */}
        <div className="lg:col-span-7">
          <div className="mb-2 inline-flex items-center gap-2 text-sm font-medium text-purple-300">
            <Sparkles className="h-4 w-4 text-purple-400" aria-hidden="true" />
            <span>Testimonials</span>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
              What My Clients <span className="text-neon-purple">Say</span>
            </h2>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-purple-500/25 bg-[#120D22] text-zinc-200 transition-colors hover:border-purple-400 hover:bg-purple-600/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-purple-500/25 bg-[#120D22] text-zinc-200 transition-colors hover:border-purple-400 hover:bg-purple-600/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Interactive Testimonial Card */}
          <div className="relative mt-8 min-h-[240px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 36, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -direction * 36, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="glass-panel rounded-3xl p-6 shadow-[0_22px_60px_rgba(0,0,0,0.5)] sm:p-8"
              >
                <div className="flex items-center gap-4">
                  {/* Bespoke Client Avatar Portrait Badge */}
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${current.avatarGradient} font-display text-lg font-bold text-white ring-2 ring-purple-300/35 shadow-[0_0_24px_rgba(168,85,247,0.35)]`}
                    aria-hidden="true"
                  >
                    {current.avatarInitials}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{current.name}</h3>
                    <p className="text-xs font-medium text-zinc-400 sm:text-sm">
                      {current.role} · {current.company}
                    </p>
                    <div className="mt-1.5 flex items-center gap-1" aria-label={`${current.rating} out of 5 stars`}>
                      {Array.from({ length: current.rating }).map((_, s) => (
                        <Star
                          key={s}
                          className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <blockquote className="mt-5 text-base leading-relaxed text-zinc-200 sm:text-lg">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <p className="mt-4 text-xs font-medium text-purple-300">
                  Project: {current.projectType}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Pagination Dots */}
          <div className="mt-6 flex items-center gap-2.5">
            {TESTIMONIALS.map((item, i) => {
              const active = i === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  aria-label={`View testimonial from ${item.name}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active
                      ? 'w-7 bg-purple-400 shadow-[0_0_12px_rgba(192,132,252,0.85)]'
                      : 'w-2 bg-zinc-600 hover:bg-zinc-400'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Right 3D Floating Play Emblem & Orbiting Film Strips */}
        <div className="flex flex-col items-center justify-center lg:col-span-5">
          <div ref={emblemRef} className="relative flex flex-col items-center">
            {/* Soft neon purple radial halo */}
            <div
              className="pointer-events-none absolute inset-0 -m-10 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.34)_0%,transparent_68%)] blur-2xl"
              aria-hidden="true"
            />

            {/* Orbiting Film Ribbon SVG */}
            <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
              <svg
                viewBox="0 0 240 240"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
                aria-hidden="true"
              >
                <motion.ellipse
                  cx="120"
                  cy="120"
                  rx="102"
                  ry="48"
                  transform="rotate(-24 120 120)"
                  stroke="rgba(192,132,252,0.45)"
                  strokeWidth="1.5"
                  strokeDasharray="10 8"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
                  style={{ transformOrigin: '120px 120px' }}
                />
                <motion.ellipse
                  cx="120"
                  cy="120"
                  rx="94"
                  ry="42"
                  transform="rotate(28 120 120)"
                  stroke="rgba(147,51,234,0.5)"
                  strokeWidth="1.5"
                  animate={{ rotate: [360, 0] }}
                  transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                  style={{ transformOrigin: '120px 120px' }}
                />
              </svg>

              {/* Center 3D Rounded Play Emblem */}
              <motion.div
                whileHover={{ scale: 1.08, rotate: -3 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                className="relative z-10 flex h-28 w-36 items-center justify-center rounded-[2rem] border border-purple-300/40 bg-gradient-to-br from-purple-500 via-violet-600 to-indigo-700 shadow-[0_20px_60px_rgba(147,51,234,0.65),inset_0_2px_6px_rgba(255,255,255,0.4)]"
              >
                <Play className="ml-1.5 h-11 w-11 fill-white text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]" />
              </motion.div>
            </div>

            <p className="mt-2 font-display text-lg font-medium italic text-zinc-300">
              Thank you for the love! <span className="text-purple-400">♡</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
