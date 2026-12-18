'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './SectionHeader.module.css';

gsap.registerPlugin(ScrollTrigger);

interface SectionHeaderProps {
  label: string;
  title: string;
  watermark?: string;
  align?: 'left' | 'center' | 'right';
}

export default function SectionHeader({ 
  label, 
  title, 
  watermark,
  align = 'center' 
}: SectionHeaderProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!watermarkRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Parallax effect on watermark - moves at 0.2x scroll speed
      gsap.to(watermarkRef.current, {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div 
      ref={sectionRef} 
      className={`${styles.header} ${styles[align]}`}
    >
      {/* Watermark Text */}
      {watermark && (
        <div ref={watermarkRef} className={styles.watermark}>
          {watermark}
        </div>
      )}

      {/* Content */}
      <div className={styles.content}>
        <span className={styles.label}>{label}</span>
        <h2 className={styles.title}>
          <span className={styles.slash}>/</span>
          {title}
        </h2>
      </div>
    </div>
  );
}
