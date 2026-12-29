import { categoryName, kindLabels } from './data';

export const PER_PAGE = 24;
const filters = ['kind', 'category', 'industry', 'pricing'];

export const featuredFirst = (list) => [...list].sort((a, b) => b.featured - a.featured);

export function searchListings(all, query, per = PER_PAGE) {
  const words = (query.q || '').toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (l, skip) => {
    const hay = `${l.name} ${l.description} ${l.tags.join(' ')} ${categoryName(l.category) || ''} ${kindLabels[l.kind]}`.toLowerCase();
    return words.every((w) => hay.includes(w)) && filters.every((k) => k === skip || !query[k] || l[k] === query[k]);
  };
  const out = all.filter((l) => matches(l));
  if (query.sort === 'name') out.sort((a, b) => a.name.localeCompare(b.name));
  else if (query.sort === 'newest') out.sort((a, b) => b.created - a.created);
  else out.sort((a, b) => b.featured - a.featured || a.created - b.created);

  const kindCounts = {};
  for (const l of all) if (matches(l, 'kind')) kindCounts[l.kind] = (kindCounts[l.kind] || 0) + 1;

  const pages = Math.max(1, Math.ceil(out.length / per));
  const page = Math.min(pages, Math.max(1, parseInt(query.page, 10) || 1));
  return { items: out.slice((page - 1) * per, page * per), total: out.length, pages, page, per, kindCounts };
}
