#!/usr/bin/env node

import {createHash} from 'node:crypto';
import {mkdir, readFile, readdir, unlink, writeFile} from 'node:fs/promises';
import {dirname, join, relative} from 'node:path';
import {fileURLToPath} from 'node:url';

const repository = fileURLToPath(new URL('..', import.meta.url));
const check = process.argv.includes('--check');
const readJson = async path => JSON.parse(await readFile(join(repository, path), 'utf8'));
const {pages} = await readJson('data/screenshots/pages.json');
const review = await readJson('data/screenshots/changes.json');
const display = await readJson('data/screenshots/views.json');
const {releases} = await readJson('data/releases/desktop-stable.json');
const availability = await readJson('data/screenshots/availability.json');
const {urls: urlHistory} = await readJson('data/releases/url-history.json');
const manifests = (await readdir(join(repository, 'data/screenshots')))
  .filter(name => /^(chrome-for-testing|chromium)-.+\.json$/.test(name));
const root = 'docs/screenshots';
const shaPattern = /^[0-9a-f]{64}$/;
const productNames = {'chrome-for-testing': 'Chrome for Testing', chromium: 'Chromium'};
const statuses = {
  captured: 'Screenshot',
  unlisted: 'Outside the visible index',
  unavailable: 'Could not open in this profile',
  empty: 'No usable visible page content',
  gated: 'Unavailable with the tested debugging state',
  'needs-redaction': 'Needs a redacted screenshot',
  'fixture-needed': 'Needs an isolated device or profile fixture',
  'capture-error': 'Capture failed',
  'debug-command': 'Listed debug command',
  'browser-exited': 'Browser closed before capture',
};
const routes = new Map(pages.map(page => [page.id, page]));
const byMilestone = new Map(releases.map(release => [release.milestone, release]));
const byRoute = new Map(pages.map(page => [page.id, []]));
const captures = [];
const assetChecks = new Map();
const files = new Map();

function assert(value, message) {
  if (!value) throw new Error(message);
}

function code(value) {
  return `\`${value}\``;
}

function link(label, path) {
  return `[${label}](${path})`;
}

function from(path, destination) {
  return relative(dirname(path), destination).replaceAll('\\', '/');
}

function capturePath(id) {
  return `${root}/builds/${id}.md`;
}

function routePath(id) {
  return `${root}/pages/${id}.md`;
}

function assetPath(sha) {
  return `${root}/images/${sha.slice(0, 2)}/${sha}.webp`;
}

function viewPath(id) {
  return `${root}/views/${id}.webp`;
}

function table(headers, rows) {
  return [
    `| ${headers.join(' | ')} |`,
    `| ${headers.map(() => '---').join(' | ')} |`,
    ...rows.map(row => `| ${row.join(' | ')} |`),
    '',
  ];
}

function versionParts(version) {
  return version.split('.').map(Number);
}

function newestFirst(left, right) {
  const difference = right.milestone - left.milestone;
  if (difference) return difference;
  if (left.isIndexed !== right.isIndexed) return Number(right.isIndexed) - Number(left.isIndexed);
  const leftVersion = versionParts(left.version);
  const rightVersion = versionParts(right.version);
  const index = leftVersion.findIndex((part, i) => part !== rightVersion[i]);
  return index === -1 ? left.id.localeCompare(right.id, 'en') : rightVersion[index] - leftVersion[index];
}

async function validateWebp(asset, width, height, sha) {
  const file = await readFile(join(repository, asset));
  assert(!sha || createHash('sha256').update(file).digest('hex') === sha, `Hash mismatch for ${asset}`);
  assert(file.length >= 350 && file.toString('ascii', 0, 4) === 'RIFF' &&
    file.toString('ascii', 8, 16) === 'WEBPVP8L' && file[20] === 0x2f,
  `Expected lossless WebP for ${asset}`);
  const packed = file.readUInt32LE(21);
  assert((packed & 0x3fff) + 1 === width && ((packed >>> 14) & 0x3fff) + 1 === height,
    `Dimensions do not match for ${asset}`);
  return [width, height];
}

assert(routes.size === pages.length, 'Repeated screenshot route');
assert(manifests.length, 'Missing screenshot captures');
assert(review.schemaVersion === 1 && Array.isArray(review.changes), 'Invalid visual change catalog');
for (const name of manifests) {
  const capture = await readJson(`data/screenshots/${name}`);
  const release = byMilestone.get(capture.milestone);
  assert(capture.schemaVersion === 1 && capture.id === name.slice(0, -5), `Invalid manifest ${name}`);
  assert(release?.status === 'released' && /^\d+\.\d+\.\d+\.\d+$/.test(capture.version) &&
    Number(capture.version.split('.')[0]) === capture.milestone, `Invalid milestone in ${name}`);
  const targeted = capture.selection === 'targeted';
  assert(Object.hasOwn(productNames, capture.family) && /^[0-9a-f]{40}$/.test(capture.chromiumRevision) &&
    /^\d{4}-\d{2}-\d{2}$/.test(capture.capturedOn) && capture.width === 960 &&
    (capture.viewportHeight === 640 || targeted && Number.isInteger(capture.viewportHeight) && capture.viewportHeight > 0) &&
    ['macOS', 'Linux', 'Windows'].includes(capture.platform) && ['arm64', 'x64', 'ia32'].includes(capture.architecture) &&
    typeof capture.osKernelRelease === 'string', `Incomplete capture environment in ${name}`);
  assert(capture.family === 'chromium'
    ? /^https:\/\/storage\.googleapis\.com\/chromium-browser-snapshots\/(Mac_Arm|Mac|Linux_x64|Win_x64)\/\d+\/chrome-(mac|linux|win)\.zip$/.test(capture.source)
    : capture.source.startsWith(`https://storage.googleapis.com/chrome-for-testing-public/${capture.version}/`),
  `Invalid binary source in ${name}`);
  const indexedVersion = release.representativeVersion;
  capture.isIndexed = capture.family === 'chrome-for-testing' && capture.version === indexedVersion;
  capture.indexedVersion = indexedVersion;
  capture.mode = capture.family === 'chromium' ? 'Archived Chromium' : capture.isIndexed ? 'Indexed build' : 'Patch build';
  const ids = new Set(capture.pages.map(item => item.page));
  const expected = pages.filter(page => targeted ? ids.has(page.id) : capture.selection === 'all' || page.feature);
  assert(['all', 'featured', 'targeted'].includes(capture.selection) && ids.size === expected.length &&
    ids.size === capture.pages.length && expected.every(page => ids.has(page.id)), `Incomplete route inventory in ${name}`);
  assert(capture.pages.some(item => (targeted || item.page === 'chrome-urls') && item.status === 'captured'),
    `Missing screenshot evidence in ${name}`);

  if (capture.isIndexed && capture.platform === 'macOS' && capture.architecture === 'arm64') {
    const snapshot = await readJson(`data/chrome-${capture.version}-macos-arm64.json`).catch(error => {
      if (error.code === 'ENOENT') return null;
      throw error;
    });
    assert(!snapshot || snapshot.capture.chromiumRevision === capture.chromiumRevision,
      `Screenshot build revision differs from runtime snapshot in ${name}`);
  }
  for (const observation of capture.pages) {
    const route = routes.get(observation.page);
    assert(route && Object.hasOwn(statuses, observation.status), `Unknown route or result in ${name}`);
    if (observation.status !== 'captured') {
      assert(!observation.image, `Unexpected screenshot for an uncaptured page in ${name}`);
      continue;
    }
    assert(shaPattern.test(observation.image) && observation.resolvedUrl.startsWith('chrome://') &&
      typeof observation.debugEnabled === 'boolean', `Invalid screenshot entry in ${name}`);
    if (route.debugState) {
      assert((route.debugState === 'on') === observation.debugEnabled, `Unexpected debugging state in ${name}`);
    }
    const fullHeight = route.height ?? capture.viewportHeight;
    // A privacy crop is permanent. Only the visible part belongs in Git.
    const clip = observation.clip ?? [0, 0, capture.width, fullHeight];
    const [x, y, width, height] = clip;
    assert(clip.length === 4 && clip.every(Number.isInteger) && x >= 0 && y >= 0 &&
      width > 0 && height > 0 && x + width <= capture.width && y + height <= fullHeight,
    `Invalid screenshot clip in ${name} / ${route.id}`);
    assert(route.id !== 'settings-downloads' || height < fullHeight,
      `Download settings must exclude the local folder in ${name}`);
    if (!assetChecks.has(observation.image)) {
      assetChecks.set(observation.image, validateWebp(assetPath(observation.image), width, height, observation.image));
    } else {
      const [storedWidth, storedHeight] = await assetChecks.get(observation.image);
      assert(width === storedWidth && height === storedHeight, `Conflicting dimensions for ${observation.image}`);
    }
    byRoute.get(observation.page).push({capture, observation});
  }
  captures.push(capture);
}
await Promise.all(assetChecks.values());
// A leftover original would still be public even without a Markdown link.
const imageDirectory = join(repository, root, 'images');
for (const entry of await readdir(imageDirectory, {recursive: true, withFileTypes: true})) {
  if (entry.isDirectory()) continue;
  const sha = entry.name.slice(0, -5);
  assert(shaPattern.test(sha) && assetChecks.has(sha) &&
    join(entry.parentPath, entry.name) === join(repository, assetPath(sha)),
  `Unexpected file in screenshot archive: ${entry.name}`);
}
assert(display.schemaVersion === 1 && Array.isArray(display.views), 'Invalid screenshot view catalog');
const views = new Map(display.views.map(view => [view.id, view]));
assert(views.size === display.views.length, 'Duplicate screenshot view');

function within(box, bounds) {
  return Array.isArray(box) && box.length === 4 && box.every(Number.isInteger) &&
    box[0] >= bounds[0] && box[1] >= bounds[1] && box[2] <= bounds[2] && box[3] <= bounds[3] &&
    box[0] < box[2] && box[1] < box[3];
}

await Promise.all(display.views.map(async view => {
  const source = assetChecks.get(view.image);
  assert(/^[a-z0-9-]+$/.test(view.id) && source, `Invalid source for screenshot view ${view.id}`);
  const [width, height] = await source;
  const marks = [...(view.boxes ?? []), ...(view.callout ? [view.callout.elem] : [])];
  assert(within(view.crop, [0, 0, width, height]) && marks.every(box => within(box, view.crop)),
    `Invalid crop or mark for screenshot view ${view.id}`);
  const [left, top, right, bottom] = view.crop;
  await validateWebp(viewPath(view.id), right - left, bottom - top);
}));
captures.sort(newestFirst);
for (const evidence of byRoute.values()) {
  evidence.sort((left, right) => newestFirst(left.capture, right.capture));
}

const buildsByMilestone = new Map();
for (const capture of captures) {
  if (!buildsByMilestone.has(capture.milestone)) buildsByMilestone.set(capture.milestone, []);
  buildsByMilestone.get(capture.milestone).push(capture);
}

function platform(capture) {
  return `${capture.platform} ${capture.architecture}`;
}

function captureContext({capture, observation}) {
  return [capture.family, platform(capture), capture.osKernelRelease, capture.environment,
    capture.width, capture.viewportHeight, Boolean(observation.softwareRendering), observation.debugEnabled];
}

function buildLink(capture, path) {
  return link(code(capture.version), from(path, capturePath(capture.id)));
}

function observedAddress(page, observation) {
  const clean = url => url.replace(/\/$/, '');
  if (page.section || clean(page.url) === clean(observation.resolvedUrl)) return 'Requested address';
  return code(observation.resolvedUrl);
}

function buildEvidence(capture) {
  return [
    productNames[capture.family],
    code(capture.version),
    platform(capture),
    `captured ${capture.capturedOn}`,
    link('Chromium revision', `https://chromium.googlesource.com/chromium/src/+/${capture.chromiumRevision}`),
    link('Official binary', capture.source),
  ].join(' · ');
}

const coveragePath = `${root}/coverage.md`;
const galleryPath = `${root}/README.md`;
const routeCoveragePath = `${root}/url-coverage.md`;
const changesPath = `${root}/visual-changes.md`;
const captureById = new Map(captures.map(capture => [capture.id, capture]));

function changeEvidence({build, page, image: expectedImage, caption, view: viewId}) {
  const capture = captureById.get(build);
  const observation = capture?.pages.find(item => item.page === page);
  assert(observation?.status === 'captured' && observation.image === expectedImage,
    `Recheck visual change evidence for ${build} / ${page}`);
  const view = views.get(viewId);
  assert(!viewId || view?.image === expectedImage, `Invalid screenshot view for ${build} / ${page}`);
  assert(typeof caption === 'string' && caption.trim() && !/[|\r\n]/.test(caption),
    `Missing or invalid photo description for ${build} / ${page}`);
  return {capture, observation, caption, view};
}

const visualChanges = review.changes.map(change => {
  assert(change.id === change.title.toLowerCase().replaceAll(' ', '-') &&
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(change.id), `Invalid visual change heading ${change.title}`);
  const after = changeEvidence(change.after);
  const before = change.before && changeEvidence(change.before);
  if (before) {
    assert(change.before.page === change.after.page && before.capture.milestone < after.capture.milestone &&
      before.observation.image !== after.observation.image &&
      JSON.stringify(captureContext(before)) === JSON.stringify(captureContext(after)),
    `Incomparable visual change evidence for ${change.title}`);
  } else {
    assert(byMilestone.get(change.previousMilestone)?.status === 'released' &&
      change.previousMilestone < after.capture.milestone, `Missing earlier inventory for ${change.title}`);
  }
  return {...change, before, after, page: routes.get(change.after.page)};
}).sort((left, right) => newestFirst(left.after.capture, right.after.capture));
assert(new Set(visualChanges.map(change => change.id)).size === visualChanges.length, 'Duplicate visual change title');

function changeLinks(changed, path) {
  return changed.map(change => `- ${link(change.title, `${from(path, changesPath)}#${change.id}`)}`);
}

function screenshotFigure({capture, observation, caption, view}, page, path) {
  const original = from(path, assetPath(observation.image));
  const alt = `${page.title} in ${productNames[capture.family]} ${capture.version}`;
  const product = capture.family === 'chromium' ? 'Chromium' : 'Chrome';
  const description = caption ?? observation.caption ?? `${page.title} at ${code(observation.resolvedUrl)}${
    observation.debugEnabled ? ' with internal debugging enabled' : ''}.`;
  return {
    image: `![${alt}](${view ? from(path, viewPath(view.id)) : original})`,
    caption: `*${product} ${capture.milestone}. ${description}*${view ? ` · ${link('Original capture', original)}` : ''}`,
  };
}

function changeImages(change, path) {
  const after = screenshotFigure(change.after, change.page, path);
  const newer = buildLink(change.after.capture, path);
  if (!change.before) {
    const release = link(`Chrome ${change.previousMilestone} URL inventory`,
      from(path, `docs/releases/chrome-${change.previousMilestone}.md`) + '#url-inventory');
    return [`Earlier evidence in the ${release}. Screenshot from ${newer}.`, '', after.image, '', after.caption, ''];
  }
  const before = screenshotFigure(change.before, change.page, path);
  return table([`Earlier build ${buildLink(change.before.capture, path)}`, `Later build ${newer}`],
    [[before.image, after.image], [before.caption, after.caption]]);
}

files.set(changesPath, [
  '# What changed in Chrome’s internal pages', '',
  '[Screenshot gallery](README.md) · [Milestone coverage](coverage.md) · [Release archive](../README.md)', '',
  'These comparisons show visible controls, labels, and diagnostic sections. Crops focus on the changed area, and orange marks point to details that are easy to miss. Each original capture is linked beneath its image. Comparisons use the same product, platform, and debugging state. Graphics status and tab rows describe the capture environment.', '',
  ...visualChanges.flatMap(change => [
    `## ${change.title}`, '',
    change.description, '',
    ...changeImages(change, changesPath),
    `Page timeline · ${link(change.page.title, from(changesPath, routePath(change.page.id)))}`, '',
  ]),
].join('\n'));

const testingVersions = availability.chromeForTesting.matchingDesktopStableVersions;
const testedExactVersions = new Set(captures.filter(capture => capture.family === 'chrome-for-testing')
  .map(capture => capture.version));
const matchingCount = Object.values(testingVersions).flat().length;
const testedMatchCount = Object.values(testingVersions).flat().filter(version => testedExactVersions.has(version)).length;
const desktopVersions = new Set(releases.flatMap(release => release.builds?.map(build => build.version) ?? []));
const coveredMilestones = new Set(captures.map(capture => capture.milestone));
const testingMilestones = new Set(captures.filter(c => c.family === 'chrome-for-testing').map(c => c.milestone));
for (const [milestone, versions] of Object.entries(testingVersions)) {
  assert(versions.length === new Set(versions).size &&
    versions.every(v => v.startsWith(milestone + '.') && desktopVersions.has(v)),
  `Invalid download matches for Chrome ${milestone}`);
}
const coverage = [
  '# Screenshot coverage by milestone', '',
  `Screenshots cover **${coveredMilestones.size} of ${releases.filter(r => r.status === 'released').length} shipped desktop milestones**. Chrome for Testing covers ${testingMilestones.size} milestones. The other ${coveredMilestones.size - testingMilestones.size} have same-era Chromium screenshots. Those show Chromium's interface and cannot establish exactly what shipped in Google Chrome.`, '',
  `Of ${desktopVersions.size.toLocaleString('en-US')} distinct desktop versions in the archive, ${matchingCount} matched a Chrome for Testing Mac arm64 download on ${availability.chromeForTesting.checkedOn}. We have screenshots for ${testedMatchCount} of those versions. The build pages list the capture platform, any Linux fallback, and which pages could be captured. ${link('Download availability data', '../../data/screenshots/availability.json')} · ${link('Official Chrome for Testing catalog', availability.chromeForTesting.source)}.`, '',
  'The indexed build is the version selected for the release inventory. A matching screenshot may come from a different operating system. Some builds cover only selected pages.', '',
  `[Screenshot gallery](README.md) · [Release archive](../README.md)`, '',
  ...table(['Milestone', 'Indexed Chrome version', 'Matching test versions', 'Screenshot builds'], releases.map(release => [
    link(`Chrome ${release.milestone}`, `../releases/chrome-${release.milestone}.md`),
    release.representativeVersion ? code(release.representativeVersion) : 'Skipped',
    testingVersions[release.milestone]?.length ?? '—',
    (buildsByMilestone.get(release.milestone) ?? []).map(capture =>
      `${buildLink(capture, coveragePath)} (${capture.mode}, ${platform(capture)})`).join(' · ') ||
      (release.representativeVersion ? 'Source inventory' : '—'),
  ])),
];
files.set(coveragePath, coverage.join('\n'));

const eligibleRoutes = pages.filter(page => byRoute.get(page.id).length);
const urlsWithTimelines = new Map();
for (const page of eligibleRoutes) {
  const url = page.url.replace(/\/$/, '');
  if (!urlsWithTimelines.has(url)) urlsWithTimelines.set(url, []);
  urlsWithTimelines.get(url).push(page);
}
const coverageRows = urlHistory.map(entry => {
  const available = urlsWithTimelines.get(entry.url);
  const configured = pages.filter(page => page.url.replace(/\/$/, '') === entry.url);
  const last = Math.max(...entry.ranges.map(range => range.through));
  let visual = 'Inventory evidence';
  if (available) {
    visual = available.map(page => link(page.title, `pages/${page.id}.md`)).join(' · ');
  } else if (entry.ranges.some(range => range.group === 'commands')) {
    visual = 'Debug command';
  } else if (entry.url.startsWith('chrome-untrusted://') || entry.url.includes('.top-chrome')) {
    visual = 'Embedded or browser-owned surface';
  } else if (configured.length) {
    visual = 'In the capture catalog';
  }
  return [code(entry.url), link(`Chrome ${last}`, `../releases/chrome-${last}.md`), visual];
});
files.set(routeCoveragePath, [
  '# Visual coverage of known Chrome URLs', '',
  `[Screenshot gallery](README.md) · [Milestone coverage](coverage.md) · [URL history](../urls/README.md)`, '',
  'The historical URL index includes navigable pages, browser-owned panels, debug commands, and addresses known from tagged source. The visual coverage column links to captured page views and records where a URL is represented by an inventory.', '',
  ...table(['URL', 'Latest indexed observation', 'Visual coverage'], coverageRows),
].join('\n'));
const screenshotCount = Array.from(byRoute.values()).reduce((total, rows) => total + rows.length, 0);
const overview = [
  '# Chrome internal page screenshots', '',
  '[See what changed between builds](visual-changes.md) for reviewed comparisons of controls, layouts, and diagnostic sections.', '',
  '[Screenshot coverage by milestone](coverage.md) · [Coverage by URL](url-coverage.md) · [Visual troubleshooting guides](../guides/README.md) · [Release archive](../README.md) · [Current guide](../../README.md)', '',
  `The archive has ${screenshotCount.toLocaleString('en-US')} observations across ${captures.length} browser builds and ${eligibleRoutes.length} page views. Each image comes from a real browser with a temporary profile. The build pages record its product, exact version, revision, platform, viewport, and capture date. Some images show only part of the page to exclude local paths and machine-specific values.`, '',
  'Each timeline starts with the newest milestone captured for that page. We feature the indexed build when available. The evidence table lists the other patches and links identical captures together.', '',
];

for (const group of new Set(pages.map(page => page.group))) {
  const rows = eligibleRoutes.filter(page => page.group === group).map(page => {
    const latest = byRoute.get(page.id)[0].capture;
    return [link(page.title, `pages/${page.id}.md`), code(page.url),
      byRoute.get(page.id).length, buildLink(latest, galleryPath)];
  });
  if (rows.length) overview.push(`## ${group}`, '', ...table(['Page timeline', 'Address', 'Captures', 'Featured build'], rows));
}
files.set(galleryPath, overview.join('\n'));

for (const page of eligibleRoutes) {
  const path = routePath(page.id);
  const evidence = byRoute.get(page.id);
  const newest = evidence[0];
  const changed = visualChanges.filter(change => change.page.id === page.id);
  const lines = [
    `# ${page.title}`, '',
    `${code(page.url)} · [Screenshot gallery](../README.md) · [Milestone coverage](../coverage.md)`, '',
  ];
  if (page.id === 'chrome-urls' && byRoute.get('chrome-urls-debug-off').length && byRoute.get('chrome-urls-debug-on').length) {
    lines.push('[Internal debugging switch off](chrome-urls-debug-off.md) · [Switch on](chrome-urls-debug-on.md)', '');
  }
  for (const change of changed) lines.push(`## ${change.title}`, '', change.description, '', ...changeImages(change, path));
  const reviewedImage = changed.some(change => [change.before?.observation.image, change.after.observation.image]
    .includes(newest.observation.image));
  if (!reviewedImage) {
    const candidate = views.get(`page-${page.id}`);
    const view = candidate?.image === newest.observation.image ? candidate : undefined;
    const figure = screenshotFigure({...newest, view, caption: view?.caption}, page, path);
    lines.push('## Newest covered milestone', '', `${buildEvidence(newest.capture)}.`, '',
      figure.image, '', figure.caption, '');
  }

  const images = new Map();
  for (const item of evidence) {
    const {capture, observation} = item;
    const key = JSON.stringify([...captureContext(item), observation.resolvedUrl, observation.image]);
    const row = images.get(key);
    if (row) row.builds.push(capture);
    else images.set(key, {builds: [capture], observation});
  }

  lines.push('## Capture evidence by image', '',
    'Builds share a row when the screenshot and capture context match. Each listed build has its own observation.', '', ...table(
    ['Builds', 'Product', 'Platform', 'Debugging', 'Displayed address', 'Screenshot'],
    Array.from(images.values(), ({builds, observation}) => [
      builds.map(capture => buildLink(capture, path)).join(' · '), productNames[builds[0].family],
      platform(builds[0]) + (observation.softwareRendering ? ' (software rendering)' : ''),
      observation.debugEnabled ? 'On' : 'Off',
      observedAddress(page, observation),
      link(observation.clip ? 'Open cropped image' : 'Open image', from(path, assetPath(observation.image))),
    ]),
  ));
  files.set(path, lines.join('\n'));
}

for (const capture of captures) {
  const path = capturePath(capture.id);
  const results = new Map(capture.pages.map(observation => [observation.page, observation]));
  const lines = [
    `# ${productNames[capture.family]} ${capture.version} screenshots`, '',
    `[Screenshot gallery](../README.md) · [Chrome ${capture.milestone} release history](../../releases/chrome-${capture.milestone}.md)`, '',
    `${buildEvidence(capture)}.`, '',
    `The capture used a ${capture.width} × ${capture.viewportHeight} viewport on kernel ${code(capture.osKernelRelease)}${capture.environment ? ` in ${capture.environment}` : ''}.`, '',
  ];
  if (capture.family === 'chromium') lines.push(`This archived Chromium build gives a same-milestone reference. The Chrome release archive indexes ${code(capture.indexedVersion)}.`, '');
  if (capture.selection === 'featured') lines.push('This build was captured for the featured page timelines.', '');
  if (capture.selection === 'targeted') lines.push('This build was captured for a specific page comparison.', '');
  const changed = visualChanges.filter(change => change.after.capture.id === capture.id);
  if (changed.length) lines.push('## Visual changes', '', ...changeLinks(changed, path), '');
  lines.push('## All capture results', '', ...table(
    ['Page', 'Address', 'Result'],
    pages.filter(page => results.has(page.id)).map(page => {
      const observation = results.get(page.id);
      const label = byRoute.get(page.id).length ? link(page.title, from(path, routePath(page.id))) : page.title;
      if (observation.status === 'captured') {
        const actual = observedAddress(page, observation);
        const screenshot = link(observation.clip ? 'Open cropped image' : 'Open image', from(path, assetPath(observation.image)));
        return [label, code(page.url), actual === 'Requested address' ? screenshot : `${screenshot} · ${actual}`];
      }
      const result = observation.status === 'fixture-needed' && page.fixture ? page.fixture : statuses[observation.status];
      return [label, code(page.url), result];
    }),
  ));
  files.set(path, lines.join('\n'));
}

const generatedMarker = '<!-- Generated by scripts/render-screenshots.mjs. -->';
const mismatches = [];
for (const directory of [`${root}/builds`, `${root}/pages`]) {
  const names = await readdir(join(repository, directory)).catch(error => {
    if (error.code === 'ENOENT') return [];
    throw error;
  });
  for (const name of names.filter(name => name.endsWith('.md'))) {
    const path = `${directory}/${name}`;
    if (files.has(path)) continue;
    const existing = await readFile(join(repository, path), 'utf8');
    if (!existing.includes(generatedMarker)) continue;
    if (check) mismatches.push(path);
    else await unlink(join(repository, path));
  }
}

for (const [path, page] of files) {
  const text = `${page.trimEnd()}\n\n${generatedMarker}\n`;
  const fullPath = join(repository, path);
  if (check) {
    const existing = await readFile(fullPath, 'utf8').catch(error => {
      if (error.code === 'ENOENT') return '';
      throw error;
    });
    if (existing !== text) mismatches.push(path);
  } else {
    await mkdir(dirname(fullPath), {recursive: true});
    await writeFile(fullPath, text);
  }
}
assert(!mismatches.length, `Regenerate screenshot documentation:\n${mismatches.join('\n')}`);
console.log(`${check ? 'Checked' : 'Rendered'} ${captures.length} build galleries, ${eligibleRoutes.length} timelines, and ${assetChecks.size} unique images.`);
