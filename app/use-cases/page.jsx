import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CtaBand, PageHero } from '@/components/sections';
import { useCases } from '@/lib/data';

export const metadata = { title: 'Use cases' };

export default function UseCases() {
  return (
    <>
      <PageHero crumbs={[['Use cases']]} eyebrow="Outcome first" title="What do you want to *get done?*" text="Start from the workflow and see the tools and partners that can help." color="#2fbf87" variant="nodes" />
      <section className="wrap section">
        <div data-stagger className="border-t border-ink/15">
          {useCases.map((u, i) => (
            <Link key={u.slug} href={`/use-cases/${u.slug}`} className="group grid gap-4 border-b border-ink/15 py-10 transition-colors hover:bg-white/60 md:grid-cols-[80px_1.2fr_1fr_40px] md:items-center md:px-4">
              <span className="font-serif text-3xl italic text-race">{String(i + 1).padStart(2, '0')}</span>
              <span><span className="text-xs font-bold uppercase tracking-wider text-muted">{u.subtitle}</span><span className="h3 mt-2 block">{u.title}</span></span>
              <span className="text-[15px] leading-relaxed text-muted">{u.summary}</span>
              <ArrowUpRight className="transition-transform group-hover:rotate-45" />
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
