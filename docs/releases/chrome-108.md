# Chrome 108

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 109 →](chrome-109.md) · [← Chrome 107](chrome-107.md)

**Stable announcement** · [November 29, 2022](https://chromereleases.googleblog.com/2022/11/stable-channel-update-for-desktop_29.html) · Indexed build `108.0.5359.71`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/108.0.5359.71) · [Source inventory JSON](../../data/source/chrome-108.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

[Screenshots from archived Chromium 108.0.5359.0](../screenshots/builds/chromium-108.0.5359.0-linux-x64.md).

## Changes from the previous release

Comparable inventories match [Chrome 107](chrome-107.md).

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/108.0.5359.71/chrome/common/webui_url_constants.cc#626) · [`components/history_clusters/history_clusters_internals/webui/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/108.0.5359.71/components/history_clusters/history_clusters_internals/webui/url_constants.cc) · [`components/optimization_guide/optimization_guide_internals/webui/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/108.0.5359.71/components/optimization_guide/optimization_guide_internals/webui/url_constants.cc) · [`components/safe_browsing/core/common/web_ui_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/108.0.5359.71/components/safe_browsing/core/common/web_ui_constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/108.0.5359.71/content/public/common/url_constants.cc).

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
| `chrome://invalidations` | Unconditional in this list |
| `chrome://local-state` | Unconditional in this list |
| `chrome://management` | `!BUILDFLAG(IS_ANDROID)` |
| `chrome://media-engagement` | Unconditional in this list |
| `chrome://net-export` | Unconditional in this list |
| `chrome://net-internals` | Unconditional in this list |
| `chrome://newtab` | Unconditional in this list |
| `chrome://omnibox` | Unconditional in this list |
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
| `chrome://ntp-tiles-internals` | Unconditional in this list |
| `chrome://safe-browsing` | Unconditional in this list |
| `chrome://sync-internals` | Unconditional in this list |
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

### Subpages under chrome://internals

**Source** · [`kChromeInternalsPathURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/108.0.5359.71/chrome/common/webui_url_constants.cc#781).

| URL | Source condition |
| --- | --- |
| `chrome://internals/query-tiles` | `BUILDFLAG(IS_ANDROID)` |
| `chrome://internals/session-service` | `BUILDFLAG(ENABLE_SESSION_SERVICE)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/108.0.5359.71/chrome/common/webui_url_constants.cc#792) · [`third_party/blink/common/chrome_debug_urls.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/108.0.5359.71/third_party/blink/common/chrome_debug_urls.cc).

| URL | Source condition |
| --- | --- |
| `chrome://badcastcrash` | Unconditional in this list |
| `chrome://inducebrowsercrashforrealz` | Unconditional in this list |
| `chrome://inducebrowserdcheckforrealz` | Unconditional in this list |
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
| `chrome://crash/cfg` | `BUILDFLAG(IS_WIN)` |
| `chrome://heapcorruptioncrash` | `BUILDFLAG(IS_WIN)` |
| `chrome://gpu-java-crash` | `BUILDFLAG(IS_ANDROID)` |
| `chrome://java-crash` | `BUILDFLAG(IS_ANDROID)` |
| `chrome://webuijserror` | `BUILDFLAG(IS_LINUX) \|\| BUILDFLAG(IS_CHROMEOS)` |
| `chrome://quit` | Unconditional in this list |
| `chrome://restart` | Unconditional in this list |

## Desktop Stable builds

**Indexed build** · `108.0.5359.71`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Windows | `108.0.5359.126` | 2023-01-10 | `108.0.5359.125` | [`78de58856b3a`](https://chromium.googlesource.com/chromium/src/+/78de58856b3a80201e81673d9113e7fda270ad06) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `108.0.5359.125` | 2022-12-13 | `108.0.5359.124` | [`5b477e094962`](https://chromium.googlesource.com/chromium/src/+/5b477e094962242f87536cc5089044bd37c0f052) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/12/stable-channel-update-for-desktop_13.html) |
| macOS | `108.0.5359.124` | 2022-12-13 | `108.0.5359.98` | [`4979aeac5db0`](https://chromium.googlesource.com/chromium/src/+/4979aeac5db0ccb0efae4b892fd6bb3365e19228) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/12/stable-channel-update-for-desktop_13.html) |
| Windows | `108.0.5359.124` | 2022-12-13 | `108.0.5359.100` | [`4979aeac5db0`](https://chromium.googlesource.com/chromium/src/+/4979aeac5db0ccb0efae4b892fd6bb3365e19228) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/12/stable-channel-update-for-desktop_13.html) |
| Linux | `108.0.5359.124` | 2022-12-13 | `108.0.5359.98` | [`4979aeac5db0`](https://chromium.googlesource.com/chromium/src/+/4979aeac5db0ccb0efae4b892fd6bb3365e19228) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/12/stable-channel-update-for-desktop_13.html) |
| Windows | `108.0.5359.100` | 2022-12-13 | `108.0.5359.99` | [`88104b0459ad`](https://chromium.googlesource.com/chromium/src/+/88104b0459ad98606ce9aa86aec8af461dc5135a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `108.0.5359.99` | 2022-12-07 | `108.0.5359.98` | [`b8dda25b72e1`](https://chromium.googlesource.com/chromium/src/+/b8dda25b72e15716cba5377c239ebaaf2bdb93b7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/12/stable-channel-update-for-desktop_7.html) |
| macOS | `108.0.5359.98` | 2022-12-07 | `108.0.5359.94` | [`e850f8958892`](https://chromium.googlesource.com/chromium/src/+/e850f89588927c47fefff2b408f031ac23bfb05d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/12/stable-channel-update-for-desktop_7.html) |
| Windows | `108.0.5359.98` | 2022-12-07 | `108.0.5359.96` | [`e850f8958892`](https://chromium.googlesource.com/chromium/src/+/e850f89588927c47fefff2b408f031ac23bfb05d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/12/stable-channel-update-for-desktop_7.html) |
| Linux | `108.0.5359.98` | 2022-12-07 | `108.0.5359.94` | [`e850f8958892`](https://chromium.googlesource.com/chromium/src/+/e850f89588927c47fefff2b408f031ac23bfb05d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/12/stable-channel-update-for-desktop_7.html) |
| Windows | `108.0.5359.96` | 2022-12-07 | `108.0.5359.95` | [`d593e0e4f0da`](https://chromium.googlesource.com/chromium/src/+/d593e0e4f0da04039ad9746e16042e5fe8972b75) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `108.0.5359.95` | 2022-12-02 | `108.0.5359.94` | [`627e9e46e1b0`](https://chromium.googlesource.com/chromium/src/+/627e9e46e1b043f9ae94d056f349764afef5917f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `108.0.5359.94` | 2022-12-02 | `108.0.5359.71` | [`953bb1be00fe`](https://chromium.googlesource.com/chromium/src/+/953bb1be00feceebe62e78249f83683333ece72c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/12/stable-channel-update-for-desktop.html) |
| Windows | `108.0.5359.94` | 2022-12-02 | `108.0.5359.73` | [`953bb1be00fe`](https://chromium.googlesource.com/chromium/src/+/953bb1be00feceebe62e78249f83683333ece72c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/12/stable-channel-update-for-desktop.html) |
| Linux | `108.0.5359.94` | 2022-12-02 | `108.0.5359.71` | [`953bb1be00fe`](https://chromium.googlesource.com/chromium/src/+/953bb1be00feceebe62e78249f83683333ece72c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/12/stable-channel-update-for-desktop.html) |
| Windows | `108.0.5359.73` | 2022-12-02 | `108.0.5359.72` | [`635d07a00515`](https://chromium.googlesource.com/chromium/src/+/635d07a005158d435fc47a1298337801c7e3ca49) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `108.0.5359.72` | 2022-11-29 | `108.0.5359.71` | [`9133c0cc9803`](https://chromium.googlesource.com/chromium/src/+/9133c0cc9803bf2fcdf36afe0cf92af0b003c494) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `108.0.5359.71` | 2022-11-29 | `107.0.5304.121` | [`bc8aa10cc704`](https://chromium.googlesource.com/chromium/src/+/bc8aa10cc7044a60ece07cd8ec1730870071da04) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/11/stable-channel-update-for-desktop_29.html) |
| Windows | `108.0.5359.71` | 2022-11-29 | `107.0.5304.123` | [`bc8aa10cc704`](https://chromium.googlesource.com/chromium/src/+/bc8aa10cc7044a60ece07cd8ec1730870071da04) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/11/stable-channel-update-for-desktop_29.html) |
| Linux | `108.0.5359.71` | 2022-11-29 | `107.0.5304.121` | [`bc8aa10cc704`](https://chromium.googlesource.com/chromium/src/+/bc8aa10cc7044a60ece07cd8ec1730870071da04) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/11/stable-channel-update-for-desktop_29.html) |
