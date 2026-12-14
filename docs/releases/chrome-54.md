# Chrome 54

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 55 →](chrome-55.md) · [← Chrome 53](chrome-53.md)

**Stable announcement** · [October 12, 2016](https://chromereleases.googleblog.com/2016/10/stable-channel-update-for-desktop.html) · Indexed build `54.0.2840.59`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/54.0.2840.59) · [Source inventory JSON](../../data/source/chrome-54.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 53](chrome-53.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 53 | This release |
| --- | --- | --- | --- |
| `chrome://copresence` | Left this list | !(defined(OS_ANDROID)) | — |
| `chrome://usb-internals` | Entered this list | — | Always listed |

### Changes in Commands listed for debugging

| URL | Observation | Chrome 53 | This release |
| --- | --- | --- | --- |
| `chrome://memory-exhaust` | Entered this list | — | Always listed |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/54.0.2840.59/chrome/common/url_constants.cc#602) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/54.0.2840.59/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://cache` | Unconditional in this list |
| `chrome://chrome-urls` | Unconditional in this list |
| `chrome://components` | Unconditional in this list |
| `chrome://crashes` | Unconditional in this list |
| `chrome://credits` | Unconditional in this list |
| `chrome://device-log` | Unconditional in this list |
| `chrome://dns` | Unconditional in this list |
| `chrome://flags` | Unconditional in this list |
| `chrome://gcm-internals` | Unconditional in this list |
| `chrome://history` | Unconditional in this list |
| `chrome://invalidations` | Unconditional in this list |
| `chrome://local-state` | Unconditional in this list |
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
| `chrome://terms` | Unconditional in this list |
| `chrome://thumbnails` | Unconditional in this list |
| `chrome://translate-internals` | Unconditional in this list |
| `chrome://usb-internals` | Unconditional in this list |
| `chrome://user-actions` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
| `chrome://accessibility` | Unconditional in this list |
| `chrome://appcache-internals` | Unconditional in this list |
| `chrome://blob-internals` | Unconditional in this list |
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
| `chrome://extensions` | `defined(ENABLE_EXTENSIONS)` |
| `chrome://print` | `defined(ENABLE_PRINT_PREVIEW)` |
| `chrome://devices` | `defined(ENABLE_SERVICE_DISCOVERY)` |
| `chrome://webrtc-logs` | `defined(ENABLE_WEBRTC)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/54.0.2840.59/chrome/common/url_constants.cc#709) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/54.0.2840.59/content/public/common/url_constants.cc).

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

**Indexed build** · `54.0.2840.59`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Linux | `54.0.2840.100` | 2016-11-10 | `54.0.2840.90` | [`ed651c97177b`](https://chromium.googlesource.com/chromium/src/+/ed651c97177b2ac846b27f62bb8efed6dac0f90b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `54.0.2840.99` | 2016-11-09 | `54.0.2840.87` | [`7eca4ce1e662`](https://chromium.googlesource.com/chromium/src/+/7eca4ce1e662f12cadaf96c30cd2335fd03e7140) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/11/stable-channel-update-for-desktop_9.html) |
| macOS | `54.0.2840.98` | 2016-11-09 | `54.0.2840.87` | [`8ee402c67ff2`](https://chromium.googlesource.com/chromium/src/+/8ee402c67ff2f8f7c746e56d3530b4dcec0709ad) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/11/stable-channel-update-for-desktop_9.html) |
| Linux | `54.0.2840.90` | 2016-11-01 | `54.0.2840.71` | [`08caab7e9bdb`](https://chromium.googlesource.com/chromium/src/+/08caab7e9bdb32c94f9d6dda9a4f147fc0076c93) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/11/stable-channel-update-for-desktop.html) |
| macOS | `54.0.2840.87` | 2016-11-01 | `54.0.2840.71` | [`c5ec6c5a12f2`](https://chromium.googlesource.com/chromium/src/+/c5ec6c5a12f2ed748bb08c1a8567b3c0df89dccd) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/11/stable-channel-update-for-desktop.html) |
| Windows | `54.0.2840.87` | 2016-11-01 | `54.0.2840.71` | [`c5ec6c5a12f2`](https://chromium.googlesource.com/chromium/src/+/c5ec6c5a12f2ed748bb08c1a8567b3c0df89dccd) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/11/stable-channel-update-for-desktop.html) |
| macOS | `54.0.2840.71` | 2016-10-20 | `54.0.2840.59` | [`5e302be61aa3`](https://chromium.googlesource.com/chromium/src/+/5e302be61aa30f443d8ba24c9ece85e8f6076fb9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/10/stable-channel-update-for-desktop_20.html) |
| Windows | `54.0.2840.71` | 2016-10-20 | `54.0.2840.59` | [`5e302be61aa3`](https://chromium.googlesource.com/chromium/src/+/5e302be61aa30f443d8ba24c9ece85e8f6076fb9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/10/stable-channel-update-for-desktop_20.html) |
| Linux | `54.0.2840.71` | 2016-10-20 | `54.0.2840.59` | [`5e302be61aa3`](https://chromium.googlesource.com/chromium/src/+/5e302be61aa30f443d8ba24c9ece85e8f6076fb9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/10/stable-channel-update-for-desktop_20.html) |
| macOS | `54.0.2840.59` | 2016-10-12 | `53.0.2785.143` | [`5b2f167ccdae`](https://chromium.googlesource.com/chromium/src/+/5b2f167ccdaed3f1a90ec1084715fbb91b8d25b0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/10/stable-channel-update-for-desktop.html) |
| Windows | `54.0.2840.59` | 2016-10-12 | `53.0.2785.143` | [`5b2f167ccdae`](https://chromium.googlesource.com/chromium/src/+/5b2f167ccdaed3f1a90ec1084715fbb91b8d25b0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/10/stable-channel-update-for-desktop.html) |
| Linux | `54.0.2840.59` | 2016-10-12 | `53.0.2785.143` | [`5b2f167ccdae`](https://chromium.googlesource.com/chromium/src/+/5b2f167ccdaed3f1a90ec1084715fbb91b8d25b0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/10/stable-channel-update-for-desktop.html) |
