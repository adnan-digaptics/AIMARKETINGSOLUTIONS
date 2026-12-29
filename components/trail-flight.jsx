'use client';
import { useEffect, useRef } from 'react';
import SideCraft from './side-craft';
import { motionOn } from './motion-pref';

// Out along the upper dots, turn down on the right, back along the lower dots.
const FLIGHT = 'M70 190C220 140 420 190 620 130S870 50 935 125C1000 200 990 450 900 515C810 580 640 500 500 525S200 590 100 515C20 455 -5 250 70 190Z';
const SECONDS = 16;

// A craft that flies the dotted smoke loop.
export default function TrailFlight() {
  const box = useRef(null), path = useRef(null), craft = useRef(null);
  useEffect(() => {
    const el = box.current, line = path.current, plane = craft.current;
    const length = line.getTotalLength();
    let frame = 0, start;
    const place = (progress) => {
      const sx = el.clientWidth / 1000, sy = el.clientHeight / 600;
      const at = progress * length, on = (d) => line.getPointAtLength((at + d + length) % length);
      const p = on(0), a = on(-12), b = on(12);
      const angle = Math.atan2((b.y - a.y) * sy, (b.x - a.x) * sx);
      plane.classList.toggle('heading-left', Math.cos(angle) < 0);
      plane.style.transform = `translate3d(${p.x * sx - plane.offsetWidth / 2}px, ${p.y * sy - plane.offsetHeight / 2}px, 0) rotate(${angle}rad) scaleY(${Math.max(-1, Math.min(1, Math.cos(angle) * 3))})`;
    };
    if (!motionOn()) { place(0.2); return; }
    const loop = (time) => { start ??= time; place(((time - start) / 1000 / SECONDS) % 1); frame = requestAnimationFrame(loop); };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) frame = requestAnimationFrame(loop);
    });
    io.observe(el);
    return () => { cancelAnimationFrame(frame); io.disconnect(); };
  }, []);

  return (
    <div ref={box} aria-hidden="true" className="pointer-events-none absolute inset-0">
      <svg viewBox="0 0 1000 600" preserveAspectRatio="none" className="size-full overflow-visible opacity-30">
        <path ref={path} d={FLIGHT} fill="none" stroke="#ecebe9" strokeWidth="6" strokeLinecap="round" strokeDasharray="0.1 20" />
      </svg>
      <div ref={craft} className="absolute left-0 top-0 w-[clamp(130px,19vw,250px)] will-change-transform"><SideCraft className="block w-full drop-shadow-[0_14px_12px_rgba(0,0,0,.6)]" /></div>
    </div>
  );
}
