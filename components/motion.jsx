'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { motionOn } from './motion-pref';

gsap.registerPlugin(ScrollTrigger);
const still = () => !motionOn();

export default function Motion() {
  const pathname = usePathname();

  // Smooth scrolling + pointer effects live for the whole visit.
  useEffect(() => {
    if (still()) return;
    const lenis = new Lenis({ lerp: 0.11, anchors: true });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let active = null;
    const reset = () => { if (active) { active.style.removeProperty('--rx'); active.style.removeProperty('--ry'); active = null; } };
    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      const el = e.target.closest?.('[data-tilt]');
      if (el !== active) reset();
      if (!el) return;
      active = el;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', `${x * 100}%`);
      el.style.setProperty('--my', `${y * 100}%`);
      el.style.setProperty('--rx', `${(0.5 - y) * 5}deg`);
      el.style.setProperty('--ry', `${(x - 0.5) * 6}deg`);
    };
    document.addEventListener('pointermove', move, { passive: true });
    return () => { document.removeEventListener('pointermove', move); gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);

  // Scroll animations are rebuilt per page.
  useEffect(() => {
    if (still()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-split]').forEach((el) => {
        gsap.from(el.querySelectorAll('.word > span'), {
          yPercent: 115, rotate: 4, duration: 1.1, ease: 'expo.out', stagger: 0.05,
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        });
      });
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, { y: 44, autoAlpha: 0, duration: 0.9, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      });
      gsap.utils.toArray('[data-stagger]').forEach((el) => {
        gsap.from(el.children, { y: 56, autoAlpha: 0, duration: 0.85, ease: 'power3.out', stagger: 0.08, clearProps: 'all', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
      });
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const amount = Number(el.dataset.parallax);
        gsap.fromTo(el, { y: -amount }, { y: amount, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      gsap.utils.toArray('[data-scrub-text]').forEach((el) => {
        gsap.fromTo(el.querySelectorAll('.word > span'), { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
      });
      gsap.utils.toArray('[data-grow]').forEach((el) => {
        gsap.fromTo(el.firstElementChild, { clipPath: 'inset(18% 22% 18% 22%)', scale: 0.96 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'center center', scrub: true } });
      });
      gsap.utils.toArray('[data-slide]').forEach((el) => {
        gsap.fromTo(el, { xPercent: Number(el.dataset.slide) }, { xPercent: -Number(el.dataset.slide), ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      gsap.utils.toArray('[data-light]').forEach((el) => {
        gsap.fromTo(el, { opacity: 0.2 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 55%', scrub: true } });
      });
      gsap.utils.toArray('[data-fly]').forEach((el) => {
        gsap.fromTo(el, { x: () => -el.offsetWidth * 1.4 }, { x: () => el.parentElement.offsetWidth + el.offsetWidth * 0.4, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.8, invalidateOnRefresh: true } });
      });
      gsap.utils.toArray('[data-route]').forEach((el) => {
        const length = el.getTotalLength();
        gsap.fromTo(el, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: el.closest('footer'), start: 'top 80%', end: 'bottom bottom', scrub: true } });
      });
      gsap.utils.toArray('[data-count]').forEach((el) => {
        const state = { v: 0 };
        gsap.to(state, { v: Number(el.dataset.count), duration: 1.6, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(state.v); }, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      });
      gsap.utils.toArray('[data-descend]').forEach((el) => {
        gsap.fromTo(el, { y: -60, rotate: -6 }, { y: 140, rotate: 6, ease: 'none', scrollTrigger: { trigger: el.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 1 } });
      });
      gsap.utils.toArray('[data-draw]').forEach((el) => {
        gsap.from(el, { scaleX: 0, transformOrigin: 'left', ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 35%', scrub: true } });
      });
    });
    const t = setTimeout(() => ScrollTrigger.refresh(), 350);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => { clearTimeout(t); ctx.revert(); };
  }, [pathname]);
  return null;
}
