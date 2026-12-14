# Chrome 121

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 122 →](chrome-122.md) · [← Chrome 120](chrome-120.md)

**Stable announcement** · [January 23, 2024](https://chromereleases.googleblog.com/2024/01/stable-channel-update-for-desktop_23.html) · Indexed build `121.0.6167.85`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/121.0.6167.85) · [Source inventory JSON](../../data/source/chrome-121.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

The macOS arm64 Chrome for Testing build exited during startup on the capture host. The URL inventory comes from the Chromium release tag.

[Screenshots from Chrome for Testing 121.0.6167.85](../screenshots/builds/chrome-for-testing-121.0.6167.85-linux-x64.md).

## Changes from the previous release

Comparable inventories match [Chrome 120](chrome-120.md).

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/121.0.6167.85/chrome/common/webui_url_constants.cc#669) · [`components/commerce/core/commerce_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/121.0.6167.85/components/commerce/core/commerce_constants.cc) · [`components/history_clusters/history_clusters_internals/webui/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/121.0.6167.85/components/history_clusters/history_clusters_internals/webui/url_constants.cc) · [`components/optimization_guide/optimization_guide_internals/webui/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/121.0.6167.85/components/optimization_guide/optimization_guide_internals/webui/url_constants.cc) · [`components/password_manager/content/common/web_ui_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/121.0.6167.85/components/password_manager/content/common/web_ui_constants.cc) · [`components/safe_browsing/core/common/web_ui_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/121.0.6167.85/components/safe_browsing/core/common/web_ui_constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/121.0.6167.85/content/public/common/url_constants.cc).

| URL | Source condition |
| --- | --- |
| `chrome://about` | Unconditional in this list |
| `chrome://accessibility` | Unconditional in this list |
| `chrome://app-service-internals` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://autofill-internals` | Unconditional in this list |
| `chrome://bluetooth-internals` | Unconditional in this list |
| `chrome://topics-internals` | Unconditional in this list |
| `chrome://chrome-urls` | Unconditional in this list |
| `chrome://components` | Unconditional in this list |
| `chrome://commerce-internals` | Unconditional in this list |
| `chrome://crashes` | Unconditional in this list |
| `chrome://credits` | Unconditional in this list |
| `chrome://device-emulator` | `BUILDFLAG(IS_CHROMEOS_ASH) && !defined(OFFICIAL_BUILD)` |
| `chrome://device-log` | Unconditional in this list |
| `chrome://download-internals` | Unconditional in this list |
| `chrome://family-link-user-internals` | `BUILDFLAG(ENABLE_SUPERVISED_USERS)` |
| `chrome://flags` | Unconditional in this list |
| `chrome://gcm-internals` | Unconditional in this list |
| `chrome://history` | Unconditional in this list |
| `chrome://history-clusters-internals` | Unconditional in this list |
| `chrome://hps-internals` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://interstitials` | Unconditional in this list |
| `chrome://local-state` | Unconditional in this list |
| `chrome://management` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://media-engagement` | Unconditional in this list |
| `chrome://metrics-internals` | Unconditional in this list |
| `chrome://net-export` | Unconditional in this list |
| `chrome://net-internals` | Unconditional in this list |
| `chrome://newtab` | Unconditional in this list |
| `chrome://omnibox` | Unconditional in this list |
| `chrome://on-device-internals` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://optimization-guide-internals` | Unconditional in this list |
| `chrome://password-manager-internals` | Unconditional in this list |
| `chrome://password-manager` | Unconditional in this list |
| `chrome://policy` | Unconditional in this list |
| `chrome://predictors` | Unconditional in this list |
| `chrome://prefs-internals` | Unconditional in this list |
| `chrome://profile-internals` | Unconditional in this list |
| `chrome://quota-internals` | Unconditional in this list |
| `chrome://signin-internals` | Unconditional in this list |
| `chrome://site-engagement` | Unconditional in this list |
| `chrome://suggest-internals` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://ntp-tiles-internals` | Unconditional in this list |
| `chrome://safe-browsing` | Unconditional in this list |
| `chrome://sync-internals` | Unconditional in this list |
| `chrome://tab-search.top-chrome` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://terms` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://translate-internals` | Unconditional in this list |
| `chrome://usb-internals` | Unconditional in this list |
| `chrome://user-actions` | Unconditional in this list |
| `chrome://version` | Unconditional in this list |
| `chrome://web-app-internals` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://private-aggregation-internals` | Unconditional in this list |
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
| `chrome://webxr-internals` | `BUILDFLAG(ENABLE_VR)` |
| `chrome://apps` | `(!BUILDFLAG(IS_ANDROID)) && (!BUILDFLAG(IS_CHROMEOS))` |
| `chrome://bookmarks` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://downloads` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://help` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://inspect` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://new-tab-page` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://new-tab-page-third-party` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://settings` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://system` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://whats-new` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://offline-internals` | `BUILDFLAG(IS_ANDROID)` |
| `chrome://snippets-internals` | `BUILDFLAG(IS_ANDROID)` |
| `chrome://webapks` | `BUILDFLAG(IS_ANDROID)` |
| `chrome://borealis-credits` | `BUILDFLAG(IS_CHROMEOS_ASH)` |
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
| `chrome://connectors-internals` | `BUILDFLAG(IS_WIN) \|\| BUILDFLAG(IS_MAC) \|\| BUILDFLAG(IS_LINUX) \|\|  BUILDFLAG(IS_CHROMEOS_ASH)` |
| `chrome://discards` | `BUILDFLAG(IS_WIN) \|\| BUILDFLAG(IS_MAC) \|\| BUILDFLAG(IS_LINUX) \|\|  BUILDFLAG(IS_CHROMEOS)` |
| `chrome://app-settings` | `BUILDFLAG(IS_WIN) \|\| BUILDFLAG(IS_MAC) \|\| BUILDFLAG(IS_LINUX)` |
| `chrome://linux-proxy-config` | `BUILDFLAG(IS_POSIX) && !BUILDFLAG(IS_MAC) && !BUILDFLAG(IS_ANDROID)` |
| `chrome://sandbox` | `BUILDFLAG(IS_WIN) \|\| BUILDFLAG(IS_LINUX) \|\| BUILDFLAG(IS_CHROMEOS) \|\|  BUILDFLAG(IS_ANDROID)` |
| `chrome://conflicts` | `BUILDFLAG(IS_WIN)` |
| `chrome://nacl` | `BUILDFLAG(ENABLE_NACL)` |
| `chrome://extensions` | `BUILDFLAG(ENABLE_EXTENSIONS)` |
| `chrome://extensions-internals` | `BUILDFLAG(ENABLE_EXTENSIONS)` |
| `chrome://print` | `BUILDFLAG(ENABLE_PRINT_PREVIEW)` |
| `chrome://webrtc-logs` | Unconditional in this list |
| `chrome://cfm-network-settings` | `BUILDFLAG(PLATFORM_CFM)` |
| `chrome://dlp-internals` | `BUILDFLAG(IS_CHROMEOS)` |

### Subpages under chrome://internals

**Source** · [`kChromeInternalsPathURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/121.0.6167.85/chrome/common/webui_url_constants.cc#837).

| URL | Source condition |
| --- | --- |
| `chrome://internals/query-tiles` | `BUILDFLAG(IS_ANDROID)` |
| `chrome://internals/session-service` | `BUILDFLAG(ENABLE_SESSION_SERVICE)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/121.0.6167.85/chrome/common/webui_url_constants.cc#848) · [`third_party/blink/common/chrome_debug_urls.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/121.0.6167.85/third_party/blink/common/chrome_debug_urls.cc).

| URL | Source condition |
| --- | --- |
| `chrome://badcastcrash` | Unconditional in this list |
| `chrome://inducebrowsercrashforrealz` | Unconditional in this list |
| `chrome://inducebrowserdcheckforrealz` | Unconditional in this list |
| `chrome://crash` | Unconditional in this list |
| `chrome://crash/rust` | `BUILDFLAG(ENABLE_RUST_CRASH)` |
| `chrome://crash/rust-overflow` | `(BUILDFLAG(ENABLE_RUST_CRASH)) && (defined(ADDRESS_SANITIZER))` |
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
| `chrome://crash/cfg` | `BUILDFLAG(IS_WIN)` |
| `chrome://heapcorruptioncrash` | `BUILDFLAG(IS_WIN)` |
| `chrome://gpu-java-crash` | `BUILDFLAG(IS_ANDROID)` |
| `chrome://java-crash` | `BUILDFLAG(IS_ANDROID)` |
| `chrome://webuijserror` | `BUILDFLAG(IS_LINUX) \|\| BUILDFLAG(IS_CHROMEOS)` |
| `chrome://quit` | Unconditional in this list |
| `chrome://restart` | Unconditional in this list |

## Desktop Stable builds

**Indexed build** · `121.0.6167.85`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Windows | `121.0.6167.189` | 2024-02-22 | `121.0.6167.187` | [`060bb2de30fb`](https://chromium.googlesource.com/chromium/src/+/060bb2de30fba0f496dd01e06bd9206029758654) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `121.0.6167.187` | 2024-02-20 | `121.0.6167.186` | [`8aaa91f83550`](https://chromium.googlesource.com/chromium/src/+/8aaa91f835509994a9bccd514c496a0d1c2cc9cb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `121.0.6167.185` | 2024-02-15 | `121.0.6167.184` | [`589456ab2664`](https://chromium.googlesource.com/chromium/src/+/589456ab2664db19239adde64df6cbcdb85ebef7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `121.0.6167.186` | 2024-02-14 | `121.0.6167.184` | [`6f54147f2089`](https://chromium.googlesource.com/chromium/src/+/6f54147f20896c29d462c15c7b62fd0d8510cd41) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `121.0.6167.184` | 2024-02-13 | `121.0.6167.160` | [`057a8ae7deb3`](https://chromium.googlesource.com/chromium/src/+/057a8ae7deb3374d0f1b04b36304d236f0136188) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `121.0.6167.184` | 2024-02-13 | `121.0.6167.162` | [`057a8ae7deb3`](https://chromium.googlesource.com/chromium/src/+/057a8ae7deb3374d0f1b04b36304d236f0136188) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `121.0.6167.184` | 2024-02-13 | `121.0.6167.160` | [`057a8ae7deb3`](https://chromium.googlesource.com/chromium/src/+/057a8ae7deb3374d0f1b04b36304d236f0136188) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `121.0.6167.162` | 2024-02-13 | `121.0.6167.161` | [`48987dd4e661`](https://chromium.googlesource.com/chromium/src/+/48987dd4e66167096003ddad5b5caa02357039cd) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `121.0.6167.161` | 2024-02-08 | `121.0.6167.160` | [`5e12f049d7cc`](https://chromium.googlesource.com/chromium/src/+/5e12f049d7ccf22d6d6fe735f04a1dd913c53765) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `121.0.6167.160` | 2024-02-06 | `121.0.6167.139` | [`8e23a63b5dea`](https://chromium.googlesource.com/chromium/src/+/8e23a63b5dead78825bec5ef48f4aeb5698ce21a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `121.0.6167.160` | 2024-02-06 | `121.0.6167.141` | [`8e23a63b5dea`](https://chromium.googlesource.com/chromium/src/+/8e23a63b5dead78825bec5ef48f4aeb5698ce21a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `121.0.6167.160` | 2024-02-06 | `121.0.6167.139` | [`8e23a63b5dea`](https://chromium.googlesource.com/chromium/src/+/8e23a63b5dead78825bec5ef48f4aeb5698ce21a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `121.0.6167.141` | 2024-02-06 | `121.0.6167.140` | [`0902192f0364`](https://chromium.googlesource.com/chromium/src/+/0902192f036487d98ced29dcd0885b065e9109da) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `121.0.6167.140` | 2024-02-01 | `121.0.6167.139` | [`39edf9010df8`](https://chromium.googlesource.com/chromium/src/+/39edf9010df81f5af6e3a7137817588023a2d3c4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `121.0.6167.139` | 2024-01-30 | `121.0.6167.85` | [`a5856993c615`](https://chromium.googlesource.com/chromium/src/+/a5856993c61543d4acbee5f848f1750607e87ba0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/01/stable-channel-update-for-desktop_30.html) |
| Windows | `121.0.6167.139` | 2024-01-30 | `121.0.6167.87` | [`a5856993c615`](https://chromium.googlesource.com/chromium/src/+/a5856993c61543d4acbee5f848f1750607e87ba0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/01/stable-channel-update-for-desktop_30.html) |
| Linux | `121.0.6167.139` | 2024-01-30 | `121.0.6167.85` | [`a5856993c615`](https://chromium.googlesource.com/chromium/src/+/a5856993c61543d4acbee5f848f1750607e87ba0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/01/stable-channel-update-for-desktop_30.html) |
| Windows | `121.0.6167.87` | 2024-01-30 | `121.0.6167.86` | [`8c8d08c028b0`](https://chromium.googlesource.com/chromium/src/+/8c8d08c028b0cd45213e1952a680df4608668e4e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `121.0.6167.86` | 2024-01-29 | `121.0.6167.85` | [`75ef381b9bed`](https://chromium.googlesource.com/chromium/src/+/75ef381b9bed6d26df48aa588780bb4244b0f678) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `121.0.6167.85` | 2024-01-23 | `120.0.6099.224` | [`3f98d690ad7e`](https://chromium.googlesource.com/chromium/src/+/3f98d690ad7e59242ef110144c757b2ac4eef1a2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2024/01/stable-channel-update-for-desktop_23.html) |
| macOS | `121.0.6167.85` | 2024-01-22 | `121.0.6167.75` | [`3f98d690ad7e`](https://chromium.googlesource.com/chromium/src/+/3f98d690ad7e59242ef110144c757b2ac4eef1a2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `121.0.6167.85` | 2024-01-22 | `121.0.6167.75` | [`3f98d690ad7e`](https://chromium.googlesource.com/chromium/src/+/3f98d690ad7e59242ef110144c757b2ac4eef1a2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `121.0.6167.75` | 2024-01-17 | `120.0.6099.234` | [`c3d05be857d4`](https://chromium.googlesource.com/chromium/src/+/c3d05be857d4a7fb8de7443128bc234139b24c36) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `121.0.6167.75` | 2024-01-17 | `120.0.6099.226` | [`c3d05be857d4`](https://chromium.googlesource.com/chromium/src/+/c3d05be857d4a7fb8de7443128bc234139b24c36) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
