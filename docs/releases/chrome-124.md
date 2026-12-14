# Chrome 124

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 125 →](chrome-125.md) · [← Chrome 123](chrome-123.md)

**Stable announcement** · [April 16, 2024](https://chromereleases.googleblog.com/2024/04/stable-channel-update-for-desktop_16.html) · Indexed build `124.0.6367.60`

**Evidence** · Exact Chrome for Testing `124.0.6367.60` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-124.0.6367.60-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/124.0.6367.60/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`8771130bd84f76d855ae42fbe02752b03e352f17`](https://chromium.googlesource.com/chromium/src/+/8771130bd84f76d855ae42fbe02752b03e352f17).

This build displayed the legacy index. It reported list membership for linked pages. The separate internals subsection appears below when the build rendered it. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 124.0.6367.60](../screenshots/builds/chrome-for-testing-124.0.6367.60-macos-arm64.md).

## Changes from the previous release

Compared with [Chrome 123](chrome-123.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 123 | This release |
| --- | --- | --- | --- |
| `chrome-untrusted://feed` | Left this list | Listed | — |
| `chrome-untrusted://lens` | Entered this list | — | Listed |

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

**Indexed build** · `124.0.6367.60`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `124.0.6367.210` | 2024-05-21 | `124.0.6367.209` | [`87f83cc3b2ab`](https://chromium.googlesource.com/chromium/src/+/87f83cc3b2ab88d4b53463d48f616da4454daed1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `124.0.6367.210` | 2024-05-21 | `124.0.6367.209` | [`87f83cc3b2ab`](https://chromium.googlesource.com/chromium/src/+/87f83cc3b2ab88d4b53463d48f616da4454daed1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `124.0.6367.209` | 2024-05-15 | `124.0.6367.208` | [`c700590f24d5`](https://chromium.googlesource.com/chromium/src/+/c700590f24d5e97273889ad16d35c514c543ff15) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `124.0.6367.209` | 2024-05-15 | `124.0.6367.208` | [`c700590f24d5`](https://chromium.googlesource.com/chromium/src/+/c700590f24d5e97273889ad16d35c514c543ff15) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `124.0.6367.208` | 2024-05-15 | `124.0.6367.207` | [`39799791a8b3`](https://chromium.googlesource.com/chromium/src/+/39799791a8b3dd684d9e442edcf63a3176e7f788) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `124.0.6367.208` | 2024-05-15 | `124.0.6367.207` | [`39799791a8b3`](https://chromium.googlesource.com/chromium/src/+/39799791a8b3dd684d9e442edcf63a3176e7f788) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `124.0.6367.207` | 2024-05-13 | `124.0.6367.203` | [`a9001a6e39fb`](https://chromium.googlesource.com/chromium/src/+/a9001a6e39fbaa559510ca866052950457dd4e6b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/05/stable-channel-update-for-desktop_13.html) |
| Windows | `124.0.6367.207` | 2024-05-13 | `124.0.6367.203` | [`a9001a6e39fb`](https://chromium.googlesource.com/chromium/src/+/a9001a6e39fbaa559510ca866052950457dd4e6b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/05/stable-channel-update-for-desktop_13.html) |
| Linux | `124.0.6367.207` | 2024-05-13 | `124.0.6367.201` | [`a9001a6e39fb`](https://chromium.googlesource.com/chromium/src/+/a9001a6e39fbaa559510ca866052950457dd4e6b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/05/stable-channel-update-for-desktop_13.html) |
| macOS | `124.0.6367.203` | 2024-05-13 | `124.0.6367.202` | [`ff98a27dc033`](https://chromium.googlesource.com/chromium/src/+/ff98a27dc03318fea917126d72103d3b29235d2e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `124.0.6367.203` | 2024-05-13 | `124.0.6367.202` | [`ff98a27dc033`](https://chromium.googlesource.com/chromium/src/+/ff98a27dc03318fea917126d72103d3b29235d2e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `124.0.6367.202` | 2024-05-13 | `124.0.6367.201` | [`ed6f83d46534`](https://chromium.googlesource.com/chromium/src/+/ed6f83d4653404bd6b610346ae3eea1c5b7ea508) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `124.0.6367.202` | 2024-05-13 | `124.0.6367.201` | [`ed6f83d46534`](https://chromium.googlesource.com/chromium/src/+/ed6f83d4653404bd6b610346ae3eea1c5b7ea508) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `124.0.6367.201` | 2024-05-09 | `124.0.6367.158` | [`46cf136d27d5`](https://chromium.googlesource.com/chromium/src/+/46cf136d27d50afd9c618d164a3b95b3b62d0027) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/05/stable-channel-update-for-desktop_9.html) |
| Windows | `124.0.6367.201` | 2024-05-09 | `124.0.6367.158` | [`46cf136d27d5`](https://chromium.googlesource.com/chromium/src/+/46cf136d27d50afd9c618d164a3b95b3b62d0027) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/05/stable-channel-update-for-desktop_9.html) |
| Linux | `124.0.6367.201` | 2024-05-09 | `124.0.6367.155` | [`46cf136d27d5`](https://chromium.googlesource.com/chromium/src/+/46cf136d27d50afd9c618d164a3b95b3b62d0027) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/05/stable-channel-update-for-desktop_9.html) |
| macOS | `124.0.6367.158` | 2024-05-09 | `124.0.6367.157` | [`953cfe4b1b35`](https://chromium.googlesource.com/chromium/src/+/953cfe4b1b3504ce4c1c2a5054dfdabf2747237a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `124.0.6367.158` | 2024-05-09 | `124.0.6367.157` | [`953cfe4b1b35`](https://chromium.googlesource.com/chromium/src/+/953cfe4b1b3504ce4c1c2a5054dfdabf2747237a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `124.0.6367.156` | 2024-05-09 | `124.0.6367.155` | [`7a4faa5b1266`](https://chromium.googlesource.com/chromium/src/+/7a4faa5b1266cfbfabdaa397b02571e37c3b7592) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `124.0.6367.156` | 2024-05-09 | `124.0.6367.155` | [`7a4faa5b1266`](https://chromium.googlesource.com/chromium/src/+/7a4faa5b1266cfbfabdaa397b02571e37c3b7592) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `124.0.6367.157` | 2024-05-08 | `124.0.6367.155` | [`fefb5d9ff432`](https://chromium.googlesource.com/chromium/src/+/fefb5d9ff432fc0f91770e863af7c57c32b47a52) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `124.0.6367.157` | 2024-05-08 | `124.0.6367.155` | [`fefb5d9ff432`](https://chromium.googlesource.com/chromium/src/+/fefb5d9ff432fc0f91770e863af7c57c32b47a52) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `124.0.6367.155` | 2024-05-07 | `124.0.6367.119` | [`df4f029328b2`](https://chromium.googlesource.com/chromium/src/+/df4f029328b2d50a2a4c02c8952b75245983a0ed) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `124.0.6367.155` | 2024-05-07 | `124.0.6367.119` | [`df4f029328b2`](https://chromium.googlesource.com/chromium/src/+/df4f029328b2d50a2a4c02c8952b75245983a0ed) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `124.0.6367.155` | 2024-05-07 | `124.0.6367.118` | [`df4f029328b2`](https://chromium.googlesource.com/chromium/src/+/df4f029328b2d50a2a4c02c8952b75245983a0ed) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `124.0.6367.119` | 2024-05-02 | `124.0.6367.118` | [`815c2f826541`](https://chromium.googlesource.com/chromium/src/+/815c2f826541d726696cd5a89d01a945cb3aed1c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `124.0.6367.119` | 2024-05-02 | `124.0.6367.118` | [`815c2f826541`](https://chromium.googlesource.com/chromium/src/+/815c2f826541d726696cd5a89d01a945cb3aed1c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `124.0.6367.118` | 2024-04-30 | `124.0.6367.94` | [`3af29d4696f1`](https://chromium.googlesource.com/chromium/src/+/3af29d4696f1a61061b55222fcdf0c57bdc32475) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/04/stable-channel-update-for-desktop_30.html) |
| Windows | `124.0.6367.118` | 2024-04-30 | `124.0.6367.93` | [`3af29d4696f1`](https://chromium.googlesource.com/chromium/src/+/3af29d4696f1a61061b55222fcdf0c57bdc32475) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/04/stable-channel-update-for-desktop_30.html) |
| Linux | `124.0.6367.118` | 2024-04-30 | `124.0.6367.91` | [`3af29d4696f1`](https://chromium.googlesource.com/chromium/src/+/3af29d4696f1a61061b55222fcdf0c57bdc32475) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/04/stable-channel-update-for-desktop_30.html) |
| macOS | `124.0.6367.94` | 2024-04-30 | `124.0.6367.93` | [`6982ae299862`](https://chromium.googlesource.com/chromium/src/+/6982ae29986291b54c432af7aaaa87281a4f00bb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| macOS | `124.0.6367.93` | 2024-04-30 | `124.0.6367.92` | [`c049f9178bc9`](https://chromium.googlesource.com/chromium/src/+/c049f9178bc9fa2cce90a3591da5fb3dcd3f04bd) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `124.0.6367.93` | 2024-04-30 | `124.0.6367.92` | [`c049f9178bc9`](https://chromium.googlesource.com/chromium/src/+/c049f9178bc9fa2cce90a3591da5fb3dcd3f04bd) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `124.0.6367.92` | 2024-04-30 | `124.0.6367.91` | [`093d84d68596`](https://chromium.googlesource.com/chromium/src/+/093d84d68596b54bdc7cce7bacc5da0807df028a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `124.0.6367.92` | 2024-04-25 | `124.0.6367.91` | [`093d84d68596`](https://chromium.googlesource.com/chromium/src/+/093d84d68596b54bdc7cce7bacc5da0807df028a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| macOS | `124.0.6367.91` | 2024-04-25 | `124.0.6367.79` | [`51df0e5e17a8`](https://chromium.googlesource.com/chromium/src/+/51df0e5e17a8b0a4f281c1665dbd1b8a0c6b46af) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `124.0.6367.91` | 2024-04-25 | `124.0.6367.78` | [`51df0e5e17a8`](https://chromium.googlesource.com/chromium/src/+/51df0e5e17a8b0a4f281c1665dbd1b8a0c6b46af) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `124.0.6367.91` | 2024-04-25 | `124.0.6367.78` | [`51df0e5e17a8`](https://chromium.googlesource.com/chromium/src/+/51df0e5e17a8b0a4f281c1665dbd1b8a0c6b46af) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `124.0.6367.63` | 2024-04-25 | `124.0.6367.62` | [`802fc8277ec8`](https://chromium.googlesource.com/chromium/src/+/802fc8277ec842411126dd9ace6e15bbc35396f0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `124.0.6367.79` | 2024-04-23 | `124.0.6367.78` | [`b24d8cd7fe34`](https://chromium.googlesource.com/chromium/src/+/b24d8cd7fe34716f461fee327262680a82fe93f2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| macOS | `124.0.6367.78` | 2024-04-23 | `124.0.6367.62` | [`a087f2dd364d`](https://chromium.googlesource.com/chromium/src/+/a087f2dd364ddd58b9c016ef1bf563d2bc138711) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `124.0.6367.78` | 2024-04-23 | `124.0.6367.62` | [`a087f2dd364d`](https://chromium.googlesource.com/chromium/src/+/a087f2dd364ddd58b9c016ef1bf563d2bc138711) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `124.0.6367.78` | 2024-04-23 | `124.0.6367.60` | [`a087f2dd364d`](https://chromium.googlesource.com/chromium/src/+/a087f2dd364ddd58b9c016ef1bf563d2bc138711) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `124.0.6367.62` | 2024-04-23 | `124.0.6367.61` | [`813830b9621a`](https://chromium.googlesource.com/chromium/src/+/813830b9621abeb38d99e9b81d6a0608cea376ae) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `124.0.6367.62` | 2024-04-22 | `124.0.6367.61` | [`813830b9621a`](https://chromium.googlesource.com/chromium/src/+/813830b9621abeb38d99e9b81d6a0608cea376ae) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `124.0.6367.61` | 2024-04-22 | `124.0.6367.60` | [`1379a7bff965`](https://chromium.googlesource.com/chromium/src/+/1379a7bff9657e3f8d1c2dcedcd7dabf095f8186) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `124.0.6367.60` | 2024-04-16 | `123.0.6312.122` | [`8771130bd84f`](https://chromium.googlesource.com/chromium/src/+/8771130bd84f76d855ae42fbe02752b03e352f17) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/04/stable-channel-update-for-desktop_16.html) |
| macOS | `124.0.6367.61` | 2024-04-15 | `124.0.6367.60` | [`1379a7bff965`](https://chromium.googlesource.com/chromium/src/+/1379a7bff9657e3f8d1c2dcedcd7dabf095f8186) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| macOS | `124.0.6367.60` | 2024-04-15 | `123.0.6312.123` | [`8771130bd84f`](https://chromium.googlesource.com/chromium/src/+/8771130bd84f76d855ae42fbe02752b03e352f17) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `124.0.6367.60` | 2024-04-15 | `123.0.6312.124` | [`8771130bd84f`](https://chromium.googlesource.com/chromium/src/+/8771130bd84f76d855ae42fbe02752b03e352f17) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
