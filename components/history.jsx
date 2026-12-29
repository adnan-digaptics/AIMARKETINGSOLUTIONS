'use client';
import { useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { toneOf } from '@/lib/data';
import Art from './art';
import Photo from './photo';
import { photoFor } from '@/lib/photos';
import Split from './split';
import { motionOn } from './motion-pref';

const sizes = ['w-[78vw] sm:w-[460px] aspect-[4/3] self-center', 'w-[60vw] sm:w-[300px] aspect-[4/3] self-start mt-6', 'w-[70vw] sm:w-[400px] aspect-[4/3] self-end mb-6', 'w-[64vw] sm:w-[340px] aspect-[4/3] self-center'];

// A small neural node chain that frames each chapter title.
function Nodes() {
  return (
    <svg viewBox="0 0 40 150" className="h-40 w-11 shrink-0 self-center" aria-hidden="true">
      <path d="M20 8L32 46 9 76 30 108 18 142M32 46L30 108M9 76L18 142" fill="none" stroke="#f5efe3" strokeOpacity=".35" />
      {[[20, 8], [32, 46], [9, 76], [30, 108], [18, 142]].map(([x, y], i) => <circle key={y} cx={x} cy={y} r={i % 2 ? 4 : 6} fill={i % 2 ? '#f5efe3' : '#d63f0a'} />)}
    </svg>
  );
}

// Scroll flies sideways through three chapters. Without motion (or on small screens) it swipes.
export default function History({ chapters }) {
  const section = useRef(null), track = useRef(null), trigger = useRef(null);
  const [chapter, setChapter] = useState(0);
  const at = (i) => {
    const t = track.current;
    return t.querySelector(`[data-chapter="${i}"]`).offsetLeft;
  };

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const s = section.current, t = track.current, view = t.parentElement;
    const distance = () => Math.max(0, t.scrollWidth - view.clientWidth);
    const mark = (x) => { let c = 0; chapters.forEach((_, i) => { if (x + view.clientWidth * 0.5 >= at(i)) c = i; }); setChapter(c); };
    // The card nearest the middle of the screen grows and gets its colour back.
    const cards = [...t.querySelectorAll('[data-card]')];
    const focus = () => {
      const box = view.getBoundingClientRect(), middle = box.left + box.width / 2;
      const off = cards.map((card) => { const r = card.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - middle); });
      const nearest = off.indexOf(Math.min(...off));
      cards.forEach((card, i) => {
        const near = gsap.utils.clamp(0, 1, 1 - off[i] / (box.width * 0.4));
        card.style.transform = `scale(${1 + near * near * 0.34})`;
        card.style.zIndex = i === nearest ? 2 : 1;
        card.querySelector('img').style.filter = i === nearest ? 'grayscale(0) brightness(1.05)' : 'grayscale(.8) brightness(.5)';
        card.style.outline = i === nearest ? '2px solid #d63f0a' : 'none';
      });
    };
    const swipe = () => { mark(view.scrollLeft); focus(); };
    focus();
    window.addEventListener('resize', focus);
    view.addEventListener('scroll', swipe, { passive: true });
    const mm = gsap.matchMedia();
    if (motionOn()) mm.add('(min-width: 1024px) and (min-height: 600px)', () => {
      s.dataset.pinned = 'true';
      const size = () => { s.style.height = `${window.innerHeight + distance()}px`; };
      size();
      ScrollTrigger.addEventListener('refreshInit', size);
      const tween = gsap.to(t, { x: () => -distance(), ease: 'none', onUpdate: focus, scrollTrigger: { trigger: s, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true, onUpdate: (self) => mark(self.progress * distance()) } });
      trigger.current = tween.scrollTrigger;
      return () => { trigger.current = null; ScrollTrigger.removeEventListener('refreshInit', size); delete s.dataset.pinned; s.style.height = ''; };
    });
    return () => { view.removeEventListener('scroll', swipe); window.removeEventListener('resize', focus); mm.revert(); };
  }, []);

  const go = (i) => {
    const next = Math.min(chapters.length - 1, Math.max(0, i));
    const view = track.current.parentElement, st = trigger.current;
    if (!st) return view.scrollTo({ left: at(next), behavior: motionOn() ? 'smooth' : 'auto' });
    const distance = track.current.scrollWidth - view.clientWidth;
    window.scrollTo({ top: st.start + Math.min(1, at(next) / distance) * (st.end - st.start), behavior: 'smooth' });
  };

  return (
    <section ref={section} className="group/history dark-zone relative">
      <div className="relative flex flex-col overflow-hidden py-20 group-data-[pinned]/history:sticky group-data-[pinned]/history:top-0 group-data-[pinned]/history:h-screen group-data-[pinned]/history:pb-16 group-data-[pinned]/history:pt-24">
        <div className="wrap">
          <p className="eyebrow text-race">Highlights · three chapters</p>
          <Split text="Fly through the market" className="mt-3 max-w-xl text-[clamp(1.8rem,3.6vw,3.2rem)] leading-[0.95]" />
        </div>
        <div className="mt-6 min-h-0 flex-1 overflow-x-auto [scrollbar-width:none] group-data-[pinned]/history:overflow-hidden">
          <div ref={track} className="flex h-full w-max items-stretch gap-8 px-5 sm:gap-14 sm:px-8">
            {chapters.map(([name, note, items], c) => (
              <div key={name} data-chapter={c} className="flex items-stretch gap-8 sm:gap-14">
                <Nodes />
                <div className="self-center px-4 text-center">
                  <h3 className="text-4xl sm:text-6xl">{name}</h3>
                  <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-fog">{note}</p>
                </div>
                <Nodes />
                {items.map((item, i) => (
                  <Link key={item.slug} data-card href={`/solutions/${item.slug}`} data-cursor="Open" className={`group relative shrink-0 overflow-hidden shadow-2xl shadow-black/60 group-data-[pinned]/history:max-h-[70%] ${sizes[i]}`}>
                    <Art seed={item.slug + 'history'} color={toneOf(item.category)} variant={['waves', 'prism', 'nodes', 'orbit'][(i + c) % 4]} className="size-full" />
                    <Photo id={item.cover || photoFor(item.slug, item.category)} width={900} className="grayscale-[60%] transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0" />
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink to-transparent p-4">
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.18em]">{item.name}{item.sample ? ' · Sample' : ''}</span>
                      <span className="grid size-8 shrink-0 place-items-center border border-white/30"><Plus size={15} /></span>
                    </span>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="wrap mt-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-fog">{chapter + 1} / {chapters.length}</p>
            <p className="font-display text-2xl">{chapters[chapter][0]}</p>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Previous chapter" onClick={() => go(chapter - 1)} className="grid size-11 cursor-pointer place-items-center border border-white/25 hover:bg-race"><ChevronLeft size={18} /></button>
            <span aria-hidden="true" className="flex gap-2 max-sm:hidden">{chapters.map(([n], i) => <span key={n} className={`h-0.5 w-10 transition-colors ${i <= chapter ? 'bg-race' : 'bg-white/20'}`} />)}</span>
            <button type="button" aria-label="Next chapter" onClick={() => go(chapter + 1)} className="grid size-11 cursor-pointer place-items-center border border-white/25 hover:bg-race"><ChevronRight size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
