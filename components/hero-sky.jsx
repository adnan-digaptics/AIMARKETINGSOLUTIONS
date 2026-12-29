'use client';
import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { createEngine } from './engine-sound';
import Craft from './side-craft';
import { motionOn } from './motion-pref';

// A craft weaves across the hero and leaves a smoke trail on canvas.
export default function HeroSky() {
  const canvas = useRef(null), craft = useRef(null), engine = useRef(null), button = useRef(null), muted = useRef(false);
  const [sound, setSound] = useState(false);
  const toggle = () => {
    muted.current = sound;
    if (sound) engine.current.suspend();
    else engine.current.resume();
  };
  // Sound is on by default. Browsers may hold audio back until the visitor
  // clicks, taps or presses a key, so the first of those starts it.
  useEffect(() => {
    const e = createEngine((running) => setSound(running));
    engine.current = e;
    e.resume();
    const unlock = (event) => { if (!muted.current && !document.hidden && !button.current?.contains(event.target)) e.resume(); };
    const hide = () => { if (document.hidden) e.suspend(); else if (!muted.current) e.resume(); };
    const gestures = ['click', 'keydown', 'touchend'];
    gestures.forEach((g) => window.addEventListener(g, unlock));
    document.addEventListener('visibilitychange', hide);
    return () => {
      gestures.forEach((g) => window.removeEventListener(g, unlock));
      document.removeEventListener('visibilitychange', hide);
      e.close(); engine.current = null;
    };
  }, []);
  useEffect(() => {
    const c = canvas.current, ctx = c.getContext('2d'), plane = craft.current;
    const reduce = !motionOn();
    let w = 0, h = 0, frame = 0, visible = true, mx = 0, my = 0, puffs = [], lastY = window.scrollY, lastT = performance.now(), rev = 0;
    const place = (t) => {
      const wide = w > 900;
      const x = w * (wide ? 0.78 : 0.62) + Math.sin(t * 0.45) * w * (wide ? 0.11 : 0.18) + mx * 40;
      const y = h * (wide ? 0.4 : 0.17) + Math.sin(t * 0.9) * h * 0.07 + my * 30 - window.scrollY * 0.35;
      const tilt = Math.cos(t * 0.9) * 8 - 6 + my * 6;
      const size = plane.offsetWidth;
      plane.style.transform = `translate3d(${x - size / 2 + window.scrollY * 0.5}px, ${y - size * 0.2}px, 0) rotate(${tilt}deg)`;
      // scrolling opens the throttle: quick to rev up, slow to settle
      const now = performance.now(), dt = Math.max(0.001, (now - lastT) / 1000);
      const push = Math.min(1, Math.abs(window.scrollY - lastY) / dt / 1600); // full throttle at 1600px a second
      lastY = window.scrollY; lastT = now;
      rev += (push - rev) * (1 - Math.exp(-dt / (push > rev ? 0.15 : 0.7)));
      // the engine follows the plane and fades out as the hero leaves the screen
      const level = Math.max(0, Math.min(1, c.getBoundingClientRect().bottom / window.innerHeight));
      engine.current?.update((x / w) * 2 - 1, -tilt / 14, level, rev);
      return [x - size * 0.45 + window.scrollY * 0.5, y + Math.sin((-tilt * Math.PI) / 180) * size * 0.45, size];
    };
    const draw = (time) => {
      const t = time / 1000;
      const [tx, ty, size] = place(t);
      if (!reduce) for (let k = 0; k < 2; k++) puffs.push({ x: tx - k * w * 0.002, y: ty + Math.random() * 4 - 2, r: size * 0.03, a: 0.34, vy: Math.random() * 0.3 - 0.15 });
      ctx.clearRect(0, 0, w, h);
      puffs = puffs.filter((p) => p.a > 0.01);
      for (const p of puffs) {
        p.x -= w * 0.0028; p.y += p.vy; p.r += 0.3; p.a *= 0.984;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, `rgba(245,239,227,${p.a})`); g.addColorStop(1, 'rgba(245,239,227,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.284); ctx.fill();
      }
    };
    const loop = (time) => { draw(time); frame = visible ? requestAnimationFrame(loop) : 0; };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(0);
    };
    const ro = new ResizeObserver(resize); ro.observe(c); resize();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (!visible) engine.current?.update(0, 0, 0, 0); if (visible && !frame && !reduce) frame = requestAnimationFrame(loop); });
    io.observe(c);
    const move = (e) => { mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5; };
    if (!reduce) window.addEventListener('pointermove', move, { passive: true });
    return () => { cancelAnimationFrame(frame); ro.disconnect(); io.disconnect(); window.removeEventListener('pointermove', move); };
  }, []);
  return (
    <>
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <canvas ref={canvas} className="absolute inset-0 size-full" />
      <div ref={craft} className="absolute left-0 top-0 w-[58vw] max-w-[640px] will-change-transform lg:w-[44vw]"><Craft className="w-full drop-shadow-[0_30px_30px_rgba(0,0,0,.55)]" /></div>
    </div>
    <button ref={button} type="button" onClick={toggle} aria-pressed={sound} className="absolute bottom-5 right-5 z-10 lg:bottom-auto lg:top-24 flex items-center gap-2 border border-paper/30 bg-ink/70 px-3 py-2 text-xs font-bold uppercase tracking-widest text-paper hover:border-race">
      {sound ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}
      {sound ? 'Sound on' : 'Sound off'}
    </button>
    </>
  );
}
