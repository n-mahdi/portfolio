'use client';

import { useEffect, useRef } from 'react';

const KL = { lon: 101.69, lat: 3.14 };

/**
 * A dotted planet rising from the bottom of the contact section, turning slowly,
 * with a gold pin on Kuala Lumpur. Land comes from the Natural Earth 110m coastline (world-atlas).
 * Pauses when off-screen; reduced motion draws one still frame.
 */
export default function PlanetKL({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let dead = false, raf = 0, running = false, w = 0, h = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const t0 = performance.now();
    let pts: { lon: number; lat: number; land: boolean }[] = [];
    const stars = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), a: 0.15 + Math.random() * 0.5, p: Math.random() * 6 }));

    const size = () => {
      w = canvas.clientWidth; h = canvas.clientHeight; // layout size, unaffected by transforms
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const t = (now - t0) / 1000;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        ctx.fillStyle = `rgba(255,255,255,${s.a * (0.6 + 0.4 * Math.sin(t * 0.8 + s.p))})`;
        ctx.fillRect(s.x * w, s.y * h * 0.8, 1.4, 1.4);
      }
      const small = w < 760;
      const R = small ? w * 1.1 : Math.min(w * 0.5, h * 0.64);
      const cx = small ? w * 0.55 : w * 0.72, cy = small ? h * 1.04 : h * 1.08;
      // planet body and atmosphere
      const body = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.35, R * 0.1, cx, cy, R);
      body.addColorStop(0, '#16324a'); body.addColorStop(0.7, '#0a1626'); body.addColorStop(1, '#070c18');
      ctx.fillStyle = body; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
      const rim = ctx.createRadialGradient(cx, cy, R * 0.94, cx, cy, R * 1.06);
      rim.addColorStop(0, 'rgba(110,210,220,0)'); rim.addColorStop(0.5, 'rgba(110,210,220,0.35)'); rim.addColorStop(1, 'rgba(110,210,220,0)');
      ctx.fillStyle = rim; ctx.beginPath(); ctx.arc(cx, cy, R * 1.06, 0, Math.PI * 2); ctx.fill();

      // turn: KL stays on the near side and the planet rocks gently around it
      const lon0 = KL.lon + Math.sin(t * 0.18) * 28, lat0 = -36; // seen from the south, so Kuala Lumpur sits high on the visible cap
      const l0 = (lon0 * Math.PI) / 180, p0 = (lat0 * Math.PI) / 180;
      const sp0 = Math.sin(p0), cp0 = Math.cos(p0);
      const proj = (lon: number, lat: number) => {
        const l = (lon * Math.PI) / 180, p = (lat * Math.PI) / 180;
        const dl = l - l0, cp = Math.cos(p), sp = Math.sin(p);
        const z = sp0 * sp + cp0 * cp * Math.cos(dl);
        return { x: cx + R * cp * Math.sin(dl), y: cy - R * (cp0 * sp - sp0 * cp * Math.cos(dl)), z };
      };
      for (const p of pts) {
        const q = proj(p.lon, p.lat);
        if (q.z <= 0.02) continue;
        if (q.y < -4) continue;
        const a = Math.pow(q.z, 0.6);
        if (p.land) { ctx.fillStyle = `rgba(104,214,205,${0.3 + a * 0.7})`; ctx.fillRect(q.x, q.y, 2.4, 2.4); }
        else { ctx.fillStyle = `rgba(120,160,200,${0.05 + a * 0.12})`; ctx.fillRect(q.x, q.y, 1.4, 1.4); }
      }

      // the pin
      const k = proj(KL.lon, KL.lat);
      if (k.z > 0) {
        const ph = (t * 0.7) % 1;
        ctx.strokeStyle = `rgba(245,197,66,${0.7 * (1 - ph)})`; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(k.x, k.y, 5 + ph * 26, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#f5c542'; ctx.beginPath(); ctx.arc(k.x, k.y, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.font = '12px ui-monospace, Menlo, Consolas, monospace';
        ctx.fillText('Kuala Lumpur', k.x + 12, k.y - 10);
      }
      if (running) raf = requestAnimationFrame(draw);
    };

    const build = async () => {
      const [{ geoEquirectangular, geoPath }, { feature }, topo] = await Promise.all([
        import('d3-geo'), import('topojson-client'), import('world-atlas/land-110m.json'),
      ]);
      if (dead) return;
      // rasterize the land once into a small equirectangular mask, then sample points on a Fibonacci sphere
      const mw = 720, mh = 360;
      const off = document.createElement('canvas'); off.width = mw; off.height = mh;
      const oc = off.getContext('2d', { willReadFrequently: true });
      if (!oc) return;
      const tj = topo.default as unknown as { objects: { land: never } };
      const land = feature(tj as never, tj.objects.land);
      const proj = geoEquirectangular().fitSize([mw, mh], { type: 'Sphere' });
      oc.fillStyle = '#fff'; oc.beginPath(); geoPath(proj, oc)(land as never); oc.fill();
      const px = oc.getImageData(0, 0, mw, mh).data;
      const N = window.innerWidth < 760 ? 12000 : 24000, gold = Math.PI * (3 - Math.sqrt(5));
      pts = [];
      for (let i = 0; i < N; i++) {
        const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = gold * i;
        const lat = (Math.asin(y) * 180) / Math.PI;
        let lon = ((Math.atan2(Math.sin(th) * r, Math.cos(th) * r) * 180) / Math.PI);
        lon = ((lon + 540) % 360) - 180;
        const mx = Math.min(mw - 1, Math.max(0, Math.floor(((lon + 180) / 360) * mw)));
        const my = Math.min(mh - 1, Math.max(0, Math.floor(((90 - lat) / 180) * mh)));
        pts.push({ lon, lat, land: px[(my * mw + mx) * 4 + 3] > 128 });
      }
      if (reduced) draw(t0 + 1500);
    };

    size();
    build();
    const io = new IntersectionObserver(([e]) => {
      if (reduced) return;
      if (e.isIntersecting && !running) { running = true; raf = requestAnimationFrame(draw); }
      if (!e.isIntersecting) { running = false; cancelAnimationFrame(raf); }
    });
    io.observe(canvas);
    const redraw = () => { size(); if (pts.length) draw(reduced ? t0 + 1500 : performance.now()); };
    const ro = new ResizeObserver(redraw);
    ro.observe(canvas);
    window.addEventListener('resize', redraw);
    return () => { window.removeEventListener('resize', redraw); dead = true; running = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
