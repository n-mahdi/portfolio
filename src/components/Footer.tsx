'use client';

import { LuLinkedin as FaLinkedin, LuGithub as FaGithub, LuInstagram as FaInstagram, LuMail as FaEnvelope } from 'react-icons/lu';
import { site, activeSocials } from '@/data/site';
import styles from './Footer.module.css';

const icons = { linkedin: FaLinkedin, github: FaGithub, instagram: FaInstagram } as const;
const socialLinks = [
  ...activeSocials().map((s) => ({ icon: icons[s.key], href: s.href, label: s.label })),
  { icon: FaEnvelope, href: `mailto:${site.email}`, label: 'Email' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.glowLine} />
      
      <div className="container-wide">
        {/* Main Footer Content */}
        <div className={styles.mainContent}>
          {/* Brand */}
          <div className={styles.brand}>
            <span className={styles.logo}>
              <span className={styles.logoLetter}>N</span>
              <span className={styles.logoLetter}>A</span>
              <span className={styles.logoLetter}>M</span>
              <span className={styles.logoDot} />
            </span>
            <p className={styles.tagline}>Computer Engineer • Product • Athlete</p>
          </div>

          {/* Social Links */}
          <div className={styles.socials}>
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

        {/* Divider */}
        <div className={styles.divider} />

        {/* Bottom Section */}
        <div className={styles.bottomSection}>
          <p className={styles.copyright}>
            © {currentYear} Nur Al Mahdi. All rights reserved.
          </p>
          <p className={styles.madeWith}>
            Made with passion in Kuala Lumpur
          </p>
        </div>
      </div>
    </footer>
  );
}
