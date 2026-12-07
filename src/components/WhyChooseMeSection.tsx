import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Play, Sparkles } from 'lucide-react';
import { STUDIO_SUITE_URL, WHY_CHOOSE_ITEMS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface WhyChooseMeSectionProps {
  onOpenShowreel: () => void;
}

export const WhyChooseMeSection: React.FC<WhyChooseMeSectionProps> = ({ onOpenShowreel }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const studioImgRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>(WHY_CHOOSE_ITEMS[0].id);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      if (studioImgRef.current) {
        gsap.fromTo(
          studioImgRef.current,
          { scale: 0.9, opacity: 0, y: 30 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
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

      gsap.fromTo(
        '.why-item',
        { x: 28, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.11,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="why-me" ref={sectionRef} className="relative py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left Editing Workstation Visual */}
        <div className="lg:col-span-6">
          <div
            ref={studioImgRef}
            className="group relative overflow-hidden rounded-3xl border border-purple-500/25 bg-[#0D0919] shadow-[0_24px_80px_rgba(126,34,206,0.22)]"
          >
            <button
              type="button"
              onClick={onOpenShowreel}
              data-cursor="Watch"
              aria-label="Play studio workflow showreel"
              className="relative block aspect-[16/10] w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <img
                src={STUDIO_SUITE_URL}
                alt="Dual calibrated monitors inside Aanya's purple-lit editing studio"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-purple-950/20"
                aria-hidden="true"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-purple-600/70 text-white shadow-[0_0_32px_rgba(168,85,247,0.7)] backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                  <Play className="ml-0.5 h-6 w-6 fill-white" />
                </span>
              </div>
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-medium text-zinc-200">
                <span>Calibrated 4K Grading Suite</span>
                <span className="font-mono-code text-purple-300">Watch Reel · 00:45</span>
              </div>
            </button>
          </div>
        </div>

        {/* Right Value Propositions */}
        <div className="lg:col-span-6">
          <div className="mb-2 inline-flex items-center gap-2 text-sm font-medium text-purple-300">
            <Sparkles className="h-4 w-4 text-purple-400" aria-hidden="true" />
            <span>Why Choose Me?</span>
          </div>

          <h2 className="font-display text-3xl font-bold leading-[1.14] tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
            A Perfect Blend <br className="hidden sm:block" />
            Of <span className="text-neon-purple">Creativity &amp; Skill</span>
          </h2>

          <div className="mt-8 space-y-3">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  onMouseEnter={() => setActiveId(item.id)}
                  className={`why-item w-full rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
                    isActive
                      ? 'border-purple-400/50 bg-[#150E28]/90 shadow-[0_10px_30px_rgba(147,51,234,0.18)]'
                      : 'border-purple-500/10 bg-transparent hover:border-purple-500/30 hover:bg-white/[0.02]'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isActive
                          ? 'border-purple-400 bg-purple-600 text-white shadow-[0_0_14px_rgba(168,85,247,0.7)]'
                          : 'border-purple-400/45 bg-purple-500/15 text-purple-300'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.6]" />
                    </span>
                    <span className="font-display text-base font-semibold text-white sm:text-lg">
                      {item.title}
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: 'auto', marginTop: 8 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden pl-10 text-sm leading-relaxed text-zinc-300"
                      >
                        {item.detail}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
