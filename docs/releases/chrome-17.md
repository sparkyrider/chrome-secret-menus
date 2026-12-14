# Chrome 17

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 18 →](chrome-18.md) · [← Chrome 16](chrome-16.md)

**Stable announcement** · [February 15, 2012](https://chromereleases.googleblog.com/2012/02/chrome-stable-update.html) · Indexed build `17.0.963.56`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/17.0.963.56) · [Source inventory JSON](../../data/source/chrome-17.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 16](chrome-16.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 16 | This release |
| --- | --- | --- | --- |
| `chrome://linux-proxy-config` | Build condition changed | defined(OS_LINUX) | defined(OS_LINUX) \|\| defined(OS_OPENBSD) |
| `chrome://profiler` | Entered this list | — | Always listed |
| `chrome://sandbox` | Build condition changed | defined(OS_LINUX) | defined(OS_LINUX) \|\| defined(OS_OPENBSD) |
| `chrome://tracking` | Left this list | defined(TRACK_ALL_TASK_OBJECTS) | — |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromePaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/17.0.963.56/chrome/browser/browser_about_handler.cc#27) · [`chrome/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/17.0.963.56/chrome/common/url_constants.cc).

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
| `chrome://workers` | Unconditional in this list |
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

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/17.0.963.56/chrome/common/url_constants.cc#352).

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

**Indexed build** · `17.0.963.56`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `17.0.963.83` | 2012-03-22 | `17.0.963.79` | [`bd4507554991`](https://chromium.googlesource.com/chromium/src/+/bd450755499182489e2d65acbd1b3c684a69217e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `17.0.963.83` | 2012-03-22 | `17.0.963.79` | [`bd4507554991`](https://chromium.googlesource.com/chromium/src/+/bd450755499182489e2d65acbd1b3c684a69217e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `17.0.963.83` | 2012-03-21 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/03/stable-channel-update_21.html) |
| macOS | `17.0.963.79` | 2012-03-10 | `17.0.963.78` | [`87ddfcd1df48`](https://chromium.googlesource.com/chromium/src/+/87ddfcd1df4830cb1fc9be51c848ae1c420ba40a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `17.0.963.79` | 2012-03-10 | `17.0.963.78` | [`87ddfcd1df48`](https://chromium.googlesource.com/chromium/src/+/87ddfcd1df4830cb1fc9be51c848ae1c420ba40a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `17.0.963.78` | 2012-03-08 | `17.0.963.66` | [`24559254dc33`](https://chromium.googlesource.com/chromium/src/+/24559254dc33b9256a21f59c3a3f6bd51920b119) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `17.0.963.78` | 2012-03-08 | `17.0.963.66` | [`24559254dc33`](https://chromium.googlesource.com/chromium/src/+/24559254dc33b9256a21f59c3a3f6bd51920b119) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `17.0.963.66` | 2012-03-06 | `17.0.963.56` | [`5d38e8b8b5f8`](https://chromium.googlesource.com/chromium/src/+/5d38e8b8b5f810dae17dc18d84d09d5eac63fb91) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `17.0.963.66` | 2012-03-06 | `17.0.963.65` | [`5d38e8b8b5f8`](https://chromium.googlesource.com/chromium/src/+/5d38e8b8b5f810dae17dc18d84d09d5eac63fb91) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `17.0.963.65` | 2012-03-05 | `17.0.963.46` | [`978e037ff0d4`](https://chromium.googlesource.com/chromium/src/+/978e037ff0d487f5068b841b4b080be3e16c6e43) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `17.0.963.65` | 2012-03-05 | `17.0.963.56` | [`978e037ff0d4`](https://chromium.googlesource.com/chromium/src/+/978e037ff0d487f5068b841b4b080be3e16c6e43) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `17.0.963.56` | 2012-03-05 | `17.0.963.65` | [`99eb63bfd6f2`](https://chromium.googlesource.com/chromium/src/+/99eb63bfd6f2e3f7131ac79112c2ee7095364500) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `17.0.963.56` | 2012-02-15 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/02/chrome-stable-update.html) |
| Linux | `17.0.963.56` | 2012-02-15 | `17.0.963.46` | [`99eb63bfd6f2`](https://chromium.googlesource.com/chromium/src/+/99eb63bfd6f2e3f7131ac79112c2ee7095364500) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/02/chrome-stable-update.html) |
| Linux | `17.0.963.54` | 2012-02-15 | `16.0.912.77` | [`97ed10e77b4c`](https://chromium.googlesource.com/chromium/src/+/97ed10e77b4ce6cffabd724c3dcdf28466f9ca79) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Linux | `17.0.963.46` | 2012-02-15 | `17.0.963.54` | [`a1857a1d7073`](https://chromium.googlesource.com/chromium/src/+/a1857a1d70734d4bd3f8b681aca73d7da9581460) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `17.0.963.46` | 2012-02-08 | `16.0.912.77` | [`a1857a1d7073`](https://chromium.googlesource.com/chromium/src/+/a1857a1d70734d4bd3f8b681aca73d7da9581460) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/02/stable-channel-update.html) |
| Windows | `17.0.963.46` | 2012-02-08 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/02/stable-channel-update.html) |
