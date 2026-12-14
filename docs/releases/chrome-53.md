# Chrome 53

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 54 →](chrome-54.md) · [← Chrome 52](chrome-52.md)

**Stable announcement** · [August 31, 2016](https://chromereleases.googleblog.com/2016/08/stable-channel-update-for-desktop_31.html) · Indexed build `53.0.2785.89`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/53.0.2785.89) · [Source inventory JSON](../../data/source/chrome-53.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 52](chrome-52.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 52 | This release |
| --- | --- | --- | --- |
| `chrome://offline-internals` | Entered this list | — | defined(OS_ANDROID) |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/53.0.2785.89/chrome/common/url_constants.cc#608) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/53.0.2785.89/content/public/common/url_constants.cc).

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
| `chrome://offline-internals` | `defined(OS_ANDROID)` |
| `chrome://popular-sites-internals` | `defined(OS_ANDROID)` |
| `chrome://snippets-internals` | `defined(OS_ANDROID)` |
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

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/53.0.2785.89/chrome/common/url_constants.cc#716) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/53.0.2785.89/content/public/common/url_constants.cc).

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

**Indexed build** · `53.0.2785.89`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Linux | `53.0.2785.143` | 2016-10-04 | `53.0.2785.116` | [`f33d44362232`](https://chromium.googlesource.com/chromium/src/+/f33d44362232c20d1ce2111c53ea8730698f3c88) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `53.0.2785.143` | 2016-09-29 | `53.0.2785.116` | [`f33d44362232`](https://chromium.googlesource.com/chromium/src/+/f33d44362232c20d1ce2111c53ea8730698f3c88) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/09/stable-channel-update-for-desktop_29.html) |
| Windows | `53.0.2785.143` | 2016-09-29 | `53.0.2785.116` | [`f33d44362232`](https://chromium.googlesource.com/chromium/src/+/f33d44362232c20d1ce2111c53ea8730698f3c88) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/09/stable-channel-update-for-desktop_29.html) |
| macOS | `53.0.2785.116` | 2016-09-14 | `53.0.2785.113` | [`3f9c628bfd1d`](https://chromium.googlesource.com/chromium/src/+/3f9c628bfd1de2c62de1ea41d0707d06cc760061) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/09/stable-channel-update-for-desktop_14.html) |
| Windows | `53.0.2785.116` | 2016-09-14 | `53.0.2785.113` | [`3f9c628bfd1d`](https://chromium.googlesource.com/chromium/src/+/3f9c628bfd1de2c62de1ea41d0707d06cc760061) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/09/stable-channel-update-for-desktop_14.html) |
| Linux | `53.0.2785.116` | 2016-09-14 | `53.0.2785.113` | [`3f9c628bfd1d`](https://chromium.googlesource.com/chromium/src/+/3f9c628bfd1de2c62de1ea41d0707d06cc760061) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/09/stable-channel-update-for-desktop_14.html) |
| macOS | `53.0.2785.113` | 2016-09-13 | `53.0.2785.101` | [`67422c8fead8`](https://chromium.googlesource.com/chromium/src/+/67422c8fead813c7b6cbc44cfef10f3d49758d75) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/09/stable-channel-update-for-desktop_13.html) |
| Windows | `53.0.2785.113` | 2016-09-13 | `53.0.2785.101` | [`67422c8fead8`](https://chromium.googlesource.com/chromium/src/+/67422c8fead813c7b6cbc44cfef10f3d49758d75) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/09/stable-channel-update-for-desktop_13.html) |
| Linux | `53.0.2785.113` | 2016-09-13 | `53.0.2785.101` | [`67422c8fead8`](https://chromium.googlesource.com/chromium/src/+/67422c8fead813c7b6cbc44cfef10f3d49758d75) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/09/stable-channel-update-for-desktop_13.html) |
| macOS | `53.0.2785.101` | 2016-09-07 | `53.0.2785.89` | [`d68319683072`](https://chromium.googlesource.com/chromium/src/+/d68319683072a27031ebac6ac151e59f4190cab7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/09/stable-channel-update-for-desktop.html) |
| Windows | `53.0.2785.101` | 2016-09-07 | `53.0.2785.89` | [`d68319683072`](https://chromium.googlesource.com/chromium/src/+/d68319683072a27031ebac6ac151e59f4190cab7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/09/stable-channel-update-for-desktop.html) |
| Linux | `53.0.2785.101` | 2016-09-07 | `53.0.2785.92` | [`d68319683072`](https://chromium.googlesource.com/chromium/src/+/d68319683072a27031ebac6ac151e59f4190cab7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/09/stable-channel-update-for-desktop.html) |
| Linux | `53.0.2785.92` | 2016-09-02 | `53.0.2785.89` | [`71035c5c5031`](https://chromium.googlesource.com/chromium/src/+/71035c5c50312b3c391355641c77d720b3831999) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `53.0.2785.89` | 2016-08-31 | `52.0.2743.116` | [`a905cffb2d18`](https://chromium.googlesource.com/chromium/src/+/a905cffb2d18baa410d0a19cc9d3941349f2d4b6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/08/stable-channel-update-for-desktop_31.html) |
| Windows | `53.0.2785.89` | 2016-08-31 | `52.0.2743.116` | [`a905cffb2d18`](https://chromium.googlesource.com/chromium/src/+/a905cffb2d18baa410d0a19cc9d3941349f2d4b6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/08/stable-channel-update-for-desktop_31.html) |
| Linux | `53.0.2785.89` | 2016-08-31 | `52.0.2743.82` | [`a905cffb2d18`](https://chromium.googlesource.com/chromium/src/+/a905cffb2d18baa410d0a19cc9d3941349f2d4b6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/08/stable-channel-update-for-desktop_31.html) |
