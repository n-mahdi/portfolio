'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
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

const ParticleStage = dynamic(() => import('@/components/ParticleStage'), { ssr: false });

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [entered, setEntered] = useState(false);

  return (
    <>
      {/* Preloader Animation - PRESERVED EXACTLY AS IS */}
      <Preloader onLoadComplete={() => setIsLoaded(true)} onEnter={() => setEntered(true)} />
      <ParticleStage entered={entered || isLoaded} settled={isLoaded} />
      
      {/* Visual Effects (Grain overlay only) - PRESERVED */}
      <VisualEffects />
      <MotionEffects ready={isLoaded} />
      
      {/* Main Content with fade-in */}
      <main className={`${styles.mainContent} ${isLoaded ? styles.loaded : ''}`}>
        <Navbar />
        <HeroFusion ready={isLoaded} />
        <About />
        <Experience />
        <Skills />
        <PhotoBreak
          image="/images/signal-tower-dusk.jpg"
          alt="A communications tower silhouetted against a teal and orange sunset sky"
          kicker="Why communications"
          quote="I picked my degree because of quantum computing, and I'm still curious about it."
          focus="50% 75%"
        />
        <Projects />
        <PhotoBreak
          image="/images/sports/match-stance.jpg"
          alt="Me in a ready stance during a match"
          kicker="On the court"
          quote="You will get hit. Forget it fast, learn from it, and play the next point."
          side="left"
          focus="36% 40%"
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
