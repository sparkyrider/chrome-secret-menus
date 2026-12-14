# Chrome 118

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 119 →](chrome-119.md) · [← Chrome 117](chrome-117.md)

**Stable announcement** · [October 10, 2023](https://chromereleases.googleblog.com/2023/10/stable-channel-update-for-desktop_10.html) · Indexed build `118.0.5993.70`

**Evidence** · Exact Chrome for Testing `118.0.5993.70` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-118.0.5993.70-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/118.0.5993.70/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`e52f33f30b91b4ddfad649acddc39ab570473b86`](https://chromium.googlesource.com/chromium/src/+/e52f33f30b91b4ddfad649acddc39ab570473b86).

This build displayed the legacy index. It reported list membership for linked pages. The separate internals subsection appears below when the build rendered it. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 118.0.5993.70](../screenshots/builds/chrome-for-testing-118.0.5993.70-macos-arm64.md).

## Visual changes

- [The GPU report switches to a file download](../screenshots/visual-changes.md#the-gpu-report-switches-to-a-file-download)

Related guides · [`chrome://gpu`](../urls/gpu.md)

## Changes from the previous release

Comparable inventories match [Chrome 117](chrome-117.md).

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
| `chrome://components` | Listed |
| `chrome://connectors-internals` | Listed |
| `chrome://crashes` | Listed |
| `chrome://credits` | Listed |
| `chrome://device-log` | Listed |
| `chrome://dino` | Listed |
| `chrome://discards` | Listed |
| `chrome://download-internals` | Listed |
| `chrome://downloads` | Listed |
| `chrome://extensions` | Listed |
| `chrome://extensions-internals` | Listed |
| `chrome://family-link-user-internals` | Listed |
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
| `chrome://invalidations` | Listed |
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

**Indexed build** · `118.0.5993.70`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Windows | `118.0.5993.120` | 2023-10-31 | `118.0.5993.119` | [`efb0340855cc`](https://chromium.googlesource.com/chromium/src/+/efb0340855cce9758f30de021b482d9287d53998) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `118.0.5993.119` | 2023-10-26 | `118.0.5993.118` | [`69b5cf640534`](https://chromium.googlesource.com/chromium/src/+/69b5cf640534d221f4335af221eec671b7190570) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `118.0.5993.118` | 2023-10-26 | `118.0.5993.117` | [`9eb628b6f4ad`](https://chromium.googlesource.com/chromium/src/+/9eb628b6f4ad7a4d92b73a40dd9e439b6a3ab31a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `118.0.5993.117` | 2023-10-24 | `118.0.5993.96` | [`fdb2355de505`](https://chromium.googlesource.com/chromium/src/+/fdb2355de50518294b88ace7bc851820dc38aa82) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/10/stable-channel-update-for-desktop_24.html) |
| Windows | `118.0.5993.117` | 2023-10-24 | `118.0.5993.90` | [`fdb2355de505`](https://chromium.googlesource.com/chromium/src/+/fdb2355de50518294b88ace7bc851820dc38aa82) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/10/stable-channel-update-for-desktop_24.html) |
| Linux | `118.0.5993.117` | 2023-10-24 | `118.0.5993.88` | [`fdb2355de505`](https://chromium.googlesource.com/chromium/src/+/fdb2355de50518294b88ace7bc851820dc38aa82) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/10/stable-channel-update-for-desktop_24.html) |
| Windows | `118.0.5993.90` | 2023-10-24 | `118.0.5993.89` | [`274b3673e609`](https://chromium.googlesource.com/chromium/src/+/274b3673e60920056e090024819aa79deaa9f502) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `118.0.5993.96` | 2023-10-19 | `118.0.5993.88` | [`bdf049c2154d`](https://chromium.googlesource.com/chromium/src/+/bdf049c2154d101bad05df564048ff80428a904e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/10/stable-channel-update-for-desktop_19.html) |
| Windows | `118.0.5993.89` | 2023-10-19 | `118.0.5993.88` | [`6ace85d79677`](https://chromium.googlesource.com/chromium/src/+/6ace85d796772a4eedddab8455b553f3f7f85882) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `118.0.5993.88` | 2023-10-17 | `118.0.5993.70` | [`1d05652f52a5`](https://chromium.googlesource.com/chromium/src/+/1d05652f52a55dcf9a7905af94949f2bc3a66306) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/10/stable-channel-update-for-desktop_17.html) |
| Windows | `118.0.5993.88` | 2023-10-17 | `118.0.5993.72` | [`1d05652f52a5`](https://chromium.googlesource.com/chromium/src/+/1d05652f52a55dcf9a7905af94949f2bc3a66306) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/10/stable-channel-update-for-desktop_17.html) |
| Linux | `118.0.5993.88` | 2023-10-17 | `118.0.5993.70` | [`1d05652f52a5`](https://chromium.googlesource.com/chromium/src/+/1d05652f52a55dcf9a7905af94949f2bc3a66306) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/10/stable-channel-update-for-desktop_17.html) |
| Windows | `118.0.5993.72` | 2023-10-17 | `118.0.5993.71` | [`b01b4a111b76`](https://chromium.googlesource.com/chromium/src/+/b01b4a111b76b9a1934d068197a6946cd5ab0ee4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `118.0.5993.71` | 2023-10-16 | `118.0.5993.70` | [`0021ff026bfb`](https://chromium.googlesource.com/chromium/src/+/0021ff026bfbfefb5c66aa2ec647acc0b80a2c87) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `118.0.5993.70` | 2023-10-10 | `118.0.5993.54` | [`e52f33f30b91`](https://chromium.googlesource.com/chromium/src/+/e52f33f30b91b4ddfad649acddc39ab570473b86) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/10/stable-channel-update-for-desktop_10.html) |
| Windows | `118.0.5993.70` | 2023-10-10 | `118.0.5993.54` | [`e52f33f30b91`](https://chromium.googlesource.com/chromium/src/+/e52f33f30b91b4ddfad649acddc39ab570473b86) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/10/stable-channel-update-for-desktop_10.html) |
| Linux | `118.0.5993.70` | 2023-10-10 | `117.0.5938.149` | [`e52f33f30b91`](https://chromium.googlesource.com/chromium/src/+/e52f33f30b91b4ddfad649acddc39ab570473b86) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/10/stable-channel-update-for-desktop_10.html) |
| Windows | `118.0.5993.54` | 2023-10-05 | `117.0.5938.151` | [`84eb7c6e8a38`](https://chromium.googlesource.com/chromium/src/+/84eb7c6e8a38b0e65b14f75cfec8144ffbc4b359) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `118.0.5993.54` | 2023-10-04 | `117.0.5938.149` | [`84eb7c6e8a38`](https://chromium.googlesource.com/chromium/src/+/84eb7c6e8a38b0e65b14f75cfec8144ffbc4b359) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
