'use client';

import { useEffect, useRef } from 'react';

/**
 * On-brand intro backdrop: noisy "signal" traces that settle into clean sine waves,
 * over a drifting field of linked particles (a nod to communications and qubits).
 * Pure canvas, no video file. The mouse gently pushes the particles away.
 */
export default function SignalCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const start = performance.now();
    const mouse = { x: -9999, y: -9999 };

    type P = { x: number; y: number; vx: number; vy: number; r: number };
    let particles: P[] = [];

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = w < 700 ? 38 : 80;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.4 + 0.6,
      }));
    };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    // Cheap deterministic noise: a few incommensurate sines
    const noise = (x: number, t: number, seed: number) =>
      Math.sin(x * 0.045 + t * 3.1 + seed) * 0.5 +
      Math.sin(x * 0.11 - t * 4.7 + seed * 2.3) * 0.3 +
      Math.sin(x * 0.27 + t * 7.9 + seed * 0.7) * 0.2;

    const traces = [
      { color: '99, 102, 241', phase: 0, amp: 0.16, k: 0.011, alpha: 0.9, width: 2 },
      { color: '244, 63, 94', phase: 1.7, amp: 0.12, k: 0.014, alpha: 0.65, width: 1.6 },
      { color: '165, 180, 252', phase: 3.1, amp: 0.09, k: 0.018, alpha: 0.45, width: 1.2 },
    ];

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      // 0 = pure noise, 1 = clean sine; settles over ~3.4s
      const clean = Math.min(1, Math.max(0, (t - 0.4) / 3));
      const ease = clean * clean * (3 - 2 * clean);

      ctx.clearRect(0, 0, w, h);

      // Particles and links
      for (const p of particles) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 22000) {
          const f = (1 - d2 / 22000) * 0.9;
          p.vx += (dx / Math.sqrt(d2 + 1)) * f * 0.12;
          p.vy += (dy / Math.sqrt(d2 + 1)) * f * 0.12;
        }
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;
      }
      const linkDist = w < 700 ? 90 : 130;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        ctx.fillStyle = 'rgba(165,180,252,0.75)';
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < linkDist) {
            ctx.strokeStyle = `rgba(129,140,248,${(1 - d / linkDist) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Signal traces
      const mid = h * 0.5;
      for (const tr of traces) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 4) {
          const sine = Math.sin(x * tr.k + t * 1.6 + tr.phase);
          const n = noise(x, t, tr.phase);
          const env = Math.sin((x / w) * Math.PI); // taper to the edges
          const y = mid + (sine * ease + n * (1 - ease) * 1.6) * tr.amp * h * (0.35 + 0.65 * env);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${tr.color},${tr.alpha * (0.35 + 0.65 * ease)})`;
        ctx.lineWidth = tr.width;
        ctx.shadowColor = `rgba(${tr.color},0.8)`;
        ctx.shadowBlur = 12;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener('mousemove', onMove);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
