# Chrome 127

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 128 →](chrome-128.md) · [← Chrome 126](chrome-126.md)

**Stable announcement** · [July 23, 2024](https://chromereleases.googleblog.com/2024/07/stable-channel-update-for-desktop_23.html) · Indexed build `127.0.6533.72`

**Evidence** · Exact Chrome for Testing `127.0.6533.72` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-127.0.6533.72-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/127.0.6533.72/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`9755e24ca85aa18ffa16c743f660a3d914902775`](https://chromium.googlesource.com/chromium/src/+/9755e24ca85aa18ffa16c743f660a3d914902775).

This build displayed the legacy index. It reported list membership for linked pages. The separate internals subsection appears below when the build rendered it. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 127.0.6533.72](../screenshots/builds/chrome-for-testing-127.0.6533.72-macos-arm64.md).

## Changes from the previous release

Compared with [Chrome 126](chrome-126.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 126 | This release |
| --- | --- | --- | --- |
| `chrome-untrusted://data-sharing` | Entered this list | — | Listed |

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
| `chrome-untrusted://data-sharing` | Listed |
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

**Indexed build** · `127.0.6533.72`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `127.0.6533.122` | 2024-08-21 | `127.0.6533.121` | [`79e8a05ecec6`](https://chromium.googlesource.com/chromium/src/+/79e8a05ecec6ce4de27a174466ead0e897258435) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `127.0.6533.122` | 2024-08-21 | `127.0.6533.121` | [`79e8a05ecec6`](https://chromium.googlesource.com/chromium/src/+/79e8a05ecec6ce4de27a174466ead0e897258435) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `127.0.6533.121` | 2024-08-14 | `127.0.6533.120` | [`7a79e2a9064b`](https://chromium.googlesource.com/chromium/src/+/7a79e2a9064bea230c397ddc94062bbcdc5ff83c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `127.0.6533.121` | 2024-08-14 | `127.0.6533.120` | [`7a79e2a9064b`](https://chromium.googlesource.com/chromium/src/+/7a79e2a9064bea230c397ddc94062bbcdc5ff83c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `127.0.6533.120` | 2024-08-13 | `127.0.6533.119` | [`c51f2916e4a1`](https://chromium.googlesource.com/chromium/src/+/c51f2916e4a14157c276fd33c8bfb24155aac1ad) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `127.0.6533.120` | 2024-08-13 | `127.0.6533.119` | [`c51f2916e4a1`](https://chromium.googlesource.com/chromium/src/+/c51f2916e4a14157c276fd33c8bfb24155aac1ad) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `127.0.6533.119` | 2024-08-13 | `127.0.6533.101` | [`bdef6783a05f`](https://chromium.googlesource.com/chromium/src/+/bdef6783a05f0b3f885591e7d2c7b2aec1a89dea) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `127.0.6533.119` | 2024-08-13 | `127.0.6533.101` | [`bdef6783a05f`](https://chromium.googlesource.com/chromium/src/+/bdef6783a05f0b3f885591e7d2c7b2aec1a89dea) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `127.0.6533.119` | 2024-08-13 | `127.0.6533.99` | [`bdef6783a05f`](https://chromium.googlesource.com/chromium/src/+/bdef6783a05f0b3f885591e7d2c7b2aec1a89dea) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `127.0.6533.101` | 2024-08-13 | `127.0.6533.100` | [`da29fb7141b3`](https://chromium.googlesource.com/chromium/src/+/da29fb7141b3c49abf22011f1bc88483c59c7d10) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `127.0.6533.101` | 2024-08-13 | `127.0.6533.100` | [`da29fb7141b3`](https://chromium.googlesource.com/chromium/src/+/da29fb7141b3c49abf22011f1bc88483c59c7d10) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `127.0.6533.100` | 2024-08-06 | `127.0.6533.99` | [`191cc1af405d`](https://chromium.googlesource.com/chromium/src/+/191cc1af405dffccb2a183efdcf0a370625f9b92) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `127.0.6533.100` | 2024-08-06 | `127.0.6533.99` | [`191cc1af405d`](https://chromium.googlesource.com/chromium/src/+/191cc1af405dffccb2a183efdcf0a370625f9b92) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `127.0.6533.99` | 2024-08-06 | `127.0.6533.90` | [`f31af5097d90`](https://chromium.googlesource.com/chromium/src/+/f31af5097d90ef5ae5bd7b8700199bc6189ba34d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `127.0.6533.99` | 2024-08-06 | `127.0.6533.90` | [`f31af5097d90`](https://chromium.googlesource.com/chromium/src/+/f31af5097d90ef5ae5bd7b8700199bc6189ba34d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `127.0.6533.99` | 2024-08-06 | `127.0.6533.88` | [`f31af5097d90`](https://chromium.googlesource.com/chromium/src/+/f31af5097d90ef5ae5bd7b8700199bc6189ba34d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `127.0.6533.90` | 2024-08-06 | `127.0.6533.89` | [`37316f54a074`](https://chromium.googlesource.com/chromium/src/+/37316f54a0742c4e6b507ea46937cfbea926bc61) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `127.0.6533.90` | 2024-08-06 | `127.0.6533.89` | [`37316f54a074`](https://chromium.googlesource.com/chromium/src/+/37316f54a0742c4e6b507ea46937cfbea926bc61) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `127.0.6533.89` | 2024-07-30 | `127.0.6533.88` | [`3625eb10aeea`](https://chromium.googlesource.com/chromium/src/+/3625eb10aeea40ce8f6048f71dcb5d994b87981d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `127.0.6533.89` | 2024-07-30 | `127.0.6533.88` | [`3625eb10aeea`](https://chromium.googlesource.com/chromium/src/+/3625eb10aeea40ce8f6048f71dcb5d994b87981d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `127.0.6533.88` | 2024-07-30 | `127.0.6533.74` | [`a2d0cb026721`](https://chromium.googlesource.com/chromium/src/+/a2d0cb026721e4644e489b8ebb07038ca4e4351c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/07/stable-channel-update-for-desktop_30.html) |
| Windows | `127.0.6533.88` | 2024-07-30 | `127.0.6533.74` | [`a2d0cb026721`](https://chromium.googlesource.com/chromium/src/+/a2d0cb026721e4644e489b8ebb07038ca4e4351c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/07/stable-channel-update-for-desktop_30.html) |
| Linux | `127.0.6533.88` | 2024-07-30 | `127.0.6533.72` | [`a2d0cb026721`](https://chromium.googlesource.com/chromium/src/+/a2d0cb026721e4644e489b8ebb07038ca4e4351c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/07/stable-channel-update-for-desktop_30.html) |
| macOS | `127.0.6533.74` | 2024-07-30 | `127.0.6533.73` | [`a616bb370349`](https://chromium.googlesource.com/chromium/src/+/a616bb370349f1d8ad4994449527f1cbc8028efb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `127.0.6533.74` | 2024-07-30 | `127.0.6533.73` | [`a616bb370349`](https://chromium.googlesource.com/chromium/src/+/a616bb370349f1d8ad4994449527f1cbc8028efb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `127.0.6533.73` | 2024-07-23 | `127.0.6533.72` | [`b59f345ebd6c`](https://chromium.googlesource.com/chromium/src/+/b59f345ebd6c6bd0b5eb2a715334e912b514773d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `127.0.6533.73` | 2024-07-23 | `127.0.6533.72` | [`b59f345ebd6c`](https://chromium.googlesource.com/chromium/src/+/b59f345ebd6c6bd0b5eb2a715334e912b514773d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `127.0.6533.72` | 2024-07-23 | `127.0.6533.57` | [`9755e24ca85a`](https://chromium.googlesource.com/chromium/src/+/9755e24ca85aa18ffa16c743f660a3d914902775) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/07/stable-channel-update-for-desktop_23.html) |
| Windows | `127.0.6533.72` | 2024-07-23 | `127.0.6533.57` | [`9755e24ca85a`](https://chromium.googlesource.com/chromium/src/+/9755e24ca85aa18ffa16c743f660a3d914902775) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/07/stable-channel-update-for-desktop_23.html) |
| Linux | `127.0.6533.72` | 2024-07-23 | `126.0.6478.182` | [`9755e24ca85a`](https://chromium.googlesource.com/chromium/src/+/9755e24ca85aa18ffa16c743f660a3d914902775) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/07/stable-channel-update-for-desktop_23.html) |
| macOS | `127.0.6533.57` | 2024-07-17 | `126.0.6478.184` | [`d4459446bf8a`](https://chromium.googlesource.com/chromium/src/+/d4459446bf8a5dbb9ba3b4a3675f9b4361323538) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `127.0.6533.57` | 2024-07-17 | `126.0.6478.184` | [`d4459446bf8a`](https://chromium.googlesource.com/chromium/src/+/d4459446bf8a5dbb9ba3b4a3675f9b4361323538) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
