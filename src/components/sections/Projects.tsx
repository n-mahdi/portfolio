'use client';

import { useRef, useEffect } from 'react';
import { LuRoute as FaRoute, LuVolleyball as FaVolleyballBall, LuHeartHandshake as FaHandsHelping, LuExternalLink as FaExternalLinkAlt, LuGithub as FaGithub, LuPlay as FaPlay } from 'react-icons/lu';
import styles from './ProjectsStack.module.css';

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
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoSectionRef = useRef<HTMLDivElement>(null);

  // Play the demo while it is on screen, rewind when it leaves
  useEffect(() => {
    const video = videoRef.current;
    const section = videoSectionRef.current;
    if (!video || !section) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) video.play().catch(() => {});
          else { video.pause(); video.currentTime = 0; }
        });
      },
      { threshold: 0.45 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className={styles.projects}>
      <h2 className={styles.title}>Projects & Work</h2>

      {projects.map((p, i) => (
        <article key={p.id} className={styles.panel} style={{ zIndex: i + 1 }}>
          <div className={styles.bg} style={{ backgroundImage: `url("${p.image}")`, backgroundPosition: p.id === 3 ? 'center 88%' : 'center' }} />
          <div className={styles.shade} />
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
                <a className={styles.watch} href={p.links.demo}>
                  <FaPlay /> Watch the demo
                </a>
              )}
            </div>
          </div>
        </article>
      ))}

      <div id="commutesmart-video" ref={videoSectionRef} className={styles.video}>
        <video ref={videoRef} controls muted playsInline preload="metadata" loop>
          <source src="/videos/CommuteSmart.mp4" type="video/mp4" />
        </video>
      </div>
    </section>
  );
}
