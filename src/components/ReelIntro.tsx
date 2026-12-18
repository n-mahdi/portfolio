'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './ReelIntro.module.css';

// The user's own match photos, cut together like a highlight reel
const SHOTS = [
  { src: '/images/sports/match-aerial.jpg', pos: '70% 40%' },
  { src: '/images/sports/match-lineup.jpg', pos: '45% 40%' },
  { src: '/images/sports/match-crouch.jpg', pos: '40% 50%' },
  { src: '/images/sports/match-stance.jpg', pos: '36% 40%' },
  { src: '/images/sports/match-ball.jpg', pos: '30% 40%' },
];

const TICKER = [
  'UTP Super Sport champion 2024',
  'UTP Super Sport champion 2025',
  'Center Cannon, Wyvern Dodgeball Club',
  'Perak state team',
  'Computer engineering, advanced next generation communications',
];

interface Props {
  buttonVisible: boolean;
  exiting: boolean;
  onEnter: () => void;
}

export default function ReelIntro({ buttonVisible, exiting, onEnter }: Props) {
  const [index, setIndex] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % SHOTS.length), 1500);
    return () => clearInterval(id);
  }, []);

  // photos drift against the pointer
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * -24;
      const y = (e.clientY / window.innerHeight - 0.5) * -16;
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const line = (text: string, base: number) =>
    text.split('').map((c, i) => (
      <span className={styles.mask} key={i} aria-hidden="true">
        <span className={styles.letter} style={{ animationDelay: `${base + i * 0.045}s` }}>
          {c === ' ' ? '\u00A0' : c}
        </span>
      </span>
    ));

  return (
    <div className={styles.reel} ref={stageRef}>
      {SHOTS.map((s, i) => (
        <div
          key={s.src}
          className={`${styles.shot} ${i === index ? styles.on : ''}`}
          style={{ backgroundImage: `url(${s.src})`, backgroundPosition: s.pos }}
        />
      ))}
      <div className={styles.tint} />
      <div className={styles.grain} />

      <div className={styles.topBar}>
        <span>Wyvern Dodgeball Club</span>
        <span>
          {String(index + 1).padStart(2, '0')} / {String(SHOTS.length).padStart(2, '0')}
        </span>
      </div>

      <div className={styles.jersey} aria-hidden="true">00</div>

      <h1 className={styles.name} aria-label="Nur Al Mahdi">
        <span className={styles.nameLine}>{line('NUR AL', 0.3)}</span>
        <span className={styles.nameLine}>{line('MAHDI', 0.75)}</span>
      </h1>

      <div className={`${styles.cta} ${buttonVisible ? styles.ctaOn : ''} ${exiting ? styles.ctaOut : ''}`}>
        <button className={styles.enter} onClick={onEnter}>
          <span>ENTER MY WORLD</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {[...TICKER, ...TICKER, ...TICKER].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
