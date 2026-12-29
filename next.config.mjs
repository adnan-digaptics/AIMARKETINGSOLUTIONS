// NEXT_PUBLIC_STATIC=1 builds plain files into the dist folder, for GitHub Pages.
const staticSite = process.env.NEXT_PUBLIC_STATIC === '1';

const config = {
  poweredByHeader: false,
  distDir: process.env.DIST_DIR || '.next',
  // route.server.js files need a server, so the static build leaves them out.
  pageExtensions: staticSite ? ['jsx', 'js'] : ['jsx', 'js', 'server.js'],
  ...(staticSite && { output: 'export', trailingSlash: true, basePath: process.env.NEXT_PUBLIC_BASE_PATH || '' }),
};
export default config;
