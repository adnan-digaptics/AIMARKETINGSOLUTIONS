import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Art from './art';
import Photo from './photo';
import Split from './split';

const offers = [
  ['01', 'For lean teams', 'Startup growth stack', '/collections/startup-growth-stack', 'waves', 'photo-1460925895917-afdab827c52f'],
  ['02', 'For builders', 'Developer velocity suite', '/collections/developer-velocity-suite', 'prism', 'photo-1461749280684-dccba630e2f6'],
  ['+', 'Add-on', 'A brief made for you', '/request', 'nodes', 'photo-1488190211105-8b0e65b80b4e'],
];
const steps = ['Define the task', 'Search the field', 'Build a shortlist', 'Compare options', 'Run a pilot', 'Review results', 'Adopt'];

export default function StackTrack() {
  return (
    <section className="dark-zone py-24 sm:py-32">
      <div className="wrap">
        <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_.6fr]">
          <Split text="Your work. Our starting line." className="text-[clamp(2.2rem,6.4vw,5.8rem)] leading-[0.92]" />
          <p data-reveal className="lede">Bring a workflow. Explore ready-made stacks, or shape a brief of your own.</p>
        </div>
        <div data-stagger className="mt-14 grid gap-3 md:grid-cols-3">
          {offers.map(([num, note, title, href, variant, photo]) => (
            <Link key={href} href={href} data-cursor="Open" className="group relative flex h-[440px] flex-col justify-between overflow-hidden border border-white/10 p-6">
              <Art seed={title} color="#ce1820" variant={variant} className="absolute inset-0 size-full" />
              <Photo id={photo} width={800} className="grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0" />
              <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <span className="relative font-display text-2xl text-fog">{num}</span>
              <span className="relative">
                <span className="block text-[11px] font-extrabold uppercase tracking-[0.2em] text-race">{note}</span>
                <span className="mt-2 block font-display text-2xl leading-tight sm:text-3xl">{title}</span>
              </span>
            </Link>
          ))}
        </div>
        <p className="eyebrow mt-16 text-race">How teams choose</p>
        <div className="relative mt-8">
          <span aria-hidden="true" className="absolute left-0 right-0 top-[46px] h-px bg-white/15 max-lg:hidden" />
          <span data-draw aria-hidden="true" className="absolute left-0 right-0 top-[46px] h-px bg-race max-lg:hidden" />
          <ol data-stagger className="relative grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-7">
            {steps.map((s, i) => (
              <li key={s}>
                <span className="font-display text-xl text-fog">0{i + 1}</span>
                <span className={`mt-3 block size-3 border border-white/40 ${i === 0 ? 'bg-race' : 'bg-ink'}`} style={{ borderRadius: 99 }} />
                <span className="mt-4 block text-[11px] font-extrabold uppercase tracking-[0.14em]">{s}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-10 flex justify-end"><Link href="/request" className="btn btn-race">Start a brief <ArrowRight size={16} /></Link></div>
      </div>
    </section>
  );
}
