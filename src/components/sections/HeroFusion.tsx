'use client';

import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { FaArrowDown, FaLinkedin, FaGithub, FaInstagram, FaDownload, FaPaperPlane } from 'react-icons/fa';
import { site, proof, activeSocials } from '@/data/site';
import styles from './HeroFusion.module.css';

const roles = [
  'Business Analyst', 
  'Product Engineer',
  'Athlete',
  'Photographer'
];

const socialIcons = { linkedin: FaLinkedin, github: FaGithub, instagram: FaInstagram } as const;
const socialLinks = activeSocials().map((s) => ({ ...s, icon: socialIcons[s.key] }));

// Custom hook for typing animation
function useTypewriter(
  words: string[],
  typingSpeed: number = 100,
  deletingSpeed: number = 50,
  pauseDuration: number = 2000
) {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const currentWord = words[currentIndex];
    let timeout: NodeJS.Timeout;

    if (isPaused) {
      timeout = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, pauseDuration);
      return () => clearTimeout(timeout);
    }

    if (isDeleting) {
      if (currentText === '') {
        setIsDeleting(false);
        setIsTyping(true);
        setCurrentIndex((prev) => (prev + 1) % words.length);
      } else {
        timeout = setTimeout(() => {
          setCurrentText(currentText.slice(0, -1));
        }, deletingSpeed);
      }
    } else if (isTyping) {
      if (currentText === currentWord) {
        setIsTyping(false);
        setIsPaused(true);
      } else {
        const speed = typingSpeed + (Math.random() * 50 - 25);
        timeout = setTimeout(() => {
          setCurrentText(currentWord.slice(0, currentText.length + 1));
        }, speed);
      }
    }

    return () => clearTimeout(timeout);
  }, [currentText, currentIndex, isTyping, isDeleting, isPaused, words, typingSpeed, deletingSpeed, pauseDuration]);

  return { currentText, isTyping, isDeleting, isPaused };
}

export default function HeroFusion() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const { currentText, isTyping, isDeleting } = useTypewriter(
    roles,
    80,
    40,
    2500
  );

  // Cursor blink effect
  useEffect(() => {
    if (isTyping || isDeleting) {
      setCursorVisible(true);
      return;
    }

    const interval = setInterval(() => {
      setCursorVisible((prev) => !prev);
    }, 530);

    return () => clearInterval(interval);
  }, [isTyping, isDeleting]);

  // GSAP entrance animations
  useEffect(() => {
    setIsLoaded(true);
    
    if (!contentRef.current) return;
    
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      
      tl.fromTo(
        contentRef.current?.querySelectorAll(`.${styles.animateItem}`) || [],
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15 }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleScroll = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" ref={heroRef} className={styles.hero}>
      {/* Video Background - Full like original */}
      <div className={styles.videoBackground}>
        <video
          autoPlay
          loop
          muted
          playsInline
          className={styles.backgroundVideo}
          preload="metadata"
          poster="/images/hero-poster.jpg"
        >
          <source src="/videos/hero-loop.webm" type="video/webm" />
          <source src="/videos/hero-loop.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay */}
        <div className={styles.videoOverlay} />
        {/* Side gradient for text readability */}
        <div className={styles.gradientOverlayLeft} />
        <div className={styles.gradientOverlayBottom} />
      </div>

      {/* Outlined Name Text - Behind content, Dymas style */}
      <div className={`${styles.nameOutline} ${isLoaded ? styles.visible : ''}`}>
        <span>MAHDI</span>
      </div>

      {/* Main Content */}
      <div ref={contentRef} className={styles.content}>
        <div className={styles.textSection}>
          {/* Availability badge */}
          <div className={`${styles.status} ${styles.animateItem}`}>
            <span className={styles.statusDot} />
            <span>{site.status}</span>
          </div>

          {/* Name */}
          <h1 className={`${styles.name} ${styles.animateItem}`}>
            <span className={styles.nameLine}>NUR AL</span>
            <span className={styles.nameLine}>
              MAHDI
              <span className={styles.accentDot}>.</span>
            </span>
          </h1>

          {/* Typewriter Roles */}
          <div className={`${styles.roles} ${styles.animateItem}`}>
            <span className={styles.roleLabel}>I&apos;m a</span>
            <div className={styles.roleWrapper}>
              <span className={styles.roleText}>{currentText}</span>
              <span 
                className={`${styles.cursor} ${cursorVisible ? styles.cursorVisible : ''} ${isDeleting ? styles.cursorDeleting : ''}`}
              >
                |
              </span>
            </div>
          </div>

          {/* Description */}
          <p className={`${styles.description} ${styles.animateItem}`}>
            {site.tagline} Currently interning with the Digital Product Team at{' '}
            <strong>YTL Communications</strong>.
          </p>

          {/* Primary calls to action */}
          <div className={`${styles.ctas} ${styles.animateItem}`}>
            <a
              href={site.resume}
              download={site.resumeDownloadName}
              className={styles.ctaPrimary}
            >
              <FaDownload /> Download Resume
            </a>
            <a href={`mailto:${site.email}`} className={styles.ctaSecondary}>
              <FaPaperPlane /> Get in touch
            </a>
          </div>
        </div>

        {/* Vertical Social Links - Right Side */}
        {socialLinks.length > 0 && (
        <div className={`${styles.socialsVertical} ${styles.animateItem}`}>
          <span className={styles.socialsLabel}>Follow Me</span>
          <div className={styles.socialsLine} />
          <div className={styles.socialsList}>
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className={styles.socialLink}
                aria-label={social.label}
                target={social.href.startsWith('http') || social.href.startsWith('mailto') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                <social.icon />
              </a>
            ))}
          </div>
        </div>
        )}
      </div>

      {/* Proof strip */}
      <ul className={`${styles.proof} ${styles.animateItem}`} aria-label="Highlights">
        {proof.map((p) => (
          <li key={p.label}>
            <strong>{p.value}</strong>
            <span>{p.label}</span>
          </li>
        ))}
      </ul>

      {/* Scroll Indicator */}
      <button 
        onClick={handleScroll} 
        aria-label="Scroll to About"
        className={`${styles.scrollIndicator} ${styles.animateItem}`}
      >
        <span>Scroll</span>
        <FaArrowDown className={styles.scrollArrow} />
      </button>
    </section>
  );
}
