'use client';

import { useEffect, useRef, useState } from 'react';
import { LuBriefcase as FaBriefcase, LuCode as FaCode, LuLanguages as FaLanguage, LuAtom as FaAtom, LuCpu as FaMicrochip, LuSparkles as SiClaude, LuBrain as GiArtificialIntelligence } from 'react-icons/lu';
import styles from './SkillsBoard.module.css';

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

const levelOf = (l: string) =>
  ({ Native: 5, Fluent: 5, Expert: 5, Advanced: 4, Intermediate: 3, Conversational: 3, Practitioner: 3, Studying: 3, Student: 3, Enthusiast: 3, Learning: 2, Basic: 1 } as Record<string, number>)[l] ?? 3;

export default function Skills() {
  const [open, setOpen] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLUListElement>(null);
  const paused = useRef(false);
  const visible = useRef(false);
  const loop = [...softSkills, ...softSkills];
  const cat = categories[open];
  const items = skillsData[cat.id];

  // it cycles by itself while on screen, and stops the moment you touch it
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(el);
    const t = setInterval(() => {
      if (visible.current && !paused.current) setOpen((o) => (o + 1) % categories.length);
    }, 4200);
    return () => { io.disconnect(); clearInterval(t); };
  }, []);

  // fisheye: chips grow as the cursor gets close
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !window.matchMedia('(pointer: fine)').matches) return;
    let raf = 0;
    let mx = -9999, my = -9999;
    const apply = () => {
      raf = 0;
      stage.querySelectorAll<HTMLElement>('li').forEach((li) => {
        const r = li.getBoundingClientRect();
        const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
        li.style.setProperty('--s', String(1 + 0.28 * Math.max(0, 1 - d / 170)));
      });
    };
    const move = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(apply); };
    const leave = () => { mx = my = -9999; if (!raf) raf = requestAnimationFrame(apply); };
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerleave', leave);
    return () => { stage.removeEventListener('pointermove', move); stage.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={styles.skills}
      onPointerEnter={() => { paused.current = true; }}
      onPointerLeave={() => { paused.current = false; }}
    >
      <div className={styles.wrap}>
        <h2 className={styles.title}>Skills & Expertise</h2>

        <div className={styles.board}>
          <ul className={styles.cats} role="tablist" aria-label="Skill groups">
            {categories.map((c, i) => (
              <li key={c.id}>
                <button
                  role="tab"
                  aria-selected={i === open}
                  className={`${styles.cat} ${i === open ? styles.catOn : ''}`}
                  onMouseEnter={() => setOpen(i)}
                  onFocus={() => setOpen(i)}
                  onClick={() => setOpen(i)}
                >
                  <span>{c.label}</span>
                  <em>{skillsData[c.id].length}</em>
                </button>
              </li>
            ))}
          </ul>

          <ul className={styles.stage} ref={stageRef} key={cat.id}>
            {items.map((sk, i) => {
              const lv = levelOf(sk.level);
              return (
                <li
                  key={sk.name}
                  className={styles.chip}
                  style={{ animationDelay: `${i * 55}ms`, ['--lv' as string]: lv }}
                >
                  <span className={styles.chipName} style={{ fontSize: `${0.95 + lv * 0.11}rem` }}>{sk.name}</span>
                  <span className={styles.chipLevel}>
                    <span className={styles.dots} aria-hidden="true">
                      {[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= lv ? styles.on : ''} />)}
                    </span>
                    {sk.level}
                  </span>
                </li>
              );
            })}
          </ul>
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
