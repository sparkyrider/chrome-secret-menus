# Chrome 38

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 39 →](chrome-39.md) · [← Chrome 37](chrome-37.md)

**Stable announcement** · [October 7, 2014](https://chromereleases.googleblog.com/2014/10/stable-channel-update.html) · Indexed build `38.0.2125.101`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/38.0.2125.101) · [Source inventory JSON](../../data/source/chrome-38.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 37](chrome-37.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 37 | This release |
| --- | --- | --- | --- |
| `chrome://suggestions` | Entered this list | — | Always listed |
| `chrome://thumbnails` | Entered this list | — | Always listed |
| `chrome://voicesearch` | Entered this list | — | Always listed |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/38.0.2125.101/chrome/common/url_constants.cc#570) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/38.0.2125.101/content/public/common/url_constants.cc).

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
| `chrome://welcome` | `defined(OS_ANDROID)` |
| `chrome://apps` | `!(defined(OS_ANDROID))` |
| `chrome://bookmarks` | `!(defined(OS_ANDROID))` |
| `chrome://downloads` | `!(defined(OS_ANDROID))` |
| `chrome://flash` | `!(defined(OS_ANDROID))` |
| `chrome://gcm-internals` | `!(defined(OS_ANDROID))` |
| `chrome://help` | `!(defined(OS_ANDROID))` |
| `chrome://inspect` | `!(defined(OS_ANDROID))` |
| `chrome://ipc` | `!(defined(OS_ANDROID))` |
| `chrome://plugins` | `!(defined(OS_ANDROID))` |
| `chrome://quota-internals` | `!(defined(OS_ANDROID))` |
| `chrome://settings` | `!(defined(OS_ANDROID))` |
| `chrome://system` | `!(defined(OS_ANDROID))` |
| `chrome://chrome` | `!(defined(OS_ANDROID))` |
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
| `chrome://print` | `defined(ENABLE_FULL_PRINTING)` |
| `chrome://devices` | `defined(ENABLE_SERVICE_DISCOVERY)` |
| `chrome://webrtc-logs` | `defined(ENABLE_WEBRTC)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/38.0.2125.101/chrome/common/url_constants.cc#674) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/38.0.2125.101/content/public/common/url_constants.cc).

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

**Indexed build** · `38.0.2125.101`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `38.0.2125.122` | 2014-11-11 | `38.0.2125.111` | [`53816a31d0f2`](https://chromium.googlesource.com/chromium/src/+/53816a31d0f24edce826635eeede68285dbaef83) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2014/11/stable-channel-update.html) |
| Windows | `38.0.2125.122` | 2014-11-11 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2014/11/stable-channel-update.html) |
| Linux | `38.0.2125.122` | 2014-11-11 | `38.0.2125.111` | [`53816a31d0f2`](https://chromium.googlesource.com/chromium/src/+/53816a31d0f24edce826635eeede68285dbaef83) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2014/11/stable-channel-update.html) |
| macOS | `38.0.2125.111` | 2014-10-27 | `38.0.2125.104` | [`fe894bb94b55`](https://chromium.googlesource.com/chromium/src/+/fe894bb94b55a8cba66fc4acc2c6d4ac31a706ff) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2014/10/stable-channel-update_27.html) |
| Windows | `38.0.2125.111` | 2014-10-27 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2014/10/stable-channel-update_27.html) |
| Linux | `38.0.2125.111` | 2014-10-27 | `38.0.2125.104` | [`fe894bb94b55`](https://chromium.googlesource.com/chromium/src/+/fe894bb94b55a8cba66fc4acc2c6d4ac31a706ff) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2014/10/stable-channel-update_27.html) |
| macOS | `38.0.2125.104` | 2014-10-14 | `38.0.2125.101` | [`7b88813d2106`](https://chromium.googlesource.com/chromium/src/+/7b88813d210609c03b301315c3ac04b6a36464fb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2014/10/stable-channel-update_14.html) |
| Windows | `38.0.2125.104` | 2014-10-14 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2014/10/stable-channel-update_14.html) |
| Linux | `38.0.2125.104` | 2014-10-14 | `38.0.2125.101` | [`7b88813d2106`](https://chromium.googlesource.com/chromium/src/+/7b88813d210609c03b301315c3ac04b6a36464fb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2014/10/stable-channel-update_14.html) |
| macOS | `38.0.2125.101` | 2014-10-07 | `37.0.2062.124` | [`b85e622b0cf6`](https://chromium.googlesource.com/chromium/src/+/b85e622b0cf61866bf83955940eee17b95125940) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2014/10/stable-channel-update.html) |
| Linux | `38.0.2125.101` | 2014-10-07 | `37.0.2062.120` | [`b85e622b0cf6`](https://chromium.googlesource.com/chromium/src/+/b85e622b0cf61866bf83955940eee17b95125940) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2014/10/stable-channel-update.html) |
| Windows | `38.0.2125.101` | 2014-10-07 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2014/10/stable-channel-update.html) |
