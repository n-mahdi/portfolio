'use client';

import { useEffect, useRef, useState } from 'react';
import { LuVolleyball as FaFutbol, LuVolleyball as FaTableTennis, LuVolleyball as FaVolleyballBall, LuVolleyball as FaRunning, LuMedal as FaMedal, LuVolleyball as FaGolfBall, LuVolleyball as FaBowlingBall, LuVolleyball as FaBasketballBall, LuTrophy as FaTrophy, LuVolleyball as GiCricketBat, LuVolleyball as GiTennisBall } from 'react-icons/lu';
import { MAP_H, MAP_W, spots, states } from '@/data/malaysiaMap';
import styles from './SportsMap.module.css';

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

// every result in the honours list
const results: Result[] = dodgeball.honours.flatMap((g) =>
  g.items.map((it) => {
    const split = g.heading === 'Open Tournaments' && it.result.includes(' - ');
    const event = split ? it.result.split(' - ')[0] : g.heading;
    const place = split ? it.result.split(' - ')[1] : it.result;
    const kind: Kind = place.includes('Champions') ? 'gold' : place.includes('1st Runner-up') ? 'silver' : place.includes('2nd Runner-up') ? 'bronze' : 'other';
    return { year: it.year, event, place, kind };
  })
);

// Which tournament belongs to which place. Edit this if one of them was held somewhere else.
const regionOf = (event: string): string => {
  if (event.startsWith('UTP') || event.includes('Youth Karnival')) return 'perak';
  if (event.includes('Kedah')) return 'kedah';
  if (event.includes('Sunway') || event.includes("Taylor") || event.includes('Nottingham')) return 'selangor';
  return 'national';
};

const regions = [
  { id: 'perak', label: 'Perak', state: 'Perak' },
  { id: 'selangor', label: 'Selangor', state: 'Selangor' },
  { id: 'kedah', label: 'Kedah', state: 'Kedah' },
  { id: 'national', label: 'National', state: '' },
].map((r) => ({ ...r, items: results.filter((x) => regionOf(x.event) === r.id) }));

const COLORS: Record<Kind, string> = { gold: '#f5c542', silver: '#c9ced8', bronze: '#d08a54', other: '#8a93aa' };
const best = (items: Result[]): Kind => (['gold', 'silver', 'bronze', 'other'] as Kind[]).find((k) => items.some((x) => x.kind === k)) || 'other';

export default function Sports() {
  const [sel, setSel] = useState('perak');
  const secRef = useRef<HTMLElement>(null);
  const touched = useRef(false);
  const visible = useRef(false);

  // it visits each place by itself while on screen, until you pick one
  useEffect(() => {
    const el = secRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(el);
    const t = setInterval(() => {
      if (visible.current && !touched.current) {
        setSel((cur) => regions[(regions.findIndex((r) => r.id === cur) + 1) % regions.length].id);
      }
    }, 4500);
    return () => { io.disconnect(); clearInterval(t); };
  }, []);

  const pick = (id: string) => { touched.current = true; setSel(id); };

  return (
    <section id="sports" ref={secRef} className={styles.sports}>
      <div className={styles.wrap}>
        <div className={styles.left}>
          <h2 className={styles.title}>Dodgeball Career</h2>
          <p className={styles.sub}>{dodgeball.club} &middot; {dodgeball.role}</p>
          <p className={styles.desc}>{dodgeball.description}</p>

          <ul className={styles.regions}>
            {regions.map((r) => {
              const on = r.id === sel;
              return (
                <li key={r.id} className={`${styles.region} ${on ? styles.regionOn : ''}`}>
                  <button className={styles.regionBtn} onMouseEnter={() => pick(r.id)} onFocus={() => pick(r.id)} onClick={() => pick(r.id)} aria-expanded={on}>
                    <span className={styles.regionName}>{r.label}</span>
                    <span className={styles.regionCount}>{r.items.length} {r.items.length === 1 ? 'result' : 'results'}</span>
                  </button>
                  <div className={styles.more}>
                    <ul className={styles.moreInner}>
                      {r.items.map((it) => (
                        <li key={it.year + it.event + it.place}>
                          <span className={styles.yr}>{it.year}</span>
                          <span className={styles.ev}>{it.event}</span>
                          <span className={styles.pl} style={{ color: COLORS[it.kind] }}>{it.place}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className={styles.also}>
            <span className={styles.alsoLabel}>Also play</span>
            <ul>{otherSports.map((sp) => (<li key={sp.id}>{sp.name}</li>))}</ul>
          </div>
        </div>

        <div className={styles.mapWrap}>
          <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className={styles.map} role="img" aria-label="Map of Peninsular Malaysia with the states where I have played tournaments highlighted">
            {states.map((st) => {
              const reg = regions.find((r) => r.state === st.name);
              const on = reg && reg.id === sel;
              return (
                <path
                  key={st.name}
                  d={st.d}
                  className={`${styles.state} ${reg ? styles.played : ''} ${on ? styles.stateOn : ''}`}
                  onClick={reg ? () => pick(reg.id) : undefined}
                />
              );
            })}
            {regions.filter((r) => spots[r.id]).map((r) => {
              const [x, y] = spots[r.id];
              const on = r.id === sel;
              const c = COLORS[best(r.items)];
              return (
                <g key={r.id} transform={`translate(${x} ${y})`} className={styles.spot} onClick={() => pick(r.id)}>
                  {on && <circle r={10 + r.items.length * 3} fill="none" stroke={c} strokeWidth="1.5" className={styles.pulse} />}
                  <circle r={6 + r.items.length * 2} fill={c} fillOpacity={on ? 1 : 0.7} stroke="#0b0c12" strokeWidth="2" />
                  <text x={14 + r.items.length * 2} y="4" className={`${styles.pin} ${on ? styles.pinOn : ''}`}>{r.label}</text>
                </g>
              );
            })}
          </svg>
          {sel === 'national' && <p className={styles.mapNote}>National championship results, not pinned to one place.</p>}
        </div>
      </div>
    </section>
  );
}
