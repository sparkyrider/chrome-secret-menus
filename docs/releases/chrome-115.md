# Chrome 115

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 116 →](chrome-116.md) · [← Chrome 114](chrome-114.md)

**Stable announcement** · [July 18, 2023](https://chromereleases.googleblog.com/2023/07/stable-channel-update-for-desktop.html) · Indexed build `115.0.5790.98`

**Evidence** · Exact Chrome for Testing `115.0.5790.98` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-115.0.5790.98-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/115.0.5790.98/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`4eacc220b55f07c57d5a1f4b7e0e63a6f7e420a1`](https://chromium.googlesource.com/chromium/src/+/4eacc220b55f07c57d5a1f4b7e0e63a6f7e420a1).

This build displayed the legacy index. It reported list membership for linked pages. The separate internals subsection appears below when the build rendered it. Capture results can vary with the build, profile, flags, policy and feature configuration.

The test binary reports a different Chromium revision than the desktop Stable feed records for this version. The inventory is tied to the test binary revision above.

[Screenshots from Chrome for Testing 115.0.5790.98](../screenshots/builds/chrome-for-testing-115.0.5790.98-macos-arm64.md).

## Visual changes

- [The GPU report lists Skia Graphite](../screenshots/visual-changes.md#the-gpu-report-lists-skia-graphite)

Related guides · [`chrome://gpu`](../urls/gpu.md)

## Changes from the previous release

Compared with [Chrome 114](chrome-114.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 114 | This release |
| --- | --- | --- | --- |
| `chrome://commerce-internals` | Entered this list | — | Listed |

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

**Indexed build** · `115.0.5790.98`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Windows | `115.0.5790.173` | 2023-08-14 | `115.0.5790.172` | [`5ab6d47383de`](https://chromium.googlesource.com/chromium/src/+/5ab6d47383de7b912fb1a7c8b161164847fa5c93) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `115.0.5790.172` | 2023-08-09 | `115.0.5790.171` | [`dd17eea87a04`](https://chromium.googlesource.com/chromium/src/+/dd17eea87a045392635411a4b4e8ba52bcd7742d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `115.0.5790.171` | 2023-08-02 | `115.0.5790.170` | [`3ece4660bd6d`](https://chromium.googlesource.com/chromium/src/+/3ece4660bd6d546d011143def1237d7437e6f384) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `115.0.5790.170` | 2023-08-02 | `115.0.5790.114` | [`be641d90176c`](https://chromium.googlesource.com/chromium/src/+/be641d90176ce975488247afd4aac1776495306c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `115.0.5790.170` | 2023-08-02 | `115.0.5790.111` | [`be641d90176c`](https://chromium.googlesource.com/chromium/src/+/be641d90176ce975488247afd4aac1776495306c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `115.0.5790.170` | 2023-08-02 | `115.0.5790.110` | [`be641d90176c`](https://chromium.googlesource.com/chromium/src/+/be641d90176ce975488247afd4aac1776495306c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `115.0.5790.111` | 2023-08-02 | `115.0.5790.110` | [`c42583ed4f49`](https://chromium.googlesource.com/chromium/src/+/c42583ed4f4929e4b92eaa785ce7085f0464ddc3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `115.0.5790.114` | 2023-07-25 | `115.0.5790.102` | [`6cbf6604c77a`](https://chromium.googlesource.com/chromium/src/+/6cbf6604c77a3c531881c8174e5e27b6aa1c2065) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/07/stable-channel-update-for-desktop_25.html) |
| Windows | `115.0.5790.110` | 2023-07-25 | `115.0.5790.102` | [`47b164ac7051`](https://chromium.googlesource.com/chromium/src/+/47b164ac7051e0f9f7750bea2461dabd36a29f14) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/07/stable-channel-update-for-desktop_25.html) |
| Linux | `115.0.5790.110` | 2023-07-25 | `115.0.5790.102` | [`47b164ac7051`](https://chromium.googlesource.com/chromium/src/+/47b164ac7051e0f9f7750bea2461dabd36a29f14) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/07/stable-channel-update-for-desktop_25.html) |
| macOS | `115.0.5790.102` | 2023-07-21 | `115.0.5790.98` | [`2b5767eea543`](https://chromium.googlesource.com/chromium/src/+/2b5767eea54318b0cb35ba9affa8bb5cbd4b9a17) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `115.0.5790.102` | 2023-07-21 | `115.0.5790.99` | [`2b5767eea543`](https://chromium.googlesource.com/chromium/src/+/2b5767eea54318b0cb35ba9affa8bb5cbd4b9a17) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `115.0.5790.102` | 2023-07-21 | `115.0.5790.98` | [`2b5767eea543`](https://chromium.googlesource.com/chromium/src/+/2b5767eea54318b0cb35ba9affa8bb5cbd4b9a17) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `115.0.5790.99` | 2023-07-18 | `115.0.5790.98` | [`f368c057940b`](https://chromium.googlesource.com/chromium/src/+/f368c057940b2f4a73a4ca60d8ca8786d7826534) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `115.0.5790.98` | 2023-07-18 | `114.0.5735.198` | [`7ecaaa4585e1`](https://chromium.googlesource.com/chromium/src/+/7ecaaa4585e1a07551e3ab4c5a7bec1fe8fb0b57) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/07/stable-channel-update-for-desktop.html) |
| macOS | `115.0.5790.98` | 2023-07-17 | `115.0.5790.90` | [`7ecaaa4585e1`](https://chromium.googlesource.com/chromium/src/+/7ecaaa4585e1a07551e3ab4c5a7bec1fe8fb0b57) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `115.0.5790.98` | 2023-07-17 | `115.0.5790.90` | [`7ecaaa4585e1`](https://chromium.googlesource.com/chromium/src/+/7ecaaa4585e1a07551e3ab4c5a7bec1fe8fb0b57) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `115.0.5790.90` | 2023-07-12 | `114.0.5735.198` | [`e2a7de4f6b10`](https://chromium.googlesource.com/chromium/src/+/e2a7de4f6b106ce08f029ef520033b18dbd43d94) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `115.0.5790.90` | 2023-07-12 | `114.0.5735.200` | [`e2a7de4f6b10`](https://chromium.googlesource.com/chromium/src/+/e2a7de4f6b106ce08f029ef520033b18dbd43d94) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
