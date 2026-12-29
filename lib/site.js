// STATIC is set for hosts that only serve files (GitHub Pages): see npm run build:pages.
export const STATIC = process.env.NEXT_PUBLIC_STATIC === '1';
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
