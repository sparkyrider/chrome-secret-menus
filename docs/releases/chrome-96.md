# Chrome 96

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 97 →](chrome-97.md) · [← Chrome 95](chrome-95.md)

**Stable announcement** · [November 15, 2021](https://chromereleases.googleblog.com/2021/11/stable-channel-update-for-desktop.html) · Indexed build `96.0.4664.45`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/96.0.4664.45) · [Source inventory JSON](../../data/source/chrome-96.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

[Screenshots from archived Chromium 96.0.4664.0](../screenshots/builds/chromium-96.0.4664.0-macos-arm64.md).

## Changes from the previous release

Compared with [Chrome 95](chrome-95.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 95 | This release |
| --- | --- | --- | --- |
| `chrome://app-service-internals` | Entered this list | — | !defined(OS_ANDROID) |
| `chrome://connectors-internals` | Entered this list | — | defined(OS_WIN) \|\| defined(OS_MAC) \|\| defined(OS_LINUX) \|\|  defined(OS_CHROMEOS) |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/96.0.4664.45/chrome/common/webui_url_constants.cc#512) · [`components/safe_browsing/core/common/web_ui_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/96.0.4664.45/components/safe_browsing/core/common/web_ui_constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/96.0.4664.45/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://about` | Unconditional in this list |
| `chrome://accessibility` | Unconditional in this list |
| `chrome://app-service-internals` | `!defined(OS_ANDROID)` |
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
| `chrome://floc-internals` | Unconditional in this list |
| `chrome://gcm-internals` | Unconditional in this list |
| `chrome://history` | Unconditional in this list |
| `chrome://interstitials` | Unconditional in this list |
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
| `chrome://prefs-internals` | Unconditional in this list |
| `chrome://quota-internals` | Unconditional in this list |
| `chrome://signin-internals` | Unconditional in this list |
| `chrome://site-engagement` | Unconditional in this list |
| `chrome://ntp-tiles-internals` | Unconditional in this list |
| `chrome://safe-browsing` | Unconditional in this list |
| `chrome://sync-internals` | Unconditional in this list |
| `chrome://terms` | `!defined(OS_ANDROID)` |
| `chrome://translate-internals` | Unconditional in this list |
| `chrome://usb-internals` | Unconditional in this list |
| `chrome://user-actions` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
| `chrome://web-app-internals` | `!defined(OS_ANDROID)` |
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
| `chrome://whats-new` | `!defined(OS_ANDROID)` |
| `chrome://explore-sites-internals` | `defined(OS_ANDROID)` |
| `chrome://offline-internals` | `defined(OS_ANDROID)` |
| `chrome://snippets-internals` | `defined(OS_ANDROID)` |
| `chrome://webapks` | `defined(OS_ANDROID)` |
| `chrome://certificate-manager` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://crostini-credits` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://cryptohome` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://drive-internals` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://network` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://lock-network` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://oobe` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://os-credits` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://os-settings` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://power` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://sys-internals` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://internet-config-dialog` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://internet-detail-dialog` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://assistant-optin` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://connectors-internals` | `defined(OS_WIN) \|\| defined(OS_MAC) \|\| defined(OS_LINUX) \|\|  defined(OS_CHROMEOS)` |
| `chrome://discards` | `defined(OS_WIN) \|\| defined(OS_MAC) \|\| defined(OS_LINUX) \|\|  defined(OS_CHROMEOS)` |
| `chrome://linux-proxy-config` | `defined(OS_POSIX) && !defined(OS_MAC) && !defined(OS_ANDROID)` |
| `chrome://sandbox` | `defined(OS_WIN) \|\| defined(OS_LINUX) \|\| defined(OS_CHROMEOS) \|\|  defined(OS_ANDROID)` |
| `chrome://conflicts` | `defined(OS_WIN)` |
| `chrome://nacl` | `BUILDFLAG(ENABLE_NACL)` |
| `chrome://extensions` | `BUILDFLAG(ENABLE_EXTENSIONS)` |
| `chrome://print` | `BUILDFLAG(ENABLE_PRINT_PREVIEW)` |
| `chrome://devices` | `BUILDFLAG(ENABLE_SERVICE_DISCOVERY)` |
| `chrome://webrtc-logs` | Unconditional in this list |
| `chrome://cfm-network-settings` | `BUILDFLAG(PLATFORM_CFM)` |

### Subpages under chrome://internals

**Source** · [`kChromeInternalsPathURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/96.0.4664.45/chrome/common/webui_url_constants.cc#659).

| URL | Source condition |
| --- | --- |
| `chrome://internals/query-tiles` | `defined(OS_ANDROID)` |
| `chrome://internals/session-service` | `BUILDFLAG(ENABLE_SESSION_SERVICE)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/96.0.4664.45/chrome/common/webui_url_constants.cc#670) · [`third_party/blink/common/chrome_debug_urls.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/96.0.4664.45/third_party/blink/common/chrome_debug_urls.cc).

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

**Indexed build** · `96.0.4664.45`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `96.0.4664.110` | 2021-12-13 | `96.0.4664.93` | [`da1918b52890`](https://chromium.googlesource.com/chromium/src/+/da1918b52890268754b96fdbca4ae9a79bd2fe11) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/12/stable-channel-update-for-desktop_13.html) |
| Windows | `96.0.4664.110` | 2021-12-13 | `96.0.4664.93` | [`da1918b52890`](https://chromium.googlesource.com/chromium/src/+/da1918b52890268754b96fdbca4ae9a79bd2fe11) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/12/stable-channel-update-for-desktop_13.html) |
| Linux | `96.0.4664.110` | 2021-12-13 | `96.0.4664.93` | [`da1918b52890`](https://chromium.googlesource.com/chromium/src/+/da1918b52890268754b96fdbca4ae9a79bd2fe11) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/12/stable-channel-update-for-desktop_13.html) |
| macOS | `96.0.4664.93` | 2021-12-06 | `96.0.4664.55` | [`afd469726310`](https://chromium.googlesource.com/chromium/src/+/afd4697263101a88482efd43d6bf9263b75f233a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/12/stable-channel-update-for-desktop.html) |
| Windows | `96.0.4664.93` | 2021-12-06 | `96.0.4664.45` | [`afd469726310`](https://chromium.googlesource.com/chromium/src/+/afd4697263101a88482efd43d6bf9263b75f233a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/12/stable-channel-update-for-desktop.html) |
| Linux | `96.0.4664.93` | 2021-12-06 | `96.0.4664.45` | [`afd469726310`](https://chromium.googlesource.com/chromium/src/+/afd4697263101a88482efd43d6bf9263b75f233a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/12/stable-channel-update-for-desktop.html) |
| macOS | `96.0.4664.55` | 2021-11-18 | `96.0.4664.45` | [`d3ed78c46db0`](https://chromium.googlesource.com/chromium/src/+/d3ed78c46db0a2b770a182f940dcbaf4bb85b69f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| macOS | `96.0.4664.45` | 2021-11-15 | `95.0.4638.69` | [`a1b736be4457`](https://chromium.googlesource.com/chromium/src/+/a1b736be4457e29ad09b24233308cbad9cc42748) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/11/stable-channel-update-for-desktop.html) |
| Windows | `96.0.4664.45` | 2021-11-15 | `95.0.4638.69` | [`a1b736be4457`](https://chromium.googlesource.com/chromium/src/+/a1b736be4457e29ad09b24233308cbad9cc42748) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/11/stable-channel-update-for-desktop.html) |
| Linux | `96.0.4664.45` | 2021-11-15 | `95.0.4638.69` | [`a1b736be4457`](https://chromium.googlesource.com/chromium/src/+/a1b736be4457e29ad09b24233308cbad9cc42748) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/11/stable-channel-update-for-desktop.html) |
