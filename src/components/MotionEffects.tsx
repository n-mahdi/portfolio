'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

/**
 * Site-wide motion: smooth scrolling, animated section headings, count-up stats and a
 * soft cursor glow. Everything is skipped for visitors who prefer reduced motion, and
 * the pointer-driven bits only run on devices with a real hover pointer.
 */
export default function MotionEffects({ ready }: { ready: boolean }) {
  useEffect(() => {
    if (!ready) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const cleanups: Array<() => void> = [];

    // 1. Smooth scroll, wired into ScrollTrigger
    if (fine) {
      const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      cleanups.push(() => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      });
    }

    const ctx = gsap.context(() => {
      // 2. Section headings: blur + clip + tracking reveal
      gsap.utils.toArray<HTMLElement>('main section:not(#home) h2').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 46, opacity: 0, filter: 'blur(10px)', clipPath: 'inset(0 0 100% 0)', letterSpacing: '0.06em' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            clipPath: 'inset(0 0 -20% 0)',
            letterSpacing: 'normal',
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            onComplete: () => { gsap.set(el, { clearProps: 'filter,clipPath,letterSpacing,transform' }); },
          }
        );
      });

      // 3. Count-up stats (numbers under 1000 only, so years stay as they are)
      const statSelector =
        '[class*="statNumber"], [class*="summaryNumber"], [class*="statValue"], [class*="proof"] strong';
      gsap.utils.toArray<HTMLElement>(statSelector).forEach((el) => {
        const original = el.textContent ?? '';
        const m = original.trim().match(/^(\D*)(\d+)(\D*)$/);
        if (!m) return;
        const target = parseInt(m[2], 10);
        if (target >= 1000 || target === 0) return;
        const counter = { v: 0 };
        el.textContent = `${m[1]}0${m[3]}`;
        gsap.to(counter, {
          v: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          onUpdate: () => {
            el.textContent = `${m[1]}${Math.round(counter.v)}${m[3]}`;
          },
          onComplete: () => {
            el.textContent = original;
          },
        });
      });
    });
    cleanups.push(() => ctx.revert());

    // 4. Cursor glow (desktop only)
    if (fine) {
      const glow = document.createElement('div');
      glow.setAttribute('aria-hidden', 'true');
      Object.assign(glow.style, {
        position: 'fixed',
        left: '0',
        top: '0',
        width: '520px',
        height: '520px',
        marginLeft: '-260px',
        marginTop: '-260px',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: '2',
        background: 'radial-gradient(circle, rgba(99,102,241,0.13) 0%, rgba(244,63,94,0.05) 40%, transparent 70%)',
        willChange: 'transform',
        opacity: '0',
        transition: 'opacity 0.6s ease',
      } as Partial<CSSStyleDeclaration>);
      document.body.appendChild(glow);
      const xTo = gsap.quickTo(glow, 'x', { duration: 0.6, ease: 'power3' });
      const yTo = gsap.quickTo(glow, 'y', { duration: 0.6, ease: 'power3' });
      const move = (e: MouseEvent) => {
        glow.style.opacity = '1';
        xTo(e.clientX);
        yTo(e.clientY);
      };
      window.addEventListener('mousemove', move);
      cleanups.push(() => {
        window.removeEventListener('mousemove', move);
        glow.remove();
      });
    }

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    cleanups.push(() => window.clearTimeout(refresh));

    return () => cleanups.forEach((fn) => fn());
  }, [ready]);

  return null;
}
