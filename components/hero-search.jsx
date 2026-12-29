'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Search } from 'lucide-react';
import { motionOn } from './motion-pref';

const ideas = ['an AI agent for support calls', 'a video editor for my team', 'help automating lead routing', 'research with cited sources'];

export default function HeroSearch() {
  const router = useRouter();
  const input = useRef(null);
  const [q, setQ] = useState('');
  const [idea, setIdea] = useState(0);
  useEffect(() => {
    const t = !motionOn() ? null : setInterval(() => setIdea((i) => (i + 1) % ideas.length), 2800);
    const key = (e) => {
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) { e.preventDefault(); input.current?.focus(); }
    };
    window.addEventListener('keydown', key);
    return () => { clearInterval(t); window.removeEventListener('keydown', key); };
  }, []);
  return (
    <form role="search" onSubmit={(e) => { e.preventDefault(); router.push(q.trim() ? `/explore?q=${encodeURIComponent(q.trim())}` : '/explore'); }}
      className="flex w-full max-w-xl items-center gap-2  border border-white/15 bg-white/10 p-1.5 pl-5 backdrop-blur-xl transition-colors focus-within:border-race">
      <Search size={19} className="shrink-0 text-fog" />
      <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search AI solutions" placeholder={`Try “${ideas[idea]}”`}
        className="min-w-0 flex-1 bg-transparent py-3 text-[15px] font-medium text-paper outline-none placeholder:text-fog" />
      <button type="submit" className="btn btn-race !px-4 sm:!px-6"><span className="max-sm:sr-only">Search</span><ArrowRight size={17} /></button>
    </form>
  );
}
