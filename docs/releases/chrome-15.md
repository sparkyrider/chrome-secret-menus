# Chrome 15

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 16 →](chrome-16.md) · [← Chrome 14](chrome-14.md)

**Stable announcement** · [October 25, 2011](https://chromereleases.googleblog.com/2011/10/chrome-stable-release.html) · Indexed build `15.0.874.102`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/15.0.874.102) · [Source inventory JSON](../../data/source/chrome-15.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 14](chrome-14.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 14 | This release |
| --- | --- | --- | --- |
| `chrome://media-internals` | Entered this list | — | Always listed |
| `chrome://tracing` | Entered this list | — | Always listed |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromePaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/15.0.874.102/chrome/browser/browser_about_handler.cc#112) · [`chrome/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/15.0.874.102/chrome/common/url_constants.cc).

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
| `chrome://media-internals` | Unconditional in this list |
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
| `chrome://tracing` | Unconditional in this list |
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

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/15.0.874.102/chrome/common/url_constants.cc#295).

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

**Indexed build** · `15.0.874.102`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `15.0.874.121` | 2011-11-17 | `15.0.874.120` | [`bcb28500325b`](https://chromium.googlesource.com/chromium/src/+/bcb28500325b45d8e365f7bdfac28d1ff60081d0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `15.0.874.121` | 2011-11-17 | `15.0.874.120` | [`bcb28500325b`](https://chromium.googlesource.com/chromium/src/+/bcb28500325b45d8e365f7bdfac28d1ff60081d0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `15.0.874.121` | 2011-11-16 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/11/stable-channel-update_16.html) |
| macOS | `15.0.874.120` | 2011-11-10 | `15.0.874.106` | [`1a2039dfd9df`](https://chromium.googlesource.com/chromium/src/+/1a2039dfd9df8430e288766379cb505a11817814) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/11/stable-channel-update.html) |
| Windows | `15.0.874.120` | 2011-11-10 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/11/stable-channel-update.html) |
| Linux | `15.0.874.120` | 2011-11-10 | `15.0.874.106` | [`1a2039dfd9df`](https://chromium.googlesource.com/chromium/src/+/1a2039dfd9df8430e288766379cb505a11817814) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/11/stable-channel-update.html) |
| macOS | `15.0.874.106` | 2011-10-26 | `15.0.874.102` | [`723966842823`](https://chromium.googlesource.com/chromium/src/+/723966842823afc663ab10ebd9f65378b367e3b7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/10/stable-channel-update_26.html) |
| Windows | `15.0.874.106` | 2011-10-26 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/10/stable-channel-update_26.html) |
| Linux | `15.0.874.106` | 2011-10-26 | `15.0.874.102` | [`723966842823`](https://chromium.googlesource.com/chromium/src/+/723966842823afc663ab10ebd9f65378b367e3b7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/10/stable-channel-update_26.html) |
| macOS | `15.0.874.102` | 2011-10-25 | `14.0.835.202` | [`7a1f6efd07fd`](https://chromium.googlesource.com/chromium/src/+/7a1f6efd07fda0fa7bdaa9e216f6521667279e0e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/10/chrome-stable-release.html) |
| Linux | `15.0.874.102` | 2011-10-25 | `14.0.835.202` | [`7a1f6efd07fd`](https://chromium.googlesource.com/chromium/src/+/7a1f6efd07fda0fa7bdaa9e216f6521667279e0e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/10/chrome-stable-release.html) |
| Windows | `15.0.874.102` | 2011-10-25 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/10/chrome-stable-release.html) |
