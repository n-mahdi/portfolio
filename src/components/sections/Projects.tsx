'use client';

import { useState, useRef, useEffect } from 'react';
import { LuRoute as FaRoute, LuVolleyball as FaVolleyballBall, LuHeartHandshake as FaHandsHelping, LuExternalLink as FaExternalLinkAlt, LuGithub as FaGithub, LuPlay as FaPlay } from 'react-icons/lu';
import ScrollReveal from '@/components/ScrollReveal';
import styles from './Projects.module.css';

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
  },
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState(0);
  const current = projects[activeProject];
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoSectionRef = useRef<HTMLDivElement>(null);

  // Autoplay video when section comes into view, restart when scrolled away
  useEffect(() => {
    const video = videoRef.current;
    const section = videoSectionRef.current;
    if (!video || !section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {
              // Autoplay was prevented, video will stay paused
            });
          } else {
            video.pause();
            video.currentTime = 0; // Restart video when scrolled away
          }
        });
      },
      { threshold: 0.45 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, [activeProject]);

  return (
    <section id="projects" className={styles.projects}>
      {/* Background */}
      <div className={styles.bgAmbient} />
      <div className={styles.bgDots} />
      
      <div className="container-wide">
        <ScrollReveal>
          <div className={styles.header}>
            <span className="section-label">Portfolio</span>
            <h2 className={styles.title}>Projects & Work</h2>
            <p className={styles.subtitle}>Highlighted projects and achievements</p>
          </div>
        </ScrollReveal>

        <div className={styles.content}>
          {/* Project selector */}
          <ScrollReveal delay={100}>
            <div className={styles.selector}>
              {projects.map((project, index) => (
                <button
                  key={project.id}
                  className={`${styles.projectBtn} ${activeProject === index ? styles.active : ''}`}
                  onClick={() => setActiveProject(index)}
                  style={{ '--project-color': project.color } as React.CSSProperties}
                >
                  <span className={styles.projectIcon} style={{ color: project.color }}>
                    <project.icon />
                  </span>
                  <div className={styles.projectInfo}>
                    <span className={styles.projectName}>{project.title}</span>
                    <span className={styles.projectCategory}>{project.category}</span>
                  </div>
                  {activeProject === index && (
                    <div
                      className={styles.projectIndicator}
                      style={{ background: project.color }}
                    />
                  )}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Display area */}
          <div className={styles.display}>
            <div
                key={current.id}
                className={`${styles.card} ${styles.animateIn} ${current.title === 'Wyvern Dodgeball Championship' ? styles.wdcCard : ''} ${current.title === 'UTP Reach Impact Alliance' ? styles.utpCard : ''} ${current.title === 'CommuteSmart' ? styles.commuteSmartCard : ''}`}
                style={{ '--project-color': current.color } as React.CSSProperties}
              >
                {/* Card glow effect */}
                <div className={styles.cardGlow} />
                <div className={styles.beam} style={{ '--beam': current.color } as React.CSSProperties} />
                
                {/* Header */}
                <div className={styles.cardHeader}>
                  <div 
                    className={styles.cardIcon}
                    style={{ 
                      background: `${current.color}20`,
                      borderColor: `${current.color}40`,
                      color: current.color 
                    }}
                  >
                    <current.icon />
                  </div>
                  <div className={styles.cardTitle}>
                    <h3>{current.title}</h3>
                    <div className={styles.cardMeta}>
                      <span>{current.category}</span>
                      <span className={styles.dot} />
                      <span>{current.year}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className={styles.description}>{current.description}</p>

                {/* Highlights */}
                <div className={styles.highlights}>
                  <h4>Key Highlights</h4>
                  <div className={styles.highlightGrid}>
                    {current.highlights.map((highlight, i) => (
                      <div
                        key={highlight}
                        className={styles.highlightItem}
                        style={{ animationDelay: `${i * 0.05}s` }}
                      >
                        <span style={{ background: current.color }} />
                        {highlight}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech stack */}
                <div className={styles.techStack}>
                  {current.tech.map((tech) => (
                    <span key={tech} className={styles.techTag}>
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                {(current.links.demo || current.links.github) && (
                  <div className={styles.links}>
                    {current.links.demo && (
                      <a 
                        href={current.links.demo}
                        className={styles.primaryLink}
                        style={{ background: current.color }}
                      >
                        <FaExternalLinkAlt /> View Project
                      </a>
                    )}
                    {current.links.github && (
                      <a href={current.links.github} className={styles.secondaryLink}>
                        <FaGithub /> Code
                      </a>
                    )}
                  </div>
                )}
              </div>

          </div>
        </div>

        {/* Video demo section - Full width below the grid */}
        {activeProject === 0 && (
          <div id="commutesmart-video" ref={videoSectionRef} className={`${styles.videoSection} ${styles.animateIn}`}>
            <h4>
              <FaPlay /> CommuteSmart
            </h4>
            <div className={styles.videoWrapper}>
              <video
                ref={videoRef}
                controls
                muted
                playsInline
                preload="metadata"
                loop
              >
                <source src="/videos/CommuteSmart.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
