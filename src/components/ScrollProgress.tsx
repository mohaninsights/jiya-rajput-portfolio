import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface ScrollProgressProps {
  onScrollTop: () => void;
}

export const ScrollProgress: React.FC<ScrollProgressProps> = ({ onScrollTop }) => {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(pct);
      setShowTop(scrollTop > 520);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <>
      {/* Top hairline neon-violet scroll progress bar */}
      <div
        className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] bg-white/5"
        aria-hidden="true"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-purple-600 via-fuchsia-400 to-violet-400 shadow-[0_0_12px_rgba(168,85,247,0.8)]"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Quick scroll-to-top button */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={onScrollTop}
            aria-label="Scroll back to top"
            data-cursor="Top"
            className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-purple-400/30 bg-[#120D22]/90 text-purple-200 shadow-[0_8px_28px_rgba(147,51,234,0.35)] backdrop-blur-md transition-colors hover:border-purple-400 hover:bg-purple-600/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};
