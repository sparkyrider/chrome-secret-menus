# Chrome 86

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 87 →](chrome-87.md) · [← Chrome 85](chrome-85.md)

**Stable announcement** · [October 6, 2020](https://chromereleases.googleblog.com/2020/10/stable-channel-update-for-desktop.html) · Indexed build `86.0.4240.75`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/86.0.4240.75) · [Source inventory JSON](../../data/source/chrome-86.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 85](chrome-85.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 85 | This release |
| --- | --- | --- | --- |
| `chrome://discards` | Build condition changed | defined(OS_WIN) \|\| defined(OS_MACOSX) \|\| defined(OS_LINUX) | defined(OS_WIN) \|\| defined(OS_MAC) \|\| defined(OS_LINUX) \|\|  defined(OS_CHROMEOS) |
| `chrome://linux-proxy-config` | Build condition changed | defined(OS_POSIX) && !defined(OS_MACOSX) && !defined(OS_ANDROID) | defined(OS_POSIX) && !defined(OS_MAC) && !defined(OS_ANDROID) |
| `chrome://sandbox` | Build condition changed | defined(OS_WIN) \|\| defined(OS_LINUX) \|\| defined(OS_ANDROID) | defined(OS_WIN) \|\| defined(OS_LINUX) \|\| defined(OS_CHROMEOS) \|\|  defined(OS_ANDROID) |

**Subpages under chrome://internals** appears as a separate section in this inventory.

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/86.0.4240.75/chrome/common/webui_url_constants.cc#435) · [`components/safe_browsing/core/web_ui/constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/86.0.4240.75/components/safe_browsing/core/web_ui/constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/86.0.4240.75/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://about` | Unconditional in this list |
| `chrome://accessibility` | Unconditional in this list |
| `chrome://autofill-internals` | Unconditional in this list |
| `chrome://bluetooth-internals` | Unconditional in this list |
| `chrome://chrome-urls` | Unconditional in this list |
| `chrome://components` | Unconditional in this list |
| `chrome://crashes` | Unconditional in this list |
| `chrome://credits` | Unconditional in this list |
| `chrome://device-emulator` | `defined(OS_CHROMEOS) && !defined(OFFICIAL_BUILD)` |
| `chrome://device-log` | Unconditional in this list |
| `chrome://download-internals` | Unconditional in this list |
| `chrome://flags` | Unconditional in this list |
| `chrome://gcm-internals` | Unconditional in this list |
| `chrome://history` | Unconditional in this list |
| `chrome://interstitials` | Unconditional in this list |
| `chrome://interventions-internals` | Unconditional in this list |
| `chrome://invalidations` | Unconditional in this list |
| `chrome://local-state` | Unconditional in this list |
| `chrome://management` | `!defined(OS_ANDROID)` |
| `chrome://media-engagement` | Unconditional in this list |
| `chrome://net-export` | Unconditional in this list |
| `chrome://net-internals` | Unconditional in this list |
| `chrome://newtab` | Unconditional in this list |
| `chrome://omnibox` | Unconditional in this list |
| `chrome://password-manager-internals` | Unconditional in this list |
| `chrome://policy` | Unconditional in this list |
| `chrome://predictors` | Unconditional in this list |
| `chrome://prefs-internals` | Unconditional in this list |
| `chrome://quota-internals` | Unconditional in this list |
| `chrome://signin-internals` | Unconditional in this list |
| `chrome://site-engagement` | Unconditional in this list |
| `chrome://ntp-tiles-internals` | Unconditional in this list |
| `chrome://safe-browsing` | Unconditional in this list |
| `chrome://suggestions` | Unconditional in this list |
| `chrome://supervised-user-internals` | Unconditional in this list |
| `chrome://sync-internals` | Unconditional in this list |
| `chrome://terms` | `!defined(OS_ANDROID)` |
| `chrome://thumbnails` | `!defined(OS_ANDROID)` |
| `chrome://translate-internals` | Unconditional in this list |
| `chrome://usb-internals` | Unconditional in this list |
| `chrome://user-actions` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
| `chrome://appcache-internals` | Unconditional in this list |
| `chrome://blob-internals` | Unconditional in this list |
| `chrome://conversion-internals` | Unconditional in this list |
| `chrome://dino` | Unconditional in this list |
| `chrome://gpu` | Unconditional in this list |
| `chrome://histograms` | Unconditional in this list |
| `chrome://indexeddb-internals` | Unconditional in this list |
| `chrome://media-internals` | Unconditional in this list |
| `chrome://network-error` | Unconditional in this list |
| `chrome://network-errors` | Unconditional in this list |
| `chrome://process-internals` | Unconditional in this list |
| `chrome://serviceworker-internals` | Unconditional in this list |
| `chrome://tracing` | `!defined(OS_ANDROID)` |
| `chrome://ukm` | Unconditional in this list |
| `chrome://webrtc-internals` | Unconditional in this list |
| `chrome://apps` | `(!defined(OS_ANDROID)) && (!defined(OS_CHROMEOS))` |
| `chrome://bookmarks` | `!defined(OS_ANDROID)` |
| `chrome://downloads` | `!defined(OS_ANDROID)` |
| `chrome://help` | `!defined(OS_ANDROID)` |
| `chrome://inspect` | `!defined(OS_ANDROID)` |
| `chrome://new-tab-page` | `!defined(OS_ANDROID)` |
| `chrome://settings` | `!defined(OS_ANDROID)` |
| `chrome://system` | `!defined(OS_ANDROID)` |
| `chrome://explore-sites-internals` | `defined(OS_ANDROID)` |
| `chrome://offline-internals` | `defined(OS_ANDROID)` |
| `chrome://snippets-internals` | `defined(OS_ANDROID)` |
| `chrome://webapks` | `defined(OS_ANDROID)` |
| `chrome://certificate-manager` | `defined(OS_CHROMEOS)` |
| `chrome://crostini-credits` | `defined(OS_CHROMEOS)` |
| `chrome://cryptohome` | `defined(OS_CHROMEOS)` |
| `chrome://drive-internals` | `defined(OS_CHROMEOS)` |
| `chrome://first-run` | `defined(OS_CHROMEOS)` |
| `chrome://machine-learning-internals` | `defined(OS_CHROMEOS)` |
| `chrome://network` | `defined(OS_CHROMEOS)` |
| `chrome://oobe` | `defined(OS_CHROMEOS)` |
| `chrome://os-credits` | `defined(OS_CHROMEOS)` |
| `chrome://os-settings` | `defined(OS_CHROMEOS)` |
| `chrome://power` | `defined(OS_CHROMEOS)` |
| `chrome://internet-config-dialog` | `defined(OS_CHROMEOS)` |
| `chrome://internet-detail-dialog` | `defined(OS_CHROMEOS)` |
| `chrome://assistant-optin` | `defined(OS_CHROMEOS)` |
| `chrome://discards` | `defined(OS_WIN) \|\| defined(OS_MAC) \|\| defined(OS_LINUX) \|\|  defined(OS_CHROMEOS)` |
| `chrome://linux-proxy-config` | `defined(OS_POSIX) && !defined(OS_MAC) && !defined(OS_ANDROID)` |
| `chrome://sandbox` | `defined(OS_WIN) \|\| defined(OS_LINUX) \|\| defined(OS_CHROMEOS) \|\|  defined(OS_ANDROID)` |
| `chrome://conflicts` | `defined(OS_WIN)` |
| `chrome://nacl` | `BUILDFLAG(ENABLE_NACL)` |
| `chrome://extensions` | `BUILDFLAG(ENABLE_EXTENSIONS)` |
| `chrome://print` | `BUILDFLAG(ENABLE_PRINT_PREVIEW)` |
| `chrome://devices` | `BUILDFLAG(ENABLE_SERVICE_DISCOVERY)` |
| `chrome://webrtc-logs` | Unconditional in this list |

### Subpages under chrome://internals

**Source** · [`kChromeInternalsPathURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/86.0.4240.75/chrome/common/webui_url_constants.cc#567).

| URL | Source condition |
| --- | --- |
| `chrome://internals/query-tiles` | `defined(OS_ANDROID)` |
| `chrome://internals/web-app` | `!(defined(OS_ANDROID))` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/86.0.4240.75/chrome/common/webui_url_constants.cc#577) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/86.0.4240.75/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://badcastcrash` | Unconditional in this list |
| `chrome://inducebrowsercrashforrealz` | Unconditional in this list |
| `chrome://crash` | Unconditional in this list |
| `chrome://crashdump` | Unconditional in this list |
| `chrome://kill` | Unconditional in this list |
| `chrome://hang` | Unconditional in this list |
| `chrome://shorthang` | Unconditional in this list |
| `chrome://gpuclean` | Unconditional in this list |
| `chrome://gpucrash` | Unconditional in this list |
| `chrome://gpuhang` | Unconditional in this list |
| `chrome://memory-exhaust` | Unconditional in this list |
| `chrome://memory-pressure-critical` | Unconditional in this list |
| `chrome://memory-pressure-moderate` | Unconditional in this list |
| `chrome://ppapiflashcrash` | Unconditional in this list |
| `chrome://ppapiflashhang` | Unconditional in this list |
| `chrome://inducebrowserheapcorruption` | `defined(OS_WIN)` |
| `chrome://heapcorruptioncrash` | `defined(OS_WIN)` |
| `chrome://gpu-java-crash` | `defined(OS_ANDROID)` |
| `chrome://java-crash` | `defined(OS_ANDROID)` |
| `chrome://quit` | Unconditional in this list |
| `chrome://restart` | Unconditional in this list |

## Desktop Stable builds

**Indexed build** · `86.0.4240.75`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `86.0.4240.198` | 2020-11-11 | `86.0.4240.193` | [`5f8e74b8f1da`](https://chromium.googlesource.com/chromium/src/+/5f8e74b8f1dab431a1a57d84101185f0e8da33d4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/11/stable-channel-update-for-desktop_11.html) |
| Windows | `86.0.4240.198` | 2020-11-11 | `86.0.4240.193` | [`5f8e74b8f1da`](https://chromium.googlesource.com/chromium/src/+/5f8e74b8f1dab431a1a57d84101185f0e8da33d4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/11/stable-channel-update-for-desktop_11.html) |
| Linux | `86.0.4240.198` | 2020-11-11 | `86.0.4240.193` | [`5f8e74b8f1da`](https://chromium.googlesource.com/chromium/src/+/5f8e74b8f1dab431a1a57d84101185f0e8da33d4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/11/stable-channel-update-for-desktop_11.html) |
| macOS | `86.0.4240.193` | 2020-11-09 | `86.0.4240.183` | [`e86b2b6e210b`](https://chromium.googlesource.com/chromium/src/+/e86b2b6e210b34352780a97766c6e737f9009edf) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/11/stable-channel-update-for-desktop_9.html) |
| Windows | `86.0.4240.193` | 2020-11-09 | `86.0.4240.183` | [`e86b2b6e210b`](https://chromium.googlesource.com/chromium/src/+/e86b2b6e210b34352780a97766c6e737f9009edf) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/11/stable-channel-update-for-desktop_9.html) |
| Linux | `86.0.4240.193` | 2020-11-09 | `86.0.4240.183` | [`e86b2b6e210b`](https://chromium.googlesource.com/chromium/src/+/e86b2b6e210b34352780a97766c6e737f9009edf) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/11/stable-channel-update-for-desktop_9.html) |
| macOS | `86.0.4240.183` | 2020-11-02 | `86.0.4240.111` | [`417e7db9dda6`](https://chromium.googlesource.com/chromium/src/+/417e7db9dda622ad6bffc6a47e75adec9537a684) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `86.0.4240.183` | 2020-11-02 | `86.0.4240.111` | [`417e7db9dda6`](https://chromium.googlesource.com/chromium/src/+/417e7db9dda622ad6bffc6a47e75adec9537a684) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `86.0.4240.183` | 2020-11-02 | `86.0.4240.111` | [`417e7db9dda6`](https://chromium.googlesource.com/chromium/src/+/417e7db9dda622ad6bffc6a47e75adec9537a684) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `86.0.4240.111` | 2020-10-20 | `86.0.4240.80` | [`09ec5f7b5120`](https://chromium.googlesource.com/chromium/src/+/09ec5f7b5120f6fa982779df93bc759cff338170) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/10/stable-channel-update-for-desktop_20.html) |
| Windows | `86.0.4240.111` | 2020-10-20 | `86.0.4240.75` | [`09ec5f7b5120`](https://chromium.googlesource.com/chromium/src/+/09ec5f7b5120f6fa982779df93bc759cff338170) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/10/stable-channel-update-for-desktop_20.html) |
| Linux | `86.0.4240.111` | 2020-10-20 | `86.0.4240.75` | [`09ec5f7b5120`](https://chromium.googlesource.com/chromium/src/+/09ec5f7b5120f6fa982779df93bc759cff338170) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/10/stable-channel-update-for-desktop_20.html) |
| macOS | `86.0.4240.80` | 2020-10-12 | `86.0.4240.75` | [`c786e242f9b1`](https://chromium.googlesource.com/chromium/src/+/c786e242f9b11a070075c6c5ed0573ff18cd80ae) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/10/stable-channel-update-for-desktop_12.html) |
| macOS | `86.0.4240.75` | 2020-10-06 | `85.0.4183.121` | [`791b88fb7e9e`](https://chromium.googlesource.com/chromium/src/+/791b88fb7e9ec6139fa0d3cf317191a1c4c1075c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/10/stable-channel-update-for-desktop.html) |
| Windows | `86.0.4240.75` | 2020-10-06 | `85.0.4183.121` | [`791b88fb7e9e`](https://chromium.googlesource.com/chromium/src/+/791b88fb7e9ec6139fa0d3cf317191a1c4c1075c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/10/stable-channel-update-for-desktop.html) |
| Linux | `86.0.4240.75` | 2020-10-06 | `85.0.4183.121` | [`791b88fb7e9e`](https://chromium.googlesource.com/chromium/src/+/791b88fb7e9ec6139fa0d3cf317191a1c4c1075c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/10/stable-channel-update-for-desktop.html) |
