import { featuredFirst } from './search';

// Answers the saved and compare views: the listings for some slugs, or a few suggestions.
export function lookup(all, query) {
  const params = new URLSearchParams(query);
  const slugs = (params.get('slugs') || '').split(',').filter(Boolean).slice(0, 100);
  if (!params.has('suggest')) return slugs.map((s) => all.find((l) => l.slug === s)).filter(Boolean);
  const category = params.get('suggest');
  const rest = all.filter((l) => !slugs.includes(l.slug) && (!category || l.category === category || l.featured));
  return featuredFirst(rest).slice(0, 6);
}
