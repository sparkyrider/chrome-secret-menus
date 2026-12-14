# Chrome 37

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 38 →](chrome-38.md) · [← Chrome 36](chrome-36.md)

**Stable announcement** · [August 26, 2014](https://chromereleases.googleblog.com/2014/08/stable-channel-update_26.html) · Indexed build `37.0.2062.94`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/37.0.2062.94) · [Source inventory JSON](../../data/source/chrome-37.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 36](chrome-36.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 36 | This release |
| --- | --- | --- | --- |
| `chrome://chrome` | Build condition changed | Always listed | !(defined(OS_ANDROID)) |
| `chrome://gcm-internals` | Build condition changed | Always listed | !(defined(OS_ANDROID)) |
| `chrome://help` | Build condition changed | Always listed | !(defined(OS_ANDROID)) |
| `chrome://ipc` | Build condition changed | Always listed | !(defined(OS_ANDROID)) |
| `chrome://password-manager-internals` | Entered this list | — | Always listed |
| `chrome://quota-internals` | Build condition changed | Always listed | !(defined(OS_ANDROID)) |
| `chrome://system` | Build condition changed | Always listed | !(defined(OS_ANDROID)) |

### Changes in Commands listed for debugging

| URL | Observation | Chrome 36 | This release |
| --- | --- | --- | --- |
| `chrome://crashdump` | Entered this list | — | Always listed |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/37.0.2062.94/chrome/common/url_constants.cc#555) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/37.0.2062.94/content/public/common/url_constants.cc).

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
| `chrome://sync-internals` | Unconditional in this list |
| `chrome://terms` | Unconditional in this list |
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

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/37.0.2062.94/chrome/common/url_constants.cc#656) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/37.0.2062.94/content/public/common/url_constants.cc).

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

**Indexed build** · `37.0.2062.94`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `37.0.2062.124` | 2014-09-24 | `37.0.2062.122` | [`454dc86f7402`](https://chromium.googlesource.com/chromium/src/+/454dc86f7402017a00c9a08272f8c1177315d86a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2014/09/stable-channel-update_24.html) |
| Windows | `37.0.2062.124` | 2014-09-24 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2014/09/stable-channel-update_24.html) |
| macOS | `37.0.2062.122` | 2014-09-18 | `37.0.2062.120` | [`0221c437eb84`](https://chromium.googlesource.com/chromium/src/+/0221c437eb84824d5123118bf46624be0f85892b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2014/09/stable-channel-update_18.html) |
| macOS | `37.0.2062.120` | 2014-09-09 | `37.0.2062.94` | — | [Chrome Releases](https://chromereleases.googleblog.com/2014/09/stable-channel-update_9.html) |
| Windows | `37.0.2062.120` | 2014-09-09 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2014/09/stable-channel-update_9.html) |
| Linux | `37.0.2062.120` | 2014-09-09 | `37.0.2062.94` | — | [Chrome Releases](https://chromereleases.googleblog.com/2014/09/stable-channel-update_9.html) |
| Windows | `37.0.2062.103` | 2014-09-02 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2014/09/stable-channel-update.html) |
| Windows | `37.0.2062.102` | 2014-08-28 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2014/08/stable-channel-update_28.html) |
| macOS | `37.0.2062.94` | 2014-08-26 | `36.0.1985.143` | — | [Chrome Releases](https://chromereleases.googleblog.com/2014/08/stable-channel-update_26.html) |
| Linux | `37.0.2062.94` | 2014-08-26 | `36.0.1985.143` | — | [Chrome Releases](https://chromereleases.googleblog.com/2014/08/stable-channel-update_26.html) |
| Windows | `37.0.2062.94` | 2014-08-26 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2014/08/stable-channel-update_26.html) |
