# Chrome 48

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 49 →](chrome-49.md) · [← Chrome 47](chrome-47.md)

**Stable announcement** · [January 20, 2016](https://chromereleases.googleblog.com/2016/01/stable-channel-update_20.html) · Indexed build `48.0.2564.82`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/48.0.2564.82) · [Source inventory JSON](../../data/source/chrome-48.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Comparable inventories match [Chrome 47](chrome-47.md).

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/48.0.2564.82/chrome/common/url_constants.cc#600) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/48.0.2564.82/content/public/common/url_constants.cc).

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
| `chrome://apps` | `(!defined(OS_ANDROID)) && (!defined(OS_CHROMEOS))` |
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

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/48.0.2564.82/chrome/common/url_constants.cc#707) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/48.0.2564.82/content/public/common/url_constants.cc).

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

**Indexed build** · `48.0.2564.82`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `48.0.2564.116` | 2016-03-01 | `49.0.2623.63` | [`700a0e589ecf`](https://chromium.googlesource.com/chromium/src/+/700a0e589ecfa7e0f65cace17e2f75470c4adf9d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `48.0.2564.116` | 2016-02-18 | `48.0.2564.109` | [`700a0e589ecf`](https://chromium.googlesource.com/chromium/src/+/700a0e589ecfa7e0f65cace17e2f75470c4adf9d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/02/stable-channel-update_18.html) |
| Linux | `48.0.2564.116` | 2016-02-18 | `48.0.2564.109` | [`700a0e589ecf`](https://chromium.googlesource.com/chromium/src/+/700a0e589ecfa7e0f65cace17e2f75470c4adf9d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/02/stable-channel-update_18.html) |
| macOS | `48.0.2564.109` | 2016-02-09 | `48.0.2564.103` | [`dee993990fa9`](https://chromium.googlesource.com/chromium/src/+/dee993990fa912f87e4d1eb5822d408be4896ea5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/02/stable-channel-update_9.html) |
| Windows | `48.0.2564.109` | 2016-02-09 | `48.0.2564.103` | [`dee993990fa9`](https://chromium.googlesource.com/chromium/src/+/dee993990fa912f87e4d1eb5822d408be4896ea5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/02/stable-channel-update_9.html) |
| Linux | `48.0.2564.109` | 2016-02-09 | `48.0.2564.103` | [`dee993990fa9`](https://chromium.googlesource.com/chromium/src/+/dee993990fa912f87e4d1eb5822d408be4896ea5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/02/stable-channel-update_9.html) |
| macOS | `48.0.2564.103` | 2016-02-03 | `48.0.2564.97` | [`cc2c23a615e1`](https://chromium.googlesource.com/chromium/src/+/cc2c23a615e1c898bc58b1fb818c41f214f509d8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/02/stable-channel-update.html) |
| Windows | `48.0.2564.103` | 2016-02-03 | `48.0.2564.97` | [`cc2c23a615e1`](https://chromium.googlesource.com/chromium/src/+/cc2c23a615e1c898bc58b1fb818c41f214f509d8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/02/stable-channel-update.html) |
| Linux | `48.0.2564.103` | 2016-02-03 | `48.0.2564.97` | [`cc2c23a615e1`](https://chromium.googlesource.com/chromium/src/+/cc2c23a615e1c898bc58b1fb818c41f214f509d8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/02/stable-channel-update.html) |
| macOS | `48.0.2564.97` | 2016-01-27 | `47.0.2526.111` | [`97d2b858fc7c`](https://chromium.googlesource.com/chromium/src/+/97d2b858fc7c3d480a52f4b58ed72c76fa535598) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/01/stable-channel-update_27.html) |
| Windows | `48.0.2564.97` | 2016-01-27 | `48.0.2564.82` | [`97d2b858fc7c`](https://chromium.googlesource.com/chromium/src/+/97d2b858fc7c3d480a52f4b58ed72c76fa535598) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/01/stable-channel-update_27.html) |
| Linux | `48.0.2564.97` | 2016-01-27 | `48.0.2564.82` | [`97d2b858fc7c`](https://chromium.googlesource.com/chromium/src/+/97d2b858fc7c3d480a52f4b58ed72c76fa535598) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/01/stable-channel-update_27.html) |
| macOS | `48.0.2564.82` | 2016-01-20 | `47.0.2526.106` | [`6b53888d9893`](https://chromium.googlesource.com/chromium/src/+/6b53888d9893e17210eb2ec98d8e9f8d5ea8a5d1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/01/stable-channel-update_20.html) |
| Linux | `48.0.2564.82` | 2016-01-20 | `47.0.2526.111` | [`6b53888d9893`](https://chromium.googlesource.com/chromium/src/+/6b53888d9893e17210eb2ec98d8e9f8d5ea8a5d1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2016/01/stable-channel-update_20.html) |
| Windows | `48.0.2564.82` | 2016-01-20 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2016/01/stable-channel-update_20.html) |
