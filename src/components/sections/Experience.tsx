'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './ExperienceFan.module.css';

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
  const sectionRef = useRef<HTMLElement>(null);
  const paused = useRef(false);
  const visible = useRef(false);
  const n = experiences.length;
  const year = (d: string) => (d.match(/\d{4}/g) || []).slice(-1)[0];
  const cur = experiences[active];

  // it deals through the cards by itself while on screen, and stops when you touch it
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(el);
    const t = setInterval(() => {
      if (visible.current && !paused.current) setActive((a) => (a + 1) % n);
    }, 4200);
    return () => { io.disconnect(); clearInterval(t); };
  }, [n]);

  return (
    <section id="experience" ref={sectionRef} className={styles.experience}>
      <div className={styles.wrap}>
        <h2 className={styles.title}>Experience & Work</h2>

        <div className={styles.grid}>
          <div className={styles.detail} aria-live="polite">
            <span className={styles.when} key={`w${active}`}>{cur.date}</span>
            <h3 className={styles.role} key={`r${active}`}>{cur.title}</h3>
            <p className={styles.org} key={`o${active}`}>{cur.company} · {cur.team} · {cur.location}</p>
            <p className={styles.desc} key={`d${active}`}>{cur.description}</p>
          </div>

          <div
            className={styles.fan}
            onPointerEnter={() => { paused.current = true; }}
            onPointerLeave={() => { paused.current = false; }}
          >
            {experiences.map((exp, i) => {
              const t = i - (n - 1) / 2;
              const on = i === active;
              return (
                <button
                  key={exp.id}
                  className={`${styles.card} ${on ? styles.cardOn : ''}`}
                  style={{
                    ['--x' as string]: t,
                    ['--r' as string]: t,
                    zIndex: on ? 20 : 10 - Math.abs(Math.round(t)),
                    backgroundImage: `url("${photos[exp.company]}")`,
                  }}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  aria-label={`${exp.title}, ${exp.company}, ${exp.date}`}
                >
                  <span className={styles.shade} />
                  <span className={styles.cardYear}>{year(exp.date)}</span>
                  <span className={styles.cardOrg}>{exp.company}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
