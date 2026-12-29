'use client';
import Link from 'next/link';
import ListingCard from './card';
import { useListings, useSaved } from './store';

export default function SavedView() {
  const { items, ready, clear } = useSaved();
  const found = useListings(items.length ? `slugs=${items.join(',')}` : null);
  const saved = found.items.filter((l) => items.includes(l.slug));
  return (
    <section className="wrap section">
      {!ready || (found.loading && !saved.length) ? <p role="status">Loading your shortlist…</p> : found.error ? <p role="alert">Your shortlist could not be loaded. Refresh to try again.</p> : saved.length ? (
        <>
          <div className="mb-6 flex justify-between gap-4"><p className="text-sm font-bold">{saved.length} saved</p><button type="button" onClick={clear} className="chip">Clear list</button></div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{saved.map((i) => <ListingCard key={i.slug} item={i} />)}</div>
        </>
      ) : (
        <div className=" border border-dashed border-ink/25 px-6 py-24 text-center">
          <h2 className="h3">Your shortlist is empty</h2>
          <p className="lede mx-auto mt-3">Tap the bookmark on any listing and it will wait here.</p>
          <Link href="/explore" className="btn btn-ink mt-6">Explore the marketplace</Link>
        </div>
      )}
    </section>
  );
}
