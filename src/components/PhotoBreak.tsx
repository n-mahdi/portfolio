import styles from './PhotoBreak.module.css';

interface PhotoBreakProps {
  image: string;
  alt: string;
  quote: string;
  kicker: string;
  /** Which side the photo sits on at desktop width */
  side?: 'left' | 'right';
  /** CSS object-position for the photo, to keep the subject in frame */
  focus?: string;
}

/**
 * A full-height photo with one line of my own words next to it. It breaks up the run of
 * dark sections and gives the page something to look at besides cards.
 */
export default function PhotoBreak({ image, alt, quote, kicker, side = 'right', focus = '50% 50%' }: PhotoBreakProps) {
  return (
    <section className={`${styles.break} ${side === 'left' ? styles.photoLeft : ''}`} aria-label={kicker}>
      <div className={styles.text}>
        <span className={styles.kicker}>{kicker}</span>
        <blockquote className={styles.quote}>{quote}</blockquote>
      </div>
      <div className={styles.frame}>
        <div
          className={styles.photo}
          data-parallax
          role="img"
          aria-label={alt}
          style={{ backgroundImage: `url(${image})`, backgroundPosition: focus }}
        />
      </div>
    </section>
  );
}
