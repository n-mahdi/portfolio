'use client';

import { useEffect, useRef, useState } from 'react';
import { FaBriefcase, FaBuilding, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';
import ScrollReveal from '@/components/ScrollReveal';
import styles from './Experience.module.css';

const experiences = [
  {
    id: 1,
    date: 'Jan - Sep 2026',
    title: 'Intern / Business Analyst / Product Engineer',
    company: 'YTL Communications',
    team: 'Digital Product Team',
    location: 'Malaysia',
    description: 'Worked on digital transformation and product development. Collaborated with cross-functional teams to deliver digital solutions that improved user experience and operational efficiency. Used Android Studio and Google Analytics to capture and analyse how people use our digital products.',
    type: 'Past',
  },
  {
    id: 2,
    date: '2025',
    title: 'Programme Coordinator',
    company: 'YTL Foundation',
    team: 'Community & Social Impact',
    location: 'Kuala Lumpur',
    description: 'Orchestrated impactful social media campaigns and flagship events including Acumen Academy and TFEE. Led scholarship documentation initiatives and drove the foundation\'s website redevelopment to amplify community outreach.',
    type: 'Past',
  },
  {
    id: 3,
    date: '2024',
    title: 'STEM Educator',
    company: 'YTL 54C Leap Academy',
    team: 'Education & Outreach',
    location: 'Sarawak & Online',
    description: 'Empowered young minds across community schools and remote Sarawak regions through engaging STEM education. Delivered dynamic online classes, bridging the digital divide and inspiring the next generation of innovators.',
    type: 'Past',
  },
  {
    id: 4,
    date: '2022',
    title: 'Shop Manager',
    company: 'Chatime',
    team: 'Retail Operations',
    location: 'Malaysia',
    description: 'Led store operations, team management, and sales optimization. Ensured high-quality service delivery and operational efficiency.',
    type: 'Past',
  },
  {
    id: 5,
    date: '2020',
    title: 'Floor Manager',
    company: 'Nexus Bangsar South',
    team: 'Events & Operations',
    location: 'Kuala Lumpur',
    description: 'Managed floor operations and event coordination. Oversaw event execution, team coordination, and ensured smooth operations for various events.',
    type: 'Past',
  },
  {
    id: 6,
    date: '2019',
    title: 'Shop Manager',
    company: 'Hot & Rolls',
    team: 'F&B Operations',
    location: 'Malaysia',
    description: 'Managed daily shop operations, staff supervision, inventory management, and customer service excellence in the F&B sector.',
    type: 'Past',
  },
];

export default function Experience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-based progress animation
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !timelineRef.current) return;
      
      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate how much of the section is visible and scrolled
      const sectionTop = rect.top;
      const sectionHeight = rect.height;
      
      // Start progress when section enters viewport
      const startOffset = windowHeight * 0.3;
      const scrollableDistance = sectionHeight - windowHeight + startOffset;
      const scrolled = startOffset - sectionTop;
      
      const progress = Math.max(0, Math.min(1, scrolled / scrollableDistance));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    const items = timelineRef.current?.querySelectorAll(`.${styles.timelineItem}`);
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className={styles.experience}>
      {/* Background */}
      <div className={styles.background}>
        <div className={styles.gradientOrb} />
        <div className={styles.gridPattern} />
        <div className={styles.particles}>
          {[...Array(10)].map((_, i) => (
            <div key={i} className={styles.particle} />
          ))}
        </div>
        <div className={styles.accentLines}>
          {[...Array(4)].map((_, i) => (
            <div key={i} className={styles.accentLine} />
          ))}
        </div>
        <div className={styles.rings}>
          {[...Array(3)].map((_, i) => (
            <div key={i} className={styles.ring} />
          ))}
        </div>
      </div>

      <div className="container-wide">
        {/* Header */}
        <div className={styles.header}>
          <ScrollReveal direction="up">
            <span className="section-label">My Journey</span>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={100}>
            <h2 className={styles.heading}>
              EXPERIENCE
              <span className={styles.headingAccent}> & WORK</span>
            </h2>
          </ScrollReveal>
        </div>

        {/* Timeline */}
        <div className={styles.timeline} ref={timelineRef}>
          {/* Central Line */}
          <div className={styles.timelineLine}>
            <div 
              className={styles.timelineProgress}
              style={{ height: `${scrollProgress * 100}%` }}
            />
          </div>

          {/* Experience Items */}
          {experiences.map((exp, index) => (
            <div 
              key={exp.id}
              className={`${styles.timelineItem} ${index % 2 === 0 ? styles.left : styles.right}`}
              onMouseEnter={() => setActiveIndex(index)}
            >
              {/* Connector Dot */}
              <div className={`${styles.timelineDot} ${activeIndex === index ? styles.active : ''}`}>
                <div className={styles.timelineDotInner} />
              </div>

              {/* Card */}
              <div className={`${styles.card} ${exp.company === 'YTL Communications' ? styles.ytlCard : ''} ${exp.company === 'YTL Foundation' ? styles.ytlFoundationCard : ''} ${exp.company === "YTL 54C Leap Academy" ? styles.ytl54cCard : ''} ${exp.company === 'Chatime' ? styles.chatimeCard : ''} ${exp.company === 'Hot & Rolls' ? styles.hotRollsCard : ''} ${exp.company === 'Nexus Bangsar South' ? styles.nexusCard : ''}`}>
                {/* Date Badge */}
                <div className={styles.dateBadge}>
                  <FaCalendar />
                  <span>{exp.date}</span>
                  {exp.type === 'Current' && <span className={styles.currentBadge}>Current</span>}
                </div>

                {/* Content */}
                <div className={styles.cardContent}>
                  <h3 className={styles.jobTitle}>{exp.title}</h3>
                  
                  <div className={styles.companyInfo}>
                    <span className={styles.company}>
                      <FaBuilding /> {exp.company}
                    </span>
                    <span className={styles.divider}>•</span>
                    <span className={styles.team}>{exp.team}</span>
                  </div>

                  <p className={styles.description}>{exp.description}</p>

                  <div className={styles.location}>
                    <FaMapMarkerAlt />
                    <span>{exp.location}</span>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className={styles.cardGlow} />
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className={styles.summary}>
          <ScrollReveal direction="up">
            <div className={styles.summaryGrid}>
              <div className={styles.summaryItem}>
                <span className={styles.summaryNumber}>6</span>
                <span className={styles.summaryLabel}>Companies</span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryNumber}>4</span>
                <span className={styles.summaryLabel}>Industries</span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryNumber}>F&B</span>
                <span className={styles.summaryLabel}>to Tech</span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryNumber}>∞</span>
                <span className={styles.summaryLabel}>Potential</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
