import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { categories, industries, kinds } from '@/lib/data';
import { featuredFirst, getListings, pick } from '@/lib/source';
import HeroSky from '@/components/hero-sky';
import HeroSearch from '@/components/hero-search';
import ParticleHero from '@/components/particle-hero';
import { photoUrl, scenes } from '@/lib/photos';
import Split from '@/components/split';
import Craft from '@/components/craft';
import TrailFlight from '@/components/trail-flight';
import FeaturedRail from '@/components/featured-rail';
import Journey from '@/components/journey';
import History from '@/components/history';
import StackTrack from '@/components/stack-track';

const headline = [[['Find', 'big'], ['the', 'small']], [['right', 'big'], ['AI,', 'big']], [['built', 'big red'], ['for', 'small']], [['your', 'small'], ['work', 'big']]];

export default async function Home() {
  const listings = await getListings();
  const runners = featuredFirst(listings).slice(0, 8);
  const chapters = [
    ['Tools', 'Software you can use today', await pick(['chatgpt', 'midjourney', 'cursor', 'runway'], (l) => l.kind === 'tool', 4)],
    ['Agents', 'Work you can hand over', await pick(['reception-one', 'supportmate', 'ledger-scout', 'lead-to-crm'], (l) => l.kind === 'agent' || l.kind === 'automation', 4)],
    ['People', 'Teams and specialists', await pick(['orbit-ai-studio', 'northstar-intelligence', 'avery-morgan', 'priya-raman'], (l) => l.kind === 'agency' || l.kind === 'expert', 4)],
  ];
  const stats = [[listings.length, 'Listings in the directory'], [categories.length, 'Capability categories'], [industries.length, 'Industries covered'], [kinds.length, 'Kinds of solution']];

  return (
    <>
      <div className="intro" aria-hidden="true">
        <div className="intro-half top"><p>AI<span className="text-race">//</span></p></div>
        <div className="intro-half bottom"><p className="intro-name"><span>Solutions</span><b>Market</b></p></div>
        <i />
      </div>

      {/* 1. Hero */}
      {/* tall section + sticky screen: the scroll in between gathers the particles */}
      <section className="dark-zone relative h-[220svh]">
        <div className="sticky top-0 flex h-svh min-h-[620px] flex-col overflow-hidden pt-24">
        <ParticleHero photo={scenes.hero} mode="scroll" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/65 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent" />
        <div className="horizon" aria-hidden="true" />
        <HeroSky />
        <div className="wrap relative flex flex-1 flex-col justify-end pb-12 max-lg:pt-40">
          <h1 data-split className="leading-[0.86]">
            <span className="sr-only">Find the right AI, built for your work</span>
            <span aria-hidden="true" className="block">
              {headline.map((line, i) => (
                <span key={i} className="block">
                  {line.map(([word, kind]) => (
                    <span key={word} className={`word mr-[0.18em] ${kind.startsWith('big') ? 'text-[clamp(3.2rem,9.6vw,8.6rem)]' : 'text-[clamp(1.3rem,3.4vw,3rem)]'} ${kind.endsWith('red') ? 'text-race' : ''}`}><span>{word}</span></span>
                  ))}
                </span>
              ))}
            </span>
          </h1>
          <div className="mt-10 grid items-end gap-6 lg:grid-cols-[1fr_auto_1fr]">
            <div data-reveal>
              <p className="font-display text-lg">AI Solutions Market</p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-paper/75">A directory of AI tools, agents, teams and training, made to be searched and compared.</p>
            </div>
            <div data-reveal className="flex flex-col items-start gap-3">
              <Link href="/explore" className="btn btn-race">Explore the market <ArrowRight size={16} /></Link>
              <Link href="/submit" className="btn btn-line">List your solution</Link>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* 2. Who we are */}
      <section className="dark-zone relative overflow-hidden py-28 text-center sm:py-44">
        <TrailFlight />
        <div className="wrap relative">
          <p className="font-display text-sm text-race">Who we are</p>
          <Split scrub text="We organise the AI market around *real* *tasks,* *honest* *comparison* and *clear* *pricing,* so every team can choose with *confidence.*" className="mx-auto mt-8 max-w-6xl text-[clamp(1.8rem,4.8vw,4.4rem)] leading-[1.04]" />
          <div data-reveal className="mt-12"><Link href="/about" className="btn btn-line">Discover the market</Link></div>
        </div>
      </section>

      {/* 3. Showcase with numbers */}
      <section data-grow aria-label="The directory" className="dark-zone">
        <div className="relative flex min-h-svh flex-col justify-between overflow-hidden pb-14 pt-24">
          <ParticleHero photo={scenes.showcase} mode="join" />
          <div className="absolute inset-0 bg-ink/45" />
          <div className="wrap relative">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="eyebrow text-paper">The directory · 2026</p>
              <Link href="/explore" className="btn btn-race">Explore listings</Link>
            </div>
            <Split text="The whole field on one track" className="mx-auto mt-10 max-w-4xl text-center text-[clamp(2.4rem,7vw,6.4rem)] leading-[0.92]" />
            <div data-reveal className="mt-10 flex justify-center"><HeroSearch /></div>
          </div>
          <dl className="wrap relative mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse border-t border-white/25 pt-5">
                <dt className="mt-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-paper/70">{label}</dt>
                <dd className="font-display text-6xl sm:text-7xl" data-count={value}>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 4. Numbered cards */}
      <FeaturedRail items={runners} />

      {/* 5. Journey */}
      <Journey />

      {/* 6. History-style gallery */}
      <History chapters={chapters} />

      {/* 7. Stacks and process */}
      <StackTrack />

      {/* 8. Red band */}
      <div className="overflow-hidden bg-race py-5 text-white" aria-hidden="true">
        <div className="marquee !mask-none">
          {[0, 1].map((c) => <div key={c}>{Array.from({ length: 6 }, (_, i) => <span key={i} className="whitespace-nowrap px-4 font-display text-4xl sm:text-6xl">Shortlist on <span className="ml-8">▚</span></span>)}</div>)}
        </div>
      </div>

      {/* 9. Finale */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="relative">
          <p style={{ backgroundImage: `linear-gradient(rgba(214,63,10,.35), rgba(12,16,34,.55)), url(${photoUrl(scenes.finale, 1600)})` }} className="ink-texture wrap text-center font-display text-[clamp(1.75rem,8.4vw,8.2rem)] leading-[0.9]">
            <span className="block">Search wide</span><span className="block text-[1.06em]">Choose sharp</span><span className="block">Ship faster</span>
          </p>
          <div data-fly aria-hidden="true" className="pointer-events-none absolute left-0 top-0 w-[40vw] max-w-[430px]"><Craft className="w-full drop-shadow-[40px_50px_12px_rgba(0,0,0,.25)]" /></div>
        </div>
        <div className="wrap mt-16 flex flex-wrap items-end justify-between gap-8">
          <div>
            <h2 className="h3">Join the journey</h2>
            <p className="lede mt-3 !max-w-sm">Follow the market, meet the providers and shape your next shortlist.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/explore" className="btn btn-race">Explore</Link>
            <Link href="/providers" className="btn btn-line">Providers</Link>
            <Link href="/resources" className="btn btn-line">Resources</Link>
          </div>
        </div>
      </section>
    </>
  );
}
