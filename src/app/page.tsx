'use client';

import { useState } from 'react';
import Preloader from '@/components/Preloader';
import VisualEffects from '@/components/VisualEffects';
import Navbar from '@/components/Navbar';
import HeroFusion from '@/components/sections/HeroFusion';
import About from '@/components/sections/About';
import Experience from '@/components/sections/Experience';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Sports from '@/components/sections/Sports';
import Quotes from '@/components/sections/Quotes';
import Photography from '@/components/sections/Photography';
import Blog from '@/components/sections/Blog';
import Contact from '@/components/sections/Contact';
import PhotoBreak from '@/components/PhotoBreak';
import Footer from '@/components/Footer';
import MotionEffects from '@/components/MotionEffects';
import styles from './page.module.css';

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
      {/* Preloader Animation - PRESERVED EXACTLY AS IS */}
      <Preloader onLoadComplete={() => setIsLoaded(true)} />
      
      {/* Visual Effects (Grain overlay only) - PRESERVED */}
      <VisualEffects />
      <MotionEffects ready={isLoaded} />
      
      {/* Main Content with fade-in */}
      <main className={`${styles.mainContent} ${isLoaded ? styles.loaded : ''}`}>
        <Navbar />
        <HeroFusion ready={isLoaded} />
        <About />
        <Experience />
        <Projects />
        <PhotoBreak
          image="/images/signal-tower.jpg"
          alt="A radio tower under a night sky full of stars"
          kicker="Why communications"
          quote="I picked my degree because of quantum computing, and I'm still curious about it."
          focus="50% 60%"
        />
        <Skills />
        <PhotoBreak
          image="/images/dodgeball.JPEG"
          alt="A friend holding a ball in each hand at NDC 2023, photo taken by me"
          kicker="On the court"
          quote="You will get hit. Forget it fast, learn from it, and play the next point."
          side="left"
          focus="8% 30%"
        />
        <Sports />
        <Photography />
        <Blog />
        <Quotes />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
