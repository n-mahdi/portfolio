'use client';

import { useRef, useState, useEffect } from 'react';
import { LuVolleyball as FaFutbol, LuVolleyball as FaTableTennis, LuVolleyball as FaVolleyballBall, LuVolleyball as FaRunning, LuMedal as FaMedal, LuVolleyball as FaGolfBall, LuVolleyball as FaBowlingBall, LuVolleyball as FaBasketballBall, LuTrophy as FaTrophy, LuVolleyball as GiCricketBat, LuVolleyball as GiTennisBall } from 'react-icons/lu';
import styles from './SportsCard.module.css';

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

const allResults = dodgeball.honours.flatMap((g) => g.items.map((i) => i.result));
const tally = (label: string) => allResults.filter((r) => r.includes(label)).length;
const medals = {
  gold: tally('Champions'),
  silver: tally('1st Runner-up'),
  bronze: tally('2nd Runner-up'),
};

// photos for the deck. The first is the one already used in this section.
const photos = [
  '/images/sports/match-crouch.jpg',
  '/images/sports/match-aerial.jpg',
  '/images/sports/match-lineup.jpg',
  '/images/sports/match-ball.jpg',
  '/images/sports/match-stance.jpg',
];

const tone = (r: string) =>
  r.includes('Champions') ? styles.gold : r.includes('1st Runner-up') ? styles.silver : r.includes('2nd Runner-up') ? styles.bronze : '';

export default function Sports() {
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number } | null>(null);
  const cards = [{ kind: 'player' as const }, ...dodgeball.honours.map((g) => ({ kind: 'group' as const, g }))];
  const n = cards.length;
  const go = (i: number) => setActive(Math.max(0, Math.min(n - 1, i)));

  // the front card leans toward the cursor and catches the light
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !window.matchMedia('(pointer: fine)').matches) return;
    const move = (e: PointerEvent) => {
      const el = stage.querySelector<HTMLElement>('[data-front="true"]');
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ry', `${(x - 0.5) * 16}deg`);
      el.style.setProperty('--rx', `${(0.5 - y) * 12}deg`);
      el.style.setProperty('--mx', `${x * 100}%`);
      el.style.setProperty('--my', `${y * 100}%`);
    };
    const leave = () => {
      stage.querySelectorAll<HTMLElement>('[data-front="true"]').forEach((el) => {
        el.style.setProperty('--ry', '0deg'); el.style.setProperty('--rx', '0deg');
      });
    };
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerleave', leave);
    return () => { stage.removeEventListener('pointermove', move); stage.removeEventListener('pointerleave', leave); };
  }, [active]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1); }
  };

  return (
    <section id="sports" className={styles.sports}>
      <div className={styles.wrap}>
        <div className={styles.left}>
          <h2 className={styles.title}>Dodgeball Career</h2>
          <p className={styles.sub}>{dodgeball.club} &middot; {dodgeball.role}</p>
          <p className={styles.desc}>{dodgeball.description}</p>
          <div className={styles.tally} aria-label="Medal tally">
            <span className={styles.gold}><b>{medals.gold}</b> Champions</span>
            <span className={styles.silver}><b>{medals.silver}</b> 1st runner-up</span>
            <span className={styles.bronze}><b>{medals.bronze}</b> 2nd runner-up</span>
          </div>
          <div className={styles.also}>
            <span className={styles.alsoLabel}>Also play</span>
            <ul>
              {otherSports.map((sp) => (<li key={sp.id}>{sp.name}</li>))}
            </ul>
          </div>
        </div>

        <div className={styles.right}>
          <div
            ref={stageRef}
            className={styles.stage}
            tabIndex={0}
            role="group"
            aria-label="Dodgeball cards. Use the left and right arrow keys."
            onKeyDown={onKey}
            onPointerDown={(e) => { drag.current = { x: e.clientX }; }}
            onPointerUp={(e) => {
              const d = drag.current; drag.current = null;
              if (d && Math.abs(e.clientX - d.x) > 50) go(active + (e.clientX < d.x ? 1 : -1));
            }}
          >
            {cards.map((c, i) => {
              const d = i - active;
              const front = d === 0;
              return (
                <div
                  key={i}
                  className={`${styles.slot} ${front ? styles.front : ''}`}
                  style={{
                    transform: `translateX(calc(var(--cw) * ${d * 0.56})) rotate(${d * 6}deg) scale(${1 - Math.min(Math.abs(d), 3) * 0.08})`,
                    zIndex: 10 - Math.abs(d),
                    opacity: Math.abs(d) > 1 ? 0 : 1 - Math.abs(d) * 0.3,
                    pointerEvents: Math.abs(d) > 1 ? 'none' : 'auto',
                  }}
                  onClick={() => { if (!front) go(i); }}
                >
                  <div className={styles.card} data-front={front} aria-hidden={!front}>
                    <div className={styles.photo} style={{ backgroundImage: `url(${photos[i % photos.length]})` }} role="img" aria-label="Dodgeball match photo" />
                    <div className={styles.shine} />
                    {c.kind === 'player' ? (
                      <div className={styles.face}>
                        <p className={styles.club}>{dodgeball.club}</p>
                        <h3 className={styles.big}>Center Cannon</h3>
                        <p className={styles.meta}>Perak state &middot; since 2023</p>
                        <div className={styles.cardTally}>
                          <span className={styles.gold}>{medals.gold} ★</span>
                          <span className={styles.silver}>{medals.silver}</span>
                          <span className={styles.bronze}>{medals.bronze}</span>
                        </div>
                      </div>
                    ) : (
                      <div className={styles.face}>
                        <p className={styles.club}>{c.g.highlight ? 'Featured' : 'Results'}</p>
                        <h3 className={styles.groupTitle}>{c.g.heading}</h3>
                        <ul className={styles.list}>
                          {c.g.items.map((it) => (
                            <li key={it.year + it.result}>
                              <span className={styles.yr}>{it.year}</span>
                              <span className={tone(it.result)}>{it.result}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className={styles.controls}>
            <button className={styles.arrow} onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous card">←</button>
            <span className={styles.dots}>
              {cards.map((_, i) => (
                <button key={i} className={`${styles.dot} ${i === active ? styles.dotOn : ''}`} onClick={() => go(i)} aria-label={`Card ${i + 1}`} />
              ))}
            </span>
            <button className={styles.arrow} onClick={() => go(active + 1)} disabled={active === n - 1} aria-label="Next card">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}
