# Chrome 34

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 35 →](chrome-35.md) · [← Chrome 33](chrome-33.md)

**Stable announcement** · [April 8, 2014](https://chromereleases.googleblog.com/2014/04/stable-channel-update.html) · Indexed build `34.0.1847.116`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/34.0.1847.116) · [Source inventory JSON](../../data/source/chrome-34.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 33](chrome-33.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 33 | This release |
| --- | --- | --- | --- |
| `chrome://components` | Build condition changed | !(defined(OS_ANDROID)) | Always listed |
| `chrome://gcm-internals` | Entered this list | — | Always listed |
| `chrome://invalidations` | Entered this list | — | Always listed |
| `chrome://power` | Entered this list | — | defined(OS_CHROMEOS) |
| `chrome://system` | Build condition changed | defined(OS_CHROMEOS) | Always listed |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/34.0.1847.116/chrome/common/url_constants.cc#548) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/34.0.1847.116/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://cache` | Unconditional in this list |
| `chrome://chrome-urls` | Unconditional in this list |
| `chrome://components` | Unconditional in this list |
| `chrome://crashes` | Unconditional in this list |
| `chrome://credits` | Unconditional in this list |
| `chrome://devices` | `defined(ENABLE_MDNS)` |
| `chrome://dns` | Unconditional in this list |
| `chrome://flags` | Unconditional in this list |
| `chrome://gcm-internals` | Unconditional in this list |
| `chrome://help` | Unconditional in this list |
| `chrome://history` | Unconditional in this list |
| `chrome://invalidations` | Unconditional in this list |
| `chrome://ipc` | Unconditional in this list |
| `chrome://memory` | Unconditional in this list |
| `chrome://memory-internals` | Unconditional in this list |
| `chrome://net-export` | `defined(OS_ANDROID) \|\| defined(OS_IOS)` |
| `chrome://net-internals` | Unconditional in this list |
| `chrome://newtab` | Unconditional in this list |
| `chrome://omnibox` | Unconditional in this list |
| `chrome://predictors` | Unconditional in this list |
| `chrome://profiler` | Unconditional in this list |
| `chrome://quota-internals` | Unconditional in this list |
| `chrome://signin-internals` | Unconditional in this list |
| `chrome://stats` | Unconditional in this list |
| `chrome://sync-internals` | Unconditional in this list |
| `chrome://system` | Unconditional in this list |
| `chrome://terms` | Unconditional in this list |
| `chrome://translate-internals` | Unconditional in this list |
| `chrome://chrome` | Unconditional in this list |
| `chrome://user-actions` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
| `chrome://welcome` | `defined(OS_ANDROID)` |
| `chrome://apps` | `!(defined(OS_ANDROID))` |
| `chrome://bookmarks` | `!(defined(OS_ANDROID))` |
| `chrome://downloads` | `!(defined(OS_ANDROID))` |
| `chrome://flash` | `!(defined(OS_ANDROID))` |
| `chrome://inspect` | `!(defined(OS_ANDROID))` |
| `chrome://plugins` | `!(defined(OS_ANDROID))` |
| `chrome://settings` | `!(defined(OS_ANDROID))` |
| `chrome://conflicts` | `defined(OS_WIN)` |
| `chrome://linux-proxy-config` | `defined(OS_POSIX) && !defined(OS_MACOSX) && !defined(OS_ANDROID)` |
| `chrome://sandbox` | `defined(OS_POSIX) && !defined(OS_MACOSX) && !defined(OS_ANDROID)` |
| `chrome://choose-mobile-network` | `defined(OS_CHROMEOS)` |
| `chrome://cryptohome` | `defined(OS_CHROMEOS)` |
| `chrome://discards` | `defined(OS_CHROMEOS)` |
| `chrome://drive-internals` | `defined(OS_CHROMEOS)` |
| `chrome://first-run` | `defined(OS_CHROMEOS)` |
| `chrome://imageburner` | `defined(OS_CHROMEOS)` |
| `chrome://keyboardoverlay` | `defined(OS_CHROMEOS)` |
| `chrome://login` | `defined(OS_CHROMEOS)` |
| `chrome://network` | `defined(OS_CHROMEOS)` |
| `chrome://oobe` | `defined(OS_CHROMEOS)` |
| `chrome://os-credits` | `defined(OS_CHROMEOS)` |
| `chrome://power` | `defined(OS_CHROMEOS)` |
| `chrome://proxy-settings` | `defined(OS_CHROMEOS)` |
| `chrome://tasks` | `defined(OS_CHROMEOS)` |
| `chrome://nacl` | `!defined(DISABLE_NACL)` |
| `chrome://policy` | `defined(ENABLE_CONFIGURATION_POLICY)` |
| `chrome://extensions` | `defined(ENABLE_EXTENSIONS)` |
| `chrome://print` | `defined(ENABLE_FULL_PRINTING)` |
| `chrome://accessibility` | Unconditional in this list |
| `chrome://appcache-internals` | Unconditional in this list |
| `chrome://blob-internals` | Unconditional in this list |
| `chrome://gpu` | Unconditional in this list |
| `chrome://histograms` | Unconditional in this list |
| `chrome://indexeddb-internals` | Unconditional in this list |
| `chrome://media-internals` | Unconditional in this list |
| `chrome://view-http-cache` | Unconditional in this list |
| `chrome://tracing` | Unconditional in this list |
| `chrome://webrtc-internals` | Unconditional in this list |
| `chrome://webrtc-logs` | `defined(ENABLE_WEBRTC)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/34.0.1847.116/chrome/common/url_constants.cc#646) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/34.0.1847.116/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://crash` | Unconditional in this list |
| `chrome://kill` | Unconditional in this list |
| `chrome://hang` | Unconditional in this list |
| `chrome://shorthang` | Unconditional in this list |
| `chrome://gpuclean` | Unconditional in this list |
| `chrome://gpucrash` | Unconditional in this list |
| `chrome://gpuhang` | Unconditional in this list |
| `chrome://ppapiflashcrash` | Unconditional in this list |
| `chrome://ppapiflashhang` | Unconditional in this list |
| `chrome://quit` | Unconditional in this list |
| `chrome://restart` | Unconditional in this list |

## Desktop Stable builds

**Indexed build** · `34.0.1847.116`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `34.0.1847.137` | 2014-05-13 | `34.0.1847.131` | [`r268882`](https://crrev.com/268882) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2014/05/stable-channel-update.html) |
| Windows | `34.0.1847.137` | 2014-05-13 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2014/05/stable-channel-update.html) |
| Linux | `34.0.1847.137` | 2014-05-13 | `34.0.1847.132` | [`r268882`](https://crrev.com/268882) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2014/05/stable-channel-update.html) |
| Linux | `34.0.1847.132` | 2014-04-24 | `34.0.1847.116` | [`r265804`](https://crrev.com/265804) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2014/04/stable-channel-update_24.html) |
| macOS | `34.0.1847.131` | 2014-04-24 | `34.0.1847.116` | [`r265687`](https://crrev.com/265687) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2014/04/stable-channel-update_24.html) |
| Windows | `34.0.1847.131` | 2014-04-24 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2014/04/stable-channel-update_24.html) |
| macOS | `34.0.1847.116` | 2014-04-08 | `33.0.1750.152` | [`r260972`](https://crrev.com/260972) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2014/04/stable-channel-update.html) |
| Linux | `34.0.1847.116` | 2014-04-08 | `33.0.1750.152` | [`r260972`](https://crrev.com/260972) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2014/04/stable-channel-update.html) |
| Windows | `34.0.1847.116` | 2014-04-08 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2014/04/stable-channel-update.html) |
