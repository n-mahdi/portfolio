'use client';

import { useState } from 'react';
import { FaFutbol, FaTableTennis, FaVolleyballBall, FaRunning, FaMedal, FaGolfBall, FaBowlingBall, FaBasketballBall } from 'react-icons/fa';
import { GiCricketBat, GiTennisBall } from 'react-icons/gi';
import ScrollReveal from '@/components/ScrollReveal';
import styles from './Sports.module.css';

const otherSports = [
  { id: 'golf', name: 'Golf', icon: FaGolfBall },
  { id: 'bowling', name: 'Bowling', icon: FaBowlingBall },
  { id: 'tabletennis', name: 'Table Tennis', icon: FaTableTennis },
  { id: 'basketball', name: 'Basketball', icon: FaBasketballBall },
  { id: 'cricket', name: 'Cricket', icon: GiCricketBat },
  { id: 'pickleball', name: 'Pickleball', icon: GiTennisBall },
];

const sports = [
  {
    id: 'football',
    name: 'Football',
    icon: FaFutbol,
    years: '2013 - 2017',
    role: 'Attacking Midfielder',
    description: 'Represented Selangor State as an attacking midfielder, competing at state and national level tournaments.',
    achievements: [
      'Selangor State Team Member',
      'Best Player Award - 2 Seasons',
      'Player of the Year 2016',
    ],
    stats: { years: '4', state: 'Selangor' },
    bgImage: '/images/football.jpg',
  },
  {
    id: 'badminton',
    name: 'Badminton',
    icon: FaTableTennis,
    years: '2015 - 2017',
    role: 'Singles (U18)',
    description: 'Competed internationally in the Male Singles Under 18 category, representing Malaysia in multiple championships.',
    achievements: [
      'Penang Open Champion',
      'Canadian U18 Championship - 2nd Place',
      'AirAsia Open Championship - 4th Place',
      'Hong Kong U18 Championship - 5th Place',
    ],
    stats: { years: '2', category: 'U18' },
    bgImage: '/images/badminton.jpg',
  },
  {
    id: 'athletics',
    name: 'Athletics',
    icon: FaRunning,
    years: '2013 - 2017',
    role: 'Middle Distance',
    description: 'Specialized in middle-distance running events, winning multiple gold medals at school and state championships.',
    achievements: [
      '800m - 3 Gold Medals',
      '1.5km - 2 Gold Medals',
      '4x400m Relay - 1 Gold Medal',
    ],
    stats: { years: '4', medals: '6 Gold' },
    bgImage: '/images/atheletics.jpg',
  },
  {
    id: 'crosscountry',
    name: 'Cross Country',
    icon: FaRunning,
    years: '2022',
    role: 'Ultra Distance',
    description: 'Completed an extreme endurance trail run through Penang\'s challenging forest terrain.',
    achievements: [
      'Ultimate Trails of Penang - Finisher',
      '45km Forest Trail Run',
    ],
    stats: { year: '2022', distance: '45km' },
    bgImage: '/images/crosscountry.jpg',
  },
  {
    id: 'dodgeball',
    name: 'Dodgeball',
    icon: FaVolleyballBall,
    years: '2023 - Present',
    role: 'Center Cannon',
    description: 'Currently playing as Center Cannon for Wyvern Dodgeball Club at the national level, representing Perak state and competing in major tournaments.',
    achievements: [
      '2023 NDC - 3rd Place (Perak State Team)',
      '2024 NDC - 2nd Place',
      '2024 Kedah Open - 2nd Place',
      '2024 Sunway Open - 4th Place',
      '2025 NDC - 4th Place',
      '2025 Nottingham Open - 2nd Place',
      '2025 Sunway Open - 3rd Place',
      "2025 Taylor's Open - 2nd Place",
    ],
    stats: { years: '2+', position: 'Center' },
    bgImage: '/images/dodgeball.JPEG',
  },
];

export default function Sports() {
  const [activeSport, setActiveSport] = useState(0);
  const current = sports[activeSport];

  return (
    <section id="sports" className={styles.sports}>
      {/* Background effects */}
      <div className={styles.bgGlow} />
      <div className={styles.bgLines} />
      
      <div className="container-wide">
        <ScrollReveal>
          <div className={styles.header}>
            <span className="section-label">Athletics</span>
            <h2 className={styles.title}>Sports Journey</h2>
            <p className={styles.subtitle}>A decade of competitive excellence</p>
          </div>
        </ScrollReveal>

        <div className={styles.content}>
          {/* Sport selector */}
          <ScrollReveal delay={100}>
            <div className={styles.selector}>
              {sports.map((sport, index) => (
                <button
                  key={sport.id}
                  className={`${styles.sportBtn} ${activeSport === index ? styles.active : ''}`}
                  onClick={() => setActiveSport(index)}
                >
                  <span className={styles.sportIcon}>
                    <sport.icon />
                  </span>
                  <div className={styles.sportInfo}>
                    <span className={styles.sportName}>{sport.name}</span>
                    <span className={styles.sportYears}>{sport.years}</span>
                  </div>
                  {activeSport === index && (
                    <div className={styles.sportIndicator} />
                  )}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Display area */}
          <div className={styles.display}>
            <div
                key={current.id}
                className={`${styles.card} ${styles.animateIn} ${current.bgImage ? styles.hasBgImage : ''}`}
                style={current.bgImage ? { backgroundImage: `url(${current.bgImage})` } : undefined}
              >
                {/* Card header */}
                <div className={styles.cardHeader}>
                  <div className={styles.cardIcon}>
                    <current.icon />
                  </div>
                  <div className={styles.cardTitle}>
                    <h3>{current.name}</h3>
                    <span>{current.role} · {current.years}</span>
                  </div>
                </div>

                {/* Description */}
                <p className={styles.description}>{current.description}</p>

                {/* Stats */}
                <div className={styles.stats}>
                  {Object.entries(current.stats).map(([key, value]) => (
                    <div key={key} className={styles.stat}>
                      <span className={styles.statValue}>{value}</span>
                      <span className={styles.statLabel}>{key}</span>
                    </div>
                  ))}
                </div>

                {/* Achievements */}
                <div className={styles.achievements}>
                  <h4>
                    <FaMedal /> Achievements
                  </h4>
                  <ul>
                    {current.achievements.map((achievement, i) => (
                      <li
                        key={achievement}
                        style={{ animationDelay: `${i * 0.05}s` }}
                        className={styles.animateItem}
                      >
                        <span className={styles.achievementDot} />
                        {achievement}
                      </li>
                    ))}
                  </ul>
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
