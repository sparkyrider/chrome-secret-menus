# Chrome 51

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 52 →](chrome-52.md) · [← Chrome 50](chrome-50.md)

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/51.0.2704.63) · [Source inventory JSON](../../data/source/chrome-51.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 50](chrome-50.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 50 | This release |
| --- | --- | --- | --- |
| `chrome://memory` | Left this list | Always listed | — |
| `chrome://memory-internals` | Left this list | Always listed | — |
| `chrome://policy` | Build condition changed | defined(ENABLE_CONFIGURATION_POLICY) | Always listed |
| `chrome://popular-sites-internals` | Entered this list | — | defined(OS_ANDROID) |
| `chrome://supervised-user-internals` | Entered this list | — | Always listed |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/51.0.2704.63/chrome/common/url_constants.cc#598) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/51.0.2704.63/content/public/common/url_constants.cc).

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
| `chrome://net-internals` | Unconditional in this list |
| `chrome://newtab` | Unconditional in this list |
| `chrome://omnibox` | Unconditional in this list |
| `chrome://password-manager-internals` | Unconditional in this list |
| `chrome://policy` | Unconditional in this list |
| `chrome://predictors` | Unconditional in this list |
| `chrome://profiler` | Unconditional in this list |
| `chrome://signin-internals` | Unconditional in this list |
| `chrome://suggestions` | Unconditional in this list |
| `chrome://supervised-user-internals` | Unconditional in this list |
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
| `chrome://net-export` | `defined(OS_ANDROID)` |
| `chrome://popular-sites-internals` | `defined(OS_ANDROID)` |
| `chrome://copresence` | `!(defined(OS_ANDROID))` |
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
| `chrome://extensions` | `defined(ENABLE_EXTENSIONS)` |
| `chrome://print` | `defined(ENABLE_PRINT_PREVIEW)` |
| `chrome://devices` | `defined(ENABLE_SERVICE_DISCOVERY)` |
| `chrome://webrtc-logs` | `defined(ENABLE_WEBRTC)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/51.0.2704.63/chrome/common/url_constants.cc#704) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/51.0.2704.63/content/public/common/url_constants.cc).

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

**Announcement for the indexed build** · 2016-05-25 · [Chrome Releases](https://chromereleases.googleblog.com/2016/05/stable-channel-update_25.html).

**Indexed build** · `51.0.2704.63`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Linux | `51.0.2704.106` | 2016-06-24 | `51.0.2704.103` | [`27e9e15b411e`](https://chromium.googlesource.com/chromium/src/+/27e9e15b411edc75a2233a9ad11dc7ae86e243fd) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `51.0.2704.106` | 2016-06-23 | `51.0.2704.103` | [`27e9e15b411e`](https://chromium.googlesource.com/chromium/src/+/27e9e15b411edc75a2233a9ad11dc7ae86e243fd) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/06/stable-channel-update_23.html) |
| Windows | `51.0.2704.106` | 2016-06-23 | `51.0.2704.103` | [`27e9e15b411e`](https://chromium.googlesource.com/chromium/src/+/27e9e15b411edc75a2233a9ad11dc7ae86e243fd) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/06/stable-channel-update_23.html) |
| macOS | `51.0.2704.103` | 2016-06-16 | `51.0.2704.84` | [`aa7c8d23c098`](https://chromium.googlesource.com/chromium/src/+/aa7c8d23c098e96a388ffedf6698230bda650bb3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/06/stable-channel-update_16.html) |
| Windows | `51.0.2704.103` | 2016-06-16 | `51.0.2704.84` | [`aa7c8d23c098`](https://chromium.googlesource.com/chromium/src/+/aa7c8d23c098e96a388ffedf6698230bda650bb3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/06/stable-channel-update_16.html) |
| Linux | `51.0.2704.103` | 2016-06-16 | `51.0.2704.84` | [`aa7c8d23c098`](https://chromium.googlesource.com/chromium/src/+/aa7c8d23c098e96a388ffedf6698230bda650bb3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/06/stable-channel-update_16.html) |
| macOS | `51.0.2704.84` | 2016-06-06 | `51.0.2704.79` | [`9125d1d23608`](https://chromium.googlesource.com/chromium/src/+/9125d1d23608a4fe105afb75b0c480a8dd3eef93) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/06/stable-channel-update_6.html) |
| Windows | `51.0.2704.84` | 2016-06-06 | `51.0.2704.79` | [`9125d1d23608`](https://chromium.googlesource.com/chromium/src/+/9125d1d23608a4fe105afb75b0c480a8dd3eef93) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/06/stable-channel-update_6.html) |
| Linux | `51.0.2704.84` | 2016-06-06 | `51.0.2704.79` | [`9125d1d23608`](https://chromium.googlesource.com/chromium/src/+/9125d1d23608a4fe105afb75b0c480a8dd3eef93) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/06/stable-channel-update_6.html) |
| macOS | `51.0.2704.79` | 2016-06-01 | `51.0.2704.63` | [`e300a2fe0cfc`](https://chromium.googlesource.com/chromium/src/+/e300a2fe0cfcf2cc3bb5d753043e73967c33c749) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/06/stable-channel-update.html) |
| Windows | `51.0.2704.79` | 2016-06-01 | `51.0.2704.63` | [`e300a2fe0cfc`](https://chromium.googlesource.com/chromium/src/+/e300a2fe0cfcf2cc3bb5d753043e73967c33c749) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/06/stable-channel-update.html) |
| Linux | `51.0.2704.79` | 2016-06-01 | `51.0.2704.63` | [`e300a2fe0cfc`](https://chromium.googlesource.com/chromium/src/+/e300a2fe0cfcf2cc3bb5d753043e73967c33c749) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/06/stable-channel-update.html) |
| macOS | `51.0.2704.63` | 2016-05-25 | `50.0.2661.102` | [`2989ec7055a2`](https://chromium.googlesource.com/chromium/src/+/2989ec7055a268f05554172b2207a34c0c842b8d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/05/stable-channel-update_25.html) |
| Windows | `51.0.2704.63` | 2016-05-25 | `50.0.2661.102` | [`2989ec7055a2`](https://chromium.googlesource.com/chromium/src/+/2989ec7055a268f05554172b2207a34c0c842b8d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/05/stable-channel-update_25.html) |
| Linux | `51.0.2704.63` | 2016-05-25 | `50.0.2661.102` | [`2989ec7055a2`](https://chromium.googlesource.com/chromium/src/+/2989ec7055a268f05554172b2207a34c0c842b8d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/05/stable-channel-update_25.html) |
