'use client';
import Link from 'next/link';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import Brand from './brand';

const columns = [
  ['Marketplace', [['AI tools', '/tools'], ['AI agents', '/agents'], ['Agencies', '/agencies'], ['Experts', '/experts'], ['Automations', '/automations'], ['Jobs', '/jobs'], ['Courses', '/courses']]],
  ['Explore', [['All listings', '/explore'], ['Categories', '/categories'], ['Industries', '/industries'], ['AI stacks', '/collections'], ['Use cases', '/use-cases'], ['Compare', '/compare']]],
  ['Company', [['About', '/about'], ['Resources', '/resources'], ['For providers', '/providers'], ['Pricing', '/pricing'], ['Help & FAQ', '/faq']]],
];
const dots = [[40, 70], [230, 150], [430, 300], [640, 395], [830, 330]];

export default function Footer() {
  return (
    <footer className="dark-zone relative overflow-hidden pt-24">
      <svg viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
        {Array.from({ length: 18 }, (_, i) => <path key={i} d={`M0 ${i * 36} Q 250 ${i * 36 - 60} 500 ${i * 36 + 14} T 1000 ${i * 36 - 24}`} fill="none" stroke="#fff" strokeOpacity=".05" vectorEffect="non-scaling-stroke" />)}
        {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${i * 66} 0 q 50 150 -10 300 t 30 300`} fill="none" stroke="#fff" strokeOpacity=".04" vectorEffect="non-scaling-stroke" />)}
        <path data-route d="M-10 40 C 120 40 140 150 230 150 S 340 290 430 300 S 560 400 640 395 S 750 330 830 330 S 940 290 1010 270" fill="none" stroke="#d63f0a" strokeOpacity=".75" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        {dots.map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill="#d63f0a" />)}
      </svg>
      <div className="wrap relative">
        <p className="eyebrow text-race">Contact</p>
        <p className="mt-4 font-display text-[clamp(3rem,13vw,12rem)] leading-[0.9]">Let’s talk</p>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {[['General, listings & partnerships', 'Send us a message', '/contact'], ['Providers', 'Get your solution listed', '/submit']].map(([h, l, href]) => (
            <Link key={href} href={href} className="group border-b border-white/15 pb-5 transition-colors hover:border-race">
              <span className="block font-display text-lg sm:text-xl">{h}</span>
              <span className="mt-3 flex items-center justify-between text-fog group-hover:text-paper">{l}<ArrowUpRight size={18} /></span>
            </Link>
          ))}
        </div>
        <div className="mt-16 grid gap-10 border-t border-white/10 pt-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Brand />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-fog">A place to discover, compare and shortlist AI tools, agents and the people who build with them.</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map(([title, links]) => (
              <div key={title}>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-race">{title}</p>
                <ul className="mt-5 space-y-3 text-sm font-semibold text-paper/75">{links.map(([l, h]) => <li key={h}><Link href={h} className="link-u hover:text-paper">{l}</Link></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
        <p aria-hidden="true" className="outline-num mt-16 whitespace-nowrap text-center font-display text-[11.5vw] leading-none text-white/25">AI market</p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-fog sm:pb-16">
          <span>© {new Date().getFullYear()} AI Solutions Market. Brand names and marks belong to their owners.</span>
          <span className="flex gap-5"><Link href="/privacy" className="link-u">Privacy</Link><Link href="/terms" className="link-u">Terms</Link></span>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex cursor-pointer items-center gap-3 font-extrabold uppercase tracking-[0.18em] text-paper">Back to top <span className="grid size-9 place-items-center border border-white/25"><ArrowUp size={15} /></span></button>
        </div>
      </div>
    </footer>
  );
}
