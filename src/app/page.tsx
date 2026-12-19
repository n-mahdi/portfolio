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
        <Projects />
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
