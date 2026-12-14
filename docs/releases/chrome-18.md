# Chrome 18

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 19 →](chrome-19.md) · [← Chrome 17](chrome-17.md)

**Stable announcement** · [March 28, 2012](https://chromereleases.googleblog.com/2012/03/stable-channel-release-and-beta-channel.html) · Indexed build `18.0.1025.142`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/18.0.1025.142) · [Source inventory JSON](../../data/source/chrome-18.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 17](chrome-17.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 17 | This release |
| --- | --- | --- | --- |
| `chrome://network-action-predictor` | Entered this list | — | Always listed |
| `chrome://omnibox` | Entered this list | — | Always listed |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromePaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/18.0.1025.142/chrome/browser/browser_about_handler.cc#29) · [`chrome/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/18.0.1025.142/chrome/common/url_constants.cc).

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
| `chrome://network-action-predictor` | Unconditional in this list |
| `chrome://view-http-cache` | Unconditional in this list |
| `chrome://newtab` | Unconditional in this list |
| `chrome://omnibox` | Unconditional in this list |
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

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/18.0.1025.142/chrome/common/url_constants.cc#403).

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

**Indexed build** · `18.0.1025.142`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `18.0.1025.168` | 2012-04-30 | `18.0.1025.165` | [`44314c1f45d5`](https://chromium.googlesource.com/chromium/src/+/44314c1f45d578c70f5324b680a5bc7b1dc3c905) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/04/stable-channel-update_30.html) |
| Windows | `18.0.1025.168` | 2012-04-30 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/04/stable-channel-update_30.html) |
| Linux | `18.0.1025.168` | 2012-04-30 | `18.0.1025.162` | [`44314c1f45d5`](https://chromium.googlesource.com/chromium/src/+/44314c1f45d578c70f5324b680a5bc7b1dc3c905) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/04/stable-channel-update_30.html) |
| macOS | `18.0.1025.165` | 2012-04-23 | `18.0.1025.163` | [`f55b410b01c2`](https://chromium.googlesource.com/chromium/src/+/f55b410b01c246cff0cb49d2f2d267ea5d0b54e5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/04/stable-channel-update_23.html) |
| macOS | `18.0.1025.163` | 2012-04-16 | `18.0.1025.162` | [`19eab01561cd`](https://chromium.googlesource.com/chromium/src/+/19eab01561cd11ce44c02b9f813ac266ec4cdf62) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/04/stable-channel-update_16.html) |
| macOS | `18.0.1025.162` | 2012-04-12 | `18.0.1025.151` | [`b9e300d1bbea`](https://chromium.googlesource.com/chromium/src/+/b9e300d1bbead100975fe026a1bb840b4c1ca8c6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/04/stable-channel-update_12.html) |
| Windows | `18.0.1025.162` | 2012-04-12 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/04/stable-channel-update_12.html) |
| Linux | `18.0.1025.162` | 2012-04-12 | `18.0.1025.151` | [`b9e300d1bbea`](https://chromium.googlesource.com/chromium/src/+/b9e300d1bbead100975fe026a1bb840b4c1ca8c6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/04/stable-channel-update_12.html) |
| Windows | `18.0.1025.152` | 2012-04-09 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/04/stable-channel-update.html) |
| macOS | `18.0.1025.151` | 2012-04-05 | `18.0.1025.142` | [`2df4a2c07899`](https://chromium.googlesource.com/chromium/src/+/2df4a2c07899bf67a40f585888fc1f0069f63db5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/04/stable-and-beta-channel-updates.html) |
| Windows | `18.0.1025.151` | 2012-04-05 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/04/stable-and-beta-channel-updates.html) |
| Linux | `18.0.1025.151` | 2012-04-05 | `18.0.1025.142` | [`2df4a2c07899`](https://chromium.googlesource.com/chromium/src/+/2df4a2c07899bf67a40f585888fc1f0069f63db5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/04/stable-and-beta-channel-updates.html) |
| macOS | `18.0.1025.142` | 2012-04-05 | `17.0.963.83` | [`7a59b79cb3b7`](https://chromium.googlesource.com/chromium/src/+/7a59b79cb3b714b592821264182d46fd6f769d37) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `18.0.1025.142` | 2012-03-28 | `17.0.963.83` | [`7a59b79cb3b7`](https://chromium.googlesource.com/chromium/src/+/7a59b79cb3b714b592821264182d46fd6f769d37) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/03/stable-channel-release-and-beta-channel.html) |
| Windows | `18.0.1025.142` | 2012-03-28 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/03/stable-channel-release-and-beta-channel.html) |
