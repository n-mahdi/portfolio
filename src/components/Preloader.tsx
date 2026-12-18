'use client';

import { useState, useEffect } from 'react';
import styles from './Preloader.module.css';

// Scramble text hook
function useScrambleText(finalText: string, duration: number = 1500, delay: number = 500) {
  const [displayText, setDisplayText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const chars = '!<>-_\\/[]{}—=+*^?#________';

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      let iteration = 0;
      const totalIterations = finalText.length * 5;
      const intervalTime = duration / totalIterations;

      const interval = setInterval(() => {
        setDisplayText(
          finalText
            .split('')
            .map((char, index) => {
              if (char === ' ') return ' ';
              if (index < iteration / 5) {
                return finalText[index];
              }
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('')
        );

        iteration += 1;

        if (iteration >= totalIterations) {
          clearInterval(interval);
          setDisplayText(finalText);
          setIsComplete(true);
        }
      }, intervalTime);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(startTimeout);
  }, [finalText, duration, delay]);

  return { displayText, isComplete };
}

interface PreloaderProps {
  onLoadComplete?: () => void;
}

export default function Preloader({ onLoadComplete }: PreloaderProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isButtonVisible, setIsButtonVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const { displayText: nameText, isComplete: nameComplete } = useScrambleText('NUR AL MAHDI', 1200, 300);

  // Show button after text animation completes
  useEffect(() => {
    if (nameComplete) {
      const timer = setTimeout(() => {
        setIsButtonVisible(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [nameComplete]);

  // Returning visitors (same session) or reduced-motion users skip the intro entirely
  useEffect(() => {
    const seen = sessionStorage.getItem('nam-intro-seen') === '1';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduce) {
      setIsLoading(false);
      onLoadComplete?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-enter shortly after the name finishes scrambling so nobody is stuck on a gate
  useEffect(() => {
    if (!isButtonVisible || isAnimating) return;
    const timer = setTimeout(() => handleEnter(), 900);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isButtonVisible, isAnimating]);

  // Disable/enable scrolling based on loading state
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.height = '100%';
    } else {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.height = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.height = '';
    };
  }, [isLoading]);

  // Handle enter button click
  const handleEnter = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    sessionStorage.setItem('nam-intro-seen', '1');
    // Reveal the page while the intro is still fading out
    setTimeout(() => onLoadComplete?.(), 1000);
    setTimeout(() => setIsLoading(false), 2200);
  };

  if (!isLoading) return null;

  return (
    <div className={`${styles.preloader} ${isAnimating ? styles.exit : ''}`}>
      {/* Video Background */}
      <video
        className={styles.videoBackground}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      >
        <source src="/videos/hero-loop.webm" type="video/webm" />
        <source src="/videos/hero-loop.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay for text readability */}
      <div className={styles.videoOverlay} />

      {/* Animated Background Layers */}
      <div className={styles.background}>
        <div className={styles.orbitalRing1} />
        <div className={styles.orbitalRing2} />
        <div className={styles.orbitalRing3} />
        <div className={styles.gridOverlay} />
        <div className={styles.noiseOverlay} />
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        {/* Logo Container */}
        <div className={styles.logoWrapper}>
          <div className={styles.logoContainer}>
            <span className={styles.logoInitials}>N</span>
            <span className={styles.logoInitials}>A</span>
            <span className={styles.logoInitials}>M</span>
            <span className={styles.logoDot} />
          </div>
        </div>

        {/* Scramble Text Display */}
        <div className={styles.textContainer}>
          <h1 className={styles.nameText}>{nameText}</h1>
        </div>

        {/* Enter Button */}
        <div className={`${styles.enterButtonWrapper} ${isButtonVisible ? styles.visible : ''}`}>
          <button 
            className={`${styles.enterButton} ${isHovering ? styles.hovering : ''}`}
            onClick={handleEnter}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <span className={styles.enterButtonText}>ENTER MY WORLD</span>
            <span className={styles.enterButtonLine} />
            <div className={styles.enterButtonGlow} />
          </button>
          
          {/* Decorative lines around button */}
          <div className={styles.buttonDecoration}>
            <span className={styles.decoLine1} />
            <span className={styles.decoLine2} />
            <span className={styles.decoLine3} />
            <span className={styles.decoLine4} />
          </div>
        </div>

        {/* Hint Text */}
        <p className={`${styles.hintText} ${isButtonVisible ? styles.visible : ''}`}>
          Entering shortly &mdash; click to skip
        </p>
      </div>

      {/* Corner Decorations */}
      <div className={styles.corners}>
        <div className={`${styles.corner} ${styles.cornerTL}`} />
        <div className={`${styles.corner} ${styles.cornerTR}`} />
        <div className={`${styles.corner} ${styles.cornerBL}`} />
        <div className={`${styles.corner} ${styles.cornerBR}`} />
      </div>

      {/* Smooth Fade Exit Overlay */}
      <div className={styles.exitOverlay} />
    </div>
  );
}
