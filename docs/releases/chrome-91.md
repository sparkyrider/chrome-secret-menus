# Chrome 91

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 92 →](chrome-92.md) · [← Chrome 90](chrome-90.md)

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/91.0.4472.77) · [Source inventory JSON](../../data/source/chrome-91.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 90](chrome-90.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 90 | This release |
| --- | --- | --- | --- |
| `chrome://lock-network` | Entered this list | — | BUILDFLAG(IS_CHROMEOS_ASH) |
| `chrome://new-tab-page-third-party` | Entered this list | — | !defined(OS_ANDROID) |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/91.0.4472.77/chrome/common/webui_url_constants.cc#481) · [`components/safe_browsing/core/web_ui/constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/91.0.4472.77/components/safe_browsing/core/web_ui/constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/91.0.4472.77/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://about` | Unconditional in this list |
| `chrome://accessibility` | Unconditional in this list |
| `chrome://autofill-internals` | Unconditional in this list |
| `chrome://bluetooth-internals` | Unconditional in this list |
| `chrome://chrome-urls` | Unconditional in this list |
| `chrome://components` | Unconditional in this list |
| `chrome://crashes` | Unconditional in this list |
| `chrome://credits` | Unconditional in this list |
| `chrome://device-emulator` | `BUILDFLAG(IS_CHROMEOS_ASH) && !defined(OFFICIAL_BUILD)` |
| `chrome://device-log` | Unconditional in this list |
| `chrome://download-internals` | Unconditional in this list |
| `chrome://family-link-user-internals` | `BUILDFLAG(ENABLE_SUPERVISED_USERS)` |
| `chrome://flags` | Unconditional in this list |
| `chrome://gcm-internals` | Unconditional in this list |
| `chrome://history` | Unconditional in this list |
| `chrome://interstitials` | Unconditional in this list |
| `chrome://invalidations` | Unconditional in this list |
| `chrome://local-state` | Unconditional in this list |
| `chrome://management` | `!defined(OS_ANDROID)` |
| `chrome://media-engagement` | Unconditional in this list |
| `chrome://memories` | Unconditional in this list |
| `chrome://net-export` | Unconditional in this list |
| `chrome://net-internals` | Unconditional in this list |
| `chrome://newtab` | Unconditional in this list |
| `chrome://omnibox` | Unconditional in this list |
| `chrome://password-manager-internals` | Unconditional in this list |
| `chrome://policy` | Unconditional in this list |
| `chrome://predictors` | Unconditional in this list |
| `chrome://prefs-internals` | Unconditional in this list |
| `chrome://quota-internals` | Unconditional in this list |
| `chrome://session-service-internals` | `BUILDFLAG(ENABLE_SESSION_SERVICE)` |
| `chrome://signin-internals` | Unconditional in this list |
| `chrome://site-engagement` | Unconditional in this list |
| `chrome://ntp-tiles-internals` | Unconditional in this list |
| `chrome://safe-browsing` | Unconditional in this list |
| `chrome://suggestions` | Unconditional in this list |
| `chrome://sync-internals` | Unconditional in this list |
| `chrome://terms` | `!defined(OS_ANDROID)` |
| `chrome://translate-internals` | Unconditional in this list |
| `chrome://usb-internals` | Unconditional in this list |
| `chrome://user-actions` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
| `chrome://appcache-internals` | Unconditional in this list |
| `chrome://blob-internals` | Unconditional in this list |
| `chrome://conversion-internals` | Unconditional in this list |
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
| `chrome://ukm` | Unconditional in this list |
| `chrome://webrtc-internals` | Unconditional in this list |
| `chrome://apps` | `(!defined(OS_ANDROID)) && (!BUILDFLAG(IS_CHROMEOS_ASH))` |
| `chrome://bookmarks` | `!defined(OS_ANDROID)` |
| `chrome://downloads` | `!defined(OS_ANDROID)` |
| `chrome://help` | `!defined(OS_ANDROID)` |
| `chrome://inspect` | `!defined(OS_ANDROID)` |
| `chrome://new-tab-page` | `!defined(OS_ANDROID)` |
| `chrome://new-tab-page-third-party` | `!defined(OS_ANDROID)` |
| `chrome://settings` | `!defined(OS_ANDROID)` |
| `chrome://system` | `!defined(OS_ANDROID)` |
| `chrome://explore-sites-internals` | `defined(OS_ANDROID)` |
| `chrome://offline-internals` | `defined(OS_ANDROID)` |
| `chrome://snippets-internals` | `defined(OS_ANDROID)` |
| `chrome://webapks` | `defined(OS_ANDROID)` |
| `chrome://certificate-manager` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://crostini-credits` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://cryptohome` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://drive-internals` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://machine-learning-internals` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://network` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://lock-network` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://oobe` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://os-credits` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://os-settings` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://power` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://internet-config-dialog` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://internet-detail-dialog` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://assistant-optin` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://discards` | `defined(OS_WIN) \|\| defined(OS_MAC) \|\| defined(OS_LINUX) \|\|  defined(OS_CHROMEOS)` |
| `chrome://linux-proxy-config` | `defined(OS_POSIX) && !defined(OS_MAC) && !defined(OS_ANDROID)` |
| `chrome://sandbox` | `defined(OS_WIN) \|\| defined(OS_LINUX) \|\| defined(OS_CHROMEOS) \|\|  defined(OS_ANDROID)` |
| `chrome://conflicts` | `defined(OS_WIN)` |
| `chrome://nacl` | `BUILDFLAG(ENABLE_NACL)` |
| `chrome://extensions` | `BUILDFLAG(ENABLE_EXTENSIONS)` |
| `chrome://print` | `BUILDFLAG(ENABLE_PRINT_PREVIEW)` |
| `chrome://devices` | `BUILDFLAG(ENABLE_SERVICE_DISCOVERY)` |
| `chrome://webrtc-logs` | Unconditional in this list |

### Subpages under chrome://internals

**Source** · [`kChromeInternalsPathURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/91.0.4472.77/chrome/common/webui_url_constants.cc#618).

| URL | Source condition |
| --- | --- |
| `chrome://internals/query-tiles` | `defined(OS_ANDROID)` |
| `chrome://internals/web-app` | `!(defined(OS_ANDROID))` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/91.0.4472.77/chrome/common/webui_url_constants.cc#628) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/91.0.4472.77/content/public/common/url_constants.cc).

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
| `chrome://memory-pressure-critical` | Unconditional in this list |
| `chrome://memory-pressure-moderate` | Unconditional in this list |
| `chrome://ppapiflashcrash` | Unconditional in this list |
| `chrome://ppapiflashhang` | Unconditional in this list |
| `chrome://inducebrowserheapcorruption` | `defined(OS_WIN)` |
| `chrome://heapcorruptioncrash` | `defined(OS_WIN)` |
| `chrome://gpu-java-crash` | `defined(OS_ANDROID)` |
| `chrome://java-crash` | `defined(OS_ANDROID)` |
| `chrome://webuijserror` | `defined(OS_LINUX) \|\| defined(OS_CHROMEOS)` |
| `chrome://quit` | Unconditional in this list |
| `chrome://restart` | Unconditional in this list |

## Desktop Stable builds

**Announcement for the indexed build** · 2021-05-25 · [Chrome Releases](https://chromereleases.googleblog.com/2021/05/stable-channel-update-for-desktop_25.html).

**Indexed build** · `91.0.4472.77`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `91.0.4472.164` | 2021-07-15 | `91.0.4472.114` | [`8a33e05d162c`](https://chromium.googlesource.com/chromium/src/+/8a33e05d162c4f39afa2dcb150e8c2548aa4ccea) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/07/stable-channel-update-for-desktop.html) |
| Windows | `91.0.4472.164` | 2021-07-15 | `91.0.4472.124` | [`8a33e05d162c`](https://chromium.googlesource.com/chromium/src/+/8a33e05d162c4f39afa2dcb150e8c2548aa4ccea) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/07/stable-channel-update-for-desktop.html) |
| Linux | `91.0.4472.164` | 2021-07-15 | `91.0.4472.114` | [`8a33e05d162c`](https://chromium.googlesource.com/chromium/src/+/8a33e05d162c4f39afa2dcb150e8c2548aa4ccea) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/07/stable-channel-update-for-desktop.html) |
| Windows | `91.0.4472.124` | 2021-06-24 | `91.0.4472.123` | [`7a7e35991d61`](https://chromium.googlesource.com/chromium/src/+/7a7e35991d61ce564ed3641222da2c4ed7a65535) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `91.0.4472.123` | 2021-06-24 | `91.0.4472.114` | [`1ac471fd830a`](https://chromium.googlesource.com/chromium/src/+/1ac471fd830a184c0e66794b943f907e5b92ca42) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/06/stable-channel-update-for-desktop_24.html) |
| macOS | `91.0.4472.114` | 2021-06-17 | `91.0.4472.106` | [`c1e1dff6f551`](https://chromium.googlesource.com/chromium/src/+/c1e1dff6f551c4aab8578ec695825cc9b27d51e6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/06/stable-channel-update-for-desktop_17.html) |
| Windows | `91.0.4472.114` | 2021-06-17 | `91.0.4472.106` | [`c1e1dff6f551`](https://chromium.googlesource.com/chromium/src/+/c1e1dff6f551c4aab8578ec695825cc9b27d51e6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/06/stable-channel-update-for-desktop_17.html) |
| Linux | `91.0.4472.114` | 2021-06-17 | `91.0.4472.106` | [`c1e1dff6f551`](https://chromium.googlesource.com/chromium/src/+/c1e1dff6f551c4aab8578ec695825cc9b27d51e6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/06/stable-channel-update-for-desktop_17.html) |
| macOS | `91.0.4472.106` | 2021-06-14 | `91.0.4472.101` | [`1b673f6c28b5`](https://chromium.googlesource.com/chromium/src/+/1b673f6c28b5095292d5b9cabb1d72cc8bee25fa) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/06/stable-channel-update-for-desktop_14.html) |
| Windows | `91.0.4472.106` | 2021-06-14 | `91.0.4472.101` | [`1b673f6c28b5`](https://chromium.googlesource.com/chromium/src/+/1b673f6c28b5095292d5b9cabb1d72cc8bee25fa) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/06/stable-channel-update-for-desktop_14.html) |
| Linux | `91.0.4472.106` | 2021-06-14 | `91.0.4472.101` | [`1b673f6c28b5`](https://chromium.googlesource.com/chromium/src/+/1b673f6c28b5095292d5b9cabb1d72cc8bee25fa) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/06/stable-channel-update-for-desktop_14.html) |
| macOS | `91.0.4472.101` | 2021-06-09 | `91.0.4472.77` | [`91e65752e5a1`](https://chromium.googlesource.com/chromium/src/+/91e65752e5a1b163d47969d2c71a419fa12ac295) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/06/stable-channel-update-for-desktop.html) |
| Windows | `91.0.4472.101` | 2021-06-09 | `91.0.4472.77` | [`91e65752e5a1`](https://chromium.googlesource.com/chromium/src/+/91e65752e5a1b163d47969d2c71a419fa12ac295) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/06/stable-channel-update-for-desktop.html) |
| Linux | `91.0.4472.101` | 2021-06-09 | `91.0.4472.77` | [`91e65752e5a1`](https://chromium.googlesource.com/chromium/src/+/91e65752e5a1b163d47969d2c71a419fa12ac295) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/06/stable-channel-update-for-desktop.html) |
| macOS | `91.0.4472.77` | 2021-05-25 | `90.0.4430.212` | [`40b11e7395bc`](https://chromium.googlesource.com/chromium/src/+/40b11e7395bc65181fbf3259b6a4514f6c6ab839) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/05/stable-channel-update-for-desktop_25.html) |
| Windows | `91.0.4472.77` | 2021-05-25 | `90.0.4430.212` | [`40b11e7395bc`](https://chromium.googlesource.com/chromium/src/+/40b11e7395bc65181fbf3259b6a4514f6c6ab839) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/05/stable-channel-update-for-desktop_25.html) |
| Linux | `91.0.4472.77` | 2021-05-25 | `90.0.4430.212` | [`40b11e7395bc`](https://chromium.googlesource.com/chromium/src/+/40b11e7395bc65181fbf3259b6a4514f6c6ab839) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/05/stable-channel-update-for-desktop_25.html) |
