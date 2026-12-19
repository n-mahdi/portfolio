'use client';

import { useEffect, useRef } from 'react';

type Rect = { x0: number; x1: number; y0: number; y1: number; lit: number };

/**
 * The footer's night scene: the Kuala Lumpur skyline (KL Tower, Petronas Twin Towers,
 * Exchange 106 and Merdeka 118 among the smaller buildings) with a moon, stars and windows that twinkle.
 * Pauses off-screen; reduced motion draws one still frame.
 */
export default function NightCity({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0, running = false;
    const t0 = performance.now();
    let seed = 7;
    const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const stars = Array.from({ length: 110 }, () => ({ x: rnd(), y: rnd() * 0.62, a: 0.2 + rnd() * 0.6, p: rnd() * 6 }));
    const wcnt = new Int32Array(6);
    let wbuf: Float32Array[] = [];
    let lastDraw = 0;
    let rects: Rect[] = [], masts: { x: number; y0: number; y1: number }[] = [], wins: { x: number; y: number; p: number; s: number; on: boolean }[] = [];

    const build = () => {
      rects = []; masts = []; wins = [];
      const ground = h * 0.9, H = h * 0.62, S = w / 2, mid = w / 2;
      const add = (cx: number, hw: number, y0: number, y1: number, lit = 1) => rects.push({ x0: mid + cx - hw, x1: mid + cx + hw, y0: ground - y1, y1: ground - y0, lit });
      seed = 7;
      for (let x = -S * 1.02; x < S * 1.02; ) {
        const bw = H * (0.05 + rnd() * 0.07), edge = Math.abs(x / S);
        add(x + bw / 2, bw / 2, 0, H * (0.12 + rnd() * 0.3) * (1 - edge * 0.25));
        x += bw * (0.9 + rnd() * 0.5);
      }
      const pc = -S * 0.06, tw = H * 0.07, pH = H * 0.68;
      for (const sx of [-1, 1]) {
        const cx = pc + sx * tw * 1.15;
        for (let k = 0; k < 6; k++) add(cx, tw * (1 - 0.085 * k), (pH * k) / 6, (pH * (k + 1)) / 6);
        add(cx, tw * 0.28, pH, pH + H * 0.04, 0);
        masts.push({ x: mid + cx, y0: ground - pH - H * 0.04, y1: ground - pH - H * 0.14 });
      }
      add(pc, tw * 0.7, H * 0.4, H * 0.43, 0);
      const ex = S * 0.27, eH = H * 0.6, ew = H * 0.055;
      add(ex, ew, 0, eH);
      for (let k = 0; k < 4; k++) add(ex, ew * (1 - 0.22 * (k + 1)), eH + H * 0.035 * k, eH + H * 0.035 * (k + 1), 0);
      masts.push({ x: mid + ex, y0: ground - eH - H * 0.14, y1: ground - eH - H * 0.21 });
      const mx = S * 0.62, mH = H * 0.86;
      for (let k = 0; k < 10; k++) add(mx, H * 0.05 * (1 - 0.8 * (k / 10)), (mH * k) / 10, (mH * (k + 1)) / 10, k < 8 ? 1 : 0);
      masts.push({ x: mid + mx, y0: ground - mH, y1: ground - H });
      const kx = -S * 0.5;
      add(kx, H * 0.008, 0, H * 0.52, 0);
      add(kx, H * 0.03, H * 0.5, H * 0.57);
      masts.push({ x: mid + kx, y0: ground - H * 0.57, y1: ground - H * 0.8 });
      const cwid = Math.max(5, H * 0.014), chei = Math.max(7, H * 0.022);
      for (const r of rects) {
        if (!r.lit) continue;
        for (let x = r.x0 + cwid * 0.6; x < r.x1 - cwid * 0.8; x += cwid * 1.7)
          for (let y = r.y0 + chei * 0.6; y < r.y1 - chei * 0.8; y += chei * 1.6)
            wins.push({ x, y, p: rnd() * 6.28, s: 0.5 + rnd() * 1.4, on: rnd() > 0.45 });
      }
      wbuf = Array.from({ length: 6 }, () => new Float32Array(wins.length * 2));
    };

    const size = () => {
      w = canvas.clientWidth; h = canvas.clientHeight; // layout size, unaffected by transforms
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    };

    const draw = (now: number) => {
      if (running && now - lastDraw < 30) { raf = requestAnimationFrame(draw); return; }
      lastDraw = now;
      const t = (now - t0) / 1000;
      ctx.clearRect(0, 0, w, h);
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.9);
      sky.addColorStop(0, '#05070f'); sky.addColorStop(0.65, '#0d1830'); sky.addColorStop(1, '#2a2547');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
      for (const s of stars) { ctx.fillStyle = `rgba(255,255,255,${s.a * (0.55 + 0.45 * Math.sin(t * 0.9 + s.p))})`; ctx.fillRect(s.x * w, s.y * h, 1.4, 1.4); }
      // moon
      const mr = Math.min(w, h) * 0.045, mxp = w * 0.88, myp = h * 0.2;
      ctx.fillStyle = '#f2e7b8'; ctx.beginPath(); ctx.arc(mxp, myp, mr, 0, 7); ctx.fill();
      ctx.fillStyle = '#0c162b'; ctx.beginPath(); ctx.arc(mxp + mr * 0.45, myp - mr * 0.2, mr * 0.92, 0, 7); ctx.fill();
      // buildings
      ctx.fillStyle = '#0a1020';
      for (const r of rects) ctx.fillRect(r.x0, r.y0, r.x1 - r.x0, r.y1 - r.y0);
      ctx.strokeStyle = 'rgba(160,185,235,0.28)'; ctx.lineWidth = 1;
      for (const r of rects) { ctx.beginPath(); ctx.moveTo(r.x0, r.y1); ctx.lineTo(r.x0, r.y0); ctx.lineTo(r.x1, r.y0); ctx.lineTo(r.x1, r.y1); ctx.stroke(); }
      ctx.strokeStyle = 'rgba(190,210,245,0.55)';
      for (const m of masts) { ctx.beginPath(); ctx.moveTo(m.x, m.y0); ctx.lineTo(m.x, m.y1); ctx.stroke(); }
      const blink = 0.5 + 0.5 * Math.sin(t * 2.2);
      for (const m of masts) { ctx.fillStyle = `rgba(255,120,110,${0.4 + 0.6 * blink})`; ctx.beginPath(); ctx.arc(m.x, m.y1, 2.2, 0, 7); ctx.fill(); }
      // windows: group by brightness so each level is one fill style
      const ww = Math.max(2, h * 0.008), wh = Math.max(3, h * 0.012), LV = 6;
      wcnt.fill(0);
      for (const k of wins) {
        const tw = k.on ? 0.65 + 0.35 * Math.sin(t * k.s + k.p) : (Math.sin(t * 0.15 * k.s + k.p) > 0.97 ? 0.8 : 0);
        if (tw < 0.05) continue;
        const lv = Math.min(LV - 1, (tw * LV) | 0);
        const c = wcnt[lv]; if (c * 2 + 1 >= wbuf[lv].length) continue;
        wbuf[lv][c * 2] = k.x; wbuf[lv][c * 2 + 1] = k.y; wcnt[lv] = c + 1;
      }
      for (let lv = 0; lv < LV; lv++) {
        ctx.fillStyle = `rgba(255,205,90,${((lv + 0.5) / LV) * 0.9})`;
        for (let j = 0, m = wcnt[lv]; j < m; j++) ctx.fillRect(wbuf[lv][j * 2], wbuf[lv][j * 2 + 1], ww, wh);
      }
      // the ground, with a faint reflection
      const g = ctx.createLinearGradient(0, h * 0.9, 0, h);
      g.addColorStop(0, '#2a2547'); g.addColorStop(1, '#070a13');
      ctx.fillStyle = g; ctx.fillRect(0, h * 0.9, w, h * 0.1);
      if (running) raf = requestAnimationFrame(draw);
    };

    size();
    if (reduced) draw(t0 + 2000);
    const io = new IntersectionObserver(([e]) => {
      if (reduced) return;
      if (e.isIntersecting && !running) { running = true; raf = requestAnimationFrame(draw); }
      if (!e.isIntersecting) { running = false; cancelAnimationFrame(raf); }
    });
    io.observe(canvas);
    const redraw = () => { size(); draw(reduced ? t0 + 2000 : performance.now()); };
    const ro = new ResizeObserver(redraw);
    ro.observe(canvas);
    window.addEventListener('resize', redraw);
    redraw();
    return () => { window.removeEventListener('resize', redraw); running = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
