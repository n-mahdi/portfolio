'use client';

import { useEffect, useState } from 'react';
import { FaArrowDown } from 'react-icons/fa';
import styles from './Hero.module.css';

const roles = [
  'Business Analyst', 
  'Product Engineer',
  'Athlete'
];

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
        // Add variable typing speed for realism
        const speed = typingSpeed + (Math.random() * 50 - 25);
        timeout = setTimeout(() => {
          setCurrentText(currentWord.slice(0, currentText.length + 1));
        }, speed);
      }
    }

    return () => clearTimeout(timeout);
  }, [currentText, currentIndex, isTyping, isDeleting, isPaused, words, typingSpeed, deletingSpeed, pauseDuration]);

  return { currentText, isTyping, isDeleting, isPaused, currentIndex };
}

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);

  const { currentText, isTyping, isDeleting, isPaused } = useTypewriter(
    roles,
    80,    // typing speed (ms)
    40,    // deleting speed (ms)
    2500   // pause duration (ms)
  );

  // Cursor blink effect - pause when typing/deleting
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

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleScroll = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className={styles.hero}>
      {/* Video Background */}
      <div className={styles.videoBackground}>
        <video
          autoPlay
          loop
          muted
          playsInline
          className={styles.backgroundVideo}
          poster="/images/profile/avatar.jpg"
        >
          <source src="/photography/IMG_5155_cinematic.MOV" type="video/quicktime" />
          <source src="/photography/IMG_5155.MOV" type="video/quicktime" />
        </video>
        {/* Dark overlay for text readability */}
        <div className={styles.videoOverlay} />
        {/* Gradient overlays for depth */}
        <div className={styles.gradientOverlayLeft} />
        <div className={styles.gradientOverlayBottom} />
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        {/* Centered Text Content */}
        <div className={styles.textSection}>
          <div className={`${styles.greeting} ${isLoaded ? styles.visible : ''}`}>
            <span className={styles.greetingLine} />
            <span>Hello, I&apos;m</span>
            <span className={styles.greetingLine} />
          </div>
          
          <h1 className={`${styles.name} ${isLoaded ? styles.visible : ''}`}>
            <span className={styles.nameLine}>NUR AL</span>
            <span className={styles.nameLine}>
              MAHDI
              <span className={styles.accentDot}>.</span>
            </span>
          </h1>

          {/* Typewriter Roles */}
          <div className={`${styles.roles} ${isLoaded ? styles.visible : ''}`}>
            <span className={styles.roleLabel}>I&apos;m a</span>
            <div className={styles.roleWrapper}>
              <span className={styles.roleText}>
                {currentText}
              </span>
              <span 
                className={`${styles.cursor} ${cursorVisible ? styles.cursorVisible : ''} ${isDeleting ? styles.cursorDeleting : ''}`}
              >
                |
              </span>
            </div>
          </div>

          <p className={`${styles.description} ${isLoaded ? styles.visible : ''}`}>
            Final year Computer Engineering student passionate about quantum computing. 
            Currently interning at YTL Communications Digital Product Team. 
            State-level dodgeball athlete and ex-national badminton player.
          </p>


        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={`${styles.scrollIndicator} ${isLoaded ? styles.visible : ''}`}>
        <button onClick={() => handleScroll('#about')} className={styles.scrollButton}>
          <span>Scroll</span>
          <FaArrowDown className={styles.scrollArrow} />
        </button>
      </div>

      {/* Background Text */}
      <div className={styles.bgText}>
        <span>MAHDI</span>
      </div>
    </section>
  );
}
