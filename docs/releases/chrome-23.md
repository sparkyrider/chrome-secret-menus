# Chrome 23

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 24 →](chrome-24.md) · [← Chrome 22](chrome-22.md)

**Stable announcement** · [November 6, 2012](https://chromereleases.googleblog.com/2012/11/stable-channel-release-and-beta-channel.html) · Indexed build `23.0.1271.64`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/23.0.1271.64) · [Source inventory JSON](../../data/source/chrome-23.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 22](chrome-22.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 22 | This release |
| --- | --- | --- | --- |
| `chrome://nacl` | Entered this list | — | Always listed |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromePaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/23.0.1271.64/chrome/browser/browser_about_handler.cc#22) · [`chrome/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/23.0.1271.64/chrome/common/url_constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/23.0.1271.64/content/public/common/url_constants.cc).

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
| `chrome://nacl` | Unconditional in this list |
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

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/23.0.1271.64/chrome/common/url_constants.cc#493) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/23.0.1271.64/content/public/common/url_constants.cc).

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

**Indexed build** · `23.0.1271.64`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `23.0.1271.101` | 2012-12-17 | `23.0.1271.97` | [`9bf1f440c9e1`](https://chromium.googlesource.com/chromium/src/+/9bf1f440c9e1ff4acd344dee4a4e7ec90a1acc3a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/12/stable-channel-update_17.html) |
| macOS | `23.0.1271.97` | 2012-12-11 | `23.0.1271.95` | [`66564795c7db`](https://chromium.googlesource.com/chromium/src/+/66564795c7db1761c185a95fbcd4f2b382afaf19) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/12/stable-channel-update.html) |
| Windows | `23.0.1271.97` | 2012-12-11 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/12/stable-channel-update.html) |
| Linux | `23.0.1271.97` | 2012-12-11 | `23.0.1271.95` | [`66564795c7db`](https://chromium.googlesource.com/chromium/src/+/66564795c7db1761c185a95fbcd4f2b382afaf19) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/12/stable-channel-update.html) |
| macOS | `23.0.1271.95` | 2012-11-29 | `23.0.1271.91` | [`a5368f396565`](https://chromium.googlesource.com/chromium/src/+/a5368f3965650bfb0e3f32a3c1958a15e308bfad) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/11/stable-channel-update_29.html) |
| Windows | `23.0.1271.95` | 2012-11-29 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/11/stable-channel-update_29.html) |
| Linux | `23.0.1271.95` | 2012-11-29 | `23.0.1271.91` | [`a5368f396565`](https://chromium.googlesource.com/chromium/src/+/a5368f3965650bfb0e3f32a3c1958a15e308bfad) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/11/stable-channel-update_29.html) |
| macOS | `23.0.1271.91` | 2012-11-26 | `23.0.1271.64` | [`f6c6ab7fb46a`](https://chromium.googlesource.com/chromium/src/+/f6c6ab7fb46a4039f3f94bbe3eeac26ea1579bec) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/11/stable-channel-update.html) |
| Windows | `23.0.1271.91` | 2012-11-26 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/11/stable-channel-update.html) |
| Linux | `23.0.1271.91` | 2012-11-26 | `23.0.1271.64` | [`f6c6ab7fb46a`](https://chromium.googlesource.com/chromium/src/+/f6c6ab7fb46a4039f3f94bbe3eeac26ea1579bec) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/11/stable-channel-update.html) |
| macOS | `23.0.1271.64` | 2012-11-06 | `22.0.1229.94` | [`eb3146a9fcc7`](https://chromium.googlesource.com/chromium/src/+/eb3146a9fcc7ca9908c4d809472c32cb0997414d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/11/stable-channel-release-and-beta-channel.html) |
| Linux | `23.0.1271.64` | 2012-11-06 | `22.0.1229.94` | [`eb3146a9fcc7`](https://chromium.googlesource.com/chromium/src/+/eb3146a9fcc7ca9908c4d809472c32cb0997414d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2012/11/stable-channel-release-and-beta-channel.html) |
| Windows | `23.0.1271.64` | 2012-11-06 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2012/11/stable-channel-release-and-beta-channel.html) |
