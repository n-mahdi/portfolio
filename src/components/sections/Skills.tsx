'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { LuBriefcase as FaBriefcase, LuCode as FaCode, LuLanguages as FaLanguage, LuAtom as FaAtom, LuCpu as FaMicrochip, LuSparkles as SiClaude, LuBrain as GiArtificialIntelligence } from 'react-icons/lu';
import styles from './SkillsTerminal.module.css';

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

const levelOf = (l: string) =>
  ({ Native: 5, Fluent: 5, Expert: 5, Advanced: 4, Intermediate: 3, Conversational: 3, Practitioner: 3, Studying: 3, Student: 3, Enthusiast: 3, Learning: 2, Basic: 1 } as Record<string, number>)[l] ?? 3;

type Line = { kind: 'head' | 'row' | 'text' | 'gap' | 'radar'; text?: string; level?: string; lv?: number; group?: string };

const PROMPT = 'nur@portfolio:~$';

const rowsFor = (id: string): Line[] => [{ kind: 'radar', group: id }];

// one radar per group: each skill is a spoke, the shape shows how far out the level reaches
const CX = 270, CY = 232, R = 150;
const wrap = (t: string) => {
  const out: string[] = [];
  t.split(' ').forEach((w) => { const last = out[out.length - 1]; if (last && (last + ' ' + w).length <= 13) out[out.length - 1] = last + ' ' + w; else out.push(w); });
  return out;
};
function Radar({ id }: { id: string }) {
  const items = skillsData[id];
  const n = items.length;
  const pt = (i: number, f: number) => {
    const a = (-90 + (i * 360) / n) * (Math.PI / 180);
    return [CX + Math.cos(a) * R * f, CY + Math.sin(a) * R * f] as const;
  };
  const poly = (f: (i: number) => number) => items.map((_, i) => pt(i, f(i)).join(',')).join(' ');
  return (
    <svg className={styles.radar} viewBox="0 0 540 470" role="img" aria-label={items.map((k) => `${k.name}: ${k.level}`).join(', ')}>
      {[0.2, 0.4, 0.6, 0.8, 1].map((f) => <polygon key={f} points={poly(() => f)} className={styles.ring} />)}
      {items.map((_, i) => <line key={i} x1={CX} y1={CY} x2={pt(i, 1)[0]} y2={pt(i, 1)[1]} className={styles.spoke} />)}
      <g className={styles.shape} style={{ transformOrigin: `${CX}px ${CY}px` }}>
        <polygon points={poly((i) => levelOf(items[i].level) / 5)} className={styles.area} />
        {items.map((sk, i) => { const [x, y] = pt(i, levelOf(sk.level) / 5); return <circle key={i} cx={x} cy={y} r="4.5" className={styles.node} />; })}
      </g>
      {items.map((sk, i) => {
        const [x, y] = pt(i, 1.0);
        const a = (-90 + (i * 360) / n) * (Math.PI / 180);
        const cx = Math.cos(a), cy = Math.sin(a);
        const lx = x + cx * 16, ly = y + cy * 16;
        const anchor = cx > 0.3 ? 'start' : cx < -0.3 ? 'end' : 'middle';
        const lines = wrap(sk.name);
        const top = ly - (lines.length * 14 + 12) / 2 + 11 + (cy < -0.5 ? -6 : cy > 0.5 ? 6 : 0);
        return (
          <text key={i} x={lx} y={top} textAnchor={anchor} className={styles.lab}>
            {lines.map((t, k) => <tspan key={k} x={lx} dy={k ? 14 : 0} className={styles.labName}>{t}</tspan>)}
            <tspan x={lx} dy="13" className={styles.labLevel}>{sk.level.toLowerCase()}</tspan>
          </text>
        );
      })}
    </svg>
  );
}

const helpLines: Line[] = [
  { kind: 'text', text: 'commands' },
  { kind: 'text', text: '  skills --group <name>   professional, technical, embedded, languages, interests' },
  { kind: 'text', text: '  skills --all            everything, grouped' },
  { kind: 'text', text: '  clear                   wipe the screen' },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const paused = useRef(false);
  const touched = useRef(false); // once you pick something, it stops cycling for good
  const visible = useRef(false);
  const token = useRef(0);
  const nextGroup = useRef(0);
  const [cmd, setCmd] = useState('');
  const [lines, setLines] = useState<Line[]>([]);
  const [typing, setTyping] = useState(true);
  const [group, setGroup] = useState<string | null>(null);
  const [value, setValue] = useState('');
  const [note, setNote] = useState('');

  const run = useCallback(async (command: string, out: Line[], groupId: string | null) => {
    const my = ++token.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    setGroup(groupId);
    setLines([]);
    setTyping(true);
    if (reduced) { setCmd(command); setLines(out); setTyping(false); return; }
    for (let k = 1; k <= command.length; k++) {
      if (token.current !== my) return;
      setCmd(command.slice(0, k));
      await wait(24);
    }
    await wait(180);
    setTyping(false);
    for (let k = 1; k <= out.length; k++) {
      if (token.current !== my) return;
      setLines(out.slice(0, k));
      bodyRef.current?.scrollTo({ top: 99999 });
      await wait(out.length > 14 ? 40 : 85);
    }
  }, []);

  const showGroup = useCallback((idx: number) => {
    const c = categories[idx];
    run(`skills --group ${c.id}`, rowsFor(c.id), c.id);
  }, [run]);

  const showAll = useCallback(() => {
    const out: Line[] = [];
    categories.forEach((c) => out.push({ kind: 'radar', group: c.id, text: c.label.toLowerCase() }));
    run('skills --all', out, 'all');
  }, [run]);

  // first screen, then it walks through the groups by itself while on screen and untouched
  useEffect(() => {
    showGroup(0);
    nextGroup.current = 1;
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(el);
    const t = setInterval(() => {
      if (visible.current && !paused.current && !touched.current) {
        showGroup(nextGroup.current % categories.length);
        nextGroup.current += 1;
      }
    }, 6500);
    return () => { io.disconnect(); clearInterval(t); token.current += 1; };
  }, [showGroup]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = value.trim().toLowerCase();
    touched.current = true;
    setValue('');
    setNote('');
    if (!raw) return;
    if (raw === 'clear') { token.current += 1; setCmd(''); setLines([]); setGroup(null); setTyping(false); return; }
    if (raw === 'help' || raw === '?') { run('help', helpLines, null); return; }
    const all = /^(skills\s+)?(--all|all)$/.test(raw);
    if (all) { showAll(); return; }
    const word = raw.replace(/^skills\s+(--group\s+)?/, '').replace(/^--group\s+/, '');
    const idx = categories.findIndex((c) => c.id.startsWith(word) && word.length > 0);
    if (idx >= 0) { showGroup(idx); return; }
    run(raw, [{ kind: 'text', text: `command not found: ${raw}. Type help.` }], null);
  };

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

        <div className={styles.term} onClick={() => inputRef.current?.focus()}>
          <div className={styles.bar}>
            <span className={styles.barTitle}>nur@portfolio — skills</span>
            <div className={styles.tabs} role="tablist" aria-label="Skill groups">
              {categories.map((c, i) => (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={group === c.id}
                  className={`${styles.tab} ${group === c.id ? styles.tabOn : ''}`}
                  onClick={(e) => { e.stopPropagation(); touched.current = true; showGroup(i); }}
                >
                  {c.label.toLowerCase()}
                </button>
              ))}
              <button
                role="tab"
                aria-selected={group === 'all'}
                className={`${styles.tab} ${group === 'all' ? styles.tabOn : ''}`}
                onClick={(e) => { e.stopPropagation(); touched.current = true; showAll(); }}
              >
                all
              </button>
            </div>
          </div>

          <div className={`${styles.body} ${group === 'all' ? styles.bodyAll : ''}`} ref={bodyRef} aria-live="polite">
            {(cmd || typing) && (
              <p className={styles.cmdLine}>
                <span className={styles.prompt}>{PROMPT}</span> {cmd}
                {typing && <span className={styles.caret} />}
              </p>
            )}
            {lines.map((ln, k) => {
              if (ln.kind === 'gap') return <div key={k} className={styles.gap} />;
              if (ln.kind === 'head') return <p key={k} className={styles.head}># {ln.text}</p>;
              if (ln.kind === 'text') return <p key={k} className={styles.text}>{ln.text}</p>;
              if (ln.kind === 'radar') return <div key={k} className={styles.radarWrap}>{ln.text && <p className={styles.head}># {ln.text}</p>}<Radar id={ln.group as string} /></div>;
              return null;
            })}
          </div>

          <form className={styles.inputLine} onSubmit={submit}>
            <label htmlFor="skills-input" className={styles.prompt}>{PROMPT}</label>
            <input
              id="skills-input"
              ref={inputRef}
              className={styles.input}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="try: skills --group embedded, or help"
              autoComplete="off"
              spellCheck={false}
              aria-label="Type a command"
              onFocus={() => { touched.current = true; }}
            />
          </form>
        </div>
        {note && <p className={styles.note}>{note}</p>}
      </div>
    </section>
  );
}
