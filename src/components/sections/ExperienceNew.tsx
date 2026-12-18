'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '@/components/SectionHeader';
import styles from './ExperienceNew.module.css';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    id: 1,
    company: 'YTL Communications',
    role: 'Business Analyst / Product Engineer',
    date: 'Present',
    type: 'Current',
    image: '/images/experience/ytl-communications.JPEG',
  },
  {
    id: 2,
    company: 'YTL Foundation',
    role: 'Programme Coordinator',
    date: '2025',
    type: 'Past',
    image: '/images/experience/ytl-foundation.JPEG',
  },
  {
    id: 3,
    company: 'YTL 54C Leap Academy',
    role: 'STEM Educator',
    date: '2024',
    type: 'Past',
    image: '/images/experience/ytl-54c.JPEG',
  },
  {
    id: 4,
    company: 'Chatime',
    role: 'Shop Manager',
    date: '2022',
    type: 'Past',
    image: '/images/experience/chatime.JPEG',
  },
  {
    id: 5,
    company: 'Nexus Bangsar South',
    role: 'Floor Manager',
    date: '2020',
    type: 'Past',
    image: '/images/experience/nexus.JPEG',
  },
  {
    id: 6,
    company: 'Hot & Rolls',
    role: 'Shop Manager',
    date: '2019',
    type: 'Past',
    image: '/images/experience/hot-and-rolls.JPEG',
  },
];

export default function ExperienceNew() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Scroll reveal animations
  useEffect(() => {
    if (!listRef.current) return;

    const items = listRef.current.querySelectorAll(`.${styles.row}`);
    
    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: listRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section id="experience" ref={sectionRef} className={styles.experience}>
      <div className="container-wide">
        <div className={styles.headerRow}>
          <SectionHeader 
            label="My Journey"
            title="EXPERIENCE"
            watermark="WORK"
            align="left"
          />
          <div className={styles.yearsBadge}>
            <span className={styles.yearsNumber}>5+</span>
            <span className={styles.yearsText}>years of experience</span>
          </div>
        </div>

        {/* Experience List */}
        <div 
          ref={listRef} 
          className={styles.list}
          onMouseMove={handleMouseMove}
        >
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className={`${styles.row} ${exp.type === 'Current' ? styles.current : ''}`}
              onMouseEnter={() => setHoveredId(exp.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Company */}
              <div className={styles.cell}>
                <span className={styles.company}>{exp.company}</span>
              </div>

              {/* Role */}
              <div className={styles.cell}>
                <span className={styles.role}>{exp.role}</span>
                {exp.type === 'Current' && (
                  <span className={styles.currentBadge}>Current</span>
                )}
              </div>

              {/* Date */}
              <div className={styles.cell}>
                <span className={styles.date}>{exp.date}</span>
              </div>

              {/* Divider Line */}
              <div className={styles.divider} />

              {/* Floating Image (follows mouse slightly) */}
              {hoveredId === exp.id && (
                <div 
                  className={styles.floatingImage}
                  style={{
                    left: mousePos.x + 20,
                    top: mousePos.y - 80,
                  }}
                >
                  <Image
                    src={exp.image}
                    alt={exp.company}
                    width={200}
                    height={150}
                    className={styles.previewImage}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
