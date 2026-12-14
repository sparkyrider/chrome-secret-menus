# Chrome 41

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 42 →](chrome-42.md) · [← Chrome 40](chrome-40.md)

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/41.0.2272.76) · [Source inventory JSON](../../data/source/chrome-41.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 40](chrome-40.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 40 | This release |
| --- | --- | --- | --- |
| `chrome://copresence` | Entered this list | — | !(defined(OS_ANDROID) \|\| defined(OS_IOS)) |
| `chrome://device-log` | Entered this list | — | defined(OS_CHROMEOS) |
| `chrome://ipc` | Left this list | !defined(OS_ANDROID) | — |
| `chrome://local-state` | Entered this list | — | Always listed |
| `chrome://tasks` | Left this list | defined(OS_CHROMEOS) | — |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/41.0.2272.76/chrome/common/url_constants.cc#577) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/41.0.2272.76/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://cache` | Unconditional in this list |
| `chrome://chrome-urls` | Unconditional in this list |
| `chrome://components` | Unconditional in this list |
| `chrome://crashes` | Unconditional in this list |
| `chrome://credits` | Unconditional in this list |
| `chrome://dns` | Unconditional in this list |
| `chrome://flags` | Unconditional in this list |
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
| `chrome://stats` | Unconditional in this list |
| `chrome://suggestions` | Unconditional in this list |
| `chrome://sync-internals` | Unconditional in this list |
| `chrome://terms` | Unconditional in this list |
| `chrome://thumbnails` | Unconditional in this list |
| `chrome://translate-internals` | Unconditional in this list |
| `chrome://user-actions` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
| `chrome://voicesearch` | Unconditional in this list |
| `chrome://accessibility` | Unconditional in this list |
| `chrome://appcache-internals` | Unconditional in this list |
| `chrome://blob-internals` | Unconditional in this list |
| `chrome://gpu` | Unconditional in this list |
| `chrome://histograms` | Unconditional in this list |
| `chrome://indexeddb-internals` | Unconditional in this list |
| `chrome://media-internals` | Unconditional in this list |
| `chrome://view-http-cache` | Unconditional in this list |
| `chrome://serviceworker-internals` | Unconditional in this list |
| `chrome://tracing` | Unconditional in this list |
| `chrome://webrtc-internals` | Unconditional in this list |
| `chrome://apps` | `!defined(OS_ANDROID)` |
| `chrome://bookmarks` | `!defined(OS_ANDROID)` |
| `chrome://downloads` | `!defined(OS_ANDROID)` |
| `chrome://flash` | `!defined(OS_ANDROID)` |
| `chrome://gcm-internals` | `!defined(OS_ANDROID)` |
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
| `chrome://device-log` | `defined(OS_CHROMEOS)` |
| `chrome://discards` | `defined(OS_CHROMEOS)` |
| `chrome://drive-internals` | `defined(OS_CHROMEOS)` |
| `chrome://first-run` | `defined(OS_CHROMEOS)` |
| `chrome://imageburner` | `defined(OS_CHROMEOS)` |
| `chrome://keyboardoverlay` | `defined(OS_CHROMEOS)` |
| `chrome://login` | `defined(OS_CHROMEOS)` |
| `chrome://network` | `defined(OS_CHROMEOS)` |
| `chrome://oobe` | `defined(OS_CHROMEOS)` |
| `chrome://os-credits` | `defined(OS_CHROMEOS)` |
| `chrome://power` | `defined(OS_CHROMEOS)` |
| `chrome://proxy-settings` | `defined(OS_CHROMEOS)` |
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

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/41.0.2272.76/chrome/common/url_constants.cc#681) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/41.0.2272.76/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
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

**Announcement for the indexed build** · 2015-03-03 · [Chrome Releases](https://chromereleases.googleblog.com/2015/03/stable-channel-update.html).

**Indexed build** · `41.0.2272.76`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `41.0.2272.118` | 2015-04-01 | `41.0.2272.104` | [`94ac154e3d74`](https://chromium.googlesource.com/chromium/src/+/94ac154e3d74de6a6a0ea008e7e7b69cd5960cb2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/04/stable-channel-update.html) |
| Windows | `41.0.2272.118` | 2015-04-01 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/04/stable-channel-update.html) |
| Linux | `41.0.2272.118` | 2015-04-01 | `41.0.2272.101` | [`94ac154e3d74`](https://chromium.googlesource.com/chromium/src/+/94ac154e3d74de6a6a0ea008e7e7b69cd5960cb2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/04/stable-channel-update.html) |
| macOS | `41.0.2272.104` | 2015-03-23 | `41.0.2272.101` | [`1e1ebca88646`](https://chromium.googlesource.com/chromium/src/+/1e1ebca88646c35a554d943a4eb04b72e4107f7e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `41.0.2272.101` | 2015-03-20 | `41.0.2272.89` | [`0c9975a0ae4c`](https://chromium.googlesource.com/chromium/src/+/0c9975a0ae4c55b8530ec3193c21ed54b96cbe88) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `41.0.2272.101` | 2015-03-19 | `41.0.2272.89` | [`0c9975a0ae4c`](https://chromium.googlesource.com/chromium/src/+/0c9975a0ae4c55b8530ec3193c21ed54b96cbe88) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/03/stable-channel-update_19.html) |
| Windows | `41.0.2272.101` | 2015-03-19 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/03/stable-channel-update_19.html) |
| macOS | `41.0.2272.89` | 2015-03-10 | `41.0.2272.76` | [`b8de4ab14fb6`](https://chromium.googlesource.com/chromium/src/+/b8de4ab14fb6398893df3ac8a78f52114b16e75f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/03/stable-channel-update_10.html) |
| Windows | `41.0.2272.89` | 2015-03-10 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/03/stable-channel-update_10.html) |
| Linux | `41.0.2272.89` | 2015-03-10 | `41.0.2272.76` | [`b8de4ab14fb6`](https://chromium.googlesource.com/chromium/src/+/b8de4ab14fb6398893df3ac8a78f52114b16e75f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/03/stable-channel-update_10.html) |
| macOS | `41.0.2272.76` | 2015-03-03 | `40.0.2214.115` | [`45d2489fbf9d`](https://chromium.googlesource.com/chromium/src/+/45d2489fbf9d0f9020010fe18ce8f6dcf0e2da9a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/03/stable-channel-update.html) |
| Linux | `41.0.2272.76` | 2015-03-03 | `40.0.2214.115` | [`45d2489fbf9d`](https://chromium.googlesource.com/chromium/src/+/45d2489fbf9d0f9020010fe18ce8f6dcf0e2da9a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/03/stable-channel-update.html) |
| Windows | `41.0.2272.76` | 2015-03-03 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/03/stable-channel-update.html) |
