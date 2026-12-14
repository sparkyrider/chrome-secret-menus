# Chrome 114

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 115 →](chrome-115.md) · [← Chrome 113](chrome-113.md)

**Stable announcement** · [May 30, 2023](https://chromereleases.googleblog.com/2023/05/stable-channel-update-for-desktop_30.html) · Indexed build `114.0.5735.90`

**Evidence** · Exact Chrome for Testing `114.0.5735.90` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-114.0.5735.90-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/114.0.5735.90/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`386bc09e8f4f2e025eddae123f36f6263096ae49`](https://chromium.googlesource.com/chromium/src/+/386bc09e8f4f2e025eddae123f36f6263096ae49).

This build displayed the legacy index. It reported list membership for linked pages. The separate internals subsection appears below when the build rendered it. Capture results can vary with the build, profile, flags, policy and feature configuration.

The test binary reports a different Chromium revision than the desktop Stable feed records for this version. The inventory is tied to the test binary revision above.

[Screenshots from Chrome for Testing 114.0.5735.90](../screenshots/builds/chrome-for-testing-114.0.5735.90-macos-arm64.md).

## Changes from the previous release

Compared with [Chrome 113](chrome-113.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 113 | This release |
| --- | --- | --- | --- |
| `chrome://suggest-internals` | Entered this list | — | Listed |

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

**Indexed build** · `114.0.5735.90`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Windows | `114.0.5735.200` | 2023-07-12 | `114.0.5735.199` | [`a1d6cb2220fb`](https://chromium.googlesource.com/chromium/src/+/a1d6cb2220fba444ece7d709fe83f2734445a3a8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `114.0.5735.199` | 2023-06-26 | `114.0.5735.198` | [`5098cd006ec4`](https://chromium.googlesource.com/chromium/src/+/5098cd006ec47a3dfc0526e8f022deb1b4355faa) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `114.0.5735.198` | 2023-06-26 | `114.0.5735.133` | [`9fd9f7d42efe`](https://chromium.googlesource.com/chromium/src/+/9fd9f7d42efeb8e92ee62a904814cec987a4b5a8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/06/stable-channel-update-for-desktop_26.html) |
| Windows | `114.0.5735.198` | 2023-06-26 | `114.0.5735.135` | [`9fd9f7d42efe`](https://chromium.googlesource.com/chromium/src/+/9fd9f7d42efeb8e92ee62a904814cec987a4b5a8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/06/stable-channel-update-for-desktop_26.html) |
| Linux | `114.0.5735.198` | 2023-06-26 | `114.0.5735.133` | [`9fd9f7d42efe`](https://chromium.googlesource.com/chromium/src/+/9fd9f7d42efeb8e92ee62a904814cec987a4b5a8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/06/stable-channel-update-for-desktop_26.html) |
| Windows | `114.0.5735.135` | 2023-06-26 | `114.0.5735.134` | [`906409b40a7c`](https://chromium.googlesource.com/chromium/src/+/906409b40a7ceef9ea970ecd763a286e22dccbb8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `114.0.5735.134` | 2023-06-13 | `114.0.5735.133` | [`1c5601080fce`](https://chromium.googlesource.com/chromium/src/+/1c5601080fce0a0d10dd1190148a58c2121eb8c7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `114.0.5735.133` | 2023-06-13 | `114.0.5735.106` | [`8d55ae264664`](https://chromium.googlesource.com/chromium/src/+/8d55ae264664500070215777745d7f7a6ae5247e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/06/stable-channel-update-for-desktop_13.html) |
| Windows | `114.0.5735.133` | 2023-06-13 | `114.0.5735.111` | [`8d55ae264664`](https://chromium.googlesource.com/chromium/src/+/8d55ae264664500070215777745d7f7a6ae5247e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/06/stable-channel-update-for-desktop_13.html) |
| Linux | `114.0.5735.133` | 2023-06-13 | `114.0.5735.106` | [`8d55ae264664`](https://chromium.googlesource.com/chromium/src/+/8d55ae264664500070215777745d7f7a6ae5247e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/06/stable-channel-update-for-desktop_13.html) |
| Windows | `114.0.5735.111` | 2023-06-13 | `114.0.5735.110` | [`87bbab0026fe`](https://chromium.googlesource.com/chromium/src/+/87bbab0026fe75aa062584014afa06f0c890473e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `114.0.5735.110` | 2023-06-05 | `114.0.5735.91` | [`cd3147546deb`](https://chromium.googlesource.com/chromium/src/+/cd3147546deb67a78ffec2df575c30cbda1d493b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `114.0.5735.106` | 2023-06-05 | `114.0.5735.90` | [`e623ad2bb6b5`](https://chromium.googlesource.com/chromium/src/+/e623ad2bb6b56534657dc961055aaac2287ea442) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `114.0.5735.106` | 2023-06-05 | `114.0.5735.90` | [`e623ad2bb6b5`](https://chromium.googlesource.com/chromium/src/+/e623ad2bb6b56534657dc961055aaac2287ea442) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `114.0.5735.91` | 2023-05-30 | `114.0.5735.90` | [`d4b97316b68e`](https://chromium.googlesource.com/chromium/src/+/d4b97316b68ef172691abe7d57a00c41979909f0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/05/stable-channel-update-for-desktop_30.html) |
| macOS | `114.0.5735.90` | 2023-05-30 | `114.0.5735.45` | [`bb5258320e0a`](https://chromium.googlesource.com/chromium/src/+/bb5258320e0aca193f0f9c0dcf2987b2a3c8f551) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/05/stable-channel-update-for-desktop_30.html) |
| Windows | `114.0.5735.90` | 2023-05-30 | `114.0.5735.45` | [`bb5258320e0a`](https://chromium.googlesource.com/chromium/src/+/bb5258320e0aca193f0f9c0dcf2987b2a3c8f551) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/05/stable-channel-update-for-desktop_30.html) |
| Linux | `114.0.5735.90` | 2023-05-30 | `113.0.5672.126` | [`bb5258320e0a`](https://chromium.googlesource.com/chromium/src/+/bb5258320e0aca193f0f9c0dcf2987b2a3c8f551) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/05/stable-channel-update-for-desktop_30.html) |
| macOS | `114.0.5735.45` | 2023-05-24 | `113.0.5672.126` | [`c57172ab89df`](https://chromium.googlesource.com/chromium/src/+/c57172ab89df4c30f4e707f44936930ea39f5b15) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `114.0.5735.45` | 2023-05-24 | `113.0.5672.128` | [`c57172ab89df`](https://chromium.googlesource.com/chromium/src/+/c57172ab89df4c30f4e707f44936930ea39f5b15) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
