import Link from 'next/link';

export default function Brand() {
  return (
    <Link href="/" className="block shrink-0 text-paper" aria-label="AI Solutions Market, home">
      <span className="block font-display text-2xl leading-none">AI<span className="text-race">//</span></span>
      <span className="mt-1 block font-display text-[9px] leading-none tracking-[0.06em]">Solutions</span>
      <span className="mt-0.5 inline-block bg-race px-1 py-0.5 font-display text-[9px] leading-none tracking-[0.06em] text-white">Market</span>
    </Link>
  );
}
