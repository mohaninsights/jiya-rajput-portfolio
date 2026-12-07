import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FastForward, Pause, Play, RotateCcw, Sliders, X } from 'lucide-react';
import { PortfolioProject } from '../data/portfolioData';
import { LutPreset, MotionPreviewCanvas } from './MotionPreviewCanvas';

interface VideoModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

const formatTimecode = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const LUT_OPTIONS: { id: LutPreset; label: string }[] = [
  { id: 'original', label: 'Master Grade' },
  { id: 'violet', label: 'Neon Violet' },
  { id: 'amber', label: 'Warm Film' },
  { id: 'noir', label: 'Monochrome' },
];

export const VideoModal: React.FC<VideoModalProps> = ({ project, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState<1 | 1.5 | 2>(1);
  const [lut, setLut] = useState<LutPreset>('original');

  useEffect(() => {
    if (!project) return;
    setIsPlaying(true);
    setProgress(0);
    setSpeed(1);
    setLut('original');

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  // Smooth playback clock
  useEffect(() => {
    if (!project || !isPlaying) return;
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        const step = (0.05 * speed) / Math.max(12, project.durationSeconds * 0.35);
        return prev + step >= 1 ? 0 : prev + step;
      });
    }, 50);

    return () => window.clearInterval(interval);
  }, [project, isPlaying, speed]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-purple-500/30 bg-[#0B0716] shadow-[0_32px_100px_rgba(126,34,206,0.45)]"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-purple-500/15 px-6 py-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-purple-300">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.client}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                </div>
                <h3
                  id="modal-project-title"
                  className="mt-1 font-display text-xl font-bold text-white sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close video modal"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:border-purple-400 hover:bg-purple-600/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Interactive Cinema Viewport */}
            <div className="relative aspect-video w-full overflow-hidden bg-black">
              <MotionPreviewCanvas
                imageSrc={project.thumbnail}
                isPlaying={isPlaying}
                progress={progress}
                accentColor={project.canvasAccent}
                secondaryColor={project.canvasSecondary}
                lut={lut}
              />

              {/* Center Play/Pause Overlay Click Area */}
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
                className="group absolute inset-0 flex items-center justify-center focus-visible:outline-none"
              >
                <span
                  className={`flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-purple-600/75 text-white shadow-[0_0_32px_rgba(168,85,247,0.7)] backdrop-blur-md transition-all duration-200 ${
                    isPlaying
                      ? 'scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100'
                      : 'scale-100 opacity-100'
                  }`}
                >
                  {isPlaying ? (
                    <Pause className="h-6 w-6 fill-white" />
                  ) : (
                    <Play className="ml-0.5 h-6 w-6 fill-white" />
                  )}
                </span>
              </button>

              {/* Bottom Player Controls */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-black/75 to-transparent px-5 pb-4 pt-10">
                {/* Scrubbable Timeline */}
                <div className="mb-3 flex items-center gap-3">
                  <input
                    type="range"
                    min={0}
                    max={1000}
                    value={Math.round(progress * 1000)}
                    onChange={(e) => setProgress(Number(e.target.value) / 1000)}
                    aria-label="Seek video timeline"
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-purple-500"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((prev) => !prev)}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-600/80 text-white transition-colors hover:bg-purple-500"
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setProgress(0)}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:bg-white/15"
                      aria-label="Restart playback"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>

                    <span className="font-mono-code text-xs text-zinc-200">
                      {formatTimecode(progress * project.durationSeconds)} / {project.duration}
                    </span>

                    {/* Live Waveform Indicator */}
                    <div className="hidden items-center gap-0.5 sm:flex" aria-hidden="true">
                      {[8, 14, 10, 16, 12, 9, 15, 11].map((barH, idx) => (
                        <span
                          key={idx}
                          style={{
                            height: isPlaying
                              ? `${Math.max(4, Math.round(barH * (0.5 + 0.5 * Math.abs(Math.sin(progress * 40 + idx)))))}px`
                              : '4px',
                          }}
                          className="w-[2px] rounded-full bg-purple-400 transition-all duration-150"
                        />
                      ))}
                    </div>
                  </div>

                  {/* LUT Switcher & Speed Control */}
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-black/50 p-1">
                      <Sliders className="mx-1.5 h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
                      {LUT_OPTIONS.map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setLut(option.id)}
                          className={`whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                            lut === option.id
                              ? 'bg-purple-600 text-white'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSpeed((s) => (s === 1 ? 1.5 : s === 1.5 ? 2 : 1))}
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 font-mono-code text-xs text-zinc-200 transition-colors hover:border-purple-400"
                    >
                      <FastForward className="h-3 w-3 text-purple-300" />
                      <span>{speed}x</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Project Breakdown */}
            <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-12">
              <div className="md:col-span-7">
                <h4 className="text-xs font-semibold tracking-wide text-purple-300">
                  Editorial Approach
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300 md:text-base">
                  {project.summary}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 rounded-2xl border border-purple-500/15 bg-[#120D22]/80 p-4 md:col-span-5">
                <div>
                  <p className="text-xs text-zinc-400">Deliverables</p>
                  <p className="mt-1 text-sm font-medium text-white">{project.deliverables}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-400">Measured Outcome</p>
                  <p className="mt-1 text-sm font-medium text-purple-300">{project.impact}</p>
                </div>
                <div className="col-span-2 border-t border-white/10 pt-3">
                  <p className="text-xs text-zinc-400">Pipeline</p>
                  <p className="mt-1 text-sm font-medium text-zinc-200">
                    {project.software.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
