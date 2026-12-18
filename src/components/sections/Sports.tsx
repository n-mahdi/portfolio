'use client';

import { useState } from 'react';
import { LuVolleyball as FaFutbol, LuVolleyball as FaTableTennis, LuVolleyball as FaVolleyballBall, LuVolleyball as FaRunning, LuMedal as FaMedal, LuVolleyball as FaGolfBall, LuVolleyball as FaBowlingBall, LuVolleyball as FaBasketballBall, LuTrophy as FaTrophy, LuVolleyball as GiCricketBat, LuVolleyball as GiTennisBall } from 'react-icons/lu';
import ScrollReveal from '@/components/ScrollReveal';
import styles from './Sports.module.css';

const otherSports = [
  { id: 'golf', name: 'Golf', icon: FaGolfBall },
  { id: 'bowling', name: 'Bowling', icon: FaBowlingBall },
  { id: 'tabletennis', name: 'Table Tennis', icon: FaTableTennis },
  { id: 'basketball', name: 'Basketball', icon: FaBasketballBall },
  { id: 'cricket', name: 'Cricket', icon: GiCricketBat },
  { id: 'pickleball', name: 'Pickleball', icon: GiTennisBall },
  { id: 'badminton', name: 'Badminton', icon: FaTableTennis },
  { id: 'football', name: 'Football', icon: FaFutbol },
  { id: 'athletics', name: 'Athletics', icon: FaRunning },
  { id: 'crosscountry', name: 'Cross Country', icon: FaRunning },
];

const dodgeball = {
  name: 'Dodgeball',
  icon: FaVolleyballBall,
  years: '2023 - Present',
  role: 'Center Cannon',
  club: 'Wyvern Dodgeball Club',
  description:
    'Center Cannon for Wyvern Dodgeball Club, representing Perak state and competing in national tournaments and university championships.',
  bgImage: '/images/sports/match-crouch.jpg',
  honours: [
    {
      heading: 'UTP Super Sport',
      highlight: true,
      items: [
        { year: '2026', result: '1st Runner-up' },
        { year: '2025', result: 'Champions', gold: true },
        { year: '2024', result: 'Champions', gold: true },
        { year: '2023', result: '2nd Runner-up' },
      ],
    },
    {
      heading: 'National Dodgeball Championship (NDC)',
      items: [
        { year: '2026', result: '2nd Runner-up' },
        { year: '2025', result: '4th Place' },
        { year: '2024', result: '1st Runner-up' },
        { year: '2023', result: '2nd Runner-up (Perak State Team)' },
      ],
    },
    {
      heading: 'Open Tournaments',
      items: [
        { year: '2025', result: "Taylor's Open - 1st Runner-up" },
        { year: '2025', result: 'Sunway Open - 2nd Runner-up' },
        { year: '2025', result: 'Nottingham Open - 1st Runner-up' },
        { year: '2024', result: 'Sunway Open - 4th Place' },
        { year: '2024', result: 'Kedah Open - 1st Runner-up' },
      ],
    },
    {
      heading: 'Youth Karnival Perak',
      items: [{ year: '2026', result: '2nd Runner-up' }],
    },
  ],
};

const allResults = dodgeball.honours.flatMap((g) => g.items.map((i) => i.result));
const tally = (label: string) => allResults.filter((r) => r.includes(label)).length;
const stats = {
  since: '2023',
  Champions: tally('Champions'),
  '1st Runner-up': tally('1st Runner-up'),
  '2nd Runner-up': tally('2nd Runner-up'),
};

// One line per result for the scrolling strip, built from the honours above so the two never disagree
const ticker = dodgeball.honours.flatMap((g) =>
  g.items.map((i) => {
    const gold = (i as { gold?: boolean }).gold === true;
    const [where, what] = i.result.includes(' - ') ? i.result.split(' - ') : [g.heading.replace(/ \(.*\)$/, ''), i.result];
    return { text: `${where} ${i.year}`, result: what, gold };
  })
);

export default function Sports() {
  const current = dodgeball;
  const [allHonours, setAllHonours] = useState(false);

  return (
    <section id="sports" className={styles.sports}>
      {/* Background effects */}
      <div className={styles.bgGlow} />
      <div className={styles.bgLines} />

      <div className="container-wide">
        <ScrollReveal>
          <div className={styles.header}>
            <span className="section-label">Athlete</span>
            <h2 className={styles.title}>Dodgeball Career</h2>
            <p className={styles.subtitle}>{current.club} &middot; {current.role}</p>
          </div>
        </ScrollReveal>

        <div className={styles.ticker} aria-label="Dodgeball results">
          <div className={styles.tickerTrack}>
            {[0, 1].map((copy) =>
              ticker.map((t, i) => (
                <span key={`${copy}-${i}`} className={styles.tickerItem} aria-hidden={copy === 1}>
                  <span className={styles.tickerPlace}>{t.text}</span>
                  <span className={t.gold ? styles.tickerGold : styles.tickerResult}>{t.result}</span>
                </span>
              ))
            )}
          </div>
        </div>

        <div className={styles.content}>
          <div className={styles.display}>
            <div
              className={`${styles.card} ${styles.animateIn}`}
            >
              {/* Match photo as a banner, shown whole instead of dimmed behind the text */}
              <div
                className={styles.banner}
                role="img"
                aria-label="Me crouching on the court with a dodgeball during a match"
                style={{ backgroundImage: `url(${current.bgImage})` }}
              />
              {/* Card header */}
              <div className={styles.cardHeader}>
                <div className={styles.cardIcon}>
                  <current.icon />
                </div>
                <div className={styles.cardTitle}>
                  <h3>{current.name}</h3>
                  <span>{current.role} &middot; {current.years}</span>
                </div>
              </div>

              <p className={styles.description}>{current.description}</p>

              {/* Stats */}
              <div className={styles.stats}>
                {Object.entries(stats).map(([key, value]) => (
                  <div key={key} className={styles.stat}>
                    <span className={styles.statValue}>{value}</span>
                    <span className={styles.statLabel}>{key}</span>
                  </div>
                ))}
              </div>

              {/* Honours, grouped by tournament */}
              <div className={styles.achievements}>
                <h4>
                  <FaMedal /> Honours
                </h4>
                <div className={styles.honoursGrid}>
                  {current.honours.filter((g, i) => allHonours || i === 0).map((group) => (
                    <div
                      key={group.heading}
                      className={`${styles.honourGroup} ${group.highlight ? styles.honourFeatured : ''} ${group.heading === 'Open Tournaments' ? styles.honourTall : ''}`}
                    >
                      <h5>
                        {group.highlight && <FaTrophy />} {group.heading}
                      </h5>
                      <ul>
                        {group.items.map((item) => (
                          <li key={item.year + item.result} className={'gold' in item && item.gold ? styles.honourGold : ''}>
                            <span className={styles.honourYear}>{item.year}</span>
                            <span className={styles.honourResult}>{item.result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <button type="button" className={styles.honoursToggle} onClick={() => setAllHonours((v) => !v)}>
                  {allHonours ? 'Show fewer results' : 'See every result'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Other Sports */}
        <ScrollReveal delay={200}>
          <div className={styles.otherSportsSection}>
            <h3 className={styles.otherSportsTitle}>Also Play</h3>
            <div className={styles.otherSportsGrid}>
              {otherSports.map((sport) => (
                <div key={sport.id} className={styles.otherSportItem}>
                  <span className={styles.otherSportIcon}>
                    <sport.icon />
                  </span>
                  <span className={styles.otherSportName}>{sport.name}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
