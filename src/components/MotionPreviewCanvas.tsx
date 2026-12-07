import React, { useEffect, useRef } from 'react';

export type LutPreset = 'original' | 'violet' | 'amber' | 'noir';

interface MotionPreviewCanvasProps {
  imageSrc: string;
  isPlaying: boolean;
  progress: number; // 0 to 1
  accentColor: string;
  secondaryColor: string;
  lut?: LutPreset;
  className?: string;
}

export const MotionPreviewCanvas: React.FC<MotionPreviewCanvasProps> = ({
  imageSrc,
  isPlaying,
  progress,
  accentColor,
  secondaryColor,
  lut = 'original',
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const progressRef = useRef(progress);
  progressRef.current = progress;

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageSrc;
    img.onload = () => {
      imgRef.current = img;
    };
  }, [imageSrc]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let time = 0;

    const particles = Array.from({ length: 18 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      r: 1.5 + (i % 4) * 1.2,
      speed: 0.15 + (i % 5) * 0.08,
    }));

    const renderFrame = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      if (isPlaying) {
        time += 0.018;
      }

      const p = progressRef.current;
      const img = imgRef.current;

      // Apply LUT filter
      if (lut === 'violet') {
        ctx.filter = 'contrast(1.12) saturate(1.25) hue-rotate(8deg)';
      } else if (lut === 'amber') {
        ctx.filter = 'contrast(1.08) saturate(1.2) sepia(0.18)';
      } else if (lut === 'noir') {
        ctx.filter = 'grayscale(1) contrast(1.24) brightness(0.95)';
      } else {
        ctx.filter = 'none';
      }

      if (img) {
        // Smooth cinematic Ken Burns zoom + pan driven by playhead & live motion
        const zoom = 1.04 + Math.sin(p * Math.PI) * 0.08 + (isPlaying ? Math.sin(time * 0.8) * 0.015 : 0);
        const imgAspect = img.width / img.height;
        const canvasAspect = w / h;

        let drawW = w * zoom;
        let drawH = h * zoom;
        if (imgAspect > canvasAspect) {
          drawH = h * zoom;
          drawW = drawH * imgAspect;
        } else {
          drawW = w * zoom;
          drawH = drawW / imgAspect;
        }

        const panX = (w - drawW) / 2 + Math.sin(p * Math.PI * 2 + time * 0.4) * 14;
        const panY = (h - drawH) / 2 + Math.cos(p * Math.PI * 2 + time * 0.3) * 8;
        ctx.drawImage(img, panX, panY, drawW, drawH);
      } else {
        const bgGrad = ctx.createLinearGradient(0, 0, w, h);
        bgGrad.addColorStop(0, '#120826');
        bgGrad.addColorStop(1, '#06040c');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);
      }

      ctx.filter = 'none';

      // Anamorphic horizontal light sweep
      const sweepX = ((p * 1.4 + time * 0.12) % 1.4) * w - w * 0.2;
      const flare = ctx.createRadialGradient(sweepX, h * 0.42, 4, sweepX, h * 0.42, w * 0.42);
      flare.addColorStop(0, `${accentColor}44`);
      flare.addColorStop(0.45, `${secondaryColor}1e`);
      flare.addColorStop(1, 'transparent');
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = flare;
      ctx.fillRect(0, 0, w, h);

      // Subtle floating bokeh embers
      particles.forEach((pt, idx) => {
        const px = ((pt.x + time * pt.speed * 0.08 + p * 0.25) % 1) * w;
        const py = ((pt.y - time * pt.speed * 0.05 + 1) % 1) * h;
        ctx.beginPath();
        ctx.arc(px, py, pt.r, 0, Math.PI * 2);
        ctx.fillStyle = idx % 2 === 0 ? `${accentColor}55` : `${secondaryColor}44`;
        ctx.fill();
      });

      ctx.globalCompositeOperation = 'source-over';

      // Subtle cinema vignette
      const vig = ctx.createRadialGradient(w / 2, h / 2, w * 0.28, w / 2, h / 2, w * 0.72);
      vig.addColorStop(0, 'transparent');
      vig.addColorStop(1, 'rgba(4, 2, 10, 0.55)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      if (isPlaying) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
    if (isPlaying) {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => cancelAnimationFrame(rafId);
  }, [imageSrc, isPlaying, progress, accentColor, secondaryColor, lut]);

  return (
    <canvas
      ref={canvasRef}
      width={960}
      height={540}
      className={`h-full w-full object-cover ${className}`}
    />
  );
};
