# Chrome 100

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 101 →](chrome-101.md) · [← Chrome 99](chrome-99.md)

**Stable announcement** · [March 29, 2022](https://chromereleases.googleblog.com/2022/03/stable-channel-update-for-desktop_29.html) · Indexed build `100.0.4896.60`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/100.0.4896.60) · [Source inventory JSON](../../data/source/chrome-100.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

[Screenshots from archived Chromium 100.0.4896.0](../screenshots/builds/chromium-100.0.4896.0-macos-arm64.md).

## Changes from the previous release

Compared with [Chrome 99](chrome-99.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 99 | This release |
| --- | --- | --- | --- |
| `chrome://app-settings` | Entered this list | — | BUILDFLAG(IS_WIN) \|\| BUILDFLAG(IS_MAC) \|\| BUILDFLAG(IS_LINUX) |
| `chrome://attribution-internals` | Entered this list | — | Always listed |
| `chrome://conversion-internals` | Left this list | Always listed | — |
| `chrome://floc-internals` | Left this list | Always listed | — |
| `chrome://quota-internals-2` | Left this list | Always listed | — |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/100.0.4896.60/chrome/common/webui_url_constants.cc#575) · [`components/safe_browsing/core/common/web_ui_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/100.0.4896.60/components/safe_browsing/core/common/web_ui_constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/100.0.4896.60/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://about` | Unconditional in this list |
| `chrome://accessibility` | Unconditional in this list |
| `chrome://app-service-internals` | `!BUILDFLAG(IS_ANDROID)` |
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
| `chrome://management` | `!BUILDFLAG(IS_ANDROID)` |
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
| `chrome://terms` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://translate-internals` | Unconditional in this list |
| `chrome://usb-internals` | Unconditional in this list |
| `chrome://user-actions` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
| `chrome://web-app-internals` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://attribution-internals` | Unconditional in this list |
| `chrome://blob-internals` | Unconditional in this list |
| `chrome://dino` | Unconditional in this list |
| `chrome://gpu` | Unconditional in this list |
| `chrome://histograms` | Unconditional in this list |
| `chrome://indexeddb-internals` | Unconditional in this list |
| `chrome://media-internals` | Unconditional in this list |
| `chrome://network-errors` | Unconditional in this list |
| `chrome://process-internals` | Unconditional in this list |
| `chrome://serviceworker-internals` | Unconditional in this list |
| `chrome://tracing` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://ukm` | Unconditional in this list |
| `chrome://webrtc-internals` | Unconditional in this list |
| `chrome://apps` | `(!BUILDFLAG(IS_ANDROID)) && (!BUILDFLAG(IS_CHROMEOS_ASH))` |
| `chrome://bookmarks` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://downloads` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://help` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://inspect` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://new-tab-page` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://new-tab-page-third-party` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://settings` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://system` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://whats-new` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://explore-sites-internals` | `BUILDFLAG(IS_ANDROID)` |
| `chrome://offline-internals` | `BUILDFLAG(IS_ANDROID)` |
| `chrome://snippets-internals` | `BUILDFLAG(IS_ANDROID)` |
| `chrome://webapks` | `BUILDFLAG(IS_ANDROID)` |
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
| `chrome://connectors-internals` | `BUILDFLAG(IS_WIN) \|\| BUILDFLAG(IS_MAC) \|\| BUILDFLAG(IS_LINUX) \|\|  BUILDFLAG(IS_CHROMEOS)` |
| `chrome://discards` | `BUILDFLAG(IS_WIN) \|\| BUILDFLAG(IS_MAC) \|\| BUILDFLAG(IS_LINUX) \|\|  BUILDFLAG(IS_CHROMEOS)` |
| `chrome://app-settings` | `BUILDFLAG(IS_WIN) \|\| BUILDFLAG(IS_MAC) \|\| BUILDFLAG(IS_LINUX)` |
| `chrome://linux-proxy-config` | `BUILDFLAG(IS_POSIX) && !BUILDFLAG(IS_MAC) && !BUILDFLAG(IS_ANDROID)` |
| `chrome://sandbox` | `BUILDFLAG(IS_WIN) \|\| BUILDFLAG(IS_LINUX) \|\| BUILDFLAG(IS_CHROMEOS) \|\|  BUILDFLAG(IS_ANDROID)` |
| `chrome://conflicts` | `BUILDFLAG(IS_WIN)` |
| `chrome://nacl` | `BUILDFLAG(ENABLE_NACL)` |
| `chrome://extensions` | `BUILDFLAG(ENABLE_EXTENSIONS)` |
| `chrome://print` | `BUILDFLAG(ENABLE_PRINT_PREVIEW)` |
| `chrome://webrtc-logs` | Unconditional in this list |
| `chrome://cfm-network-settings` | `BUILDFLAG(PLATFORM_CFM)` |

### Subpages under chrome://internals

**Source** · [`kChromeInternalsPathURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/100.0.4896.60/chrome/common/webui_url_constants.cc#719).

| URL | Source condition |
| --- | --- |
| `chrome://internals/query-tiles` | `BUILDFLAG(IS_ANDROID)` |
| `chrome://internals/session-service` | `BUILDFLAG(ENABLE_SESSION_SERVICE)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/100.0.4896.60/chrome/common/webui_url_constants.cc#730) · [`third_party/blink/common/chrome_debug_urls.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/100.0.4896.60/third_party/blink/common/chrome_debug_urls.cc).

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
| `chrome://inducebrowserheapcorruption` | `BUILDFLAG(IS_WIN)` |
| `chrome://heapcorruptioncrash` | `BUILDFLAG(IS_WIN)` |
| `chrome://gpu-java-crash` | `BUILDFLAG(IS_ANDROID)` |
| `chrome://java-crash` | `BUILDFLAG(IS_ANDROID)` |
| `chrome://webuijserror` | `BUILDFLAG(IS_LINUX) \|\| BUILDFLAG(IS_CHROMEOS)` |
| `chrome://quit` | Unconditional in this list |
| `chrome://restart` | Unconditional in this list |

## Desktop Stable builds

**Indexed build** · `100.0.4896.60`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `100.0.4896.127` | 2022-04-14 | `100.0.4896.88` | [`868b46452cfe`](https://chromium.googlesource.com/chromium/src/+/868b46452cfe324558c39dbf9182f86a609296db) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/04/stable-channel-update-for-desktop_14.html) |
| Windows | `100.0.4896.127` | 2022-04-14 | `100.0.4896.88` | [`868b46452cfe`](https://chromium.googlesource.com/chromium/src/+/868b46452cfe324558c39dbf9182f86a609296db) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/04/stable-channel-update-for-desktop_14.html) |
| Linux | `100.0.4896.127` | 2022-04-14 | `100.0.4896.88` | [`868b46452cfe`](https://chromium.googlesource.com/chromium/src/+/868b46452cfe324558c39dbf9182f86a609296db) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/04/stable-channel-update-for-desktop_14.html) |
| macOS | `100.0.4896.88` | 2022-04-11 | `100.0.4896.75` | [`e683ee5bd12f`](https://chromium.googlesource.com/chromium/src/+/e683ee5bd12feb410bac785a5cb296f7082a8df7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `100.0.4896.88` | 2022-04-11 | `100.0.4896.75` | [`e683ee5bd12f`](https://chromium.googlesource.com/chromium/src/+/e683ee5bd12feb410bac785a5cb296f7082a8df7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `100.0.4896.88` | 2022-04-11 | `100.0.4896.75` | [`e683ee5bd12f`](https://chromium.googlesource.com/chromium/src/+/e683ee5bd12feb410bac785a5cb296f7082a8df7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `100.0.4896.75` | 2022-04-04 | `100.0.4896.60` | [`6eab55993fd3`](https://chromium.googlesource.com/chromium/src/+/6eab55993fd31980952c197168e484d1cf524bba) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `100.0.4896.75` | 2022-04-04 | `100.0.4896.60` | [`6eab55993fd3`](https://chromium.googlesource.com/chromium/src/+/6eab55993fd31980952c197168e484d1cf524bba) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `100.0.4896.75` | 2022-04-04 | `100.0.4896.60` | [`6eab55993fd3`](https://chromium.googlesource.com/chromium/src/+/6eab55993fd31980952c197168e484d1cf524bba) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `100.0.4896.60` | 2022-03-29 | `99.0.4844.84` | [`394e257d1ceb`](https://chromium.googlesource.com/chromium/src/+/394e257d1ceb66d284d2a873e888d3a325ad78c1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/03/stable-channel-update-for-desktop_29.html) |
| Windows | `100.0.4896.60` | 2022-03-29 | `99.0.4844.84` | [`394e257d1ceb`](https://chromium.googlesource.com/chromium/src/+/394e257d1ceb66d284d2a873e888d3a325ad78c1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/03/stable-channel-update-for-desktop_29.html) |
| Linux | `100.0.4896.60` | 2022-03-29 | `99.0.4844.84` | [`394e257d1ceb`](https://chromium.googlesource.com/chromium/src/+/394e257d1ceb66d284d2a873e888d3a325ad78c1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/03/stable-channel-update-for-desktop_29.html) |
