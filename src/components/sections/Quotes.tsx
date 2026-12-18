'use client';

import { useEffect, useRef, useState } from 'react';
import { FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';
import ScrollReveal from '@/components/ScrollReveal';
import styles from './Quotes.module.css';

const quotes = [
  {
    text: "A blank canvas ready to create.",
    author: "Personal Motto",
    context: "Philosophy",
  },
  {
    text: "Sports taught me discipline, teamwork, and the drive to push beyond limits.",
    author: "On Athletics",
    context: "Sports",
  },
  {
    text: "From F&B to Tech, every experience is a building block.",
    author: "Career Journey",
    context: "Experience",
  },
  {
    text: "Quantum computing isn't just the future, it's the next revolution.",
    author: "On Technology",
    context: "Passion",
  },
];

export default function Quotes() {
  const [activeQuote, setActiveQuote] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Auto-rotate quotes
  useEffect(() => {
    if (!isVisible) return;
    
    const interval = setInterval(() => {
      setActiveQuote((prev) => (prev + 1) % quotes.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <section ref={sectionRef} className={styles.quotes}>
      {/* Background Elements */}
      <div className={styles.background}>
        <div className={styles.gradientOrb1} />
        <div className={styles.gradientOrb2} />
        <div className={styles.gridPattern} />
      </div>

      {/* Large Background Text */}
      <div className={styles.bgText}>
        <span>WORDS</span>
        <span>THAT</span>
        <span>INSPIRE</span>
      </div>

      <div className="container-wide">
        {/* Section Label */}
        <ScrollReveal direction="up">
          <div className={styles.sectionLabel}>
            <span className="section-label">Philosophy</span>
          </div>
        </ScrollReveal>

        {/* Quote Carousel */}
        <div className={styles.carouselWrapper}>
          <div 
            className={styles.quoteTrack}
            style={{ transform: `translateX(-${activeQuote * 100}%)` }}
          >
            {quotes.map((quote, index) => (
              <div
                key={index}
                className={styles.quote}
              >
                <div className={styles.quoteInner}>
                  <div className={styles.quoteIconLeft}>
                    <FaQuoteLeft />
                  </div>
                  
                  <div className={styles.quoteContent}>
                    <blockquote className={styles.quoteText}>
                      {quote.text}
                    </blockquote>
                    
                    <div className={styles.quoteMeta}>
                      <span className={styles.quoteContext}>{quote.context}</span>
                      <span className={styles.quoteAuthor}>— {quote.author}</span>
                    </div>
                  </div>

                  <div className={styles.quoteIconRight}>
                    <FaQuoteRight />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Dots */}
        <div className={styles.navigation}>
          {quotes.map((_, index) => (
            <button
              key={index}
              className={`${styles.navDot} ${activeQuote === index ? styles.active : ''}`}
              onClick={() => setActiveQuote(index)}
              aria-label={`Go to quote ${index + 1}`}
            />
          ))}
        </div>

        {/* Quote Counter */}
        <div className={styles.counter}>
          <span className={styles.currentNumber}>
            {String(activeQuote + 1).padStart(2, '0')}
          </span>
          <span className={styles.divider}>/</span>
          <span className={styles.totalNumber}>
            {String(quotes.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
  );
}
