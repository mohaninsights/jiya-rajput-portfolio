import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PROJECTS,
  PortfolioProject,
  ProjectCategory,
} from '../data/portfolioData';
import { MotionPreviewCanvas } from './MotionPreviewCanvas';

gsap.registerPlugin(ScrollTrigger);

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

interface PortfolioCardProps {
  project: PortfolioProject;
  onSelect: () => void;
}

const PortfolioCard: React.FC<PortfolioCardProps> = ({ project, onSelect }) => {
  const [hovered, setHovered] = useState(false);
  const [hoverProgress, setHoverProgress] = useState(0);

  useEffect(() => {
    if (!hovered) {
      setHoverProgress(0);
      return;
    }
    const timer = window.setInterval(() => {
      setHoverProgress((p) => (p + 0.025 >= 1 ? 0 : p + 0.025));
    }, 60);
    return () => window.clearInterval(timer);
  }, [hovered]);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="portfolio-card group relative overflow-hidden rounded-2xl border border-purple-500/20 bg-[#100B1E] shadow-[0_18px_50px_rgba(0,0,0,0.55)] transition-colors duration-300 hover:border-purple-400/60"
    >
      <button
        type="button"
        onClick={onSelect}
        data-cursor="Play"
        aria-label={`Watch ${project.title}`}
        className="relative block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
      >
        <div className="relative aspect-video w-full overflow-hidden">
          {/* Base Thumbnail */}
          <img
            src={project.thumbnail}
            alt={project.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            style={project.imageFilter ? { filter: project.imageFilter } : undefined}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Live Hover Motion Preview Canvas */}
          {hovered && (
            <div className="pointer-events-none absolute inset-0 transition-opacity duration-300">
              <MotionPreviewCanvas
                imageSrc={project.thumbnail}
                isPlaying={hovered}
                progress={hoverProgress}
                accentColor={project.canvasAccent}
                secondaryColor={project.canvasSecondary}
                lut="violet"
              />
            </div>
          )}

          {/* Measured Contrast Scrim */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-purple-950/15 transition-opacity duration-300 group-hover:from-black/95"
            aria-hidden="true"
          />

          {/* Center Animated Play Button */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-black/45 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-purple-300 group-hover:bg-purple-600/80 group-hover:shadow-[0_0_28px_rgba(168,85,247,0.75)]">
              <Play className="ml-0.5 h-5 w-5 fill-white" />
            </div>
          </div>

          {/* Bottom Revealed Project Information */}
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-[11px] font-medium text-purple-200/90">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-code">{project.duration}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{project.software[0]}</span>
            </div>
            <h3 className="mt-1 truncate font-display text-base font-bold text-white transition-transform duration-300 group-hover:translate-x-0.5 sm:text-lg">
              {project.title}
            </h3>
            <p className="mt-1 max-h-0 overflow-hidden text-xs text-zinc-300 opacity-0 transition-all duration-300 group-hover:max-h-12 group-hover:opacity-100">
              {project.impact}
            </p>
          </div>
        </div>
      </button>
    </motion.article>
  );
};

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onSelectProject }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [showAll, setShowAll] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'filmstrip'>('grid');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.portfolio-heading-block',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const visibleProjects =
    viewMode === 'filmstrip'
      ? filteredProjects
      : activeCategory === 'All' && !showAll
        ? filteredProjects.slice(0, 3)
        : filteredProjects;

  const scrollStrip = (dir: -1 | 1) => {
    if (!stripRef.current) return;
    stripRef.current.scrollBy({ left: dir * 420, behavior: 'smooth' });
  };

  return (
    <section id="portfolio" ref={sectionRef} className="relative py-20 md:py-28">
      {/* Subtle purple ambient background light */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(147,51,234,0.14)_0%,transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Top Header Row matching reference */}
        <div className="portfolio-heading-block flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-sm font-medium text-purple-300">
              <Sparkles className="h-4 w-4 text-purple-400" aria-hidden="true" />
              <span>My Portfolio</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
              Some Of My <span className="text-neon-purple">Best Work</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setViewMode('grid');
              setShowAll((prev) => !prev);
            }}
            className="group inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap text-sm font-semibold text-zinc-200 transition-colors hover:text-purple-300 sm:self-auto"
          >
            <span>{showAll ? 'Show Featured 3' : 'View All Projects'}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Category Filter Tabs + View Mode Toggle */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-purple-500/15 pb-4">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    if (category !== 'All') setShowAll(true);
                  }}
                  className={`relative shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-filter-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg border border-purple-400/40 bg-purple-600/25 shadow-[0_0_20px_rgba(168,85,247,0.22)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-purple-500/20 bg-[#100B1E] p-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                viewMode === 'grid'
                  ? 'bg-purple-600/35 text-white'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode('filmstrip')}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                viewMode === 'filmstrip'
                  ? 'bg-purple-600/35 text-white'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Filmstrip
            </button>
          </div>
        </div>

        {/* Gallery View */}
        {viewMode === 'grid' ? (
          <motion.div
            layout
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project) => (
                <PortfolioCard
                  key={project.id}
                  project={project}
                  onSelect={() => onSelectProject(project)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="relative mt-8">
            <div className="mb-4 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => scrollStrip(-1)}
                aria-label="Scroll filmstrip left"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-purple-500/25 bg-[#120D22] text-zinc-200 transition-colors hover:border-purple-400 hover:text-white"
              >
                <ArrowRight className="h-4 w-4 rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => scrollStrip(1)}
                aria-label="Scroll filmstrip right"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-purple-500/25 bg-[#120D22] text-zinc-200 transition-colors hover:border-purple-400 hover:text-white"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div
              ref={stripRef}
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
            >
              {visibleProjects.map((project) => (
                <div
                  key={project.id}
                  className="w-[85vw] shrink-0 snap-start sm:w-[420px] lg:w-[460px]"
                >
                  <PortfolioCard
                    project={project}
                    onSelect={() => onSelectProject(project)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
