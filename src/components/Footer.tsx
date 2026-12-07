import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { Clapperboard, Film, Instagram, Linkedin, X, Youtube } from 'lucide-react';
import {
  HERO_PORTRAIT_URL,
  PORTFOLIO_DREAM_URL,
  PORTFOLIO_NEON_URL,
  PORTFOLIO_SILHOUETTES_URL,
} from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  const collageRef = useRef<HTMLDivElement>(null);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      if (collageRef.current) {
        gsap.fromTo(
          '.footer-frame',
          { y: 24, opacity: 0, scale: 0.94 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.08,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const socialLinks = [
    { label: 'YouTube', icon: Youtube, href: '#portfolio' },
    { label: 'Instagram', icon: Instagram, href: '#portfolio' },
    { label: 'LinkedIn', icon: Linkedin, href: '#contact' },
    { label: 'Showreel Archive', icon: Film, href: '#portfolio' },
  ];

  const collageFrames = [
    { src: PORTFOLIO_SILHOUETTES_URL, alt: 'Travel expedition frame', rot: '-rotate-6', y: 'translate-y-2' },
    { src: HERO_PORTRAIT_URL, alt: 'Studio portrait frame', rot: '-rotate-2', y: '-translate-y-1' },
    { src: PORTFOLIO_DREAM_URL, alt: 'Documentary portrait frame', rot: 'rotate-3', y: '-translate-y-2' },
    { src: PORTFOLIO_NEON_URL, alt: 'Neon cityscape frame', rot: 'rotate-6', y: 'translate-y-2' },
  ];

  return (
    <footer ref={footerRef} className="relative border-t border-purple-500/15 bg-[#05030A] pt-14 pb-8">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12">
          {/* Left Brand & Socials */}
          <div className="md:col-span-6">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-violet-700 shadow-[0_0_20px_rgba(168,85,247,0.5)]">
                <Clapperboard className="h-4 w-4 text-white" />
              </span>
              <span>
                Editora<span className="text-purple-400">.</span>
              </span>
            </a>

            <p className="mt-3 text-sm font-medium text-zinc-400">
              Edit <span className="text-purple-400">·</span> Create{' '}
              <span className="text-purple-400">·</span> Inspire
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    whileHover={{ y: -3, scale: 1.06 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                    aria-label={item.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-purple-500/25 bg-[#100B1E] text-zinc-300 transition-colors hover:border-purple-400 hover:bg-purple-600/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Right Fanned Frame Collage matching reference */}
          <div ref={collageRef} className="flex justify-start md:col-span-6 md:justify-end">
            <div className="flex items-center -space-x-4 sm:-space-x-3">
              {collageFrames.map((frame, i) => (
                <div
                  key={i}
                  className={`footer-frame relative h-28 w-20 overflow-hidden rounded-xl border border-purple-400/30 bg-[#120D22] shadow-[0_14px_30px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:z-20 hover:-translate-y-2 hover:scale-105 sm:h-32 sm:w-24 ${frame.rot} ${frame.y}`}
                >
                  <img
                    src={frame.src}
                    alt={frame.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-purple-950/50 via-transparent to-transparent" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© 2026 Editora. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              className="transition-colors hover:text-purple-300"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              className="transition-colors hover:text-purple-300"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Clean Legal Info Modal */}
      <AnimatePresence>
        {legalDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLegalDoc(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel w-full max-w-lg rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="font-display text-lg font-bold text-white">
                  {legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
                </h3>
                <button
                  type="button"
                  onClick={() => setLegalDoc(null)}
                  aria-label="Close dialog"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-zinc-300 hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                {legalDoc === 'privacy'
                  ? 'Inquiries submitted through the Editora. portfolio contact form are used solely to discuss creative video production, editing timelines, and project deliverables. Your contact details are never shared with third parties.'
                  : 'All editing reels, color grading showcases, and motion previews displayed on Editora. are portfolio works produced by Aanya Sharma for creative demonstration. Commercial usage and licensing terms are established per project agreement.'}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};
