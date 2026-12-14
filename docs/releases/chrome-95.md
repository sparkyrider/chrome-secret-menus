# Chrome 95

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 96 →](chrome-96.md) · [← Chrome 94](chrome-94.md)

**Stable announcement** · [October 19, 2021](https://chromereleases.googleblog.com/2021/10/stable-channel-update-for-desktop_19.html) · Indexed build `95.0.4638.54`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/95.0.4638.54) · [Source inventory JSON](../../data/source/chrome-95.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

[Screenshots from archived Chromium 95.0.4638.0](../screenshots/builds/chromium-95.0.4638.0-macos-arm64.md).

## Changes from the previous release

Comparable inventories match [Chrome 94](chrome-94.md).

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/95.0.4638.54/chrome/common/webui_url_constants.cc#499) · [`components/safe_browsing/core/common/web_ui_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/95.0.4638.54/components/safe_browsing/core/common/web_ui_constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/95.0.4638.54/content/public/common/url_constants.cc).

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

**Source** · [`kChromeInternalsPathURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/95.0.4638.54/chrome/common/webui_url_constants.cc#639).

| URL | Source condition |
| --- | --- |
| `chrome://internals/query-tiles` | `defined(OS_ANDROID)` |
| `chrome://internals/session-service` | `BUILDFLAG(ENABLE_SESSION_SERVICE)` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/95.0.4638.54/chrome/common/webui_url_constants.cc#650) · [`third_party/blink/common/chrome_debug_urls.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/95.0.4638.54/third_party/blink/common/chrome_debug_urls.cc).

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

**Indexed build** · `95.0.4638.54`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `95.0.4638.69` | 2021-10-28 | `95.0.4638.54` | [`66a46a9e6b68`](https://chromium.googlesource.com/chromium/src/+/66a46a9e6b68454d656207831ca3a6eb7332c7a4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/10/stable-channel-update-for-desktop_28.html) |
| Windows | `95.0.4638.69` | 2021-10-28 | `95.0.4638.54` | [`66a46a9e6b68`](https://chromium.googlesource.com/chromium/src/+/66a46a9e6b68454d656207831ca3a6eb7332c7a4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/10/stable-channel-update-for-desktop_28.html) |
| Linux | `95.0.4638.69` | 2021-10-28 | `95.0.4638.54` | [`66a46a9e6b68`](https://chromium.googlesource.com/chromium/src/+/66a46a9e6b68454d656207831ca3a6eb7332c7a4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/10/stable-channel-update-for-desktop_28.html) |
| macOS | `95.0.4638.54` | 2021-10-19 | `94.0.4606.81` | [`91ad1c4f1b18`](https://chromium.googlesource.com/chromium/src/+/91ad1c4f1b187a13b6189ea80b20a5b642143bbf) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/10/stable-channel-update-for-desktop_19.html) |
| Windows | `95.0.4638.54` | 2021-10-19 | `94.0.4606.81` | [`91ad1c4f1b18`](https://chromium.googlesource.com/chromium/src/+/91ad1c4f1b187a13b6189ea80b20a5b642143bbf) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/10/stable-channel-update-for-desktop_19.html) |
| Linux | `95.0.4638.54` | 2021-10-19 | `94.0.4606.81` | [`91ad1c4f1b18`](https://chromium.googlesource.com/chromium/src/+/91ad1c4f1b187a13b6189ea80b20a5b642143bbf) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/10/stable-channel-update-for-desktop_19.html) |
