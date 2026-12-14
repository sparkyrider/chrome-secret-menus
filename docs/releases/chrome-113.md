# Chrome 113

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 114 →](chrome-114.md) · [← Chrome 112](chrome-112.md)

**Stable announcement** · [May 2, 2023](https://chromereleases.googleblog.com/2023/05/stable-channel-update-for-desktop.html) · Indexed build `113.0.5672.63`

**Evidence** · Exact Chrome for Testing `113.0.5672.63` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-113.0.5672.63-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/113.0.5672.63/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`0e1a4471d5ae5bf128b1bd8f4d627c8cbd55f70c`](https://chromium.googlesource.com/chromium/src/+/0e1a4471d5ae5bf128b1bd8f4d627c8cbd55f70c).

This build displayed the legacy index. It reported list membership for linked pages. The separate internals subsection appears below when the build rendered it. Capture results can vary with the build, profile, flags, policy and feature configuration.

The test binary reports a different Chromium revision than the desktop Stable feed records for this version. The inventory is tied to the test binary revision above.

[Screenshots from Chrome for Testing 113.0.5672.63](../screenshots/builds/chrome-for-testing-113.0.5672.63-macos-arm64.md).

## Changes from the previous release

See [Chrome 112](chrome-112.md) for the preceding release. The evidence changed from release source to runtime capture across this boundary.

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

**Indexed build** · `113.0.5672.63`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Windows | `113.0.5672.128` | 2023-05-24 | `113.0.5672.127` | [`39e9174f2c42`](https://chromium.googlesource.com/chromium/src/+/39e9174f2c425e38766c161cae252b7dbbda18b0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `113.0.5672.127` | 2023-05-16 | `113.0.5672.126` | [`c360dcf587f4`](https://chromium.googlesource.com/chromium/src/+/c360dcf587f4828a1ce798e1b61f238cb6d69640) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `113.0.5672.126` | 2023-05-16 | `113.0.5672.92` | [`907499dd4526`](https://chromium.googlesource.com/chromium/src/+/907499dd45268d60921ce983a4ded3bec2895d11) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/05/stable-channel-update-for-desktop_16.html) |
| Windows | `113.0.5672.126` | 2023-05-16 | `113.0.5672.94` | [`907499dd4526`](https://chromium.googlesource.com/chromium/src/+/907499dd45268d60921ce983a4ded3bec2895d11) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/05/stable-channel-update-for-desktop_16.html) |
| Linux | `113.0.5672.126` | 2023-05-16 | `113.0.5672.92` | [`907499dd4526`](https://chromium.googlesource.com/chromium/src/+/907499dd45268d60921ce983a4ded3bec2895d11) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/05/stable-channel-update-for-desktop_16.html) |
| Windows | `113.0.5672.94` | 2023-05-16 | `113.0.5672.93` | [`a7c736a3a594`](https://chromium.googlesource.com/chromium/src/+/a7c736a3a5945b32122d385e50b3d7cbbfc613c2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `113.0.5672.93` | 2023-05-08 | `113.0.5672.92` | — | — |
| macOS | `113.0.5672.92` | 2023-05-08 | `113.0.5672.63` | [`65abc4d74942`](https://chromium.googlesource.com/chromium/src/+/65abc4d7494232db3c388182650ac61e48cce24c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/05/stable-channel-update-for-desktop_8.html) |
| Windows | `113.0.5672.92` | 2023-05-08 | `113.0.5672.64` | [`65abc4d74942`](https://chromium.googlesource.com/chromium/src/+/65abc4d7494232db3c388182650ac61e48cce24c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/05/stable-channel-update-for-desktop_8.html) |
| Linux | `113.0.5672.92` | 2023-05-08 | `113.0.5672.63` | [`65abc4d74942`](https://chromium.googlesource.com/chromium/src/+/65abc4d7494232db3c388182650ac61e48cce24c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/05/stable-channel-update-for-desktop_8.html) |
| Windows | `113.0.5672.64` | 2023-05-02 | `113.0.5672.63` | [`b9ceb6370204`](https://chromium.googlesource.com/chromium/src/+/b9ceb6370204f1455f7bd5ff95948d08aabbed64) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `113.0.5672.63` | 2023-05-02 | `112.0.5615.165` | [`38c31820ef74`](https://chromium.googlesource.com/chromium/src/+/38c31820ef7440cb853de75179ebc14844aa37fe) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/05/stable-channel-update-for-desktop.html) |
| macOS | `113.0.5672.63` | 2023-04-26 | `112.0.5615.137` | [`38c31820ef74`](https://chromium.googlesource.com/chromium/src/+/38c31820ef7440cb853de75179ebc14844aa37fe) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `113.0.5672.63` | 2023-04-26 | `112.0.5615.139` | [`38c31820ef74`](https://chromium.googlesource.com/chromium/src/+/38c31820ef7440cb853de75179ebc14844aa37fe) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
