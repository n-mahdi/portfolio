'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './ExperienceStage.module.css';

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
  const refs = useRef<(HTMLElement | null)[]>([]);

  // the entry crossing the middle of the screen decides which photo is showing
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    refs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const year = (d: string) => (d.match(/\d{4}/g) || []).slice(-1)[0];

  return (
    <section id="experience" className={styles.experience}>
      <h2 className={styles.title}>Experience & Work</h2>

      <div className={styles.stage}>
        <div className={styles.sticky}>
          <div className={styles.frame}>
            {experiences.map((exp, i) => (
              <div
                key={exp.id}
                className={`${styles.photo} ${i === active ? styles.photoOn : ''}`}
                style={{ backgroundImage: `url("${photos[exp.company]}")` }}
              />
            ))}
            <div className={styles.frameShade} />
            <div className={styles.frameYear} aria-hidden="true">{year(experiences[active].date)}</div>
          </div>
        </div>

        <ol className={styles.list}>
          {experiences.map((exp, i) => (
            <li
              key={exp.id}
              data-i={i}
              ref={(el) => { refs.current[i] = el; }}
              className={`${styles.entry} ${i === active ? styles.entryOn : ''}`}
            >
              <span className={styles.when}>{exp.date}</span>
              <h3 className={styles.role}>{exp.title}</h3>
              <p className={styles.org}>{exp.company} · {exp.team} · {exp.location}</p>
              <p className={styles.desc}>{exp.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
