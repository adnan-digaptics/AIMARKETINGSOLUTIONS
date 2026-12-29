'use client';
import { useLayoutEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { categoryName, toneOf } from '@/lib/data';
import { Mark, SaveButton, CompareButton } from './card';
import Art from './art';
import Photo from './photo';
import { photoFor } from '@/lib/photos';
import Split from './split';
import { motionOn } from './motion-pref';

const variants = ['orbit', 'waves', 'prism', 'nodes', 'tiles'];

// Vertical scroll drives a horizontal rail (CSS sticky, so React keeps ownership of the DOM).
// Below 1024px, or with reduced motion, it is a normal swipeable row.
export default function FeaturedRail({ items }) {
  const section = useRef(null), track = useRef(null), bar = useRef(null);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!motionOn()) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (min-height: 640px)', () => {
      const s = section.current, t = track.current, view = t.parentElement;
      const distance = () => Math.max(0, t.scrollWidth - view.clientWidth);
      s.dataset.pinned = 'true';
      const size = () => { s.style.height = `${window.innerHeight + distance()}px`; };
      size();
      ScrollTrigger.addEventListener('refreshInit', size);
      const tl = gsap.timeline({ scrollTrigger: { trigger: s, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true } });
      tl.to(t, { x: () => -distance(), ease: 'none' }, 0).fromTo(bar.current, { scaleX: 0.08 }, { scaleX: 1, ease: 'none' }, 0);
      const focus = (e) => {
        const card = e.target.closest('article');
        view.scrollLeft = 0;
        if (card && card.matches(':focus-within') && e.target.matches(':focus-visible')) {
          const p = Math.min(1, card.offsetLeft / distance());
          window.scrollTo(0, s.getBoundingClientRect().top + window.scrollY + p * distance());
        }
      };
      t.addEventListener('focusin', focus);
      return () => { t.removeEventListener('focusin', focus); ScrollTrigger.removeEventListener('refreshInit', size); delete s.dataset.pinned; s.style.height = ''; };
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} className="group/rail relative">
      <div className="flex flex-col justify-center py-20 group-data-[pinned]/rail:sticky group-data-[pinned]/rail:top-0 group-data-[pinned]/rail:h-screen group-data-[pinned]/rail:pb-0 group-data-[pinned]/rail:pt-20">
        <div className="wrap flex flex-wrap items-end justify-between gap-5">
          <Split text="The front runners" className="max-w-[7.6em] text-[clamp(2.4rem,6vw,5.2rem)] leading-[0.9]" />
          <div className="max-w-xs">
            <p className="text-sm font-semibold text-muted">Meet the tools our editors would try first, and what each one is for.</p>
            <Link href="/featured" className="link-u mt-3 inline-flex items-center gap-2 text-sm font-bold">All featured <ArrowRight size={15} /></Link>
          </div>
        </div>
        <div className="mt-8 overflow-x-auto [scrollbar-width:none] group-data-[pinned]/rail:overflow-hidden">
          <div ref={track} className="flex w-max snap-x gap-5 px-5 sm:px-8 min-[1320px]:px-[calc((100vw-1320px)/2+2rem)]">
            {items.map((item, i) => (
              <article key={item.slug} data-cursor="Profile" className="group relative flex w-[78vw] max-w-[360px] shrink-0 snap-center flex-col bg-paper-2 text-ink group-data-[pinned]/rail:h-[calc(100vh-360px)]">
                <div className="relative h-72 overflow-hidden group-data-[pinned]/rail:h-auto group-data-[pinned]/rail:flex-1">
                  <Art seed={item.slug} color={toneOf(item.category)} variant={variants[i % variants.length]} dark={false} className="absolute inset-0 size-full" />
                  <Photo id={item.cover || photoFor(item.slug, item.category)} width={720} className="grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0" />
                  <span aria-hidden="true" className="outline-num absolute left-4 top-2 font-display text-8xl text-white/80">{String(i + 1).padStart(2, '0')}</span>
                  <span className="absolute inset-0 grid place-items-center transition-transform duration-500 group-hover:scale-125"><Mark item={item} size="lg" /></span>
                </div>
                <div className="bg-ink p-5 text-paper transition-colors group-hover:bg-race">
                  <h3 className="text-2xl"><Link href={`/solutions/${item.slug}`} className="after:absolute after:inset-0">{item.name}</Link></h3>
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider">{categoryName(item.category)} · {item.pricing}</span>
                    <span className="flex gap-2"><SaveButton item={item} /><CompareButton item={item} /></span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="wrap mt-7 max-lg:hidden"><div className="h-px bg-ink/15"><div ref={bar} className="h-px origin-left bg-race" /></div></div>
      </div>
    </section>
  );
}
