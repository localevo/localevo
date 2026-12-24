import assert from 'node:assert/strict';
import { copyFileSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const read = (file) => readFileSync(file, 'utf8');
const site = JSON.parse(read('src/utils/site.json'));
const pages = ['/', ...Object.keys(site.services), site.about];
const routes = [...pages, ...site.policies];
const html = new Map(routes.map((path) => [path, read(join('dist', path, 'index.html'))]));
html.set('/404.html', read('dist/404.html'));
const output = readdirSync('dist', { recursive: true }).map((file) => file.replaceAll('\\', '/'));
assert.deepEqual(
  output.filter((file) => /\.(html|xml)$/.test(file)).sort(),
  [...routes.map((path) => path.slice(1) + 'index.html'), '404.html', 'sitemap.xml'].sort()
);
copyFileSync('LICENSE', 'dist/LICENSE.txt');
const titles = new Set();
const descriptions = new Set();
const sitemap = read('dist/sitemap.xml');
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]), pages.map((p) => site.origin + p));
assert.equal(read('dist/robots.txt').trim().replace(/\r/g, ''), `User-agent: *\nAllow: /\n\nSitemap: ${site.origin}/sitemap.xml`);

for (const [path, source] of html) {
  const url = site.origin + path;
  assert.equal(source.match(/<h1\b/g)?.length, 1, path);
  assert(!/example\.com|astro boilerplate|ixartz|rss\.xml|\/posts\//i.test(source), path);
  for (const [, asset] of source.matchAll(/(?:src|href)="(\/(?:assets\/|_astro\/|favicon\.svg)[^"]*)"/g)) {
    assert(output.includes(asset.slice(1)), asset);
  }
  assert(source.includes(`rel="canonical" href="${url}"`), path);
  assert(source.includes(`property="og:url" content="${url}"`), path);
  assert(source.includes(`name="robots" content="${pages.includes(path) ? 'index' : 'noindex'},follow"`), path);
  titles.add(source.match(/<title>(.+?)<\/title>/)[1]);
  descriptions.add(source.match(/name="description" content="([^"]+)"/)[1]);
  if (path !== '/404.html') {
    const data = JSON.parse(source.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert(data['@graph'].some((item) => item['@id'] === url + '#page'), path);
  }
  for (const [, href] of source.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)) {
    const target = new URL(href, url);
    if (target.origin !== site.origin) continue;
    const dest = html.get(target.pathname);
    assert(dest, path + ' → ' + href);
    if (target.hash) assert(dest.includes(`id="${decodeURIComponent(target.hash.slice(1))}"`), href);
  }
}
assert.equal(titles.size, html.size);
assert.equal(descriptions.size, html.size);

// The six static landing pages can paint the intro without a CSS round trip.
// Keep the full shared stylesheet on legal pages and never prune dynamic classes.
const require = createRequire(import.meta.url);
const postcss = createRequire(require.resolve('tailwindcss/package.json'))('postcss');
const inlineSheets = new Map();
for (const path of pages) {
  const source = html.get(path);
  if (/class="[^"]*\bprose\b/.test(source)) continue;
  const optimized = source.replace(
    /<link rel="stylesheet" href="\/_astro\/([\w.-]+\.css)"\s*\/?>/g,
    (_, name) => {
      if (!inlineSheets.has(name)) {
        const sheet = postcss.parse(read(join('dist/_astro', name)));
        sheet.walkRules((rule) => {
          if (rule.selectors.every((selector) => /^\.prose(?:\b|[-:])/.test(selector))) {
            rule.remove();
          }
        });
        inlineSheets.set(name, sheet.toString());
      }
      return `<style>${inlineSheets.get(name)}</style>`;
    }
  );
  html.set(path, optimized);
  writeFileSync(join('dist', path, 'index.html'), optimized);
}
for (const name of inlineSheets.keys()) {
  if (![...html.values()].some((source) => source.includes(name))) {
    unlinkSync(join('dist/_astro', name));
  }
}

// Astro 4 emits the React runtime even with no hydrated islands.
// Keep it whenever any generated page or another bundle refers to it.
const assets = readdirSync('dist/_astro');
const sources = [...html.values(), ...assets.filter((name) => /\.(js|css)$/.test(name)).map((name) => read(join('dist/_astro', name)))];
for (const name of assets) {
  if (/^client\.[\w-]+\.js$/.test(name) && !sources.some((source) => source.includes(name))) {
    unlinkSync(join('dist/_astro', name));
  }
}
console.log('Localevo: pagini, linkuri, metadate, sitemap și robots verificate.');
