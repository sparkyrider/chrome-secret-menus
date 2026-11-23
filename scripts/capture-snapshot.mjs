#!/usr/bin/env node

import {spawn} from 'node:child_process';
import {mkdtemp, rm} from 'node:fs/promises';
import {arch, platform, release, tmpdir} from 'node:os';
import {join} from 'node:path';

const [executable, expectedVersion, verifiedOn] = process.argv.slice(2);
if (!executable || !/^\d+\.\d+\.\d+\.\d+$/.test(expectedVersion ?? '') ||
    !/^\d{4}-\d{2}-\d{2}$/.test(verifiedOn ?? '') || platform() !== 'darwin') {
  console.error('Usage on macOS: node scripts/capture-snapshot.mjs CHROME_EXECUTABLE VERSION YYYY-MM-DD');
  process.exit(2);
}

const profile = await mkdtemp(join(tmpdir(), 'chrome-menu-capture-'));
const launchArguments = [
  '--user-data-dir=<temporary-profile>',
  '--remote-debugging-pipe',
  '--no-first-run',
  '--no-default-browser-check',
  '--use-mock-keychain',
  '--disable-background-networking',
  '--proxy-server=127.0.0.1:9',
  '--proxy-bypass-list=<-loopback>',
  '--host-resolver-rules=MAP * ~NOTFOUND',
  '--lang=en-US',
  'about:blank',
];
const chrome = spawn(executable, launchArguments.map(argument =>
  argument.replace('<temporary-profile>', profile)), {
  env: {...process.env, LANG: 'en_US.UTF-8'},
  stdio: ['ignore', 'ignore', 'inherit', 'pipe', 'pipe'],
});
const pending = new Map();
let id = 0;

function failPending(error) {
  for (const request of pending.values()) request.reject(error);
  pending.clear();
}

const exited = new Promise(resolve => {
  chrome.on('error', error => {
    failPending(error);
    resolve();
  });
  chrome.on('exit', (code, signal) => {
    failPending(new Error(`Chrome exited (${signal ?? code})`));
    resolve();
  });
});
chrome.stdio[3].on('error', failPending);
chrome.stdio[4].on('error', failPending);
chrome.stdio[4].setEncoding('utf8');
let buffer = '';
chrome.stdio[4].on('data', chunk => {
  buffer += chunk;
  let delimiter;
  while ((delimiter = buffer.indexOf('\0')) !== -1) {
    const message = JSON.parse(buffer.slice(0, delimiter));
    buffer = buffer.slice(delimiter + 1);
    const request = pending.get(message.id);
    if (!request) continue;
    pending.delete(message.id);
    if (message.error) request.reject(new Error(message.error.message));
    else request.resolve(message.result);
  }
});

function send(method, params = {}, sessionId) {
  const requestId = ++id;
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      pending.delete(requestId);
      reject(new Error(`Timed out waiting for ${method}`));
    }, 12_000);
    pending.set(requestId, {
      resolve: result => {
        clearTimeout(timeout);
        resolve(result);
      },
      reject: error => {
        clearTimeout(timeout);
        reject(error);
      },
    });
    chrome.stdio[3].write(JSON.stringify({id: requestId, method, params, sessionId}) + '\0');
  });
}

async function readPage(sessionId, url, reader) {
  const navigation = await send('Page.navigate', {url}, sessionId);
  if (navigation.errorText) throw new Error(`${url} returned ${navigation.errorText}`);
  for (let attempt = 0; attempt < 60; attempt++) {
    const result = await send('Runtime.evaluate', {
      expression: `location.href.startsWith(${JSON.stringify(url)}) && (${reader})()`,
      returnByValue: true,
    }, sessionId);
    if (result.exceptionDetails) {
      const description = result.exceptionDetails.exception?.description;
      throw new Error(`${url} could not be read: ${description ?? result.exceptionDetails.text}`);
    }
    if (result.result.value) return result.result.value;
    await new Promise(resolve => setTimeout(resolve, 125));
  }
  throw new Error(`Timed out reading ${url}`);
}

function readVersion() {
  const version = document.querySelector('#version')?.textContent.trim();
  return version?.match(/\d+\.\d+\.\d+\.\d+/) ? version : null;
}

function readInventory() {
  const app = document.querySelector('chrome-urls-app');
  const root = app ? app.shadowRoot : document;
  if (!root) return null;
  const lists = {};
  for (const heading of root.querySelectorAll('h2')) {
    let element = heading.closest('a') || heading;
    while (element && element.tagName !== 'UL') element = element.nextElementSibling;
    if (element) {
      lists[heading.textContent.trim()] = Array.from(element.children, child => ({
        url: child.textContent.trim(),
        linked: Boolean(child.querySelector('a')),
      }));
    }
  }

  const webui = lists['List of Chrome URLs'];
  const commands = lists['Command URLs for Debug'] || lists['For Debug'];
  if (!webui?.length || !commands?.length) return null;

  const canonical = url => (typeof url === 'string' ? url : url.url)
    .replace(/^(chrome(?:-untrusted)?:\/\/[^/?#]+)\/$/, '$1');
  const urls = entries => entries.map(entry => canonical(entry.url));
  if (!app) {
    return {
      layout: 'legacy',
      webui: {enabled: [], disabled: [], listedOnly: urls(webui)},
      internalsSubpages: urls(lists['List of chrome://internals pages'] || []),
      internalDebugging: {enabled: [], disabled: []},
      commands: urls(commands),
    };
  }

  const internal = lists['Internal Debugging Page URLs'] || [];
  const internalModel = app.internalUrlInfos_;
  if (!Array.isArray(internalModel) || internal.length !== internalModel.length) {
    throw new Error('Internal debugging list disagrees with the WebUI model');
  }
  if (internal.some((entry, index) => canonical(entry.url) !== canonical(internalModel[index].url))) {
    throw new Error('Rendered internal debugging URL order differs from the WebUI model');
  }
  return {
    layout: 'webui',
    masterToggleEnabled: app.internalUisEnabled_,
    webui: {
      enabled: urls(webui.filter(entry => entry.linked)),
      disabled: urls(webui.filter(entry => !entry.linked)),
    },
    internalDebugging: {
      enabled: urls(internalModel.filter(entry => entry.enabled)),
      disabled: urls(internalModel.filter(entry => !entry.enabled)),
    },
    commands: urls(commands),
  };
}

try {
  const browser = await send('Browser.getVersion');
  const revision = browser.revision?.match(/[a-f0-9]{40}/)?.[0];
  const {targetInfos} = await send('Target.getTargets');
  const page = targetInfos.find(target => target.type === 'page');
  if (!page) throw new Error('Chrome did not open a blank tab');
  const {sessionId} = await send('Target.attachToTarget', {targetId: page.targetId, flatten: true});
  const identity = await readPage(sessionId, 'chrome://version/', readVersion);
  if (identity.match(/\d+\.\d+\.\d+\.\d+/)?.[0] !== expectedVersion ||
      !identity.includes('arm64') || arch() !== 'arm64' || !revision) {
    throw new Error(`Unexpected Chrome build: ${identity}`);
  }

  const {layout, masterToggleEnabled, webui, internalsSubpages, internalDebugging, commands} =
    await readPage(sessionId, 'chrome://chrome-urls/', readInventory);
  if (layout === 'webui' && masterToggleEnabled !== false) {
    throw new Error('Expected a fresh profile with the internal debugging toggle off');
  }
  const counts = {
    webui: webui.enabled.length + webui.disabled.length + (webui.listedOnly?.length ?? 0),
    webuiEnabled: webui.enabled.length,
    webuiDisabled: webui.disabled.length,
    ...(layout === 'legacy' && {
      webuiListedOnly: webui.listedOnly.length,
      internalsSubpages: internalsSubpages.length,
    }),
    internalDebugging: internalDebugging.enabled.length + internalDebugging.disabled.length,
    internalDebuggingConfigEnabled: internalDebugging.enabled.length,
    internalDebuggingConfigDisabled: internalDebugging.disabled.length,
    commands: commands.length,
  };
  const snapshot = {
    schemaVersion: 1,
    verifiedOn,
    capture: {
      product: 'Google Chrome for Testing',
      channel: 'Stable',
      version: expectedVersion,
      platform: 'macOS',
      architecture: 'arm64',
      chromiumRevision: revision,
      osKernelRelease: release(),
      profile: 'New temporary profile, signed out, with no copied variations seed or manually changed feature flags',
      launchMode: 'Headed desktop with background networking disabled and external page requests blocked by proxy and host resolution settings',
      launchArguments,
      method: layout === 'legacy'
        ? 'Read the rendered URL index using CDP. Legacy linked entries report list membership only.'
        : 'Read the rendered WebUI and command lists and cross-checked the internal-debugging entries against the WebUI model using CDP.',
      indexLayout: layout,
      ...(layout === 'webui' && {internalDebuggingMasterToggleEnabled: masterToggleEnabled}),
    },
    counts,
    webui,
    ...(layout === 'legacy' && {internalsSubpages}),
    internalDebugging,
    commands,
  };
  console.log(JSON.stringify(snapshot, null, 2));
} finally {
  // Close the local debugging pipe and give Chrome time to reap its helpers.
  if (chrome.exitCode === null && chrome.signalCode === null) {
    try {
      await send('Browser.close');
    } catch {
      // The browser can close the pipe before acknowledging this command.
    }
  }
  chrome.stdio[3].end();
  const killTimer = setTimeout(() => chrome.kill('SIGKILL'), 3_000);
  await exited;
  clearTimeout(killTimer);
  await rm(profile, {recursive: true, force: true, maxRetries: 3});
}
