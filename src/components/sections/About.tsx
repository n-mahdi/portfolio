'use client';

import { useEffect, useRef, useState } from 'react';
import ScrollReveal from '@/components/ScrollReveal';
import styles from './AboutSignal.module.css';

// One waveform per thing I am. Each is a different kind of signal.
const topics = [
  { id: 'quantum', name: 'Quantum', line: 'Why I picked Computer Engineering.' },
  { id: 'signals', name: 'Signals', line: 'Majoring in Advanced Next Generation Communications.' },
  { id: 'product', name: 'Product', line: 'Product Management intern at YTL Communications, 2026.' },
  { id: 'athlete', name: 'Athlete', line: 'State-level dodgeball. Two-time UTP Super Sport champion.' },
] as const;

const TAU = Math.PI * 2;
// returns -1..1 for x in 0..1
function wave(kind: number, x: number, t: number): number {
  switch (kind) {
    case 0: // two close frequencies: superposition and its beat
      return 0.5 * (Math.sin(TAU * (3 * x - 0.25 * t)) + Math.sin(TAU * (3.7 * x + 0.2 * t)));
    case 1: // a carrier whose strength rises and falls
      return Math.sin(TAU * (22 * x - 0.9 * t)) * (0.55 + 0.45 * Math.sin(TAU * (1.4 * x - 0.15 * t)));
    case 2: // steps: decisions, not curves
      return Math.tanh(7 * Math.sin(TAU * (2.4 * x - 0.12 * t))) * 0.85;
    default: { // a pulse that spikes and recovers
      const p = (((x * 3 - 0.12 * t) % 1) + 1) % 1;
      const g = (c: number, w: number, a: number) => a * Math.exp(-Math.pow((p - c) / w, 2));
      return g(0.3, 0.018, -0.25) + g(0.34, 0.014, 1) + g(0.38, 0.02, -0.5) + g(0.62, 0.06, 0.22);
    }
  }
}

export default function About() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(0);
  const paused = useRef(false);
  const visible = useRef(false);
  activeRef.current = active;

  // cycles by itself while on screen; stops when you touch it
  useEffect(() => {
    const t = setInterval(() => {
      if (visible.current && !paused.current) setActive((a) => (a + 1) % topics.length);
    }, 4200);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0, running = false;
    let prev = 0, cur = 0, mix = 1, shown = 0;
    const m = { x: -1, y: 0 }; // pointer in 0..1 across the canvas, -1 when away
    const t0 = performance.now();

    const size = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = (now: number) => {
      const t = (now - t0) / 1000;
      if (activeRef.current !== shown) { prev = cur; cur = activeRef.current; shown = cur; mix = 0; }
      mix = Math.min(1, mix + 0.035);
      const e = mix * mix * (3 - 2 * mix);
      ctx.clearRect(0, 0, w, h);
      // faint centre line
      ctx.strokeStyle = 'rgba(255,255,255,.12)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();

      const amp = h * 0.36;
      const steps = Math.max(120, Math.floor(w / 3));
      for (let pass = 0; pass < 2; pass++) {
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const x = i / steps;
          let y = wave(prev, x, t) * (1 - e) + wave(cur, x, t) * e;
          if (m.x >= 0) y += Math.exp(-Math.pow((x - m.x) / 0.07, 2)) * (m.y - 0.5) * 1.6; // the pointer bends the signal
          const py = h / 2 - y * amp - (pass ? 7 : 0);
          if (i === 0) ctx.moveTo(0, py); else ctx.lineTo(x * w, py);
        }
        ctx.lineWidth = pass ? 1 : 2.4;
        ctx.strokeStyle = pass ? 'rgba(255,255,255,.28)' : '#f5c542';
        ctx.stroke();
      }
      if (running) raf = requestAnimationFrame(draw);
    };

    size();
    const io = new IntersectionObserver(([en]) => {
      visible.current = en.isIntersecting;
      if (en.isIntersecting && !running && !reduced) { running = true; raf = requestAnimationFrame(draw); }
      if (!en.isIntersecting) { running = false; cancelAnimationFrame(raf); }
    });
    io.observe(canvas);
    if (reduced) draw(t0 + 1000);
    const ro = new ResizeObserver(() => { size(); if (reduced) draw(t0 + 1000); });
    ro.observe(canvas);
    const mv = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top - 30 && e.clientY <= r.bottom + 30;
      if (inside) { m.x = (e.clientX - r.left) / r.width; m.y = (e.clientY - r.top) / r.height; } else m.x = -1;
    };
    window.addEventListener('pointermove', mv);
    return () => { running = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); window.removeEventListener('pointermove', mv); };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={styles.about}
      onPointerEnter={() => { paused.current = true; }}
      onPointerLeave={() => { paused.current = false; }}
    >
      <div className={styles.wrap}>
        <ScrollReveal direction="up">
          <h2 className={styles.heading}>
            <span>Quantum curious.</span>
            <span>Signal <em>obsessed.</em></span>
          </h2>
        </ScrollReveal>

        <canvas ref={canvasRef} className={styles.scope} aria-hidden="true" />

        <ul className={styles.tabs} role="tablist">
          {topics.map((tp, i) => (
            <li key={tp.id}>
              <button
                role="tab"
                aria-selected={i === active}
                className={`${styles.tab} ${i === active ? styles.tabOn : ''}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <strong>{tp.name}</strong>
                <span>{tp.line}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
