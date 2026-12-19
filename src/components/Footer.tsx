'use client';

import NightCity from '@/components/NightCity';
import { site, activeSocials } from '@/data/site';
import styles from './Footer.module.css';

const pages = [
  { label: 'Home', href: '#home' }, { label: 'About', href: '#about' }, { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' }, { label: 'Projects', href: '#projects' }, { label: 'Sports', href: '#sports' },
  { label: 'Blog', href: '#blog' }, { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const elsewhere = [
    ...activeSocials().map((s) => ({ label: s.label, href: s.href, ext: true })),
    { label: 'Email', href: `mailto:${site.email}`, ext: false },
    { label: 'Resume', href: site.resume, ext: false },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.scene}>
        <NightCity className={styles.canvas} />
        <div className={styles.sceneText}>
          <p className={styles.thanks}>Thanks for stopping by</p>
          <p className={styles.coords}>3.14° N · 101.69° E · Kuala Lumpur</p>
        </div>
      </div>

      <div className={styles.cols}>
        <div className={styles.brand}>
          <span className={styles.logo}>
            <span className={styles.logoLetter}>N</span><span className={styles.logoLetter}>A</span><span className={styles.logoLetter}>M</span>
            <span className={styles.logoDot} />
          </span>
          <p className={styles.about}>Computer engineering, product and dodgeball, from Kuala Lumpur.</p>
        </div>
        <nav aria-label="Pages" className={styles.col}>
          <h3 className={styles.colTitle}>Pages</h3>
          {pages.map((p) => <a key={p.href} href={p.href} className={styles.link}>{p.label}</a>)}
        </nav>
        <nav aria-label="Elsewhere" className={styles.col}>
          <h3 className={styles.colTitle}>Elsewhere</h3>
          {elsewhere.map((l) => (
            <a key={l.label} href={l.href} className={styles.link} {...(l.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{l.label}</a>
          ))}
        </nav>
      </div>

      <div className={styles.bottom}>
        <p>© {year} {site.name}</p>
        <a href="#home" className={styles.top}>Back to top ↑</a>
      </div>
    </footer>
  );
}
