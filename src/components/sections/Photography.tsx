'use client';

import { useEffect, useRef, useState } from 'react';
import ScrollReveal from '@/components/ScrollReveal';
import styles from './PhotoStrip.module.css';

const SHOTS = [
  { src: '/photography/urban.JPEG', title: 'Urban', tag: 'City' },
  { src: '/photography/automotive.JPEG', title: 'Automotive', tag: 'Cars' },
  { src: '/photography/nature.JPEG', title: 'Natural Beauty', tag: 'Nature' },
  { src: '/photography/potraitstudy.JPEG', title: 'Portrait Study', tag: 'People' },
  { src: '/photography/animals.JPEG', title: 'Wildlife Moment', tag: 'Animals' },
];

/** A strip you drag (mouse) or swipe (touch). Images drift inside their frames as they slide past. */
export default function Photography() {
  const viewRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [grabbing, setGrabbing] = useState(false);

  useEffect(() => {
    const view = viewRef.current, track = trackRef.current;
    if (!view || !track) return;
    if (window.matchMedia('(pointer: coarse)').matches) return; // touch uses native swipe scrolling

    let target = 0, cur = 0, vel = 0, last = 0, down = false, raf = 0, visible = false, nudged = false;
    const max = () => Math.min(0, -(track.scrollWidth - view.clientWidth));
    const clamp = (v: number) => Math.max(max(), Math.min(0, v));
    const imgs = Array.from(track.querySelectorAll<HTMLElement>('[data-img]'));

    const tick = () => {
      if (!visible) { raf = 0; return; }
      if (!down) { target = clamp(target + vel); vel *= 0.94; if (Math.abs(vel) < 0.1) vel = 0; }
      cur += (target - cur) * 0.14;
      track.style.transform = `translate3d(${cur}px,0,0)`;
      const vc = view.getBoundingClientRect();
      const mid = vc.left + vc.width / 2;
      imgs.forEach((im) => {
        const r = im.parentElement!.getBoundingClientRect();
        im.style.transform = `translate3d(${(r.left + r.width / 2 - mid) * -0.08}px,0,0) scale(1.18)`;
      });
      const m = max();
      setProgress(m === 0 ? 0 : cur / m);
      raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) {
        wake();
        if (!nudged) { nudged = true; target = -160; setTimeout(() => { if (!down) target = 0; }, 900); } // hint that it moves
      }
    }, { threshold: 0.3 });
    io.observe(view);

    const onDown = (e: PointerEvent) => { down = true; last = e.clientX; vel = 0; setGrabbing(true); view.setPointerCapture(e.pointerId); };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - last; last = e.clientX;
      target = clamp(target + dx); vel = dx * 0.6; wake();
    };
    const onUp = () => { down = false; setGrabbing(false); };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); target = clamp(target - e.deltaX); wake(); }
    };
    view.addEventListener('pointerdown', onDown);
    view.addEventListener('pointermove', onMove);
    view.addEventListener('pointerup', onUp);
    view.addEventListener('pointercancel', onUp);
    view.addEventListener('wheel', onWheel, { passive: false });
    const onResize = () => { target = clamp(target); wake(); };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      view.removeEventListener('pointerdown', onDown); view.removeEventListener('pointermove', onMove);
      view.removeEventListener('pointerup', onUp); view.removeEventListener('pointercancel', onUp);
      view.removeEventListener('wheel', onWheel); window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section id="photography" className={styles.photo}>
      <div className={styles.head}>
        <ScrollReveal direction="up">
          <h2 className={styles.title}>
            Through the <span className={styles.gold}>lens</span>
          </h2>
        </ScrollReveal>
        <p className={styles.sub}>Five shots I took. Drag to look around.</p>
      </div>

      <div ref={viewRef} className={`${styles.view} ${grabbing ? styles.grabbing : ''}`}>
        <div ref={trackRef} className={styles.track}>
          {SHOTS.map((s, i) => (
            <figure key={s.src} className={styles.shot}>
              <div className={styles.frame}>
                <div data-img className={styles.img} style={{ backgroundImage: `url("${s.src}")` }} role="img" aria-label={s.title} />
              </div>
              <figcaption>
                <span>{String(i + 1)} / {SHOTS.length}</span>
                <strong>{s.title}</strong>
                <em>{s.tag}</em>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className={styles.bar} aria-hidden="true"><i style={{ transform: `scaleX(${0.18 + progress * 0.82})` }} /></div>
    </section>
  );
}
