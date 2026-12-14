# Chrome 112

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 113 →](chrome-113.md) · [← Chrome 111](chrome-111.md)

**Stable announcement** · [April 4, 2023](https://chromereleases.googleblog.com/2023/04/stable-channel-update-for-desktop.html) · Indexed build `112.0.5615.49`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/112.0.5615.49) · [Source inventory JSON](../../data/source/chrome-112.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

[Screenshots from archived Chromium 112.0.5615.0](../screenshots/builds/chromium-112.0.5615.0-macos-arm64.md).

## Changes from the previous release

Compared with [Chrome 111](chrome-111.md). Entries describe what each captured or source-defined list contains.

### Changes in Commands listed for debugging

| URL | Observation | Chrome 111 | This release |
| --- | --- | --- | --- |
| `chrome://crash/rust` | Entered this list | — | BUILDFLAG(BUILD_RUST_CRASH) |
| `chrome://crash/rust-overflow` | Entered this list | — | (BUILDFLAG(BUILD_RUST_CRASH)) && (defined(ADDRESS_SANITIZER)) |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/112.0.5615.49/chrome/common/webui_url_constants.cc#665) · [`components/history_clusters/history_clusters_internals/webui/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/112.0.5615.49/components/history_clusters/history_clusters_internals/webui/url_constants.cc) · [`components/optimization_guide/optimization_guide_internals/webui/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/112.0.5615.49/components/optimization_guide/optimization_guide_internals/webui/url_constants.cc) · [`components/password_manager/content/common/web_ui_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/112.0.5615.49/components/password_manager/content/common/web_ui_constants.cc) · [`components/safe_browsing/core/common/web_ui_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/112.0.5615.49/components/safe_browsing/core/common/web_ui_constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/112.0.5615.49/content/public/common/url_constants.cc).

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
| `chrome://metrics-internals` | Unconditional in this list |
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

**Source** · [`kChromeInternalsPathURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/112.0.5615.49/chrome/common/webui_url_constants.cc#820).

| URL | Source condition |
| --- | --- |
| `chrome://internals/query-tiles` | `BUILDFLAG(IS_ANDROID)` |
| `chrome://internals/session-service` | `BUILDFLAG(ENABLE_SESSION_SERVICE)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/112.0.5615.49/chrome/common/webui_url_constants.cc#831) · [`third_party/blink/common/chrome_debug_urls.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/112.0.5615.49/third_party/blink/common/chrome_debug_urls.cc).

| URL | Source condition |
| --- | --- |
| `chrome://badcastcrash` | Unconditional in this list |
| `chrome://inducebrowsercrashforrealz` | Unconditional in this list |
| `chrome://inducebrowserdcheckforrealz` | Unconditional in this list |
| `chrome://crash` | Unconditional in this list |
| `chrome://crash/rust` | `BUILDFLAG(BUILD_RUST_CRASH)` |
| `chrome://crash/rust-overflow` | `(BUILDFLAG(BUILD_RUST_CRASH)) && (defined(ADDRESS_SANITIZER))` |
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

**Indexed build** · `112.0.5615.49`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Windows | `112.0.5615.139` | 2023-04-26 | `112.0.5615.138` | [`e731d58a8886`](https://chromium.googlesource.com/chromium/src/+/e731d58a88864af7b36d27468b6878fe8dc1c7be) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `112.0.5615.165` | 2023-04-19 | `112.0.5615.121` | [`8f04584cedc1`](https://chromium.googlesource.com/chromium/src/+/8f04584cedc16c1990a92db09ac3200db533cbfe) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `112.0.5615.138` | 2023-04-18 | `112.0.5615.137` | [`f4d3663b2bc5`](https://chromium.googlesource.com/chromium/src/+/f4d3663b2bc56c1ed6001006535fd35f14b9f80a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `112.0.5615.137` | 2023-04-18 | `112.0.5615.121` | [`f061237b231e`](https://chromium.googlesource.com/chromium/src/+/f061237b231ede027a2417b85219d0c4c894dc8c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/04/stable-channel-update-for-desktop_18.html) |
| Windows | `112.0.5615.137` | 2023-04-18 | `112.0.5615.122` | [`f061237b231e`](https://chromium.googlesource.com/chromium/src/+/f061237b231ede027a2417b85219d0c4c894dc8c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/04/stable-channel-update-for-desktop_18.html) |
| Windows | `112.0.5615.122` | 2023-04-18 | `112.0.5615.121` | [`e449c78e3b61`](https://chromium.googlesource.com/chromium/src/+/e449c78e3b618929bd2bbec2ecbf9ad1f1aba7b8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `112.0.5615.121` | 2023-04-14 | `112.0.5615.49` | [`feb68966c550`](https://chromium.googlesource.com/chromium/src/+/feb68966c5503926af91a0d81a3f046140625b27) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/04/stable-channel-update-for-desktop_14.html) |
| Windows | `112.0.5615.121` | 2023-04-14 | `112.0.5615.87` | [`feb68966c550`](https://chromium.googlesource.com/chromium/src/+/feb68966c5503926af91a0d81a3f046140625b27) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/04/stable-channel-update-for-desktop_14.html) |
| Linux | `112.0.5615.121` | 2023-04-14 | `112.0.5615.49` | [`feb68966c550`](https://chromium.googlesource.com/chromium/src/+/feb68966c5503926af91a0d81a3f046140625b27) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/04/stable-channel-update-for-desktop_14.html) |
| Windows | `112.0.5615.87` | 2023-04-12 | `112.0.5615.86` | [`7843fb10a32c`](https://chromium.googlesource.com/chromium/src/+/7843fb10a32c3707495dc3bb0de801f7b3745721) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `112.0.5615.86` | 2023-04-12 | `112.0.5615.50` | [`64db3648ead2`](https://chromium.googlesource.com/chromium/src/+/64db3648ead20d9536545bbe7a3095219a1072af) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/04/stable-channel-update-for-desktop_12.html) |
| Windows | `112.0.5615.50` | 2023-04-04 | `112.0.5615.49` | [`5ad373727910`](https://chromium.googlesource.com/chromium/src/+/5ad373727910d86fb21e98e5ab7c6b555801ba59) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `112.0.5615.49` | 2023-04-04 | `111.0.5563.146` | [`8e1a51271137`](https://chromium.googlesource.com/chromium/src/+/8e1a5127113793e25c8192936365df9c2b0fa496) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2023/04/stable-channel-update-for-desktop.html) |
| macOS | `112.0.5615.49` | 2023-03-29 | `111.0.5563.146` | [`8e1a51271137`](https://chromium.googlesource.com/chromium/src/+/8e1a5127113793e25c8192936365df9c2b0fa496) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `112.0.5615.49` | 2023-03-29 | `111.0.5563.148` | [`8e1a51271137`](https://chromium.googlesource.com/chromium/src/+/8e1a5127113793e25c8192936365df9c2b0fa496) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
