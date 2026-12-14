# Chrome 49

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 50 →](chrome-50.md) · [← Chrome 48](chrome-48.md)

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/49.0.2623.75) · [Source inventory JSON](../../data/source/chrome-49.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 48](chrome-48.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 48 | This release |
| --- | --- | --- | --- |
| `chrome://gcm-internals` | Build condition changed | !defined(OS_ANDROID) | Always listed |
| `chrome://imageburner` | Left this list | defined(OS_CHROMEOS) | — |
| `chrome://network-error` | Entered this list | — | Always listed |
| `chrome://network-errors` | Entered this list | — | Always listed |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/49.0.2623.75/chrome/common/url_constants.cc#589) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/49.0.2623.75/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://cache` | Unconditional in this list |
| `chrome://chrome-urls` | Unconditional in this list |
| `chrome://components` | Unconditional in this list |
| `chrome://crashes` | Unconditional in this list |
| `chrome://credits` | Unconditional in this list |
| `chrome://device-log` | Unconditional in this list |
| `chrome://dns` | Unconditional in this list |
| `chrome://flags` | Unconditional in this list |
| `chrome://gcm-internals` | Unconditional in this list |
| `chrome://history` | Unconditional in this list |
| `chrome://invalidations` | Unconditional in this list |
| `chrome://local-state` | Unconditional in this list |
| `chrome://memory` | Unconditional in this list |
| `chrome://memory-internals` | Unconditional in this list |
| `chrome://net-internals` | Unconditional in this list |
| `chrome://newtab` | Unconditional in this list |
| `chrome://omnibox` | Unconditional in this list |
| `chrome://password-manager-internals` | Unconditional in this list |
| `chrome://predictors` | Unconditional in this list |
| `chrome://profiler` | Unconditional in this list |
| `chrome://signin-internals` | Unconditional in this list |
| `chrome://suggestions` | Unconditional in this list |
| `chrome://sync-internals` | Unconditional in this list |
| `chrome://terms` | Unconditional in this list |
| `chrome://thumbnails` | Unconditional in this list |
| `chrome://translate-internals` | Unconditional in this list |
| `chrome://user-actions` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
| `chrome://accessibility` | Unconditional in this list |
| `chrome://appcache-internals` | Unconditional in this list |
| `chrome://blob-internals` | Unconditional in this list |
| `chrome://gpu` | Unconditional in this list |
| `chrome://histograms` | Unconditional in this list |
| `chrome://indexeddb-internals` | Unconditional in this list |
| `chrome://media-internals` | Unconditional in this list |
| `chrome://network-error` | Unconditional in this list |
| `chrome://network-errors` | Unconditional in this list |
| `chrome://view-http-cache` | Unconditional in this list |
| `chrome://serviceworker-internals` | Unconditional in this list |
| `chrome://tracing` | Unconditional in this list |
| `chrome://webrtc-internals` | Unconditional in this list |
| `chrome://apps` | `(!defined(OS_ANDROID)) && (!defined(OS_CHROMEOS))` |
| `chrome://bookmarks` | `!defined(OS_ANDROID)` |
| `chrome://downloads` | `!defined(OS_ANDROID)` |
| `chrome://flash` | `!defined(OS_ANDROID)` |
| `chrome://help` | `!defined(OS_ANDROID)` |
| `chrome://inspect` | `!defined(OS_ANDROID)` |
| `chrome://plugins` | `!defined(OS_ANDROID)` |
| `chrome://quota-internals` | `!defined(OS_ANDROID)` |
| `chrome://settings` | `!defined(OS_ANDROID)` |
| `chrome://system` | `!defined(OS_ANDROID)` |
| `chrome://chrome` | `!defined(OS_ANDROID)` |
| `chrome://net-export` | `defined(OS_ANDROID) \|\| defined(OS_IOS)` |
| `chrome://copresence` | `!(defined(OS_ANDROID) \|\| defined(OS_IOS))` |
| `chrome://certificate-manager` | `defined(OS_CHROMEOS)` |
| `chrome://choose-mobile-network` | `defined(OS_CHROMEOS)` |
| `chrome://cryptohome` | `defined(OS_CHROMEOS)` |
| `chrome://drive-internals` | `defined(OS_CHROMEOS)` |
| `chrome://first-run` | `defined(OS_CHROMEOS)` |
| `chrome://keyboardoverlay` | `defined(OS_CHROMEOS)` |
| `chrome://login` | `defined(OS_CHROMEOS)` |
| `chrome://network` | `defined(OS_CHROMEOS)` |
| `chrome://oobe` | `defined(OS_CHROMEOS)` |
| `chrome://os-credits` | `defined(OS_CHROMEOS)` |
| `chrome://power` | `defined(OS_CHROMEOS)` |
| `chrome://proxy-settings` | `defined(OS_CHROMEOS)` |
| `chrome://voicesearch` | `defined(OS_CHROMEOS)` |
| `chrome://discards` | `defined(OS_WIN) \|\| defined(OS_CHROMEOS)` |
| `chrome://linux-proxy-config` | `defined(OS_POSIX) && !defined(OS_MACOSX) && !defined(OS_ANDROID)` |
| `chrome://sandbox` | `defined(OS_POSIX) && !defined(OS_MACOSX) && !defined(OS_ANDROID)` |
| `chrome://conflicts` | `defined(OS_WIN)` |
| `chrome://nacl` | `!defined(DISABLE_NACL)` |
| `chrome://policy` | `defined(ENABLE_CONFIGURATION_POLICY)` |
| `chrome://extensions` | `defined(ENABLE_EXTENSIONS)` |
| `chrome://print` | `defined(ENABLE_PRINT_PREVIEW)` |
| `chrome://devices` | `defined(ENABLE_SERVICE_DISCOVERY)` |
| `chrome://webrtc-logs` | `defined(ENABLE_WEBRTC)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/49.0.2623.75/chrome/common/url_constants.cc#697) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/49.0.2623.75/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://badcastcrash` | Unconditional in this list |
| `chrome://crash` | Unconditional in this list |
| `chrome://crashdump` | Unconditional in this list |
| `chrome://kill` | Unconditional in this list |
| `chrome://hang` | Unconditional in this list |
| `chrome://shorthang` | Unconditional in this list |
| `chrome://gpuclean` | Unconditional in this list |
| `chrome://gpucrash` | Unconditional in this list |
| `chrome://gpuhang` | Unconditional in this list |
| `chrome://ppapiflashcrash` | Unconditional in this list |
| `chrome://ppapiflashhang` | Unconditional in this list |
| `chrome://quit` | Unconditional in this list |
| `chrome://restart` | Unconditional in this list |

## Desktop Stable builds

**Announcement for the indexed build** · 2016-03-02 · [Chrome Releases](https://chromereleases.googleblog.com/2016/03/stable-channel-update.html).

**Indexed build** · `49.0.2623.75`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `49.0.2623.112` | 2016-04-07 | `49.0.2623.110` | [`4fc366553993`](https://chromium.googlesource.com/chromium/src/+/4fc366553993dd1524b47a280fed49d8ec28421e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `49.0.2623.112` | 2016-04-07 | `49.0.2623.110` | [`4fc366553993`](https://chromium.googlesource.com/chromium/src/+/4fc366553993dd1524b47a280fed49d8ec28421e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `49.0.2623.112` | 2016-04-07 | `49.0.2623.110` | [`4fc366553993`](https://chromium.googlesource.com/chromium/src/+/4fc366553993dd1524b47a280fed49d8ec28421e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `49.0.2623.110` | 2016-03-28 | `49.0.2623.108` | [`575538bc320e`](https://chromium.googlesource.com/chromium/src/+/575538bc320e213510be1e66f3521382e615129d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/03/stable-channel-update_28.html) |
| Windows | `49.0.2623.110` | 2016-03-28 | `49.0.2623.108` | [`575538bc320e`](https://chromium.googlesource.com/chromium/src/+/575538bc320e213510be1e66f3521382e615129d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/03/stable-channel-update_28.html) |
| Linux | `49.0.2623.110` | 2016-03-28 | `49.0.2623.108` | [`575538bc320e`](https://chromium.googlesource.com/chromium/src/+/575538bc320e213510be1e66f3521382e615129d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/03/stable-channel-update_28.html) |
| macOS | `49.0.2623.108` | 2016-03-24 | `49.0.2623.87` | [`ea59fe695d0d`](https://chromium.googlesource.com/chromium/src/+/ea59fe695d0d74c18c908438eaf4f53cb0f87ed8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/03/stable-channel-update_24.html) |
| Windows | `49.0.2623.108` | 2016-03-24 | `49.0.2623.87` | [`ea59fe695d0d`](https://chromium.googlesource.com/chromium/src/+/ea59fe695d0d74c18c908438eaf4f53cb0f87ed8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/03/stable-channel-update_24.html) |
| Linux | `49.0.2623.108` | 2016-03-24 | `49.0.2623.87` | [`ea59fe695d0d`](https://chromium.googlesource.com/chromium/src/+/ea59fe695d0d74c18c908438eaf4f53cb0f87ed8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/03/stable-channel-update_24.html) |
| Linux | `49.0.2623.87` | 2016-03-09 | `49.0.2623.75` | [`d177478d466b`](https://chromium.googlesource.com/chromium/src/+/d177478d466b84ab06f0f48081fc30e3b04be6ca) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `49.0.2623.87` | 2016-03-08 | `49.0.2623.75` | [`d177478d466b`](https://chromium.googlesource.com/chromium/src/+/d177478d466b84ab06f0f48081fc30e3b04be6ca) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/03/stable-channel-update_8.html) |
| Windows | `49.0.2623.87` | 2016-03-08 | `49.0.2623.75` | [`d177478d466b`](https://chromium.googlesource.com/chromium/src/+/d177478d466b84ab06f0f48081fc30e3b04be6ca) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/03/stable-channel-update_8.html) |
| macOS | `49.0.2623.75` | 2016-03-02 | `48.0.2564.116` | [`76745cbfbdac`](https://chromium.googlesource.com/chromium/src/+/76745cbfbdac04e2fe3204f8b4f96ae7dc6bfcfa) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/03/stable-channel-update.html) |
| Windows | `49.0.2623.75` | 2016-03-02 | `48.0.2564.116` | [`76745cbfbdac`](https://chromium.googlesource.com/chromium/src/+/76745cbfbdac04e2fe3204f8b4f96ae7dc6bfcfa) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/03/stable-channel-update.html) |
| Linux | `49.0.2623.75` | 2016-03-02 | `48.0.2564.116` | [`76745cbfbdac`](https://chromium.googlesource.com/chromium/src/+/76745cbfbdac04e2fe3204f8b4f96ae7dc6bfcfa) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/03/stable-channel-update.html) |
| macOS | `49.0.2623.63` | 2016-03-01 | `48.0.2564.109` | [`21d7d27da92e`](https://chromium.googlesource.com/chromium/src/+/21d7d27da92e93925c2ce7b633931b7a6eff9ff3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
