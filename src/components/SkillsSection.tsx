import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { SKILLS, SkillItem } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const SkillIcon: React.FC<{ skill: SkillItem }> = ({ skill }) => {
  switch (skill.id) {
    case 'premiere':
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#9999FF]/40 bg-[#00005B] font-display text-xl font-bold text-[#9999FF] shadow-[0_0_20px_rgba(153,153,255,0.25)]">
          Pr
        </div>
      );
    case 'after-effects':
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#A78BFA]/45 bg-[#00005B] font-display text-xl font-bold text-[#C4B5FD] shadow-[0_0_20px_rgba(167,139,250,0.28)]">
          Ae
        </div>
      );
    case 'davinci':
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-[#161326] shadow-[0_0_20px_rgba(244,114,182,0.22)]">
          <svg viewBox="0 0 40 40" className="h-8 w-8" fill="none" aria-hidden="true">
            <circle cx="20" cy="11" r="6" fill="#FB7185" />
            <circle cx="12.5" cy="24.5" r="6" fill="#38BDF8" />
            <circle cx="27.5" cy="24.5" r="6" fill="#A3E635" />
            <circle cx="20" cy="20" r="3.5" fill="#0B0816" />
          </svg>
        </div>
      );
    case 'capcut':
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-[#1A162B] shadow-[0_0_18px_rgba(255,255,255,0.12)]">
          <svg viewBox="0 0 40 40" className="h-7 w-7 text-white" fill="none" aria-hidden="true">
            <path
              d="M9 12L24 20L9 28M31 12L16 20L31 28"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case 'final-cut':
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-purple-400/35 bg-gradient-to-br from-[#231B3E] to-[#130E24] shadow-[0_0_20px_rgba(192,132,252,0.24)]">
          <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
            <rect x="7" y="15" width="26" height="17" rx="3.5" fill="#C084FC" fillOpacity="0.22" stroke="#E9D5FF" strokeWidth="1.8" />
            <path d="M7 13L31 8L32.5 13.5L8.5 18.5L7 13Z" fill="#A855F7" stroke="#E9D5FF" strokeWidth="1.4" />
            <path d="M13 10.5L16.5 15.5M21 9L24.5 14" stroke="#0B0816" strokeWidth="2" />
          </svg>
        </div>
      );
    case 'photoshop':
    default:
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#60A5FA]/45 bg-[#001E36] font-display text-xl font-bold text-[#60A5FA] shadow-[0_0_20px_rgba(96,165,250,0.25)]">
          Ps
        </div>
      );
  }
};

interface TiltCardProps {
  skill: SkillItem;
  isSelected: boolean;
  onSelect: () => void;
}

const TiltSkillCard: React.FC<TiltCardProps> = ({ skill, isSelected, onSelect }) => {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 18;
    const rx = (0.5 - py) * 18;
    setTilt({ rx, ry, gx: px * 100, gy: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onSelect}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="Inspect"
      style={{
        transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${tilt.active ? '8px' : '0px'})`,
        transition: tilt.active
          ? 'transform 0.1s ease-out, border-color 0.2s ease'
          : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease',
      }}
      className={`skill-card group relative flex flex-col items-center justify-center rounded-2xl border p-6 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
        isSelected
          ? 'border-purple-400/70 bg-[#17102B] shadow-[0_0_34px_rgba(168,85,247,0.28)]'
          : 'border-purple-500/20 bg-[#0E0A1B]/90 hover:border-purple-400/55'
      }`}
    >
      {/* Dynamic cursor-tracked specular glow */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(160px circle at ${tilt.gx}% ${tilt.gy}%, ${skill.glowColor}, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110">
        <SkillIcon skill={skill} />
      </div>

      <span className="relative z-10 mt-4 text-sm font-semibold leading-snug text-zinc-100">
        {skill.name}
      </span>
      <span className="relative z-10 mt-1 text-[11px] font-medium text-zinc-400">
        {skill.category}
      </span>
    </button>
  );
};

export const SkillsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(SKILLS[0]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-card',
        { y: 36, opacity: 0, scale: 0.94 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="relative py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-2 inline-flex items-center justify-center gap-2 text-sm font-medium text-purple-300">
            <Sparkles className="h-4 w-4 text-purple-400" aria-hidden="true" />
            <span>My Skills</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
            Tools I Work <span className="text-neon-purple">With</span>
          </h2>
        </div>

        {/* 6-Card Interactive Grid */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {SKILLS.map((skill) => (
            <TiltSkillCard
              key={skill.id}
              skill={skill}
              isSelected={selectedSkill.id === skill.id}
              onSelect={() => setSelectedSkill(skill)}
            />
          ))}
        </div>

        {/* Interactive Pipeline Detail Bar */}
        <div className="glass-panel mt-6 rounded-2xl px-6 py-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSkill.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-display text-base font-semibold text-white">
                  {selectedSkill.name}
                </span>
                <span className="text-zinc-600" aria-hidden="true">
                  ·
                </span>
                <span className="text-xs font-medium text-purple-300">
                  {selectedSkill.experience}
                </span>
              </div>
              <p className="text-sm text-zinc-300 sm:max-w-xl sm:text-right">
                {selectedSkill.highlight}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
