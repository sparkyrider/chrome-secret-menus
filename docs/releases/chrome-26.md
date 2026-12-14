# Chrome 26

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 27 →](chrome-27.md) · [← Chrome 25](chrome-25.md)

**Stable announcement** · [March 26, 2013](https://chromereleases.googleblog.com/2013/03/stable-channel-update_26.html) · Indexed build `26.0.1410.43`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/26.0.1410.43) · [Source inventory JSON](../../data/source/chrome-26.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 25](chrome-25.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 25 | This release |
| --- | --- | --- | --- |
| `chrome://gpu` | Entered this list | — | Always listed |
| `chrome://gpu-internals` | Left this list | Always listed | — |
| `chrome://net-export` | Entered this list | — | defined(OS_ANDROID) \|\| defined(OS_IOS) |
| `chrome://webrtc-internals` | Entered this list | — | !(defined(OS_ANDROID)) |

### Changes in Commands listed for debugging

| URL | Observation | Chrome 25 | This release |
| --- | --- | --- | --- |
| `chrome://ppapiflashcrash` | Entered this list | — | Always listed |
| `chrome://ppapiflashhang` | Entered this list | — | Always listed |

## URL inventory

### Chrome URL index hosts

**Source** · [`kPaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/26.0.1410.43/chrome/browser/browser_about_handler.cc#23) · [`chrome/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/26.0.1410.43/chrome/common/url_constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/26.0.1410.43/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://appcache-internals` | Unconditional in this list |
| `chrome://blob-internals` | Unconditional in this list |
| `chrome://cache` | Unconditional in this list |
| `chrome://chrome-urls` | Unconditional in this list |
| `chrome://crashes` | Unconditional in this list |
| `chrome://credits` | Unconditional in this list |
| `chrome://dns` | Unconditional in this list |
| `chrome://flags` | Unconditional in this list |
| `chrome://gpu` | Unconditional in this list |
| `chrome://history` | Unconditional in this list |
| `chrome://ipc` | Unconditional in this list |
| `chrome://media-internals` | Unconditional in this list |
| `chrome://memory` | Unconditional in this list |
| `chrome://net-export` | `defined(OS_ANDROID) \|\| defined(OS_IOS)` |
| `chrome://net-internals` | Unconditional in this list |
| `chrome://view-http-cache` | Unconditional in this list |
| `chrome://newtab` | Unconditional in this list |
| `chrome://omnibox` | Unconditional in this list |
| `chrome://predictors` | Unconditional in this list |
| `chrome://profiler` | Unconditional in this list |
| `chrome://quota-internals` | Unconditional in this list |
| `chrome://signin-internals` | Unconditional in this list |
| `chrome://stats` | Unconditional in this list |
| `chrome://sync-internals` | Unconditional in this list |
| `chrome://terms` | Unconditional in this list |
| `chrome://user-actions` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
| `chrome://welcome` | `defined(OS_ANDROID)` |
| `chrome://bookmarks` | `!(defined(OS_ANDROID))` |
| `chrome://downloads` | `!(defined(OS_ANDROID))` |
| `chrome://flash` | `!(defined(OS_ANDROID))` |
| `chrome://inspect` | `!(defined(OS_ANDROID))` |
| `chrome://plugins` | `!(defined(OS_ANDROID))` |
| `chrome://settings` | `!(defined(OS_ANDROID))` |
| `chrome://tracing` | `!(defined(OS_ANDROID))` |
| `chrome://webrtc-internals` | `!(defined(OS_ANDROID))` |
| `chrome://conflicts` | `defined(OS_WIN)` |
| `chrome://linux-proxy-config` | `defined(OS_LINUX) \|\| defined(OS_OPENBSD)` |
| `chrome://sandbox` | `defined(OS_LINUX) \|\| defined(OS_OPENBSD)` |
| `chrome://choose-mobile-network` | `defined(OS_CHROMEOS)` |
| `chrome://cryptohome` | `defined(OS_CHROMEOS)` |
| `chrome://diagnostics` | `defined(OS_CHROMEOS)` |
| `chrome://discards` | `defined(OS_CHROMEOS)` |
| `chrome://drive-internals` | `defined(OS_CHROMEOS)` |
| `chrome://imageburner` | `defined(OS_CHROMEOS)` |
| `chrome://keyboardoverlay` | `defined(OS_CHROMEOS)` |
| `chrome://login` | `defined(OS_CHROMEOS)` |
| `chrome://network` | `defined(OS_CHROMEOS)` |
| `chrome://oobe` | `defined(OS_CHROMEOS)` |
| `chrome://os-credits` | `defined(OS_CHROMEOS)` |
| `chrome://proxy-settings` | `defined(OS_CHROMEOS)` |
| `chrome://system` | `defined(OS_CHROMEOS)` |
| `chrome://tasks` | `defined(OS_CHROMEOS)` |
| `chrome://nacl` | `!defined(DISABLE_NACL)` |
| `chrome://policy` | `defined(ENABLE_CONFIGURATION_POLICY)` |
| `chrome://extensions` | `defined(ENABLE_EXTENSIONS)` |
| `chrome://print` | `defined(ENABLE_PRINTING)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/26.0.1410.43/chrome/common/url_constants.cc#502) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/26.0.1410.43/content/public/common/url_constants.cc).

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

## Desktop Stable builds

**Indexed build** · `26.0.1410.43`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `26.0.1410.65` | 2013-04-10 | `26.0.1410.63` | [`fb362b8a6e60`](https://chromium.googlesource.com/chromium/src/+/fb362b8a6e6020c7932d9585a9438e37ffa2edcf) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/04/stable-channel-update_10.html) |
| Windows | `26.0.1410.64` | 2013-04-09 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2013/04/stable-channel-update.html) |
| macOS | `26.0.1410.63` | 2013-04-09 | `26.0.1410.43` | [`c37dfdb9c290`](https://chromium.googlesource.com/chromium/src/+/c37dfdb9c290d69da21480485150c1ed7641e045) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/04/stable-channel-update.html) |
| Linux | `26.0.1410.63` | 2013-04-09 | `26.0.1410.43` | [`c37dfdb9c290`](https://chromium.googlesource.com/chromium/src/+/c37dfdb9c290d69da21480485150c1ed7641e045) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/04/stable-channel-update.html) |
| macOS | `26.0.1410.43` | 2013-03-26 | `25.0.1364.172` | [`456578b2d354`](https://chromium.googlesource.com/chromium/src/+/456578b2d354e40dcac588b6407591fb06d65c77) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/03/stable-channel-update_26.html) |
| Windows | `26.0.1410.43` | 2013-03-26 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2013/03/stable-channel-update_26.html) |
| Linux | `26.0.1410.43` | 2013-03-26 | `25.0.1364.172` | [`456578b2d354`](https://chromium.googlesource.com/chromium/src/+/456578b2d354e40dcac588b6407591fb06d65c77) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/03/stable-channel-update_26.html) |
