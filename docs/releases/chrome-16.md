# Chrome 16

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 17 →](chrome-17.md) · [← Chrome 15](chrome-15.md)

**Stable announcement** · [December 13, 2011](https://chromereleases.googleblog.com/2011/12/stable-channel-update.html) · Indexed build `16.0.912.63`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/16.0.912.63) · [Source inventory JSON](../../data/source/chrome-16.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 15](chrome-15.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 15 | This release |
| --- | --- | --- | --- |
| `chrome://discards` | Entered this list | — | defined(OS_CHROMEOS) |
| `chrome://tasks` | Build condition changed | defined(TRACK_ALL_TASK_OBJECTS) | Always listed |
| `chrome://tracking` | Entered this list | — | defined(TRACK_ALL_TASK_OBJECTS) |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromePaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/16.0.912.63/chrome/browser/browser_about_handler.cc#114) · [`chrome/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/16.0.912.63/chrome/common/url_constants.cc).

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
| `chrome://tasks` | Unconditional in this list |
| `chrome://tcmalloc` | Unconditional in this list |
| `chrome://terms` | Unconditional in this list |
| `chrome://tracing` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
| `chrome://workers` | Unconditional in this list |
| `chrome://tracking` | `defined(TRACK_ALL_TASK_OBJECTS)` |
| `chrome://conflicts` | `defined(OS_WIN)` |
| `chrome://linux-proxy-config` | `defined(OS_LINUX)` |
| `chrome://sandbox` | `defined(OS_LINUX)` |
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

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/16.0.912.63/chrome/common/url_constants.cc#318).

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

**Indexed build** · `16.0.912.63`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `16.0.912.77` | 2012-01-24 | `16.0.912.75` | [`f23c4c54ad98`](https://chromium.googlesource.com/chromium/src/+/f23c4c54ad985f70d768326163b4dbc8d7dd7989) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `16.0.912.77` | 2012-01-23 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/01/stable-channel-update_23.html) |
| Linux | `16.0.912.77` | 2012-01-23 | `16.0.912.75` | [`f23c4c54ad98`](https://chromium.googlesource.com/chromium/src/+/f23c4c54ad985f70d768326163b4dbc8d7dd7989) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/01/stable-channel-update_23.html) |
| macOS | `16.0.912.75` | 2012-01-06 | `16.0.912.63` | [`8ca5f58a7915`](https://chromium.googlesource.com/chromium/src/+/8ca5f58a791549a2e7061cc3de60aa882859187f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `16.0.912.75` | 2012-01-06 | `16.0.912.63` | [`8ca5f58a7915`](https://chromium.googlesource.com/chromium/src/+/8ca5f58a791549a2e7061cc3de60aa882859187f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `16.0.912.75` | 2012-01-05 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/01/stable-channel-update.html) |
| macOS | `16.0.912.63` | 2011-12-13 | `15.0.874.121` | [`95fea742bb76`](https://chromium.googlesource.com/chromium/src/+/95fea742bb7690c548001b571c7c5dd0ae79352d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/12/stable-channel-update.html) |
| Linux | `16.0.912.63` | 2011-12-13 | `15.0.874.121` | [`95fea742bb76`](https://chromium.googlesource.com/chromium/src/+/95fea742bb7690c548001b571c7c5dd0ae79352d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/12/stable-channel-update.html) |
| Windows | `16.0.912.63` | 2011-12-13 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/12/stable-channel-update.html) |
