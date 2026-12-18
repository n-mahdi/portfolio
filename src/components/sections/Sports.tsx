'use client';

import { useEffect, useRef, useState } from 'react';
import { LuVolleyball as FaFutbol, LuVolleyball as FaTableTennis, LuVolleyball as FaVolleyballBall, LuVolleyball as FaRunning, LuMedal as FaMedal, LuVolleyball as FaGolfBall, LuVolleyball as FaBowlingBall, LuVolleyball as FaBasketballBall, LuTrophy as FaTrophy, LuVolleyball as GiCricketBat, LuVolleyball as GiTennisBall } from 'react-icons/lu';
import styles from './SportsPit.module.css';

const otherSports = [
  { id: 'golf', name: 'Golf', icon: FaGolfBall },
  { id: 'bowling', name: 'Bowling', icon: FaBowlingBall },
  { id: 'tabletennis', name: 'Table Tennis', icon: FaTableTennis },
  { id: 'basketball', name: 'Basketball', icon: FaBasketballBall },
  { id: 'cricket', name: 'Cricket', icon: GiCricketBat },
  { id: 'pickleball', name: 'Pickleball', icon: GiTennisBall },
  { id: 'badminton', name: 'Badminton', icon: FaTableTennis },
  { id: 'football', name: 'Football', icon: FaFutbol },
  { id: 'athletics', name: 'Athletics', icon: FaRunning },
  { id: 'crosscountry', name: 'Cross Country', icon: FaRunning },
];

const dodgeball = {
  name: 'Dodgeball',
  icon: FaVolleyballBall,
  years: '2023 - Present',
  role: 'Center Cannon',
  club: 'Wyvern Dodgeball Club',
  description:
    'Center Cannon for Wyvern Dodgeball Club, representing Perak state and competing in national tournaments and university championships.',
  bgImage: '/images/sports/match-crouch.jpg',
  honours: [
    {
      heading: 'UTP Super Sport',
      highlight: true,
      items: [
        { year: '2026', result: '1st Runner-up' },
        { year: '2025', result: 'Champions', gold: true },
        { year: '2024', result: 'Champions', gold: true },
        { year: '2023', result: '2nd Runner-up' },
      ],
    },
    {
      heading: 'National Dodgeball Championship (NDC)',
      items: [
        { year: '2026', result: '2nd Runner-up' },
        { year: '2025', result: '4th Place' },
        { year: '2024', result: '1st Runner-up' },
        { year: '2023', result: '2nd Runner-up (Perak State Team)' },
      ],
    },
    {
      heading: 'Open Tournaments',
      items: [
        { year: '2025', result: "Taylor's Open - 1st Runner-up" },
        { year: '2025', result: 'Sunway Open - 2nd Runner-up' },
        { year: '2025', result: 'Nottingham Open - 1st Runner-up' },
        { year: '2024', result: 'Sunway Open - 4th Place' },
        { year: '2024', result: 'Kedah Open - 1st Runner-up' },
      ],
    },
    {
      heading: 'Youth Karnival Perak',
      items: [{ year: '2026', result: '2nd Runner-up' }],
    },
  ],
};

type Kind = 'gold' | 'silver' | 'bronze' | 'other';
type Result = { year: string; event: string; place: string; kind: Kind };
type Ball = Result & { x: number; y: number; vx: number; vy: number; r: number };

// every result in the honours list becomes one ball
const results: Result[] = dodgeball.honours.flatMap((g) =>
  g.items.map((it) => {
    const split = g.heading === 'Open Tournaments' && it.result.includes(' - ');
    const event = split ? it.result.split(' - ')[0] : g.heading;
    const place = split ? it.result.split(' - ')[1] : it.result;
    const kind: Kind = place.includes('Champions') ? 'gold' : place.includes('1st Runner-up') ? 'silver' : place.includes('2nd Runner-up') ? 'bronze' : 'other';
    return { year: it.year, event, place, kind };
  })
);

const COLORS: Record<Kind, string> = { gold: '#f5c542', silver: '#c9ced8', bronze: '#d08a54', other: '#8a93aa' };
const count = (k: Kind) => results.filter((r) => r.kind === k).length;

export default function Sports() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const [info, setInfo] = useState<Result | null>(null);
  const [coarse, setCoarse] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    setCoarse(!fine);

    let w = 0, h = 0, raf = 0, last = 0, visible = false, placed = false;
    const balls: Ball[] = results.map((r) => ({ ...r, x: 0, y: 0, vx: 0, vy: 0, r: 24 }));
    const mouse = { x: -9999, y: -9999, vx: 0, vy: 0, t: 0, inside: false };
    let held: Ball | null = null;
    let hover: Ball | null = null;

    const hit = (x: number, y: number) => {
      let best: Ball | null = null, bd = 1e9;
      for (const b of balls) {
        const d = Math.hypot(x - b.x, y - b.y);
        if (d < b.r + 4 && d < bd) { best = b; bd = d; }
      }
      return best;
    };

    const setHover = (b: Ball | null) => {
      if (hover === b) return;
      hover = b;
      setInfo(b ? { year: b.year, event: b.event, place: b.place, kind: b.kind } : null);
    };

    const step = (dtFull: number) => {
      const sub = 3;
      const dt = dtFull / sub;
      for (let s = 0; s < sub; s++) {
        for (const b of balls) {
          if (b === held) continue;
          b.vy += 1900 * dt;
          b.x += b.vx * dt; b.y += b.vy * dt;
          if (b.x < b.r) { b.x = b.r; b.vx = -b.vx * 0.5; }
          if (b.x > w - b.r) { b.x = w - b.r; b.vx = -b.vx * 0.5; }
          if (b.y > h - b.r) { b.y = h - b.r; b.vy = -b.vy * 0.42; b.vx *= 1 - 2.2 * dt; if (Math.abs(b.vy) < 40) b.vy = 0; }
          if (b.y < b.r - 2000) b.y = b.r - 2000;
          b.vx *= 0.9997;
          const sp = Math.hypot(b.vx, b.vy);
          if (sp > 2600) { b.vx *= 2600 / sp; b.vy *= 2600 / sp; }
        }
        if (held) {
          const nx = mouse.x, ny = mouse.y;
          held.vx = (nx - held.x) / Math.max(dt, 0.001) * 0.2 + mouse.vx * 0.6;
          held.vy = (ny - held.y) / Math.max(dt, 0.001) * 0.2 + mouse.vy * 0.6;
          held.x += (nx - held.x) * 0.5; held.y += (ny - held.y) * 0.5;
          held.x = Math.min(Math.max(held.x, held.r), w - held.r);
          held.y = Math.min(Math.max(held.y, held.r), h - held.r);
        }
        for (let i = 0; i < balls.length; i++) {
          for (let j = i + 1; j < balls.length; j++) {
            const a = balls[i], c = balls[j];
            const dx = c.x - a.x, dy = c.y - a.y;
            const min = a.r + c.r;
            const d2 = dx * dx + dy * dy;
            if (d2 >= min * min || d2 === 0) continue;
            const d = Math.sqrt(d2);
            const nx = dx / d, ny = dy / d;
            const over = min - d;
            const aH = a === held, cH = c === held;
            if (aH) { c.x += nx * over; c.y += ny * over; }
            else if (cH) { a.x -= nx * over; a.y -= ny * over; }
            else { a.x -= nx * over / 2; a.y -= ny * over / 2; c.x += nx * over / 2; c.y += ny * over / 2; }
            const rv = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
            if (rv < 0) {
              const j2 = -(1 + 0.5) * rv / ((aH || cH) ? 1 : 2);
              if (!aH) { a.vx -= j2 * nx; a.vy -= j2 * ny; }
              if (!cH) { c.vx += j2 * nx; c.vy += j2 * ny; }
            }
          }
        }
        if (fine && mouse.inside && !held) {
          const cr = 26;
          for (const b of balls) {
            const dx = b.x - mouse.x, dy = b.y - mouse.y;
            const d = Math.hypot(dx, dy);
            if (d < b.r + cr && d > 0) {
              const nx = dx / d, ny = dy / d;
              b.x = mouse.x + nx * (b.r + cr); b.y = mouse.y + ny * (b.r + cr);
              const rv = (b.vx - mouse.vx) * nx + (b.vy - mouse.vy) * ny;
              if (rv < 0) { b.vx -= 1.5 * rv * nx; b.vy -= 1.5 * rv * ny; }
              b.vx += mouse.vx * 0.15; b.vy += mouse.vy * 0.15;
            }
          }
        }
      }
      mouse.vx *= 0.85; mouse.vy *= 0.85;
    };

    const draw = () => {
      const dpr = canvas.width / Math.max(1, w);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      for (const b of balls) {
        ctx.save();
        ctx.translate(b.x, b.y);
        if (b.kind === 'gold') { ctx.shadowColor = 'rgba(245,197,66,.55)'; ctx.shadowBlur = 18; }
        ctx.beginPath(); ctx.arc(0, 0, b.r, 0, Math.PI * 2);
        ctx.fillStyle = COLORS[b.kind]; ctx.fill();
        ctx.shadowBlur = 0;
        const g = ctx.createRadialGradient(-b.r * 0.35, -b.r * 0.4, b.r * 0.05, 0, 0, b.r);
        g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(0.45, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.38)');
        ctx.beginPath(); ctx.arc(0, 0, b.r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
        ctx.fillStyle = 'rgba(8,10,16,.82)';
        ctx.font = `700 ${Math.round(b.r * 0.46)}px 'Space Grotesk', sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(`\u2019${b.year.slice(2)}`, 0, 1);
        if (b === hover) { ctx.beginPath(); ctx.arc(0, 0, b.r + 3, 0, Math.PI * 2); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke(); }
        ctx.restore();
      }
      const tip = tipRef.current;
      if (tip) {
        if (hover) {
          const tx = Math.min(Math.max(hover.x, 90), w - 90);
          tip.style.transform = `translate(${tx}px, ${Math.max(hover.y - hover.r - 12, 64)}px) translate(-50%, -100%)`;
          tip.style.opacity = '1';
        } else tip.style.opacity = '0';
      }
    };

    const size = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      const R = Math.max(20, Math.min(46, w * 0.042));
      balls.forEach((b) => { b.r = R; b.x = Math.min(Math.max(b.x, R), w - R); b.y = Math.min(b.y, h - R); });
      if (!placed) {
        placed = true;
        balls.forEach((b, i) => { b.x = R + (((i * 0.382) % 1) * (w - 2 * R)); b.y = reduced ? h * 0.5 : -R * (2 + i * 2.6); });
        if (reduced) { for (let k = 0; k < 600; k++) step(1 / 60); }
      }
      draw();
    };

    const tick = (t: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.033, (t - last) / 1000 || 0.016);
      last = t;
      if (!reduced) step(dt);
      draw();
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    }, { threshold: 0.15 });

    const local = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onMove = (e: PointerEvent) => {
      const p = local(e);
      const now = performance.now();
      const dtm = Math.max(8, now - mouse.t) / 1000;
      if (mouse.inside) { mouse.vx = (p.x - mouse.x) / dtm; mouse.vy = (p.y - mouse.y) / dtm; }
      mouse.x = p.x; mouse.y = p.y; mouse.t = now; mouse.inside = true;
      setHover(held || hit(p.x, p.y));
      if (reduced) draw();
    };
    const onLeave = () => { mouse.inside = false; mouse.x = mouse.y = -9999; if (!held) setHover(null); if (reduced) draw(); };
    const onDown = (e: PointerEvent) => {
      const p = local(e);
      const b = hit(p.x, p.y);
      if (!b) return;
      if (fine) {
        held = b; mouse.x = p.x; mouse.y = p.y; mouse.t = performance.now();
        canvas.setPointerCapture(e.pointerId);
        canvas.style.cursor = 'grabbing';
      } else {
        b.vy = -650; b.vx += (Math.random() - 0.5) * 300;
        setHover(b);
      }
    };
    const onUp = () => { held = null; canvas.style.cursor = ''; };

    size();
    const ro = new ResizeObserver(size);
    ro.observe(wrap);
    io.observe(wrap);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
    };
  }, []);

  return (
    <section id="sports" className={styles.sports}>
      <div className={styles.wrap}>
        <div className={styles.head}>
          <div>
            <h2 className={styles.title}>Dodgeball Career</h2>
            <p className={styles.sub}>{dodgeball.club} &middot; {dodgeball.role}</p>
            <p className={styles.desc}>{dodgeball.description}</p>
          </div>
          <ul className={styles.legend} aria-label="Medal tally">
            <li><i style={{ background: COLORS.gold }} /><b>{count('gold')}</b> Champions</li>
            <li><i style={{ background: COLORS.silver }} /><b>{count('silver')}</b> 1st runner-up</li>
            <li><i style={{ background: COLORS.bronze }} /><b>{count('bronze')}</b> 2nd runner-up</li>
            <li><i style={{ background: COLORS.other }} /><b>{count('other')}</b> 4th place</li>
          </ul>
        </div>

        <div className={styles.pit} ref={wrapRef}>
          <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
          <p className={styles.hint}>
            {results.length} results, one ball each. {coarse ? 'Tap a ball to bounce it.' : 'Hover to read one. Grab one and throw it.'}
          </p>
          <div ref={tipRef} className={styles.tip} aria-hidden="true">
            {info && (
              <>
                <span className={styles.tipPlace} style={{ color: COLORS[info.kind] }}>{info.place}</span>
                <span>{info.event} &middot; {info.year}</span>
              </>
            )}
          </div>
        </div>

        <ul className={styles.sr}>
          {results.map((r) => (<li key={r.year + r.event + r.place}>{r.year}, {r.event}: {r.place}</li>))}
        </ul>

        <div className={styles.also}>
          <span className={styles.alsoLabel}>Also play</span>
          <ul>
            {otherSports.map((sp) => (<li key={sp.id}>{sp.name}</li>))}
          </ul>
        </div>
      </div>
    </section>
  );
}
