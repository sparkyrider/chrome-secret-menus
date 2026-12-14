# Chrome 64

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 65 →](chrome-65.md) · [← Chrome 63](chrome-63.md)

**Stable announcement** · [January 24, 2018](https://chromereleases.googleblog.com/2018/01/stable-channel-update-for-desktop_24.html) · Indexed build `64.0.3282.119`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/64.0.3282.119) · [Source inventory JSON](../../data/source/chrome-64.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 63](chrome-63.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 63 | This release |
| --- | --- | --- | --- |
| `chrome://choose-mobile-network` | Left this list | defined(OS_CHROMEOS) | — |
| `chrome://discards` | Build condition changed | defined(OS_WIN) \|\| defined(OS_CHROMEOS) | defined(OS_WIN) \|\| defined(OS_MACOSX) \|\| defined(OS_LINUX) |
| `chrome://login` | Left this list | defined(OS_CHROMEOS) | — |
| `chrome://voicesearch` | Left this list | defined(OS_CHROMEOS) | — |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/64.0.3282.119/chrome/common/webui_url_constants.cc#295) · [`components/safe_browsing/web_ui/constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/64.0.3282.119/components/safe_browsing/web_ui/constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/64.0.3282.119/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://about` | Unconditional in this list |
| `chrome://bluetooth-internals` | Unconditional in this list |
| `chrome://cache` | Unconditional in this list |
| `chrome://chrome-urls` | Unconditional in this list |
| `chrome://components` | Unconditional in this list |
| `chrome://crashes` | Unconditional in this list |
| `chrome://credits` | Unconditional in this list |
| `chrome://dns` | Unconditional in this list |
| `chrome://device-emulator` | `defined(OS_CHROMEOS) && !defined(OFFICIAL_BUILD)` |
| `chrome://device-log` | Unconditional in this list |
| `chrome://download-internals` | Unconditional in this list |
| `chrome://flags` | Unconditional in this list |
| `chrome://gcm-internals` | Unconditional in this list |
| `chrome://history` | Unconditional in this list |
| `chrome://interventions-internals` | Unconditional in this list |
| `chrome://invalidations` | Unconditional in this list |
| `chrome://local-state` | Unconditional in this list |
| `chrome://media-engagement` | Unconditional in this list |
| `chrome://net-export` | Unconditional in this list |
| `chrome://net-internals` | Unconditional in this list |
| `chrome://newtab` | Unconditional in this list |
| `chrome://omnibox` | Unconditional in this list |
| `chrome://password-manager-internals` | Unconditional in this list |
| `chrome://policy` | Unconditional in this list |
| `chrome://predictors` | Unconditional in this list |
| `chrome://quota-internals` | Unconditional in this list |
| `chrome://signin-internals` | Unconditional in this list |
| `chrome://site-engagement` | Unconditional in this list |
| `chrome://ntp-tiles-internals` | Unconditional in this list |
| `chrome://safe-browsing` | Unconditional in this list |
| `chrome://suggestions` | Unconditional in this list |
| `chrome://supervised-user-internals` | Unconditional in this list |
| `chrome://sync-internals` | Unconditional in this list |
| `chrome://taskscheduler-internals` | Unconditional in this list |
| `chrome://terms` | Unconditional in this list |
| `chrome://thumbnails` | Unconditional in this list |
| `chrome://translate-internals` | Unconditional in this list |
| `chrome://usb-internals` | Unconditional in this list |
| `chrome://user-actions` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
| `chrome://accessibility` | Unconditional in this list |
| `chrome://appcache-internals` | Unconditional in this list |
| `chrome://blob-internals` | Unconditional in this list |
| `chrome://dino` | Unconditional in this list |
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
| `chrome://settings` | `!defined(OS_ANDROID)` |
| `chrome://system` | `!defined(OS_ANDROID)` |
| `chrome://chrome` | `!defined(OS_ANDROID)` |
| `chrome://offline-internals` | `defined(OS_ANDROID)` |
| `chrome://snippets-internals` | `defined(OS_ANDROID)` |
| `chrome://webapks` | `defined(OS_ANDROID)` |
| `chrome://certificate-manager` | `defined(OS_CHROMEOS)` |
| `chrome://cryptohome` | `defined(OS_CHROMEOS)` |
| `chrome://drive-internals` | `defined(OS_CHROMEOS)` |
| `chrome://first-run` | `defined(OS_CHROMEOS)` |
| `chrome://keyboardoverlay` | `defined(OS_CHROMEOS)` |
| `chrome://network` | `defined(OS_CHROMEOS)` |
| `chrome://oobe` | `defined(OS_CHROMEOS)` |
| `chrome://os-credits` | `defined(OS_CHROMEOS)` |
| `chrome://power` | `defined(OS_CHROMEOS)` |
| `chrome://internet-config-dialog` | `defined(OS_CHROMEOS)` |
| `chrome://internet-detail-dialog` | `defined(OS_CHROMEOS)` |
| `chrome://discards` | `defined(OS_WIN) \|\| defined(OS_MACOSX) \|\| defined(OS_LINUX)` |
| `chrome://linux-proxy-config` | `defined(OS_POSIX) && !defined(OS_MACOSX) && !defined(OS_ANDROID)` |
| `chrome://sandbox` | `defined(OS_LINUX) \|\| defined(OS_ANDROID)` |
| `chrome://conflicts` | `defined(OS_WIN)` |
| `chrome://nacl` | `BUILDFLAG(ENABLE_NACL)` |
| `chrome://extensions` | `BUILDFLAG(ENABLE_EXTENSIONS)` |
| `chrome://print` | `BUILDFLAG(ENABLE_PRINT_PREVIEW)` |
| `chrome://devices` | `BUILDFLAG(ENABLE_SERVICE_DISCOVERY)` |
| `chrome://webrtc-logs` | `BUILDFLAG(ENABLE_WEBRTC)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/64.0.3282.119/chrome/common/webui_url_constants.cc#413) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/64.0.3282.119/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://badcastcrash` | Unconditional in this list |
| `chrome://inducebrowsercrashforrealz` | Unconditional in this list |
| `chrome://crash` | Unconditional in this list |
| `chrome://crashdump` | Unconditional in this list |
| `chrome://kill` | Unconditional in this list |
| `chrome://hang` | Unconditional in this list |
| `chrome://shorthang` | Unconditional in this list |
| `chrome://gpuclean` | Unconditional in this list |
| `chrome://gpucrash` | Unconditional in this list |
| `chrome://gpuhang` | Unconditional in this list |
| `chrome://memory-exhaust` | Unconditional in this list |
| `chrome://ppapiflashcrash` | Unconditional in this list |
| `chrome://ppapiflashhang` | Unconditional in this list |
| `chrome://gpu-java-crash` | `defined(OS_ANDROID)` |
| `chrome://java-crash` | `defined(OS_ANDROID)` |
| `chrome://quit` | Unconditional in this list |
| `chrome://restart` | Unconditional in this list |

## Desktop Stable builds

**Indexed build** · `64.0.3282.119`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `64.0.3282.186` | 2018-02-23 | `64.0.3282.167` | [`9611116ee79c`](https://chromium.googlesource.com/chromium/src/+/9611116ee79c63602f452e4fae2242a61cf0672d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `64.0.3282.186` | 2018-02-23 | `64.0.3282.168` | [`9611116ee79c`](https://chromium.googlesource.com/chromium/src/+/9611116ee79c63602f452e4fae2242a61cf0672d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `64.0.3282.186` | 2018-02-23 | `64.0.3282.167` | [`9611116ee79c`](https://chromium.googlesource.com/chromium/src/+/9611116ee79c63602f452e4fae2242a61cf0672d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `64.0.3282.168` | 2018-02-14 | `64.0.3282.167` | [`5ab6fecd39a6`](https://chromium.googlesource.com/chromium/src/+/5ab6fecd39a613a5efcfa2e86d9679dbcd3202c4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `64.0.3282.167` | 2018-02-13 | `64.0.3282.140` | [`bf44778c9ce9`](https://chromium.googlesource.com/chromium/src/+/bf44778c9ce98ecff1128b225a165728044bbdeb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2018/02/stable-channel-update-for-desktop_13.html) |
| Windows | `64.0.3282.167` | 2018-02-13 | `64.0.3282.140` | [`bf44778c9ce9`](https://chromium.googlesource.com/chromium/src/+/bf44778c9ce98ecff1128b225a165728044bbdeb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2018/02/stable-channel-update-for-desktop_13.html) |
| Linux | `64.0.3282.167` | 2018-02-13 | `64.0.3282.140` | [`bf44778c9ce9`](https://chromium.googlesource.com/chromium/src/+/bf44778c9ce98ecff1128b225a165728044bbdeb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2018/02/stable-channel-update-for-desktop_13.html) |
| Linux | `64.0.3282.140` | 2018-02-02 | `64.0.3282.119` | [`a06bc1d5e8e2`](https://chromium.googlesource.com/chromium/src/+/a06bc1d5e8e285c70078802de990c1719ccc75e8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `64.0.3282.140` | 2018-02-01 | `64.0.3282.119` | [`a06bc1d5e8e2`](https://chromium.googlesource.com/chromium/src/+/a06bc1d5e8e285c70078802de990c1719ccc75e8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2018/02/stable-channel-update-for-desktop.html) |
| Windows | `64.0.3282.140` | 2018-02-01 | `64.0.3282.119` | [`a06bc1d5e8e2`](https://chromium.googlesource.com/chromium/src/+/a06bc1d5e8e285c70078802de990c1719ccc75e8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2018/02/stable-channel-update-for-desktop.html) |
| macOS | `64.0.3282.119` | 2018-01-24 | `63.0.3239.132` | [`5e944b2d79bc`](https://chromium.googlesource.com/chromium/src/+/5e944b2d79bce5f96dc35a05a76b03d65a6e9a0a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2018/01/stable-channel-update-for-desktop_24.html) |
| Windows | `64.0.3282.119` | 2018-01-24 | `63.0.3239.132` | [`5e944b2d79bc`](https://chromium.googlesource.com/chromium/src/+/5e944b2d79bce5f96dc35a05a76b03d65a6e9a0a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2018/01/stable-channel-update-for-desktop_24.html) |
| Linux | `64.0.3282.119` | 2018-01-24 | `63.0.3239.132` | [`5e944b2d79bc`](https://chromium.googlesource.com/chromium/src/+/5e944b2d79bce5f96dc35a05a76b03d65a6e9a0a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2018/01/stable-channel-update-for-desktop_24.html) |
