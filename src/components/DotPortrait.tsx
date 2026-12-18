'use client';

import { useEffect, useRef } from 'react';

/**
 * Your portrait redrawn as thousands of dots. They sit still until the pointer comes
 * near, then get pushed away and spring back, like disturbing a signal.
 */
export default function DotPortrait({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const img = new Image();
    img.src = src;
    let raf = 0;
    let dots: { hx: number; hy: number; x: number; y: number; vx: number; vy: number; r: number; g: boolean }[] = [];
    const mouse = { x: -9999, y: -9999 };
    let w = 0, h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      if (!w || !h) return;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // draw the photo the way CSS background-size: cover would, anchored at 50% 18%
      const off = document.createElement('canvas');
      off.width = w; off.height = h;
      const o = off.getContext('2d', { willReadFrequently: true })!;
      const s = Math.max(w / img.width, h / img.height);
      const dw = img.width * s, dh = img.height * s;
      o.drawImage(img, (w - dw) * 0.5, (h - dh) * 0.18, dw, dh);
      const data = o.getImageData(0, 0, w, h).data;
      const step = w > 800 ? 7 : 6;
      dots = [];
      for (let y = step / 2; y < h; y += step) {
        for (let x = step / 2; x < w; x += step) {
          const i = (Math.floor(y) * Math.floor(w) + Math.floor(x)) * 4;
          const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
          if (lum < 0.12) continue;
          const r = Math.max(0.5, lum * step * 0.52);
          dots.push({ hx: x, hy: y, x, y, vx: 0, vy: 0, r, g: lum > 0.62 });
        }
      }
    };

    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      const R = 110, R2 = R * R;
      for (const d of dots) {
        const dx = d.x - mouse.x, dy = d.y - mouse.y;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < R2) {
          const dist = Math.sqrt(dist2) || 1;
          const f = (1 - dist / R) * 5.5;
          d.vx += (dx / dist) * f; d.vy += (dy / dist) * f;
        }
        d.vx += (d.hx - d.x) * 0.06; d.vy += (d.hy - d.y) * 0.06;
        d.vx *= 0.82; d.vy *= 0.82;
        d.x += d.vx; d.y += d.vy;
        ctx.fillStyle = d.g ? '#f5c542' : 'rgba(255,255,255,0.88)';
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, 6.2832);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = mouse.y = -9999; };
    const start = () => { build(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); };

    img.onload = start;
    const ro = new ResizeObserver(() => { if (img.complete) start(); });
    ro.observe(canvas);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, [src]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
