'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './ReelIntro.module.css';

// Footage: Kuala Lumpur drone clips from Pexels (free to use, no attribution required)

interface Props {
  buttonVisible: boolean;
  exiting: boolean;
  onEnter: () => void;
}

export default function ReelIntro({ buttonVisible, exiting, onEnter }: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [time, setTime] = useState('');

  // loading counter that finishes as the Enter button arrives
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

  // live local time in Kuala Lumpur
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kuala_Lumpur', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date());
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(id);
  }, []);

  // footage drifts against the pointer
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      el.style.setProperty('--mx', `${(e.clientX / window.innerWidth - 0.5) * -30}px`);
      el.style.setProperty('--my', `${(e.clientY / window.innerHeight - 0.5) * -20}px`);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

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
      <video className={styles.video} autoPlay muted loop playsInline poster="/images/kl-poster.jpg" preload="auto">
        <source src="/videos/kl-reel.mp4" type="video/mp4" />
      </video>
      <div className={styles.shade} />

      <div className={styles.topBar}>
        <span>Kuala Lumpur, Malaysia</span>
        <span className={styles.clock}>{time} MYT</span>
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
