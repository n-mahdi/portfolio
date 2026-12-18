'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './ExperiencePin.module.css';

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
  const secRef = useRef<HTMLElement>(null);
  const n = experiences.length;
  const STEP = 30; // vh of scrolling per role

  // while the section is pinned, scrolling steps through the roles; the dots jump to one
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const el = secRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      const span = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -top / span));
      setActive(Math.min(n - 1, Math.round(p * (n - 1))));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, [n]);

  const jump = (i: number) => {
    const el = secRef.current;
    if (!el) return;
    const start = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: start + (i * STEP * window.innerHeight) / 100 + 4, behavior: 'smooth' });
  };

  const year = (d: string) => (d.match(/\d{4}/g) || []).slice(-1)[0];
  const cur = experiences[active];

  return (
    <section
      id="experience"
      ref={secRef}
      className={styles.experience}
      style={{ height: `calc(100vh + ${(n - 1) * STEP}vh)` }}
    >
      <div className={styles.pin}>
        <h2 className={styles.title}>Experience & Work</h2>

        <div className={styles.grid}>
          <div className={styles.frame}>
            {experiences.map((exp, i) => (
              <div
                key={exp.id}
                className={`${styles.photo} ${i === active ? styles.photoOn : ''}`}
                style={{ backgroundImage: `url("${photos[exp.company]}")` }}
              />
            ))}
            <div className={styles.frameShade} />
            <div className={styles.frameYear} aria-hidden="true">{year(cur.date)}</div>
          </div>

          <div className={styles.detail}>
            {experiences.map((exp, i) => (
              <article key={exp.id} className={`${styles.entry} ${i === active ? styles.entryOn : ''}`} aria-hidden={i !== active}>
                <span className={styles.when}>{exp.date}</span>
                <h3 className={styles.role}>{exp.title}</h3>
                <p className={styles.org}>{exp.company} · {exp.team} · {exp.location}</p>
                <p className={styles.desc}>{exp.description}</p>
              </article>
            ))}
          </div>

          <ol className={styles.rail} aria-label="Roles">
            {experiences.map((exp, i) => (
              <li key={exp.id}>
                <button className={`${styles.tick} ${i === active ? styles.tickOn : ''}`} onClick={() => jump(i)} aria-label={`${exp.title}, ${exp.company}`}>
                  <span>{year(exp.date)}</span>
                  <i />
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
