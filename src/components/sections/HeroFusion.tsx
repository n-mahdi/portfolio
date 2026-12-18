'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { LuArrowDown as FaArrowDown, LuLinkedin as FaLinkedin, LuGithub as FaGithub, LuInstagram as FaInstagram, LuDownload as FaDownload, LuSend as FaPaperPlane } from 'react-icons/lu';
import { site, proof, activeSocials } from '@/data/site';
import styles from './HeroStage.module.css';

const socialIcons = { linkedin: FaLinkedin, github: FaGithub, instagram: FaInstagram } as const;
const socialLinks = activeSocials().map((s) => ({ ...s, icon: socialIcons[s.key] }));

/**
 * The portrait itself is drawn by ParticleStage (one fixed canvas shared with the intro).
 * This section holds the name behind it, the line about me, and the way to reach me.
 */
export default function HeroFusion({ ready = true }: { ready?: boolean }) {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ready || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(`.${styles.rise}`, { yPercent: 108 }, { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: 0.14, delay: 0.15 });
      gsap.fromTo(`.${styles.fade}`, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 0.9 });
    }, heroRef);
    return () => ctx.revert();
  }, [ready]);

  const goAbout = () => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <section id="home" ref={heroRef} className={styles.hero}>
      <div className={styles.glow} aria-hidden="true" />

      <h1 className={styles.name} aria-label="Nur Al Mahdi">
        <span className={styles.mask}><span className={`${styles.word} ${styles.rise}`}>NUR AL</span></span>
        <span className={styles.gap} aria-hidden="true" />
        <span className={styles.mask}><span className={`${styles.word} ${styles.rise}`}>MAHDI</span></span>
      </h1>

      <div className={styles.foot}>
        <p className={`${styles.about} ${styles.fade}`}>
          {site.tagline} Former Product Management intern at <strong>YTL Communications</strong>.
        </p>
        <div className={`${styles.ctas} ${styles.fade}`}>
          <a href={site.resume} download={site.resumeDownloadName} className={styles.primary}>
            <FaDownload /> Download Resume
          </a>
          <a href={`mailto:${site.email}`} className={styles.secondary}>
            <FaPaperPlane /> Get in touch
          </a>
          <div className={styles.socials}>
            {socialLinks.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer">
                <s.icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      <ul className={`${styles.proof} ${styles.fade}`} aria-label="Highlights">
        {proof.map((p) => (
          <li key={p.label}>
            <strong>{p.value}</strong>
            <span>{p.label}</span>
          </li>
        ))}
      </ul>

      <span className={`${styles.hint} ${styles.fade}`} aria-hidden="true">Drag to turn</span>
      <button onClick={goAbout} aria-label="Scroll to About" className={`${styles.scroll} ${styles.fade}`}>
        <span>Scroll</span> <FaArrowDown />
      </button>
    </section>
  );
}
