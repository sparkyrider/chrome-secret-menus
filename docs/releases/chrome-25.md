# Chrome 25

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 26 →](chrome-26.md) · [← Chrome 24](chrome-24.md)

**Stable announcement** · [February 21, 2013](https://chromereleases.googleblog.com/2013/02/stable-channel-update_21.html) · Indexed build `25.0.1364.97`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/25.0.1364.97) · [Source inventory JSON](../../data/source/chrome-25.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 24](chrome-24.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 24 | This release |
| --- | --- | --- | --- |
| `chrome://flags` | Build condition changed | !(defined(OS_ANDROID)) | Always listed |
| `chrome://signin-internals` | Entered this list | — | Always listed |
| `chrome://user-actions` | Entered this list | — | Always listed |
| `chrome://wallpapers` | Left this list | defined(OS_CHROMEOS) | — |

## URL inventory

### Chrome URL index hosts

**Source** · [`kPaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/25.0.1364.97/chrome/browser/browser_about_handler.cc#23) · [`chrome/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/25.0.1364.97/chrome/common/url_constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/25.0.1364.97/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://appcache-internals` | Unconditional in this list |
| `chrome://blob-internals` | Unconditional in this list |
| `chrome://cache` | Unconditional in this list |
| `chrome://chrome-urls` | Unconditional in this list |
| `chrome://crashes` | Unconditional in this list |
| `chrome://credits` | Unconditional in this list |
| `chrome://dns` | Unconditional in this list |
| `chrome://flags` | Unconditional in this list |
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
| `chrome://signin-internals` | Unconditional in this list |
| `chrome://stats` | Unconditional in this list |
| `chrome://sync-internals` | Unconditional in this list |
| `chrome://terms` | Unconditional in this list |
| `chrome://user-actions` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
| `chrome://welcome` | `defined(OS_ANDROID)` |
| `chrome://bookmarks` | `!(defined(OS_ANDROID))` |
| `chrome://downloads` | `!(defined(OS_ANDROID))` |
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
| `chrome://nacl` | `!defined(DISABLE_NACL)` |
| `chrome://policy` | `defined(ENABLE_CONFIGURATION_POLICY)` |
| `chrome://extensions` | `defined(ENABLE_EXTENSIONS)` |
| `chrome://print` | `defined(ENABLE_PRINTING)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/25.0.1364.97/chrome/common/url_constants.cc#504) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/25.0.1364.97/content/public/common/url_constants.cc).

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

**Indexed build** · `25.0.1364.97`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `25.0.1364.172` | 2013-03-12 | `25.0.1364.160` | [`5a7736de9d26`](https://chromium.googlesource.com/chromium/src/+/5a7736de9d26e77f109ffa1e657b1125240e7fcf) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/03/stable-channel-update_12.html) |
| Windows | `25.0.1364.172` | 2013-03-12 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2013/03/stable-channel-update_12.html) |
| Linux | `25.0.1364.172` | 2013-03-12 | `25.0.1364.160` | [`5a7736de9d26`](https://chromium.googlesource.com/chromium/src/+/5a7736de9d26e77f109ffa1e657b1125240e7fcf) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/03/stable-channel-update_12.html) |
| macOS | `25.0.1364.160` | 2013-03-08 | `25.0.1364.155` | [`8c541d097b9d`](https://chromium.googlesource.com/chromium/src/+/8c541d097b9d6e8ceafb6ba4f6bb3e398afaad2a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `25.0.1364.160` | 2013-03-08 | `25.0.1364.152` | [`8c541d097b9d`](https://chromium.googlesource.com/chromium/src/+/8c541d097b9d6e8ceafb6ba4f6bb3e398afaad2a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `25.0.1364.160` | 2013-03-07 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2013/03/stable-channel-update_7.html) |
| macOS | `25.0.1364.155` | 2013-03-06 | `25.0.1364.152` | [`74365d1e0b38`](https://chromium.googlesource.com/chromium/src/+/74365d1e0b38c178c42e4dd6c25d979f081356ad) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `25.0.1364.152` | 2013-03-04 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2013/03/stable-channel-update_4.html) |
| Linux | `25.0.1364.152` | 2013-03-04 | `25.0.1364.97` | [`d5390dedfaf1`](https://chromium.googlesource.com/chromium/src/+/d5390dedfaf1128030266e96cb267300a76aded0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/03/stable-channel-update_4.html) |
| macOS | `25.0.1364.152` | 2013-03-01 | `25.0.1364.99` | [`d5390dedfaf1`](https://chromium.googlesource.com/chromium/src/+/d5390dedfaf1128030266e96cb267300a76aded0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/03/stable-channel-update.html) |
| macOS | `25.0.1364.99` | 2013-02-21 | `24.0.1312.57` | [`9ca669a83526`](https://chromium.googlesource.com/chromium/src/+/9ca669a83526c914aca5f0e9fd75a10004f09043) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/02/stable-channel-update_21.html) |
| Linux | `25.0.1364.97` | 2013-02-21 | `24.0.1312.70` | [`6a6730a60c8b`](https://chromium.googlesource.com/chromium/src/+/6a6730a60c8b1689850a8666005faa593dbaee86) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2013/02/stable-channel-update_21.html) |
| Windows | `25.0.1364.97` | 2013-02-21 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2013/02/stable-channel-update_21.html) |
