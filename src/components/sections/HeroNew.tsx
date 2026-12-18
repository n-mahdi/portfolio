'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { FaLinkedin, FaGithub, FaTwitter, FaInstagram, FaArrowDown } from 'react-icons/fa';
import styles from './HeroNew.module.css';

const socialLinks = [
  { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
  { icon: FaGithub, href: '#', label: 'GitHub' },
  { icon: FaTwitter, href: '#', label: 'Twitter' },
  { icon: FaInstagram, href: 'https://www.instagram.com/mstudio_png', label: 'Instagram' },
];

const roles = ['Business Analyst', 'Product Engineer', 'Athlete'];

export default function HeroNew() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameTextRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const [currentRole, setCurrentRole] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // GSAP entrance animations
  useEffect(() => {
    if (!isLoaded) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Name text fades in first (0.8s)
      tl.fromTo(
        nameTextRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8 }
      );

      // Portrait slides up from behind (1s ease-out)
      tl.fromTo(
        portraitRef.current,
        { opacity: 0, y: 100 },
        { opacity: 1, y: 0, duration: 1, ease: 'power2.out' },
        '-=0.4'
      );

      // Left column fades in (0.2s stagger)
      tl.fromTo(
        leftColRef.current?.children || [],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
        '-=0.6'
      );

      // Right column fades in (0.2s stagger)
      tl.fromTo(
        rightColRef.current?.children || [],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
        '-=0.4'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isLoaded]);

  // Role rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Small delay to ensure component is mounted
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleScroll = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" ref={sectionRef} className={styles.hero}>
      {/* Background Elements */}
      <div className={styles.bgGradient} />
      <div className={styles.bgGrid} />

      {/* Massive Outlined Name Text - Behind Portrait */}
      <div ref={nameTextRef} className={styles.nameTextOverlay}>
        <span className={styles.outlineText}>NUR AL</span>
        <span className={styles.outlineText}>MAHDI</span>
      </div>

      {/* 3-Column Grid Layout */}
      <div className={styles.container}>
        {/* Left Column - Intro & CTA */}
        <div ref={leftColRef} className={styles.leftColumn}>
          <div className={styles.greeting}>
            <span className={styles.greetingLine} />
            <span>Hello, I&apos;m</span>
          </div>

          <h1 className={styles.headline}>
            <span className={styles.namePrimary}>Nur Al</span>
            <span className={styles.nameSecondary}>Mahdi</span>
          </h1>

          <div className={styles.roleContainer}>
            <span className={styles.roleLabel}>I&apos;m a</span>
            <div className={styles.roleWrapper}>
              {roles.map((role, index) => (
                <span
                  key={role}
                  className={`${styles.role} ${index === currentRole ? styles.active : ''}`}
                >
                  {role}
                </span>
              ))}
            </div>
          </div>

          <p className={styles.description}>
            Final year Computer Engineering student passionate about quantum computing. 
            Currently interning at YTL Communications Digital Product Team.
          </p>

          <div className={styles.ctaGroup}>
            <a href="#contact" className={styles.ctaPrimary}>
              Let&apos;s Talk
            </a>
            <a href="#projects" className={styles.ctaSecondary}>
              View Work
            </a>
          </div>
        </div>

        {/* Center Column - Portrait */}
        <div className={styles.centerColumn}>
          <div ref={portraitRef} className={styles.portraitContainer}>
            <div className={styles.portraitFrame}>
              <Image
                src="/images/profile/avatar.jpg"
                alt="Nur Al Mahdi"
                fill
                className={styles.portrait}
                priority
                sizes="(max-width: 968px) 300px, 400px"
              />
            </div>
            <div className={styles.portraitGlow} />
          </div>
        </div>

        {/* Right Column - Social Links */}
        <div ref={rightColRef} className={styles.rightColumn}>
          <div className={styles.socialLabel}>Follow Me</div>
          <div className={styles.socialLinks}>
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className={styles.socialLink}
                aria-label={social.label}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                <social.icon />
              </a>
            ))}
          </div>
          <div className={styles.verticalLine} />
        </div>
      </div>

      {/* Scroll Indicator */}
      <button onClick={handleScroll} className={styles.scrollIndicator}>
        <span>Scroll</span>
        <FaArrowDown className={styles.scrollArrow} />
      </button>
    </section>
  );
}
