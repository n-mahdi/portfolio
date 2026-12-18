'use client';

import { useState } from 'react';
import { LuBriefcase as FaBriefcase, LuCode as FaCode, LuLanguages as FaLanguage, LuAtom as FaAtom, LuCpu as FaMicrochip, LuSparkles as SiClaude, LuBrain as GiArtificialIntelligence } from 'react-icons/lu';
import styles from './SkillsWall.module.css';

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
  const [open, setOpen] = useState('professional');
  const loop = [...softSkills, ...softSkills];

  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.wrap}>
        <h2 className={styles.title}>Skills & Expertise</h2>

        <div className={styles.rows}>
          {categories.map((cat) => {
            const isOpen = open === cat.id;
            const items = skillsData[cat.id];
            return (
              <div key={cat.id} className={`${styles.row} ${isOpen ? styles.open : ''}`}>
                <button
                  className={styles.rowHead}
                  onClick={() => setOpen(isOpen ? '' : cat.id)}
                  aria-expanded={isOpen}
                >
                  <span className={styles.rowName}>{cat.label}</span>
                  <span className={styles.rowCount}>{items.length}</span>
                </button>
                <div className={styles.panel}>
                  <ul className={styles.list}>
                    {items.map((skill) => (
                      <li key={skill.name} className={styles.item}>
                        <span className={styles.itemName}>{skill.name}</span>
                        <span className={styles.itemLevel}>{skill.level}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.marquee} aria-label={softSkills.join(', ')}>
        <div className={styles.marqueeTrack} aria-hidden="true">
          {loop.map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
