// Builds the static site for GitHub Pages into ./out-pages
// (PAGES_URL changes the address it is built for).
// Next always builds a static export inside .next, which would break a running
// `npm run dev`. So the build happens in a temporary copy of the project.
import { execSync } from 'node:child_process';
import { cpSync, mkdtempSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const url = (process.env.PAGES_URL || 'https://adnan-digaptics.github.io/AIMARKETINGSOLUTIONS').replace(/\/$/, '');
const out = resolve('out-pages');
const work = mkdtempSync(join(tmpdir(), 'pages-build-'));
const modules = join(work, 'node_modules');
try {
  for (const item of ['app', 'components', 'lib', 'public', 'jsconfig.json', 'next.config.mjs', 'package.json', 'postcss.config.mjs']) cpSync(item, join(work, item), { recursive: true });
  symlinkSync(resolve('node_modules'), modules, 'junction');
  execSync('npx next build', {
    cwd: work,
    stdio: 'inherit',
    env: { ...process.env, NEXT_PUBLIC_STATIC: '1', NEXT_PUBLIC_BASE_PATH: new URL(url).pathname.replace(/\/$/, ''), SITE_URL: url, DIST_DIR: 'export' },
  });
  writeFileSync(join(work, 'export', '.nojekyll'), ''); // GitHub would otherwise drop the _next folder
  rmSync(out, { recursive: true, force: true });
  cpSync(join(work, 'export'), out, { recursive: true });
} finally {
  try { unlinkSync(modules); } catch {} // remove the link first so the real folder is never touched
  rmSync(work, { recursive: true, force: true });
}
