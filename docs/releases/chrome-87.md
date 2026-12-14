# Chrome 87

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 88 →](chrome-88.md) · [← Chrome 86](chrome-86.md)

**Stable announcement** · [November 17, 2020](https://chromereleases.googleblog.com/2020/11/stable-channel-update-for-desktop_17.html) · Indexed build `87.0.4280.66`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/87.0.4280.66) · [Source inventory JSON](../../data/source/chrome-87.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Comparable inventories match [Chrome 86](chrome-86.md).

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/87.0.4280.66/chrome/common/webui_url_constants.cc#445) · [`components/safe_browsing/core/web_ui/constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/87.0.4280.66/components/safe_browsing/core/web_ui/constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/87.0.4280.66/content/public/common/url_constants.cc).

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

**Source** · [`kChromeInternalsPathURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/87.0.4280.66/chrome/common/webui_url_constants.cc#577).

| URL | Source condition |
| --- | --- |
| `chrome://internals/query-tiles` | `defined(OS_ANDROID)` |
| `chrome://internals/web-app` | `!(defined(OS_ANDROID))` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/87.0.4280.66/chrome/common/webui_url_constants.cc#587) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/87.0.4280.66/content/public/common/url_constants.cc).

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

**Indexed build** · `87.0.4280.66`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `87.0.4280.141` | 2021-01-06 | `87.0.4280.88` | [`c0dfcf99c0bb`](https://chromium.googlesource.com/chromium/src/+/c0dfcf99c0bbc9c4763c70e5034eb1a970a9ff3b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `87.0.4280.141` | 2021-01-06 | `87.0.4280.88` | [`c0dfcf99c0bb`](https://chromium.googlesource.com/chromium/src/+/c0dfcf99c0bbc9c4763c70e5034eb1a970a9ff3b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `87.0.4280.141` | 2021-01-06 | `87.0.4280.88` | [`c0dfcf99c0bb`](https://chromium.googlesource.com/chromium/src/+/c0dfcf99c0bbc9c4763c70e5034eb1a970a9ff3b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `87.0.4280.88` | 2020-12-02 | `87.0.4280.67` | [`dcfd8d602303`](https://chromium.googlesource.com/chromium/src/+/dcfd8d6023038d7a33f7baf393dcd6b1dc93f3b5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/12/stable-channel-update-for-desktop.html) |
| Windows | `87.0.4280.88` | 2020-12-02 | `87.0.4280.66` | [`dcfd8d602303`](https://chromium.googlesource.com/chromium/src/+/dcfd8d6023038d7a33f7baf393dcd6b1dc93f3b5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/12/stable-channel-update-for-desktop.html) |
| Linux | `87.0.4280.88` | 2020-12-02 | `87.0.4280.66` | [`dcfd8d602303`](https://chromium.googlesource.com/chromium/src/+/dcfd8d6023038d7a33f7baf393dcd6b1dc93f3b5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/12/stable-channel-update-for-desktop.html) |
| macOS | `87.0.4280.67` | 2020-11-18 | `87.0.4280.66` | [`0387c513f031`](https://chromium.googlesource.com/chromium/src/+/0387c513f0319231a8ca6dd0a265102af3d4455e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| macOS | `87.0.4280.66` | 2020-11-17 | `86.0.4240.198` | [`b86268c9fd48`](https://chromium.googlesource.com/chromium/src/+/b86268c9fd48f6368e67a078d28e8d8fdc09aeb2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/11/stable-channel-update-for-desktop_17.html) |
| Windows | `87.0.4280.66` | 2020-11-17 | `86.0.4240.198` | [`b86268c9fd48`](https://chromium.googlesource.com/chromium/src/+/b86268c9fd48f6368e67a078d28e8d8fdc09aeb2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/11/stable-channel-update-for-desktop_17.html) |
| Linux | `87.0.4280.66` | 2020-11-17 | `86.0.4240.198` | [`b86268c9fd48`](https://chromium.googlesource.com/chromium/src/+/b86268c9fd48f6368e67a078d28e8d8fdc09aeb2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/11/stable-channel-update-for-desktop_17.html) |
