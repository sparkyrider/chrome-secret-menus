# Chrome 125

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 126 →](chrome-126.md) · [← Chrome 124](chrome-124.md)

**Stable announcement** · [May 15, 2024](https://chromereleases.googleblog.com/2024/05/stable-channel-update-for-desktop_15.html) · Indexed build `125.0.6422.60`

**Evidence** · Exact Chrome for Testing `125.0.6422.60` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-125.0.6422.60-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/125.0.6422.60/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`3ac3319bff9f3e139d632e3d195e3d2d43d86e37`](https://chromium.googlesource.com/chromium/src/+/3ac3319bff9f3e139d632e3d195e3d2d43d86e37).

This build displayed the legacy index. It reported list membership for linked pages. The separate internals subsection appears below when the build rendered it. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 125.0.6422.60](../screenshots/builds/chrome-for-testing-125.0.6422.60-macos-arm64.md).

## Visual changes

- [Downloads becomes Download History](../screenshots/visual-changes.md#downloads-becomes-download-history)

Related guides · [`chrome://downloads`](../urls/downloads.md)

## Changes from the previous release

Compared with [Chrome 124](chrome-124.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 124 | This release |
| --- | --- | --- | --- |
| `chrome://data-sharing-internals` | Entered this list | — | Listed |
| `chrome://feedback` | Entered this list | — | Listed |
| `chrome://lens-search-bubble` | Entered this list | — | Listed |

## URL inventory

### Chrome URL index hosts

| URL | Observation |
| --- | --- |
| `chrome://about` | Listed |
| `chrome://accessibility` | Listed |
| `chrome://app-service-internals` | Listed |
| `chrome://app-settings` | Listed |
| `chrome://apps` | Listed |
| `chrome://attribution-internals` | Listed |
| `chrome://autofill-internals` | Listed |
| `chrome://blob-internals` | Listed |
| `chrome://bluetooth-internals` | Listed |
| `chrome://bookmarks` | Listed |
| `chrome://chrome-urls` | Listed |
| `chrome://commerce-internals` | Listed |
| `chrome://compare` | Listed |
| `chrome://components` | Listed |
| `chrome://connectors-internals` | Listed |
| `chrome://crashes` | Listed |
| `chrome://credits` | Listed |
| `chrome://data-sharing-internals` | Listed |
| `chrome://device-log` | Listed |
| `chrome://dino` | Listed |
| `chrome://discards` | Listed |
| `chrome://download-internals` | Listed |
| `chrome://downloads` | Listed |
| `chrome://extensions` | Listed |
| `chrome://extensions-internals` | Listed |
| `chrome://family-link-user-internals` | Listed |
| `chrome://feedback` | Listed |
| `chrome://flags` | Listed |
| `chrome://gcm-internals` | Listed |
| `chrome://gpu` | Listed |
| `chrome://help` | Listed |
| `chrome://histograms` | Listed |
| `chrome://history` | Listed |
| `chrome://history-clusters-internals` | Listed |
| `chrome://indexeddb-internals` | Listed |
| `chrome://inspect` | Listed |
| `chrome://interstitials` | Listed |
| `chrome://lens-search-bubble` | Listed |
| `chrome://local-state` | Listed |
| `chrome://management` | Listed |
| `chrome://media-engagement` | Listed |
| `chrome://media-internals` | Listed |
| `chrome://metrics-internals` | Listed |
| `chrome://net-export` | Listed |
| `chrome://net-internals` | Listed |
| `chrome://network-errors` | Listed |
| `chrome://new-tab-page` | Listed |
| `chrome://new-tab-page-third-party` | Listed |
| `chrome://newtab` | Listed |
| `chrome://ntp-tiles-internals` | Listed |
| `chrome://omnibox` | Listed |
| `chrome://on-device-internals` | Listed |
| `chrome://optimization-guide-internals` | Listed |
| `chrome://password-manager` | Listed |
| `chrome://password-manager-internals` | Listed |
| `chrome://policy` | Listed |
| `chrome://predictors` | Listed |
| `chrome://prefs-internals` | Listed |
| `chrome://print` | Listed |
| `chrome://private-aggregation-internals` | Listed |
| `chrome://process-internals` | Listed |
| `chrome://profile-internals` | Listed |
| `chrome://quota-internals` | Listed |
| `chrome://safe-browsing` | Listed |
| `chrome://serviceworker-internals` | Listed |
| `chrome://settings` | Listed |
| `chrome://signin-internals` | Listed |
| `chrome://site-engagement` | Listed |
| `chrome://suggest-internals` | Listed |
| `chrome://sync-internals` | Listed |
| `chrome://system` | Listed |
| `chrome://tab-search.top-chrome` | Listed |
| `chrome://terms` | Listed |
| `chrome://topics-internals` | Listed |
| `chrome://traces-internals` | Listed |
| `chrome://tracing` | Listed |
| `chrome://translate-internals` | Listed |
| `chrome://ukm` | Listed |
| `chrome://usb-internals` | Listed |
| `chrome://user-actions` | Listed |
| `chrome://version` | Listed |
| `chrome://web-app-internals` | Listed |
| `chrome://webrtc-internals` | Listed |
| `chrome://webrtc-logs` | Listed |
| `chrome://whats-new` | Listed |
| `chrome-untrusted://companion-side-panel.top-chrome` | Listed |
| `chrome-untrusted://compose` | Listed |
| `chrome-untrusted://hats` | Listed |
| `chrome-untrusted://lens` | Listed |
| `chrome-untrusted://print` | Listed |
| `chrome-untrusted://read-anything-side-panel.top-chrome` | Listed |

### Subpages under chrome://internals

| URL | Observation |
| --- | --- |
| `chrome://internals/session-service` | Listed |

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
| `chrome://quit` | Listed command |
| `chrome://restart` | Listed command |

## Desktop Stable builds

**Indexed build** · `125.0.6422.60`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `125.0.6422.176` | 2024-06-13 | `125.0.6422.144` | [`6386b7793965`](https://chromium.googlesource.com/chromium/src/+/6386b779396592934c4c6515726489391cf6219c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `125.0.6422.176` | 2024-06-13 | `125.0.6422.144` | [`6386b7793965`](https://chromium.googlesource.com/chromium/src/+/6386b779396592934c4c6515726489391cf6219c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `125.0.6422.144` | 2024-06-11 | `125.0.6422.143` | [`00151b6f23b1`](https://chromium.googlesource.com/chromium/src/+/00151b6f23b1867827b2262bda96f6d6aeb9371a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `125.0.6422.144` | 2024-06-11 | `125.0.6422.143` | [`00151b6f23b1`](https://chromium.googlesource.com/chromium/src/+/00151b6f23b1867827b2262bda96f6d6aeb9371a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `125.0.6422.143` | 2024-06-05 | `125.0.6422.142` | [`419fc08134c3`](https://chromium.googlesource.com/chromium/src/+/419fc08134c345e00fb493d54ad9585cecdbd034) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `125.0.6422.143` | 2024-06-05 | `125.0.6422.142` | [`419fc08134c3`](https://chromium.googlesource.com/chromium/src/+/419fc08134c345e00fb493d54ad9585cecdbd034) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `125.0.6422.142` | 2024-05-30 | `125.0.6422.141` | [`018a22c382fa`](https://chromium.googlesource.com/chromium/src/+/018a22c382fa9eec68d3d658f380093ecfe34d28) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `125.0.6422.142` | 2024-05-30 | `125.0.6422.141` | [`018a22c382fa`](https://chromium.googlesource.com/chromium/src/+/018a22c382fa9eec68d3d658f380093ecfe34d28) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `125.0.6422.141` | 2024-05-30 | `125.0.6422.114` | [`4b1e83937122`](https://chromium.googlesource.com/chromium/src/+/4b1e83937122185343ba92e909b021f307c719ca) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/05/stable-channel-update-for-desktop_30.html) |
| Windows | `125.0.6422.141` | 2024-05-30 | `125.0.6422.114` | [`4b1e83937122`](https://chromium.googlesource.com/chromium/src/+/4b1e83937122185343ba92e909b021f307c719ca) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/05/stable-channel-update-for-desktop_30.html) |
| Linux | `125.0.6422.141` | 2024-05-30 | `125.0.6422.112` | [`4b1e83937122`](https://chromium.googlesource.com/chromium/src/+/4b1e83937122185343ba92e909b021f307c719ca) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/05/stable-channel-update-for-desktop_30.html) |
| macOS | `125.0.6422.114` | 2024-05-30 | `125.0.6422.113` | [`457d70149965`](https://chromium.googlesource.com/chromium/src/+/457d70149965cebad452f7e37e8b5ec5b6dde5b4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `125.0.6422.114` | 2024-05-30 | `125.0.6422.113` | [`457d70149965`](https://chromium.googlesource.com/chromium/src/+/457d70149965cebad452f7e37e8b5ec5b6dde5b4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `125.0.6422.113` | 2024-05-23 | `125.0.6422.112` | [`fddfb547f6d3`](https://chromium.googlesource.com/chromium/src/+/fddfb547f6d37e736e58badf56553bf91f30b12e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `125.0.6422.113` | 2024-05-23 | `125.0.6422.112` | [`fddfb547f6d3`](https://chromium.googlesource.com/chromium/src/+/fddfb547f6d37e736e58badf56553bf91f30b12e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `125.0.6422.112` | 2024-05-23 | `125.0.6422.78` | [`e099925e675b`](https://chromium.googlesource.com/chromium/src/+/e099925e675bbb19c42822548f5175ab03a36a32) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/05/stable-channel-update-for-desktop_23.html) |
| Windows | `125.0.6422.112` | 2024-05-23 | `125.0.6422.78` | [`e099925e675b`](https://chromium.googlesource.com/chromium/src/+/e099925e675bbb19c42822548f5175ab03a36a32) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/05/stable-channel-update-for-desktop_23.html) |
| Linux | `125.0.6422.112` | 2024-05-23 | `125.0.6422.76` | [`e099925e675b`](https://chromium.googlesource.com/chromium/src/+/e099925e675bbb19c42822548f5175ab03a36a32) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/05/stable-channel-update-for-desktop_23.html) |
| macOS | `125.0.6422.78` | 2024-05-23 | `125.0.6422.77` | [`14db42ec38ad`](https://chromium.googlesource.com/chromium/src/+/14db42ec38aded3304a3e624a0a038e02956b87e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `125.0.6422.78` | 2024-05-23 | `125.0.6422.77` | [`14db42ec38ad`](https://chromium.googlesource.com/chromium/src/+/14db42ec38aded3304a3e624a0a038e02956b87e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `125.0.6422.77` | 2024-05-23 | `125.0.6422.76` | [`ffcd487d15ad`](https://chromium.googlesource.com/chromium/src/+/ffcd487d15ad92ad0b5766086df5ff354a67a458) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `125.0.6422.77` | 2024-05-23 | `125.0.6422.76` | [`ffcd487d15ad`](https://chromium.googlesource.com/chromium/src/+/ffcd487d15ad92ad0b5766086df5ff354a67a458) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `125.0.6422.76` | 2024-05-21 | `125.0.6422.60` | [`67dcf7562b8f`](https://chromium.googlesource.com/chromium/src/+/67dcf7562b8fb4ab0819135589e37a97bcc8942c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/05/stable-channel-update-for-desktop_21.html) |
| Windows | `125.0.6422.76` | 2024-05-21 | `125.0.6422.60` | [`67dcf7562b8f`](https://chromium.googlesource.com/chromium/src/+/67dcf7562b8fb4ab0819135589e37a97bcc8942c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/05/stable-channel-update-for-desktop_21.html) |
| Linux | `125.0.6422.76` | 2024-05-21 | `125.0.6422.60` | [`67dcf7562b8f`](https://chromium.googlesource.com/chromium/src/+/67dcf7562b8fb4ab0819135589e37a97bcc8942c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/05/stable-channel-update-for-desktop_21.html) |
| macOS | `125.0.6422.61` | 2024-05-15 | `125.0.6422.60` | [`0e32b459e15a`](https://chromium.googlesource.com/chromium/src/+/0e32b459e15a72d5ffe73ffa8a7d92c2f278e1ff) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `125.0.6422.61` | 2024-05-15 | `125.0.6422.60` | [`0e32b459e15a`](https://chromium.googlesource.com/chromium/src/+/0e32b459e15a72d5ffe73ffa8a7d92c2f278e1ff) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `125.0.6422.60` | 2024-05-15 | `125.0.6422.41` | [`3ac3319bff9f`](https://chromium.googlesource.com/chromium/src/+/3ac3319bff9f3e139d632e3d195e3d2d43d86e37) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/05/stable-channel-update-for-desktop_15.html) |
| Windows | `125.0.6422.60` | 2024-05-15 | `125.0.6422.41` | [`3ac3319bff9f`](https://chromium.googlesource.com/chromium/src/+/3ac3319bff9f3e139d632e3d195e3d2d43d86e37) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/05/stable-channel-update-for-desktop_15.html) |
| Linux | `125.0.6422.60` | 2024-05-15 | `124.0.6367.207` | [`3ac3319bff9f`](https://chromium.googlesource.com/chromium/src/+/3ac3319bff9f3e139d632e3d195e3d2d43d86e37) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/05/stable-channel-update-for-desktop_15.html) |
| macOS | `125.0.6422.41` | 2024-05-08 | `124.0.6367.157` | [`b12383662a8d`](https://chromium.googlesource.com/chromium/src/+/b12383662a8d843b662f9accb370738cd6a5cf8f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `125.0.6422.41` | 2024-05-08 | `124.0.6367.157` | [`b12383662a8d`](https://chromium.googlesource.com/chromium/src/+/b12383662a8d843b662f9accb370738cd6a5cf8f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
