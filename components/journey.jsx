import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Craft from './craft';
import Split from './split';
import Photo from './photo';

const stops = [
  ['01', 'Search', 'Find the field', 'Start broad, then filter by capability, industry, solution type and pricing model.', ['Ten capability categories', 'Eight industries', 'Seven solution types'], '/explore', 'Start searching', 'photo-1524995997946-a1c2e315a42f'],
  ['02', 'Compare', 'Put them side by side', 'Line up to four options and see where they differ.', ['Pricing model', 'Focus and tags', 'Provider website'], '/compare', 'Open compare', 'photo-1551288049-bebda4e38f71'],
  ['03', 'Brief', 'Ask better questions', 'Turn your requirements into a brief you can copy and take to any provider.', ['The task today', 'What done looks like', 'Limits and timing'], '/request', 'Draft a brief', 'photo-1499750310107-5fef28a66643'],
  ['04', 'Adopt', 'Ship, then measure', 'Run a focused pilot and keep what measurably helps.', ['A baseline first', 'Quality alongside speed', 'A monthly review'], '/resources/measuring-ai-roi', 'Read the guide', 'photo-1558494949-ef010cbdcc31'],
];

export default function Journey() {
  return (
    <section className="dark-zone py-24 sm:py-32">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_300px]">
        <div>
          <p className="eyebrow text-race">The journey</p>
          <Split text="From first search to *final* pick" className="mt-5 max-w-3xl text-[clamp(2rem,5.4vw,4.8rem)] leading-[0.95]" />
          <p data-reveal className="lede mt-7">Four stages that take you from a crowded market to a tool your team actually uses.</p>
          <ol className="mt-14 border-t border-white/10">
            {stops.map(([num, note, title, text, list, href, cta, photo]) => (
              <li key={num} data-light className="grid gap-4 border-b border-white/10 py-12 sm:grid-cols-[200px_1fr] sm:py-16">
                <div>
                  <p className="font-display text-6xl text-race sm:text-7xl">{num}</p>
                  <p className="mt-2 font-display text-sm text-fog">{note}</p>
                </div>
                <div>
                  <h3 className="h3 !text-3xl">{title}</h3>
                  <p className="lede mt-4">{text}</p>
                  <ul className="mt-5 space-y-2 text-sm font-semibold text-paper/70">{list.map((l, i) => <li key={l} className="flex gap-5"><span className="w-6 text-race">0{i + 1}</span>{l}</li>)}</ul>
                  <Link href={href} className="link-u mt-6 inline-flex items-center gap-2 text-sm font-bold">{cta} <ArrowRight size={15} /></Link>
                  <div className="relative mt-8 aspect-[16/7] overflow-hidden"><Photo id={photo} width={1100} className="grayscale-[50%]" /></div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div aria-hidden="true" className="relative max-lg:hidden">
          <div className="sticky top-[24vh]"><div data-descend><Craft className="w-full rotate-90 drop-shadow-[0_30px_30px_rgba(0,0,0,.6)]" /></div></div>
        </div>
      </div>
    </section>
  );
}
