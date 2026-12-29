'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Bookmark, GitCompareArrows, Search } from 'lucide-react';
import Brand from './brand';
import { useCompare, useSaved } from './store';

const menus = [
  { label: 'Marketplace', links: [['Explore everything', '/explore'], ['AI tools', '/tools'], ['AI agents', '/agents'], ['Agencies', '/agencies'], ['Experts', '/experts'], ['Automations', '/automations'], ['Courses', '/courses'], ['Jobs', '/jobs']] },
  { label: 'Solutions', links: [['Featured', '/featured'], ['Categories', '/categories'], ['Industries', '/industries'], ['AI stacks', '/collections'], ['Use cases', '/use-cases'], ['Compare', '/compare']] },
  { label: 'Company', links: [['Resources', '/resources'], ['For providers', '/providers'], ['Pricing', '/pricing'], ['About', '/about'], ['Help & FAQ', '/faq'], ['Contact', '/contact'], ['Sign in', '/sign-in']] },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const saved = useSaved().items.length;
  const compare = useCompare().items.length;

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('scroll', onScroll); document.removeEventListener('keydown', onKey); };
  }, []);
  useEffect(() => { document.documentElement.style.overflow = open ? 'hidden' : ''; return () => { document.documentElement.style.overflow = ''; }; }, [open]);

  const box = 'relative flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2 border border-white/15 bg-ink/80 px-3 text-[11px] font-extrabold uppercase tracking-[0.18em] backdrop-blur transition-colors hover:bg-paper hover:text-ink';
  const badge = 'absolute -right-1 -top-1 grid size-4 place-items-center bg-race text-[10px] text-white';

  return (
    <header className="fixed inset-x-0 top-0 z-50 text-paper">
      <div className={`relative z-20 flex items-center justify-between gap-3 px-4 py-3 transition-colors duration-300 sm:px-8 ${solid && !open ? 'bg-ink/90 backdrop-blur' : ''}`}>
        <Brand />
        <div className="flex items-center gap-2">
          <Link href="/explore" className={box} aria-label="Search the marketplace"><Search size={17} /></Link>
          <Link href="/saved" className={`${box} max-sm:hidden`} aria-label={`Saved solutions (${saved})`}><Bookmark size={17} />{saved > 0 && <span className={badge}>{saved}</span>}</Link>
          <Link href="/compare" className={`${box} max-sm:hidden`} aria-label={`Comparison (${compare})`}><GitCompareArrows size={17} />{compare > 0 && <span className={badge}>{compare}</span>}</Link>
          <Link href="/submit" className={`${box} !bg-paper !px-5 !text-ink hover:!bg-race hover:!text-white max-lg:hidden`}>List your AI</Link>
          <button type="button" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)} className="grid size-11 cursor-pointer place-content-center gap-1.5 bg-race">
            <span className={`block h-0.5 w-5 bg-white transition-transform duration-300 ${open ? 'translate-y-1 rotate-45' : ''}`} />
            <span className={`block h-0.5 w-5 bg-white transition-transform duration-300 ${open ? '-translate-y-1 -rotate-45' : ''}`} />
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Main" data-lenis-prevent className="fixed inset-x-0 top-0 z-10 h-dvh overflow-y-auto bg-ink px-5 pb-16 pt-24 sm:px-8">
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
            {menus.map((m, column) => (
              <div key={m.label}>
                <p className="eyebrow text-race">{m.label}</p>
                <ul className="mt-5 border-t border-white/10">
                  {m.links.map(([label, href], i) => (
                    <li key={href} className="pop-in border-b border-white/10" style={{ animationDelay: `${column * 90 + i * 45}ms` }}>
                      <Link href={href} onClick={() => setOpen(false)} className="group flex items-center justify-between py-3 font-display text-lg transition-[padding,color] hover:pl-3 hover:text-race sm:text-xl">
                        {label}<ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
