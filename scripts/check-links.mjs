// Runs after `astro build`: fails if a page in dist/ links to a page, file or #anchor that doesn't exist.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const pages = readdirSync('dist', { recursive: true }).map(String).filter((f) => f.endsWith('.html'));
const html = new Map(pages.map((f) => [join('dist', f), readFileSync(join('dist', f), 'utf8')]));
const broken = new Set();

for (const [file, text] of html) {
  for (const [, , link] of text.matchAll(/\s(href|src|data-href)="([^"]+)"/g)) {
    if (!/^(\/(?!\/)|#)/.test(link)) continue; // other sites, mailto: and tel:
    const [path, hash] = link.split('#');
    let target = path ? join('dist', decodeURI(path.split('?')[0])) : file;
    if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
    if (!existsSync(target)) broken.add(`${file}: ${link}`);
    else if (hash && !html.get(target)?.includes(`id="${hash}"`)) broken.add(`${file}: ${link} (no such anchor)`);
  }
}
if (broken.size) {
  console.error(`Broken links:\n${[...broken].join('\n')}`);
  process.exit(1);
}
console.log(`Links checked on ${html.size} pages: none broken.`);
