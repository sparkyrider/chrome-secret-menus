# Chrome 24

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 25 →](chrome-25.md) · [← Chrome 23](chrome-23.md)

**Stable announcement** · [January 10, 2013](https://chromereleases.googleblog.com/2013/01/stable-channel-update.html) · Indexed build `24.0.1312.52`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/24.0.1312.52) · [Source inventory JSON](../../data/source/chrome-24.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 23](chrome-23.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 23 | This release |
| --- | --- | --- | --- |
| `chrome://bookmarks` | Build condition changed | Always listed | !(defined(OS_ANDROID)) |
| `chrome://downloads` | Build condition changed | Always listed | !(defined(OS_ANDROID)) |
| `chrome://extensions` | Build condition changed | Always listed | defined(ENABLE_EXTENSIONS) |
| `chrome://flags` | Build condition changed | Always listed | !(defined(OS_ANDROID)) |
| `chrome://flash` | Build condition changed | Always listed | !(defined(OS_ANDROID)) |
| `chrome://inspect` | Build condition changed | Always listed | !(defined(OS_ANDROID)) |
| `chrome://nacl` | Build condition changed | Always listed | !defined(DISABLE_NACL) |
| `chrome://plugins` | Build condition changed | Always listed | !(defined(OS_ANDROID)) |
| `chrome://policy` | Build condition changed | Always listed | defined(ENABLE_CONFIGURATION_POLICY) |
| `chrome://settings` | Build condition changed | Always listed | !(defined(OS_ANDROID)) |
| `chrome://tracing` | Build condition changed | Always listed | !(defined(OS_ANDROID)) |
| `chrome://welcome` | Entered this list | — | defined(OS_ANDROID) |

## URL inventory

### Chrome URL index hosts

**Source** · [`kPaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/24.0.1312.52/chrome/browser/browser_about_handler.cc#23) · [`chrome/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/24.0.1312.52/chrome/common/url_constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/24.0.1312.52/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://appcache-internals` | Unconditional in this list |
| `chrome://blob-internals` | Unconditional in this list |
| `chrome://cache` | Unconditional in this list |
| `chrome://chrome-urls` | Unconditional in this list |
| `chrome://crashes` | Unconditional in this list |
| `chrome://credits` | Unconditional in this list |
| `chrome://dns` | Unconditional in this list |
| `chrome://gpu-internals` | Unconditional in this list |
| `chrome://history` | Unconditional in this list |
| `chrome://ipc` | Unconditional in this list |
| `chrome://media-internals` | Unconditional in this list |
| `chrome://memory` | Unconditional in this list |
| `chrome://net-internals` | Unconditional in this list |
| `chrome://view-http-cache` | Unconditional in this list |
| `chrome://newtab` | Unconditional in this list |
| `chrome://omnibox` | Unconditional in this list |
| `chrome://predictors` | Unconditional in this list |
| `chrome://profiler` | Unconditional in this list |
| `chrome://quota-internals` | Unconditional in this list |
| `chrome://stats` | Unconditional in this list |
| `chrome://sync-internals` | Unconditional in this list |
| `chrome://terms` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
| `chrome://welcome` | `defined(OS_ANDROID)` |
| `chrome://bookmarks` | `!(defined(OS_ANDROID))` |
| `chrome://downloads` | `!(defined(OS_ANDROID))` |
| `chrome://flags` | `!(defined(OS_ANDROID))` |
| `chrome://flash` | `!(defined(OS_ANDROID))` |
| `chrome://inspect` | `!(defined(OS_ANDROID))` |
| `chrome://plugins` | `!(defined(OS_ANDROID))` |
| `chrome://settings` | `!(defined(OS_ANDROID))` |
| `chrome://tracing` | `!(defined(OS_ANDROID))` |
| `chrome://conflicts` | `defined(OS_WIN)` |
| `chrome://linux-proxy-config` | `defined(OS_LINUX) \|\| defined(OS_OPENBSD)` |
| `chrome://sandbox` | `defined(OS_LINUX) \|\| defined(OS_OPENBSD)` |
| `chrome://choose-mobile-network` | `defined(OS_CHROMEOS)` |
| `chrome://cryptohome` | `defined(OS_CHROMEOS)` |
| `chrome://diagnostics` | `defined(OS_CHROMEOS)` |
| `chrome://discards` | `defined(OS_CHROMEOS)` |
| `chrome://drive-internals` | `defined(OS_CHROMEOS)` |
| `chrome://imageburner` | `defined(OS_CHROMEOS)` |
| `chrome://keyboardoverlay` | `defined(OS_CHROMEOS)` |
| `chrome://login` | `defined(OS_CHROMEOS)` |
| `chrome://network` | `defined(OS_CHROMEOS)` |
| `chrome://oobe` | `defined(OS_CHROMEOS)` |
| `chrome://os-credits` | `defined(OS_CHROMEOS)` |
| `chrome://proxy-settings` | `defined(OS_CHROMEOS)` |
| `chrome://system` | `defined(OS_CHROMEOS)` |
| `chrome://tasks` | `defined(OS_CHROMEOS)` |
| `chrome://wallpapers` | `defined(OS_CHROMEOS)` |
| `chrome://nacl` | `!defined(DISABLE_NACL)` |
| `chrome://policy` | `defined(ENABLE_CONFIGURATION_POLICY)` |
| `chrome://extensions` | `defined(ENABLE_EXTENSIONS)` |
| `chrome://print` | `defined(ENABLE_PRINTING)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/24.0.1312.52/chrome/common/url_constants.cc#489) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/24.0.1312.52/content/public/common/url_constants.cc).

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

**Indexed build** · `24.0.1312.52`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Windows | `24.0.1312.71` | 2013-02-14 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2013/02/stable-channel-update_14.html) |
| Linux | `24.0.1312.70` | 2013-02-12 | `24.0.1312.69` | [`7b5207716750`](https://chromium.googlesource.com/chromium/src/+/7b5207716750209b23c527d75781dd9e470bbc9e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/02/stable-channel-update_12.html) |
| Linux | `24.0.1312.69` | 2013-02-06 | `24.0.1312.68` | [`3567589c56a2`](https://chromium.googlesource.com/chromium/src/+/3567589c56a246b3825f66e671f7d903437ed386) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `24.0.1312.60` | 2013-02-05 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2013/02/stable-channel-update_5.html) |
| Linux | `24.0.1312.68` | 2013-02-04 | `24.0.1312.57` | [`8bf7983a59ee`](https://chromium.googlesource.com/chromium/src/+/8bf7983a59eef683a25e6f7b28072ba1fe2accfe) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/02/stable-channel-update.html) |
| macOS | `24.0.1312.57` | 2013-01-30 | `24.0.1312.56` | [`862d42e5e95d`](https://chromium.googlesource.com/chromium/src/+/862d42e5e95d61e9f4fd72962f7ad4026f0b8b76) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/01/stable-channel-update_30.html) |
| Windows | `24.0.1312.57` | 2013-01-30 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2013/01/stable-channel-update_30.html) |
| Linux | `24.0.1312.57` | 2013-01-30 | `24.0.1312.56` | [`862d42e5e95d`](https://chromium.googlesource.com/chromium/src/+/862d42e5e95d61e9f4fd72962f7ad4026f0b8b76) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/01/stable-channel-update_30.html) |
| macOS | `24.0.1312.56` | 2013-01-22 | `24.0.1312.52` | [`238d0eaa1e91`](https://chromium.googlesource.com/chromium/src/+/238d0eaa1e91be26d195a03c5ed8ea073c31de7c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/01/stable-channel-update_22.html) |
| Windows | `24.0.1312.56` | 2013-01-22 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2013/01/stable-channel-update_22.html) |
| Linux | `24.0.1312.56` | 2013-01-22 | `24.0.1312.52` | [`238d0eaa1e91`](https://chromium.googlesource.com/chromium/src/+/238d0eaa1e91be26d195a03c5ed8ea073c31de7c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/01/stable-channel-update_22.html) |
| macOS | `24.0.1312.52` | 2013-01-10 | `23.0.1271.101` | [`427c9f254035`](https://chromium.googlesource.com/chromium/src/+/427c9f2540352770ea0a0662a4c90728ac0f4417) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/01/stable-channel-update.html) |
| Linux | `24.0.1312.52` | 2013-01-10 | `23.0.1271.97` | [`427c9f254035`](https://chromium.googlesource.com/chromium/src/+/427c9f2540352770ea0a0662a4c90728ac0f4417) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/01/stable-channel-update.html) |
| Windows | `24.0.1312.52` | 2013-01-10 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2013/01/stable-channel-update.html) |
