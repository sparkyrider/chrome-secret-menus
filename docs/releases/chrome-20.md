# Chrome 20

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 21 →](chrome-21.md) · [← Chrome 19](chrome-19.md)

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/20.0.1132.43) · [Source inventory JSON](../../data/source/chrome-20.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 19](chrome-19.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 19 | This release |
| --- | --- | --- | --- |
| `chrome://active-downloads` | Left this list | defined(OS_CHROMEOS) | — |
| `chrome://network-action-predictor` | Left this list | Always listed | — |
| `chrome://predictors` | Entered this list | — | Always listed |
| `chrome://tcmalloc` | Left this list | Always listed | — |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromePaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/20.0.1132.43/chrome/browser/browser_about_handler.cc#22) · [`chrome/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/20.0.1132.43/chrome/common/url_constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/20.0.1132.43/content/public/common/url_constants.cc).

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
| `chrome://inspect` | Unconditional in this list |
| `chrome://media-internals` | Unconditional in this list |
| `chrome://memory` | Unconditional in this list |
| `chrome://net-internals` | Unconditional in this list |
| `chrome://view-http-cache` | Unconditional in this list |
| `chrome://newtab` | Unconditional in this list |
| `chrome://omnibox` | Unconditional in this list |
| `chrome://plugins` | Unconditional in this list |
| `chrome://policy` | Unconditional in this list |
| `chrome://predictors` | Unconditional in this list |
| `chrome://print` | Unconditional in this list |
| `chrome://profiler` | Unconditional in this list |
| `chrome://quota-internals` | Unconditional in this list |
| `chrome://sessions` | Unconditional in this list |
| `chrome://settings` | Unconditional in this list |
| `chrome://stats` | Unconditional in this list |
| `chrome://sync-internals` | Unconditional in this list |
| `chrome://tasks` | Unconditional in this list |
| `chrome://terms` | Unconditional in this list |
| `chrome://tracing` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
| `chrome://conflicts` | `defined(OS_WIN)` |
| `chrome://linux-proxy-config` | `defined(OS_LINUX) \|\| defined(OS_OPENBSD)` |
| `chrome://sandbox` | `defined(OS_LINUX) \|\| defined(OS_OPENBSD)` |
| `chrome://choose-mobile-network` | `defined(OS_CHROMEOS)` |
| `chrome://cryptohome` | `defined(OS_CHROMEOS)` |
| `chrome://discards` | `defined(OS_CHROMEOS)` |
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

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/20.0.1132.43/chrome/common/url_constants.cc#413) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/20.0.1132.43/content/public/common/url_constants.cc).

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

**Announcement for the indexed build** · 2012-06-26 · [Chrome Releases](https://chromereleases.googleblog.com/2012/06/stable-channel-update_26.html).

**Indexed build** · `20.0.1132.43`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `20.0.1132.57` | 2012-07-11 | `20.0.1132.47` | [`8ffad0e6c53b`](https://chromium.googlesource.com/chromium/src/+/8ffad0e6c53b7bb017573d9eafb43c75e66d373e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/07/stable-channel-update.html) |
| Windows | `20.0.1132.57` | 2012-07-11 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/07/stable-channel-update.html) |
| Linux | `20.0.1132.57` | 2012-07-11 | `20.0.1132.47` | [`8ffad0e6c53b`](https://chromium.googlesource.com/chromium/src/+/8ffad0e6c53b7bb017573d9eafb43c75e66d373e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/07/stable-channel-update.html) |
| macOS | `20.0.1132.47` | 2012-06-28 | `19.0.1084.56` | [`42f8b112d1e2`](https://chromium.googlesource.com/chromium/src/+/42f8b112d1e2b20bf497d5c041f9c8d0633d67d4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/06/beta-and-stable-channel-update.html) |
| Windows | `20.0.1132.47` | 2012-06-28 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/06/beta-and-stable-channel-update.html) |
| Linux | `20.0.1132.47` | 2012-06-28 | `20.0.1132.43` | [`42f8b112d1e2`](https://chromium.googlesource.com/chromium/src/+/42f8b112d1e2b20bf497d5c041f9c8d0633d67d4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/06/beta-and-stable-channel-update.html) |
| macOS | `20.0.1132.43` | 2012-06-26 | `19.0.1084.54` | [`21e71e400d29`](https://chromium.googlesource.com/chromium/src/+/21e71e400d29c74a7d41bc3d7bf3b1d8be004401) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/06/stable-channel-update_26.html) |
| Linux | `20.0.1132.43` | 2012-06-26 | `19.0.1084.56` | [`21e71e400d29`](https://chromium.googlesource.com/chromium/src/+/21e71e400d29c74a7d41bc3d7bf3b1d8be004401) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/06/stable-channel-update_26.html) |
| Windows | `20.0.1132.43` | 2012-06-26 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/06/stable-channel-update_26.html) |
