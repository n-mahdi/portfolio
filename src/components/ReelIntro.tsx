'use client';

import styles from './ReelIntro.module.css';

// Footage: Milky Way time-lapse from Pexels (free to use, no attribution required)

interface Props {
  buttonVisible: boolean;
  exiting: boolean;
  onEnter: () => void;
}

export default function ReelIntro({ buttonVisible, exiting, onEnter }: Props) {
  const line = (text: string, base: number) =>
    text.split('').map((c, i) => (
      <span className={styles.mask} key={i} aria-hidden="true">
        <span className={styles.letter} style={{ animationDelay: `${base + i * 0.05}s` }}>
          {c === ' ' ? '\u00A0' : c}
        </span>
      </span>
    ));

  return (
    <div className={styles.reel}>
      <video className={styles.video} autoPlay muted loop playsInline poster="/images/sky-poster.jpg" preload="auto">
        <source src="/videos/sky-reel.mp4" type="video/mp4" />
      </video>
      <div className={styles.shade} />

      <div className={`${styles.cta} ${buttonVisible ? styles.ctaOn : ''} ${exiting ? styles.ctaOut : ''}`}>
        <button className={styles.enter} onClick={onEnter}>
          <span>ENTER MY WORLD</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      <p className={styles.tagline}>Quantum curious. Signal obsessed.</p>

      <h1 className={styles.name} aria-label="Nur Al Mahdi">
        <span className={styles.nameLine}>{line('NUR AL MAHDI', 0.2)}</span>
      </h1>
    </div>
  );
}
