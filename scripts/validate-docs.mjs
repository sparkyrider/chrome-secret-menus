#!/usr/bin/env node

// Check the inline Markdown links and tables used by the guide and its generators.
import {calendarDate} from './release-date.mjs';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {join, posix} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = path => readFileSync(join(root, path), 'utf8');
const files = new Set(['README.md', 'CONTRIBUTING.md', 'LICENSE']);
for (const dir of ['data', 'docs', 'scripts']) {
  for (const entry of readdirSync(join(root, dir), {recursive: true})) {
    files.add(dir + '/' + entry.replaceAll('\\', '/'));
  }
}

const docs = new Map();
const headings = new Map();
for (const path of files) {
  if (!path.endsWith('.md')) continue;
  const text = read(path);
  docs.set(path, text);
  const ids = new Set();
  for (const [, title] of text.matchAll(/^#{1,6} (.+)$/gm)) {
    const base = title.toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replaceAll(' ', '-');
    let id = base;
    for (let i = 1; ids.has(id); i++) id = base + '-' + i;
    ids.add(id);
  }
  headings.set(path, ids);
}

// External links and bookmarks can reference these sections even when the
// Markdown in this repository does not. Captured from GitHub at b76e106.
const publishedSections = {
  'README.md': [
    'chrome-secret-menus',
    'start-with-chromes-own-list',
    'status-terms',
    'high-value-menus',
    'current-diagnostic-pages-by-area',
    'browser-profiles-metrics-and-policy',
    'performance-storage-and-rendering',
    'network-media-and-hardware',
    'apps-accounts-and-content',
    'ai-ml-suggestions-and-experiments',
    'complete-internal-debugging-url-set',
    'special-routes-aliases-and-embedded-surfaces',
    'platform-and-build-differences',
    'removed-renamed-and-easily-misunderstood-pages',
    'command-urls-for-debug',
    'chromium-development-preview',
    'edge-and-brave',
    'verification-and-primary-sources',
  ],
  'CONTRIBUTING.md': [
    'contributing',
    'what-a-useful-change-includes',
    'verification-workflow',
    'safety-rules',
    'snapshot-conventions',
  ],
};
for (const [file, ids] of Object.entries(publishedSections)) {
  for (const id of ids) assert(headings.get(file).has(id), `Broken public section link: ${file}#${id}`);
}

let links = 0;
let photos = 0;
const referenced = new Set();
for (const [path, text] of docs) {
  for (const [, destination] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^[a-z]+:/i.test(destination)) continue;
    const [relative, anchor] = destination.split('#').map(decodeURIComponent);
    const file = relative ? posix.join(posix.dirname(path), relative) : path;
    assert(files.has(file), `${path}: missing ${destination}`);
    assert(!anchor || headings.get(file)?.has(anchor), `${path}: missing heading ${destination}`);
    referenced.add(file);
    links++;
  }
  const lines = text.split('\n').filter(line => line.trim());
  for (const [index, line] of lines.entries()) {
    const images = line.match(/!\[[^\]]+\]\([^)]+\.webp\)/g)?.length ?? 0;
    if (!images) continue;
    const captions = lines[index + 1]?.match(/\*(?:Chrome|Chromium) \d+\. [^*]+\*/g)?.length ?? 0;
    assert.equal(captions, images, `${path}: expected a versioned caption below each screenshot`);
    photos += images;
  }
}
for (const file of files) {
  if (file.endsWith('.webp')) assert(referenced.has(file), `Unlinked screenshot: ${file}`);
}

const guide = docs.get('README.md');
const {releases} = JSON.parse(read('data/releases/desktop-stable.json'));
const latest = releases[0];
const shipped = releases.filter(release => release.status === 'released');
const runtime = shipped.filter(r => files.has(`data/chrome-${r.representativeVersion}-macos-arm64.json`));
const matchedSource = shipped.filter(r => {
  const file = 'data/source/chrome-' + r.milestone + '.json';
  return !runtime.includes(r) && files.has(file) && JSON.parse(read(file)).correspondence === 'release';
});
const snapshot = 'data/chrome-' + latest.representativeVersion + '-macos-arm64.json';
const {counts, webui, internalDebugging, commands, verifiedOn} = JSON.parse(read(snapshot));
const inventory = `**${counts.webui} Chrome URLs** · **${counts.internalDebugging} internal debugging entries** · **${counts.commands} debug commands**`;
assert(guide.split('## Updated Master List\n')[0].includes(inventory),
  'Update the inventory summary above the README master list to match ' + snapshot);
const status = guide.replace(/\s+/g, ' ');
for (const expected of [
  `Verified ${calendarDate(verifiedOn)} · Chrome ${latest.milestone} Stable`, snapshot,
  `Announced ${calendarDate(latest.announcement.date)}`,
  `Chrome 1–${latest.milestone}`, `${shipped.length} shipped milestones`,
  `**${runtime.length} inventories** come from running`,
  `**${matchedSource.length} inventories** come from matching release source`,
  `**${counts.webui} Chrome URLs** (${counts.webuiEnabled} enabled, ${counts.webuiDisabled} disabled)`,
  `**${counts.internalDebugging} internal debugging entries** (${counts.internalDebuggingConfigEnabled} configuration-enabled, ${counts.internalDebuggingConfigDisabled} disabled)`,
  `**${counts.commands} debug commands**`,
]) assert(status.includes(expected), 'README is missing current release information: ' + expected);

const section = name => guide.split('## ' + name + '\n')[1].split('\n## ')[0];
const announcementLine = section('Latest changes').split('\n').find(line => line.includes(latest.announcement.url));
assert(announcementLine?.includes(calendarDate(latest.announcement.date)),
  'Date the latest Stable announcement on the same line as its source');
for (const {milestone, announcement} of releases) {
  if (!announcement) continue;
  const lead = docs.get(`docs/releases/chrome-${milestone}.md`).split('\n## ')[0];
  assert(lead.includes(`[${calendarDate(announcement.date)}](${announcement.url})`),
    `Missing dated announcement at the top of Chrome ${milestone}`);
}
// Readers must be able to look up every current address in the root README.
const master = guide.split('## Updated Master List\n')[1].split('## Complete Internal Debugging URL set')[0];
assert(guide.indexOf('## Updated Master List') < guide.indexOf('## Browse previous Chrome releases'));
const regular = new Map([...master.matchAll(/^\| `([^`]+)` \| ([^|]+) \| (.+) \|$/gm)]
  .map(([, url, status, purpose]) => [url, {status, purpose}]));
for (const [state, urls] of Object.entries(webui)) {
  for (const url of urls) {
    const item = regular.get(url);
    assert(item?.purpose.trim(), `Updated Master List is missing ${url}`);
    assert.equal(item.status === 'Disabled', state === 'disabled', `Incorrect status for ${url}`);
  }
}
for (const [url, {status}] of regular) {
  if (status === 'Disabled') assert(webui.disabled.includes(url), `Unexpected disabled URL ${url}`);
  if (status === 'Enabled') assert(webui.enabled.includes(url), `Unexpected enabled URL ${url}`);
}
const internal = section('Complete Internal Debugging URL set');
const rows = [...internal.matchAll(/^\| `([^`]+)` \| Internal toggle( \+ feature)? \|/gm)];
for (const [state, entries] of Object.entries(internalDebugging)) {
  const listed = rows.filter(row => Boolean(row[2]) === (state === 'disabled')).map(row => row[1]);
  assert.deepEqual(listed.sort(), entries.sort(), 'README internal debugging entries: ' + state);
}
const listed = [...section('Command URLs for Debug').matchAll(/`(chrome:\/\/[^`]+)`/g)].map(row => row[1]);
assert.deepEqual(listed.sort(), commands.sort(), 'README debug commands');
console.log(`Checked the README, ${docs.size} Markdown files, ${links} local links and ${photos} captioned screenshot placements.`);
