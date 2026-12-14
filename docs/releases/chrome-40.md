# Chrome 40

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 41 →](chrome-41.md) · [← Chrome 39](chrome-39.md)

**Stable announcement** · [January 21, 2015](https://chromereleases.googleblog.com/2015/01/stable-update.html) · Indexed build `40.0.2214.91`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/40.0.2214.91) · [Source inventory JSON](../../data/source/chrome-40.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 39](chrome-39.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 39 | This release |
| --- | --- | --- | --- |
| `chrome://apps` | Build condition changed | !(defined(OS_ANDROID)) | !defined(OS_ANDROID) |
| `chrome://bookmarks` | Build condition changed | !(defined(OS_ANDROID)) | !defined(OS_ANDROID) |
| `chrome://chrome` | Build condition changed | !(defined(OS_ANDROID)) | !defined(OS_ANDROID) |
| `chrome://downloads` | Build condition changed | !(defined(OS_ANDROID)) | !defined(OS_ANDROID) |
| `chrome://flash` | Build condition changed | !(defined(OS_ANDROID)) | !defined(OS_ANDROID) |
| `chrome://gcm-internals` | Build condition changed | !(defined(OS_ANDROID)) | !defined(OS_ANDROID) |
| `chrome://help` | Build condition changed | !(defined(OS_ANDROID)) | !defined(OS_ANDROID) |
| `chrome://inspect` | Build condition changed | !(defined(OS_ANDROID)) | !defined(OS_ANDROID) |
| `chrome://ipc` | Build condition changed | !(defined(OS_ANDROID)) | !defined(OS_ANDROID) |
| `chrome://plugins` | Build condition changed | !(defined(OS_ANDROID)) | !defined(OS_ANDROID) |
| `chrome://print` | Build condition changed | defined(ENABLE_FULL_PRINTING) | defined(ENABLE_PRINT_PREVIEW) |
| `chrome://quota-internals` | Build condition changed | !(defined(OS_ANDROID)) | !defined(OS_ANDROID) |
| `chrome://settings` | Build condition changed | !(defined(OS_ANDROID)) | !defined(OS_ANDROID) |
| `chrome://system` | Build condition changed | !(defined(OS_ANDROID)) | !defined(OS_ANDROID) |
| `chrome://welcome` | Left this list | defined(OS_ANDROID) | — |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/40.0.2214.91/chrome/common/url_constants.cc#569) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/40.0.2214.91/content/public/common/url_constants.cc).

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
| `chrome://ipc` | `!defined(OS_ANDROID)` |
| `chrome://plugins` | `!defined(OS_ANDROID)` |
| `chrome://quota-internals` | `!defined(OS_ANDROID)` |
| `chrome://settings` | `!defined(OS_ANDROID)` |
| `chrome://system` | `!defined(OS_ANDROID)` |
| `chrome://chrome` | `!defined(OS_ANDROID)` |
| `chrome://net-export` | `defined(OS_ANDROID) \|\| defined(OS_IOS)` |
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
| `chrome://os-credits` | `defined(OS_CHROMEOS)` |
| `chrome://power` | `defined(OS_CHROMEOS)` |
| `chrome://proxy-settings` | `defined(OS_CHROMEOS)` |
| `chrome://tasks` | `defined(OS_CHROMEOS)` |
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

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/40.0.2214.91/chrome/common/url_constants.cc#671) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/40.0.2214.91/content/public/common/url_constants.cc).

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

**Indexed build** · `40.0.2214.91`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `40.0.2214.115` | 2015-02-19 | `40.0.2214.111` | [`831713c5c902`](https://chromium.googlesource.com/chromium/src/+/831713c5c90271926c2ca70afaa969d32e4576f5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/02/stable-channel-update_19.html) |
| Windows | `40.0.2214.115` | 2015-02-19 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/02/stable-channel-update_19.html) |
| Linux | `40.0.2214.115` | 2015-02-19 | `40.0.2214.111` | [`831713c5c902`](https://chromium.googlesource.com/chromium/src/+/831713c5c90271926c2ca70afaa969d32e4576f5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/02/stable-channel-update_19.html) |
| macOS | `40.0.2214.111` | 2015-02-05 | `40.0.2214.94` | [`6f7d3278c39b`](https://chromium.googlesource.com/chromium/src/+/6f7d3278c39ba2de437c55ae7e380c6b3641e94e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/02/stable-channel-update.html) |
| Windows | `40.0.2214.111` | 2015-02-05 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/02/stable-channel-update.html) |
| Linux | `40.0.2214.111` | 2015-02-05 | `40.0.2214.95` | [`6f7d3278c39b`](https://chromium.googlesource.com/chromium/src/+/6f7d3278c39ba2de437c55ae7e380c6b3641e94e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/02/stable-channel-update.html) |
| Linux | `40.0.2214.95` | 2015-02-04 | `40.0.2214.94` | [`9db0b11598bb`](https://chromium.googlesource.com/chromium/src/+/9db0b11598bbd4519c4de00146fa8b91a184aed6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `40.0.2214.94` | 2015-01-30 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/01/stable-channel-update_30.html) |
| macOS | `40.0.2214.94` | 2015-01-29 | `40.0.2214.93` | [`b631d0526afb`](https://chromium.googlesource.com/chromium/src/+/b631d0526afba969df4c66f3b6baed0759f8b814) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `40.0.2214.94` | 2015-01-29 | `40.0.2214.93` | [`b631d0526afb`](https://chromium.googlesource.com/chromium/src/+/b631d0526afba969df4c66f3b6baed0759f8b814) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Linux | `40.0.2214.93` | 2015-01-27 | `40.0.2214.91` | [`c675f6a38876`](https://chromium.googlesource.com/chromium/src/+/c675f6a38876b473472b2581b549e6fa72caa11f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `40.0.2214.93` | 2015-01-26 | `40.0.2214.91` | [`c675f6a38876`](https://chromium.googlesource.com/chromium/src/+/c675f6a38876b473472b2581b549e6fa72caa11f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/01/stable-channel-update_26.html) |
| Windows | `40.0.2214.93` | 2015-01-26 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/01/stable-channel-update_26.html) |
| macOS | `40.0.2214.91` | 2015-01-21 | `39.0.2171.99` | [`39fb37d2cea6`](https://chromium.googlesource.com/chromium/src/+/39fb37d2cea6903d5dfbaa4a243f45bf15c2f5bc) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/01/stable-update.html) |
| Linux | `40.0.2214.91` | 2015-01-21 | `39.0.2171.99` | [`39fb37d2cea6`](https://chromium.googlesource.com/chromium/src/+/39fb37d2cea6903d5dfbaa4a243f45bf15c2f5bc) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/01/stable-update.html) |
| Windows | `40.0.2214.91` | 2015-01-21 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/01/stable-update.html) |
