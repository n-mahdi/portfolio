'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaLinkedin, FaGithub, FaInstagram, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import styles from './ContactNew.module.css';

gsap.registerPlugin(ScrollTrigger);

const socialLinks = [
  { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
  { icon: FaGithub, href: '#', label: 'GitHub' },
  { icon: FaInstagram, href: 'https://www.instagram.com/mstudio_png', label: 'Instagram' },
];

export default function ContactNew() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Scroll reveal animations
  useEffect(() => {
    if (!contentRef.current) return;

    const elements = contentRef.current.children;
    
    const ctx = gsap.context(() => {
      gsap.fromTo(
        elements,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className={styles.contact}>
      {/* Background Effects */}
      <div className={styles.bgGradient} />
      <div className={styles.bgGrid} />

      <div className="container-wide">
        <div ref={contentRef} className={styles.content}>
          {/* Availability Badge */}
          <div className={styles.availability}>
            <span className={styles.pulseDot} />
            <span>Available for freelance</span>
          </div>

          {/* Profile Avatar */}
          <div className={styles.avatar}>
            <div className={styles.avatarFrame}>
              <Image
                src="/images/profile/avatar.jpg"
                alt="Nur Al Mahdi"
                fill
                className={styles.avatarImage}
                sizes="120px"
              />
            </div>
            <div className={styles.avatarGlow} />
          </div>

          {/* Headline */}
          <h2 className={styles.headline}>
            HAVE A PROJECT
            <br />
            <span className={styles.headlineAccent}>IN MIND?</span>
          </h2>

          {/* Subtext */}
          <p className={styles.subtext}>
            Let&apos;s collaborate and create something extraordinary together.
            <br />
            I&apos;m always excited to work on new challenges.
          </p>

          {/* CTA Button */}
          <a href="mailto:nuralmahdi2@gmail.com" className={styles.cta}>
            <FaEnvelope />
            <span>Let&apos;s Talk</span>
            <FaArrowRight />
          </a>

          {/* Social Links */}
          <div className={styles.socials}>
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
        </div>
      </div>

      {/* Large Background Text */}
      <div className={styles.bgText}>LET&apos;S TALK</div>
    </section>
  );
}
