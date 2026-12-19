'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import ScrollReveal from '@/components/ScrollReveal';
import styles from './Photography.module.css';

// ============================================
// ALL PHOTOS BY CATEGORY
// ============================================

type Category = 'urban' | 'cars' | 'nature' | 'people' | 'animals';



const FEATURED_IMAGES: { src: string; title: string; category: Category }[] = [
  { src: '/photography/urban.JPEG', title: 'Urban', category: 'urban' },
  { src: '/photography/automotive.JPEG', title: 'Automotive', category: 'cars' },
  { src: '/photography/nature.JPEG', title: 'Natural Beauty', category: 'nature' },
  { src: '/photography/potraitstudy.JPEG', title: 'Portrait Study', category: 'people' },
  { src: '/photography/animals.JPEG', title: 'Wildlife Moment', category: 'animals' },
];





export default function Photography() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Check for mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Handle card hover/click
  const handleCardActivate = (index: number) => {
    setActiveIndex(index);
  };

  // Handle card mouse leave (desktop only)
  const handleCardLeave = () => {
    if (!isMobile) {
      setActiveIndex(null);
    }
  };

  return (
    <section id="photography" className={styles.photography}>
      {/* Background */}
      <div className={styles.background}>
        <div className={styles.gradientOrb} />
        <div className={styles.gradientOrb2} />
      </div>

      <div className="container-wide">
        {/* Header */}
        <div className={styles.header}>
          <ScrollReveal direction="up">
            <span className="section-label">Visual Stories</span>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={100}>
            <h2 className={styles.heading}>
              THROUGH THE
              <span className="text-gradient"> LENS</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={200}>
            <p className={styles.subtitle}>
              Five shots I took. <span className="only-hover">Hover over one</span><span className="only-touch">Tap one</span> to open it up.
            </p>
          </ScrollReveal>
        </div>

        {/* Gallery Container */}
        <div
          className={styles.galleryContainer}
          ref={containerRef}
          onMouseLeave={handleCardLeave}
        >
          {FEATURED_IMAGES.map((image, index) => (
            <div
              key={index}
              className={`${styles.card} ${activeIndex === index ? styles.expanded : ''}`}
              onMouseEnter={() => !isMobile && handleCardActivate(index)}
              onClick={() => handleCardActivate(index)}
              style={{ willChange: 'transform, width' }}
            >
              {/* Image */}
              <div className={styles.imageWrapper}>
                <Image
                  src={image.src}
                  alt={image.title}
                  fill
                  className={styles.image}
                  sizes="(max-width: 768px) 100vw, 350px"
                  loading="lazy"
                />
              </div>

              {/* Overlay Gradient */}
              <div className={styles.overlay} />

              {/* Caption (expanded only) */}
              <div className={styles.caption}>
                <span className={styles.category}>{image.category}</span>
                <h3 className={styles.title}>{image.title}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Instruction */}
        {isMobile && <p className={styles.mobileHint}>Tap a card to expand</p>}
      </div>


    </section>
  );
}
