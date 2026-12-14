# Chrome 33

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 34 →](chrome-34.md) · [← Chrome 32](chrome-32.md)

**Release announcement** · [February 20, 2014](https://chromereleases.googleblog.com/2014/02/stable-channel-update_20.html). Google announced this Chrome version without naming the specific build we used, `33.0.1750.115`.

**Menu list** · [Chromium source](https://chromium.googlesource.com/chromium/src/+/refs/tags/33.0.1750.115) · [Download URLs (JSON)](../../data/source/chrome-33.json).

We read the menu list from Chromium source. The table shows any build conditions exactly as written in the code. We haven’t checked which pages open in this Chrome build.

## Changes from the previous release

Changes to the URL lists since [Chrome 32](chrome-32.md).

### Changes in Chrome URL index hosts

| URL | Change | Chrome 32 | This release |
| --- | --- | --- | --- |
| `chrome://apps` | Build condition changed | Always listed | !(defined(OS_ANDROID)) |
| `chrome://devices` | Build condition changed | Always listed | defined(ENABLE_MDNS) |
| `chrome://diagnostics` | Removed from list | defined(OS_CHROMEOS) | — |

### Changes in Commands listed for debugging

| URL | Change | Chrome 32 | This release |
| --- | --- | --- | --- |
| `chrome://quit` | Added to list | — | Always listed |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/33.0.1750.115/chrome/common/url_constants.cc#539) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/33.0.1750.115/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://cache` | Unconditional in this list |
| `chrome://chrome-urls` | Unconditional in this list |
| `chrome://crashes` | Unconditional in this list |
| `chrome://credits` | Unconditional in this list |
| `chrome://devices` | `defined(ENABLE_MDNS)` |
| `chrome://dns` | Unconditional in this list |
| `chrome://flags` | Unconditional in this list |
| `chrome://help` | Unconditional in this list |
| `chrome://history` | Unconditional in this list |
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
| `chrome://components` | `!(defined(OS_ANDROID))` |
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
| `chrome://proxy-settings` | `defined(OS_CHROMEOS)` |
| `chrome://system` | `defined(OS_CHROMEOS)` |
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

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/33.0.1750.115/chrome/common/url_constants.cc#634) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/33.0.1750.115/content/public/common/url_constants.cc).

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

We used `33.0.1750.115` for the menu list. These build dates come from Chromium Dash and, for early releases, the Chrome Releases blog. You may have received the update later.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `33.0.1750.152` | 2014-03-15 | `33.0.1750.149` | [`r256984`](https://crrev.com/256984) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `33.0.1750.152` | 2014-03-15 | `33.0.1750.149` | [`r256984`](https://crrev.com/256984) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `33.0.1750.154` | 2014-03-14 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2014/03/stable-channel-update_14.html) |
| macOS | `33.0.1750.149` | 2014-03-11 | `33.0.1750.146` | [`r255236`](https://crrev.com/255236) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2014/03/stable-channel-update_11.html) |
| Windows | `33.0.1750.149` | 2014-03-11 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2014/03/stable-channel-update_11.html) |
| Linux | `33.0.1750.149` | 2014-03-11 | `33.0.1750.146` | [`r255236`](https://crrev.com/255236) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2014/03/stable-channel-update_11.html) |
| Linux | `33.0.1750.146` | 2014-03-04 | `33.0.1750.117` | [`r254388`](https://crrev.com/254388) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `33.0.1750.146` | 2014-03-03 | `33.0.1750.117` | [`r254388`](https://crrev.com/254388) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2014/03/stable-channel-update.html) |
| Windows | `33.0.1750.146` | 2014-03-03 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2014/03/stable-channel-update.html) |
| Linux | `33.0.1750.117` | 2014-02-21 | `33.0.1750.115` | [`r252094`](https://crrev.com/252094) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `33.0.1750.117` | 2014-02-20 | `32.0.1700.107` | [`r252094`](https://crrev.com/252094) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2014/02/stable-channel-update_20.html) |
| Windows | `33.0.1750.117` | 2014-02-20 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2014/02/stable-channel-update_20.html) |
| Linux | `33.0.1750.115` | 2014-02-19 | `32.0.1700.107` | [`r251877`](https://crrev.com/251877) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
