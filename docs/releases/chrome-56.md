# Chrome 56

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 57 →](chrome-57.md) · [← Chrome 55](chrome-55.md)

**Stable announcement** · [January 25, 2017](https://chromereleases.googleblog.com/2017/01/stable-channel-update-for-desktop.html) · Indexed build `56.0.2924.76`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/56.0.2924.76) · [Source inventory JSON](../../data/source/chrome-56.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 55](chrome-55.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 55 | This release |
| --- | --- | --- | --- |
| `chrome://device-emulator` | Entered this list | — | defined(OS_CHROMEOS) && !defined(OFFICIAL_BUILD) |
| `chrome://devices` | Build condition changed | defined(ENABLE_SERVICE_DISCOVERY) | BUILDFLAG(ENABLE_SERVICE_DISCOVERY) |
| `chrome://dino` | Entered this list | — | Always listed |
| `chrome://extensions` | Build condition changed | defined(ENABLE_EXTENSIONS) | BUILDFLAG(ENABLE_EXTENSIONS) |
| `chrome://net-export` | Build condition changed | defined(OS_ANDROID) | Always listed / defined(OS_ANDROID) |
| `chrome://print` | Build condition changed | defined(ENABLE_PRINT_PREVIEW) | BUILDFLAG(ENABLE_PRINT_PREVIEW) |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/56.0.2924.76/chrome/common/url_constants.cc#620) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/56.0.2924.76/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://bluetooth-internals` | Unconditional in this list |
| `chrome://cache` | Unconditional in this list |
| `chrome://chrome-urls` | Unconditional in this list |
| `chrome://components` | Unconditional in this list |
| `chrome://crashes` | Unconditional in this list |
| `chrome://credits` | Unconditional in this list |
| `chrome://dns` | Unconditional in this list |
| `chrome://device-emulator` | `defined(OS_CHROMEOS) && !defined(OFFICIAL_BUILD)` |
| `chrome://device-log` | Unconditional in this list |
| `chrome://flags` | Unconditional in this list |
| `chrome://gcm-internals` | Unconditional in this list |
| `chrome://history` | Unconditional in this list |
| `chrome://invalidations` | Unconditional in this list |
| `chrome://local-state` | Unconditional in this list |
| `chrome://net-export` | Unconditional in this list |
| `chrome://net-internals` | Unconditional in this list |
| `chrome://newtab` | Unconditional in this list |
| `chrome://omnibox` | Unconditional in this list |
| `chrome://password-manager-internals` | Unconditional in this list |
| `chrome://policy` | Unconditional in this list |
| `chrome://predictors` | Unconditional in this list |
| `chrome://profiler` | Unconditional in this list |
| `chrome://signin-internals` | Unconditional in this list |
| `chrome://suggestions` | Unconditional in this list |
| `chrome://supervised-user-internals` | Unconditional in this list |
| `chrome://sync-internals` | Unconditional in this list |
| `chrome://taskscheduler-internals` | Unconditional in this list |
| `chrome://terms` | Unconditional in this list |
| `chrome://thumbnails` | Unconditional in this list |
| `chrome://translate-internals` | Unconditional in this list |
| `chrome://usb-internals` | Unconditional in this list |
| `chrome://user-actions` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
| `chrome://accessibility` | Unconditional in this list |
| `chrome://appcache-internals` | Unconditional in this list |
| `chrome://blob-internals` | Unconditional in this list |
| `chrome://dino` | Unconditional in this list |
| `chrome://gpu` | Unconditional in this list |
| `chrome://histograms` | Unconditional in this list |
| `chrome://indexeddb-internals` | Unconditional in this list |
| `chrome://media-internals` | Unconditional in this list |
| `chrome://network-error` | Unconditional in this list |
| `chrome://network-errors` | Unconditional in this list |
| `chrome://view-http-cache` | Unconditional in this list |
| `chrome://serviceworker-internals` | Unconditional in this list |
| `chrome://tracing` | Unconditional in this list |
| `chrome://webrtc-internals` | Unconditional in this list |
| `chrome://apps` | `(!defined(OS_ANDROID)) && (!defined(OS_CHROMEOS))` |
| `chrome://bookmarks` | `!defined(OS_ANDROID)` |
| `chrome://downloads` | `!defined(OS_ANDROID)` |
| `chrome://flash` | `!defined(OS_ANDROID)` |
| `chrome://help` | `!defined(OS_ANDROID)` |
| `chrome://inspect` | `!defined(OS_ANDROID)` |
| `chrome://plugins` | `!defined(OS_ANDROID)` |
| `chrome://quota-internals` | `!defined(OS_ANDROID)` |
| `chrome://settings` | `!defined(OS_ANDROID)` |
| `chrome://system` | `!defined(OS_ANDROID)` |
| `chrome://chrome` | `!defined(OS_ANDROID)` |
| `chrome://net-export` | `defined(OS_ANDROID)` |
| `chrome://offline-internals` | `defined(OS_ANDROID)` |
| `chrome://popular-sites-internals` | `defined(OS_ANDROID)` |
| `chrome://snippets-internals` | `defined(OS_ANDROID)` |
| `chrome://certificate-manager` | `defined(OS_CHROMEOS)` |
| `chrome://choose-mobile-network` | `defined(OS_CHROMEOS)` |
| `chrome://cryptohome` | `defined(OS_CHROMEOS)` |
| `chrome://drive-internals` | `defined(OS_CHROMEOS)` |
| `chrome://first-run` | `defined(OS_CHROMEOS)` |
| `chrome://keyboardoverlay` | `defined(OS_CHROMEOS)` |
| `chrome://login` | `defined(OS_CHROMEOS)` |
| `chrome://network` | `defined(OS_CHROMEOS)` |
| `chrome://oobe` | `defined(OS_CHROMEOS)` |
| `chrome://os-credits` | `defined(OS_CHROMEOS)` |
| `chrome://power` | `defined(OS_CHROMEOS)` |
| `chrome://proxy-settings` | `defined(OS_CHROMEOS)` |
| `chrome://voicesearch` | `defined(OS_CHROMEOS)` |
| `chrome://discards` | `defined(OS_WIN) \|\| defined(OS_CHROMEOS)` |
| `chrome://linux-proxy-config` | `defined(OS_POSIX) && !defined(OS_MACOSX) && !defined(OS_ANDROID)` |
| `chrome://sandbox` | `defined(OS_POSIX) && !defined(OS_MACOSX) && !defined(OS_ANDROID)` |
| `chrome://conflicts` | `defined(OS_WIN)` |
| `chrome://nacl` | `!defined(DISABLE_NACL)` |
| `chrome://extensions` | `BUILDFLAG(ENABLE_EXTENSIONS)` |
| `chrome://print` | `BUILDFLAG(ENABLE_PRINT_PREVIEW)` |
| `chrome://devices` | `BUILDFLAG(ENABLE_SERVICE_DISCOVERY)` |
| `chrome://webrtc-logs` | `defined(ENABLE_WEBRTC)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/56.0.2924.76/chrome/common/url_constants.cc#734) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/56.0.2924.76/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://badcastcrash` | Unconditional in this list |
| `chrome://crash` | Unconditional in this list |
| `chrome://crashdump` | Unconditional in this list |
| `chrome://kill` | Unconditional in this list |
| `chrome://hang` | Unconditional in this list |
| `chrome://shorthang` | Unconditional in this list |
| `chrome://gpuclean` | Unconditional in this list |
| `chrome://gpucrash` | Unconditional in this list |
| `chrome://gpuhang` | Unconditional in this list |
| `chrome://memory-exhaust` | Unconditional in this list |
| `chrome://ppapiflashcrash` | Unconditional in this list |
| `chrome://ppapiflashhang` | Unconditional in this list |
| `chrome://quit` | Unconditional in this list |
| `chrome://restart` | Unconditional in this list |

## Desktop Stable builds

**Indexed build** · `56.0.2924.76`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Linux | `56.0.2924.87` | 2017-02-02 | `56.0.2924.76` | [`0e9a9a6f3676`](https://chromium.googlesource.com/chromium/src/+/0e9a9a6f3676ae439b78cd9b3f62b4193c3ac7d5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `56.0.2924.87` | 2017-02-01 | `56.0.2924.76` | [`0e9a9a6f3676`](https://chromium.googlesource.com/chromium/src/+/0e9a9a6f3676ae439b78cd9b3f62b4193c3ac7d5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2017/02/stable-channel-update-for-desktop.html) |
| Windows | `56.0.2924.87` | 2017-02-01 | `56.0.2924.76` | [`0e9a9a6f3676`](https://chromium.googlesource.com/chromium/src/+/0e9a9a6f3676ae439b78cd9b3f62b4193c3ac7d5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2017/02/stable-channel-update-for-desktop.html) |
| macOS | `56.0.2924.76` | 2017-01-25 | `55.0.2883.95` | [`cc6576b53870`](https://chromium.googlesource.com/chromium/src/+/cc6576b53870d39ddafd3574d951ff36d5f7218e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2017/01/stable-channel-update-for-desktop.html) |
| Windows | `56.0.2924.76` | 2017-01-25 | `55.0.2883.87` | [`cc6576b53870`](https://chromium.googlesource.com/chromium/src/+/cc6576b53870d39ddafd3574d951ff36d5f7218e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2017/01/stable-channel-update-for-desktop.html) |
| Linux | `56.0.2924.76` | 2017-01-25 | `55.0.2883.87` | [`cc6576b53870`](https://chromium.googlesource.com/chromium/src/+/cc6576b53870d39ddafd3574d951ff36d5f7218e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2017/01/stable-channel-update-for-desktop.html) |
