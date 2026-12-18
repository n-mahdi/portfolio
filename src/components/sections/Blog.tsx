'use client';

import { useState, useEffect, useCallback } from 'react';
import { FaArrowRight, FaClock, FaTag } from 'react-icons/fa';
import { GiAtom } from 'react-icons/gi';
import { MdSports } from 'react-icons/md';
import { BsLightbulb } from 'react-icons/bs';
import ScrollReveal from '@/components/ScrollReveal';
import styles from './Blog.module.css';

const categories = [
  { id: 'all', label: 'All', icon: BsLightbulb },
  { id: 'quantum', label: 'Quantum', icon: GiAtom },
  { id: 'product', label: 'Product', icon: BsLightbulb },
  { id: 'sports', label: 'Sports', icon: MdSports },
];

const blogPosts = [
  {
    id: 1,
    slug: 'quantum-computing-next-revolution',
    title: 'Why Quantum Computing Isn\'t Just the Future—It\'s the Next Revolution',
    excerpt: 'I\'ve spent the last 8 months trying to wrap my head around quantum algorithms. Not just reading articles—actually implementing Qiskit code, debugging circuit errors, and failing repeatedly. Here\'s what I\'ve learned about why this matters.',
    category: 'quantum',
    date: 'March 2025',
    readTime: '7 min read',
    featured: true,
    content: [
      {
        subtitle: 'My First Quantum Program Crashed My Laptop',
        text: 'I thought I was being clever. I\'d just learned about quantum teleportation and wanted to simulate a 10-qubit system on my MacBook Air. Big mistake. The memory usage spiked, fans went into jet engine mode, and my browser tabs started dying one by one. That\'s when it hit me: quantum computing isn\'t just "classical computing but faster." It\'s fundamentally different. Classical computers store states. Quantum computers manipulate probability amplitudes across exponentially growing state spaces. A 10-qubit system doesn\'t just process 10 bits—it processes 2^10 = 1024 complex amplitudes simultaneously. Try storing that as a dense matrix, and yeah, your 8GB RAM will surrender.',
      },
      {
        subtitle: 'Why Telecom Actually Cares About This',
        text: 'At YTL Communications, I sat in on a network optimization meeting where engineers were debating the best routing algorithm for 5G traffic. They\'re using classical approximation algorithms—Dijkstra with heuristics, mostly—that take minutes to run on large networks. Here\'s the kicker: the network topology changes every few seconds. By the time the algorithm finishes, the solution is already outdated. Quantum annealing approaches (think D-Wave, not gate-based quantum computers) can tackle certain optimization problems in milliseconds. Not hypothetically—companies like Volkswagen are already using quantum optimizers for traffic flow in Lisbon. Telecom network routing is structurally similar. That\'s not science fiction; that\'s a 3-5 year roadmap.',
      },
      {
        subtitle: 'Shor\'s Algorithm Is Overrated; Grover\'s Is Underrated',
        text: 'Everyone talks about Shor\'s algorithm breaking RSA encryption. Cool story, but we\'re probably a decade away from quantum computers with enough error-corrected qubits to factor RSA-2048. What people sleep on is Grover\'s algorithm—quadratic speedup for unstructured search. Database queries, SAT solvers, optimization heuristics... the applications are immediate. I implemented a toy version last month searching through a "database" of 8 items. Classically: worst case 8 checks. With Grover\'s: about 2. Scale that up, and you\'re looking at searching a billion-item database in ~33,000 operations instead of a billion. The math is elegant: amplitude amplification through repeated application of the Grover diffusion operator. The implementation? Still fighting with Qiskit\'s transpiler half the time.',
      },
      {
        subtitle: 'The Real Challenge Isn\'t Hardware—It\'s Talent',
        text: 'IBM\'s quantum roadmap shows 1000+ qubit machines by 2025. Google\'s got error correction milestones on track. The hardware is coming. What\'s missing? People who understand both the physics and the software. I\'ve watched CS students bounce off quantum mechanics because "it\'s too physics-y," and physics students struggle with actual programming because they\'ve never shipped production code. The intersection is tiny. That\'s why I\'m betting on this space—not because I\'m brilliant, but because I\'m stubborn enough to learn both sides.',
      },
    ],
  },
  {
    id: 2,
    slug: 'from-fb-to-tech-product',
    title: 'From F&B to Tech: What Managing a Chatime Taught Me About Product Engineering',
    excerpt: 'I managed a Chatime outlet for 8 months before my YTL internship. The transition looked weird on paper, but I\'d argue those were my most valuable product management training hours. Here\'s the non-obvious stuff I learned.',
    category: 'product',
    date: 'February 2025',
    readTime: '8 min read',
    featured: false,
    content: [
      {
        subtitle: 'The POS System Was Broken and Nobody Cared',
        text: 'Our point-of-sale system had this bug where combo orders would occasionally charge customers twice. Staff workaround? "Just watch the receipt and refund if needed." This had been happening for 6 months. I watched a senior employee train a new hire on the workaround—not the fix, the workaround— and realized this is exactly what happens in enterprise software. Someone built a janky API integration five years ago. It fails intermittently. Instead of fixing root causes, teams build monitoring and manual remediation processes. At Chatime, I escalated to regional ops and got the POS patched in 2 weeks. At YTL, I\'m now the guy who asks uncomfortable questions about technical debt during sprint planning. Same skill.',
      },
      {
        subtitle: 'Peak Hour Incident Response = On-Call Engineering',
        text: 'Friday 8 PM. Queue out the door. The sealing machine breaks—the one that heat-seals every cup. We had 40 orders pending. Here\'s what actually happens: someone panics (always), someone suggests the wrong fix (tighten the heating element, which makes it worse), and the manager (me) has to make a call. I bypassed the sealer and switched to lid-only service for cold drinks, reducing our SKU capacity by 60% but keeping revenue flowing. This is literally incident management. Identify SEV level (how bad is it?), establish communication channels (tell the crew the new process), implement temporary mitigation (manual lids), and schedule the real fix (call the technician for Monday). I\'ve used this exact framework during API outages at YTL.',
      },
      {
        subtitle: 'Customer Requests Lie (And That\'s Okay)',
        text: 'We had this regular who always asked for "extra extra" pearls. One day we ran out. She was annoyed but ordered anyway. Then she came back the next day—asked for normal pearls, said the extra ones were "too filling." This happens in product research constantly. Users ask for features they think they want. Build exactly what they ask for, and they\'ll complain it\'s "too complicated." The skill is reading between the lines. "Extra pearls" wasn\'t about quantity; it was about perceived value for money. We started offering free upsizes on slow days instead. Sales went up 12%. At YTL, when users ask for "more dashboard filters," I don\'t just add filters—I dig into what decision they\'re actually trying to make. Usually there\'s a smarter way to surface that insight.',
      },
      {
        subtitle: 'Your "Non-Technical" Background Is a Feature',
        text: 'I spent months worrying that my F&B experience made me less credible as an engineer. Wrong. It made me more credible as a product person who can actually talk to business stakeholders. When the marketing team at YTL describes a campaign workflow, I don\'t need everything explained—I ran promotional campaigns at Chatime. When ops talks about resource allocation during peak load, I\'ve lived that. The technical skills are learnable; the operational context is earned. Don\'t hide your weird background. Weaponize it.',
      },
    ],
  },
  {
    id: 3,
    slug: 'dodgeball-to-productivity',
    title: 'What Being a Center Cannon Taught Me About Focus and Teamwork',
    excerpt: 'I\'ve played dodgeball at the state level for 3 years. Not the playground version—regulated foam dodgeball with referees, substitution strategies, and 6-person team formations. Here\'s how that weird hobby makes me better at building software.',
    category: 'sports',
    date: 'January 2025',
    readTime: '5 min read',
    featured: false,
    content: [
      {
        subtitle: 'The Court Is a Distributed System',
        text: 'Center Cannon means I\'m positioned middle-back, responsible for long-range elimination and court control. Here\'s the parallel to distributed systems: I have incomplete information (I can\'t see behind me), limited resources (6 balls max, and I\'m holding one), and time constraints (3 seconds max possession). My teammates are distributed nodes with their own local state. We coordinate through a shared protocol—hand signals and callouts—not shared memory. When my left flanker signals "ball coming," I don\'t verify; I trust and react. That\'s eventual consistency in human form. The system works because we\'ve built fault tolerance through redundancy (multiple coverage angles) and graceful degradation (if I\'m eliminated, formation shifts to 2-2-1).',
      },
      {
        subtitle: 'Choking Under Pressure Is a Skill Issue (Fixable)',
        text: '2023 National Dodgeball Championships. Semi-final, sudden death. I had a clear shot on their last player. I missed by a meter. The memory still haunts me. But here\'s what I learned: choking isn\'t mental weakness; it\'s inadequate training under pressure. I\'d practiced that throw a thousand times—in calm conditions. Never with my heart rate at 180 BPM and the game on the line. So I changed my training. Sprints immediately before throwing practice. Simulated sudden-death scenarios. Exposure therapy for high-pressure execution. Fast forward to 2024: same tournament scenario, and I hit the target. Debugging production at 2 AM hits different when you\'ve trained for it. I don\'t panic anymore; I have protocols.',
      },
      {
        subtitle: 'Trust Metrics Over Instinct (Eventually)',
        text: 'Early in my dodgeball career, I trusted my "gut" on positioning. I was wrong—a lot. So I started tracking data. Where do opponents throw from? What\'s their preferred target zone? Which angles produce the most eliminations? After 20 games, patterns emerged. Their Center Cannon favored cross-court throws 73% of the time. That\'s exploitable. I adjusted my positioning and my elimination rate against him tripled. This is A/B testing. Start with hypotheses ("I think he favors cross-court"), collect data (track throws), analyze (calculate percentages), and implement changes (adjust positioning). The difference between good and great— in sports and in product—is being willing to let data override your ego.',
      },
      {
        subtitle: 'Recovery Is Part of Performance',
        text: 'I used to think rest was for the weak. Then I tore my shoulder in 2023. Three months no throwing. When I came back, I was actually better—because I\'d spent that time studying game footage, understanding positioning theory, and building mental models I\'d never had bandwidth for when I was just grinding training. The parallel to engineering is obvious. Burnout doesn\'t produce better code. Strategic recovery—actual time off, not just "working from home"—is when integration happens. When your brain connects the dots. I now schedule recovery the way I schedule sprints: intentionally, non-negotiably.',
      },
    ],
  },
];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPost, setSelectedPost] = useState<typeof blogPosts[0] | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [viewTransitioning, setViewTransitioning] = useState(false);

  // Fix hydration issues
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Reset selected post when category changes
  const handleCategoryChange = useCallback((categoryId: string) => {
    if (selectedPost) {
      setViewTransitioning(true);
      setTimeout(() => {
        setSelectedPost(null);
        setActiveCategory(categoryId);
        setViewTransitioning(false);
      }, 200);
    } else {
      setActiveCategory(categoryId);
    }
  }, [selectedPost]);

  // Handle post selection with transition
  const handleSelectPost = useCallback((post: typeof blogPosts[0]) => {
    setViewTransitioning(true);
    setTimeout(() => {
      setSelectedPost(post);
      setViewTransitioning(false);
      // Smooth scroll to top of blog section
      const blogSection = document.getElementById('blog');
      if (blogSection) {
        blogSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 150);
  }, []);

  // Handle back button with transition
  const handleBack = useCallback(() => {
    setViewTransitioning(true);
    setTimeout(() => {
      setSelectedPost(null);
      setViewTransitioning(false);
    }, 150);
  }, []);

  // Filter posts based on category
  const filteredPosts = activeCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  const featuredPost = activeCategory === 'all' 
    ? blogPosts.find(post => post.featured) 
    : null;
  
  const regularPosts = featuredPost 
    ? filteredPosts.filter(post => post.id !== featuredPost.id)
    : filteredPosts;

  // Prevent hydration mismatch by not rendering until mounted
  if (!isMounted) {
    return (
      <section id="blog" className={styles.blog}>
        <div className="container-wide">
          <div className={styles.header}>
            <span className="section-label">Thoughts & Insights</span>
            <h2 className={styles.title}>
              FROM THE
              <span className="text-gradient"> JOURNEY</span>
            </h2>
            <p className={styles.subtitle}>
              Reflections on quantum computing, product engineering, and the discipline of sport.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="blog" className={styles.blog}>
      {/* Background */}
      <div className={styles.bgGradient} />
      <div className={styles.bgGrid} />

      <div className="container-wide">
        {/* Header */}
        <div className={styles.header}>
          <span className="section-label">Thoughts & Insights</span>
          <h2 className={styles.title}>
            FROM THE
            <span className="text-gradient"> JOURNEY</span>
          </h2>
          <p className={styles.subtitle}>
            Reflections on quantum computing, product engineering, and the discipline of sport.
          </p>
        </div>

        {/* Category Filter */}
        <div className={styles.filter}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`${styles.filterBtn} ${activeCategory === cat.id ? styles.active : ''}`}
              onClick={() => handleCategoryChange(cat.id)}
            >
              <cat.icon />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className={`${styles.contentArea} ${viewTransitioning ? styles.transitioning : ''}`}>
          {!selectedPost ? (
            <>
              {/* Featured Post */}
              {featuredPost && (
                <article 
                  className={styles.featuredPost}
                  onClick={() => handleSelectPost(featuredPost)}
                >
                  <div className={styles.featuredContent}>
                    <div className={styles.featuredMeta}>
                      <span className={styles.featuredTag}>Featured</span>
                      <span className={styles.categoryBadge}>{featuredPost.category}</span>
                      <span className={styles.readTime}><FaClock /> {featuredPost.readTime}</span>
                    </div>
                    <h3 className={styles.featuredTitle}>{featuredPost.title}</h3>
                    <p className={styles.featuredExcerpt}>{featuredPost.excerpt}</p>
                    <button className={styles.readMore}>
                      Read Article <FaArrowRight />
                    </button>
                  </div>
                  <div className={styles.featuredVisual}>
                    <div className={styles.quantumVisual}>
                      <GiAtom className={styles.atomIcon} />
                      <div className={styles.orbit} />
                      <div className={styles.orbit2} />
                    </div>
                  </div>
                </article>
              )}

              {/* Blog Grid */}
              {regularPosts.length > 0 ? (
                <div className={styles.blogGrid}>
                  {regularPosts.map((post) => (
                    <article 
                      key={post.id}
                      className={styles.blogCard}
                      onClick={() => handleSelectPost(post)}
                    >
                      <div className={styles.cardHeader}>
                        <span className={styles.cardCategory}>
                          <FaTag /> {post.category}
                        </span>
                        <span className={styles.cardDate}>{post.date}</span>
                      </div>
                      <h3 className={styles.cardTitle}>{post.title}</h3>
                      <p className={styles.cardExcerpt}>{post.excerpt}</p>
                      <div className={styles.cardFooter}>
                        <span className={styles.readTime}><FaClock /> {post.readTime}</span>
                        <span className={styles.readLink}>Read <FaArrowRight /></span>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className={styles.emptyState}>
                  <p>No articles found in this category.</p>
                </div>
              )}
            </>
          ) : (
            /* Full Article View */
            <article className={styles.fullArticle}>
              <button 
                className={styles.backButton}
                onClick={handleBack}
              >
                ← Back to Articles
              </button>
              
              <header className={styles.articleHeader}>
                <div className={styles.articleMeta}>
                  <span className={styles.categoryBadge}>{selectedPost.category}</span>
                  <span className={styles.articleDate}>{selectedPost.date}</span>
                  <span className={styles.readTime}><FaClock /> {selectedPost.readTime}</span>
                </div>
                <h2 className={styles.articleTitle}>{selectedPost.title}</h2>
                <p className={styles.articleExcerpt}>{selectedPost.excerpt}</p>
              </header>

              <div className={styles.articleContent}>
                {selectedPost.content.map((section, index) => (
                  <div key={index} className={styles.contentSection}>
                    <h3 className={styles.sectionSubtitle}>{section.subtitle}</h3>
                    <p className={styles.sectionText}>{section.text}</p>
                  </div>
                ))}
              </div>

              <div className={styles.articleFooter}>
                <p className={styles.closing}>
                  Thanks for reading. Want to discuss this topic further? 
                  <a href="#contact"> Let&apos;s connect.</a>
                </p>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
