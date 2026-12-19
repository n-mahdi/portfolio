'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { GiBasketballBall, GiBowlingPin, GiCricketBat, GiGolfFlag, GiPingPongBat, GiRunningShoe, GiShuttlecock, GiSoccerBall, GiTennisBall } from 'react-icons/gi';
import { LuFootprints, LuArrowLeft } from 'react-icons/lu';
import { MAP_H, MAP_W, spots, states } from '@/data/malaysiaMap';
import styles from './SportsMap.module.css';

const otherSports = [
  { id: 'golf', name: 'Golf', icon: GiGolfFlag },
  { id: 'bowling', name: 'Bowling', icon: GiBowlingPin },
  { id: 'tabletennis', name: 'Table Tennis', icon: GiPingPongBat },
  { id: 'basketball', name: 'Basketball', icon: GiBasketballBall },
  { id: 'cricket', name: 'Cricket', icon: GiCricketBat },
  { id: 'pickleball', name: 'Pickleball', icon: GiTennisBall },
  { id: 'badminton', name: 'Badminton', icon: GiShuttlecock },
  { id: 'football', name: 'Football', icon: GiSoccerBall },
  { id: 'athletics', name: 'Athletics', icon: GiRunningShoe },
  { id: 'crosscountry', name: 'Cross Country', icon: LuFootprints },
];

const dodgeball = {
  name: 'Dodgeball',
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
type Result = { year: string; event: string; place: string; kind: Kind; note?: string };

const results: Result[] = dodgeball.honours.flatMap((g) =>
  g.items.map((it) => {
    const split = g.heading === 'Open Tournaments' && it.result.includes(' - ');
    const event = split ? it.result.split(' - ')[0] : g.heading;
    const raw = split ? it.result.split(' - ')[1] : it.result;
    const place = raw.replace(/\s*\(.*\)/, '');
    const kind: Kind = place.includes('Champions') ? 'gold' : place.includes('1st Runner-up') ? 'silver' : place.includes('2nd Runner-up') ? 'bronze' : 'other';
    return { year: it.year, event, place, kind, note: raw !== place ? raw : undefined };
  })
);

// Which tournament was played where. Edit this if one of them was held somewhere else.
const regionOf = (event: string): string => {
  if (event.startsWith('UTP') || event.includes('Youth Karnival') || event.includes('National Dodgeball')) return 'perak';
  if (event.includes('Kedah')) return 'kedah';
  return 'selangor'; // Sunway, Taylor's, Nottingham
};

const regions = [
  { id: 'perak', label: 'Perak', states: ['Perak'] },
  { id: 'selangor', label: 'Selangor', states: ['Selangor', 'Kuala Lumpur'] },
  { id: 'kedah', label: 'Kedah', states: ['Kedah'] },
].map((r) => ({ ...r, items: results.filter((x) => regionOf(x.event) === r.id) }));

const COLORS: Record<Kind, string> = { gold: '#f5c542', silver: '#c9ced8', bronze: '#d08a54', other: '#8a93aa' };
const best = (items: Result[]): Kind => (['gold', 'silver', 'bronze', 'other'] as Kind[]).find((k) => items.some((x) => x.kind === k)) || 'other';
const count = (k: Kind) => results.filter((r) => r.kind === k).length;
const shortEvent = (e: string) => e.replace('National Dodgeball Championship (NDC)', 'National Championship (NDC)');
const lower = (p: string) => (p === 'Champions' ? p : p.replace('Runner-up', 'runner-up'));

type VB = { x: number; y: number; w: number; h: number };

export default function Sports() {
  const [sel, setSel] = useState<string | null>(null);
  const [vb, setVb] = useState<VB>({ x: 0, y: 0, w: MAP_W, h: MAP_H });
  const [cw, setCw] = useState(500);
  const [hot, setHot] = useState('');
  const svgRef = useRef<SVGSVGElement>(null);
  const paths = useRef<Record<string, SVGPathElement | null>>({});
  const vbRef = useRef<VB>(vb);
  const raf = useRef(0);
  const dockRef = useRef<HTMLDivElement>(null);

  // a view box that frames a rectangle, matched to the shape of the map area
  const fit = (r: { x: number; y: number; w: number; h: number }, pad: number): VB => {
    const el = svgRef.current;
    const a = el && el.clientHeight ? el.clientWidth / el.clientHeight : 1;
    let w = r.w * pad, h = r.h * pad;
    if (w / h > a) h = w / a; else w = h * a;
    return { x: r.x + r.w / 2 - w / 2, y: r.y + r.h / 2 - h / 2, w, h };
  };

  const targetFor = (id: string | null): VB => {
    if (!id) return fit({ x: 0, y: 0, w: MAP_W, h: MAP_H }, 1.04);
    const reg = regions.find((r) => r.id === id);
    const boxes = (reg?.states || []).map((n) => paths.current[n]?.getBBox()).filter(Boolean) as DOMRect[];
    if (!boxes.length) return vbRef.current;
    const x0 = Math.min(...boxes.map((b) => b.x)), y0 = Math.min(...boxes.map((b) => b.y));
    const x1 = Math.max(...boxes.map((b) => b.x + b.width)), y1 = Math.max(...boxes.map((b) => b.y + b.height));
    return fit({ x: x0, y: y0, w: x1 - x0, h: y1 - y0 }, 1.9);
  };

  const flyTo = (to: VB) => {
    cancelAnimationFrame(raf.current);
    const from = vbRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t0 = performance.now();
    const dur = reduced ? 1 : 950;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      const v = { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, w: from.w + (to.w - from.w) * e, h: from.h + (to.h - from.h) * e };
      vbRef.current = v; setVb(v);
      if (k < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const choose = (id: string | null) => { setSel(id); flyTo(targetFor(id)); };

  useLayoutEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const sync = () => {
      setCw(el.clientWidth);
      const v = targetFor(sel);
      vbRef.current = v; setVb(v);
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => { ro.disconnect(); cancelAnimationFrame(raf.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape' && sel) choose(null); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sel]);

  // the dock grows icons near the cursor
  useEffect(() => {
    const dock = dockRef.current;
    if (!dock || !window.matchMedia('(pointer: fine)').matches) return;
    const items = Array.from(dock.querySelectorAll<HTMLElement>('button'));
    const move = (e: PointerEvent) => {
      items.forEach((it) => {
        const r = it.getBoundingClientRect();
        const d = Math.abs(e.clientX - (r.left + r.width / 2));
        it.style.setProperty('--s', String(1 + 0.7 * Math.max(0, 1 - d / 90)));
      });
    };
    const leave = () => items.forEach((it) => it.style.setProperty('--s', '1'));
    dock.addEventListener('pointermove', move);
    dock.addEventListener('pointerleave', leave);
    return () => { dock.removeEventListener('pointermove', move); dock.removeEventListener('pointerleave', leave); };
  }, []);

  const reg = regions.find((r) => r.id === sel) || null;
  const groups = reg ? Array.from(new Set(reg.items.map((i) => i.event))).map((ev) => ({ ev, items: reg.items.filter((i) => i.event === ev) })) : [];
  const unit = vb.w / Math.max(1, cw); // map units per screen pixel, keeps pins the same size at any zoom

  return (
    <section id="sports" className={styles.sports}>
      <div className={styles.wrap}>
        <div className={styles.head}>
          <h2 className={styles.title}>Dodgeball Career</h2>
          <p className={styles.sub}>{dodgeball.club} &middot; {dodgeball.role}</p>
        </div>

        <div className={styles.panel} aria-live="polite">
          {!reg ? (
            <div className={styles.intro} key="intro">
              <p className={styles.desc}>{dodgeball.description}</p>
              <ul className={styles.tally} aria-label="Medal tally">
                <li><i style={{ background: COLORS.gold }} /><b>{count('gold')}</b> Champions</li>
                <li><i style={{ background: COLORS.silver }} /><b>{count('silver')}</b> 1st runner-up</li>
                <li><i style={{ background: COLORS.bronze }} /><b>{count('bronze')}</b> 2nd runner-up</li>
              </ul>
              <p className={styles.hint}>Pick a state on the map.</p>
            </div>
          ) : (
            <div className={styles.detail} key={reg.id}>
              <button className={styles.back} onClick={() => choose(null)}><LuArrowLeft /> All of Malaysia</button>
              <h3 className={styles.region}>{reg.label}</h3>
              {groups.map((g) => (
                <div key={g.ev} className={styles.group}>
                  <p className={styles.event}>{shortEvent(g.ev)}</p>
                  <div className={styles.chips}>
                    {g.items.map((it) => (
                      <div key={it.year + it.place} className={styles.chip} title={it.note || it.place}>
                        <span className={styles.disc} style={{ background: COLORS[it.kind] }}>&rsquo;{it.year.slice(2)}</span>
                        <span className={styles.lab}>{lower(it.place)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className={styles.dockBlock}>
          <p className={styles.dockLabel}>Also play{hot ? <> &middot; <b>{hot}</b></> : null}</p>
          <div className={styles.dock} ref={dockRef}>
            {otherSports.map((sp) => (
              <button
                key={sp.id}
                className={styles.dockItem}
                aria-label={sp.name}
                onMouseEnter={() => setHot(sp.name)}
                onMouseLeave={() => setHot('')}
                onFocus={() => setHot(sp.name)}
                onBlur={() => setHot('')}
                onClick={() => setHot(sp.name)}
              >
                <sp.icon />
              </button>
            ))}
          </div>
        </div>

        <div className={styles.mapArea}>
          <svg
            ref={svgRef}
            viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
            className={styles.map}
            role="img"
            aria-label="Map of Peninsular Malaysia. Perak, Selangor and Kedah are the states where I have played."
            onClick={(e) => { if (sel && e.target === e.currentTarget) choose(null); }}
          >
            {states.map((st) => {
              const rg = regions.find((r) => r.states.includes(st.name));
              const on = rg && rg.id === sel;
              return (
                <path
                  key={st.name}
                  ref={(el) => { paths.current[st.name] = el; }}
                  d={st.d}
                  className={`${styles.state} ${rg ? styles.played : ''} ${on ? styles.stateOn : ''} ${sel && !on ? styles.stateDim : ''}`}
                  onClick={() => (rg ? choose(rg.id === sel ? null : rg.id) : sel && choose(null))}
                />
              );
            })}
            {regions.filter((r) => spots[r.id]).map((r) => {
              const [x, y] = spots[r.id];
              const on = r.id === sel;
              const c = COLORS[best(r.items)];
              const rad = 7 + Math.min(r.items.length, 9) * 1.3;
              return (
                <g key={r.id} transform={`translate(${x} ${y}) scale(${unit})`} className={styles.spot} onClick={() => choose(on ? null : r.id)}>
                  {!sel && <circle r={rad + 7} fill="none" stroke={c} strokeWidth="1.5" className={styles.pulse} />}
                  <circle r={rad} fill={c} stroke="#0b0c12" strokeWidth="2" opacity={sel && !on ? 0.35 : 1} />
                  {!sel && <text x={rad + 8} y="5" className={styles.pin}>{r.label}</text>}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
