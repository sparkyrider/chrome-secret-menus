#!/usr/bin/env node

import {execFile as execCallback} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdir, mkdtemp, readdir, readFile, rename, rm, writeFile} from 'node:fs/promises';
import {arch, platform, release, tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';
import {promisify} from 'node:util';
import {withChrome} from './chrome-session.mjs';

const execFile = promisify(execCallback);
const repo = new URL('..', import.meta.url);
const selectedPages = JSON.parse(await readFile(new URL('data/screenshots/pages.json', repo))).pages;
const releaseCatalog = JSON.parse(await readFile(new URL('data/releases/desktop-stable.json', repo))).releases;
const [executable, version, capturedOn, source, outputDir, selection = 'all', routeFilter] = process.argv.slice(2);
const officialChrome = /^https:\/\/storage\.googleapis\.com\/chrome-for-testing-public\//.test(source ?? '');
const officialChromium = /^https:\/\/storage\.googleapis\.com\/chromium-browser-snapshots\/(Mac_Arm|Mac|Linux_x64|Win_x64)\/\d+\/(chrome-mac|chrome-linux|chrome-win)\.zip$/.test(source ?? '');
const operatingSystem = {darwin: 'macOS', linux: 'Linux', win32: 'Windows'}[platform()];
if (!executable || !/^\d+\.\d+\.\d+\.\d+$/.test(version ?? '') || !operatingSystem ||
    !/^\d{4}-\d{2}-\d{2}$/.test(capturedOn ?? '') || (!officialChrome && !officialChromium) ||
    !outputDir || !['all', 'featured'].includes(selection)) {
  console.error('Usage: node scripts/capture-screenshots.mjs EXECUTABLE VERSION YYYY-MM-DD OFFICIAL_DOWNLOAD_URL OUTPUT_DIRECTORY [all|featured]');
  process.exit(2);
}
const milestone = Number(version.split('.')[0]);
const target = releaseCatalog.find(entry => entry.milestone === milestone && entry.status === 'released');
if (!target) throw new Error(`Chrome milestone ${milestone} is absent from the release catalog`);

const family = officialChrome ? 'chrome-for-testing' : 'chromium';
const platformSlug = operatingSystem.toLowerCase().replace(/[^a-z0-9-]/g, '');
const id = `${family}-${version}-${platformSlug}-${arch()}`;
const width = 960;
const viewportHeight = 640;
const root = resolve(outputDir);
const scratch = await mkdtemp(join(tmpdir(), 'chrome-menu-image-'));
const assets = join(root, 'images');
await mkdir(assets, {recursive: true});
const configured = selection === 'featured' ? selectedPages.filter(page => page.feature) : selectedPages;
const filter = routeFilter?.split(',');
const wanted = filter ? configured.filter(page => filter.includes(page.id)) : configured;
if (!wanted.length || filter && filter.length !== wanted.length) throw new Error('Invalid screenshot route filter');
const destination = join(root, `${id}.json`);
const previous = filter ? JSON.parse(await readFile(destination)) : null;
if (previous && previous.selection !== selection) throw new Error('Selection differs from the existing capture');
const commandUrls = new Set();
const snapshots = await readdir(new URL('data/', repo));
for (const name of snapshots.filter(name => name.startsWith('chrome-') && name.endsWith('.json'))) {
  const snapshot = JSON.parse(await readFile(new URL(`data/${name}`, repo)));
  for (const url of snapshot.commands) commandUrls.add(new URL(url).hostname);
}
for (const {url} of selectedPages) {
  const parsed = new URL(url);
  if (parsed.protocol !== 'chrome:' || commandUrls.has(parsed.hostname)) {
    throw new Error(`Unsupported screenshot address ${url}`);
  }
}

function profileInfo() {
  const app = document.querySelector('chrome-urls-app');
  const root = app?.shadowRoot ?? document;
  const headings = [...root.querySelectorAll('h2')];
  const mainHeading = headings.find(item => item.textContent.includes('List of Chrome URLs'));
  if (!mainHeading) return null;
  const urls = [...root.querySelectorAll('li')].map(item => item.textContent.trim());
  if (urls.length < 5) return null;
  function list(heading) {
    let section = heading?.nextElementSibling;
    while (section && section.tagName !== 'UL') section = section.nextElementSibling;
    return Array.from(section?.querySelectorAll('li') ?? [], item => item.textContent.trim());
  }
  const heading = headings.find(item => item.textContent.includes('Internal Debugging Page URLs'));
  const commands = headings.find(item => /^(Command URLs for Debug|For Debug)$/.test(item.textContent.trim()));
  return {urls, internalUrls: list(heading), commands: list(commands),
    internalHeading: Boolean(heading), toggle: Boolean(app?.internalUisEnabled_)};
}

function enableDebugging() {
  const root = document.querySelector('chrome-urls-app')?.shadowRoot;
  const button = [...root?.querySelectorAll('cr-button,button') ?? []]
    .find(item => /^Enable internal debugging pages$/i.test(item.textContent.trim()));
  if (!button || button.disabled) return false;
  button.click();
  return true;
}

function scrollToDebugging() {
  const root = document.querySelector('chrome-urls-app')?.shadowRoot;
  const heading = [...root?.querySelectorAll('h2') ?? []]
    .find(item => item.textContent.includes('Internal Debugging Page URLs'));
  if (!heading) return false;
  heading.scrollIntoView({block: 'start', behavior: 'instant'});
  window.scrollBy(0, -8);
  return true;
}

function inspectViewport(height) {
  const texts = [];
  let hasContent = false;
  const walk = root => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const item = walker.currentNode;
      if (item.shadowRoot) walk(item.shadowRoot);
      // Form values (including the download directory) need not be text nodes.
      if (item instanceof HTMLInputElement || item instanceof HTMLTextAreaElement) {
        const rect = item.getBoundingClientRect();
        if (rect.width && rect.height && rect.bottom > 0 && rect.top < height) {
          texts.push(item.value, item.placeholder);
        }
      }
      if (item.nodeType !== Node.TEXT_NODE || !item.textContent.trim() ||
          /^(SCRIPT|STYLE|TEMPLATE)$/.test(item.parentElement?.tagName ?? '')) continue;
      const range = new Range();
      range.selectNodeContents(item);
      const rect = range.getBoundingClientRect();
      if (rect.height <= 0 || rect.width <= 0 || rect.bottom <= 0 || rect.top >= height) continue;
      const parent = item.parentElement ?? root.host;
      if (!parent || getComputedStyle(parent).visibility !== 'visible') continue;
      texts.push(item.textContent.trim());
      if (item.textContent.trim().length > 2) hasContent = true;
    }
  };
  if (document.body) walk(document.body);
  const text = texts.join('\n');
  if (document.querySelector('canvas')?.getBoundingClientRect().width > 0) hasContent = true;
  const sensitive = /(?:\/Users\/|\/home\/|\/private\/var\/folders\/|\/tmp\/|[A-Za-z]:\\(?:Users|Documents and Settings)\\|file:\/\/\/|\bBearer\s+[A-Za-z0-9_.-]{10,}|\b(?:[0-9A-F]{2}:){5}[0-9A-F]{2}\b)/i.test(text);
  const unavailable = /^(?:This site can.t be reached|This page isn.t working|This webpage is not available|Internal debugging pages are disabled)/m.test(text);
  return {url: location.href, title: document.title, text, hasContent, sensitive, unavailable, ready: document.readyState, x: window.scrollX, y: window.scrollY};
}

async function evaluate(send, fn, ...args) {
  const result = await send('Runtime.evaluate', {
    expression: `(${fn})(${args.map(value => JSON.stringify(value)).join(',')})`,
    returnByValue: true,
  });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
}

async function allowPaint(send) {
  await send('Runtime.evaluate', {
    expression: 'new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))',
    awaitPromise: true,
  });
}

async function imageFor(send, height, {x, y}) {
  const {data} = await send('Page.captureScreenshot', {
    format: 'png',
    fromSurface: true,
    captureBeyondViewport: true,
    clip: {x, y, width, height, scale: 1},
  });
  const pngFile = join(scratch, 'capture.png');
  const webpFile = join(scratch, 'capture.webp');
  await writeFile(pngFile, Buffer.from(data, 'base64'));
  await execFile('cwebp', ['-quiet', '-lossless', '-q', '55', '-metadata', 'none', pngFile, '-o', webpFile]);
  const bytes = await readFile(webpFile);
  if (bytes.length < 350) return null;
  const image = createHash('sha256').update(bytes).digest('hex');
  const bucket = join(assets, image.slice(0, 2));
  await mkdir(bucket, {recursive: true});
  await writeFile(join(bucket, `${image}.webp`), bytes, {flag: 'wx'}).catch(error => {
    if (error.code !== 'EEXIST') throw error;
  });
  return image;
}

try {
  const manifest = await withChrome(executable, async browser => {
    if (version !== browser.version || !browser.revision || previous && previous.chromiumRevision !== browser.revision) {
      throw new Error(`Expected ${version} with a Chromium revision, found ${browser.identity}`);
    }
    const {send, readPage} = browser;
    await send('Emulation.setDeviceMetricsOverride', {width, height: viewportHeight, deviceScaleFactor: 1, mobile: false});
    await send('Emulation.setEmulatedMedia', {features: [{name: 'prefers-color-scheme', value: 'light'}]});
    const index = await readPage('chrome://chrome-urls/', profileInfo);
    if (index.toggle) throw new Error('Expected debugging to start disabled');
    const listing = new Set(index.urls.map(url => url.replace(/\/$/, '')));
    for (const url of index.commands) {
      if (url.startsWith('chrome://')) commandUrls.add(new URL(url).hostname);
    }
    const observations = [];
    const internal = new Set(index.internalUrls.map(url => url.replace(/\/$/, '')));
    const opensInternalPage = page => page.debugState === 'on' ||
      !page.section && (internal.has(page.url) || index.internalHeading && page.group === 'Internal debugging');
    const order = [...wanted.filter(page => !opensInternalPage(page)), ...wanted.filter(opensInternalPage)];
    let debugEnabled = false;

    async function capturePage(page) {
      const address = new URL(page.url);
      const host = `chrome://${address.hostname}`;
      if (commandUrls.has(address.hostname)) return {status: 'debug-command'};
      const isListed = listing.has(host) || listing.has(page.url);
      const alwaysProbe = ['about', 'newtab', 'version', 'chrome-urls', 'gpu', 'flags', 'plugins', 'discards'].includes(page.id) ||
        ['Settings', 'Historical routes'].includes(page.group) || address.hash || address.pathname.length > 1;
      if (page.section && !index.internalHeading) return {status: 'unlisted'};
      if (!isListed && !alwaysProbe) return {status: 'unlisted'};
      if (page.fixture) return {status: 'fixture-needed'};
      // This page can populate the local path after the initial paint.
      if (page.id === 'settings-downloads') return {status: 'needs-redaction'};
      const shouldEnable = index.internalHeading && opensInternalPage(page);
      const height = page.height ?? viewportHeight;
      if (shouldEnable && !debugEnabled) {
        await readPage('chrome://chrome-urls/', profileInfo);
        if (!await evaluate(send, enableDebugging)) return {status: 'gated'};
        for (let attempt = 0; attempt < 25; attempt++) {
          if ((await evaluate(send, profileInfo))?.toggle) {
            debugEnabled = true;
            break;
          }
          await delay(80);
        }
        if (!debugEnabled) return {status: 'gated'};
      }
      const desired = page.section ? 'chrome://chrome-urls/' : page.url;
      const navigation = await send('Page.navigate', {url: desired});
      if (navigation.errorText) return {status: 'unavailable'};
      let pageInfo;
      for (let attempt = 0; attempt < 22; attempt++) {
        await delay(attempt ? 95 : 140);
        pageInfo = await evaluate(send, inspectViewport, height);
        if (pageInfo?.ready === 'loading' || !pageInfo?.hasContent) continue;
        if (pageInfo.unavailable || !pageInfo.url.startsWith('chrome://') || pageInfo.url.includes('debug-webuis-disabled')) break;
        if (!page.readyText || pageInfo.text.includes(page.readyText)) break;
      }
      if (!pageInfo?.url.startsWith('chrome://') || pageInfo.unavailable) return {status: 'unavailable'};
      if (pageInfo.url.includes('debug-webuis-disabled')) {
        if (index.internalHeading && !debugEnabled && !page.debugState) return {status: 'retry-with-debugging'};
        return {status: 'gated'};
      }
      if (!pageInfo.hasContent || page.readyText && !pageInfo.text.includes(page.readyText)) return {status: 'empty'};
      if (page.section && !await evaluate(send, scrollToDebugging)) return {status: 'empty'};
      if (page.group === 'Settings') await delay(140);
      await allowPaint(send);
      const visible = await evaluate(send, inspectViewport, height);
      if (pageInfo.sensitive || visible.sensitive) return {status: 'needs-redaction'};
      const image = await imageFor(send, height, visible);
      if (!image) return {status: 'empty'};
      return {
        status: 'captured',
        image,
        resolvedUrl: visible.url,
        debugEnabled,
        ...(process.env.CHROME_CAPTURE_SOFTWARE_RENDERING === '1' && {softwareRendering: true}),
      };
    }

    // Capture the key comparisons first and leave debugging pages for last.
    const priority = new Map(['chrome-urls-debug-off', 'chrome-urls', 'gpu', 'flags',
      'version', 'policy', 'net-export', 'net-internals'].map((page, index) => [page, index]));
    const rank = page => opensInternalPage(page) ? priority.size + 1 : priority.get(page.id) ?? priority.size;
    order.sort((left, right) => rank(left) - rank(right));
    for (const page of order) {
      let result;
      if (!browser.running()) {
        observations.push({page: page.id, status: 'browser-exited'});
        continue;
      }
      try {
        result = await capturePage(page);
        if (result.status === 'retry-with-debugging') result = await capturePage({...page, debugState: 'on'});
      } catch (error) {
        console.error(`${version} ${page.id}: ${error.message}`);
        result = {status: browser.running() ? 'capture-error' : 'browser-exited'};
      }
      observations.push({page: page.id, ...result});
    }
    return {
      schemaVersion: 1,
      id, capturedOn, version, milestone, source, family,
      chromiumRevision: browser.revision,
      platform: operatingSystem,
      architecture: arch(),
      osKernelRelease: release(),
      ...(process.env.CHROME_CAPTURE_ENVIRONMENT && {environment: process.env.CHROME_CAPTURE_ENVIRONMENT}),
      width,
      viewportHeight,
      selection,
      pages: [
        ...previous?.pages.filter(item => !filter.includes(item.page)) ?? [],
        ...observations,
      ].sort((a, b) => a.page.localeCompare(b.page, 'en')),
    };
  }, {extraLaunchArguments: ['--force-device-scale-factor=1'], readVersionPage: false});

  if (!manifest.pages.some(page => page.page === 'chrome-urls' && page.status === 'captured')) {
    throw new Error(`The Chrome URL index did not render in ${version}`);
  }
  const temporaryManifest = `${destination}.${process.pid}.tmp`;
  await writeFile(temporaryManifest, JSON.stringify(manifest, null, 2) + '\n');
  await rename(temporaryManifest, destination);
  console.log(`${id}: ${manifest.pages.filter(page => page.status === 'captured').length} screenshots`);
} finally {
  await rm(scratch, {recursive: true, force: true});
}
