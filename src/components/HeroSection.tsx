import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Award, Briefcase, Clock, Film, Play, Sparkles } from 'lucide-react';
import { HERO_PORTRAIT_URL, HERO_STATS } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onExploreWork: () => void;
  onOpenShowreel: () => void;
  loaderFinished: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWork,
  onOpenShowreel,
  loaderFinished,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const filmDecoRef = useRef<HTMLDivElement>(null);
  const glowOrbRef = useRef<HTMLDivElement>(null);

  const [counts, setCounts] = useState<number[]>(HERO_STATS.map((s) => s.numericTarget));

  // Animated count-up for stats bar when hero finishes loading
  useEffect(() => {
    if (!loaderFinished) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = HERO_STATS.map((s) => s.numericTarget);
    const start = performance.now();
    const duration = 1100;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setCounts(targets.map((t) => Math.max(1, Math.round(t * eased))));
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [loaderFinished]);

  // GSAP parallax on scroll for portrait, film strips, and purple aura
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      if (portraitWrapRef.current) {
        gsap.to(portraitWrapRef.current, {
          yPercent: 10,
          scale: 0.96,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }

      if (filmDecoRef.current) {
        gsap.to(filmDecoRef.current, {
          yPercent: -18,
          rotation: -4,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }

      if (glowOrbRef.current) {
        gsap.to(glowOrbRef.current, {
          yPercent: 22,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.9,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const firstNameChars = 'Aanya'.split('');
  const lastNameChars = 'Sharma'.split('');

  const statIcons = [Clock, Briefcase, Award];

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-32"
    >
      {/* Ambient cinematic purple lighting */}
      <div
        ref={glowOrbRef}
        className="pointer-events-none absolute -right-24 top-10 h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.34)_0%,rgba(109,40,217,0.16)_45%,transparent_72%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 top-36 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(126,34,206,0.22)_0%,transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Main Hero Split */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Typographic Column */}
          <div className="relative z-10 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="mb-3 inline-flex items-center gap-2 text-lg font-medium text-zinc-200 md:text-xl"
            >
              <Sparkles className="h-4 w-4 text-purple-400" aria-hidden="true" />
              <span>Hello, I&apos;m</span>
            </motion.div>

            {/* Character-by-character staggered display headline */}
            <h1 className="font-display text-[clamp(3.15rem,6vw,4.9rem)] font-extrabold leading-[1.03] tracking-tight text-white">
              <span className="block overflow-hidden">
                {firstNameChars.map((char, idx) => (
                  <motion.span
                    key={`first-${idx}`}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={loaderFinished ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08 + idx * 0.038,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
              <span className="block overflow-hidden">
                {lastNameChars.map((char, idx) => (
                  <motion.span
                    key={`last-${idx}`}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={loaderFinished ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
                    transition={{
                      duration: 0.58,
                      delay: 0.24 + idx * 0.038,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="text-neon-purple inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={loaderFinished ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-display text-xl font-semibold text-zinc-100 md:text-2xl"
            >
              Video Editor &amp; Content Creator
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={loaderFinished ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.6, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 flex items-center gap-2 text-base text-zinc-300 md:text-lg"
            >
              <span>Turning Ideas into Visual Stories</span>
              <span className="text-purple-400" aria-hidden="true">
                ✦
              </span>
            </motion.p>

            {/* Primary CTA */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={loaderFinished ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.6, delay: 0.66, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={onExploreWork}
                cursorText="Explore"
                className="cta-glow group inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-base font-semibold text-white"
              >
                <span>Explore My Work</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </MagneticButton>

              <button
                type="button"
                onClick={onOpenShowreel}
                data-cursor="Reel"
                className="inline-flex items-center gap-2.5 rounded-full border border-purple-400/25 bg-white/[0.03] px-5 py-3.5 text-sm font-medium text-zinc-200 transition-colors hover:border-purple-400/60 hover:bg-purple-500/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <Play className="h-4 w-4 fill-purple-400 text-purple-400" />
                <span>Watch 2026 Showreel</span>
              </button>
            </motion.div>
          </div>

          {/* Right Portrait Column with Neon Light Streaks & Floating Film Elements */}
          <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
            <div ref={portraitWrapRef} className="relative w-full max-w-[460px]">
              {/* Subtle Floating Film Strips & Clapperboard behind portrait */}
              <div
                ref={filmDecoRef}
                className="pointer-events-none absolute -inset-6 z-0"
                aria-hidden="true"
              >
                {/* Floating Film Strip SVG Top Left */}
                <svg
                  viewBox="0 0 120 140"
                  className="absolute -left-6 top-6 h-32 w-28 -rotate-12 text-purple-400/20"
                  fill="none"
                >
                  <rect
                    x="10"
                    y="10"
                    width="90"
                    height="120"
                    rx="8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="rgba(168,85,247,0.06)"
                  />
                  {[22, 46, 70, 94].map((y) => (
                    <React.Fragment key={y}>
                      <rect x="17" y={y} width="9" height="14" rx="2" fill="currentColor" />
                      <rect x="84" y={y} width="9" height="14" rx="2" fill="currentColor" />
                    </React.Fragment>
                  ))}
                  <rect
                    x="32"
                    y="24"
                    width="46"
                    height="36"
                    rx="4"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="32"
                    y="72"
                    width="46"
                    height="36"
                    rx="4"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>

                {/* Floating Clapperboard Top Right */}
                <svg
                  viewBox="0 0 110 100"
                  className="absolute -right-4 top-20 h-24 w-28 rotate-12 text-violet-300/25"
                  fill="none"
                >
                  <rect
                    x="12"
                    y="32"
                    width="82"
                    height="56"
                    rx="7"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="rgba(139,92,246,0.07)"
                  />
                  <path
                    d="M12 32L86 16L90 29L16 45L12 32Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="rgba(168,85,247,0.1)"
                  />
                </svg>
              </div>

              {/* Animated Neon Violet Light Rings framing the portrait */}
              <svg
                viewBox="0 0 500 560"
                className="pointer-events-none absolute -inset-4 z-20 h-[calc(100%+2rem)] w-[calc(100%+2rem)]"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="neonOrbit" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#E879F9" stopOpacity="0.95" />
                    <stop offset="50%" stopColor="#A855F7" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.1" />
                  </linearGradient>
                  <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <motion.ellipse
                  cx="255"
                  cy="280"
                  rx="208"
                  ry="236"
                  transform="rotate(-14 255 280)"
                  stroke="url(#neonOrbit)"
                  strokeWidth="2.5"
                  strokeDasharray="520 220"
                  filter="url(#neonGlow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={
                    loaderFinished
                      ? { pathLength: 1, opacity: 0.9 }
                      : { pathLength: 0, opacity: 0 }
                  }
                  transition={{ duration: 1.4, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.ellipse
                  cx="245"
                  cy="295"
                  rx="186"
                  ry="215"
                  transform="rotate(12 245 295)"
                  stroke="url(#neonOrbit)"
                  strokeWidth="1.5"
                  strokeDasharray="340 360"
                  opacity="0.55"
                  initial={{ pathLength: 0 }}
                  animate={loaderFinished ? { pathLength: 1 } : { pathLength: 0 }}
                  transition={{ duration: 1.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>

              {/* Main Hero Portrait Frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={loaderFinished ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 overflow-hidden rounded-[2rem] border border-purple-500/25 bg-[#100B1E] shadow-[0_24px_80px_rgba(126,34,206,0.32)]"
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={HERO_PORTRAIT_URL}
                    alt="Aanya Sharma wearing studio headphones in purple cinematic studio light"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                {/* Soft bottom vignette for seamless blend into canvas */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06040C] via-transparent to-purple-950/15"
                  aria-hidden="true"
                />
              </motion.div>

              {/* Glassmorphism Floating Studio Badge matching reference */}
              <motion.div
                initial={{ opacity: 0, y: 20, x: 16 }}
                animate={
                  loaderFinished ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y: 20, x: 16 }
                }
                transition={{ duration: 0.7, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="glass-panel absolute -bottom-2 right-2 z-30 flex items-center gap-3.5 rounded-2xl px-4 py-3 shadow-[0_14px_40px_rgba(0,0,0,0.6)] sm:right-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600/25 text-purple-300 ring-1 ring-purple-400/35">
                  <Film className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Video Editor</p>
                  <div className="mt-1 flex items-center gap-1" aria-hidden="true">
                    {[10, 18, 13, 22, 15, 20, 12, 17].map((h, i) => (
                      <motion.span
                        key={i}
                        animate={{ scaleY: [0.55, 1, 0.65, 0.95, 0.55] }}
                        transition={{
                          duration: 1.5 + i * 0.12,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        style={{ height: `${h * 0.65}px` }}
                        className="w-[2.5px] origin-bottom rounded-full bg-gradient-to-t from-purple-600 to-fuchsia-300"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={loaderFinished ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-10 flex flex-col items-center gap-2"
        >
          <span className="text-xs font-medium tracking-wide text-zinc-400">Scroll Down</span>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            aria-label="Scroll down to About section"
            className="flex h-10 w-6 items-start justify-center rounded-full border border-purple-400/40 bg-purple-950/20 p-1.5 transition-colors hover:border-purple-400"
          >
            <motion.span
              animate={{ y: [0, 12, 0], opacity: [1, 0.4, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-2 w-1 rounded-full bg-purple-400"
            />
          </a>
        </motion.div>

        {/* Full-Width Glass Stats Bar directly below Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={loaderFinished ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.7, delay: 0.78, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel mt-10 grid grid-cols-1 divide-y divide-purple-500/15 rounded-2xl px-6 py-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {HERO_STATS.map((stat, index) => {
            const Icon = statIcons[index];
            return (
              <div
                key={stat.id}
                className="flex items-center justify-start gap-4 py-3 sm:justify-center sm:px-6 sm:py-1"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-600/15 text-purple-300">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-xl font-bold tabular-nums text-white md:text-2xl">
                    {counts[index]}
                    {stat.suffix}
                  </p>
                  <p className="text-xs font-medium text-zinc-400 md:text-sm">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
