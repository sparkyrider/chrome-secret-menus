# Chrome 122

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 123 →](chrome-123.md) · [← Chrome 121](chrome-121.md)

**Stable announcement** · [February 20, 2024](https://chromereleases.googleblog.com/2024/02/stable-channel-update-for-desktop_20.html) · Indexed build `122.0.6261.57`

**Evidence** · Exact Chrome for Testing `122.0.6261.57` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-122.0.6261.57-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/122.0.6261.57/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`87957e464700ccf3468df47ce741e0dc089e0544`](https://chromium.googlesource.com/chromium/src/+/87957e464700ccf3468df47ce741e0dc089e0544).

This build displayed the legacy index. It reported list membership for linked pages. The separate internals subsection appears below when the build rendered it. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 122.0.6261.57](../screenshots/builds/chrome-for-testing-122.0.6261.57-macos-arm64.md).

## Changes from the previous release

See [Chrome 121](chrome-121.md) for the preceding release. The evidence changed from release source to runtime capture across this boundary.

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
| `chrome-untrusted://feed` | Listed |
| `chrome-untrusted://hats` | Listed |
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

**Indexed build** · `122.0.6261.57`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Windows | `122.0.6261.131` | 2024-03-19 | `122.0.6261.130` | [`90ae5ef86a18`](https://chromium.googlesource.com/chromium/src/+/90ae5ef86a18e95dfb5b6f70d42d05c5c06eb87c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `122.0.6261.129` | 2024-03-14 | `122.0.6261.128` | [`370a120affa9`](https://chromium.googlesource.com/chromium/src/+/370a120affa92183c25ee6991364e9a62afc9379) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `122.0.6261.130` | 2024-03-13 | `122.0.6261.128` | [`343fb4557ad7`](https://chromium.googlesource.com/chromium/src/+/343fb4557ad7a3184e418e848bbf47966515ec3c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `122.0.6261.129` | 2024-03-12 | `122.0.6261.128` | [`370a120affa9`](https://chromium.googlesource.com/chromium/src/+/370a120affa92183c25ee6991364e9a62afc9379) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/03/stable-channel-update-for-desktop_12.html) |
| macOS | `122.0.6261.128` | 2024-03-12 | `122.0.6261.112` | [`f18a44fedeb2`](https://chromium.googlesource.com/chromium/src/+/f18a44fedeb29764b2b5336c120fdd90ef1a3f5c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/03/stable-channel-update-for-desktop_12.html) |
| Windows | `122.0.6261.128` | 2024-03-12 | `122.0.6261.113` | [`f18a44fedeb2`](https://chromium.googlesource.com/chromium/src/+/f18a44fedeb29764b2b5336c120fdd90ef1a3f5c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/03/stable-channel-update-for-desktop_12.html) |
| Linux | `122.0.6261.128` | 2024-03-12 | `122.0.6261.111` | [`f18a44fedeb2`](https://chromium.googlesource.com/chromium/src/+/f18a44fedeb29764b2b5336c120fdd90ef1a3f5c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/03/stable-channel-update-for-desktop_12.html) |
| Windows | `122.0.6261.113` | 2024-03-12 | `122.0.6261.112` | [`e3314a42f574`](https://chromium.googlesource.com/chromium/src/+/e3314a42f57484523379d2e047bb23c6d1e81f6e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `122.0.6261.112` | 2024-03-07 | `122.0.6261.111` | [`d5c7410e6b1f`](https://chromium.googlesource.com/chromium/src/+/d5c7410e6b1f1ab357c2c6b1da3070e26889645e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `122.0.6261.112` | 2024-03-05 | `122.0.6261.111` | [`d5c7410e6b1f`](https://chromium.googlesource.com/chromium/src/+/d5c7410e6b1f1ab357c2c6b1da3070e26889645e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| macOS | `122.0.6261.111` | 2024-03-05 | `122.0.6261.94` | [`9d4c1072da62`](https://chromium.googlesource.com/chromium/src/+/9d4c1072da62b411b351a38b9ed6214ab236aa7b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `122.0.6261.111` | 2024-03-05 | `122.0.6261.96` | [`9d4c1072da62`](https://chromium.googlesource.com/chromium/src/+/9d4c1072da62b411b351a38b9ed6214ab236aa7b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `122.0.6261.111` | 2024-03-05 | `122.0.6261.94` | [`9d4c1072da62`](https://chromium.googlesource.com/chromium/src/+/9d4c1072da62b411b351a38b9ed6214ab236aa7b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `122.0.6261.96` | 2024-03-05 | `122.0.6261.95` | [`9ba478abd382`](https://chromium.googlesource.com/chromium/src/+/9ba478abd382e49bde7fa7fb34b1e8da258fb2d4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `122.0.6261.95` | 2024-02-29 | `122.0.6261.94` | [`fc597a5d06ee`](https://chromium.googlesource.com/chromium/src/+/fc597a5d06ee69fdb82e3229ec37c44f9b8bdf42) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `122.0.6261.94` | 2024-02-27 | `122.0.6261.69` | [`880dbf29479c`](https://chromium.googlesource.com/chromium/src/+/880dbf29479c6152d5e4f08dfd3a96b30f919e56) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/02/stable-channel-update-for-desktop_27.html) |
| Windows | `122.0.6261.94` | 2024-02-27 | `122.0.6261.71` | [`880dbf29479c`](https://chromium.googlesource.com/chromium/src/+/880dbf29479c6152d5e4f08dfd3a96b30f919e56) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/02/stable-channel-update-for-desktop_27.html) |
| Linux | `122.0.6261.94` | 2024-02-27 | `122.0.6261.69` | [`880dbf29479c`](https://chromium.googlesource.com/chromium/src/+/880dbf29479c6152d5e4f08dfd3a96b30f919e56) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/02/stable-channel-update-for-desktop_27.html) |
| Windows | `122.0.6261.71` | 2024-02-27 | `122.0.6261.70` | [`beba950e80bb`](https://chromium.googlesource.com/chromium/src/+/beba950e80bbbd1019c063370da3df4156beef4f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `122.0.6261.70` | 2024-02-26 | `122.0.6261.69` | [`a259797e5994`](https://chromium.googlesource.com/chromium/src/+/a259797e599493b751941c75294f8bfde6cb19d9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `122.0.6261.69` | 2024-02-22 | `122.0.6261.57` | [`81bc525b6a36`](https://chromium.googlesource.com/chromium/src/+/81bc525b6a36d91ed7fe98a4b53c6f53c79adbb2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/02/stable-channel-update-for-desktop_22.html) |
| Windows | `122.0.6261.69` | 2024-02-22 | `122.0.6261.57` | [`81bc525b6a36`](https://chromium.googlesource.com/chromium/src/+/81bc525b6a36d91ed7fe98a4b53c6f53c79adbb2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/02/stable-channel-update-for-desktop_22.html) |
| Linux | `122.0.6261.69` | 2024-02-22 | `122.0.6261.57` | [`81bc525b6a36`](https://chromium.googlesource.com/chromium/src/+/81bc525b6a36d91ed7fe98a4b53c6f53c79adbb2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/02/stable-channel-update-for-desktop_22.html) |
| macOS | `122.0.6261.57` | 2024-02-20 | `122.0.6261.49` | [`87957e464700`](https://chromium.googlesource.com/chromium/src/+/87957e464700ccf3468df47ce741e0dc089e0544) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/02/stable-channel-update-for-desktop_20.html) |
| Windows | `122.0.6261.57` | 2024-02-20 | `122.0.6261.39` | [`87957e464700`](https://chromium.googlesource.com/chromium/src/+/87957e464700ccf3468df47ce741e0dc089e0544) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/02/stable-channel-update-for-desktop_20.html) |
| Linux | `122.0.6261.57` | 2024-02-20 | `121.0.6167.184` | [`87957e464700`](https://chromium.googlesource.com/chromium/src/+/87957e464700ccf3468df47ce741e0dc089e0544) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/02/stable-channel-update-for-desktop_20.html) |
| macOS | `122.0.6261.49` | 2024-02-14 | `121.0.6167.184` | [`e4db9e3c5bb7`](https://chromium.googlesource.com/chromium/src/+/e4db9e3c5bb78647c5fd12b1c8e3c87049754756) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `122.0.6261.39` | 2024-02-14 | `121.0.6167.186` | [`9f0c18c86091`](https://chromium.googlesource.com/chromium/src/+/9f0c18c86091cf6b458945aaca3eb549c15a3db9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
