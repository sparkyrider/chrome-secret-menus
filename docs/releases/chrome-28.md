# Chrome 28

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 29 →](chrome-29.md) · [← Chrome 27](chrome-27.md)

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/28.0.1500.45) · [Source inventory JSON](../../data/source/chrome-28.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 27](chrome-27.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 27 | This release |
| --- | --- | --- | --- |
| `chrome://histograms` | Entered this list | — | Always listed |
| `chrome://tracing` | Build condition changed | !(defined(OS_ANDROID)) | Always listed |
| `chrome://translate-internals` | Entered this list | — | Always listed |
| `chrome://webrtc-internals` | Build condition changed | !(defined(OS_ANDROID)) | Always listed |

## URL inventory

### Chrome URL index hosts

**Source** · [`kPaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/28.0.1500.45/chrome/browser/browser_about_handler.cc#23) · [`chrome/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/28.0.1500.45/chrome/common/url_constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/28.0.1500.45/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://cache` | Unconditional in this list |
| `chrome://chrome-urls` | Unconditional in this list |
| `chrome://crashes` | Unconditional in this list |
| `chrome://credits` | Unconditional in this list |
| `chrome://dns` | Unconditional in this list |
| `chrome://flags` | Unconditional in this list |
| `chrome://history` | Unconditional in this list |
| `chrome://ipc` | Unconditional in this list |
| `chrome://memory` | Unconditional in this list |
| `chrome://net-export` | `defined(OS_ANDROID) \|\| defined(OS_IOS)` |
| `chrome://net-internals` | Unconditional in this list |
| `chrome://newtab` | Unconditional in this list |
| `chrome://omnibox` | Unconditional in this list |
| `chrome://predictors` | Unconditional in this list |
| `chrome://profiler` | Unconditional in this list |
| `chrome://quota-internals` | Unconditional in this list |
| `chrome://signin-internals` | Unconditional in this list |
| `chrome://stats` | Unconditional in this list |
| `chrome://sync-internals` | Unconditional in this list |
| `chrome://terms` | Unconditional in this list |
| `chrome://translate-internals` | Unconditional in this list |
| `chrome://user-actions` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
| `chrome://welcome` | `defined(OS_ANDROID)` |
| `chrome://bookmarks` | `!(defined(OS_ANDROID))` |
| `chrome://downloads` | `!(defined(OS_ANDROID))` |
| `chrome://flash` | `!(defined(OS_ANDROID))` |
| `chrome://inspect` | `!(defined(OS_ANDROID))` |
| `chrome://plugins` | `!(defined(OS_ANDROID))` |
| `chrome://settings` | `!(defined(OS_ANDROID))` |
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
| `chrome://nacl` | `!defined(DISABLE_NACL)` |
| `chrome://policy` | `defined(ENABLE_CONFIGURATION_POLICY)` |
| `chrome://extensions` | `defined(ENABLE_EXTENSIONS)` |
| `chrome://print` | `defined(ENABLE_PRINTING)` |
| `chrome://accessibility` | Unconditional in this list |
| `chrome://appcache-internals` | Unconditional in this list |
| `chrome://blob-internals` | Unconditional in this list |
| `chrome://gpu` | Unconditional in this list |
| `chrome://histograms` | Unconditional in this list |
| `chrome://media-internals` | Unconditional in this list |
| `chrome://view-http-cache` | Unconditional in this list |
| `chrome://tracing` | Unconditional in this list |
| `chrome://webrtc-internals` | Unconditional in this list |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/28.0.1500.45/chrome/common/url_constants.cc#494) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/28.0.1500.45/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://crash` | Unconditional in this list |
| `chrome://kill` | Unconditional in this list |
| `chrome://hang` | Unconditional in this list |
| `chrome://shorthang` | Unconditional in this list |
| `chrome://gpuclean` | Unconditional in this list |
| `chrome://gpucrash` | Unconditional in this list |
| `chrome://gpuhang` | Unconditional in this list |
| `chrome://ppapiflashcrash` | Unconditional in this list |
| `chrome://ppapiflashhang` | Unconditional in this list |

## Desktop Stable builds

**Announcement for the indexed build** · 2013-06-17 · [Chrome Releases](https://chromereleases.googleblog.com/2013/06/stable-channel-update_17.html).

**Indexed build** · `28.0.1500.45`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `28.0.1500.95` | 2013-07-30 | `28.0.1500.71` | [`r213514`](https://crrev.com/213514) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/07/stable-channel-update_30.html) |
| Linux | `28.0.1500.95` | 2013-07-30 | `28.0.1500.71` | [`r213514`](https://crrev.com/213514) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/07/stable-channel-update_30.html) |
| Windows | `28.0.1500.95` | 2013-07-30 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2013/07/stable-channel-update_30.html) |
| Windows | `28.0.1500.72` | 2013-07-12 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2013/07/stable-channel-update_12.html) |
| macOS | `28.0.1500.71` | 2013-07-09 | `27.0.1453.116` | [`r209842`](https://crrev.com/209842) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/07/stable-channel-update.html) |
| Windows | `28.0.1500.71` | 2013-07-09 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2013/07/stable-channel-update.html) |
| Linux | `28.0.1500.71` | 2013-07-03 | `28.0.1500.70` | [`r209842`](https://crrev.com/209842) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Linux | `28.0.1500.70` | 2013-07-03 | `28.0.1500.68` | [`r209565`](https://crrev.com/209565) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Linux | `28.0.1500.68` | 2013-07-02 | `28.0.1500.63` | [`r209102`](https://crrev.com/209102) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Linux | `28.0.1500.63` | 2013-06-28 | `28.0.1500.52` | [`r208724`](https://crrev.com/208724) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Linux | `28.0.1500.52` | 2013-06-20 | `28.0.1500.45` | [`r207119`](https://crrev.com/207119) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Linux | `28.0.1500.45` | 2013-06-17 | `27.0.1453.110` | [`r205727`](https://crrev.com/205727) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/06/stable-channel-update_17.html) |
