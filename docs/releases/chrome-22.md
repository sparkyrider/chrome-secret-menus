# Chrome 22

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 23 →](chrome-23.md) · [← Chrome 21](chrome-21.md)

**Stable announcement** · [September 25, 2012](https://chromereleases.googleblog.com/2012/09/stable-channel-update_25.html) · Indexed build `22.0.1229.79`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/22.0.1229.79) · [Source inventory JSON](../../data/source/chrome-22.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 21](chrome-21.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 21 | This release |
| --- | --- | --- | --- |
| `chrome://diagnostics` | Entered this list | — | defined(OS_CHROMEOS) |
| `chrome://drive-internals` | Entered this list | — | defined(OS_CHROMEOS) |
| `chrome://histograms` | Left this list | Always listed | — |
| `chrome://tasks` | Build condition changed | Always listed | defined(OS_CHROMEOS) |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromePaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/22.0.1229.79/chrome/browser/browser_about_handler.cc#22) · [`chrome/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/22.0.1229.79/chrome/common/url_constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/22.0.1229.79/content/public/common/url_constants.cc).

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
| `chrome://tasks` | `defined(OS_CHROMEOS)` |
| `chrome://terms` | Unconditional in this list |
| `chrome://tracing` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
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
| `chrome://wallpapers` | `defined(OS_CHROMEOS)` |
| `chrome://print` | `defined(ENABLE_PRINTING)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/22.0.1229.79/chrome/common/url_constants.cc#478) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/22.0.1229.79/content/public/common/url_constants.cc).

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

**Indexed build** · `22.0.1229.79`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `22.0.1229.94` | 2012-10-10 | `22.0.1229.92` | [`f78d48c536cd`](https://chromium.googlesource.com/chromium/src/+/f78d48c536cd8911727bb90b2b046a2e769b34c7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/10/stable-channel-update_6105.html) |
| Windows | `22.0.1229.94` | 2012-10-10 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/10/stable-channel-update_6105.html) |
| Linux | `22.0.1229.94` | 2012-10-10 | `22.0.1229.92` | [`f78d48c536cd`](https://chromium.googlesource.com/chromium/src/+/f78d48c536cd8911727bb90b2b046a2e769b34c7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/10/stable-channel-update_6105.html) |
| macOS | `22.0.1229.92` | 2012-10-08 | `22.0.1229.79` | [`7ed52ca55ac3`](https://chromium.googlesource.com/chromium/src/+/7ed52ca55ac3e552b67174908e465a593f6667b3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/10/stable-channel-update.html) |
| Windows | `22.0.1229.92` | 2012-10-08 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/10/stable-channel-update.html) |
| Linux | `22.0.1229.92` | 2012-10-08 | `22.0.1229.79` | [`7ed52ca55ac3`](https://chromium.googlesource.com/chromium/src/+/7ed52ca55ac3e552b67174908e465a593f6667b3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/10/stable-channel-update.html) |
| macOS | `22.0.1229.79` | 2012-09-25 | `21.0.1180.89` | [`445e139035cc`](https://chromium.googlesource.com/chromium/src/+/445e139035cc501fe72ee741f07e868800e9c454) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/09/stable-channel-update_25.html) |
| Linux | `22.0.1229.79` | 2012-09-25 | `21.0.1180.89` | [`445e139035cc`](https://chromium.googlesource.com/chromium/src/+/445e139035cc501fe72ee741f07e868800e9c454) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/09/stable-channel-update_25.html) |
