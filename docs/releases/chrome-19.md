# Chrome 19

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 20 →](chrome-20.md) · [← Chrome 18](chrome-18.md)

**Release announcement** · [May 15, 2012](https://chromereleases.googleblog.com/2012/05/stable-channel-update.html). Google announced this Chrome version without naming the specific build we used, `19.0.1084.46`.

**Menu list** · [Chromium source](https://chromium.googlesource.com/chromium/src/+/refs/tags/19.0.1084.46) · [Download URLs (JSON)](../../data/source/chrome-19.json).

We read the menu list from Chromium source. The table shows any build conditions exactly as written in the code. We haven’t checked which pages open in this Chrome build.

## Changes from the previous release

Changes to the URL lists since [Chrome 18](chrome-18.md).

### Changes in Chrome URL index hosts

| URL | Change | Chrome 18 | This release |
| --- | --- | --- | --- |
| `chrome://inspect` | Added to list | — | Always listed |
| `chrome://policy` | Added to list | — | Always listed |
| `chrome://workers` | Removed from list | Always listed | — |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromePaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/19.0.1084.46/chrome/browser/browser_about_handler.cc#27) · [`chrome/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/19.0.1084.46/chrome/common/url_constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/19.0.1084.46/content/public/common/url_constants.cc).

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
| `chrome://network-action-predictor` | Unconditional in this list |
| `chrome://view-http-cache` | Unconditional in this list |
| `chrome://newtab` | Unconditional in this list |
| `chrome://omnibox` | Unconditional in this list |
| `chrome://plugins` | Unconditional in this list |
| `chrome://policy` | Unconditional in this list |
| `chrome://print` | Unconditional in this list |
| `chrome://profiler` | Unconditional in this list |
| `chrome://quota-internals` | Unconditional in this list |
| `chrome://sessions` | Unconditional in this list |
| `chrome://settings` | Unconditional in this list |
| `chrome://stats` | Unconditional in this list |
| `chrome://sync-internals` | Unconditional in this list |
| `chrome://tasks` | Unconditional in this list |
| `chrome://tcmalloc` | Unconditional in this list |
| `chrome://terms` | Unconditional in this list |
| `chrome://tracing` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
| `chrome://conflicts` | `defined(OS_WIN)` |
| `chrome://linux-proxy-config` | `defined(OS_LINUX) \|\| defined(OS_OPENBSD)` |
| `chrome://sandbox` | `defined(OS_LINUX) \|\| defined(OS_OPENBSD)` |
| `chrome://active-downloads` | `defined(OS_CHROMEOS)` |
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

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/19.0.1084.46/chrome/common/url_constants.cc#408) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/19.0.1084.46/content/public/common/url_constants.cc).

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

We used `19.0.1084.46` for the menu list. These build dates come from Chromium Dash and, for early releases, the Chrome Releases blog. You may have received the update later.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `19.0.1084.56` | 2012-06-28 | `20.0.1132.43` | [`eb61d1be23aa`](https://chromium.googlesource.com/chromium/src/+/eb61d1be23aa976c76bf843fc3bef86956ccd98b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `19.0.1084.56` | 2012-06-08 | `19.0.1084.52` | [`eb61d1be23aa`](https://chromium.googlesource.com/chromium/src/+/eb61d1be23aa976c76bf843fc3bef86956ccd98b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `19.0.1084.54` | 2012-06-05 | `19.0.1084.52` | [`c57f587915fe`](https://chromium.googlesource.com/chromium/src/+/c57f587915fe2337278454fbd5d53d92cf5947ba) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| macOS | `19.0.1084.53` | 2012-06-01 | `19.0.1084.46` | [`d8cb4dc4dd4e`](https://chromium.googlesource.com/chromium/src/+/d8cb4dc4dd4ec9168af2bf409185563ad75da247) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| macOS | `19.0.1084.52` | 2012-06-01 | `19.0.1084.53` | [`0f30f205e626`](https://chromium.googlesource.com/chromium/src/+/0f30f205e626639e092686a55e6191c3b152262f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `19.0.1084.52` | 2012-05-23 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/05/stable-channel-update_23.html) |
| Linux | `19.0.1084.52` | 2012-05-23 | `19.0.1084.46` | [`0f30f205e626`](https://chromium.googlesource.com/chromium/src/+/0f30f205e626639e092686a55e6191c3b152262f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/05/stable-channel-update_23.html) |
| macOS | `19.0.1084.46` | 2012-05-15 | `18.0.1025.168` | [`829120169677`](https://chromium.googlesource.com/chromium/src/+/82912016967753a56fed54ec86712aaf0f675fe7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `19.0.1084.46` | 2012-05-15 | `18.0.1025.168` | [`829120169677`](https://chromium.googlesource.com/chromium/src/+/82912016967753a56fed54ec86712aaf0f675fe7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
