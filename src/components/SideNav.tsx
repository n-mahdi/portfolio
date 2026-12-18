'use client';

import { useState, useEffect } from 'react';
import styles from './SideNav.module.css';

const sections = [
  { id: 'home', label: 'Home', number: '01' },
  { id: 'about', label: 'About', number: '02' },
  { id: 'experience', label: 'Experience', number: '03' },
  { id: 'skills', label: 'Skills', number: '04' },
  { id: 'projects', label: 'Projects', number: '05' },
  { id: 'sports', label: 'Sports', number: '06' },
  { id: 'photography', label: 'Gallery', number: '07' },
  { id: 'contact', label: 'Contact', number: '08' },
];

export default function SideNav() {
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(progress);

      // Show/hide side nav based on scroll position
      setIsVisible(scrollTop > 300);

      // Determine active section
      sections.forEach((section) => {
        const element = document.getElementById(section.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section.id);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`${styles.sideNav} ${isVisible ? styles.visible : ''}`}>
      {/* Progress Bar */}
      <div className={styles.progressBar}>
        <div 
          className={styles.progressFill}
          style={{ height: `${scrollProgress}%` }}
        />
      </div>

      {/* Section Dots */}
      <div className={styles.dots}>
        {sections.map((section) => (
          <button
            key={section.id}
            className={`${styles.dot} ${activeSection === section.id ? styles.active : ''}`}
            onClick={() => scrollToSection(section.id)}
            aria-label={`Go to ${section.label}`}
          >
            <span className={styles.dotInner} />
            <span className={styles.tooltip}>
              <span className={styles.tooltipNumber}>{section.number}</span>
              <span className={styles.tooltipLabel}>{section.label}</span>
            </span>
          </button>
        ))}
      </div>

      {/* Scroll Progress Text */}
      <div className={styles.progressText}>
        <span className={styles.current}>{activeSection}</span>
        <span className={styles.percentage}>{Math.round(scrollProgress)}%</span>
      </div>
    </nav>
  );
}
