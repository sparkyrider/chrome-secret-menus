# Chrome 126

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 127 →](chrome-127.md) · [← Chrome 125](chrome-125.md)

**Milestone announced** · [June 11, 2024](https://chromereleases.googleblog.com/2024/06/stable-channel-update-for-desktop.html). The post does not confirm the exact indexed patch `126.0.6478.55`.

**Evidence** · Exact Chrome for Testing `126.0.6478.55` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-126.0.6478.55-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/126.0.6478.55/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`7616ff175414646cbd1ac65e912fc530b19cc573`](https://chromium.googlesource.com/chromium/src/+/7616ff175414646cbd1ac65e912fc530b19cc573).

This build displayed the legacy index. It reported list membership for linked pages. The separate internals subsection appears below when the build rendered it. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 126.0.6478.55](../screenshots/builds/chrome-for-testing-126.0.6478.55-macos-arm64.md).

## Changes from the previous release

Compared with [Chrome 125](chrome-125.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 125 | This release |
| --- | --- | --- | --- |
| `chrome://bookmarks-side-panel.top-chrome` | Entered this list | — | Listed |
| `chrome://location-internals` | Entered this list | — | Listed |
| `chrome://memory-internals` | Entered this list | — | Listed |
| `chrome://read-later.top-chrome` | Entered this list | — | Listed |
| `chrome://shopping-insights-side-panel.top-chrome` | Entered this list | — | Listed |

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
| `chrome://bookmarks-side-panel.top-chrome` | Listed |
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
| `chrome://location-internals` | Listed |
| `chrome://management` | Listed |
| `chrome://media-engagement` | Listed |
| `chrome://media-internals` | Listed |
| `chrome://memory-internals` | Listed |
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
| `chrome://read-later.top-chrome` | Listed |
| `chrome://safe-browsing` | Listed |
| `chrome://serviceworker-internals` | Listed |
| `chrome://settings` | Listed |
| `chrome://shopping-insights-side-panel.top-chrome` | Listed |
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

**Indexed build** · `126.0.6478.55`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `126.0.6478.185` | 2024-07-23 | `126.0.6478.184` | [`eceae7e64f04`](https://chromium.googlesource.com/chromium/src/+/eceae7e64f044d09f3a92a622d88204f5ee47b84) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `126.0.6478.185` | 2024-07-23 | `126.0.6478.184` | [`eceae7e64f04`](https://chromium.googlesource.com/chromium/src/+/eceae7e64f044d09f3a92a622d88204f5ee47b84) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `126.0.6478.184` | 2024-07-17 | `126.0.6478.183` | [`b437fb0e5234`](https://chromium.googlesource.com/chromium/src/+/b437fb0e523473cdbbae80a9edb161660a99f2c4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `126.0.6478.184` | 2024-07-17 | `126.0.6478.183` | [`b437fb0e5234`](https://chromium.googlesource.com/chromium/src/+/b437fb0e523473cdbbae80a9edb161660a99f2c4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `126.0.6478.183` | 2024-07-16 | `126.0.6478.182` | [`2e81dea53f5e`](https://chromium.googlesource.com/chromium/src/+/2e81dea53f5ecdc1c057e4c70ecd66151987296a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `126.0.6478.183` | 2024-07-16 | `126.0.6478.182` | [`2e81dea53f5e`](https://chromium.googlesource.com/chromium/src/+/2e81dea53f5ecdc1c057e4c70ecd66151987296a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `126.0.6478.182` | 2024-07-16 | `126.0.6478.128` | [`5b5d8292ddf1`](https://chromium.googlesource.com/chromium/src/+/5b5d8292ddf182f8b2096fa665b473b6317906d5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/07/stable-channel-update-for-desktop.html) |
| Windows | `126.0.6478.182` | 2024-07-16 | `126.0.6478.128` | [`5b5d8292ddf1`](https://chromium.googlesource.com/chromium/src/+/5b5d8292ddf182f8b2096fa665b473b6317906d5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/07/stable-channel-update-for-desktop.html) |
| Linux | `126.0.6478.182` | 2024-07-16 | `126.0.6478.126` | [`5b5d8292ddf1`](https://chromium.googlesource.com/chromium/src/+/5b5d8292ddf182f8b2096fa665b473b6317906d5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/07/stable-channel-update-for-desktop.html) |
| macOS | `126.0.6478.128` | 2024-07-16 | `126.0.6478.127` | [`ae45fc71651a`](https://chromium.googlesource.com/chromium/src/+/ae45fc71651ae70786a0af5755dd747eb2ac1f9d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `126.0.6478.128` | 2024-07-16 | `126.0.6478.127` | [`ae45fc71651a`](https://chromium.googlesource.com/chromium/src/+/ae45fc71651ae70786a0af5755dd747eb2ac1f9d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `126.0.6478.127` | 2024-06-24 | `126.0.6478.126` | [`a435861f0ca3`](https://chromium.googlesource.com/chromium/src/+/a435861f0ca363a64f7485619ee5939833823fce) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `126.0.6478.127` | 2024-06-24 | `126.0.6478.126` | [`a435861f0ca3`](https://chromium.googlesource.com/chromium/src/+/a435861f0ca363a64f7485619ee5939833823fce) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `126.0.6478.126` | 2024-06-24 | `126.0.6478.116` | [`d36ace6122e0`](https://chromium.googlesource.com/chromium/src/+/d36ace6122e0a59570e258d82441395206d60e1c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/06/stable-channel-update-for-desktop_24.html) |
| Windows | `126.0.6478.126` | 2024-06-24 | `126.0.6478.116` | [`d36ace6122e0`](https://chromium.googlesource.com/chromium/src/+/d36ace6122e0a59570e258d82441395206d60e1c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/06/stable-channel-update-for-desktop_24.html) |
| Linux | `126.0.6478.126` | 2024-06-24 | `126.0.6478.114` | [`d36ace6122e0`](https://chromium.googlesource.com/chromium/src/+/d36ace6122e0a59570e258d82441395206d60e1c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/06/stable-channel-update-for-desktop_24.html) |
| macOS | `126.0.6478.116` | 2024-06-24 | `126.0.6478.115` | [`a933d6badef6`](https://chromium.googlesource.com/chromium/src/+/a933d6badef62983da824317e1be3f5691d781f1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `126.0.6478.116` | 2024-06-24 | `126.0.6478.115` | [`a933d6badef6`](https://chromium.googlesource.com/chromium/src/+/a933d6badef62983da824317e1be3f5691d781f1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `126.0.6478.115` | 2024-06-20 | `126.0.6478.114` | [`dea322fe5aa1`](https://chromium.googlesource.com/chromium/src/+/dea322fe5aa170bd4f4bfce49c48a2341a013bee) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| macOS | `126.0.6478.114` | 2024-06-20 | `126.0.6478.63` | [`044c187ce79b`](https://chromium.googlesource.com/chromium/src/+/044c187ce79bb8a266c5016ce749387a3480f81f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| macOS | `126.0.6478.63` | 2024-06-20 | `126.0.6478.62` | [`df799988fdc9`](https://chromium.googlesource.com/chromium/src/+/df799988fdc9c52db48650316d53800b1e9aa69e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `126.0.6478.115` | 2024-06-18 | `126.0.6478.114` | [`dea322fe5aa1`](https://chromium.googlesource.com/chromium/src/+/dea322fe5aa170bd4f4bfce49c48a2341a013bee) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `126.0.6478.114` | 2024-06-18 | `126.0.6478.63` | [`044c187ce79b`](https://chromium.googlesource.com/chromium/src/+/044c187ce79bb8a266c5016ce749387a3480f81f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/06/stable-channel-update-for-desktop_18.html) |
| Linux | `126.0.6478.114` | 2024-06-18 | `126.0.6478.61` | [`044c187ce79b`](https://chromium.googlesource.com/chromium/src/+/044c187ce79bb8a266c5016ce749387a3480f81f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/06/stable-channel-update-for-desktop_18.html) |
| Windows | `126.0.6478.63` | 2024-06-18 | `126.0.6478.62` | [`df799988fdc9`](https://chromium.googlesource.com/chromium/src/+/df799988fdc9c52db48650316d53800b1e9aa69e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `126.0.6478.62` | 2024-06-13 | `126.0.6478.61` | [`b2781ca4c383`](https://chromium.googlesource.com/chromium/src/+/b2781ca4c383af675f7a25c7b03b4a54e25e559a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `126.0.6478.62` | 2024-06-13 | `126.0.6478.61` | [`b2781ca4c383`](https://chromium.googlesource.com/chromium/src/+/b2781ca4c383af675f7a25c7b03b4a54e25e559a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `126.0.6478.61` | 2024-06-13 | `126.0.6478.57` | [`8dc092df54ce`](https://chromium.googlesource.com/chromium/src/+/8dc092df54ce9b93406cb7fec530eb297bc0b332) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/06/stable-channel-update-for-desktop_13.html) |
| Windows | `126.0.6478.61` | 2024-06-13 | `126.0.6478.57` | [`8dc092df54ce`](https://chromium.googlesource.com/chromium/src/+/8dc092df54ce9b93406cb7fec530eb297bc0b332) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/06/stable-channel-update-for-desktop_13.html) |
| Linux | `126.0.6478.61` | 2024-06-13 | `126.0.6478.55` | [`8dc092df54ce`](https://chromium.googlesource.com/chromium/src/+/8dc092df54ce9b93406cb7fec530eb297bc0b332) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/06/stable-channel-update-for-desktop_13.html) |
| macOS | `126.0.6478.57` | 2024-06-11 | `126.0.6478.56` | [`97c46667f6c5`](https://chromium.googlesource.com/chromium/src/+/97c46667f6c5c85244ca7cfa0b42e35bf4055d3b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `126.0.6478.57` | 2024-06-11 | `126.0.6478.56` | [`97c46667f6c5`](https://chromium.googlesource.com/chromium/src/+/97c46667f6c5c85244ca7cfa0b42e35bf4055d3b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `126.0.6478.56` | 2024-06-11 | `126.0.6478.36` | [`c1a54e016b44`](https://chromium.googlesource.com/chromium/src/+/c1a54e016b445734637b95a1f031ecf0ae2e1b8e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/06/stable-channel-update-for-desktop.html) |
| Windows | `126.0.6478.56` | 2024-06-11 | `126.0.6478.36` | [`c1a54e016b44`](https://chromium.googlesource.com/chromium/src/+/c1a54e016b445734637b95a1f031ecf0ae2e1b8e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/06/stable-channel-update-for-desktop.html) |
| Linux | `126.0.6478.55` | 2024-06-11 | `125.0.6422.141` | [`7616ff175414`](https://chromium.googlesource.com/chromium/src/+/7616ff175414646cbd1ac65e912fc530b19cc573) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `126.0.6478.36` | 2024-06-05 | `125.0.6422.143` | [`0a1a1d83444b`](https://chromium.googlesource.com/chromium/src/+/0a1a1d83444b540ed34849d6e92ceea1cc9f3868) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `126.0.6478.36` | 2024-06-05 | `125.0.6422.143` | [`0a1a1d83444b`](https://chromium.googlesource.com/chromium/src/+/0a1a1d83444b540ed34849d6e92ceea1cc9f3868) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
