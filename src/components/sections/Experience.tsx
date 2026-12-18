'use client';

import { useEffect, useRef, useState } from 'react';
import { LuArrowUpRight as ArrowUpRight } from 'react-icons/lu';
import styles from './ExperienceArc.module.css';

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
  const stageRef = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const visible = useRef(false);
  const n = experiences.length;
  const year = (d: string) => (d.match(/\d{4}/g) || []).slice(-1)[0];
  const cur = experiences[active];

  // it turns through the cards on its own while on screen, and holds still when you touch it
  useEffect(() => {
    const el = secRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(el);
    const t = setInterval(() => {
      if (visible.current && !paused.current) setActive((a) => (a + 1) % n);
    }, 5200);
    return () => { io.disconnect(); clearInterval(t); };
  }, [n]);

  // the whole arc leans a little toward the cursor
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !window.matchMedia('(pointer: fine)').matches) return;
    const move = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      stage.style.setProperty('--px', String(((e.clientX - r.left) / r.width - 0.5) * 2));
      stage.style.setProperty('--py', String(((e.clientY - r.top) / r.height - 0.5) * 2));
    };
    const leave = () => { stage.style.setProperty('--px', '0'); stage.style.setProperty('--py', '0'); };
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerleave', leave);
    return () => { stage.removeEventListener('pointermove', move); stage.removeEventListener('pointerleave', leave); };
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); setActive((a) => (a + 1) % n); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); setActive((a) => (a - 1 + n) % n); }
  };

  return (
    <section
      id="experience"
      ref={secRef}
      className={styles.experience}
      onPointerEnter={() => { paused.current = true; }}
      onPointerLeave={() => { paused.current = false; }}
    >
      <h2 className={styles.title}>Experience & Work</h2>

      <div ref={stageRef} className={styles.stage} tabIndex={0} onKeyDown={onKey} aria-label="Roles. Use the left and right arrow keys.">
        <div className={styles.arc}>
          {experiences.map((exp, i) => {
            const slot = (i - active + n) % n;
            const front = slot === 0;
            return (
              <button
                key={exp.id}
                className={`${styles.card} ${styles['s' + slot]}`}
                onClick={() => setActive(i)}
                aria-label={`${exp.title}, ${exp.company}, ${exp.date}`}
                aria-current={front}
                tabIndex={front ? 0 : -1}
              >
                <span className={styles.shot} style={{ backgroundImage: `url("${photos[exp.company]}")` }} />
                <span className={styles.shade} />
                <span className={styles.big}>
                  <span className={styles.company}>{exp.company} <ArrowUpRight /></span>
                  <span className={styles.line}>{exp.title} · {year(exp.date)}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.caption} key={cur.id}>
        <p className={styles.meta}>{cur.date} · {cur.team} · {cur.location}</p>
        <p className={styles.desc}>{cur.description}</p>
      </div>

      <nav className={styles.pill} aria-label="Jump to a role">
        {experiences.map((exp, i) => (
          <button key={exp.id} className={`${styles.pillBtn} ${i === active ? styles.pillOn : ''}`} onClick={() => setActive(i)}>
            {year(exp.date)}
          </button>
        ))}
        <span className={styles.pillSep} aria-hidden="true" />
        <span className={styles.pillNote}>Kuala Lumpur</span>
      </nav>
    </section>
  );
}
