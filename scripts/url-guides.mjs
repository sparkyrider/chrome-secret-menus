// Editorial context for the addresses that benefit from a dedicated guide.
// The archive generator supplies the evidence, version ranges and cross-links.
export const details = {
  'chrome-urls': {
    title: 'Find hidden Chrome menus',
    answer: 'Enter `chrome://chrome-urls` in the address bar. The list comes from the browser you are running. `chrome://about` opens the same index. A disabled entry appears as text.',
    check: 'The Chrome 134 and 135 captures show the transition to a separate internal debugging list. If a page is still disabled after the switch is on, check for a separate feature or profile requirement.',
    guide: 'chrome-urls', related: ['version', 'flags', 'policy'],
  },
  version: {
    title: 'Identify the exact Chrome build',
    answer: 'Copy the full four-part version and the operating system to match a release or reproduce an issue. The first number alone identifies only the milestone.',
    check: 'Use `chrome://settings/help` to check for updates in regular Chrome. Before sharing a report, remove profile paths and command-line values that could identify your machine.',
    guide: 'version', related: ['chrome-urls', 'settings'],
  },
  gpu: {
    title: 'Read the GPU report',
    answer: 'Start with **Graphics Feature Status**. Check Video Decode for playback issues or WebGL for a rendering issue. Each row can report a different acceleration status.',
    check: 'Looking for **Copy Report to Clipboard**? The Chrome 117 capture shows that button. In Chrome 118, **Download Report to File** replaces it. Review the report before sharing device details.',
    guide: 'gpu', related: ['media-internals', 'settings', 'version'],
  },
  'media-internals': {
    title: 'Investigate video playback',
    answer: 'Use the player list to inspect playback events, properties and errors for an active media session. The GPU report describes capabilities, while this page records what happened to a player.',
    check: 'Reproduce the issue once and match the player to the time of the error. Player details can contain media URLs. Remove private addresses before sharing a report.',
    guide: 'gpu', related: ['gpu', 'version'],
  },
  'net-internals': {
    title: 'Find the old network tools',
    answer: 'The live Events viewer moved out of Chrome. Our Linux snapshots show the viewer in Chromium 70 and a redirect notice in Chromium 71. Use `chrome://net-export` for a new network log.',
    check: 'For DNS controls, look for `chrome://net-internals/#dns`. Other panels, including sockets and proxy information, vary by release. The Events tab change did not remove the entire page.',
    guide: 'network', related: ['net-export', 'policy'],
  },
  'net-export': {
    title: 'Capture a Chrome network log',
    answer: 'Start logging, reproduce the connection problem once, then stop logging. Write down when the failure happened so you can locate the relevant events in a NetLog viewer.',
    check: 'Check the output format your viewer supports. The Chrome 152 comparison shows the additional NDJSON option. Logs can contain sensitive browsing information. Keep them local and review before sharing.',
    guide: 'network', related: ['net-internals', 'version'],
  },
  discards: {
    title: 'Investigate reloading tabs',
    answer: 'Start with **Settings → Performance** and check Memory Saver. Chrome can free a background tab’s memory and reload it on return.',
    check: '**Caution.** Chrome for Testing 159.0.8154.59 on macOS arm64 closed when the collector opened this page. Use the earlier screenshots if you have work open. A registered entry does not guarantee a successful visit.',
    guide: 'tabs', related: ['crashes', 'settings', 'chrome-urls'],
  },
  crashes: {
    title: 'Check Chrome crash records',
    answer: 'Look for a crash record near the time a tab or window closed. A reload can also happen after memory pressure or a discard.',
    check: 'Reporting settings influence what appears and whether a report has an upload ID. An empty list alone cannot identify the cause of a reload.',
    guide: 'tabs', related: ['discards', 'version'],
  },
  settings: {
    title: 'Find permissions and performance settings',
    answer: 'Use `chrome://settings/content` for permissions, `chrome://settings/content/all` for site data, or `chrome://settings/performance` for Memory Saver.',
    check: 'If an option is locked, check the policy page before changing anything. For a camera or microphone problem, check both site permissions and operating system permissions.',
    guide: 'site-permissions', related: ['content-settings', 'policy', 'discards'],
  },
  'content-settings': {
    title: 'Inspect content setting rules',
    answer: 'The internal rules diagnostic is separate from the permissions editor. To change a site permission, use `chrome://settings/content`.',
    check: 'The rules diagnostic appears in the Chrome 153 internal debugging list. Compare the rule for the site with the category default and check for a managed policy.',
    guide: 'site-permissions', related: ['settings', 'policy', 'chrome-urls'],
  },
  policy: {
    title: 'Check managed Chrome settings',
    answer: 'Search for the relevant policy name. Read its source, scope and status to see whether it applies to this browser or profile.',
    check: 'A policy can be present with an error or ignored status. Record the status alongside the version. Redact organization-specific values from screenshots.',
    guide: 'policy', related: ['management', 'settings', 'version'],
  },
  management: {
    title: 'Check whether Chrome is managed',
    answer: 'Read the management summary to see what Chrome reports about browser or profile management. For a particular setting, switch to `chrome://policy`.',
    check: 'Compare the affected profile with the one used for the report. A management notice alone does not tell you which policy controls a setting.',
    guide: 'policy', related: ['policy', 'version'],
  },
  flags: {
    title: 'Inspect experimental Chrome flags',
    answer: 'Search by feature name or identifier. Record the current value, platform and version before trying to reproduce a change. Experiments can disappear between milestones.',
    check: 'Compare with a fresh profile on the same build. An experiment set to Default can behave differently across releases. [Chrome flags documentation](https://developer.chrome.com/docs/web-platform/chrome-flags)',
    guide: 'flags', related: ['version', 'chrome-urls'],
  },
  downloads: {
    title: 'Locate downloaded files and their history',
    answer: 'Open the downloads list to check recent download entries. A history entry can remain after the file itself moves.',
    check: 'If the page looks unfamiliar, compare the toolbar redesign and the later **Download History** label below. Use `chrome://settings/downloads` for the configured destination.',
    related: ['history', 'settings'],
  },
  history: {
    title: 'Find a previously visited page',
    answer: 'Search browsing history in the profile that opened the page. Use `chrome://downloads` for downloaded items.',
    check: 'The History side panel and the full history page have separate addresses. If a panel is unavailable, check the full page. Avoid sharing URLs and search terms in screenshots.',
    related: ['downloads', 'settings'],
  },
  'iwa-dev': {
    title: 'Check Isolated Web App developer controls',
    answer: 'Opening the tool and managing development apps are separate capabilities. The Chrome 159 comparison shows the Developer mode switch.',
    check: 'Compare the build and profile against the screenshots before assuming a control is missing. [Chromium’s IWA tool documentation](https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/chrome/browser/ui/webui/iwa_dev/README.md)',
    related: ['version', 'chrome-urls'],
  },
  omnibox: {
    title: 'Find the renamed address bar diagnostic',
    answer: 'In Chrome 157 the old address redirects to `chrome://omnibox-internals`. The destination requires the internal debugging switch.',
    check: 'Compare the [rename and redirect evidence](../menu-history.md#recent-retirements-renames-and-gates) with the earlier screenshot timeline. The old name can still resolve after leaving the index.',
    guide: 'chrome-urls', related: ['omnibox-internals', 'chrome-urls'],
  },
  'omnibox-internals': {
    title: 'Inspect address bar suggestions',
    answer: 'This internal diagnostic succeeds `chrome://omnibox`. Check the internal debugging list in your build if the page is unavailable.',
    check: 'Inspect only test queries in a disposable profile. Suggestions may reveal private history. [Compare Chrome 156 and 157](../menu-history.md#recent-retirements-renames-and-gates).',
    guide: 'chrome-urls', related: ['omnibox', 'chrome-urls'],
  },
  craft: {
    title: 'Why Craft is disabled',
    answer: 'Chrome 159 lists Craft among regular URLs. It was disabled in the clean Chrome for Testing profile. The internal debugging switch does not control this entry.',
    check: 'Check the [separate Craft feature requirement](https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/chrome/browser/ui/webui/craft/craft_ui.cc#22). The screenshot shows registration only.',
    timeline: 'chrome-urls', guide: 'chrome-urls', related: ['chrome-urls', 'version'],
  },
};

export function detailForView(view) {
  if (view.startsWith('chrome-urls-')) return 'chrome-urls';
  if (view.startsWith('settings-')) return 'settings';
  return Object.hasOwn(details, view) ? view : null;
}

export function renderGuide(host, ranges, changes, labels, latest) {
  const {title, answer, check, related, guide, timeline = host} = details[host];
  const release = n => `[Chrome ${n}](../releases/chrome-${n}.md)`;
  const evidence = {source: 'Release source', contemporary: 'Same-era source', runtime: 'Browser capture'};
  const current = ranges.filter(r => r.through === latest);
  const observations = current.map(r => `${labels[r.group]} (${r.state ?? evidence[r.evidence]})`);
  const status = observations.length ? observations.join(', ') : 'Absent from this index. Check aliases and redirects.';
  const matches = changes.filter(c => host === 'craft' ? c.id === 'craft-appears-in-the-url-index' :
    detailForView(c.after.page) === host);
  return [
    `# \`chrome://${host}\` — ${title}`, '', answer, '',
    `**${release(latest)}** · ${status}`, '',
    '## What to check', '', check, '',
    ...(guide ? [`[Troubleshooting guide](../guides/${guide}.md)`, ''] : []),
    '## Screenshots and changes', '',
    ...matches.map(c => `- [${c.title}](../screenshots/visual-changes.md#${c.id})`),
    `- [Screenshot timeline for \`chrome://${timeline}\`](../screenshots/pages/${timeline}.md)`, '',
    '## Where this address appears', '',
    'Each range covers consecutive observations. Follow a version for its build and source. A registration alone cannot confirm that a page opens. The archive records observations, so the first one may be later than the actual introduction.', '',
    '| Milestones | Evidence | List | Observed state |', '| --- | --- | --- | --- |',
    ...ranges.toReversed().map(r => {
      const span = r.from === r.through ? release(r.from) : `${release(r.from)} – ${release(r.through)}`;
      return `| ${span} | ${evidence[r.evidence]} | ${labels[r.group]} | ${r.state ?? 'Source registration'} |`;
    }), '',
    '## Related pages', '',
    related.map(k => `[\`chrome://${k}\`](${k}.md)`).join(' · '), '',
    '[Updated Master List](../../README.md#updated-master-list) · [All URL histories](README.md) · [How we verify menus](../about.md)', '',
  ].join('\n');
}
