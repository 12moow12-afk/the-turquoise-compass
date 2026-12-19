import React, { useEffect, useRef } from 'react';

function createMoteSprite(inner: string, mid: string, outer: string, size = 20): HTMLCanvasElement {
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext('2d');
  if (sctx) {
    const r = size / 2;
    const g = sctx.createRadialGradient(r, r, 0, r, r, r);
    g.addColorStop(0, inner);
    g.addColorStop(0.5, mid);
    g.addColorStop(1, outer);
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, size, size);
  }
  return sprite;
}

/** Lightweight pre-cached sunlit gallery dust motes (~24 FPS, zero per-frame allocations) */
export const AmbientParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const goldSprite = createMoteSprite(
      'rgba(255, 232, 163, 1)',
      'rgba(233, 185, 73, 0.38)',
      'rgba(233, 185, 73, 0)'
    );
    const turqSprite = createMoteSprite(
      'rgba(140, 233, 223, 0.95)',
      'rgba(46, 196, 182, 0.34)',
      'rgba(46, 196, 182, 0)'
    );

    let animId = 0;
    let frame = 0;
    let lastDraw = 0;
    let width = 1280;
    let height = 800;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const motes = Array.from({ length: 16 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 6 + Math.random() * 7,
      vy: -0.22 - Math.random() * 0.35,
      driftAmp: 0.2 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.12 + Math.random() * 0.2,
      isGold: i % 4 !== 0,
    }));

    const drawFrame = () => {
      frame += 0.03;
      ctx.clearRect(0, 0, width, height);
      for (const m of motes) {
        if (!prefersReducedMotion) {
          m.x += Math.sin(frame + m.phase) * m.driftAmp;
          m.y += m.vy;
          if (m.y < -20) {
            m.y = height + 20;
            m.x = Math.random() * width;
          }
          if (m.x < -20) m.x = width + 20;
          if (m.x > width + 20) m.x = -20;
        }
        ctx.globalAlpha = m.alpha;
        ctx.drawImage(
          m.isGold ? goldSprite : turqSprite,
          m.x - m.size / 2,
          m.y - m.size / 2,
          m.size,
          m.size
        );
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      animId = requestAnimationFrame(tick);
      if (document.hidden || now - lastDraw < 42) return;
      lastDraw = now;
      drawFrame();
    };

    const onVisibility = () => {
      if (!document.hidden && !prefersReducedMotion) {
        lastDraw = performance.now();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    drawFrame();
    if (!prefersReducedMotion) {
      animId = requestAnimationFrame(tick);
    }

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
      style={{ transform: 'translateZ(0)' }}
      aria-hidden="true"
    />
  );
};
