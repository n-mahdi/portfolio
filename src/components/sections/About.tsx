'use client';

import { useEffect, useRef, useState } from 'react';
import { FaCamera, FaCode, FaUsers, FaRocket, FaDownload } from 'react-icons/fa';
import ScrollReveal from '@/components/ScrollReveal';
import { site } from '@/data/site';
import styles from './About.module.css';

const highlights = [
  {
    icon: FaCode,
    title: 'Engineering',
    description: 'Computer Engineering student passionate about quantum computing',
  },
  {
    icon: FaRocket,
    title: 'Product',
    description: 'Former Business Analyst & Product Engineer intern at YTL Communications',
  },
  {
    icon: FaUsers,
    title: 'Leadership',
    description: 'Event management & team coordination experience',
  },
  {
    icon: FaCamera,
    title: 'Creative',
    description: 'Photography enthusiast capturing moments through lens',
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className={styles.about}>
      {/* Background Elements */}
      <div className={styles.bgDecorations}>
        <div className={styles.bgLine} />
      </div>

      <div className="container-wide">
        <div className={styles.content}>
          {/* Left Column - Large Text */}
          <div className={styles.textColumn}>
            <ScrollReveal direction="up">
              <span className="section-label">About Me</span>
            </ScrollReveal>
            
            <ScrollReveal direction="up" delay={100}>
              <h2 className={styles.heading}>
                <span className={styles.headingLine}>A BLANK CANVAS</span>
                <span className={styles.headingLine}>
                  READY TO <span className="text-gradient">CREATE</span>
                </span>
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={200}>
              <div className={styles.description}>
                <p className={styles.lead}>
                  I&apos;m a final year Computer Engineering student majoring in Advanced Next
                  Generation Communications. I picked this degree because of quantum computing,
                  and I&apos;ve since fallen for communications and signals too.
                </p>
                <p>
                  I finished my internship with the Digital Product Team at YTL Communications
                  from January to September 2026, where I worked on digital products as a business analyst and product engineer. Beyond tech, I&apos;m a 
                  state-level dodgeball athlete and two-time UTP Super Sport champion.
                </p>
                <p>
                  My diverse background includes experience in event management and F&B 
                  operations. I thrive under pressure and can navigate complex processes 
                  with proper guidance.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={300}>
              <div className={styles.stats}>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>4+</span>
                  <span className={styles.statLabel}>Years Experience</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>4</span>
                  <span className={styles.statLabel}>Dodgeball Seasons</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>2</span>
                  <span className={styles.statLabel}>UTP Super Sport Titles</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={400}>
              <a 
                href={site.resume} 
                className={styles.resumeBtn}
                download={site.resumeDownloadName}
              >
                <FaDownload />
                <span>Download Resume</span>
              </a>
            </ScrollReveal>
          </div>

          {/* Right Column - Highlights Grid */}
          <div className={styles.highlightsColumn}>
            <div className={styles.highlightsGrid}>
              {highlights.map((item, index) => (
                <div 
                  key={index} 
                  className={`${styles.highlightCard} ${isVisible ? styles.visible : ''}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className={styles.highlightIcon}>
                    <item.icon />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Marquee Text */}
        <div className={styles.marquee}>
          <div className={styles.marqueeContent}>
            <span>QUANTUM COMPUTING</span>
            <span className={styles.marqueeDot}>•</span>
            <span>PRODUCT ENGINEERING</span>
            <span className={styles.marqueeDot}>•</span>
            <span>ATHLETE</span>
            <span className={styles.marqueeDot}>•</span>
            <span>EVENT MANAGEMENT</span>
            <span className={styles.marqueeDot}>•</span>
            <span>QUANTUM COMPUTING</span>
            <span className={styles.marqueeDot}>•</span>
            <span>PRODUCT ENGINEERING</span>
            <span className={styles.marqueeDot}>•</span>
            <span>ATHLETE</span>
            <span className={styles.marqueeDot}>•</span>
            <span>EVENT MANAGEMENT</span>
            <span className={styles.marqueeDot}>•</span>
          </div>
        </div>
      </div>
    </section>
  );
}
