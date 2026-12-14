# Chrome 43

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 44 →](chrome-44.md) · [← Chrome 42](chrome-42.md)

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/43.0.2357.65) · [Source inventory JSON](../../data/source/chrome-43.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 42](chrome-42.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 42 | This release |
| --- | --- | --- | --- |
| `chrome://oobe-md` | Entered this list | — | defined(OS_CHROMEOS) |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/43.0.2357.65/chrome/common/url_constants.cc#581) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/43.0.2357.65/content/public/common/url_constants.cc).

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
| `chrome://discards` | `defined(OS_CHROMEOS)` |
| `chrome://drive-internals` | `defined(OS_CHROMEOS)` |
| `chrome://first-run` | `defined(OS_CHROMEOS)` |
| `chrome://imageburner` | `defined(OS_CHROMEOS)` |
| `chrome://keyboardoverlay` | `defined(OS_CHROMEOS)` |
| `chrome://login` | `defined(OS_CHROMEOS)` |
| `chrome://network` | `defined(OS_CHROMEOS)` |
| `chrome://oobe` | `defined(OS_CHROMEOS)` |
| `chrome://oobe-md` | `defined(OS_CHROMEOS)` |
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

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/43.0.2357.65/chrome/common/url_constants.cc#685) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/43.0.2357.65/content/public/common/url_constants.cc).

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

**Announcement for the indexed build** · 2015-05-19 · [Chrome Releases](https://chromereleases.googleblog.com/2015/05/stable-channel-update_19.html).

**Indexed build** · `43.0.2357.65`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `43.0.2357.134` | 2015-07-14 | `43.0.2357.132` | [`8f3081cb0927`](https://chromium.googlesource.com/chromium/src/+/8f3081cb09276898e725262e5ca6ec7746757188) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/07/stable-channel-update_14.html) |
| Windows | `43.0.2357.134` | 2015-07-14 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/07/stable-channel-update_14.html) |
| Linux | `43.0.2357.134` | 2015-07-14 | `43.0.2357.132` | [`8f3081cb0927`](https://chromium.googlesource.com/chromium/src/+/8f3081cb09276898e725262e5ca6ec7746757188) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/07/stable-channel-update_14.html) |
| macOS | `43.0.2357.132` | 2015-07-07 | `43.0.2357.130` | [`7df48020529f`](https://chromium.googlesource.com/chromium/src/+/7df48020529f8b262116e261b3d2bdc91edcfdc7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/07/stable-channel-update.html) |
| Windows | `43.0.2357.132` | 2015-07-07 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/07/stable-channel-update.html) |
| Linux | `43.0.2357.132` | 2015-07-07 | `43.0.2357.130` | [`7df48020529f`](https://chromium.googlesource.com/chromium/src/+/7df48020529f8b262116e261b3d2bdc91edcfdc7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/07/stable-channel-update.html) |
| macOS | `43.0.2357.130` | 2015-06-22 | `43.0.2357.124` | [`63604fa43225`](https://chromium.googlesource.com/chromium/src/+/63604fa432251787f36c22fb5a521bfcff929ae0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/06/chrome-stable-update.html) |
| Windows | `43.0.2357.130` | 2015-06-22 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/06/chrome-stable-update.html) |
| Linux | `43.0.2357.130` | 2015-06-22 | `43.0.2357.125` | [`63604fa43225`](https://chromium.googlesource.com/chromium/src/+/63604fa432251787f36c22fb5a521bfcff929ae0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/06/chrome-stable-update.html) |
| Linux | `43.0.2357.125` | 2015-06-11 | `43.0.2357.124` | [`376039b53ff5`](https://chromium.googlesource.com/chromium/src/+/376039b53ff5d8e30bbe5bdc2040c27097f65275) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/06/stable-channel-update_11.html) |
| macOS | `43.0.2357.124` | 2015-06-09 | `43.0.2357.81` | [`d49eb48dfb64`](https://chromium.googlesource.com/chromium/src/+/d49eb48dfb64b379fdc61282ceca602acbc9065d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/06/stable-channel-update.html) |
| Windows | `43.0.2357.124` | 2015-06-09 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/06/stable-channel-update.html) |
| Linux | `43.0.2357.124` | 2015-06-09 | `43.0.2357.81` | [`d49eb48dfb64`](https://chromium.googlesource.com/chromium/src/+/d49eb48dfb64b379fdc61282ceca602acbc9065d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/06/stable-channel-update.html) |
| macOS | `43.0.2357.81` | 2015-05-25 | `43.0.2357.65` | [`f873f0128382`](https://chromium.googlesource.com/chromium/src/+/f873f0128382b8cf6b5c2a877d12491ca807748e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/05/stable-channel-update_25.html) |
| Windows | `43.0.2357.81` | 2015-05-25 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/05/stable-channel-update_25.html) |
| Linux | `43.0.2357.81` | 2015-05-25 | `43.0.2357.65` | [`f873f0128382`](https://chromium.googlesource.com/chromium/src/+/f873f0128382b8cf6b5c2a877d12491ca807748e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/05/stable-channel-update_25.html) |
| macOS | `43.0.2357.65` | 2015-05-19 | `42.0.2311.152` | [`d4165d5336fc`](https://chromium.googlesource.com/chromium/src/+/d4165d5336fc2cd9a9ee89694c5f3e0a7e611774) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/05/stable-channel-update_19.html) |
| Linux | `43.0.2357.65` | 2015-05-19 | `42.0.2311.152` | [`d4165d5336fc`](https://chromium.googlesource.com/chromium/src/+/d4165d5336fc2cd9a9ee89694c5f3e0a7e611774) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/05/stable-channel-update_19.html) |
| Windows | `43.0.2357.65` | 2015-05-19 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/05/stable-channel-update_19.html) |
