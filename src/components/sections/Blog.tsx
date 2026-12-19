'use client';

import { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { LuClock as FaClock, LuCode as FaCode, LuRadioTower as FaBroadcastTower, LuAtom as GiAtom, LuVolleyball as MdSports, LuLightbulb as BsLightbulb } from 'react-icons/lu';
import styles from './BlogBooks.module.css';

const blogPosts = [
  {
    id: 6,
    slug: 'why-i-picked-computer-engineering',
    title: 'I picked computer engineering because of quantum computing',
    excerpt: 'Most people choose a degree for the job at the end. I chose mine because I wanted to understand a computer that works completely differently from the one you\'re reading this on.',
    category: 'quantum',
    date: 'December 2026',
    readTime: '4 min read',
    featured: true,
    content: [
      {
        subtitle: 'Where it started',
        text: 'I read about quantum computing and couldn\'t let it go. A normal computer works with bits, which are either 0 or 1. A quantum computer works with qubits, which can sit in a mix of both until you measure them. That one idea means certain problems can be solved in a completely different way. I wanted to know how that works, so I signed up for computer engineering. Simple as that.',
      },
      {
        subtitle: 'What I try not to get wrong',
        text: 'There\'s a lot of hype, and I don\'t want to add to it. A quantum computer is not a faster laptop. It\'s only better at specific kinds of problems, and building one that doesn\'t fall apart from noise is really hard. I\'m a student, not a researcher, so I read a lot more than I claim to know. I\'d rather say that than pretend.',
      },
      {
        subtitle: 'Where it leads me now',
        text: 'The more I study communications, the more I see the two meeting. Quantum networks and secure communication are about sending information in a way that can\'t be quietly copied. That\'s what got me into my major, and it\'s why quantum is still the reason I\'m doing all of this.',
      },
    ],
  },
  {
    id: 7,
    slug: 'signals-and-systems',
    title: 'Signals and systems finally clicked, and now I see it everywhere',
    excerpt: 'I used to think communications was the boring part of my degree. Then I simulated a few things, watched the noise fight back, and I was hooked. It\'s why I\'m majoring in it.',
    category: 'comms',
    date: 'December 2026',
    readTime: '4 min read',
    featured: false,
    content: [
      {
        subtitle: 'Every call is a fight against noise',
        text: 'When you send a message, the signal gets weaker and picks up noise on the way. The receiver has to decide what bit was actually sent. Get it wrong and you have an error. The job of a communications engineer is making sure that doesn\'t happen too often, with the least power and bandwidth possible.',
      },
      {
        subtitle: 'The moment it clicked',
        text: 'I ran a simulation of bit error rate against Eb/No, which is how much energy you spend per bit compared to the noise. Put more energy in and the errors drop fast. I made one graph and suddenly detection, line codes like RZ and NRZ and error correcting codes all made sense as one story. Add some redundancy with a convolutional code and the receiver can fix its own mistakes. That felt like magic when I first saw it work.',
      },
      {
        subtitle: 'Why I\'m going deeper',
        text: 'For my final year I\'m majoring in Advanced Next Generation Communications. Everything we do now runs on this: 5G, Wi-Fi, satellites, the internet. I want to understand how it works under the hood, not just use it.',
      },
    ],
  },
  {
    id: 1,
    slug: 'how-i-actually-use-ai',
    title: 'I use AI for almost everything. Here\'s how I actually use it',
    excerpt: 'Studying, building, writing emails, translating videos. AI is open in a tab all day for me. Here\'s where it helps, where it doesn\'t, and the one rule I stick to.',
    category: 'tech',
    date: 'December 2026',
    readTime: '4 min read',
    featured: false,
    content: [
      {
        subtitle: 'Where it earns its place',
        text: 'Exam season is the best example. I get it to build formula sheets, work through past papers step by step and quiz me until I stop making the same mistake. It does the same for building things. I\'ve used it for a voice assistant, little automation tools and this portfolio. Then there\'s the boring stuff: rewriting emails so they sound professional, translating videos, cleaning up reports. That used to eat hours and now it takes minutes.',
      },
      {
        subtitle: 'Where it doesn\'t',
        text: 'It gets things wrong and sounds completely sure about it. Maths, circuit values, anything with a number in it. I\'ve caught wrong answers more than once because I did the working myself and it didn\'t match. If I only copied the answer, I would never have noticed.',
      },
      {
        subtitle: 'My one rule',
        text: 'If I can\'t explain it, I don\'t use it. Whether it\'s an answer, a bit of code or a paragraph in a report, I need to understand why it works before it goes anywhere. AI makes me faster. It doesn\'t get to make me lazy.',
      },
    ],
  },
  {
    id: 2,
    slug: 'taking-things-apart',
    title: 'I can\'t leave things alone until I know how they work',
    excerpt: 'Keyboard switches, my car, a racing wheel that wouldn\'t connect, a lock I built for a lab. Engineering started as me poking at stuff I probably shouldn\'t.',
    category: 'tech',
    date: 'December 2026',
    readTime: '3 min read',
    featured: false,
    content: [
      {
        subtitle: 'It usually starts with something annoying',
        text: 'A wheel that the PC won\'t detect. A keyboard that feels off. A car part I\'ve never heard of. I don\'t have the patience to just live with it, so I end up going down the rabbit hole. Forums, datasheets, teardown videos, whatever it takes.',
      },
      {
        subtitle: 'Debugging is the same everywhere',
        text: 'Whether it\'s a USB device, a car or a microprocessor lab, the method barely changes. Work out what you actually know, change one thing at a time, and write down what happened. Most of my bad debugging came from changing three things at once and then not knowing which one fixed it.',
      },
      {
        subtitle: 'Why it matters for work',
        text: 'Companies don\'t need someone who already knows everything. They need someone who gets stuck, doesn\'t panic and finds out. That\'s the habit I\'ve built, and it started with hobbies.',
      },
    ],
  },
  {
    id: 3,
    slug: 'why-i-watch-videos-about-trains',
    title: 'Why I keep watching videos about trains',
    excerpt: 'Malaysian rail tech, a monorail idea for Dhaka, and a project about traffic lights. It looks random, but it\'s all the same question: how do cities actually move?',
    category: 'tech',
    date: 'December 2026',
    readTime: '3 min read',
    featured: false,
    content: [
      {
        subtitle: 'Transport is a product',
        text: 'Every commuter is a user. A late train, a bad transfer or a confusing sign is a bug, and millions of people hit it every day. That is what pulled me in. It\'s a huge system where small design choices change how a whole city feels.',
      },
      {
        subtitle: 'Where this came from',
        text: 'My university project CommuteSmart was about traffic lights that give priority to emergency vehicles. After that I kept reading. I looked at how Malaysia\'s rail network works and even sketched out a monorail proposal for Dhaka, where my family is from. I\'m not a transport engineer, but I like understanding the problem properly.',
      },
      {
        subtitle: 'What I want to do with it',
        text: 'Build products where the technology disappears and the journey just gets easier. That\'s the kind of work I\'m looking for.',
      },
    ],
  },
  {
    id: 4,
    slug: 'fnb-taught-me-product',
    title: 'F&B taught me product. I just didn\'t call it that',
    excerpt: 'Before tech I ran shops and managed floors. Looking back, a lot of it was product work. I was just doing it in an apron.',
    category: 'product',
    date: 'December 2026',
    readTime: '3 min read',
    featured: false,
    content: [
      {
        subtitle: 'Watch what people do, not what they say',
        text: 'Customers say they want one thing and order another. After a while you stop asking and start watching. Which queue is long, what sells out, where people hesitate. That\'s user research, and nobody called it that.',
      },
      {
        subtitle: 'Peak hour is an incident',
        text: 'When the store is full and something breaks, you don\'t get time to think it through. You triage, you split the team, you fix the worst thing first and you sort out the rest after. I do the same now when something goes wrong at work.',
      },
      {
        subtitle: 'The process everyone works around',
        text: 'Every shop has one step that is slow or annoying, and the team has quietly invented a workaround. Good product people go looking for those. I\'ve got used to spotting them, because I was the one working around them.',
      },
    ],
  },
  {
    id: 5,
    slug: 'center-cannon',
    title: 'What playing center cannon taught me',
    excerpt: 'I\'m in the middle of the court and the team looks to me for the big throws. Two UTP Super Sport titles, and two years we came up short. The second part taught me more.',
    category: 'sports',
    date: 'December 2026',
    readTime: '3 min read',
    featured: false,
    content: [
      {
        subtitle: 'Talk early, talk loud',
        text: 'In dodgeball it all happens in about two seconds. If your team isn\'t talking, you\'re already late. I learned to call what I\'m doing before I do it. Work is the same. Say what you\'re picking up before someone else does it twice.',
      },
      {
        subtitle: 'Next point',
        text: 'You will get hit. You will miss a throw you should have made. If you\'re still thinking about it two points later, you\'ll lose that one too. The skill is forgetting fast, but learning from it first.',
      },
      {
        subtitle: 'Losing teaches more than winning',
        text: 'We won UTP Super Sport in 2024 and 2025. In 2023 and 2026 we finished as runners-up. Those two losses are where we found out what we were missing, like who panics and where the gaps are. Nobody argues over a trophy. They do argue after a loss, and that\'s when a team gets better.',
      },
    ],
  },
];

const cover: Record<string, { bg: string; icon: React.ComponentType; label: string }> = {
  quantum: { bg: '#1c3a78', icon: GiAtom, label: 'Quantum' },
  comms: { bg: '#0f5a55', icon: FaBroadcastTower, label: 'Comms' },
  tech: { bg: '#2a3140', icon: FaCode, label: 'Tech' },
  product: { bg: '#7a4a12', icon: BsLightbulb, label: 'Product' },
  sports: { bg: '#6e2323', icon: MdSports, label: 'Sports' },
};

type Post = typeof blogPosts[0];

// posts in the same category get a different shade so the row doesn't look repeated
const techShades = ['#2a3140', '#304a5c', '#3d3b2a'];
const coverBg = (post: Post, i: number) => {
  if (post.category !== 'tech') return (cover[post.category] || cover.tech).bg;
  const k = blogPosts.slice(0, i).filter((p) => p.category === 'tech').length;
  return techShades[k % techShades.length];
};

export default function Blog() {
  const [index, setIndex] = useState(0);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const sectionEl = useRef<HTMLElement>(null);
  const closingRef = useRef<HTMLParagraphElement>(null);
  const heightBefore = useRef(0); // section height just before the article closes by scrolling past it
  const bookRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const st = useRef({ pos: 0, target: 0, dragging: false, startX: 0, startPos: 0, moved: 0, raf: 0 });
  const n = blogPosts.length;

  useEffect(() => { setIsMounted(true); }, []);

  const goTo = useCallback((i: number) => {
    const t = Math.max(0, Math.min(n - 1, i));
    st.current.target = t;
    setIndex(t);
    kick();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  // places every cover on the arc from the (smoothed) position
  const layout = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const w = stage.clientWidth;
    const gap = Math.max(112, Math.min(230, w * 0.17));
    const { pos } = st.current;
    bookRefs.current.forEach((el, i) => {
      if (!el) return;
      const d = i - pos;
      const a = Math.abs(d);
      const rot = Math.max(-58, Math.min(58, -d * 36));
      const x = d * gap + Math.sign(d) * Math.min(a, 1) * gap * 0.32;
      const z = -Math.min(a, 3) * 110;
      const sc = 1 + Math.max(0, 1 - a) * 0.16;
      el.style.transform = `translate3d(${x}px, 0, ${z}px) rotateY(${rot}deg) scale(${sc})`;
      el.style.zIndex = String(100 - Math.round(a * 10));
      el.style.opacity = String(Math.max(0.15, 1 - a * 0.26));
      el.style.filter = a < 0.5 ? 'none' : `brightness(${Math.max(0.45, 1 - a * 0.2)})`;
    });
  }, []);

  const kick = useCallback(() => {
    const s = st.current;
    if (s.raf) return;
    const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tick = () => {
      s.raf = 0;
      s.pos += (s.target - s.pos) * (reduced ? 1 : 0.13);
      if (Math.abs(s.target - s.pos) < 0.001) s.pos = s.target;
      layout();
      if (s.pos !== s.target || s.dragging) s.raf = requestAnimationFrame(tick);
    };
    s.raf = requestAnimationFrame(tick);
  }, [layout]);

  useEffect(() => {
    if (!isMounted || selectedPost) return;
    layout();
    const onResize = () => layout();
    window.addEventListener('resize', onResize);
    return () => { window.removeEventListener('resize', onResize); cancelAnimationFrame(st.current.raf); st.current.raf = 0; };
  }, [isMounted, selectedPost, layout]);

  // wheel cycles the covers first; once you're at either end the page scrolls on as normal
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || selectedPost) return;
    let idle = 0;
    const wheel = (e: WheelEvent) => {
      const s = st.current;
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (!d) return;
      const atEnd = (d > 0 && s.target >= n - 1) || (d < 0 && s.target <= 0);
      if (atEnd) return;
      e.preventDefault();
      e.stopPropagation();
      s.target = Math.max(0, Math.min(n - 1, s.target + d / 280));
      kick();
      window.clearTimeout(idle);
      idle = window.setTimeout(() => goTo(Math.round(st.current.target)), 140);
    };
    stage.addEventListener('wheel', wheel, { passive: false });
    return () => { stage.removeEventListener('wheel', wheel); window.clearTimeout(idle); };
  }, [isMounted, selectedPost, n, kick, goTo]);

  // once the reader has scrolled past the end of the article, it closes and the covers come back
  useEffect(() => {
    if (!selectedPost) return;
    let armed = false;
    const arm = window.setTimeout(() => { armed = true; }, 900); // ignore the smooth scroll that opens it
    const onScroll = () => {
      const end = closingRef.current;
      const sec = sectionEl.current;
      if (!armed || !end || !sec) return;
      if (end.getBoundingClientRect().bottom < -40) {
        heightBefore.current = sec.offsetHeight;
        setSelectedPost(null);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.clearTimeout(arm); window.removeEventListener('scroll', onScroll); };
  }, [selectedPost]);

  // closing shortens the section, so pull the scroll position up by the same amount: the page below doesn't jump
  useLayoutEffect(() => {
    if (selectedPost || !heightBefore.current) return;
    const sec = sectionEl.current;
    if (sec) {
      const d = heightBefore.current - sec.offsetHeight;
      const lenis = (window as unknown as { __lenis?: { animatedScroll: number; targetScroll: number; scrollTo: (y: number, o: object) => void; isScrolling: boolean | string } }).__lenis;
      const target = lenis ? lenis.targetScroll - d : 0;
      const moving = !!lenis && !!lenis.isScrolling;
      // shift the smooth scroller's current position, then aim it at the shifted target, so its momentum carries on from where it was
      if (lenis) lenis.animatedScroll -= d;
      window.scrollTo(0, window.scrollY - d);
      if (lenis && moving) lenis.scrollTo(target, { lerp: 0.09, force: true });
    }
    heightBefore.current = 0;
  }, [selectedPost]);

  const onDown = (e: React.PointerEvent) => {
    const s = st.current;
    s.dragging = true; s.startX = e.clientX; s.startPos = s.target; s.moved = 0;
  };
  const onMove = (e: React.PointerEvent) => {
    const s = st.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.startX;
    s.moved = Math.max(s.moved, Math.abs(dx));
    // only grab the pointer once it is really a drag, otherwise a plain click never reaches the book
    if (s.moved > 6 && !(e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    s.target = Math.max(0, Math.min(n - 1, s.startPos - dx / 210));
    kick();
  };
  const onUp = () => {
    const s = st.current;
    if (!s.dragging) return;
    s.dragging = false;
    goTo(Math.round(s.target));
  };

  const open = useCallback((post: Post) => {
    setSelectedPost(post);
    document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const onBookClick = (i: number) => {
    if (st.current.moved > 6) return; // that was a drag
    if (i === index) open(blogPosts[i]);
    else goTo(i);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(index - 1); }
    if (e.key === 'Enter' && e.target === e.currentTarget) open(blogPosts[index]);
  };

  const header = (
    <div className={styles.header}>
      <h2 className={styles.title}>From the <span className={styles.gold}>journey</span></h2>
      <p className={styles.subtitle}>Quantum computing, communications, building with AI, and what dodgeball keeps teaching me.</p>
    </div>
  );

  if (!isMounted) {
    return (
      <section id="blog" className={styles.blog}>
        <div className={styles.wrap}>{header}</div>
      </section>
    );
  }

  return (
    <section id="blog" ref={sectionEl} className={styles.blog}>
      <div className={styles.wrap}>
        {!selectedPost ? (
          <>
            {header}
            <div
              ref={stageRef}
              className={styles.stage}
              tabIndex={0}
              role="listbox"
              aria-label="Posts. Use the left and right arrow keys."
              onKeyDown={onKey}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
            >
              {blogPosts.map((post, i) => {
                const c = cover[post.category] || cover.tech;
                const Icon = c.icon;
                return (
                  <button
                    key={post.id}
                    ref={(el) => { bookRefs.current[i] = el; }}
                    className={`${styles.book} ${i === index ? styles.bookOn : ''}`}
                    style={{ background: coverBg(post, i) }}
                    onClick={() => onBookClick(i)}
                    role="option"
                    aria-selected={i === index}
                    tabIndex={-1}
                    aria-label={post.title}
                  >
                    <span className={styles.spine} />
                    <span className={styles.tag}>{c.label}</span>
                    <span className={styles.bookTitle}>{post.title}</span>
                    <span className={styles.art}><Icon /></span>
                    <span className={styles.bookFoot}><FaClock /> {post.readTime}</span>
                  </button>
                );
              })}
            </div>

          </>
        ) : (
          <article className={styles.article}>
            <button className={styles.back} onClick={() => setSelectedPost(null)}>← Back to posts</button>
            <header>
              <p className={styles.articleMeta}>{(cover[selectedPost.category] || cover.tech).label} · {selectedPost.readTime}</p>
              <h2 className={styles.articleTitle}>{selectedPost.title}</h2>
              <p className={styles.articleExcerpt}>{selectedPost.excerpt}</p>
            </header>
            <div>
              {selectedPost.content.map((section, k) => (
                <div key={k} className={styles.section}>
                  <h3>{section.subtitle}</h3>
                  <p>{section.text}</p>
                </div>
              ))}
            </div>
            <p className={styles.closing} ref={closingRef}>
              Thanks for reading. Want to talk about this? <a href="#contact">Let&apos;s connect.</a>
            </p>
          </article>
        )}
      </div>
    </section>
  );
}
