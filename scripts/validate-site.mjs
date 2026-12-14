#!/usr/bin/env node
// Test the deployed HTML (including project subpaths), independently of Markdown links.
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {parse} from 'parse5';
import {base, origin, github, repo, route} from './site-layout.mjs';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const read = file => readFileSync(file, 'utf8');
const list = folder => readdirSync(folder, {recursive:true}).map(f => f.replaceAll('\\','/'));
const output = '_site' + base;
const assets = new Set(list(output).map(file => base + file));
const sitemap = [...read(output + 'sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.equal(new Set(sitemap).size, sitemap.length, 'Duplicate sitemap entries');
const pages = new Map();
const navigation = new Map();
const links = [];
const titles = new Set();
const indexable = [];
const md = ['README.md','CONTRIBUTING.md', ...list('docs').filter(f => f.endsWith('.md')).map(f => 'docs/'+f)];
let pictures = 0;
let captions = 0;
for (const file of md) {
  const path = route(file);
  const ids = new Set();
  pages.set(path, ids);
  const meta = {};
  const refs = new Set();
  const starBadges = [];
  let title, schema, count = 0;
  const errors = [];
  const doc = parse(read('_site'+path+'index.html'), {onParseError: e => errors.push(e.code)});
  assert.deepEqual(errors, [], file);
  function walk(node) {
    const tag = node.tagName;
    const attr = Object.fromEntries((node.attrs ?? []).map(a => [a.name,a.value]));
    if (attr.id) {
      assert(!ids.has(attr.id), path + ' duplicate ID ' + attr.id);
      ids.add(attr.id);
    }
    if (tag === 'meta') meta[attr.name ?? attr.property] = attr.content;
    if (tag === 'title') title = node.childNodes[0].value;
    if (tag === 'h1') count++;
    if (tag === 'a' && attr.class === 'stars') {
      assert.equal(attr.href, repo, file);
      const image = node.childNodes.find(child => child.tagName === 'img');
      assert.equal(image?.attrs.find(a => a.name === 'src')?.value,
        'https://img.shields.io/github/stars/sparkyrider/chrome-secret-menus?style=social', file);
      starBadges.push(node.parentNode.attrs.find(a => a.name === 'class')?.value);
    }
    if (tag === 'link' && attr.rel === 'canonical') meta.canonical = attr.href;
    if (tag === 'script' && attr.type === 'application/ld+json') schema = JSON.parse(node.childNodes[0].value);
    if (tag === 'em' && /^(Chrome|Chromium) \d+\./.test(node.childNodes[0]?.value)) captions++;
    if (tag === 'img' && attr.src.endsWith('.webp')) {
      assert(attr.alt?.trim(), 'Missing screenshot description in ' + path);
      assert(Number(attr.width) > 0 && Number(attr.height) > 0, 'Missing screenshot dimensions in ' + path);
      pictures++;
    }
    for (const url of [attr.src, attr.href, attr['data-index']].filter(Boolean)) {
      assert(/^(https:\/\/|#|\/chrome-secret-menus\/)/.test(url), 'Unexpected URL ' + url);
      refs.add(url);
      if (!url.startsWith('https:')) links.push([path,url]);
    }
    for (const child of node.childNodes ?? []) walk(child);
  }
  walk(doc);
  navigation.set(path, [...refs].map(url => url.split('#')[0])
    .filter(url => url.startsWith(base) && url.endsWith('/')));
  assert.equal(count,1,file);
  const expectedBadges = ['wrap mast'];
  if (path === base) expectedBadges.push('project-meta');
  if (file !== 'docs/about.md') {
    const articleEnd = /^docs\/(guides|urls)\/(?!README\.md$)/.test(file) || file === 'docs/screenshots/visual-changes.md';
    expectedBadges.push(articleEnd ? 'star-invite' : 'wrap');
  }
  assert.deepEqual(starBadges, expectedBadges, file + ' has a missing or misplaced GitHub badge');
  assert(title && !titles.has(title), path + ' duplicate title ' + title);
  titles.add(title);
  assert.equal(meta.canonical, origin+path, file);
  assert.equal(meta['og:url'], meta.canonical, file);
  assert.equal(meta['og:title'], title, file);
  assert(meta.description?.length > 20, file + ' needs a summary');
  assert.equal(meta.author,'sparkyrider');
  const verification = process.env.GOOGLE_SITE_VERIFICATION;
  assert.equal(meta['google-site-verification'], path === base && verification ? verification : undefined, file);
  assert.equal(schema.author.url,github);
  assert.equal(schema.url,meta.canonical);
  assert(refs.has(github) && refs.has(repo) && refs.has(repo+'/issues/new') &&
    refs.has(repo+'/blob/main/'+file), file + ' missing author or project links');
  if (meta.robots.startsWith('index,')) indexable.push(meta.canonical);
}
const homeLinks = new Set(navigation.get(base));
for (const {milestone} of JSON.parse(read('data/releases/desktop-stable.json')).releases) {
  assert(homeLinks.has(route(`docs/releases/chrome-${milestone}.md`)), 'Missing home link for Chrome ' + milestone);
}
assert.deepEqual(sitemap.sort(),indexable.sort());
// Search results and sitemap entries are not a substitute for links in static HTML.
const reachable = new Set([base]);
for (const path of reachable) {
  for (const next of navigation.get(path) ?? []) reachable.add(next);
}
assert.deepEqual([...pages.keys()].filter(path => !reachable.has(path)), [], 'Unlinked site pages');
for (const file of ['README.md','docs/urls/README.md','docs/guides/README.md','docs/screenshots/visual-changes.md','docs/about.md']) {
  assert(sitemap.includes(origin + route(file)), 'Missing from sitemap ' + file);
}
const search = JSON.parse(read(output+'search.json'));
for (const {href,label} of search) {
  assert(label.trim() && href.startsWith(base), 'Bad search record ' + label);
  links.push([base,href]);
}
for (const {url} of JSON.parse(read('data/releases/url-history.json')).urls) {
  assert(search.some(entry => entry.label === url),'Missing address in search ' + url);
}
for (const [from, href] of links) {
  const [page,hash] = href.split('#');
  const path = page || from;
  assert(pages.has(path) || (!path.endsWith('/') && assets.has(path)), from + ' links to missing ' + href);
  assert(!hash || pages.get(path)?.has(decodeURIComponent(hash)), from + ' missing anchor ' + href);
}
const expected = md.reduce((n,file) => n + (read(file).match(/!\[[^\]]+\]\([^)]+\.webp\)/g) ?? []).length,0);
assert.equal(pictures,expected,'Dropped one or more screenshots');
assert.equal(captions,pictures,'Missing rendered photo captions');
console.log(`Checked ${pages.size} HTML pages, ${links.length} local references and ${pictures} captioned screenshots.`);
