export const dynamic = 'force-static';
export default function robots() {
  const base = (process.env.SITE_URL || 'https://aisolutionsmarket.com').replace(/\/$/, '');
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${base}/sitemap.xml` };
}
