# Chrome 14

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 15 →](chrome-15.md) · [← Chrome 13](chrome-13.md)

**Stable announcement** · [September 16, 2011](https://chromereleases.googleblog.com/2011/09/stable-channel-update_16.html) · Indexed build `14.0.835.163`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/14.0.835.163) · [Source inventory JSON](../../data/source/chrome-14.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 13](chrome-13.md). Entries describe what each captured or source-defined list contains.

**About index paths** is absent as a separate section in this inventory.

**Chrome URL index hosts** appears as a separate section in this inventory.

**Commands listed for debugging** appears as a separate section in this inventory.

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromePaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/14.0.835.163/chrome/browser/browser_about_handler.cc#111) · [`chrome/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/14.0.835.163/chrome/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://appcache-internals` | Unconditional in this list |
| `chrome://blob-internals` | Unconditional in this list |
| `chrome://bookmarks` | Unconditional in this list |
| `chrome://cache` | Unconditional in this list |
| `chrome://chrome-urls` | Unconditional in this list |
| `chrome://crashes` | Unconditional in this list |
| `chrome://credits` | Unconditional in this list |
| `chrome://dns` | Unconditional in this list |
| `chrome://downloads` | Unconditional in this list |
| `chrome://extensions` | Unconditional in this list |
| `chrome://flags` | Unconditional in this list |
| `chrome://flash` | Unconditional in this list |
| `chrome://gpu-internals` | Unconditional in this list |
| `chrome://histograms` | Unconditional in this list |
| `chrome://history` | Unconditional in this list |
| `chrome://ipc` | Unconditional in this list |
| `chrome://memory` | Unconditional in this list |
| `chrome://net-internals` | Unconditional in this list |
| `chrome://view-http-cache` | Unconditional in this list |
| `chrome://newtab` | Unconditional in this list |
| `chrome://plugins` | Unconditional in this list |
| `chrome://print` | Unconditional in this list |
| `chrome://quota-internals` | Unconditional in this list |
| `chrome://sessions` | Unconditional in this list |
| `chrome://settings` | Unconditional in this list |
| `chrome://stats` | Unconditional in this list |
| `chrome://sync-internals` | Unconditional in this list |
| `chrome://tcmalloc` | Unconditional in this list |
| `chrome://terms` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
| `chrome://workers` | Unconditional in this list |
| `chrome://tasks` | `defined(TRACK_ALL_TASK_OBJECTS)` |
| `chrome://conflicts` | `defined(OS_WIN)` |
| `chrome://linux-proxy-config` | `defined(OS_LINUX)` |
| `chrome://sandbox` | `defined(OS_LINUX)` |
| `chrome://active-downloads` | `defined(OS_CHROMEOS)` |
| `chrome://choose-mobile-network` | `defined(OS_CHROMEOS)` |
| `chrome://cryptohome` | `defined(OS_CHROMEOS)` |
| `chrome://imageburner` | `defined(OS_CHROMEOS)` |
| `chrome://keyboardoverlay` | `defined(OS_CHROMEOS)` |
| `chrome://login` | `defined(OS_CHROMEOS)` |
| `chrome://network` | `defined(OS_CHROMEOS)` |
| `chrome://oobe` | `defined(OS_CHROMEOS)` |
| `chrome://os-credits` | `defined(OS_CHROMEOS)` |
| `chrome://proxy-settings` | `defined(OS_CHROMEOS)` |
| `chrome://system` | `defined(OS_CHROMEOS)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kDebugChromePaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/14.0.835.163/chrome/browser/browser_about_handler.cc#170) · [`chrome/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/14.0.835.163/chrome/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://crash` | Unconditional in this list |
| `chrome://kill` | Unconditional in this list |
| `chrome://hang` | Unconditional in this list |
| `chrome://shorthang` | Unconditional in this list |
| `chrome://gpuclean` | Unconditional in this list |
| `chrome://gpucrash` | Unconditional in this list |
| `chrome://gpuhang` | Unconditional in this list |

## Desktop Stable builds

**Indexed build** · `14.0.835.163`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `14.0.835.202` | 2011-10-04 | `14.0.835.186` | [`5cf1d02a7860`](https://chromium.googlesource.com/chromium/src/+/5cf1d02a7860a1e95467eefe48527d88e9384942) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `14.0.835.202` | 2011-10-04 | `14.0.835.186` | [`5cf1d02a7860`](https://chromium.googlesource.com/chromium/src/+/5cf1d02a7860a1e95467eefe48527d88e9384942) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `14.0.835.186` | 2011-09-20 | `14.0.835.163` | [`44f52fd302f2`](https://chromium.googlesource.com/chromium/src/+/44f52fd302f2a0a2f986ae08c7f760feb43a0e43) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/09/stable-channel-update_20.html) |
| Windows | `14.0.835.186` | 2011-09-20 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/09/stable-channel-update_20.html) |
| Linux | `14.0.835.186` | 2011-09-20 | `14.0.835.163` | [`44f52fd302f2`](https://chromium.googlesource.com/chromium/src/+/44f52fd302f2a0a2f986ae08c7f760feb43a0e43) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/09/stable-channel-update_20.html) |
| macOS | `14.0.835.163` | 2011-09-16 | `13.0.782.220` | [`23b548512f7d`](https://chromium.googlesource.com/chromium/src/+/23b548512f7d2c62aded0eb983e4c6e6fae4b8a8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/09/stable-channel-update_16.html) |
| Windows | `14.0.835.163` | 2011-09-16 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/09/stable-channel-update_16.html) |
| Linux | `14.0.835.163` | 2011-09-16 | `13.0.782.220` | [`23b548512f7d`](https://chromium.googlesource.com/chromium/src/+/23b548512f7d2c62aded0eb983e4c6e6fae4b8a8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/09/stable-channel-update_16.html) |
