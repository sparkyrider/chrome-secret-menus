# Chrome 75

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 76 →](chrome-76.md) · [← Chrome 74](chrome-74.md)

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/75.0.3770.80) · [Source inventory JSON](../../data/source/chrome-75.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 74](chrome-74.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 74 | This release |
| --- | --- | --- | --- |
| `chrome://management` | Entered this list | — | !defined(OS_ANDROID) |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/75.0.3770.80/chrome/common/webui_url_constants.cc#371) · [`components/safe_browsing/web_ui/constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/75.0.3770.80/components/safe_browsing/web_ui/constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/75.0.3770.80/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://about` | Unconditional in this list |
| `chrome://accessibility` | Unconditional in this list |
| `chrome://bluetooth-internals` | Unconditional in this list |
| `chrome://chrome-urls` | Unconditional in this list |
| `chrome://components` | Unconditional in this list |
| `chrome://crashes` | Unconditional in this list |
| `chrome://credits` | Unconditional in this list |
| `chrome://device-emulator` | `defined(OS_CHROMEOS) && !defined(OFFICIAL_BUILD)` |
| `chrome://device-log` | Unconditional in this list |
| `chrome://download-internals` | Unconditional in this list |
| `chrome://flags` | Unconditional in this list |
| `chrome://gcm-internals` | Unconditional in this list |
| `chrome://history` | Unconditional in this list |
| `chrome://interstitials` | Unconditional in this list |
| `chrome://interventions-internals` | Unconditional in this list |
| `chrome://invalidations` | Unconditional in this list |
| `chrome://local-state` | Unconditional in this list |
| `chrome://management` | `!defined(OS_ANDROID)` |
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
| `chrome://terms` | `!defined(OS_ANDROID)` |
| `chrome://thumbnails` | `!defined(OS_ANDROID)` |
| `chrome://translate-internals` | Unconditional in this list |
| `chrome://usb-internals` | Unconditional in this list |
| `chrome://user-actions` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
| `chrome://appcache-internals` | Unconditional in this list |
| `chrome://blob-internals` | Unconditional in this list |
| `chrome://dino` | Unconditional in this list |
| `chrome://gpu` | Unconditional in this list |
| `chrome://histograms` | Unconditional in this list |
| `chrome://indexeddb-internals` | Unconditional in this list |
| `chrome://media-internals` | Unconditional in this list |
| `chrome://network-error` | Unconditional in this list |
| `chrome://network-errors` | Unconditional in this list |
| `chrome://process-internals` | Unconditional in this list |
| `chrome://serviceworker-internals` | Unconditional in this list |
| `chrome://tracing` | `!defined(OS_ANDROID)` |
| `chrome://webrtc-internals` | Unconditional in this list |
| `chrome://apps` | `(!defined(OS_ANDROID)) && (!defined(OS_CHROMEOS))` |
| `chrome://bookmarks` | `!defined(OS_ANDROID)` |
| `chrome://downloads` | `!defined(OS_ANDROID)` |
| `chrome://help` | `!defined(OS_ANDROID)` |
| `chrome://inspect` | `!defined(OS_ANDROID)` |
| `chrome://settings` | `!defined(OS_ANDROID)` |
| `chrome://system` | `!defined(OS_ANDROID)` |
| `chrome://chrome` | `!defined(OS_ANDROID)` |
| `chrome://eoc-internals` | `defined(OS_ANDROID)` |
| `chrome://explore-sites-internals` | `defined(OS_ANDROID)` |
| `chrome://offline-internals` | `defined(OS_ANDROID)` |
| `chrome://snippets-internals` | `defined(OS_ANDROID)` |
| `chrome://webapks` | `defined(OS_ANDROID)` |
| `chrome://certificate-manager` | `defined(OS_CHROMEOS)` |
| `chrome://cryptohome` | `defined(OS_CHROMEOS)` |
| `chrome://drive-internals` | `defined(OS_CHROMEOS)` |
| `chrome://first-run` | `defined(OS_CHROMEOS)` |
| `chrome://linux-credits` | `defined(OS_CHROMEOS)` |
| `chrome://network` | `defined(OS_CHROMEOS)` |
| `chrome://oobe` | `defined(OS_CHROMEOS)` |
| `chrome://os-credits` | `defined(OS_CHROMEOS)` |
| `chrome://power` | `defined(OS_CHROMEOS)` |
| `chrome://internet-config-dialog` | `defined(OS_CHROMEOS)` |
| `chrome://internet-detail-dialog` | `defined(OS_CHROMEOS)` |
| `chrome://assistant-optin` | `defined(OS_CHROMEOS)` |
| `chrome://discards` | `defined(OS_WIN) \|\| defined(OS_MACOSX) \|\| defined(OS_LINUX)` |
| `chrome://linux-proxy-config` | `defined(OS_POSIX) && !defined(OS_MACOSX) && !defined(OS_ANDROID)` |
| `chrome://sandbox` | `defined(OS_LINUX) \|\| defined(OS_ANDROID)` |
| `chrome://conflicts` | `defined(OS_WIN)` |
| `chrome://nacl` | `BUILDFLAG(ENABLE_NACL)` |
| `chrome://extensions` | `BUILDFLAG(ENABLE_EXTENSIONS)` |
| `chrome://print` | `BUILDFLAG(ENABLE_PRINT_PREVIEW)` |
| `chrome://devices` | `BUILDFLAG(ENABLE_SERVICE_DISCOVERY)` |
| `chrome://webrtc-logs` | Unconditional in this list |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/75.0.3770.80/chrome/common/webui_url_constants.cc#494) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/75.0.3770.80/content/public/common/url_constants.cc).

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
| `chrome://inducebrowserheapcorruption` | `defined(OS_WIN)` |
| `chrome://heapcorruptioncrash` | `defined(OS_WIN)` |
| `chrome://gpu-java-crash` | `defined(OS_ANDROID)` |
| `chrome://java-crash` | `defined(OS_ANDROID)` |
| `chrome://quit` | Unconditional in this list |
| `chrome://restart` | Unconditional in this list |

## Desktop Stable builds

**Announcement for the indexed build** · 2019-06-04 · [Chrome Releases](https://chromereleases.googleblog.com/2019/06/stable-channel-update-for-desktop.html).

**Indexed build** · `75.0.3770.80`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `75.0.3770.142` | 2019-07-15 | `75.0.3770.100` | [`bcaef32a5863`](https://chromium.googlesource.com/chromium/src/+/bcaef32a586391a3d5de7e40baa183946bddb10d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2019/07/stable-channel-update-for-desktop.html) |
| Windows | `75.0.3770.142` | 2019-07-15 | `75.0.3770.100` | [`bcaef32a5863`](https://chromium.googlesource.com/chromium/src/+/bcaef32a586391a3d5de7e40baa183946bddb10d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2019/07/stable-channel-update-for-desktop.html) |
| Linux | `75.0.3770.142` | 2019-07-15 | `75.0.3770.100` | [`bcaef32a5863`](https://chromium.googlesource.com/chromium/src/+/bcaef32a586391a3d5de7e40baa183946bddb10d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2019/07/stable-channel-update-for-desktop.html) |
| macOS | `75.0.3770.100` | 2019-06-18 | `75.0.3770.90` | [`5afa96dadfe8`](https://chromium.googlesource.com/chromium/src/+/5afa96dadfe803e8a058d6ede0c9c3987405b8d8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2019/06/stable-channel-update-for-desktop_18.html) |
| Windows | `75.0.3770.100` | 2019-06-18 | `75.0.3770.90` | [`5afa96dadfe8`](https://chromium.googlesource.com/chromium/src/+/5afa96dadfe803e8a058d6ede0c9c3987405b8d8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2019/06/stable-channel-update-for-desktop_18.html) |
| Linux | `75.0.3770.100` | 2019-06-18 | `75.0.3770.90` | [`5afa96dadfe8`](https://chromium.googlesource.com/chromium/src/+/5afa96dadfe803e8a058d6ede0c9c3987405b8d8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2019/06/stable-channel-update-for-desktop_18.html) |
| macOS | `75.0.3770.90` | 2019-06-13 | `75.0.3770.80` | [`8a215b60e115`](https://chromium.googlesource.com/chromium/src/+/8a215b60e1157b65679bd98774f22266ad616f34) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2019/06/stable-channel-update-for-desktop_13.html) |
| Windows | `75.0.3770.90` | 2019-06-13 | `75.0.3770.80` | [`8a215b60e115`](https://chromium.googlesource.com/chromium/src/+/8a215b60e1157b65679bd98774f22266ad616f34) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2019/06/stable-channel-update-for-desktop_13.html) |
| Linux | `75.0.3770.90` | 2019-06-13 | `75.0.3770.80` | [`8a215b60e115`](https://chromium.googlesource.com/chromium/src/+/8a215b60e1157b65679bd98774f22266ad616f34) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2019/06/stable-channel-update-for-desktop_13.html) |
| macOS | `75.0.3770.80` | 2019-06-04 | `74.0.3729.169` | [`cc28fd3222fd`](https://chromium.googlesource.com/chromium/src/+/cc28fd3222fd55be3b54d97a4c1cca348bddb872) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2019/06/stable-channel-update-for-desktop.html) |
| Windows | `75.0.3770.80` | 2019-06-04 | `74.0.3729.169` | [`cc28fd3222fd`](https://chromium.googlesource.com/chromium/src/+/cc28fd3222fd55be3b54d97a4c1cca348bddb872) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2019/06/stable-channel-update-for-desktop.html) |
| Linux | `75.0.3770.80` | 2019-06-04 | `74.0.3729.169` | [`cc28fd3222fd`](https://chromium.googlesource.com/chromium/src/+/cc28fd3222fd55be3b54d97a4c1cca348bddb872) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2019/06/stable-channel-update-for-desktop.html) |
