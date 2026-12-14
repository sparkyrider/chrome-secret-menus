# Chrome 145

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 146 →](chrome-146.md) · [← Chrome 144](chrome-144.md)

**Stable announcement** · [February 10, 2026](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop_10.html) · Indexed build `145.0.7632.45`

**Evidence** · Exact Chrome for Testing `145.0.7632.45` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-145.0.7632.45-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/145.0.7632.45/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`7ad2aeb6be38786b2bf653d667d3df01e68d3c40`](https://chromium.googlesource.com/chromium/src/+/7ad2aeb6be38786b2bf653d667d3df01e68d3c40).

The WebUI index reports configuration state. Internal debugging pages have a separate master toggle, which was off during the capture. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 145.0.7632.45](../screenshots/builds/chrome-for-testing-145.0.7632.45-macos-arm64.md).

## Changes from the previous release

Compared with [Chrome 144](chrome-144.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 144 | This release |
| --- | --- | --- | --- |
| `chrome://reload-button.top-chrome` | Left this list | Disabled | — |
| `chrome://traces` | Entered this list | — | Enabled |
| `chrome://traces-internals` | Entered this list | — | Enabled |
| `chrome://updater` | State changed | Enabled | Disabled |
| `chrome://webui-toolbar.top-chrome` | Entered this list | — | Disabled |

### Changes in Internal Debugging Page URLs

| URL | Observation | Chrome 144 | This release |
| --- | --- | --- | --- |
| `chrome://traces` | Left this list | Configuration enabled | — |
| `chrome://traces-internals` | Left this list | Configuration enabled | — |
| `chrome://unexportable-keys-internals` | Entered this list | — | Configuration disabled |

## URL inventory

### Chrome URL index hosts

| URL | Observation |
| --- | --- |
| `chrome://accessibility` | Enabled |
| `chrome://actor-overlay` | Enabled |
| `chrome://app-service-internals` | Enabled |
| `chrome://app-settings` | Enabled |
| `chrome://apps` | Enabled |
| `chrome://attribution-internals` | Enabled |
| `chrome://autofill-internals` | Enabled |
| `chrome://batch-upload` | Enabled |
| `chrome://blob-internals` | Enabled |
| `chrome://bluetooth-internals` | Enabled |
| `chrome://bookmarks` | Enabled |
| `chrome://bookmarks-side-panel.top-chrome` | Enabled |
| `chrome://browser-switch` | Enabled |
| `chrome://certificate-manager` | Enabled |
| `chrome://chrome` | Enabled |
| `chrome://chrome-signin` | Enabled |
| `chrome://chrome-urls` | Enabled |
| `chrome://compare` | Enabled |
| `chrome://components` | Enabled |
| `chrome://connection-help` | Enabled |
| `chrome://connection-monitoring-detected` | Enabled |
| `chrome://connectors-internals` | Enabled |
| `chrome://crashes` | Enabled |
| `chrome://credits` | Enabled |
| `chrome://customize-chrome-side-panel.top-chrome` | Enabled |
| `chrome://debug-webuis-disabled` | Enabled |
| `chrome://device-log` | Enabled |
| `chrome://dino` | Enabled |
| `chrome://downloads` | Enabled |
| `chrome://extensions` | Enabled |
| `chrome://extensions-internals` | Enabled |
| `chrome://extensions-zero-state` | Enabled |
| `chrome://feedback` | Enabled |
| `chrome://flags` | Enabled |
| `chrome://gcm-internals` | Enabled |
| `chrome://glic` | Enabled |
| `chrome://glic-fre` | Enabled |
| `chrome://gpu` | Enabled |
| `chrome://histograms` | Enabled |
| `chrome://history` | Enabled |
| `chrome://history-clusters-side-panel.top-chrome` | Enabled |
| `chrome://history-side-panel.top-chrome` | Enabled |
| `chrome://history-sync-optin` | Enabled |
| `chrome://indexeddb-internals` | Enabled |
| `chrome://inspect` | Enabled |
| `chrome://internals` | Enabled |
| `chrome://intro` | Enabled |
| `chrome://managed-user-profile-notice` | Enabled |
| `chrome://management` | Enabled |
| `chrome://media-engagement` | Enabled |
| `chrome://media-internals` | Enabled |
| `chrome://metrics-internals` | Enabled |
| `chrome://net-export` | Enabled |
| `chrome://net-internals` | Enabled |
| `chrome://new-tab-page` | Enabled |
| `chrome://new-tab-page-third-party` | Enabled |
| `chrome://newtab-footer` | Enabled |
| `chrome://ntp-tiles-internals` | Enabled |
| `chrome://on-device-translation-internals` | Enabled |
| `chrome://password-manager` | Enabled |
| `chrome://password-manager-internals` | Enabled |
| `chrome://policy` | Enabled |
| `chrome://predictors` | Enabled |
| `chrome://print` | Enabled |
| `chrome://privacy-sandbox-dialog` | Enabled |
| `chrome://privacy-sandbox-internals` | Enabled |
| `chrome://private-aggregation-internals` | Enabled |
| `chrome://process-internals` | Enabled |
| `chrome://profile-customization` | Enabled |
| `chrome://profile-internals` | Enabled |
| `chrome://profile-picker` | Enabled |
| `chrome://quota-internals` | Enabled |
| `chrome://read-later.top-chrome` | Enabled |
| `chrome://reset-password` | Enabled |
| `chrome://saved-tab-groups-unsupported` | Enabled |
| `chrome://segmentation-internals` | Enabled |
| `chrome://serviceworker-internals` | Enabled |
| `chrome://settings` | Enabled |
| `chrome://shopping-insights-side-panel.top-chrome` | Enabled |
| `chrome://signin-dice-web-intercept.top-chrome` | Enabled |
| `chrome://signin-email-confirmation` | Enabled |
| `chrome://signin-error` | Enabled |
| `chrome://signin-internals` | Enabled |
| `chrome://signout-confirmation` | Enabled |
| `chrome://site-engagement` | Enabled |
| `chrome://suggest-internals` | Enabled |
| `chrome://support-tool` | Enabled |
| `chrome://sync-confirmation` | Enabled |
| `chrome://sync-internals` | Enabled |
| `chrome://system` | Enabled |
| `chrome://tab-search.top-chrome` | Enabled |
| `chrome://terms` | Enabled |
| `chrome://topics-internals` | Enabled |
| `chrome://traces` | Enabled |
| `chrome://traces-internals` | Enabled |
| `chrome://translate-internals` | Enabled |
| `chrome://usb-internals` | Enabled |
| `chrome://version` | Enabled |
| `chrome://view-cert` | Enabled |
| `chrome://watermark` | Enabled |
| `chrome://web-app-internals` | Enabled |
| `chrome://webrtc-internals` | Enabled |
| `chrome-untrusted://data-sharing` | Enabled |
| `chrome-untrusted://lens` | Enabled |
| `chrome-untrusted://lens-overlay` | Enabled |
| `chrome-untrusted://print` | Enabled |
| `chrome-untrusted://privacy-sandbox-dialog` | Enabled |
| `chrome-untrusted://read-anything-side-panel.top-chrome` | Enabled |
| `chrome://access-code-cast` | Disabled |
| `chrome://comments-side-panel.top-chrome` | Disabled |
| `chrome://contextual-tasks` | Disabled |
| `chrome://newtab` | Disabled |
| `chrome://omnibox-popup.top-chrome` | Disabled |
| `chrome://search-engine-choice` | Disabled |
| `chrome://tab-group-home` | Disabled |
| `chrome://updater` | Disabled |
| `chrome://webui-browser` | Disabled |
| `chrome://webui-toolbar.top-chrome` | Disabled |
| `chrome://whats-new` | Disabled |
| `chrome-untrusted://compose` | Disabled |
| `chrome-untrusted://ntp-microsoft-auth` | Disabled |

### Internal Debugging Page URLs

| URL | Observation |
| --- | --- |
| `chrome://actor-internals` | Configuration enabled |
| `chrome://autofill-ml-internals` | Configuration enabled |
| `chrome://color-pipeline-internals` | Configuration enabled |
| `chrome://commerce-internals` | Configuration enabled |
| `chrome://data-sharing-internals` | Configuration enabled |
| `chrome://discards` | Configuration enabled |
| `chrome://download-internals` | Configuration enabled |
| `chrome://family-link-user-internals` | Configuration enabled |
| `chrome://history-clusters-internals` | Configuration enabled |
| `chrome://infobar-internals` | Configuration enabled |
| `chrome://interstitials` | Configuration enabled |
| `chrome://local-state` | Configuration enabled |
| `chrome://location-internals` | Configuration enabled |
| `chrome://media-router-internals` | Configuration enabled |
| `chrome://memory-internals` | Configuration enabled |
| `chrome://network-errors` | Configuration enabled |
| `chrome://omnibox` | Configuration enabled |
| `chrome://on-device-internals` | Configuration enabled |
| `chrome://optimization-guide-internals` | Configuration enabled |
| `chrome://profile-internals` | Configuration enabled |
| `chrome://regional-capabilities-internals` | Configuration enabled |
| `chrome://safe-browsing` | Configuration enabled |
| `chrome://tracing` | Configuration enabled |
| `chrome://ukm` | Configuration enabled |
| `chrome://user-actions` | Configuration enabled |
| `chrome://user-education-internals` | Configuration enabled |
| `chrome://webrtc-logs` | Configuration enabled |
| `chrome://webui-gallery` | Configuration enabled |
| `chrome://webuijserror` | Configuration enabled |
| `chrome://legion-internals` | Configuration disabled |
| `chrome://tab-strip-internals` | Configuration disabled |
| `chrome://unexportable-keys-internals` | Configuration disabled |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

| URL | Observation |
| --- | --- |
| `chrome://badcastcrash` | Listed command |
| `chrome://inducebrowsercrashforrealz` | Listed command |
| `chrome://inducebrowserdcheckforrealz` | Listed command |
| `chrome://crash` | Listed command |
| `chrome://crash/rust` | Listed command |
| `chrome://crashdump` | Listed command |
| `chrome://kill` | Listed command |
| `chrome://hang` | Listed command |
| `chrome://shorthang` | Listed command |
| `chrome://gpuclean` | Listed command |
| `chrome://gpucrash` | Listed command |
| `chrome://gpuhang` | Listed command |
| `chrome://memory-exhaust` | Listed command |
| `chrome://memory-pressure-critical` | Listed command |
| `chrome://memory-pressure-moderate` | Listed command |
| `chrome://webuijserror` | Listed command |
| `chrome://quit` | Listed command |
| `chrome://restart` | Listed command |

## Desktop Stable builds

**Indexed build** · `145.0.7632.45`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `145.0.7632.162` | 2026-03-10 | `145.0.7632.161` | [`82fbbaaf4ddb`](https://chromium.googlesource.com/chromium/src/+/82fbbaaf4ddb6ea3830130177ef9201f575a92cf) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `145.0.7632.162` | 2026-03-10 | `145.0.7632.161` | [`82fbbaaf4ddb`](https://chromium.googlesource.com/chromium/src/+/82fbbaaf4ddb6ea3830130177ef9201f575a92cf) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `145.0.7632.161` | 2026-03-05 | `145.0.7632.160` | [`1ba6b4b4e4cb`](https://chromium.googlesource.com/chromium/src/+/1ba6b4b4e4cb978378390eaf8129d1c4e7a69cf8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `145.0.7632.161` | 2026-03-05 | `145.0.7632.160` | [`1ba6b4b4e4cb`](https://chromium.googlesource.com/chromium/src/+/1ba6b4b4e4cb978378390eaf8129d1c4e7a69cf8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `145.0.7632.160` | 2026-03-03 | `145.0.7632.159` | [`662e0d7961bd`](https://chromium.googlesource.com/chromium/src/+/662e0d7961bd91ebe77fe6c52f369e45647af51c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `145.0.7632.160` | 2026-03-03 | `145.0.7632.159` | [`662e0d7961bd`](https://chromium.googlesource.com/chromium/src/+/662e0d7961bd91ebe77fe6c52f369e45647af51c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `145.0.7632.159` | 2026-03-03 | `145.0.7632.119` | [`838c69b2e5b8`](https://chromium.googlesource.com/chromium/src/+/838c69b2e5b8cd00a916e35097249bc20eb25a0a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `145.0.7632.159` | 2026-03-03 | `145.0.7632.119` | [`838c69b2e5b8`](https://chromium.googlesource.com/chromium/src/+/838c69b2e5b8cd00a916e35097249bc20eb25a0a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `145.0.7632.159` | 2026-03-03 | `145.0.7632.116` | [`838c69b2e5b8`](https://chromium.googlesource.com/chromium/src/+/838c69b2e5b8cd00a916e35097249bc20eb25a0a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `145.0.7632.119` | 2026-03-03 | `145.0.7632.118` | [`0a1186796f28`](https://chromium.googlesource.com/chromium/src/+/0a1186796f28eb9d7e236aaf9f92a8ad22f72839) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `145.0.7632.119` | 2026-03-03 | `145.0.7632.118` | [`0a1186796f28`](https://chromium.googlesource.com/chromium/src/+/0a1186796f28eb9d7e236aaf9f92a8ad22f72839) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `145.0.7632.118` | 2026-02-25 | `145.0.7632.117` | [`349c1994ccbb`](https://chromium.googlesource.com/chromium/src/+/349c1994ccbb7394ada1a11d91a7031d2a321cb3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `145.0.7632.118` | 2026-02-25 | `145.0.7632.117` | [`349c1994ccbb`](https://chromium.googlesource.com/chromium/src/+/349c1994ccbb7394ada1a11d91a7031d2a321cb3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `145.0.7632.117` | 2026-02-23 | `145.0.7632.116` | [`de4e5d6e13b9`](https://chromium.googlesource.com/chromium/src/+/de4e5d6e13b995f5e04137970c0e8ec456017467) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `145.0.7632.117` | 2026-02-23 | `145.0.7632.116` | [`de4e5d6e13b9`](https://chromium.googlesource.com/chromium/src/+/de4e5d6e13b995f5e04137970c0e8ec456017467) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `145.0.7632.116` | 2026-02-23 | `145.0.7632.111` | [`7d28075c6a9b`](https://chromium.googlesource.com/chromium/src/+/7d28075c6a9ba147e6df449209001258bb82a122) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop_23.html) |
| Windows | `145.0.7632.116` | 2026-02-23 | `145.0.7632.111` | [`7d28075c6a9b`](https://chromium.googlesource.com/chromium/src/+/7d28075c6a9ba147e6df449209001258bb82a122) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop_23.html) |
| Linux | `145.0.7632.116` | 2026-02-23 | `145.0.7632.109` | [`7d28075c6a9b`](https://chromium.googlesource.com/chromium/src/+/7d28075c6a9ba147e6df449209001258bb82a122) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop_23.html) |
| macOS | `145.0.7632.111` | 2026-02-23 | `145.0.7632.110` | [`7022a282e70f`](https://chromium.googlesource.com/chromium/src/+/7022a282e70f80ed1e1fc587f81fef833b29ac4d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `145.0.7632.111` | 2026-02-23 | `145.0.7632.110` | [`7022a282e70f`](https://chromium.googlesource.com/chromium/src/+/7022a282e70f80ed1e1fc587f81fef833b29ac4d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `145.0.7632.110` | 2026-02-18 | `145.0.7632.109` | [`26962b44c2d9`](https://chromium.googlesource.com/chromium/src/+/26962b44c2d9a1f7ef8e24dd9e3c9151ea8bd463) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `145.0.7632.110` | 2026-02-18 | `145.0.7632.109` | [`26962b44c2d9`](https://chromium.googlesource.com/chromium/src/+/26962b44c2d9a1f7ef8e24dd9e3c9151ea8bd463) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `145.0.7632.109` | 2026-02-18 | `145.0.7632.77` | [`61eff07de4f3`](https://chromium.googlesource.com/chromium/src/+/61eff07de4f37ac1c6969c91034a447ef6cd394d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop_18.html) |
| Windows | `145.0.7632.109` | 2026-02-18 | `145.0.7632.77` | [`61eff07de4f3`](https://chromium.googlesource.com/chromium/src/+/61eff07de4f37ac1c6969c91034a447ef6cd394d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop_18.html) |
| Linux | `145.0.7632.109` | 2026-02-18 | `145.0.7632.75` | [`61eff07de4f3`](https://chromium.googlesource.com/chromium/src/+/61eff07de4f37ac1c6969c91034a447ef6cd394d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop_18.html) |
| macOS | `145.0.7632.77` | 2026-02-18 | `145.0.7632.76` | [`da516187054a`](https://chromium.googlesource.com/chromium/src/+/da516187054a90a4669ee732027b919261341392) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `145.0.7632.77` | 2026-02-18 | `145.0.7632.76` | [`da516187054a`](https://chromium.googlesource.com/chromium/src/+/da516187054a90a4669ee732027b919261341392) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `145.0.7632.76` | 2026-02-13 | `145.0.7632.75` | [`ee36f024f43a`](https://chromium.googlesource.com/chromium/src/+/ee36f024f43a5615aa1aea2186a06e5cabc45bb7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `145.0.7632.76` | 2026-02-13 | `145.0.7632.75` | [`ee36f024f43a`](https://chromium.googlesource.com/chromium/src/+/ee36f024f43a5615aa1aea2186a06e5cabc45bb7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `145.0.7632.75` | 2026-02-13 | `145.0.7632.68` | [`ab0b95409566`](https://chromium.googlesource.com/chromium/src/+/ab0b95409566de9da1ed76e690022f774aec7793) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop_13.html) |
| Windows | `145.0.7632.75` | 2026-02-13 | `145.0.7632.68` | [`ab0b95409566`](https://chromium.googlesource.com/chromium/src/+/ab0b95409566de9da1ed76e690022f774aec7793) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop_13.html) |
| Linux | `145.0.7632.75` | 2026-02-13 | `145.0.7632.67` | [`ab0b95409566`](https://chromium.googlesource.com/chromium/src/+/ab0b95409566de9da1ed76e690022f774aec7793) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop_13.html) |
| macOS | `145.0.7632.68` | 2026-02-12 | `145.0.7632.46` | [`1f7651def409`](https://chromium.googlesource.com/chromium/src/+/1f7651def4096c31ade7c4e6f6737c3280b1137d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop_12.html) |
| Windows | `145.0.7632.68` | 2026-02-12 | `145.0.7632.46` | [`1f7651def409`](https://chromium.googlesource.com/chromium/src/+/1f7651def4096c31ade7c4e6f6737c3280b1137d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop_12.html) |
| Linux | `145.0.7632.67` | 2026-02-12 | `145.0.7632.45` | [`87da8db4955d`](https://chromium.googlesource.com/chromium/src/+/87da8db4955d72b610645049c3458f787e7aaf0e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop_12.html) |
| Linux | `145.0.7632.45` | 2026-02-10 | `144.0.7559.132` | [`7ad2aeb6be38`](https://chromium.googlesource.com/chromium/src/+/7ad2aeb6be38786b2bf653d667d3df01e68d3c40) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop_10.html) |
| macOS | `145.0.7632.46` | 2026-02-04 | `145.0.7632.45` | [`9b899469dedf`](https://chromium.googlesource.com/chromium/src/+/9b899469dedfaf361cc58bf677a62bd930371853) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `145.0.7632.46` | 2026-02-04 | `145.0.7632.45` | [`9b899469dedf`](https://chromium.googlesource.com/chromium/src/+/9b899469dedfaf361cc58bf677a62bd930371853) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `145.0.7632.45` | 2026-02-04 | `145.0.7632.26` | [`7ad2aeb6be38`](https://chromium.googlesource.com/chromium/src/+/7ad2aeb6be38786b2bf653d667d3df01e68d3c40) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `145.0.7632.45` | 2026-02-04 | `145.0.7632.26` | [`7ad2aeb6be38`](https://chromium.googlesource.com/chromium/src/+/7ad2aeb6be38786b2bf653d667d3df01e68d3c40) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `145.0.7632.26` | 2026-01-28 | `144.0.7559.111` | [`e4b8a7b2a2df`](https://chromium.googlesource.com/chromium/src/+/e4b8a7b2a2dfe055d7ff4f39ef1cd5b454ead0e7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `145.0.7632.26` | 2026-01-28 | `144.0.7559.111` | [`e4b8a7b2a2df`](https://chromium.googlesource.com/chromium/src/+/e4b8a7b2a2dfe055d7ff4f39ef1cd5b454ead0e7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
