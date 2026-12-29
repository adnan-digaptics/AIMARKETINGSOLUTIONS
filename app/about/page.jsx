import Art from '@/components/art';
import Split from '@/components/split';
import { CtaBand, PageHero, SectionHead } from '@/components/sections';
export const metadata = { title: 'About' };
export default function About() {
  return (
    <>
      <PageHero crumbs={[['About']]} eyebrow="Who we are for" title="Clarity in a *noisy* market" text="A discovery marketplace for AI tools, agents and the people who build with them." variant="orbit" />
      <section className="wrap section"><p className="eyebrow text-race">Our point of view</p><Split scrub text="Good AI adoption starts with a *real* problem, not a launch announcement. We want you to leave with a shortlist, a clear question for each option and more confidence than you arrived with." className="h2 mt-8 max-w-6xl !leading-[1.08]" /></section>
      <section className="wrap"><div className="overflow-hidden "><div data-parallax="50" className="-my-14"><Art seed="about" variant="nodes" className="h-[460px] w-full" /></div></div></section>
      <section className="wrap section">
        <SectionHead eyebrow="Principles" title="What we *hold to*" />
        <div data-stagger className="grid gap-5 lg:grid-cols-3">
          {[['Organise, don’t shout', 'Structure and filters do more for you than hype.'], ['Label honestly', 'Sample listings are marked as samples, and pricing labels as indicative.'], ['Your shortlist is yours', 'Saved and compared items stay in your own browser.']].map(([t, d], i) => <article key={t} className="card p-9"><span className="font-serif text-6xl italic text-race">{i + 1}</span><h3 className="h3 mt-12">{t}</h3><p className="lede mt-3">{d}</p></article>)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
