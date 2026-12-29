import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ChevronRight, Plus } from 'lucide-react';
import Split from './split';
import ParticleHero from './particle-hero';
import { scenes } from '@/lib/photos';
import SideCraft from './side-craft';

export function SectionHead({ eyebrow, title, text, href, cta, accent = 'text-race' }) {
  return (
    <div className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <p className={`eyebrow ${accent}`}>{eyebrow}</p>
        <Split text={title} className="h2 mt-5" accent={accent} />
      </div>
      <div data-reveal className="max-w-sm lg:pb-2">
        {text && <p className="lede">{text}</p>}
        {href && <Link href={href} className="btn btn-line mt-5">{cta} <ArrowRight size={16} /></Link>}
      </div>
    </div>
  );
}

// Header shared by every inner page: the same night course, pylons and craft as the home page.
export function PageHero({ crumbs = [], eyebrow, title, text, photo = scenes.inner, children }) {
  return (
    <section className="dark-zone relative flex min-h-[min(64vh,560px)] sm:min-h-[min(78vh,720px)] flex-col justify-end overflow-hidden pt-32">
      <ParticleHero photo={photo} />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/20" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink to-transparent" />
      <div data-parallax="70" aria-hidden="true" className="pointer-events-none absolute right-[4%] top-24 w-[46vw] max-w-[520px] max-sm:top-20 max-sm:w-[52vw]"><SideCraft className="w-full drop-shadow-[0_30px_30px_rgba(0,0,0,.55)]" /></div>
      <div className="wrap relative pb-12 max-lg:pt-20 sm:pb-16">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-bold text-fog">
          <Link href="/" className="link-u">Home</Link>
          {crumbs.map(([label, href]) => (
            <span key={label} className="flex items-center gap-1.5">
              <ChevronRight size={12} />
              {href ? <Link href={href} className="link-u">{label}</Link> : <span aria-current="page" className="text-paper">{label}</span>}
            </span>
          ))}
        </nav>
        {eyebrow && <p className="eyebrow text-race">{eyebrow}</p>}
        <Split as="h1" text={title} accent="text-race" className="mt-4 text-[clamp(2.1rem,5.4vw,5.2rem)] lg:max-w-[60%] leading-[0.92]" />
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-white/15 pt-6">
          {text && <p data-reveal className="lede !max-w-md">{text}</p>}
          {children && <div data-reveal className="flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function Faq({ items }) {
  return (
    <div data-stagger className="border-t border-current/15">
      {items.map((f) => (
        <details key={f.q} name="faq" className="group border-b border-current/15">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl font-semibold tracking-tight sm:text-2xl [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="grid size-10 shrink-0 place-items-center  border border-current/20 transition-all duration-300 group-open:rotate-45 group-open:bg-race group-open:text-white"><Plus size={18} /></span>
          </summary>
          <p className="lede pop-in pb-7">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({ title = 'Your next pick is *one search* away.', text = 'Shortlist tools in minutes, or shape a brief that says exactly what you need.' }) {
  return (
    <section className="mt-20 overflow-hidden sm:mt-28">
      <div className="bg-race py-4 text-white" aria-hidden="true">
        <div className="marquee !mask-none">
          {[0, 1].map((c) => <div key={c}>{Array.from({ length: 6 }, (_, i) => <span key={i} className="whitespace-nowrap px-4 font-display text-3xl sm:text-5xl">Shortlist on <span className="ml-8">▚</span></span>)}</div>)}
        </div>
      </div>
      <div className="wrap py-20 text-center sm:py-28">
        <Split text={title} className="mx-auto max-w-5xl text-[clamp(2rem,6vw,5.6rem)] leading-[0.95]" accent="text-race" />
        <p data-reveal className="lede mx-auto mt-6">{text}</p>
        <div data-reveal className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/explore" className="btn btn-race">Explore the marketplace <ArrowRight size={17} /></Link>
          <Link href="/request" className="btn btn-line">Request a solution <ArrowUpRight size={17} /></Link>
        </div>
      </div>
    </section>
  );
}
