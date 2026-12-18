'use client';

import { useEffect, useRef, useState } from 'react';

type Ball = { x: number; y: number; vx: number; vy: number; r: number; spin: number; passed: boolean; bounced: boolean };

/**
 * The intro is a small dodgeball game on a court. Move the mouse (or a finger) to dodge the
 * balls. It is playful on purpose: dodgeball is what I play, and the page should show that
 * before it says anything. Nothing here blocks entering the site.
 */
export default function DodgeGame({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState({ dodged: 0, hit: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const player = { x: 0, y: 0, tx: 0, ty: 0, r: 17, flash: 0 };
    let started = false;
    const setTarget = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      player.tx = clientX - rect.left;
      player.ty = clientY - rect.top;
      if (!started) {
        started = true;
        player.x = player.tx;
        player.y = player.ty;
      }
    };
    const onMove = (e: PointerEvent) => setTarget(e.clientX, e.clientY);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerdown', onMove);

    const balls: Ball[] = [];
    let spawnTimer = 0.6;
    let elapsed = 0;
    let dodged = 0;
    let hit = 0;
    let shake = 0;
    let last = performance.now();
    let raf = 0;

    const spawn = () => {
      const side = Math.floor(Math.random() * 4);
      const r = 13 + Math.random() * 6;
      let x = 0;
      let y = 0;
      if (side === 0) { x = -r; y = Math.random() * h; }
      else if (side === 1) { x = w + r; y = Math.random() * h; }
      else if (side === 2) { x = Math.random() * w; y = -r; }
      else { x = Math.random() * w; y = h + r; }
      // Aim near the player, with a little error so it is dodgeable
      const aimX = (started ? player.x : w / 2) + (Math.random() - 0.5) * 220;
      const aimY = (started ? player.y : h / 2) + (Math.random() - 0.5) * 220;
      const dx = aimX - x;
      const dy = aimY - y;
      const d = Math.hypot(dx, dy) || 1;
      const speed = 190 + Math.min(elapsed * 6, 170) + Math.random() * 60;
      balls.push({ x, y, vx: (dx / d) * speed, vy: (dy / d) * speed, r, spin: Math.random() * Math.PI * 2, passed: false, bounced: false });
    };

    const drawCourt = () => {
      ctx.fillStyle = '#0b0b10';
      ctx.fillRect(0, 0, w, h);
      // Warm floor tint, like a sports hall
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, 'rgba(120,70,30,0.10)');
      g.addColorStop(1, 'rgba(120,70,30,0.03)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      // Floorboards
      ctx.strokeStyle = 'rgba(255,255,255,0.025)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 56) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      // Court lines
      const mx = w * 0.06;
      const my = h * 0.1;
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 2;
      ctx.strokeRect(mx, my, w - mx * 2, h - my * 2);
      ctx.beginPath();
      ctx.moveTo(w / 2, my);
      ctx.lineTo(w / 2, h - my);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.09)';
      for (const f of [0.28, 0.72]) {
        ctx.beginPath();
        ctx.moveTo(w * f, my);
        ctx.lineTo(w * f, h - my);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.12, 0, Math.PI * 2);
      ctx.stroke();
    };

    const drawBall = (b: Ball) => {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.spin);
      const g = ctx.createRadialGradient(-b.r * 0.35, -b.r * 0.4, b.r * 0.1, 0, 0, b.r);
      g.addColorStop(0, '#ff7b6e');
      g.addColorStop(1, '#b3261e');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, b.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, b.r * 0.62, -0.9, 0.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, b.r * 0.62, Math.PI - 0.9, Math.PI + 0.9);
      ctx.stroke();
      ctx.restore();
    };

    const drawPlayer = () => {
      ctx.save();
      ctx.translate(player.x, player.y);
      // Shadow on the floor
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.beginPath();
      ctx.ellipse(0, player.r * 0.95, player.r * 0.95, player.r * 0.35, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = player.flash > 0 ? '#ffb4ab' : '#eef0f5';
      ctx.beginPath();
      ctx.arc(0, 0, player.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0b0b10';
      ctx.font = '700 11px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('NAM', 0, 1);
      ctx.restore();
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;

      spawnTimer -= dt;
      if (spawnTimer <= 0 && balls.length < 9) {
        spawn();
        spawnTimer = Math.max(0.35, 0.95 - elapsed * 0.02) + Math.random() * 0.4;
      }

      if (started) {
        player.x += (player.tx - player.x) * Math.min(1, dt * 14);
        player.y += (player.ty - player.y) * Math.min(1, dt * 14);
      }
      player.flash = Math.max(0, player.flash - dt);
      shake = Math.max(0, shake - dt * 30);

      for (let i = balls.length - 1; i >= 0; i--) {
        const b = balls[i];
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.spin += dt * 6;
        if (started && !b.bounced) {
          const d = Math.hypot(b.x - player.x, b.y - player.y);
          if (d < b.r + player.r - 2) {
            b.bounced = true;
            b.vx *= -0.5;
            b.vy *= -0.5;
            hit += 1;
            player.flash = 0.35;
            shake = 8;
            setScore({ dodged, hit });
          } else if (!b.passed && d < b.r + player.r + 26) {
            b.passed = true;
            dodged += 1;
            setScore({ dodged, hit });
          }
        }
        if (b.x < -80 || b.x > w + 80 || b.y < -80 || b.y > h + 80) balls.splice(i, 1);
      }

      ctx.save();
      if (shake > 0) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
      drawCourt();
      balls.forEach(drawBall);
      if (started) drawPlayer();
      ctx.restore();
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className={className} aria-hidden="true" />
      <div
        aria-live="off"
        style={{
          position: 'absolute', left: 24, bottom: 24, zIndex: 5, pointerEvents: 'none',
          fontFamily: 'ui-monospace, Consolas, monospace', fontSize: 13, letterSpacing: '0.04em',
          color: 'rgba(238,240,245,0.75)', lineHeight: 1.7,
        }}
      >
        <div>Dodge the balls. Move your mouse or finger.</div>
        <div>
          Dodged {score.dodged} &nbsp;·&nbsp; Hit {score.hit}
        </div>
      </div>
    </>
  );
}
