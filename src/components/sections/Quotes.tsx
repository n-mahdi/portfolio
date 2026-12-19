'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Quotes.module.css';

// one saying per photo; the photos are decoration, so they carry no claims of their own
const sayings = [
  { topic: 'Philosophy', quote: 'A blank canvas ready to create.', image: '/images/quotes/philosophy-studio.jpg', focus: '50% 55%' },
  { topic: 'On the court', quote: 'You will get hit. Forget it fast, learn from it, and play the next point.', image: '/images/sports/match-stance.jpg', focus: '36% 40%' },
  { topic: 'On work', quote: 'I went from running shops to building products. It was all the same job: look after the people in front of you.', image: '/images/quotes/work-counter.jpg', focus: '30% 50%' },
  { topic: 'Why communications', quote: "I picked my degree because of quantum computing, and I'm still curious about it.", image: '/images/signal-tower-dusk.jpg', focus: '50% 75%' },
];

export default function Quotes() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const visible = useRef(false);
  const touched = useRef(false);
  const hovering = useRef(false);
  const dwell = useRef(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(el);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setInterval(() => {
      if (!reduced && visible.current && !touched.current && !hovering.current) setActive((a) => (a + 1) % sayings.length);
    }, 7000);
    return () => { io.disconnect(); clearInterval(t); };
  }, []);

  const pick = (i: number) => { touched.current = true; setActive(i); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); pick((active + 1) % sayings.length); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); pick((active + sayings.length - 1) % sayings.length); }
  };

  return (
    <section
      ref={sectionRef}
      className={styles.quotes}
      aria-label="Words that inspire"
      onPointerEnter={() => { hovering.current = true; }}
      onPointerLeave={() => { hovering.current = false; }}
    >
      <div className={styles.photos} aria-hidden="true">
        {sayings.map((s, i) => (
          <div
            key={s.topic}
            className={`${styles.photo} ${i === active ? styles.photoOn : ''}`}
            style={{ backgroundImage: `url(${s.image})`, backgroundPosition: s.focus }}
          />
        ))}
        <div className={styles.shade} />
      </div>

      <div className={styles.inner}>
        <blockquote className={styles.quote} key={active} aria-live="polite">{sayings[active].quote}</blockquote>
      </div>

      <div className={styles.topics} role="tablist" aria-label="Sayings" onKeyDown={onKey}>
        {sayings.map((s, i) => (
          <button
            key={s.topic}
            role="tab"
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            className={`${styles.topic} ${i === active ? styles.topicOn : ''}`}
            onClick={() => pick(i)}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') { window.clearTimeout(dwell.current); dwell.current = window.setTimeout(() => pick(i), 140); } }}
            onPointerLeave={() => window.clearTimeout(dwell.current)}
          >
            <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
            <span>{s.topic}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
