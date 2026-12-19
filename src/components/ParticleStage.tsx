'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';

/**
 * One particle system for the whole opening.
 *  - Before "Enter my world": a slowly turning grain sphere (planet, Bloch sphere).
 *  - On enter: every point flies to its place in a portrait cut out from avatar.jpg.
 *  - After: the portrait is a point cloud you can drag to turn; the cursor no longer pushes points away.
 * Idea borrowed from Keita Yamada's grain and Egor Galiy's glowing figure; the code is original.
 */

const VERT = /* glsl */ `
  attribute vec3 aSphere;
  attribute vec3 aPortrait;
  attribute vec3 aColor;
  attribute vec2 aRand; // x: delay, y: size jitter
  attribute float aFeat; // 0 grain, 1 ring, 2 and 3 axes, 4 state arrow, 5 arrow tip
  uniform float uSphereY;
  uniform float uMorph;
  uniform float uTime;
  uniform vec2 uRot;      // portrait rotation (x tilt, y turn)
  uniform vec3 uMouse;    // xy pixels, z radius
  uniform float uPx;
  uniform float uScroll;
  uniform float uFade;
  uniform float uIntro;   // 0 to 1 on first load: the sphere gathers out of dust
  uniform float uH;
  uniform vec2 uFadeY;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vFeat;

  mat3 rotY(float a){ float c=cos(a), s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
  mat3 rotX(float a){ float c=cos(a), s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }

  float hash(vec3 p){ p=fract(p*0.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }

  void main(){
    // sphere: turns slowly, breathes a little
    vec3 sp = rotY(uTime*0.14) * rotX(0.35) * aSphere;
    sp *= 1.0 + 0.012*sin(uTime*1.3 + aRand.x*40.0);
    float born = smoothstep(aRand.x*0.55, aRand.x*0.55 + 0.45, uIntro);
    sp *= mix(0.6, 1.0, smoothstep(0.0, 1.0, uIntro)) + (1.0 - born)*0.08;
    sp.y += uSphereY;

    // portrait: user rotation, a little idle sway
    vec3 pp = rotY(uRot.y + sin(uTime*0.5)*0.05) * rotX(uRot.x) * aPortrait;

    float m = clamp((uMorph - aRand.x*0.45) / 0.55, 0.0, 1.0);
    float e = m*m*(3.0-2.0*m);
    e = e*e*(3.0-2.0*e);
    vec3 pos = mix(sp, pp, e);

    // in flight the points arc outward instead of sliding in straight lines
    vec3 dir = normalize(sp - pp + vec3(0.001));
    float arc = sin(e*3.14159);
    pos += vec3(dir.y, -dir.x, dir.z*0.5) * arc * (120.0 + aRand.y*260.0);

    float push = 0.0; // the cursor no longer pushes points away

    float bf = smoothstep(uH*uFadeY.x, uH*uFadeY.y, pos.y);
    pos.y += uScroll;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    float sizeBase = mix(2.0, 2.9, aRand.y);
    float feat = (1.0 - e) * step(0.5, aFeat);
    float tipBoost = step(4.5, aFeat) * (1.0 - e);
    gl_PointSize = sizeBase * uPx * (1.0 + (1.0-e)*0.2 + push*0.8 + feat*0.25 + tipBoost*1.6);
    vFeat = aFeat * (1.0 - e);

    vColor = aColor;
    // portrait fades out toward the bottom of the first screen so the stats stay readable
    vAlpha = uFade * born * mix(0.9, 1.0, aRand.y) * mix(1.0, bf, e);
  }
`;

const FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vFeat;
  void main(){
    vec2 c = gl_PointCoord - 0.5;
    float r = length(c);
    float a = smoothstep(0.5, 0.18, r);
    vec3 col = vColor;
    if (vFeat > 0.5 && vFeat < 3.5) col = mix(col, vec3(0.55, 0.72, 1.0), 0.85);   // ring and axes: cool blue
    else if (vFeat >= 3.5) col = mix(col, vec3(1.0, 0.8, 0.3), 0.95);               // state arrow: gold
    gl_FragColor = vec4(col, a * vAlpha);
  }
`;

type Props = { entered: boolean; settled: boolean };

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });
}

export default function ParticleStage({ entered, settled }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<{ enter: () => void; settle: () => void } | null>(null);
  const propsRef = useRef({ entered, settled });
  propsRef.current = { entered, settled };

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    let disposed = false;
    let raf = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const touch = window.matchMedia('(pointer: coarse)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'high-performance' });
    } catch {
      return; // no WebGL: the page still works, the hero just has no portrait
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    wrap.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -2000, 2000);
    let W = 0, H = 0;

    const uniforms = {
      uMorph: { value: 0 },
      uTime: { value: 0 },
      uRot: { value: new THREE.Vector2(0, 0) },
      uMouse: { value: new THREE.Vector3(-9999, -9999, 120) },
      uPx: { value: dpr },
      uScroll: { value: 0 },
      uFade: { value: 1 },
      uIntro: { value: 1 },
      uSphereY: { value: 0 },
      uH: { value: 800 },
      uFadeY: { value: new THREE.Vector2(-0.47, -0.14) },
    };
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    });
    let points: THREE.Points | null = null;
    let geometry: THREE.BufferGeometry | null = null;

    // ---- build the point set from the photo + mask ----
    const build = async () => {
      const [photo, mask] = await Promise.all([
        loadImage('/images/profile/avatar.jpg'),
        loadImage('/images/profile/avatar-mask.png'),
      ]);
      if (disposed) return;
      const iw = photo.naturalWidth, ih = photo.naturalHeight;
      const grab = (img: HTMLImageElement) => {
        const c = document.createElement('canvas');
        c.width = iw; c.height = ih;
        const x = c.getContext('2d', { willReadFrequently: true })!;
        x.drawImage(img, 0, 0, iw, ih);
        return x.getImageData(0, 0, iw, ih).data;
      };
      const P = grab(photo), M = grab(mask);
      const small = Math.min(window.innerWidth, 900) < 700;
      const step = small ? 7 : 4;

      // rounded "bulge": depth from distance to the edge of the mask, so turning the head reads as a solid
      const gw = Math.ceil(iw / 4), gh = Math.ceil(ih / 4);
      const dist = new Float32Array(gw * gh).fill(0);
      const inside = (gx: number, gy: number) => {
        const x = Math.min(iw - 1, gx * 4), y = Math.min(ih - 1, gy * 4);
        return M[(y * iw + x) * 4] > 128;
      };
      // two-pass chamfer distance
      const INF = 1e6;
      for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) dist[y * gw + x] = inside(x, y) ? INF : 0;
      for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) {
        let v = dist[y * gw + x];
        if (!v) continue;
        if (x > 0) v = Math.min(v, dist[y * gw + x - 1] + 1);
        if (y > 0) v = Math.min(v, dist[(y - 1) * gw + x] + 1);
        if (x > 0 && y > 0) v = Math.min(v, dist[(y - 1) * gw + x - 1] + 1.4);
        dist[y * gw + x] = v;
      }
      for (let y = gh - 1; y >= 0; y--) for (let x = gw - 1; x >= 0; x--) {
        let v = dist[y * gw + x];
        if (!v) continue;
        if (x < gw - 1) v = Math.min(v, dist[y * gw + x + 1] + 1);
        if (y < gh - 1) v = Math.min(v, dist[(y + 1) * gw + x] + 1);
        if (x < gw - 1 && y < gh - 1) v = Math.min(v, dist[(y + 1) * gw + x + 1] + 1.4);
        dist[y * gw + x] = v;
      }

      const pts: { ix: number; iy: number; lum: number; r: number; g: number; b: number; d: number }[] = [];
      for (let y = step / 2; y < ih; y += step) {
        for (let x = step / 2; x < iw; x += step) {
          const jx = Math.floor(x + (Math.random() - 0.5) * step * 0.9);
          const jy = Math.floor(y + (Math.random() - 0.5) * step * 0.9);
          const xi = Math.max(0, Math.min(iw - 1, jx)), yi = Math.max(0, Math.min(ih - 1, jy));
          const k = (yi * iw + xi) * 4;
          if (M[k] < 140) continue;
          const raw = (0.299 * P[k] + 0.587 * P[k + 1] + 0.114 * P[k + 2]) / 255;
          // stretch contrast so the face, glasses and beard read, not just a silhouette
          const lum = Math.min(1, Math.max(0, (raw - 0.1) / 0.65));
          if (Math.random() > 0.3 + Math.pow(lum, 1.15) * 0.7) continue;
          const d = dist[Math.floor(yi / 4) * gw + Math.floor(xi / 4)];
          pts.push({ ix: xi, iy: yi, lum, r: P[k] / 255, g: P[k + 1] / 255, b: P[k + 2] / 255, d: Math.min(d, 60) });
        }
      }
      const N = pts.length;
      const aSphere = new Float32Array(N * 3);
      const aPortrait = new Float32Array(N * 3);
      const aColor = new Float32Array(N * 3);
      const aRand = new Float32Array(N * 2);
      const aFeat = new Float32Array(N);
      const pos = new Float32Array(N * 3);

      const layout = () => {
        const vh = H, vw = W;
        const mobile = vw < 760;
        const s = Math.min(vh * 1.18, vw * (mobile ? 1.65 : 1.7)) / ih;
        const headX = 505, headY = 420;
        const headScreenY = mobile ? 0.37 : 0.4; // fraction of the viewport from the top
        const worldHeadY = vh * (0.5 - headScreenY);
        for (let i = 0; i < N; i++) {
          const p = pts[i];
          const x = (p.ix - headX) * s;
          const y = worldHeadY - (p.iy - headY) * s;
          const z = (p.d / 60) * 150 * (s / 0.8) + (p.lum - 0.5) * 30;
          aPortrait[i * 3] = x; aPortrait[i * 3 + 1] = y; aPortrait[i * 3 + 2] = z;
        }
        let R = Math.min(vw, vh) * (mobile ? 0.3 : 0.28);
        let cy = vh * 0.07;
        // before entering, keep the whole sphere above the big name so they never overlap
        const nameEl = document.querySelector('[data-intro-name]');
        if (nameEl && !propsRef.current.entered) {
          const nameTop = nameEl.getBoundingClientRect().top;
          const top = vh * 0.09;
          const bottom = nameTop - vh * 0.04;
          if (bottom - top > 80) {
            R = Math.min(R, (bottom - top) / 2.6); // room for the axes that stick out past the poles
            cy = vh / 2 - (top + R * 1.3); // world y is up, so this is how far above the middle the centre sits
          }
        }
        uniforms.uSphereY.value = cy;
        const L = new THREE.Vector3(0.55, 0.6, 0.6).normalize();
        const arrow = new THREE.Vector3(0.55, 0.62, 0.56).normalize();
        for (let i = 0; i < N; i++) {
          let x = 0, y = 0, z = 0;
          const f = aFeat[i];
          if (f === 0) {
            let v: THREE.Vector3, tries = 0;
            do {
              const u = Math.random() * 2 - 1, t = Math.random() * Math.PI * 2, q = Math.sqrt(1 - u * u);
              v = new THREE.Vector3(q * Math.cos(t), u, q * Math.sin(t));
              tries++;
            } while (Math.random() > 0.12 + 0.88 * Math.pow(Math.max(0, v.dot(L)) * 0.5 + 0.5, 2.2) && tries < 12);
            const rr = R * (1 + (Math.random() - 0.5) * 0.035);
            x = v.x * rr; y = v.y * rr; z = v.z * rr;
          } else if (f === 1) { // equator
            const t = Math.random() * Math.PI * 2;
            x = Math.cos(t) * R * 1.005; z = Math.sin(t) * R * 1.005;
          } else if (f === 2) { // vertical axis, a little past both poles
            y = (Math.random() * 2 - 1) * R * 1.3;
          } else if (f === 3) { // horizontal axis
            if (i % 2) x = (Math.random() * 2 - 1) * R * 1.3; else z = (Math.random() * 2 - 1) * R * 1.3;
          } else { // state arrow from the centre to a point on the surface; f 5 is the bright tip
            const k = f === 5 ? 1 : Math.random();
            x = arrow.x * R * 1.02 * k; y = arrow.y * R * 1.02 * k; z = arrow.z * R * 1.02 * k;
            if (f === 5) { x += (Math.random() - 0.5) * R * 0.07; y += (Math.random() - 0.5) * R * 0.07; z += (Math.random() - 0.5) * R * 0.07; }
          }
          aSphere[i * 3] = x; aSphere[i * 3 + 1] = y; aSphere[i * 3 + 2] = z;
        }
      };

      for (let i = 0; i < N; i++) {
        const p = pts[i];
        // rim of the portrait is gold, the inside is white tinted by the photo's own light
        const rim = 1 - Math.min(1, p.d / 7);
        const lum = p.lum;
        const white = 0.4 + lum * 0.85;
        const gold = [1.0, 0.77, 0.26];
        // white light, pulled toward the photo's own colour (the blue suit stays blue)
        const tint = [0.85 * white + 0.35 * p.r * 1.3 * white, 0.9 * white + 0.25 * p.g * white, white * 1.0 + 0.45 * p.b * white];
        aColor[i * 3] = Math.min(1.2, tint[0]) * (1 - rim) + gold[0] * rim * 0.95;
        aColor[i * 3 + 1] = Math.min(1.2, tint[1]) * (1 - rim) + gold[1] * rim * 0.95;
        aColor[i * 3 + 2] = Math.min(1.2, tint[2]) * (1 - rim) + gold[2] * rim * 0.95;
        aRand[i * 2] = Math.random();
        aRand[i * 2 + 1] = Math.random();
        // a few points draw the Bloch sphere's equator, axes and state arrow
        const f = Math.random();
        aFeat[i] = f < 0.05 ? 1 : f < 0.075 ? 2 : f < 0.1 ? 3 : f < 0.122 ? 4 : f < 0.128 ? 5 : 0;
      }
      layout();

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geometry.setAttribute('aSphere', new THREE.BufferAttribute(aSphere, 3));
      geometry.setAttribute('aPortrait', new THREE.BufferAttribute(aPortrait, 3));
      geometry.setAttribute('aColor', new THREE.BufferAttribute(aColor, 3));
      geometry.setAttribute('aRand', new THREE.BufferAttribute(aRand, 2));
      geometry.setAttribute('aFeat', new THREE.BufferAttribute(aFeat, 1));
      geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
      points = new THREE.Points(geometry, material);
      points.frustumCulled = false;
      scene.add(points);
      (build as unknown as { relayout: () => void }).relayout = () => {
        layout();
        (geometry!.getAttribute('aSphere') as THREE.BufferAttribute).needsUpdate = true;
        (geometry!.getAttribute('aPortrait') as THREE.BufferAttribute).needsUpdate = true;
      };
      if (propsRef.current.entered || reduced) uniforms.uMorph.value = 1;
      renderOnce();
    };

    const resize = () => {
      W = window.innerWidth; H = window.innerHeight;
      renderer.setSize(W, H, false);
      uniforms.uH.value = H;
      if (W < 760) uniforms.uFadeY.value.set(-0.1, 0.06); else uniforms.uFadeY.value.set(-0.47, -0.14);
      camera.left = -W / 2; camera.right = W / 2; camera.top = H / 2; camera.bottom = -H / 2;
      camera.updateProjectionMatrix();
      uniforms.uMouse.value.z = Math.max(90, Math.min(W, H) * 0.14);
      (build as unknown as { relayout?: () => void }).relayout?.();
      renderOnce();
    };

    // ---- interaction ----
    const mouse = { x: -9999, y: -9999, nx: 0, ny: 0 };
    const smooth = { x: -9999, y: -9999 };
    const rot = { tx: 0, ty: 0, x: 0, y: 0 };
    let dragging = false, lastX = 0, lastY = 0;
    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX - W / 2; mouse.y = H / 2 - e.clientY;
      mouse.nx = (e.clientX / W) * 2 - 1; mouse.ny = (e.clientY / H) * 2 - 1;
      if (smooth.x < -9000) { smooth.x = mouse.x; smooth.y = mouse.y; }
      if (dragging) {
        rot.ty = Math.max(-0.55, Math.min(0.55, rot.ty + (e.clientX - lastX) * 0.006));
        rot.tx = Math.max(-0.25, Math.min(0.25, rot.tx + (e.clientY - lastY) * 0.004));
        lastX = e.clientX; lastY = e.clientY;
      }
    };
    const onDown = (e: PointerEvent) => {
      if (touch || e.pointerType === 'touch' || !propsRef.current.settled) return;
      if (window.scrollY > H * 0.8) return;
      const el = e.target as HTMLElement;
      if (el?.closest?.('a,button,input,textarea,select,video,[data-no-drag]')) return;
      if (Math.abs(e.clientX / W - 0.5) > 0.3) return;
      dragging = true; lastX = e.clientX; lastY = e.clientY;
      document.body.style.cursor = 'grabbing';
    };
    const onUp = () => { dragging = false; document.body.style.cursor = ''; };
    const onLeave = () => { mouse.x = mouse.y = smooth.x = smooth.y = -9999; };

    // ---- loop (paused when scrolled away or tab hidden) ----
    const clock = new THREE.Clock();
    let running = false;
    const renderOnce = () => {
      if (!points) return;
      renderer.render(scene, camera);
    };
    const frame = () => {
      const t = clock.getElapsedTime();
      uniforms.uTime.value = t;
      const sy = window.scrollY;
      uniforms.uScroll.value = sy;
      if (sy > H * 1.15) { running = false; return; }
      // follow the cursor smoothly (frame-rate independent enough for a pointer)
      if (mouse.x < -9000) { uniforms.uMouse.value.x = -9999; }
      else {
        smooth.x += (mouse.x - smooth.x) * 0.18; smooth.y += (mouse.y - smooth.y) * 0.18;
        uniforms.uMouse.value.x = smooth.x; uniforms.uMouse.value.y = smooth.y;
      }
      if (!dragging) {
        rot.ty += ((touch ? 0 : mouse.nx * 0.18) - rot.ty) * 0.035;
        rot.tx += ((touch ? 0 : mouse.ny * 0.08) - rot.tx) * 0.035;
      }
      rot.y += (rot.ty - rot.y) * 0.12; rot.x += (rot.tx - rot.x) * 0.12;
      uniforms.uRot.value.set(rot.x, rot.y);
      uniforms.uFade.value = 1 - Math.min(1, Math.max(0, (sy - H * 0.25) / (H * 0.7)));
      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!running && !reduced) { running = true; clock.start(); raf = requestAnimationFrame(frame); } };
    const onScroll = () => { if (!running && window.scrollY <= H * 1.15 && !document.hidden) start(); };
    const onVis = () => { if (document.hidden) { running = false; cancelAnimationFrame(raf); } else start(); };

    apiRef.current = {
      enter: () => {
        gsap.to(uniforms.uMorph, { value: 1, duration: reduced ? 0 : 3.2, ease: 'none' });
      },
      settle: () => {},
    };

    resize();
    build().then(() => {
      if (disposed) return;
      resize();
      // first load: the sphere gathers itself out of scattered dust instead of popping in
      if (!propsRef.current.entered && !reduced) {
        uniforms.uIntro.value = 0;
        gsap.to(uniforms.uIntro, { value: 1, duration: 3.6, ease: 'power2.inOut', delay: 0.3 });
      }
      start();
    });
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVis);

    return () => {
      disposed = true;
      running = false;
      cancelAnimationFrame(raf);
      gsap.killTweensOf(uniforms.uMorph);
      gsap.killTweensOf(uniforms.uIntro);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVis);
      geometry?.dispose(); material.dispose(); renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  useEffect(() => { if (entered) apiRef.current?.enter(); }, [entered]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      style={{
        position: 'fixed', inset: 0, pointerEvents: 'none',
        zIndex: settled ? 4 : 100000,
      }}
    />
  );
}
