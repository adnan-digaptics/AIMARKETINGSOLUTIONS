// Builds the static site for GitHub Pages into ./out-pages
// (PAGES_URL changes the address it is built for).
import { execSync } from 'node:child_process';
import { rmSync, writeFileSync } from 'node:fs';

const url = (process.env.PAGES_URL || 'https://adnan-digaptics.github.io/AIMARKETINGSOLUTIONS').replace(/\/$/, '');
const out = 'out-pages';
rmSync(out, { recursive: true, force: true });
execSync('npx next build', {
  stdio: 'inherit',
  env: { ...process.env, NEXT_PUBLIC_STATIC: '1', NEXT_PUBLIC_BASE_PATH: new URL(url).pathname.replace(/\/$/, ''), SITE_URL: url, DIST_DIR: out },
});
writeFileSync(`${out}/.nojekyll`, ''); // GitHub would otherwise drop the _next folder
