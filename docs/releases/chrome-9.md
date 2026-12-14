# Chrome 9

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 10 →](chrome-10.md) · [← Chrome 8](chrome-8.md)

**Stable announcement** · [February 3, 2011](https://chromereleases.googleblog.com/2011/02/stable-channel-update.html) · Indexed build `9.0.597.84`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/9.0.597.84) · [Source inventory JSON](../../data/source/chrome-9.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 8](chrome-8.md). Entries describe what each captured or source-defined list contains.

### Changes in About index paths

| URL | Observation | Chrome 8 | This release |
| --- | --- | --- | --- |
| `about:conflicts` | Entered this list | — | defined(OS_WIN) |

## URL inventory

### About index paths

**Source** · [`kAllAboutPaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/9.0.597.84/chrome/browser/browser_about_handler.cc#136).

| URL | Source condition |
| --- | --- |
| `about:appcache-internals` | Unconditional in this list |
| `about:blob-internals` | Unconditional in this list |
| `about:view-http-cache` | Unconditional in this list |
| `about:credits` | Unconditional in this list |
| `about:conflicts` | `defined(OS_WIN)` |
| `about:dns` | Unconditional in this list |
| `about:flags` | Unconditional in this list |
| `about:gpu` | Unconditional in this list |
| `about:histograms` | Unconditional in this list |
| `about:memory` | Unconditional in this list |
| `about:net-internals` | Unconditional in this list |
| `about:plugins` | Unconditional in this list |
| `about:stats` | Unconditional in this list |
| `about:sync` | Unconditional in this list |
| `about:tasks` | Unconditional in this list |
| `about:tcmalloc` | Unconditional in this list |
| `about:terms` | Unconditional in this list |
| `about:version` | Unconditional in this list |
| `about:linux-proxy-config` | `defined(OS_LINUX)` |
| `about:sandbox` | `defined(OS_LINUX)` |
| `about:network` | `defined(OS_CHROMEOS)` |
| `about:os-credits` | `defined(OS_CHROMEOS)` |

## Desktop Stable builds

**Indexed build** · `9.0.597.84`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `9.0.597.107` | 2011-02-28 | `9.0.597.102` | [`4e016a65a44c`](https://chromium.googlesource.com/chromium/src/+/4e016a65a44c57fc3ba098334ad7c08f758e049d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/02/stable-channel-update_28.html) |
| Windows | `9.0.597.107` | 2011-02-28 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/02/stable-channel-update_28.html) |
| Linux | `9.0.597.107` | 2011-02-28 | `9.0.597.98` | [`4e016a65a44c`](https://chromium.googlesource.com/chromium/src/+/4e016a65a44c57fc3ba098334ad7c08f758e049d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/02/stable-channel-update_28.html) |
| macOS | `9.0.597.102` | 2011-02-12 | `9.0.597.94` | [`963a418c0e45`](https://chromium.googlesource.com/chromium/src/+/963a418c0e4585081a55bb9ce9c57a9805c4379d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `9.0.597.98` | 2011-02-11 | `9.0.597.94` | [`7d308cecf56a`](https://chromium.googlesource.com/chromium/src/+/7d308cecf56a6ce52931c8cd37e3e6109215f9f3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `9.0.597.98` | 2011-02-10 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/02/stable-channel-update_10.html) |
| macOS | `9.0.597.94` | 2011-02-08 | `9.0.597.84` | [`509462edd42a`](https://chromium.googlesource.com/chromium/src/+/509462edd42a91b3fe60341768f2632f8d48ef9b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/02/stable-channel-update_08.html) |
| Windows | `9.0.597.94` | 2011-02-08 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/02/stable-channel-update_08.html) |
| Linux | `9.0.597.94` | 2011-02-08 | `9.0.597.84` | [`509462edd42a`](https://chromium.googlesource.com/chromium/src/+/509462edd42a91b3fe60341768f2632f8d48ef9b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/02/stable-channel-update_08.html) |
| macOS | `9.0.597.84` | 2011-02-03 | `8.0.552.237` | [`8379e33d6f3b`](https://chromium.googlesource.com/chromium/src/+/8379e33d6f3b0a7473e586b85ec9f48a561ecdc1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/02/stable-channel-update.html) |
| Windows | `9.0.597.84` | 2011-02-03 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/02/stable-channel-update.html) |
| Linux | `9.0.597.84` | 2011-02-03 | `8.0.552.237` | [`8379e33d6f3b`](https://chromium.googlesource.com/chromium/src/+/8379e33d6f3b0a7473e586b85ec9f48a561ecdc1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/02/stable-channel-update.html) |
