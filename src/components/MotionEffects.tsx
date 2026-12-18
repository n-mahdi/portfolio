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
        ScrollTrigger.create({
          trigger: el,
          start: 'top bottom',
          once: true,
          onEnter: () => {
            el.textContent = `${m[1]}0${m[3]}`;
            gsap.to(counter, {
              v: target,
              duration: 1.6,
              ease: 'power2.out',
              onUpdate: () => {
                el.textContent = `${m[1]}${Math.round(counter.v)}${m[3]}`;
              },
              onComplete: () => {
                el.textContent = original;
              },
            });
          },
        });
      });
      // 3b. Photography: each photo is unveiled like a curtain as it enters view
      const shots = gsap.utils.toArray<HTMLElement>('[class*="Photography_card__"]');
      if (shots.length) {
        ScrollTrigger.batch(shots, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.fromTo(
              batch,
              { clipPath: 'inset(0 0 100% 0)', y: 40 },
              {
                clipPath: 'inset(0 0 0% 0)',
                y: 0,
                duration: 1.1,
                ease: 'power3.out',
                stagger: 0.12,
                onComplete: () => { gsap.set(batch, { clearProps: 'clipPath,transform' }); },
              }
            ),
        });
      }

      // 3c. About background drifts slower than the page, which gives the section depth
      const about = document.querySelector<HTMLElement>('#about');
      if (about) {
        ScrollTrigger.create({
          trigger: about,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => about.style.setProperty('--py', `${((self.progress - 0.5) * -140).toFixed(1)}px`),
        });
      }

      // 3e. Photo breaks: the picture slides a little against the scroll
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const host = el.parentElement ?? el;
        ScrollTrigger.create({
          trigger: host,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => el.style.setProperty('--py', `${((self.progress - 0.5) * -90).toFixed(1)}px`),
        });
      });

      // 3d. A thin line draws across the top of every section as you arrive
      gsap.utils.toArray<HTMLElement>('main section:not(#home)').forEach((sec) => {
        const line = document.createElement('div');
        line.setAttribute('aria-hidden', 'true');
        Object.assign(line.style, {
          position: 'absolute', left: '0', top: '0', height: '1px', width: '100%', zIndex: '4',
          transformOrigin: '0 50%', pointerEvents: 'none',
          background: 'linear-gradient(90deg, transparent, rgba(129,140,248,0.7), rgba(244,63,94,0.5), transparent)',
        } as Partial<CSSStyleDeclaration>);
        if (getComputedStyle(sec).position === 'static') sec.style.position = 'relative';
        sec.appendChild(line);
        gsap.fromTo(line, { scaleX: 0 }, {
          scaleX: 1, duration: 1.4, ease: 'power3.out',
          scrollTrigger: { trigger: sec, start: 'top 85%', once: true },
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

    // 5. Scroll progress bar along the top edge
    const bar = document.createElement('div');
    bar.setAttribute('aria-hidden', 'true');
    Object.assign(bar.style, {
      position: 'fixed', left: '0', top: '0', height: '3px', width: '100%',
      transformOrigin: '0 50%', transform: 'scaleX(0)', zIndex: '9998', pointerEvents: 'none',
      background: 'linear-gradient(90deg, #6366f1, #f43f5e)',
    } as Partial<CSSStyleDeclaration>);
    document.body.appendChild(bar);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    cleanups.push(() => {
      window.removeEventListener('scroll', onScroll);
      bar.remove();
    });

    // 6. Hero portrait: slow settle on load, follows the pointer a little, drifts on scroll
    const portrait = document.querySelector<HTMLElement>('[class*="HeroFusion_portrait"]');
    if (portrait) {
      portrait.style.transformOrigin = '100% 40%';
      portrait.style.willChange = 'transform';
      gsap.fromTo(portrait, { scale: 1.14 }, { scale: 1.06, duration: 2.6, ease: 'power3.out' });
      if (fine) {
        const px = gsap.quickTo(portrait, 'x', { duration: 1.2, ease: 'power3' });
        const py = gsap.quickTo(portrait, 'y', { duration: 1.2, ease: 'power3' });
        const follow = (e: MouseEvent) => {
          px(-(e.clientX / window.innerWidth - 0.5) * 22);
          py(-(e.clientY / window.innerHeight - 0.5) * 14);
        };
        window.addEventListener('mousemove', follow);
        cleanups.push(() => window.removeEventListener('mousemove', follow));
      }
    }

    // 7. Magnetic hero buttons (desktop only)
    if (fine) {
      document
        .querySelectorAll<HTMLElement>('[class*="HeroFusion_ctaPrimary"], [class*="HeroFusion_ctaSecondary"]')
        .forEach((btn) => {
          const mx = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3' });
          const my = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3' });
          const move = (e: MouseEvent) => {
            const r = btn.getBoundingClientRect();
            mx((e.clientX - (r.left + r.width / 2)) * 0.25);
            my((e.clientY - (r.top + r.height / 2)) * 0.35);
          };
          const leave = () => { mx(0); my(0); };
          btn.addEventListener('mousemove', move);
          btn.addEventListener('mouseleave', leave);
          cleanups.push(() => {
            btn.removeEventListener('mousemove', move);
            btn.removeEventListener('mouseleave', leave);
          });
        });
    }

    // 8. Card tilt and a soft light that follows the pointer (desktop only, delegated so it
    //    keeps working when tabs re-render their cards)
    if (fine) {
      const cardSel = '[class*="Skills_skillCard__"], [class*="Experience_card__"]';
      let active: HTMLElement | null = null;
      let spot: HTMLElement | null = null;
      const reset = () => {
        if (active) { active.style.transform = ''; active.style.transition = ''; }
        if (spot) spot.style.opacity = '0';
        active = null;
      };
      const onMove = (e: MouseEvent) => {
        const card = (e.target as HTMLElement | null)?.closest?.(cardSel) as HTMLElement | null;
        if (!card) { reset(); return; }
        if (card !== active) {
          reset();
          active = card;
          if (getComputedStyle(card).position === 'static') card.style.position = 'relative';
          spot = card.querySelector<HTMLElement>(':scope > [data-spot]');
          if (!spot) {
            spot = document.createElement('span');
            spot.setAttribute('data-spot', '');
            spot.setAttribute('aria-hidden', 'true');
            Object.assign(spot.style, {
              position: 'absolute', inset: '0', pointerEvents: 'none', borderRadius: 'inherit',
              zIndex: '3', opacity: '0', transition: 'opacity 0.3s ease',
            } as Partial<CSSStyleDeclaration>);
            card.appendChild(spot);
          }
          spot.style.opacity = '1';
          card.style.transition = 'transform 0.12s ease-out';
        }
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.transform =
          `perspective(900px) rotateX(${((0.5 - py) * 7).toFixed(2)}deg) rotateY(${((px - 0.5) * 9).toFixed(2)}deg) translateY(-3px)`;
        if (spot) {
          spot.style.background =
            `radial-gradient(280px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,255,255,0.10), transparent 62%)`;
        }
      };
      document.addEventListener('mousemove', onMove, { passive: true });
      document.addEventListener('mouseleave', reset);
      cleanups.push(() => {
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseleave', reset);
        reset();
      });
    }

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    cleanups.push(() => window.clearTimeout(refresh));

    return () => cleanups.forEach((fn) => fn());
  }, [ready]);

  return null;
}
