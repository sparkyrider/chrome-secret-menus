# Chrome 44

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 45 →](chrome-45.md) · [← Chrome 43](chrome-43.md)

**Stable announcement** · [July 21, 2015](https://chromereleases.googleblog.com/2015/07/stable-channel-update_21.html) · Indexed build `44.0.2403.89`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/44.0.2403.89) · [Source inventory JSON](../../data/source/chrome-44.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Comparable inventories match [Chrome 43](chrome-43.md).

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/44.0.2403.89/chrome/common/url_constants.cc#585) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/44.0.2403.89/content/public/common/url_constants.cc).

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

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/44.0.2403.89/chrome/common/url_constants.cc#689) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/44.0.2403.89/content/public/common/url_constants.cc).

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

**Indexed build** · `44.0.2403.89`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `44.0.2403.157` | 2015-08-20 | `44.0.2403.155` | [`4d31269c6caf`](https://chromium.googlesource.com/chromium/src/+/4d31269c6cafb98eced74df70f5d1ccde3af0a44) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/08/stable-channel-update_20.html) |
| Windows | `44.0.2403.157` | 2015-08-20 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/08/stable-channel-update_20.html) |
| Linux | `44.0.2403.157` | 2015-08-20 | `44.0.2403.155` | [`4d31269c6caf`](https://chromium.googlesource.com/chromium/src/+/4d31269c6cafb98eced74df70f5d1ccde3af0a44) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/08/stable-channel-update_20.html) |
| macOS | `44.0.2403.155` | 2015-08-11 | `44.0.2403.130` | [`cd35b37500f0`](https://chromium.googlesource.com/chromium/src/+/cd35b37500f09a1fb584190e20be6aa85f984d92) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/08/stable-channel-update_11.html) |
| Windows | `44.0.2403.155` | 2015-08-11 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/08/stable-channel-update_11.html) |
| Linux | `44.0.2403.155` | 2015-08-11 | `44.0.2403.130` | [`cd35b37500f0`](https://chromium.googlesource.com/chromium/src/+/cd35b37500f09a1fb584190e20be6aa85f984d92) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/08/stable-channel-update_11.html) |
| macOS | `44.0.2403.130` | 2015-08-04 | `44.0.2403.125` | [`d8899c841d0d`](https://chromium.googlesource.com/chromium/src/+/d8899c841d0d45e98c9a4c38e11195a96a081304) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/08/stable-channel-update.html) |
| Windows | `44.0.2403.130` | 2015-08-04 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/08/stable-channel-update.html) |
| Linux | `44.0.2403.130` | 2015-08-04 | `44.0.2403.125` | [`d8899c841d0d`](https://chromium.googlesource.com/chromium/src/+/d8899c841d0d45e98c9a4c38e11195a96a081304) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/08/stable-channel-update.html) |
| macOS | `44.0.2403.125` | 2015-07-28 | `44.0.2403.107` | [`5e457dfab862`](https://chromium.googlesource.com/chromium/src/+/5e457dfab8625fa8f1ec4b7ad8a3a4b4cc3ec87c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/07/stable-channel-update_28.html) |
| Windows | `44.0.2403.125` | 2015-07-28 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/07/stable-channel-update_28.html) |
| Linux | `44.0.2403.125` | 2015-07-28 | `44.0.2403.107` | [`5e457dfab862`](https://chromium.googlesource.com/chromium/src/+/5e457dfab8625fa8f1ec4b7ad8a3a4b4cc3ec87c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/07/stable-channel-update_28.html) |
| macOS | `44.0.2403.107` | 2015-07-24 | `44.0.2403.89` | [`224d73f93c70`](https://chromium.googlesource.com/chromium/src/+/224d73f93c70204090dab9ed10a4ea79f7cbd90c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/07/stable-channel-update_24.html) |
| Windows | `44.0.2403.107` | 2015-07-24 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/07/stable-channel-update_24.html) |
| Linux | `44.0.2403.107` | 2015-07-24 | `44.0.2403.89` | [`224d73f93c70`](https://chromium.googlesource.com/chromium/src/+/224d73f93c70204090dab9ed10a4ea79f7cbd90c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/07/stable-channel-update_24.html) |
| macOS | `44.0.2403.89` | 2015-07-21 | `43.0.2357.134` | [`87743e845df9`](https://chromium.googlesource.com/chromium/src/+/87743e845df958e132adc9a024b608e6a81f767e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/07/stable-channel-update_21.html) |
| Linux | `44.0.2403.89` | 2015-07-21 | `43.0.2357.134` | [`87743e845df9`](https://chromium.googlesource.com/chromium/src/+/87743e845df958e132adc9a024b608e6a81f767e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2015/07/stable-channel-update_21.html) |
| Windows | `44.0.2403.89` | 2015-07-21 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2015/07/stable-channel-update_21.html) |
