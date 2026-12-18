'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './ExperienceLedger.module.css';

const experiences = [
  {
    id: 1,
    date: 'Feb - Sep 2026',
    title: 'Product Management Intern',
    company: 'YTL Communications',
    team: 'Digital Product Team',
    location: 'Malaysia',
    description: 'Worked with the Digital Product Team on digital transformation and product development, alongside people from different teams. Supported AI product work, including moving the Yes AI customer support chatbot to a new platform. Used Android Studio and Google Analytics to capture and analyse how people use our digital products.',
    type: 'Past',
  },
  {
    id: 2,
    date: '2025',
    title: 'Programme Coordinator',
    company: 'YTL Foundation',
    team: 'Community & Social Impact',
    location: 'Kuala Lumpur',
    description: 'Ran social media campaigns and flagship events, including Acumen Academy and TFEE. Led the scholarship documentation and the redevelopment of the foundation\'s website.',
    type: 'Past',
  },
  {
    id: 3,
    date: '2024',
    title: 'STEM Educator',
    company: 'YTL 54C Leap Academy',
    team: 'Education & Outreach',
    location: 'Sarawak & Online',
    description: 'Taught STEM in community schools and remote parts of Sarawak, and ran online classes to reach students with limited access to tech.',
    type: 'Past',
  },
  {
    id: 4,
    date: '2022',
    title: 'Shop Manager',
    company: 'Chatime',
    team: 'Retail Operations',
    location: 'Malaysia',
    description: 'Led store operations, managed the team and the sales, and kept service quality high.',
    type: 'Past',
  },
  {
    id: 5,
    date: '2021',
    title: 'Floor Manager',
    company: 'Nexus Bangsar South',
    team: 'Events & Operations',
    location: 'Kuala Lumpur',
    description: 'Managed the floor and coordinated events: ran them on the day and kept the team on schedule.',
    type: 'Past',
  },
  {
    id: 6,
    date: '2019',
    title: 'Assistant Shop Manager',
    company: 'Hot & Rolls',
    team: 'F&B Operations',
    location: 'Malaysia',
    description: 'Ran daily shop operations: supervised staff, managed inventory and looked after customers.',
    type: 'Past',
  },
];

const photos: Record<string, string> = {
  'YTL Communications': '/images/experience/ytl-communications.JPEG',
  'YTL Foundation': '/images/experience/ytl-foundation.JPEG',
  'YTL 54C Leap Academy': '/images/experience/ytl-54c.JPEG',
  'Chatime': '/images/experience/chatime.JPEG',
  'Nexus Bangsar South': '/images/experience/nexus.JPEG',
  'Hot & Rolls': '/images/experience/hot-and-rolls.JPEG',
};

export default function Experience() {
  const [active, setActive] = useState(0);
  const [near, setNear] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const year = (d: string) => (d.match(/\d{4}/g) || []).slice(-1)[0];

  // the photo for the row under the cursor trails the pointer, a little behind it
  useEffect(() => {
    const el = floatRef.current;
    const list = listRef.current;
    if (!el || !list || !window.matchMedia('(pointer: fine)').matches) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, inside = false;
    const loop = () => {
      x += (tx - x) * 0.14; y += (ty - y) * 0.14;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${(tx - x) * 0.02}deg)`;
      raf = inside || Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX + 32; ty = e.clientY - 150;
      if (!inside) { inside = true; x = tx; y = ty; setNear(true); }
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const leave = () => { inside = false; setNear(false); };
    list.addEventListener('pointermove', move);
    list.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(raf); list.removeEventListener('pointermove', move); list.removeEventListener('pointerleave', leave); };
  }, []);

  const pick = (i: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(i), 70);
  };

  return (
    <section id="experience" className={styles.experience}>
      <div className={styles.wrap}>
        <h2 className={styles.title}>Experience & Work</h2>

        <ol className={styles.list} ref={listRef}>
          {experiences.map((exp, i) => {
            const on = i === active;
            return (
              <li key={exp.id} className={`${styles.row} ${on ? styles.rowOn : ''}`} onMouseEnter={() => pick(i)}>
                <button className={styles.head} onClick={() => setActive(i)} onFocus={() => setActive(i)} aria-expanded={on}>
                  <span className={styles.company}>{exp.company}</span>
                  <span className={styles.role}>{exp.title}</span>
                  <span className={styles.tag}>{year(exp.date)}</span>
                </button>
                <div className={styles.more}>
                  <div className={styles.moreInner}>
                    <div className={styles.thumb} style={{ backgroundImage: `url("${photos[exp.company]}")` }} role="img" aria-label={`${exp.company}`} />
                    <div>
                      <p className={styles.meta}>{exp.date} · {exp.team} · {exp.location}</p>
                      <p className={styles.desc}>{exp.description}</p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div ref={floatRef} className={`${styles.float} ${near ? styles.floatOn : ''}`} aria-hidden="true">
        {experiences.map((exp, i) => (
          <div key={exp.id} className={`${styles.floatImg} ${i === active ? styles.floatImgOn : ''}`} style={{ backgroundImage: `url("${photos[exp.company]}")` }} />
        ))}
      </div>
    </section>
  );
}
