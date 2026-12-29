'use client';
import { useEffect, useRef, useState } from 'react';
import { photoUrl } from '@/lib/photos';
import { motionOn } from './motion-pref';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => 1 - (1 - t) ** 3;

// A banner photo as thousands of particles that gather into the picture, then fade to the sharp photo.
// mode "scroll": the home hero, driven by scrolling through its tall section.
// mode "join": gathers as the section scrolls into view.
// mode "enter": gathers by itself when the page opens and scatters again as the banner leaves.
export default function ParticleHero({ photo, mode = 'enter' }) {
  const canvas = useRef(null), image = useRef(null), hint = useRef(null);
  const [plain, setPlain] = useState(false); // no canvas: just show the photo

  useEffect(() => {
    // Held here because React empties refs before this effect's cleanup runs.
    const c = canvas.current, ctx = c.getContext('2d'), sharpPhoto = image.current, tip = hint.current;
    const section = c.closest('section');
    const source = new Image();
    let w = 0, h = 0, particles = [], frame = 0, visible = true, shown = 0, born = 0, mx = -999, my = -999;

    // Scatter and timing are random per particle; home position and colour come from the photo.
    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = c.clientWidth; h = c.clientHeight; // layout size, unaffected by transforms
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gap = Math.max(5, Math.sqrt((w * h) / (w < 700 ? 5000 : 13000)));
      const cols = Math.ceil(w / gap), rows = Math.ceil(h / gap);
      const sample = document.createElement('canvas');
      sample.width = cols; sample.height = rows;
      const s = sample.getContext('2d', { willReadFrequently: true });
      const scale = Math.max(cols / source.width, rows / source.height); // same crop as object-cover
      s.drawImage(source, (cols - source.width * scale) / 2, (rows - source.height * scale) / 2, source.width * scale, source.height * scale);
      const data = s.getImageData(0, 0, cols, rows).data;
      particles = [];
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const i = (y * cols + x) * 4, r = data[i], g = data[i + 1], b = data[i + 2];
        const angle = Math.random() * 6.283, reach = (0.25 + Math.random() * 0.75) * Math.max(w, h) * 0.55;
        const hx = x * gap, hy = y * gap;
        particles.push({
          hx, hy, sx: hx + Math.cos(angle) * reach, sy: hy + Math.sin(angle) * reach,
          delay: clamp((x / cols) * 0.25 + Math.random() * 0.3, 0, 0.5), phase: Math.random() * 6.283,
          light: (r + g + b) / 765, color: `rgb(${r & 0xe0},${g & 0xe0},${b & 0xe0})`,
        });
      }
      particles.sort((a, b) => (a.color < b.color ? -1 : 1)); // fewer fillStyle changes
      particles.gap = gap;
    };

    const progress = (time) => {
      const box = section.getBoundingClientRect();
      if (mode === 'scroll') return clamp(-box.top / Math.max(1, box.height - window.innerHeight));
      if (mode === 'join') return clamp((window.innerHeight * 0.95 - box.top) / (window.innerHeight * 0.95));
      born ||= time;
      return Math.min(clamp((time - born) / 2600), 1 - clamp(-box.top / box.height) * 0.9);
    };

    const draw = (time) => {
      const t = time / 1000;
      shown += (progress(time) - shown) * 0.12;
      if (shown > 0.995) shown = 1;
      const assemble = clamp(shown / 0.78), sharp = clamp((shown - 0.7) / 0.25);
      sharpPhoto.style.opacity = sharp;
      c.style.opacity = 1 - sharp;
      if (tip) tip.style.opacity = clamp(1 - shown * 6);
      if (sharp >= 1) return;
      ctx.clearRect(0, 0, w, h);
      const gap = particles.gap;
      let last = '';
      for (const p of particles) {
        const k = ease(clamp((assemble - p.delay) / 0.5)), loose = 1 - k;
        let x = p.sx + (p.hx - p.sx) * k + Math.sin(t * 0.7 + p.phase) * 14 * loose;
        let y = p.sy + (p.hy - p.sy) * k + Math.cos(t * 0.6 + p.phase) * 14 * loose;
        const dx = x - mx, dy = y - my, d = dx * dx + dy * dy;
        if (d < 8100) { const push = (1 - d / 8100) * 26 / (Math.sqrt(d) || 1); x += dx * push; y += dy * push; }
        // loose particles are small dots, brighter pixels a little bigger; at home they tile the picture
        const size = 1 + (1 + p.light * 4.5) * loose + (gap + 0.4) * k * k;
        if (p.color !== last) { ctx.fillStyle = p.color; last = p.color; }
        ctx.fillRect(x, y, size, size);
      }
    };

    const loop = (time) => { draw(time); frame = visible ? requestAnimationFrame(loop) : 0; };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !frame && particles.length) frame = requestAnimationFrame(loop); });
    // Builds when the photo is ready and whenever the banner gets a new size (it can be 0 at first).
    let timer = 0, ready = false;
    const fit = () => {
      if (!ready || !c.clientWidth || !c.clientHeight || Math.abs(c.clientWidth - w) <= 4) return;
      try { build(); } catch { return setPlain(true); }
      if (visible && !frame) frame = requestAnimationFrame(loop);
    };
    const ro = new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(fit, particles.length ? 200 : 0); });
    const move = (e) => { const box = c.getBoundingClientRect(); mx = e.clientX - box.left; my = e.clientY - box.top; };

    source.crossOrigin = 'anonymous';
    source.onload = () => {
      if (!motionOn()) return setPlain(true);
      ready = true;
      shown = mode === 'enter' ? 0 : progress(performance.now());
      io.observe(section);
      ro.observe(c);
      fit();
    };
    source.onerror = () => setPlain(true);
    source.src = photoUrl(photo, 1600);
    window.addEventListener('pointermove', move, { passive: true });
    return () => { source.onload = source.onerror = null; cancelAnimationFrame(frame); clearTimeout(timer); io.disconnect(); ro.disconnect(); window.removeEventListener('pointermove', move); };
  }, [photo, mode]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-ink">
      <img ref={image} src={photoUrl(photo, 1920)} alt="" referrerPolicy="no-referrer" className="absolute inset-0 size-full object-cover" style={{ opacity: plain ? 1 : 0 }} />
      <canvas ref={canvas} className={`absolute inset-0 size-full ${plain ? 'hidden' : ''}`} />
      {mode === 'scroll' && <p ref={hint} className="absolute bottom-4 right-5 z-10 text-[11px] font-extrabold uppercase tracking-[0.2em] text-fog max-sm:hidden">{plain ? '' : 'Scroll to connect ↓'}</p>}
    </div>
  );
}
