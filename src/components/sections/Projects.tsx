'use client';

import { useEffect, useRef, useState } from 'react';
import { LuRoute as FaRoute, LuVolleyball as FaVolleyballBall, LuHeartHandshake as FaHandsHelping, LuExternalLink as FaExternalLinkAlt, LuGithub as FaGithub, LuPlay as FaPlay } from 'react-icons/lu';
import styles from './ProjectsPin.module.css';

const projects = [
  {
    id: 1,
    title: 'CommuteSmart',
    icon: FaRoute,
    category: 'AI/IoT Project',
    year: '2023',
    description: 'An AI-powered navigation system connected to IoT sensors that controls traffic lights in real time. The idea is simple: give emergency vehicles a clear run through the city and keep everyone else moving too.',
    highlights: [
      'Real-time traffic light control',
      'First responder priority routing',
      'AI + IoT integration',
      'Eases urban congestion',
    ],
    tech: ['Python', 'AI/ML', 'IoT'],
    links: { demo: '#commutesmart-video', github: null },
    color: '#3b82f6',
    image: '/images/projects/CommuteSmart_Project.png',
  },
  {
    id: 2,
    title: 'Wyvern Dodgeball Championship',
    icon: FaVolleyballBall,
    category: 'Sports Event',
    year: '2024',
    description: 'Our club\'s flagship tournament. 30+ teams came from across Malaysia, we ran it with the Malaysian Dodgeball Association (MAD), and 100 Plus Malaysia sponsored it with an RM11,000 prize pool.',
    highlights: [
      '30+ teams from across Malaysia',
      'RM11,000 prize pool',
      'MAD & 100 Plus Malaysia partnership',
      'Run with MAD, sponsored by 100 Plus',
    ],
    tech: ['Event Management', 'Sponsorship', 'Tournament Operations'],
    links: { demo: null, github: null },
    color: '#10b981',
    image: '/images/projects/wdc-background.JPEG',
  },
  {
    id: 3,
    title: 'UTP Reach Impact Alliance',
    icon: FaHandsHelping,
    category: 'Community Outreach',
    year: '2024',
    description: 'I led an outreach project to help an orphanage use less energy. We raised the money through corporate sponsors and merchandise sales, then replaced old appliances with efficient ones: LED lights, fans, water heaters, fridges and washing machines.',
    highlights: [
      'Corporate sponsorships & crowdfunding',
      'Energy-efficient appliance upgrades',
      'Hands-on activities with the children',
      'Community bonding over meals',
    ],
    tech: ['Project Management', 'Fundraising', 'Team Leadership'],
    links: { demo: null, github: null },
    color: '#f59e0b',
    image: '/images/projects/CommunityService.jpg',
  },
];

export default function Projects() {
  const secRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const n = projects.length;
  const STEP = 40; // vh of scrolling per project

  // while pinned, scrolling steps through the projects; the rail jumps to one
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const el = secRef.current;
      if (!el) return;
      const span = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / span));
      setActive(Math.min(n - 1, Math.round(p * (n - 1))));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, [n]);

  // moving to another project closes the demo
  useEffect(() => {
    if (active !== 0 && playing) { videoRef.current?.pause(); setPlaying(false); }
  }, [active, playing]);

  const jump = (i: number) => {
    const el = secRef.current;
    if (!el) return;
    const start = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: start + (i * STEP * window.innerHeight) / 100 + 4, behavior: 'smooth' });
  };
  const openDemo = () => {
    setPlaying(true);
    setTimeout(() => videoRef.current?.play().catch(() => {}), 350);
  };
  const closeDemo = () => {
    videoRef.current?.pause();
    setPlaying(false);
  };

  return (
    <section id="projects" ref={secRef} className={styles.projects} style={{ height: `calc(100vh + ${(n - 1) * STEP}vh)` }}>
      <div className={styles.pin}>
        {projects.map((p, i) => (
          <div key={p.id} className={`${styles.bgWrap} ${i === active ? styles.on : ''}`} aria-hidden="true">
            <div className={styles.bg} style={{ backgroundImage: `url("${p.image}")`, backgroundPosition: p.id === 3 ? 'center 88%' : 'center' }} />
          </div>
        ))}
        <div className={styles.shade} />

        <h2 className={styles.title}>Projects & Work</h2>

        <ol className={styles.rail} aria-label="Projects">
          {projects.map((p, i) => (
            <li key={p.id}>
              <button className={`${styles.railBtn} ${i === active ? styles.railOn : ''}`} onClick={() => jump(i)}>
                <span>{String(i + 1)}</span>{p.title}
              </button>
            </li>
          ))}
        </ol>

        {projects.map((p, i) => (
          <article key={p.id} className={`${styles.slide} ${i === active ? styles.slideOn : ''}`} aria-hidden={i !== active}>
            <div className={styles.inner}>
              <div className={styles.left}>
                <p className={styles.meta}>{p.category} · {p.year}</p>
                <h3 className={styles.name}>{p.title}</h3>
              </div>
              <div className={styles.right}>
                <p className={styles.desc}>{p.description}</p>
                <ul className={styles.points}>
                  {p.highlights.map((h) => (<li key={h}>{h}</li>))}
                </ul>
                <p className={styles.tech}>{p.tech.join(' · ')}</p>
                {p.links.demo && (
                  <button className={styles.watch} onClick={openDemo}>
                    <FaPlay /> Watch the demo
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}

        <div className={`${styles.stage} ${playing ? styles.stageOn : ''}`} aria-hidden={!playing}>
          <button className={styles.close} onClick={closeDemo}>Close</button>
          <video ref={videoRef} controls muted playsInline preload="metadata" loop>
            <source src="/videos/CommuteSmart.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}
