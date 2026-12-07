import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [isActive, setIsActive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isFinePointer || prefersReduced) {
      return;
    }

    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest<HTMLElement>('[data-cursor]');
      const interactiveTarget = target?.closest<HTMLElement>('a, button, input, textarea, [role="button"]');

      if (cursorTarget) {
        setLabel(cursorTarget.dataset.cursor || '');
        setIsActive(true);
      } else if (interactiveTarget) {
        setLabel('');
        setIsActive(true);
      } else {
        setLabel('');
        setIsActive(false);
      }
    };

    const handleLeave = () => setIsVisible(false);
    const handleEnter = () => setIsVisible(true);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      cancelAnimationFrame(rafId);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden md:block" aria-hidden="true">
      {/* Inner precision dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 rounded-full bg-purple-300 transition-[width,height,opacity] duration-150 ${
          label ? 'h-0 w-0 opacity-0' : isActive ? 'h-2 w-2 opacity-90' : 'h-2 w-2 opacity-100'
        }`}
      />
      {/* Trailing magnetic ring */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ease-out ${
          label
            ? 'h-16 w-16 border-purple-400/70 bg-purple-600/85 text-[11px] font-semibold tracking-wide text-white shadow-[0_0_24px_rgba(168,85,247,0.55)] backdrop-blur-sm'
            : isActive
              ? 'h-11 w-11 border-purple-400/80 bg-purple-500/15'
              : 'h-8 w-8 border-purple-400/45 bg-transparent'
        }`}
      >
        {label ? <span>{label}</span> : null}
      </div>
    </div>
  );
};
