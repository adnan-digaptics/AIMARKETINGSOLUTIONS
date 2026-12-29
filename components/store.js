'use client';
import { useCallback, useEffect, useState } from 'react';
import { BASE, STATIC } from '@/lib/site';
import { lookup } from '@/lib/suggest';

// Saved and compare lists live in the visitor's browser (there is no backend).
export function useList(key, max = 100) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  const read = useCallback(() => {
    try { const v = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(v) ? v.filter((x) => typeof x === 'string').slice(0, max) : []; } catch { return []; }
  }, [key, max]);
  useEffect(() => {
    const sync = () => { setItems(read()); setReady(true); };
    sync();
    window.addEventListener(key, sync);
    window.addEventListener('storage', sync);
    return () => { window.removeEventListener(key, sync); window.removeEventListener('storage', sync); };
  }, [key, read]);
  const write = (next) => {
    try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
    window.dispatchEvent(new Event(key));
  };
  const toggle = (v) => {
    const cur = read();
    if (cur.includes(v)) write(cur.filter((x) => x !== v));
    else if (cur.length < max) write([...cur, v]);
    else return false;
    return true;
  };
  return { items, ready, toggle, clear: () => write([]) };
}
export const useSaved = () => useList('asm-saved');
export const useCompare = () => useList('asm-compare', 4);

// Looks up full listings for the slugs kept in the browser.
export function useListings(query) {
  const [state, setState] = useState({ items: [], loading: true, error: false });
  useEffect(() => {
    if (query === null) return setState({ items: [], loading: false, error: false });
    const stop = new AbortController();
    fetch(STATIC ? `${BASE}/listings.json` : `/api/listings?${query}`, { signal: stop.signal })
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((data) => (STATIC ? lookup(data, query) : data))
      .then((items) => setState({ items, loading: false, error: false }))
      .catch((e) => { if (e.name !== 'AbortError') setState({ items: [], loading: false, error: true }); });
    return () => stop.abort();
  }, [query]);
  return state;
}
