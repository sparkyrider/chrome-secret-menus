# Chrome 21

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 22 →](chrome-22.md) · [← Chrome 20](chrome-20.md)

**Stable announcement** · [July 31, 2012](https://chromereleases.googleblog.com/2012/07/stable-channel-release.html) · Indexed build `21.0.1180.57`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/21.0.1180.57) · [Source inventory JSON](../../data/source/chrome-21.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 20](chrome-20.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 20 | This release |
| --- | --- | --- | --- |
| `chrome://print` | Build condition changed | Always listed | defined(ENABLE_PRINTING) |
| `chrome://sessions` | Left this list | Always listed | — |
| `chrome://wallpapers` | Entered this list | — | defined(OS_CHROMEOS) |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromePaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/21.0.1180.57/chrome/browser/browser_about_handler.cc#22) · [`chrome/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/21.0.1180.57/chrome/common/url_constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/21.0.1180.57/content/public/common/url_constants.cc).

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
| `chrome://profiler` | Unconditional in this list |
| `chrome://quota-internals` | Unconditional in this list |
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
| `chrome://wallpapers` | `defined(OS_CHROMEOS)` |
| `chrome://print` | `defined(ENABLE_PRINTING)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/21.0.1180.57/chrome/common/url_constants.cc#458) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/21.0.1180.57/content/public/common/url_constants.cc).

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

**Indexed build** · `21.0.1180.57`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `21.0.1180.90` | 2012-09-24 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/09/stable-channel-update.html) |
| macOS | `21.0.1180.89` | 2012-08-30 | `21.0.1180.82` | [`dd287e6db666`](https://chromium.googlesource.com/chromium/src/+/dd287e6db666b8a291c866b0342644a8813b5ff6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/08/stable-channel-update_30.html) |
| Windows | `21.0.1180.89` | 2012-08-30 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/08/stable-channel-update_30.html) |
| Linux | `21.0.1180.89` | 2012-08-30 | `21.0.1180.81` | [`dd287e6db666`](https://chromium.googlesource.com/chromium/src/+/dd287e6db666b8a291c866b0342644a8813b5ff6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/08/stable-channel-update_30.html) |
| macOS | `21.0.1180.82` | 2012-08-21 | `21.0.1180.79` | [`43008cfee6b8`](https://chromium.googlesource.com/chromium/src/+/43008cfee6b818063db8cb124262e5b59d075486) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/08/stable-channel-update_21.html) |
| Linux | `21.0.1180.81` | 2012-08-21 | `21.0.1180.79` | [`24e77c2e2f21`](https://chromium.googlesource.com/chromium/src/+/24e77c2e2f213618fa43a62de8476eaa5016cf14) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/08/stable-channel-update_21.html) |
| Windows | `21.0.1180.83` | 2012-08-21 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/08/stable-channel-update_21.html) |
| macOS | `21.0.1180.79` | 2012-08-14 | `21.0.1180.77` | [`ada51cbdc6bb`](https://chromium.googlesource.com/chromium/src/+/ada51cbdc6bb9356fd23f0ca98eb37c70cd3254f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/08/stable-channel-update_14.html) |
| Windows | `21.0.1180.79` | 2012-08-14 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/08/stable-channel-update_14.html) |
| Linux | `21.0.1180.79` | 2012-08-14 | `21.0.1180.77` | [`ada51cbdc6bb`](https://chromium.googlesource.com/chromium/src/+/ada51cbdc6bb9356fd23f0ca98eb37c70cd3254f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/08/stable-channel-update_14.html) |
| macOS | `21.0.1180.77` | 2012-08-13 | `21.0.1180.75` | [`0d9a260d8bea`](https://chromium.googlesource.com/chromium/src/+/0d9a260d8bea8fd62a7631092e01f26eff732605) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/08/stable-channel-update_13.html) |
| Windows | `21.0.1180.77` | 2012-08-13 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/08/stable-channel-update_13.html) |
| Linux | `21.0.1180.77` | 2012-08-13 | `21.0.1180.75` | [`0d9a260d8bea`](https://chromium.googlesource.com/chromium/src/+/0d9a260d8bea8fd62a7631092e01f26eff732605) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/08/stable-channel-update_13.html) |
| macOS | `21.0.1180.75` | 2012-08-08 | `21.0.1180.57` | [`1259ae35d686`](https://chromium.googlesource.com/chromium/src/+/1259ae35d686f6a29e4bdefd2af827a5e29c2bae) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `21.0.1180.75` | 2012-08-08 | `21.0.1180.57` | [`1259ae35d686`](https://chromium.googlesource.com/chromium/src/+/1259ae35d686f6a29e4bdefd2af827a5e29c2bae) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `21.0.1180.57` | 2012-07-31 | `20.0.1132.57` | [`dfa40603224d`](https://chromium.googlesource.com/chromium/src/+/dfa40603224d944227f7f6c31be62eb1c66def5f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/07/stable-channel-release.html) |
| Linux | `21.0.1180.57` | 2012-07-31 | `20.0.1132.57` | [`dfa40603224d`](https://chromium.googlesource.com/chromium/src/+/dfa40603224d944227f7f6c31be62eb1c66def5f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/07/stable-channel-release.html) |
| Windows | `21.0.1180.60` | 2012-07-31 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/07/stable-channel-release.html) |
