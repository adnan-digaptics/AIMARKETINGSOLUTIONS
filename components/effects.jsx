'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { X } from 'lucide-react';
import { motionOn } from './motion-pref';

// Red dot cursor, scroll "lap timer" and the page grid.
export default function Effects() {
  const dot = useRef(null), bar = useRef(null), clock = useRef(null);
  const path = usePathname();
  const [hud, setHud] = useState(false);
  const [sector, setSector] = useState(0);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (!motionOn() || !window.matchMedia('(pointer: fine)').matches) return;
    const el = dot.current;
    let x = -99, y = -99, cx = -99, cy = -99, frame;
    const move = (e) => {
      x = e.clientX; y = e.clientY; el.dataset.on = '';
      const label = e.target.closest?.('[data-cursor]')?.dataset.cursor;
      if (label) { el.dataset.label = ''; el.textContent = label; } else { delete el.dataset.label; el.textContent = ''; }
    };
    const loop = () => { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; el.style.transform = `translate(${cx}px,${cy}px)`; frame = requestAnimationFrame(loop); };
    loop();
    window.addEventListener('pointermove', move, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener('pointermove', move); };
  }, []);

  // The timer runs while this page is being scrolled through.
  useEffect(() => {
    let start = 0, done = false, frame;
    setSector(0); setHud(false);
    const on = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      setHud(window.scrollY > window.innerHeight * 0.6);
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      setSector(p > 0.98 ? 3 : Math.floor(p * 3));
      if (!start && window.scrollY > 10) { start = performance.now(); tick(); }
      if (p > 0.98) done = true;
    };
    const tick = () => {
      const s = (performance.now() - start) / 1000;
      if (clock.current) clock.current.textContent = `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`;
      if (!done) frame = requestAnimationFrame(tick);
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', on); };
  }, [path]);

  return (
    <>
      <div className="grid-lines" aria-hidden="true" />
      <div ref={dot} className="cursor" aria-hidden="true" />
      <div className={`fixed inset-x-0 bottom-0 z-[35] bg-ink text-paper transition-transform duration-500 max-sm:hidden ${hud && !closed ? '' : 'invisible translate-y-full'}`}>
        <div className="h-0.5 bg-white/10"><div ref={bar} className="h-full origin-left scale-x-0 bg-race" /></div>
        <div className="flex h-10 items-center gap-6 px-6 text-[10px] font-extrabold uppercase tracking-[0.2em]">
          <span aria-hidden="true" className="text-race">Scan time</span>
          <span aria-hidden="true" ref={clock} className="font-display text-base tabular-nums">0:00.0</span>
          {[1, 2, 3].map((n) => <span aria-hidden="true" key={n} className={`border-l-2 pl-2 ${sector >= n ? 'border-race' : 'border-white/20 text-fog'}`}>S{n}</span>)}
          {sector === 3 ? <Link href="/compare" className="ml-auto bg-race px-3 py-1.5 text-white">Ready to choose? Compare →</Link> : <span aria-hidden="true" className="ml-auto text-fog">Keep scrolling</span>}
          <button type="button" onClick={() => setClosed(true)} aria-label="Hide scan timer" className="cursor-pointer p-2"><X size={14} /></button>
        </div>
      </div>
    </>
  );
}
