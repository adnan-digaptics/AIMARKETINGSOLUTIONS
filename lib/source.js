// SERVER ONLY. The single place listings come from.
// Set LISTINGS_API_URL (and LISTINGS_API_TOKEN) to read from the admin panel's API;
// without it the built-in demo catalog is used. See .env.example.
import { cache } from 'react';
import { seed, categories, industries, kinds, slugify } from './catalog';
import { pricings } from './data';
import { featuredFirst } from './search';

const TTL = 5 * 60 * 1000;
let memo = { at: 0, items: null };

const demo = () => seed.map(([name, kind, category, description, website, pricing, tags, industry, featured], i) => ({
  id: i + 1, slug: slugify(name), name, kind, category, description, website, pricing, industry,
  tags: tags.split(','), featured: !!featured, sample: !website, image: '', cover: '', created: i,
}));

const text = (v) => (typeof v === 'string' ? v : v?.slug || v?.name || v?.title || '').toString().trim();
const webUrl = (v) => (/^https?:\/\//i.test(text(v)) ? text(v) : '');
const match = (list, v) => list.find((x) => x.slug === slugify(v) || x.name.toLowerCase() === v.toLowerCase())?.slug || slugify(v);

// Change this function if the panel uses different field names.
export function normalize(raw, i) {
  const name = text(raw.name ?? raw.title);
  const kind = slugify(text(raw.kind ?? raw.type)).replace(/^ai-/, '').replace(/ies$/, 'y').replace(/s$/, '');
  const price = text(raw.pricing ?? raw.pricing_model);
  const tags = Array.isArray(raw.tags) ? raw.tags.map(text) : text(raw.tags).split(',');
  return {
    id: raw.id ?? i + 1,
    slug: slugify(text(raw.slug) || name),
    name,
    kind: kinds.includes(kind) ? kind : 'tool',
    category: match(categories, text(raw.category)),
    industry: match(industries, text(raw.industry)),
    description: text(raw.description ?? raw.summary),
    website: webUrl(raw.website ?? raw.url),
    image: webUrl(raw.image ?? raw.logo ?? raw.logo_url),
    cover: webUrl(raw.cover ?? raw.cover_image),
    pricing: pricings.find((p) => p.toLowerCase() === price.toLowerCase()) || price || 'Custom',
    tags: tags.map((t) => t.trim()).filter(Boolean),
    featured: !!raw.featured,
    sample: false,
    created: Date.parse(raw.created_at ?? raw.createdAt ?? '') || i,
  };
}

async function fetchAll(start) {
  const headers = process.env.LISTINGS_API_TOKEN ? { Authorization: `Bearer ${process.env.LISTINGS_API_TOKEN}` } : {};
  const origin = new URL(start).origin;
  const rows = [];
  let url = start;
  for (let page = 0; url && page < 200; page++) {
    const res = await fetch(url, { headers, next: { revalidate: TTL / 1000 }, signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`Listings API returned ${res.status}`);
    const body = await res.json();
    const batch = Array.isArray(body) ? body : body.data ?? body.items ?? body.results ?? body.listings;
    if (!Array.isArray(batch)) throw new Error('Listings API response has no list of items');
    rows.push(...batch);
    const next = body.next ?? body.links?.next ?? body.next_page_url;
    url = next ? new URL(next, url).href : null;
    if (url && new URL(url).origin !== origin) url = null; // never send the token elsewhere
  }
  const seen = new Set();
  return rows.map(normalize).filter((l) => l.name && l.slug && !seen.has(l.slug) && seen.add(l.slug));
}

export const getListings = cache(async () => {
  const url = process.env.LISTINGS_API_URL;
  if (!url) return demo();
  if (memo.items && Date.now() - memo.at < TTL) return memo.items;
  try {
    memo = { at: Date.now(), items: await fetchAll(url) };
  } catch (error) {
    if (!memo.items) throw error;
    console.error(error); // keep serving the last good copy
  }
  return memo.items;
});

export const getBySlug = async (slug) => (await getListings()).find((l) => l.slug === slug);

export { featuredFirst };

// Hand-picked slugs when they exist, otherwise the best of what the panel has.
export async function pick(slugs, fallback = () => true, max = slugs.length) {
  const all = await getListings();
  const found = slugs.map((s) => all.find((l) => l.slug === s)).filter(Boolean);
  return found.length ? found : featuredFirst(all.filter(fallback)).slice(0, max);
}
