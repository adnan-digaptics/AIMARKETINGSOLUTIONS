import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Art from '@/components/art';
import { CtaBand, PageHero } from '@/components/sections';
import { articles } from '@/lib/data';

export const metadata = { title: 'Resources' };

export default function Resources() {
  const [lead, ...rest] = articles;
  return (
    <>
      <PageHero crumbs={[['Resources']]} eyebrow="Guides and playbooks" title="Make *better* AI decisions" text="Practical reading on choosing, piloting and measuring." color="#f2b13c" variant="waves" />
      <section className="wrap section">
        <Link data-reveal href={`/resources/${lead.slug}`} className="card group grid overflow-hidden lg:grid-cols-2">
          <Art seed={lead.slug} variant="waves" className="h-72 w-full lg:h-full" />
          <div className="p-8 sm:p-14"><p className="text-xs font-bold uppercase tracking-wider text-race">Start here · {lead.minutes} min</p><h2 className="h2 mt-5 !text-[clamp(2rem,3.8vw,3.4rem)]">{lead.title}</h2><p className="lede mt-6">{lead.sections[0][1]}</p><span className="btn btn-ink mt-8">Read guide <ArrowUpRight size={16} /></span></div>
        </Link>
        <div data-stagger className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((a, i) => (
            <Link key={a.slug} href={`/resources/${a.slug}`} data-tilt className="card group overflow-hidden">
              <Art seed={a.slug} color={['#8d1016', '#8a8789', '#ce1820', '#8a8789', '#ce1820'][i % 5]} variant={['prism', 'nodes', 'tiles', 'orbit'][i % 4]} className="aspect-[16/10] w-full" />
              <div className="p-7"><p className="text-xs font-bold uppercase tracking-wider text-muted">{a.category} · {a.minutes} min</p><h2 className="h3 mt-3">{a.title}</h2></div>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
