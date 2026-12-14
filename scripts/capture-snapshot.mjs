#!/usr/bin/env node

import {arch, platform, release} from 'node:os';
import {withChrome} from './chrome-session.mjs';

const [executable, expectedVersion, verifiedOn] = process.argv.slice(2);
if (!executable || !/^\d+\.\d+\.\d+\.\d+$/.test(expectedVersion ?? '') ||
    !/^\d{4}-\d{2}-\d{2}$/.test(verifiedOn ?? '') || platform() !== 'darwin') {
  console.error('Usage on macOS: node scripts/capture-snapshot.mjs CHROME_EXECUTABLE VERSION YYYY-MM-DD');
  process.exit(2);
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

await withChrome(executable, async ({identity, version, revision, launchArguments, readPage}) => {
  if (version !== expectedVersion || !identity.includes('arm64') || arch() !== 'arm64' || !revision) {
    throw new Error(`Unexpected Chrome build: ${identity}`);
  }

  const {layout, masterToggleEnabled, webui, internalsSubpages, internalDebugging, commands} =
    await readPage('chrome://chrome-urls/', readInventory);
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
});
