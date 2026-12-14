#!/usr/bin/env node

import {mkdir, readFile, readdir, writeFile} from 'node:fs/promises';
import {dirname, join} from 'node:path';
import {calendarDate} from './release-date.mjs';
import {details, detailForView, renderGuide} from './url-guides.mjs';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const checking = args[0] === '--check';
if (args.length > (checking ? 1 : 0)) {
  throw new Error('Usage: node scripts/render-archive.mjs [--check]');
}

const readJson = async file => JSON.parse(await readFile(join(root, file), 'utf8'));
const byName = (left, right) => left.localeCompare(right, 'en');
const code = value => `\`${value}\``;
const page = milestone => `chrome-${milestone}.md`;
const tagBase = 'https://chromium.googlesource.com/chromium/src/+/';
const generated = new Map();
const inventoryLabels = {
  aboutHandlerRoutes: 'Historical About handler routes',
  aboutPaths: 'About index paths',
  hosts: 'Chrome URL index hosts',
  internalsSubpages: 'Subpages under chrome://internals',
  internalDebugging: 'Internal Debugging Page URLs',
  commands: 'Commands listed for debugging',
};

function table(columns, rows) {
  return [
    `| ${columns.join(' | ')} |`,
    `| ${columns.map(() => '---').join(' | ')} |`,
    ...rows.map(row => `| ${row.join(' | ')} |`),
  ];
}

function link(label, target) {
  return `[${label}](${target})`;
}

function sourceLink(ref, path = '', line) {
  return tagBase + ref + (path ? '/' + path : '') + (line ? '#' + line : '');
}

function runtimeEntries(entries, state) {
  return entries.map(url => ({url, state}));
}

function runtimeInventory(snapshot) {
  const groups = {
    hosts: [
      ...runtimeEntries(snapshot.webui.enabled, 'Enabled'),
      ...runtimeEntries(snapshot.webui.disabled, 'Disabled'),
      ...runtimeEntries(snapshot.webui.listedOnly ?? [], 'Listed'),
    ],
    commands: runtimeEntries(snapshot.commands, 'Listed command'),
  };
  if (snapshot.internalsSubpages?.length) {
    groups.internalsSubpages = runtimeEntries(snapshot.internalsSubpages, 'Listed');
  }
  if (snapshot.capture.indexLayout !== 'legacy') {
    groups.internalDebugging = [
      ...runtimeEntries(snapshot.internalDebugging.enabled, 'Configuration enabled'),
      ...runtimeEntries(snapshot.internalDebugging.disabled, 'Configuration disabled'),
    ];
  }
  return groups;
}

function signature(entries) {
  return [...new Set(entries.map(entry => entry.condition ?? entry.state ?? 'Always listed'))]
    .sort(byName).join(' / ');
}

function groupByUrl(entries) {
  const urls = new Map();
  for (const entry of entries) {
    if (!urls.has(entry.url)) urls.set(entry.url, []);
    urls.get(entry.url).push(entry);
  }
  return urls;
}

function diffGroup(previous, current, runtime) {
  const rows = [];
  const before = groupByUrl(previous);
  const after = groupByUrl(current);
  for (const url of [...new Set([...before.keys(), ...after.keys()])].sort(byName)) {
    const left = before.get(url);
    const right = after.get(url);
    if (!left || !right) {
      rows.push([code(url), left ? 'Removed from list' : 'Added to list', left ? signature(left) : '—',
        right ? signature(right) : '—'].map(cell => cell.replaceAll('|', '\\|')));
      continue;
    }
    const from = signature(left);
    const to = signature(right);
    if (from !== to && !(runtime && (from === 'Listed' || to === 'Listed'))) {
      rows.push([code(url), runtime ? 'State changed' : 'Build condition changed', from, to]
        .map(cell => cell.replaceAll('|', '\\|')));
    }
  }
  return rows;
}

const archive = await readJson('data/releases/desktop-stable.json');
const all = archive.releases;
const byMilestone = new Map(all.map(release => [release.milestone, release]));
const oldest = all.at(-1)?.milestone;
const newest = all[0]?.milestone;
if (archive.schemaVersion !== 1 || oldest !== 1 || all.length !== newest ||
    all.some((release, index) => release.milestone !== newest - index)) {
  throw new Error('The release catalog must account for each milestone in newest-first order');
}

const screenshotDirectory = 'data/screenshots';
const screenshotFiles = await readdir(join(root, screenshotDirectory)).catch(error => {
  if (error.code === 'ENOENT') return [];
  throw error;
});
const screenshots = new Map();
for (const name of screenshotFiles.filter(name => /^(chrome-for-testing|chromium)-.+\.json$/.test(name))) {
  const capture = await readJson(`${screenshotDirectory}/${name}`);
  if (!screenshots.has(capture.milestone)) screenshots.set(capture.milestone, []);
  screenshots.get(capture.milestone).push(capture);
}
const visualChanges = new Map();
if (screenshotFiles.includes('changes.json')) {
  const {changes} = await readJson(`${screenshotDirectory}/changes.json`);
  for (const change of changes) {
    const milestone = Number(change.after.build.match(/-(\d+)\./)?.[1]);
    if (!visualChanges.has(milestone)) visualChanges.set(milestone, []);
    visualChanges.get(milestone).push(change);
  }
}

const snapshots = new Map();
const sourceFiles = new Set(await readdir(join(root, 'data/source')));
for (const file of (await readdir(join(root, 'data'))).filter(name => name.endsWith('.json'))) {
  const path = `data/${file}`;
  const record = await readJson(path);
  if (!record.capture) continue;
  if (record.capture.channel !== 'Stable' || record.capture.platform !== 'macOS' ||
      record.capture.architecture !== 'arm64') continue;
  if (snapshots.has(record.capture.version)) {
    throw new Error(`Duplicate runtime evidence for ${record.capture.version}`);
  }
  snapshots.set(record.capture.version, {path, record});
}

const evidence = new Map();
for (const release of all) {
  const {milestone, status, representativeVersion: version, builds, announcement} = release;
  if (announcement && (!/^\d{4}-\d{2}-\d{2}$/.test(announcement.date) ||
      !/^https:\/\/(chromereleases\.googleblog\.com|blog\.chromium\.org)\//.test(announcement.url))) {
    throw new Error(`Invalid announcement for Chrome ${milestone}`);
  }
  if (status === 'skipped') {
    if (!announcement || version || builds?.length) {
      throw new Error(`Chrome ${milestone} needs a skip announcement and no build records`);
    }
    continue;
  }
  if (status !== 'released' || !new RegExp(`^${milestone}\\.\\d+\\.\\d+\\.\\d+$`).test(version ?? '') ||
      !builds?.some(build => build.version === version)) {
    throw new Error(`Invalid or unmatched representative version for Chrome ${milestone}`);
  }
  const buildKeys = new Set();
  for (const {platform, version: build, recordedOn, chromiumRevision} of builds) {
    const key = `${platform}/${build}`;
    if (!Object.hasOwn(archive.sources, platform) || build.split('.')[0] !== String(milestone) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(recordedOn) || recordedOn > archive.researchedOn ||
        (chromiumRevision && !/^([0-9a-f]{40}|[0-9]+)$/.test(chromiumRevision)) || buildKeys.has(key)) {
      throw new Error(`Invalid or duplicate build record ${key} in Chrome ${milestone}`);
    }
    buildKeys.add(key);
  }

  const runtime = snapshots.get(version);
  const sourceFile = `chrome-${milestone}.json`;
  if (runtime) {
    const revisions = builds.filter(build => build.version === version && build.chromiumRevision)
      .map(build => build.chromiumRevision);
    const revisionDiffers = revisions.length > 0 && !revisions.includes(runtime.record.capture.chromiumRevision);
    evidence.set(milestone, {...runtime, revisionDiffers, kind: 'Browser test', groups: runtimeInventory(runtime.record)});
  } else {
    if (!sourceFiles.has(sourceFile)) {
      throw new Error(`Missing milestone evidence for Chrome ${milestone} (${version})`);
    }
    const path = `data/source/${sourceFile}`;
    const record = await readJson(path);
    if (record.schemaVersion !== 1 || record.version !== version || !Object.keys(record.groups).length ||
        !/^(refs\/tags\/\d+\.\d+\.\d+\.\d+|[a-f0-9]{40})$/.test(record.sourceRef) ||
        !['release', 'contemporaneous'].includes(record.correspondence)) {
      throw new Error(`Invalid source inventory for Chrome ${milestone}`);
    }
    for (const [kind, group] of Object.entries(record.groups)) {
      if (!Object.hasOwn(inventoryLabels, kind) || !group.entries.length ||
          !Number.isInteger(group.line) || group.line < 1 || !group.file.endsWith('.cc') ||
          group.entries.some(entry => !/^(chrome:\/\/|chrome-untrusted:\/\/|about:)\S+$/.test(entry.url))) {
        throw new Error(`Invalid source inventory group ${kind} in Chrome ${milestone}`);
      }
    }
    evidence.set(milestone, {
      path, record,
      kind: record.correspondence === 'release' ? 'Chromium source' : 'Chromium (Dec 2008)',
      groups: Object.fromEntries(Object.entries(record.groups).map(([key, group]) => [key, group.entries])),
    });
  }
}

function evidenceSummary(selected) {
  if (selected.kind !== 'Browser test') {
    const {record} = selected;
    return [
      `**Menu list** · ${link(selected.kind, sourceLink(record.sourceRef))} · ${link('Download URLs (JSON)', '../../' + selected.path)}.`,
      '',
      'We read the menu list from Chromium source. The table shows any build conditions exactly as written in the code. We haven’t checked which pages open in this Chrome build.',
    ];
  }
  const {record} = selected;
  const download = `https://storage.googleapis.com/chrome-for-testing-public/${record.capture.version}/mac-arm64/chrome-mac-arm64.zip`;
  const layout = record.capture.indexLayout === 'legacy'
    ? 'This version of Chrome lists links without an enabled or disabled status. If Chrome showed a separate list of internal pages, we included it below.'
    : 'Chrome shows which links are enabled. We left the switch for internal debugging pages off.';
  return [
    `**Tested with** · Chrome for Testing ${code(record.capture.version)} · macOS arm64 · Verified ${calendarDate(record.verifiedOn)} · ${link('Snapshot JSON', '../../' + selected.path)} · ${link('Official test binary', download)}.`,
    '',
    `**Chromium revision** · ${link(code(record.capture.chromiumRevision), sourceLink(record.capture.chromiumRevision))}.`,
    '',
    layout + ' Your list may differ depending on the build, profile, flags, policies and enabled features.',
    ...(selected.revisionDiffers ? ['', 'Chromium Dash lists a different revision for this version. The URLs below come from the test build linked above.'] : []),
  ];
}

function renderDiff(current, previous, previousMilestone) {
  if (!previous) return ['This is the first Stable milestone in the archive.'];
  if (current.kind !== previous.kind) {
    return [
      `We used a different method for ${link(`Chrome ${previousMilestone}`, page(previousMilestone))} (${previous.kind}). We can’t tell from these lists alone which URLs changed.`,
    ];
  }
  const allGroups = Object.keys(inventoryLabels).filter(key => current.groups[key] || previous.groups[key]);
  const details = [];
  for (const key of allGroups) {
    const before = previous.groups[key];
    const after = current.groups[key];
    if (!before || !after) {
      details.push(`**${inventoryLabels[key]}** ${after ? 'now has its own section' : 'no longer has its own section'}.`, '');
      continue;
    }
    const rows = diffGroup(before, after, current.kind === 'Browser test');
    if (!rows.length) continue;
    details.push(`### Changes in ${inventoryLabels[key]}`, '', ...table(
      ['URL', 'Change', `Chrome ${previousMilestone}`, 'This release'],
      rows,
    ), '');
  }
  return details.length ? [
    `Changes to the URL lists since ${link(`Chrome ${previousMilestone}`, page(previousMilestone))}.`,
    '',
    ...details.slice(0, -1),
  ] : [`The URL lists match those in ${link(`Chrome ${previousMilestone}`, page(previousMilestone))}.`];
}

function renderInventory(selected) {
  const lines = [];
  for (const [kind, label] of Object.entries(inventoryLabels)) {
    const entries = selected.groups[kind];
    if (!entries?.length) continue;
    lines.push(`### ${label}`, '');
    if (kind === 'commands') {
      lines.push('Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.', '');
    }
    if (selected.kind === 'Browser test') {
      lines.push(...table(['URL', 'Status'], entries.map(({url, state}) => [code(url), state])), '');
      continue;
    }
    const {record} = selected;
    const group = record.groups[kind];
    const refs = [
      link(code(group.symbol), sourceLink(record.sourceRef, group.file, group.line)),
      ...group.definitionFiles.map(file => link(code(file), sourceLink(record.sourceRef, file))),
    ];
    lines.push(`**Source** · ${refs.join(' · ')}.`, '', ...table(
      ['URL', 'Source condition'],
      entries.map(({url, condition}) => [code(url), condition ? code(condition.replaceAll('|', '\\|')) : 'Unconditional in this list']),
    ), '');
  }
  return lines;
}

function renderRevision(revision) {
  if (!revision) return '—';
  return /^\d{1,12}$/.test(revision)
    ? link(code(`r${revision}`), 'https://crrev.com/' + revision)
    : link(code(revision.slice(0, 12)), sourceLink(revision));
}

function renderAnnouncement({status, representativeVersion, announcement}) {
  if (!announcement) return [];
  const date = link(calendarDate(announcement.date), announcement.url);
  if (status === 'skipped') return [`**Cancellation announced** · ${date}`, ''];
  if (announcement.scope === 'milestone') {
    return [`**Release announcement** · ${date}. Google announced this Chrome version without naming the specific build we used, ${code(representativeVersion)}.`, ''];
  }
  return [`**Stable announcement** · ${date} · Build used ${code(representativeVersion)}`, ''];
}

function renderBuilds(release) {
  const {representativeVersion, builds} = release;
  const lines = [];
  lines.push(`We used ${code(representativeVersion)} for the menu list. These build dates come from Chromium Dash and, for early releases, the Chrome Releases blog. You may have received the update later.`, '');
  lines.push(...table(
    ['Platform', 'Version', 'Record date (UTC for Dash)', 'Previous feed version', 'Chromium revision', 'Source'],
    builds.map(build => [
      build.platform, code(build.version), build.recordedOn, build.previousVersion ? code(build.previousVersion) : '—',
      renderRevision(build.chromiumRevision),
      [build.chromiumRevision && link('Chromium Dash', archive.sources[build.platform]),
        build.announcement && link('Chrome Releases', build.announcement)].filter(Boolean).join(' · ') || '—',
    ]),
  ));
  return lines;
}

// Only the marked index is generated. Keep the rest of the README hand-written.
const readme = await readFile(join(root, 'README.md'), 'utf8');
const start = '<!-- BEGIN version index -->';
const end = '<!-- END version index -->';
if (readme.split(start).length !== 2 || readme.split(end).length !== 2 ||
    readme.indexOf(start) >= readme.indexOf(end)) {
  throw new Error('Expected one marked version index in README.md');
}
const milestoneLink = ({milestone, status}, prefix = '') =>
  link(prefix + milestone + (status === 'skipped' ? '†' : ''), 'docs/releases/' + page(milestone));
const recent = all.filter(r => r.status === 'released').slice(0, 5);
const ranges = Map.groupBy(all, r => Math.floor(r.milestone / 10));
const rows = [...ranges.values()].map(group => {
  const low = group.at(-1).milestone;
  const high = group[0].milestone;
  return [low === high ? low : `${low}–${high}`, group.map(r => milestoneLink(r)).join(' · ')];
});
const index = [
  '### Recent Chrome releases', '',
  recent.map(r => milestoneLink(r, 'Chrome ')).join(' · '), '',
  '### All Chrome versions', '',
  ...table(['Range', 'Chrome version'], rows),
  ...all.filter(r => r.status === 'skipped').flatMap(({milestone}) =>
    ['', `† Google skipped ${link('Chrome ' + milestone, 'docs/releases/' + page(milestone))}. The page explains why.`]),
].join('\n');
generated.set('README.md', readme.slice(0, readme.indexOf(start) + start.length) +
  '\n\n' + index + '\n\n' + readme.slice(readme.indexOf(end)));

const evidenceCounts = new Map();
for (const {kind} of evidence.values()) {
  evidenceCounts.set(kind, (evidenceCounts.get(kind) ?? 0) + 1);
}
const overview = [
  '# Chrome Stable release archive',
  '',
  `Pick a version from Chrome 1 through ${newest} to see its internal URLs, what changed since the previous release and the known Windows, macOS and Linux builds. Last updated ${calendarDate(archive.researchedOn)}.`,
  '',
  `[Current guide](../README.md) · [URL history](urls/README.md) · [Menu history highlights](menu-history.md) · [Visual changes](screenshots/visual-changes.md) · [Screenshot coverage](screenshots/coverage.md) · [Sources](#sources) · [Release catalog JSON](../data/releases/desktop-stable.json)`,
  '',
  '<a name="how-to-read-the-evidence"></a>', '',
  '## Sources', '',
  `We compare one build per major version. Of the **${evidence.size} desktop releases**, we ran ${evidenceCounts.get('Browser test') ?? 0} and checked the matching Chromium source for ${evidenceCounts.get('Chromium source') ?? 0}. Chrome 1 is the only version without an exact match.`, '',
  '- **Browser test** · We opened `chrome://chrome-urls` in Chrome for Testing on macOS arm64 with a fresh profile. Older builds only show links. Newer builds also show disabled pages and a separate debugging section.',
  '- **Chromium source** · We checked the Chromium tag or commit for that build. Some URLs only appear on certain operating systems, so we kept the build conditions from the code.',
  '- **Chromium (Dec 2008)** · For [Chrome 1](releases/chrome-1.md), we used a Chromium revision from the day Chrome shipped.', '',
  'An address can appear or disappear between patches. Check the build numbers and source history before relying on an exact date for a change.', '',
];

const records = all.flatMap(release => release.builds ?? []);
const versionCount = new Set(records.map(record => record.version)).size;
overview.push(
  `The catalog contains **${versionCount.toLocaleString('en-US')} distinct version numbers** across ${records.length.toLocaleString('en-US')} platform records. A build can appear on more than one platform. Dates come from Chromium Dash (UTC) or Google’s release posts. Some builds rolled out in stages. Patch records are incomplete, especially for Windows before Chrome 48.`,
  '',
);

const rangeStart = Math.floor((newest - 1) / 25) * 25 + 1;
for (let upperRange = rangeStart; upperRange >= 1; upperRange -= 25) {
  const lower = upperRange;
  const upper = Math.min(newest, lower + 24);
  const rows = all.filter(release => release.milestone >= lower && release.milestone <= upper)
    .map(({milestone, status, representativeVersion, builds, announcement}) => [
      link(`Chrome ${milestone}`, `releases/${page(milestone)}`),
      representativeVersion ? code(representativeVersion) : '—',
      announcement ? link(announcement.date, announcement.url) : '—',
      evidence.get(milestone)?.kind ?? 'Skipped',
      builds?.length ?? (status === 'skipped' ? '—' : '0'),
    ]);
  overview.push(`## Chrome ${upper}–${lower}`, '', ...table(
    ['Milestone', 'Build used', 'Announcement', 'Source', 'Build records'],
    rows,
  ), '');
}
generated.set('docs/README.md', overview.join('\n'));

for (const release of all) {
  const {milestone, status} = release;
  const previousMilestone = byMilestone.get(milestone - 1)?.status === 'skipped' ? milestone - 2 : milestone - 1;
  const nav = [
    link('Release archive', '../README.md'),
    link('URL history', '../urls/README.md'),
    link('Screenshot coverage', '../screenshots/coverage.md'),
    byMilestone.has(milestone + 1) && link(`Chrome ${milestone + 1} →`, page(milestone + 1)),
    byMilestone.has(milestone - 1) && link(`← Chrome ${milestone - 1}`, page(milestone - 1)),
  ].filter(Boolean).join(' · ');
  const lines = [`# Chrome ${milestone}`, '', nav, '', ...renderAnnouncement(release)];
  if (status === 'skipped') {
    lines.push(
      release.inventoryNote ?? 'Google skipped this Stable milestone.',
      '',
    );
  } else {
    const selected = evidence.get(milestone);
    const captures = screenshots.get(milestone) ?? [];
    const reference = captures.find(capture => capture.version === release.representativeVersion &&
      capture.family === 'chrome-for-testing') ?? captures[0];
    const changed = visualChanges.get(milestone) ?? [];
    const guides = new Set(changed.map(c => detailForView(c.after.page)).filter(Boolean));
    if (changed.some(c => c.id === 'craft-appears-in-the-url-index')) guides.add('craft');
    if (milestone === 157) guides.add('omnibox');
    lines.push(
      ...evidenceSummary(selected), '',
      ...(release.inventoryNote ? [release.inventoryNote, ''] : []),
      ...(reference ? [
        link(`Screenshots from ${reference.family === 'chromium' ? 'archived Chromium' : 'Chrome for Testing'} ${reference.version}`,
          `../screenshots/builds/${reference.id}.md`) + '.',
        '',
      ] : []),
      ...(changed.length ? ['## Visual changes', '', ...changed.map(change =>
        `- ${link(change.title, `../screenshots/visual-changes.md#${change.id}`)}`), ''] : []),
      ...(guides.size ? ['Related guides · ' + [...guides].map(host =>
        link(code('chrome://' + host), '../urls/' + host + '.md')).join(' · '), ''] : []),
      '## Changes from the previous release', '',
      ...renderDiff(selected, evidence.get(previousMilestone), previousMilestone), '',
      '## URL inventory', '', ...renderInventory(selected),
      '## Desktop Stable builds', '', ...renderBuilds(release), '',
    );
  }
  generated.set(`docs/releases/${page(milestone)}`, lines.join('\n'));
}

const history = new Map();
for (const [milestone, selected] of [...evidence.entries()].reverse()) {
  for (const [group, entries] of Object.entries(selected.groups)) {
    for (const [url, sameUrl] of groupByUrl(entries)) {
      if (!history.has(url)) history.set(url, []);
      const observations = history.get(url);
      const evidenceType = selected.kind === 'Browser test' ? 'runtime' :
        (selected.kind === 'Chromium source' ? 'source' : 'contemporary');
      const state = selected.kind === 'Browser test' ? signature(sameUrl) : undefined;
      observations.push({milestone, evidence: evidenceType, group, ...(state && {state})});
    }
  }
}

const indexRows = [];
const ledger = [];
function endpoints(observations, kind) {
  const milestones = [...new Set(observations.filter(observation => observation.evidence === kind)
    .map(observation => observation.milestone))];
  if (!milestones.length) return '—';
  const first = milestones[0];
  const last = milestones.at(-1);
  const entry = number => link(`M${number}`, `../releases/${page(number)}`);
  return first === last ? entry(first) : `${entry(first)} → ${entry(last)} (${milestones.length})`;
}

for (const [url, observations] of [...history.entries()].sort(([left], [right]) => byName(left, right))) {
  const groups = [...new Set(observations.map(observation => inventoryLabels[observation.group]))];
  const host = url.startsWith('chrome://') ? url.slice(9) : '';
  const hasGuide = Object.hasOwn(details, host);
  indexRows.push([hasGuide ? link(code(url), host + '.md') : code(url), groups.join(' · '), endpoints(observations, 'runtime'),
    endpoints(observations, 'source'), endpoints(observations, 'contemporary')]);
  const ranges = [];
  const lastRange = new Map();
  for (const {milestone, evidence: kind, group, state} of observations) {
    const key = JSON.stringify([kind, group, state]);
    const previous = lastRange.get(key);
    if (previous?.through + 1 === milestone) {
      previous.through = milestone;
    } else {
      const range = {evidence: kind, group, ...(state && {state}), from: milestone, through: milestone};
      ranges.push(range);
      lastRange.set(key, range);
    }
  }
  ledger.push({url, ranges});
  if (hasGuide) {
    generated.set('docs/urls/' + host + '.md',
      renderGuide(host, ranges, [...visualChanges.values()].flat(), inventoryLabels, newest));
  }
}

generated.set('docs/urls/README.md', [
  '# Chrome internal URL history', '',
  `[Release archive](../README.md) · [Current guide](../../README.md) · [Full history JSON](../../data/releases/url-history.json) · [Screenshot timelines](../screenshots/README.md)`, '',
  `Use **Ctrl+F** or **⌘F** to search ${history.size} addresses. Click a version number to see that release’s URL list and what changed.`,
  '',
  'M11 means Chrome 11. A range like **M11 → M13 (3)** means we found the address in three versions, starting with Chrome 11 and ending with Chrome 13. Some ranges have gaps. The JSON download lists each uninterrupted run by source, list and status.',
  '',
  ...table(['URL', 'List', 'Browser', 'Chromium source', 'Chromium (Dec 2008)'], indexRows),
  '',
].join('\n'));
generated.set('data/releases/url-history.json', JSON.stringify({schemaVersion: 1, urls: ledger}, null, 2) + '\n');

const stale = [];
for (const [file, content] of generated) {
  const path = join(root, file);
  if (checking) {
    const existing = await readFile(path, 'utf8').catch(error => {
      if (error.code === 'ENOENT') return '';
      throw error;
    });
    if (existing !== content) stale.push(file);
  } else {
    await mkdir(dirname(path), {recursive: true});
    await writeFile(path, content);
  }
}
if (stale.length) {
  throw new Error(`Generated archive files need updating:\n${stale.join('\n')}`);
}
console.log(`${checking ? 'Checked' : 'Rendered'} ${all.length} milestone pages and ${history.size} URL histories.`);
