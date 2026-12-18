'use client';

import { useState, useEffect, useCallback } from 'react';
import { LuArrowRight as FaArrowRight, LuClock as FaClock, LuTag as FaTag, LuCode as FaCode, LuRadioTower as FaBroadcastTower, LuAtom as GiAtom, LuVolleyball as MdSports, LuLightbulb as BsLightbulb } from 'react-icons/lu';
import ScrollReveal from '@/components/ScrollReveal';
import styles from './Blog.module.css';

const categories = [
  { id: 'all', label: 'All', icon: BsLightbulb },
  { id: 'quantum', label: 'Quantum', icon: GiAtom },
  { id: 'comms', label: 'Comms', icon: FaBroadcastTower },
  { id: 'tech', label: 'Tech', icon: FaCode },
  { id: 'product', label: 'Product', icon: BsLightbulb },
  { id: 'sports', label: 'Sports', icon: MdSports },
];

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

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [showAll, setShowAll] = useState(false);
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
              Quantum computing, communications, building with AI, and what dodgeball keeps teaching me.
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
            Quantum computing, communications, building with AI, and what dodgeball keeps teaching me.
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
                    <div className={styles.featuredPhoto} style={{ backgroundImage: 'url(/images/signal-tower.jpg)' }} role="img" aria-label="A radio tower under a night sky full of stars" />
                  </div>
                </article>
              )}

              {/* Blog Grid */}
              {regularPosts.length > 0 ? (
                <div className={styles.blogGrid}>
                  {(showAll ? regularPosts : regularPosts.slice(0, 3)).map((post) => (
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
              {regularPosts.length > 3 && (
                <button className={styles.moreBtn} onClick={() => setShowAll((v) => !v)}>
                  {showAll ? 'Show fewer' : `Show all ${regularPosts.length + 1} posts`}
                </button>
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
