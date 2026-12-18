'use client';

import { useEffect, useRef } from 'react';

/** The intro's grain sphere, back for the ending. Light 2D canvas, pauses off-screen, cursor pushes the grain. */
export default function GrainSphere({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const N = window.innerWidth < 700 ? 2600 : 5200;
    const L = [0.55, 0.6, 0.6];
    const pts: { x: number; y: number; z: number; g: boolean }[] = [];
    while (pts.length < N) {
      const u = Math.random() * 2 - 1, t = Math.random() * Math.PI * 2, q = Math.sqrt(1 - u * u);
      const x = q * Math.cos(t), y = u, z = q * Math.sin(t);
      const lit = Math.max(0, (x * L[0] + y * L[1] + z * L[2]) / 1.0) * 0.5 + 0.5;
      if (Math.random() < 0.1 + 0.9 * Math.pow(lit, 2.2)) pts.push({ x, y, z, g: Math.random() < 0.06 });
    }
    let w = 0, h = 0, raf = 0, running = false, t0 = performance.now();
    const m = { x: -9999, y: -9999 };
    const size = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = (now: number) => {
      const a = ((now - t0) / 1000) * 0.14, ca = Math.cos(a), sa = Math.sin(a);
      const R = Math.min(w, h) * 0.42, cx = w * 0.5, cy = h * 0.5;
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        const x = p.x * ca - p.z * sa, z = p.x * sa + p.z * ca, y = p.y;
        let sx = cx + x * R, sy = cy + y * R * 0.98;
        const dx = sx - m.x, dy = sy - m.y, d2 = dx * dx + dy * dy;
        if (d2 < 14400) { const d = Math.sqrt(d2) || 1, f = (1 - d / 120) * 26; sx += (dx / d) * f; sy += (dy / d) * f; }
        const depth = (z + 1) / 2;
        ctx.fillStyle = p.g ? `rgba(245,197,66,${0.5 + depth * 0.5})` : `rgba(255,255,255,${0.15 + depth * 0.6})`;
        ctx.fillRect(sx, sy, 2.1, 2.1);
      }
      if (running) raf = requestAnimationFrame(draw);
    };
    size();
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; raf = requestAnimationFrame(draw); }
      if (!e.isIntersecting) { running = false; cancelAnimationFrame(raf); }
    });
    io.observe(canvas);
    if (reduced) draw(t0);
    const ro = new ResizeObserver(() => { size(); if (reduced) draw(t0); });
    ro.observe(canvas);
    const mv = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; };
    window.addEventListener('pointermove', mv);
    return () => { running = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); window.removeEventListener('pointermove', mv); };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
