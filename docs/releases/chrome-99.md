# Chrome 99

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 100 →](chrome-100.md) · [← Chrome 98](chrome-98.md)

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/99.0.4844.51) · [Source inventory JSON](../../data/source/chrome-99.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

[Screenshots from archived Chromium 99.0.4844.0](../screenshots/builds/chromium-99.0.4844.0-macos-arm64.md).

## Visual changes

- [Chromium redesigns the Downloads toolbar](../screenshots/visual-changes.md#chromium-redesigns-the-downloads-toolbar)

Related guides · [`chrome://downloads`](../urls/downloads.md)

## Changes from the previous release

Compared with [Chrome 98](chrome-98.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 98 | This release |
| --- | --- | --- | --- |
| `chrome://app-service-internals` | Build condition changed | !defined(OS_ANDROID) | !BUILDFLAG(IS_ANDROID) |
| `chrome://apps` | Build condition changed | (!defined(OS_ANDROID)) && (!BUILDFLAG(IS_CHROMEOS_ASH)) | (!BUILDFLAG(IS_ANDROID)) && (!BUILDFLAG(IS_CHROMEOS_ASH)) |
| `chrome://bookmarks` | Build condition changed | !defined(OS_ANDROID) | !BUILDFLAG(IS_ANDROID) |
| `chrome://conflicts` | Build condition changed | defined(OS_WIN) | BUILDFLAG(IS_WIN) |
| `chrome://connectors-internals` | Build condition changed | defined(OS_WIN) \|\| defined(OS_MAC) \|\| defined(OS_LINUX) \|\|  defined(OS_CHROMEOS) | BUILDFLAG(IS_WIN) \|\| BUILDFLAG(IS_MAC) \|\| BUILDFLAG(IS_LINUX) \|\|  BUILDFLAG(IS_CHROMEOS) |
| `chrome://discards` | Build condition changed | defined(OS_WIN) \|\| defined(OS_MAC) \|\| defined(OS_LINUX) \|\|  defined(OS_CHROMEOS) | BUILDFLAG(IS_WIN) \|\| BUILDFLAG(IS_MAC) \|\| BUILDFLAG(IS_LINUX) \|\|  BUILDFLAG(IS_CHROMEOS) |
| `chrome://downloads` | Build condition changed | !defined(OS_ANDROID) | !BUILDFLAG(IS_ANDROID) |
| `chrome://explore-sites-internals` | Build condition changed | defined(OS_ANDROID) | BUILDFLAG(IS_ANDROID) |
| `chrome://help` | Build condition changed | !defined(OS_ANDROID) | !BUILDFLAG(IS_ANDROID) |
| `chrome://inspect` | Build condition changed | !defined(OS_ANDROID) | !BUILDFLAG(IS_ANDROID) |
| `chrome://linux-proxy-config` | Build condition changed | defined(OS_POSIX) && !defined(OS_MAC) && !defined(OS_ANDROID) | BUILDFLAG(IS_POSIX) && !BUILDFLAG(IS_MAC) && !BUILDFLAG(IS_ANDROID) |
| `chrome://management` | Build condition changed | !defined(OS_ANDROID) | !BUILDFLAG(IS_ANDROID) |
| `chrome://new-tab-page` | Build condition changed | !defined(OS_ANDROID) | !BUILDFLAG(IS_ANDROID) |
| `chrome://new-tab-page-third-party` | Build condition changed | !defined(OS_ANDROID) | !BUILDFLAG(IS_ANDROID) |
| `chrome://offline-internals` | Build condition changed | defined(OS_ANDROID) | BUILDFLAG(IS_ANDROID) |
| `chrome://quota-internals-2` | Entered this list | — | Always listed |
| `chrome://sandbox` | Build condition changed | defined(OS_WIN) \|\| defined(OS_LINUX) \|\| defined(OS_CHROMEOS) \|\|  defined(OS_ANDROID) | BUILDFLAG(IS_WIN) \|\| BUILDFLAG(IS_LINUX) \|\| BUILDFLAG(IS_CHROMEOS) \|\|  BUILDFLAG(IS_ANDROID) |
| `chrome://settings` | Build condition changed | !defined(OS_ANDROID) | !BUILDFLAG(IS_ANDROID) |
| `chrome://snippets-internals` | Build condition changed | defined(OS_ANDROID) | BUILDFLAG(IS_ANDROID) |
| `chrome://system` | Build condition changed | !defined(OS_ANDROID) | !BUILDFLAG(IS_ANDROID) |
| `chrome://terms` | Build condition changed | !defined(OS_ANDROID) | !BUILDFLAG(IS_ANDROID) |
| `chrome://tracing` | Build condition changed | !defined(OS_ANDROID) | !BUILDFLAG(IS_ANDROID) |
| `chrome://web-app-internals` | Build condition changed | !defined(OS_ANDROID) | !BUILDFLAG(IS_ANDROID) |
| `chrome://webapks` | Build condition changed | defined(OS_ANDROID) | BUILDFLAG(IS_ANDROID) |
| `chrome://whats-new` | Build condition changed | !defined(OS_ANDROID) | !BUILDFLAG(IS_ANDROID) |

### Changes in Subpages under chrome://internals

| URL | Observation | Chrome 98 | This release |
| --- | --- | --- | --- |
| `chrome://internals/query-tiles` | Build condition changed | defined(OS_ANDROID) | BUILDFLAG(IS_ANDROID) |

### Changes in Commands listed for debugging

| URL | Observation | Chrome 98 | This release |
| --- | --- | --- | --- |
| `chrome://gpu-java-crash` | Build condition changed | defined(OS_ANDROID) | BUILDFLAG(IS_ANDROID) |
| `chrome://heapcorruptioncrash` | Build condition changed | defined(OS_WIN) | BUILDFLAG(IS_WIN) |
| `chrome://inducebrowserheapcorruption` | Build condition changed | defined(OS_WIN) | BUILDFLAG(IS_WIN) |
| `chrome://java-crash` | Build condition changed | defined(OS_ANDROID) | BUILDFLAG(IS_ANDROID) |
| `chrome://webuijserror` | Build condition changed | defined(OS_LINUX) \|\| defined(OS_CHROMEOS) | BUILDFLAG(IS_LINUX) \|\| BUILDFLAG(IS_CHROMEOS) |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/99.0.4844.51/chrome/common/webui_url_constants.cc#562) · [`components/safe_browsing/core/common/web_ui_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/99.0.4844.51/components/safe_browsing/core/common/web_ui_constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/99.0.4844.51/content/public/common/url_constants.cc).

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
| `chrome://floc-internals` | Unconditional in this list |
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
| `chrome://quota-internals-2` | Unconditional in this list |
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
| `chrome://conversion-internals` | Unconditional in this list |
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
| `chrome://linux-proxy-config` | `BUILDFLAG(IS_POSIX) && !BUILDFLAG(IS_MAC) && !BUILDFLAG(IS_ANDROID)` |
| `chrome://sandbox` | `BUILDFLAG(IS_WIN) \|\| BUILDFLAG(IS_LINUX) \|\| BUILDFLAG(IS_CHROMEOS) \|\|  BUILDFLAG(IS_ANDROID)` |
| `chrome://conflicts` | `BUILDFLAG(IS_WIN)` |
| `chrome://nacl` | `BUILDFLAG(ENABLE_NACL)` |
| `chrome://extensions` | `BUILDFLAG(ENABLE_EXTENSIONS)` |
| `chrome://print` | `BUILDFLAG(ENABLE_PRINT_PREVIEW)` |
| `chrome://webrtc-logs` | Unconditional in this list |
| `chrome://cfm-network-settings` | `BUILDFLAG(PLATFORM_CFM)` |

### Subpages under chrome://internals

**Source** · [`kChromeInternalsPathURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/99.0.4844.51/chrome/common/webui_url_constants.cc#706).

| URL | Source condition |
| --- | --- |
| `chrome://internals/query-tiles` | `BUILDFLAG(IS_ANDROID)` |
| `chrome://internals/session-service` | `BUILDFLAG(ENABLE_SESSION_SERVICE)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/99.0.4844.51/chrome/common/webui_url_constants.cc#717) · [`third_party/blink/common/chrome_debug_urls.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/99.0.4844.51/third_party/blink/common/chrome_debug_urls.cc).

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

**Announcement for the indexed build** · 2022-03-01 · [Chrome Releases](https://chromereleases.googleblog.com/2022/03/stable-channel-update-for-desktop.html).

**Indexed build** · `99.0.4844.51`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `99.0.4844.84` | 2022-03-25 | `99.0.4844.83` | [`db667b7cd737`](https://chromium.googlesource.com/chromium/src/+/db667b7cd7370c4ea638749bdea29e09711e02e7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/03/stable-channel-update-for-desktop_25.html) |
| Windows | `99.0.4844.84` | 2022-03-25 | `99.0.4844.82` | [`db667b7cd737`](https://chromium.googlesource.com/chromium/src/+/db667b7cd7370c4ea638749bdea29e09711e02e7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/03/stable-channel-update-for-desktop_25.html) |
| Linux | `99.0.4844.84` | 2022-03-25 | `99.0.4844.82` | [`db667b7cd737`](https://chromium.googlesource.com/chromium/src/+/db667b7cd7370c4ea638749bdea29e09711e02e7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/03/stable-channel-update-for-desktop_25.html) |
| macOS | `99.0.4844.83` | 2022-03-20 | `99.0.4844.74` | [`bae588f97dd8`](https://chromium.googlesource.com/chromium/src/+/bae588f97dd8f9eae72e397facace396dd98c493) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/03/stable-channel-update-for-desktop_20.html) |
| Windows | `99.0.4844.82` | 2022-03-20 | `99.0.4844.74` | [`b4626c9646a2`](https://chromium.googlesource.com/chromium/src/+/b4626c9646a235c9572d0e0140175fa3b359bab1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/03/stable-channel-update-for-desktop_20.html) |
| Linux | `99.0.4844.82` | 2022-03-20 | `99.0.4844.74` | [`b4626c9646a2`](https://chromium.googlesource.com/chromium/src/+/b4626c9646a235c9572d0e0140175fa3b359bab1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/03/stable-channel-update-for-desktop_20.html) |
| macOS | `99.0.4844.74` | 2022-03-15 | `99.0.4844.51` | [`799634187a46`](https://chromium.googlesource.com/chromium/src/+/799634187a46681113011bd6e14c5feb2db145e6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/03/stable-channel-update-for-desktop_15.html) |
| Windows | `99.0.4844.74` | 2022-03-15 | `99.0.4844.51` | [`799634187a46`](https://chromium.googlesource.com/chromium/src/+/799634187a46681113011bd6e14c5feb2db145e6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/03/stable-channel-update-for-desktop_15.html) |
| Linux | `99.0.4844.74` | 2022-03-15 | `99.0.4844.51` | [`799634187a46`](https://chromium.googlesource.com/chromium/src/+/799634187a46681113011bd6e14c5feb2db145e6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/03/stable-channel-update-for-desktop_15.html) |
| macOS | `99.0.4844.51` | 2022-03-01 | `98.0.4758.109` | [`76f0c6da1542`](https://chromium.googlesource.com/chromium/src/+/76f0c6da1542cef970137d8fd354b25283390554) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/03/stable-channel-update-for-desktop.html) |
| Windows | `99.0.4844.51` | 2022-03-01 | `98.0.4758.102` | [`76f0c6da1542`](https://chromium.googlesource.com/chromium/src/+/76f0c6da1542cef970137d8fd354b25283390554) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/03/stable-channel-update-for-desktop.html) |
| Linux | `99.0.4844.51` | 2022-03-01 | `98.0.4758.102` | [`76f0c6da1542`](https://chromium.googlesource.com/chromium/src/+/76f0c6da1542cef970137d8fd354b25283390554) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2022/03/stable-channel-update-for-desktop.html) |
