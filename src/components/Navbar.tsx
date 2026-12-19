'use client';

import { useState, useEffect } from 'react';
import { LuMenu as FaBars, LuDownload as FaDownload } from 'react-icons/lu';
import { site, activeSocials } from '@/data/site';
import styles from './Navbar.module.css';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#sports', label: 'Sports' },
  { href: '#blog', label: 'Blog' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show/hide based on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      
      setScrolled(currentScrollY > 50);
      setLastScrollY(currentScrollY);

      // Update active link
      const sections = navLinks.map(link => link.href.slice(1));
      let current = 'home';

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const sectionTop = element.offsetTop;
          if (currentScrollY >= sectionTop - 200) {
            current = section;
          }
        }
      });

      setActiveLink(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // while the full-screen menu is open, hide the particle portrait behind it so the links stay readable
  useEffect(() => {
    document.documentElement.toggleAttribute('data-menu-open', isOpen);
    return () => document.documentElement.removeAttribute('data-menu-open');
  }, [isOpen]);

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''} ${hidden ? styles.hidden : ''}`}>
        <div className={styles.container}>
          {/* Logo */}
          <a href="#home" className={styles.logo} onClick={() => handleLinkClick('#home')}>
            <span className={styles.logoText}>N</span>
            <span className={styles.logoText}>A</span>
            <span className={styles.logoText}>M</span>
            <span className={styles.logoDot} />
          </a>

          {/* Desktop Navigation */}
          <ul className={styles.navMenu}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`${styles.navLink} ${activeLink === link.href.slice(1) ? styles.active : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                >
                  {link.label}
                  <span className={styles.underline} />
                </a>
              </li>
            ))}
          </ul>

          {/* Resume Download Button */}
          <a 
            href={site.resume} 
            className={styles.resumeBtn}
            download={site.resumeDownloadName}
            aria-label="Download Resume"
          >
            <FaDownload />
            <span>Resume</span>
          </a>

          {/* CTA Button */}
          <a 
            href="#contact" 
            className={styles.cta}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#contact');
            }}
          >
            Let&apos;s Talk
          </a>

          {/* Mobile Menu Button */}
          <button 
            className={`${styles.menuButton} ${isOpen ? styles.open : ''}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <div className={styles.hamburger}>
              <span />
              <span />
              <span />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`${styles.mobileMenu} ${isOpen ? styles.open : ''}`}>
        <div className={styles.mobileMenuContent}>
          <ul className={styles.mobileNavList}>
            {navLinks.map((link, index) => (
              <li key={link.href} style={{ transitionDelay: `${index * 50}ms` }}>
                <a
                  href={link.href}
                  className={`${styles.mobileNavLink} ${activeLink === link.href.slice(1) ? styles.active : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.mobileFooter}>
            <a 
              href={site.resume} 
              className={styles.mobileResume}
              download={site.resumeDownloadName}
            >
              <FaDownload /> Download Resume
            </a>
            <a href={`mailto:${site.email}`} className={styles.mobileEmail}>
              {site.email}
            </a>
            <div className={styles.mobileSocials}>
              {activeSocials().map((s, i) => (
                <span key={s.key}>
                  {i > 0 && <span>/</span>}
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                    {s.key === 'instagram' ? 'IG' : s.label}
                  </a>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
