'use client';

import { useState } from 'react';
import { LuBriefcase as FaBriefcase, LuCode as FaCode, LuLanguages as FaLanguage, LuAtom as FaAtom, LuCpu as FaMicrochip, LuSparkles as SiClaude, LuBrain as GiArtificialIntelligence } from 'react-icons/lu';
import ScrollReveal from '@/components/ScrollReveal';
import styles from './Skills.module.css';

const categories = [
  { id: 'professional', label: 'Professional', icon: FaBriefcase },
  { id: 'technical', label: 'Technical', icon: FaCode },
  { id: 'embedded', label: 'Embedded', icon: FaMicrochip },
  { id: 'languages', label: 'Languages', icon: FaLanguage },
  { id: 'interests', label: 'Interests', icon: FaAtom },
];

const skillsData: Record<string, { name: string; level: string; icon?: React.ReactNode }[]> = {
  professional: [
    { name: 'Event Management', level: 'Expert' },
    { name: 'Team Leadership', level: 'Expert' },
    { name: 'Floor Management', level: 'Advanced' },
    { name: 'Business Analysis', level: 'Learning' },
    { name: 'Product Engineering', level: 'Intermediate' },
    { name: 'Shop Operations', level: 'Advanced' },
  ],
  technical: [
    { name: 'Claude AI', level: 'Expert', icon: <SiClaude /> },
    { name: 'Kimi AI', level: 'Expert', icon: <GiArtificialIntelligence /> },
    { name: 'Figma', level: 'Advanced' },
    { name: 'AWS', level: 'Intermediate' },
    { name: 'Canva', level: 'Advanced' },
    { name: 'MATLAB', level: 'Intermediate' },
    { name: 'Microsoft Office', level: 'Expert' },
    { name: 'Google Workspace', level: 'Advanced' },
    { name: 'Android Studio', level: 'Practitioner' },
    { name: 'Google Analytics', level: 'Practitioner' },
  ],
  embedded: [
    { name: 'STM32 Nucleo', level: 'Learning' },
    { name: 'Arduino', level: 'Learning' },
    { name: 'Mbed', level: 'Learning' },
    { name: 'Keil', level: 'Learning' },
    { name: 'C Programming', level: 'Learning' },
    { name: 'ARM Assembly', level: 'Learning' },
  ],
  languages: [
    { name: 'English', level: 'Fluent' },
    { name: 'Malay', level: 'Fluent' },
    { name: 'Bangla', level: 'Native' },
    { name: 'Hindi', level: 'Conversational' },
    { name: 'French', level: 'Basic' },
  ],
  interests: [
    { name: 'Quantum Computing', level: 'Enthusiast' },
    { name: 'Communications & Signals', level: 'Studying' },
    { name: 'Digital Product Dev', level: 'Practitioner' },
    { name: 'Data Analysis', level: 'Intermediate' },
    { name: 'Computer Engineering', level: 'Student' },
  ],
};

const softSkills = [
  'Leadership', 'Problem Solving', 'Communication', 'Adaptability',
  'Quick Learner', 'Critical Thinking', 'Creative', 'Detail-Oriented'
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('professional');

  return (
    <section id="skills" className={styles.skills}>
      {/* Animated background */}
      <div className={styles.bgGradient} />
      <div className={styles.bgGrid} />
      <div className={styles.bgWaves} />
      
      <div className="container-wide">
        <ScrollReveal>
          <div className={styles.header}>
            <span className="section-label">What I Do</span>
            <h2 className={styles.title}>Skills & Expertise</h2>
            <p className={styles.subtitle}>Professional capabilities and technical proficiencies</p>
          </div>
        </ScrollReveal>

        <div className={styles.content}>
          {/* Sidebar */}
          <ScrollReveal delay={100}>
            <div className={styles.sidebar}>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`${styles.tab} ${activeCategory === cat.id ? styles.active : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <span className={styles.tabIcon}>
                    <cat.icon />
                  </span>
                  <span className={styles.tabLabel}>{cat.label}</span>
                  {activeCategory === cat.id && (
                    <div className={styles.tabIndicator} />
                  )}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Skills Display */}
          <div className={styles.display}>
            <div
                key={activeCategory}
                className={styles.skillsGrid}
              >
                {skillsData[activeCategory].map((skill, index) => (
                  <div
                    key={skill.name}
                    className={styles.skillCard}
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className={styles.skillGlow} />
                    <div className={styles.skillContent}>
                      {skill.icon && (
                        <span className={styles.skillIcon}>{skill.icon}</span>
                      )}
                      <h4 className={styles.skillName}>{skill.name}</h4>
                      <span className={`${styles.skillLevel} ${styles[skill.level.toLowerCase().replace(' ', '')]}`}>
                        {skill.level}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

            {/* Soft Skills */}
            <ScrollReveal delay={200}>
              <div className={styles.softSkills}>
                <h3 className={styles.softTitle}>Soft Skills</h3>
                <div className={styles.softTags}>
                  {softSkills.map((skill) => (
                    <span key={skill} className={styles.softTag}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
