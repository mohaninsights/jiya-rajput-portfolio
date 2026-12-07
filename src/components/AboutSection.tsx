import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import { ABOUT_CAMERA_URL } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  onKnowMore: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onKnowMore }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingWordsRef = useRef<HTMLSpanElement[]>([]);
  const copyRef = useRef<HTMLDivElement>(null);
  const imageMaskRef = useRef<HTMLDivElement>(null);
  const timelineCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // Progressive word-by-word heading reveal
      if (headingWordsRef.current.length > 0) {
        gsap.fromTo(
          headingWordsRef.current,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
              once: true,
            },
          }
        );
      }

      // Copy & button slide up
      if (copyRef.current) {
        gsap.fromTo(
          copyRef.current,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              once: true,
            },
          }
        );
      }

      // Smooth image clip-path reveal when entering viewport
      if (imageMaskRef.current) {
        gsap.fromTo(
          imageMaskRef.current,
          { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.07 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            duration: 1.05,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: imageMaskRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }

      // Subtle parallax on mini timeline card
      if (timelineCardRef.current) {
        gsap.to(timelineCardRef.current, {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const words = [
    { text: 'Crafting', highlight: false },
    { text: 'Stories', highlight: false },
    { text: 'That', highlight: false },
    { text: 'Connect', highlight: true },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden py-20 md:py-28"
    >
      {/* Subtle section background lighting shift */}
      <div
        className="pointer-events-none absolute right-0 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(147,51,234,0.16)_0%,transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6">
          <div className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-purple-300">
            <Sparkles className="h-4 w-4 text-purple-400" aria-hidden="true" />
            <span>About Me</span>
          </div>

          <h2 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
            {words.map((word, i) => (
              <span key={word.text} className="mr-3 inline-block overflow-hidden align-bottom">
                <span
                  ref={(el) => {
                    if (el) headingWordsRef.current[i] = el;
                  }}
                  className={`inline-block ${word.highlight ? 'text-neon-purple' : ''}`}
                >
                  {word.text}
                </span>
              </span>
            ))}
          </h2>

          <div ref={copyRef} className="mt-6 space-y-4">
            <p className="max-w-xl text-base leading-relaxed text-zinc-300 md:text-[17px]">
              I&apos;m Aanya, a passionate video editor with 2+ years of experience in creating
              engaging and visually stunning content. From social media reels to professional
              videos, I bring ideas to life with creativity and precision.
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-zinc-400">
              Every frame is paced around rhythm, emotional clarity, and cohesive color grading—so
              audiences stay hooked from the opening hook to the final beat.
            </p>

            {/* Curved hand-drawn purple arrow flourish matching reference */}
            <div className="flex items-center gap-6 pt-3">
              <MagneticButton
                onClick={onKnowMore}
                cursorText="More"
                className="cta-glow group inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold text-white"
              >
                <span>Know More</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </MagneticButton>

              <svg
                viewBox="0 0 90 40"
                className="hidden h-9 w-20 text-purple-400/70 sm:block"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 28C22 34 38 14 54 18C66 21 76 16 84 8M84 8L74 9M84 8L82 18"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Right Creative Photograph & Floating NLE Timeline Card */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-[500px]">
            {/* Tilted editorial matte backdrop cards */}
            <div
              className="absolute -inset-3 -rotate-3 rounded-3xl border border-purple-500/20 bg-[#140F26]/70"
              aria-hidden="true"
            />
            <div
              className="absolute -inset-1.5 rotate-2 rounded-3xl border border-white/10 bg-[#1B1430]/60"
              aria-hidden="true"
            />

            {/* Main Clipped Image Reveal Container */}
            <div
              ref={imageMaskRef}
              className="relative overflow-hidden rounded-3xl border border-purple-400/25 bg-[#0E0A1B] shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={ABOUT_CAMERA_URL}
                  alt="Aanya framing a shot on a mirrorless cinema camera"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#06040C]/60 via-transparent to-purple-600/10"
                aria-hidden="true"
              />
            </div>

            {/* Floating Violet Heart Reaction Badge */}
            <div
              className="absolute -right-3 -top-4 z-20 flex h-12 w-12 rotate-6 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-fuchsia-600 text-white shadow-[0_10px_28px_rgba(168,85,247,0.55)]"
              aria-hidden="true"
            >
              <Heart className="h-5 w-5 fill-white" />
            </div>

            {/* Mini Live NLE Timeline Preview Card */}
            <div
              ref={timelineCardRef}
              className="glass-panel absolute -bottom-6 -right-2 z-20 w-56 rounded-xl p-3 shadow-[0_18px_40px_rgba(0,0,0,0.75)] sm:w-64"
            >
              <div className="mb-2 flex items-center justify-between text-[11px] text-zinc-300">
                <span className="font-medium text-purple-200">Main Sequence_v4</span>
                <span className="font-mono-code text-zinc-400">00:42:18</span>
              </div>
              <div className="relative space-y-1.5 overflow-hidden rounded-lg bg-black/55 p-2">
                {/* Video Track V1 */}
                <div className="flex gap-1">
                  <div className="h-3.5 w-14 rounded bg-purple-500/75" />
                  <div className="h-3.5 w-20 rounded bg-violet-500/80" />
                  <div className="h-3.5 flex-1 rounded bg-fuchsia-500/70" />
                </div>
                {/* Color / FX Track */}
                <div className="flex gap-1 pl-4">
                  <div className="h-2.5 w-16 rounded bg-sky-400/65" />
                  <div className="h-2.5 w-14 rounded bg-purple-400/65" />
                </div>
                {/* Audio Track A1 */}
                <div className="flex items-center gap-0.5 pt-0.5">
                  {Array.from({ length: 24 }).map((_, idx) => (
                    <span
                      key={idx}
                      style={{ height: `${4 + ((idx * 7) % 10)}px` }}
                      className="w-1 rounded-full bg-emerald-400/70"
                    />
                  ))}
                </div>
                {/* Animated Red/Purple Playhead */}
                <div className="animate-pulse-playhead absolute bottom-1 top-1 left-1/2 w-[1.5px] bg-purple-300 shadow-[0_0_8px_#c084fc]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
