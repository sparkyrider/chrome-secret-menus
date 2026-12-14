# Chrome 117

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 118 →](chrome-118.md) · [← Chrome 116](chrome-116.md)

**Stable announcement** · [September 12, 2023](https://chromereleases.googleblog.com/2023/09/stable-channel-update-for-desktop_12.html) · Indexed build `117.0.5938.62`

**Evidence** · Exact Chrome for Testing `117.0.5938.62` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-117.0.5938.62-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/117.0.5938.62/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`25a7172909a4cba7355365cf424d7d7eb35231f4`](https://chromium.googlesource.com/chromium/src/+/25a7172909a4cba7355365cf424d7d7eb35231f4).

This build displayed the legacy index. It reported list membership for linked pages. The separate internals subsection appears below when the build rendered it. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 117.0.5938.62](../screenshots/builds/chrome-for-testing-117.0.5938.62-macos-arm64.md).

## Visual changes

- [Network Internals adds Shared Dictionaries](../screenshots/visual-changes.md#network-internals-adds-shared-dictionaries)

Related guides · [`chrome://net-internals`](../urls/net-internals.md)

## Changes from the previous release

Compared with [Chrome 116](chrome-116.md). Entries describe what each captured or source-defined list contains.

### Changes in Commands listed for debugging

| URL | Observation | Chrome 116 | This release |
| --- | --- | --- | --- |
| `chrome://crash/rust` | Entered this list | — | Listed command |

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

**Indexed build** · `117.0.5938.62`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Windows | `117.0.5938.152` | 2023-10-10 | `117.0.5938.151` | [`70538c5d6db1`](https://chromium.googlesource.com/chromium/src/+/70538c5d6db172353198a735ee6ac73b5ad057f9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `117.0.5938.151` | 2023-10-05 | `117.0.5938.150` | [`49aa64b89c65`](https://chromium.googlesource.com/chromium/src/+/49aa64b89c6599b3d0eb5f4d0983ee7838cd497e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `117.0.5938.149` | 2023-10-04 | `117.0.5938.132` | [`e3344ddefa12`](https://chromium.googlesource.com/chromium/src/+/e3344ddefa12e60436fa28c81cf207c1afb4d0a9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `117.0.5938.150` | 2023-10-03 | `117.0.5938.149` | [`a5b2419c0d63`](https://chromium.googlesource.com/chromium/src/+/a5b2419c0d63595bf72b8870b6ec6cb90eba9da1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `117.0.5938.149` | 2023-10-03 | `117.0.5938.132` | [`e3344ddefa12`](https://chromium.googlesource.com/chromium/src/+/e3344ddefa12e60436fa28c81cf207c1afb4d0a9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/10/stable-channel-update-for-desktop.html) |
| Windows | `117.0.5938.149` | 2023-10-03 | `117.0.5938.134` | [`e3344ddefa12`](https://chromium.googlesource.com/chromium/src/+/e3344ddefa12e60436fa28c81cf207c1afb4d0a9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/10/stable-channel-update-for-desktop.html) |
| Windows | `117.0.5938.134` | 2023-10-03 | `117.0.5938.132` | [`208435f44fa7`](https://chromium.googlesource.com/chromium/src/+/208435f44fa74d202fc85d52ce28945c815e737e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `117.0.5938.132` | 2023-09-27 | `117.0.5938.92` | [`fa569fb226df`](https://chromium.googlesource.com/chromium/src/+/fa569fb226df361d676b60404623b17b16dddc8a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/09/stable-channel-update-for-desktop_27.html) |
| Windows | `117.0.5938.132` | 2023-09-27 | `117.0.5938.92` | [`fa569fb226df`](https://chromium.googlesource.com/chromium/src/+/fa569fb226df361d676b60404623b17b16dddc8a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/09/stable-channel-update-for-desktop_27.html) |
| Linux | `117.0.5938.132` | 2023-09-27 | `117.0.5938.92` | [`fa569fb226df`](https://chromium.googlesource.com/chromium/src/+/fa569fb226df361d676b60404623b17b16dddc8a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/09/stable-channel-update-for-desktop_27.html) |
| macOS | `117.0.5938.92` | 2023-09-21 | `117.0.5938.88` | [`67649b10b92b`](https://chromium.googlesource.com/chromium/src/+/67649b10b92bb182fba357831ef7dd6a1baa5648) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/09/stable-channel-update-for-desktop_21.html) |
| Windows | `117.0.5938.92` | 2023-09-21 | `117.0.5938.89` | [`67649b10b92b`](https://chromium.googlesource.com/chromium/src/+/67649b10b92bb182fba357831ef7dd6a1baa5648) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/09/stable-channel-update-for-desktop_21.html) |
| Linux | `117.0.5938.92` | 2023-09-21 | `117.0.5938.88` | [`67649b10b92b`](https://chromium.googlesource.com/chromium/src/+/67649b10b92bb182fba357831ef7dd6a1baa5648) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/09/stable-channel-update-for-desktop_21.html) |
| Windows | `117.0.5938.89` | 2023-09-15 | `117.0.5938.88` | [`0195648c8015`](https://chromium.googlesource.com/chromium/src/+/0195648c8015c54425ceb8a4caca30b0ebbf090a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `117.0.5938.88` | 2023-09-15 | `117.0.5938.62` | [`be6afae47212`](https://chromium.googlesource.com/chromium/src/+/be6afae4721209be42944bbcd325665f9f44563b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/09/stable-channel-update-for-desktop_15.html) |
| Windows | `117.0.5938.88` | 2023-09-15 | `117.0.5938.63` | [`be6afae47212`](https://chromium.googlesource.com/chromium/src/+/be6afae4721209be42944bbcd325665f9f44563b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/09/stable-channel-update-for-desktop_15.html) |
| Linux | `117.0.5938.88` | 2023-09-15 | `117.0.5938.62` | [`be6afae47212`](https://chromium.googlesource.com/chromium/src/+/be6afae4721209be42944bbcd325665f9f44563b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/09/stable-channel-update-for-desktop_15.html) |
| Windows | `117.0.5938.63` | 2023-09-12 | `117.0.5938.62` | [`07e82d20a91f`](https://chromium.googlesource.com/chromium/src/+/07e82d20a91fd64c7f28fbba92ff9a636fdc89f8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `117.0.5938.62` | 2023-09-12 | `117.0.5938.48` | [`25a7172909a4`](https://chromium.googlesource.com/chromium/src/+/25a7172909a4cba7355365cf424d7d7eb35231f4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/09/stable-channel-update-for-desktop_12.html) |
| Windows | `117.0.5938.62` | 2023-09-12 | `117.0.5938.48` | [`25a7172909a4`](https://chromium.googlesource.com/chromium/src/+/25a7172909a4cba7355365cf424d7d7eb35231f4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/09/stable-channel-update-for-desktop_12.html) |
| Linux | `117.0.5938.62` | 2023-09-12 | `116.0.5845.187` | [`25a7172909a4`](https://chromium.googlesource.com/chromium/src/+/25a7172909a4cba7355365cf424d7d7eb35231f4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/09/stable-channel-update-for-desktop_12.html) |
| macOS | `117.0.5938.48` | 2023-09-06 | `116.0.5845.179` | [`bde8a58d4100`](https://chromium.googlesource.com/chromium/src/+/bde8a58d410009b642f907dc69235808bc5a485c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `117.0.5938.48` | 2023-09-06 | `116.0.5845.181` | [`bde8a58d4100`](https://chromium.googlesource.com/chromium/src/+/bde8a58d410009b642f907dc69235808bc5a485c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
