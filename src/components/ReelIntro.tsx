'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './ReelIntro.module.css';

// The user's own match photos, cut together like a highlight reel
const SHOTS = [
  { src: '/images/sports/match-aerial.jpg', pos: '62% 45%' },
  { src: '/images/sports/match-crouch.jpg', pos: '38% 50%' },
  { src: '/images/sports/match-ball.jpg', pos: '30% 40%' },
  { src: '/images/sports/match-stance.jpg', pos: '36% 40%' },
  { src: '/images/sports/match-lineup.jpg', pos: '48% 40%' },
];
const STRIPS = 6;

interface Props {
  buttonVisible: boolean;
  exiting: boolean;
  onEnter: () => void;
}

export default function ReelIntro({ buttonVisible, exiting, onEnter }: Props) {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  // photo cuts, strips of the next photo sweep up over the last one
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => i + 1), 1900);
    return () => clearInterval(id);
  }, []);

  // a loading counter that ends as the Enter button arrives
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 2400);
      setCount(Math.round(100 * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // photos drift against the pointer
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      el.style.setProperty('--mx', `${(e.clientX / window.innerWidth - 0.5) * -26}px`);
      el.style.setProperty('--my', `${(e.clientY / window.innerHeight - 0.5) * -18}px`);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const layers = [index - 1, index].filter((n) => n >= 0);
  const shotNo = (index % SHOTS.length) + 1;

  const line = (text: string, base: number) =>
    text.split('').map((c, i) => (
      <span className={styles.mask} key={i} aria-hidden="true">
        <span className={styles.letter} style={{ animationDelay: `${base + i * 0.05}s` }}>
          {c === ' ' ? '\u00A0' : c}
        </span>
      </span>
    ));

  return (
    <div className={styles.reel} ref={stageRef}>
      {layers.map((n) => {
        const shot = SHOTS[n % SHOTS.length];
        return (
          <div key={n} className={styles.layer} style={{ zIndex: n + 1 }}>
            {Array.from({ length: STRIPS }).map((_, i) => (
              <div
                key={i}
                className={`${styles.strip} ${n === 0 ? styles.first : ''}`}
                style={{ width: `${100 / STRIPS}%`, animationDelay: `${i * 70}ms` }}
              >
                <div
                  className={styles.pic}
                  style={{
                    backgroundImage: `url(${shot.src})`,
                    backgroundPosition: shot.pos,
                    left: `${-i * 100}%`,
                    width: `${STRIPS * 100}%`,
                  }}
                />
              </div>
            ))}
          </div>
        );
      })}
      <div key={index} className={styles.flash} />
      <div className={styles.shade} />

      <div className={styles.topBar}>
        <span>Wyvern Dodgeball Club</span>
        <span>
          {String(shotNo).padStart(2, '0')} / {String(SHOTS.length).padStart(2, '0')}
        </span>
      </div>

      <div className={styles.count} aria-hidden="true">
        {String(count).padStart(3, '0')}
      </div>

      <h1 className={styles.name} aria-label="Nur Al Mahdi">
        <span className={styles.nameLine}>{line('NUR AL MAHDI', 0.2)}</span>
      </h1>

      <div className={`${styles.cta} ${buttonVisible ? styles.ctaOn : ''} ${exiting ? styles.ctaOut : ''}`}>
        <button className={styles.enter} onClick={onEnter}>
          <span>ENTER MY WORLD</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
