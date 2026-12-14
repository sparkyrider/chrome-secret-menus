# Chrome 120

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 121 →](chrome-121.md) · [← Chrome 119](chrome-119.md)

**Stable announcement** · [December 5, 2023](https://chromereleases.googleblog.com/2023/12/stable-channel-update-for-desktop.html) · Indexed build `120.0.6099.62`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/120.0.6099.62) · [Source inventory JSON](../../data/source/chrome-120.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

The macOS arm64 Chrome for Testing build exited during startup on the capture host. The URL inventory comes from the Chromium release tag.

[Screenshots from Chrome for Testing 120.0.6099.62](../screenshots/builds/chrome-for-testing-120.0.6099.62-linux-x64.md).

## Changes from the previous release

See [Chrome 119](chrome-119.md) for the preceding release. The evidence changed from runtime capture to release source across this boundary.

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/120.0.6099.62/chrome/common/webui_url_constants.cc#682) · [`components/commerce/core/commerce_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/120.0.6099.62/components/commerce/core/commerce_constants.cc) · [`components/history_clusters/history_clusters_internals/webui/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/120.0.6099.62/components/history_clusters/history_clusters_internals/webui/url_constants.cc) · [`components/optimization_guide/optimization_guide_internals/webui/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/120.0.6099.62/components/optimization_guide/optimization_guide_internals/webui/url_constants.cc) · [`components/password_manager/content/common/web_ui_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/120.0.6099.62/components/password_manager/content/common/web_ui_constants.cc) · [`components/safe_browsing/core/common/web_ui_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/120.0.6099.62/components/safe_browsing/core/common/web_ui_constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/120.0.6099.62/content/public/common/url_constants.cc).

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

**Source** · [`kChromeInternalsPathURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/120.0.6099.62/chrome/common/webui_url_constants.cc#850).

| URL | Source condition |
| --- | --- |
| `chrome://internals/query-tiles` | `BUILDFLAG(IS_ANDROID)` |
| `chrome://internals/session-service` | `BUILDFLAG(ENABLE_SESSION_SERVICE)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/120.0.6099.62/chrome/common/webui_url_constants.cc#861) · [`third_party/blink/common/chrome_debug_urls.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/120.0.6099.62/third_party/blink/common/chrome_debug_urls.cc).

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

**Indexed build** · `120.0.6099.62`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Windows | `120.0.6099.227` | 2024-01-22 | `120.0.6099.226` | [`f4c8a823bbb6`](https://chromium.googlesource.com/chromium/src/+/f4c8a823bbb6bd14326e9b04cc97079dacdd049d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `120.0.6099.225` | 2024-01-18 | `120.0.6099.224` | [`6d3cc0dac505`](https://chromium.googlesource.com/chromium/src/+/6d3cc0dac5057925e096b1329680124b19f35842) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `120.0.6099.226` | 2024-01-17 | `120.0.6099.224` | [`5b1c410cfbc1`](https://chromium.googlesource.com/chromium/src/+/5b1c410cfbc1d853b200eed08b5d024a6236c90d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `120.0.6099.234` | 2024-01-16 | `120.0.6099.216` | [`ad76543128c3`](https://chromium.googlesource.com/chromium/src/+/ad76543128c308a9afdfc1ecf5b3f714886446c1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `120.0.6099.224` | 2024-01-16 | `120.0.6099.218` | [`3587067cafd6`](https://chromium.googlesource.com/chromium/src/+/3587067cafd6f5b1e567380acb485d96e623ef39) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `120.0.6099.224` | 2024-01-16 | `120.0.6099.216` | [`3587067cafd6`](https://chromium.googlesource.com/chromium/src/+/3587067cafd6f5b1e567380acb485d96e623ef39) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `120.0.6099.218` | 2024-01-16 | `120.0.6099.217` | [`1b4a7e31f17f`](https://chromium.googlesource.com/chromium/src/+/1b4a7e31f17fa7c101de21d8e78a8f258a2981be) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `120.0.6099.217` | 2024-01-11 | `120.0.6099.216` | [`faa8215dc18e`](https://chromium.googlesource.com/chromium/src/+/faa8215dc18ead4d13b9081f9a322513418cca5b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `120.0.6099.216` | 2024-01-09 | `120.0.6099.199` | [`c89e9d30198b`](https://chromium.googlesource.com/chromium/src/+/c89e9d30198bc4e9e7711e2b90b9602cdd50e448) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `120.0.6099.216` | 2024-01-09 | `120.0.6099.201` | [`c89e9d30198b`](https://chromium.googlesource.com/chromium/src/+/c89e9d30198bc4e9e7711e2b90b9602cdd50e448) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `120.0.6099.216` | 2024-01-09 | `120.0.6099.199` | [`c89e9d30198b`](https://chromium.googlesource.com/chromium/src/+/c89e9d30198bc4e9e7711e2b90b9602cdd50e448) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `120.0.6099.201` | 2024-01-09 | `120.0.6099.200` | [`cb8df0d72059`](https://chromium.googlesource.com/chromium/src/+/cb8df0d720590eec497a5f222cc8e530305efd63) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `120.0.6099.200` | 2024-01-08 | `120.0.6099.199` | [`ee5f9035a08a`](https://chromium.googlesource.com/chromium/src/+/ee5f9035a08a8d673f4304eb6b707fdc909712fd) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `120.0.6099.199` | 2024-01-03 | `120.0.6099.129` | [`4c400b5eade7`](https://chromium.googlesource.com/chromium/src/+/4c400b5eade71f580ad9e320a2c4634dc5a0a0f9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `120.0.6099.199` | 2024-01-03 | `120.0.6099.131` | [`4c400b5eade7`](https://chromium.googlesource.com/chromium/src/+/4c400b5eade71f580ad9e320a2c4634dc5a0a0f9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `120.0.6099.199` | 2024-01-03 | `120.0.6099.129` | [`4c400b5eade7`](https://chromium.googlesource.com/chromium/src/+/4c400b5eade71f580ad9e320a2c4634dc5a0a0f9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `120.0.6099.131` | 2024-01-03 | `120.0.6099.130` | [`17b2d432097e`](https://chromium.googlesource.com/chromium/src/+/17b2d432097ecad2d3ffbf164702d76445eca0f5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `120.0.6099.130` | 2023-12-26 | `120.0.6099.129` | [`5e1db4a273ac`](https://chromium.googlesource.com/chromium/src/+/5e1db4a273ac5792434e88a3908aae1e75017c1c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `120.0.6099.129` | 2023-12-20 | `120.0.6099.109` | [`204016af461e`](https://chromium.googlesource.com/chromium/src/+/204016af461e03117aa3858b51ba4534c7cfda81) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/12/stable-channel-update-for-desktop_20.html) |
| Windows | `120.0.6099.129` | 2023-12-20 | `120.0.6099.111` | [`204016af461e`](https://chromium.googlesource.com/chromium/src/+/204016af461e03117aa3858b51ba4534c7cfda81) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/12/stable-channel-update-for-desktop_20.html) |
| Linux | `120.0.6099.129` | 2023-12-20 | `120.0.6099.109` | [`204016af461e`](https://chromium.googlesource.com/chromium/src/+/204016af461e03117aa3858b51ba4534c7cfda81) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/12/stable-channel-update-for-desktop_20.html) |
| Windows | `120.0.6099.111` | 2023-12-20 | `120.0.6099.110` | [`ddaddc27f517`](https://chromium.googlesource.com/chromium/src/+/ddaddc27f517b18d2c7fef89f62a86592a6a4d17) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `120.0.6099.110` | 2023-12-18 | `120.0.6099.109` | [`594ec8f6f639`](https://chromium.googlesource.com/chromium/src/+/594ec8f6f639cb81d259d7dff1e52e5dba3ea258) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `120.0.6099.109` | 2023-12-13 | `120.0.6099.72` | [`3419140ab665`](https://chromium.googlesource.com/chromium/src/+/3419140ab665596f21b385ce136419fde0924272) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `120.0.6099.72` | 2023-12-13 | `120.0.6099.71` | [`b1ed4c76bffa`](https://chromium.googlesource.com/chromium/src/+/b1ed4c76bffab7e48995ec60c4b26c7671c7a22b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `120.0.6099.109` | 2023-12-12 | `120.0.6099.71` | [`3419140ab665`](https://chromium.googlesource.com/chromium/src/+/3419140ab665596f21b385ce136419fde0924272) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/12/stable-channel-update-for-desktop_12.html) |
| Linux | `120.0.6099.109` | 2023-12-12 | `120.0.6099.71` | [`3419140ab665`](https://chromium.googlesource.com/chromium/src/+/3419140ab665596f21b385ce136419fde0924272) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/12/stable-channel-update-for-desktop_12.html) |
| macOS | `120.0.6099.71` | 2023-12-06 | `120.0.6099.62` | [`9729082fe617`](https://chromium.googlesource.com/chromium/src/+/9729082fe6174c0a371fc66501f5efc5d69d3d2b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/12/stable-channel-update-for-desktop_6.html) |
| Windows | `120.0.6099.71` | 2023-12-06 | `120.0.6099.62` | [`9729082fe617`](https://chromium.googlesource.com/chromium/src/+/9729082fe6174c0a371fc66501f5efc5d69d3d2b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/12/stable-channel-update-for-desktop_6.html) |
| Linux | `120.0.6099.71` | 2023-12-06 | `120.0.6099.62` | [`9729082fe617`](https://chromium.googlesource.com/chromium/src/+/9729082fe6174c0a371fc66501f5efc5d69d3d2b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/12/stable-channel-update-for-desktop_6.html) |
| Linux | `120.0.6099.62` | 2023-12-05 | `119.0.6045.199` | [`93ab19d804d4`](https://chromium.googlesource.com/chromium/src/+/93ab19d804d479b507c4694305631dfb65f8e930) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/12/stable-channel-update-for-desktop.html) |
| macOS | `120.0.6099.62` | 2023-12-04 | `120.0.6099.56` | [`93ab19d804d4`](https://chromium.googlesource.com/chromium/src/+/93ab19d804d479b507c4694305631dfb65f8e930) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `120.0.6099.62` | 2023-12-04 | `120.0.6099.56` | [`93ab19d804d4`](https://chromium.googlesource.com/chromium/src/+/93ab19d804d479b507c4694305631dfb65f8e930) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `120.0.6099.56` | 2023-11-29 | `119.0.6045.199` | [`6c113a63907f`](https://chromium.googlesource.com/chromium/src/+/6c113a63907f2b0468288966c54b3a02a5c9ee4e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `120.0.6099.56` | 2023-11-29 | `119.0.6045.201` | [`6c113a63907f`](https://chromium.googlesource.com/chromium/src/+/6c113a63907f2b0468288966c54b3a02a5c9ee4e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
