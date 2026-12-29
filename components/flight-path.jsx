'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

// Scroll progress drawn as a flight route: the plane descends as you read.
export default function FlightPath() {
  const plane = useRef(null), trail = useRef(null), read = useRef(null);
  const path = usePathname();
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      plane.current.style.top = `${p * 100}%`;
      trail.current.style.height = `${p * 100}%`;
      read.current.textContent = String(Math.round(p * 100)).padStart(2, '0');
    };
    on();
    const ro = new ResizeObserver(on); ro.observe(document.body);
    window.addEventListener('scroll', on, { passive: true });
    return () => { ro.disconnect(); window.removeEventListener('scroll', on); };
  }, [path]);
  return (
    <div className="pointer-events-none fixed bottom-24 right-2 top-44 z-[34] hidden w-4 lg:block" aria-hidden="true">
      <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-fog/50" />
      <div ref={trail} className="absolute left-1/2 top-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-sky via-sun to-rose" />
      <svg ref={plane} viewBox="0 0 24 24" className="absolute left-0 size-4 -translate-y-1/2 rotate-180 text-sun drop-shadow-[0_0_6px_rgba(255,178,62,.8)]">
        <path fill="currentColor" d="M12 1l2 8 9 4v2l-9-2-1 6 3 2v1l-4-1-4 1v-1l3-2-1-6-9 2v-2l9-4z" />
      </svg>
      <span ref={read} className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-extrabold tabular-nums text-sun mix-blend-difference">00</span>
    </div>
  );
}
