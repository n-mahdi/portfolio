'use client';

import { useState, useEffect } from 'react';
import ReelIntro from './ReelIntro';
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
  onEnter?: () => void;
}

export default function Preloader({ onLoadComplete, onEnter }: PreloaderProps) {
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

  // Visitors who ask the OS for reduced motion skip the intro (accessibility)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsLoading(false);
      onLoadComplete?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
    onEnter?.();
    // The intro fades to the page's own background colour (2s), so the hand-off is
    // invisible: remove the intro, then let the hero play its entrance on a clean slate.
    setTimeout(() => setIsLoading(false), 2050);
    setTimeout(() => onLoadComplete?.(), 2100);
  };

  if (!isLoading) return null;

  return (
    <div className={`${styles.preloader} ${isAnimating ? styles.exit : ''}`}>
      <ReelIntro buttonVisible={isButtonVisible} exiting={isAnimating} onEnter={handleEnter} />

      {/* Smooth Fade Exit Overlay */}
      <div className={styles.exitOverlay} />
    </div>
  );
}
