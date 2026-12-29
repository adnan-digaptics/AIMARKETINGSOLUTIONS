import { articles, categories, collections, industries, kindRoutes, useCases } from '@/lib/data';
import { getListings } from '@/lib/source';
export const dynamic = 'force-static';
export default async function sitemap() {
  const listings = await getListings();
  const base = (process.env.SITE_URL || 'https://aisolutionsmarket.com').replace(/\/$/, '');
  return [
    '', '/explore', '/featured', '/categories', '/industries', '/collections', '/use-cases', '/resources', '/compare', '/providers', '/pricing', '/about', '/contact', '/request', '/submit', '/faq', '/privacy', '/terms',
    ...Object.values(kindRoutes),
    ...categories.map((c) => `/categories/${c.slug}`), ...industries.map((i) => `/industries/${i.slug}`), ...collections.map((c) => `/collections/${c.slug}`),
    ...useCases.map((u) => `/use-cases/${u.slug}`), ...articles.map((a) => `/resources/${a.slug}`), ...listings.map((l) => `/solutions/${l.slug}`),
  ].map((p) => ({ url: base + p }));
}
