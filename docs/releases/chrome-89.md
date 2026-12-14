# Chrome 89

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 90 →](chrome-90.md) · [← Chrome 88](chrome-88.md)

**Stable announcement** · [March 2, 2021](https://chromereleases.googleblog.com/2021/03/stable-channel-update-for-desktop.html) · Indexed build `89.0.4389.72`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/89.0.4389.72) · [Source inventory JSON](../../data/source/chrome-89.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 88](chrome-88.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 88 | This release |
| --- | --- | --- | --- |
| `chrome://apps` | Build condition changed | (!defined(OS_ANDROID)) && (!defined(OS_CHROMEOS)) | (!defined(OS_ANDROID)) && (!BUILDFLAG(IS_CHROMEOS_ASH)) |
| `chrome://assistant-optin` | Build condition changed | defined(OS_CHROMEOS) | BUILDFLAG(IS_CHROMEOS_ASH) |
| `chrome://certificate-manager` | Build condition changed | defined(OS_CHROMEOS) | BUILDFLAG(IS_CHROMEOS_ASH) |
| `chrome://crostini-credits` | Build condition changed | defined(OS_CHROMEOS) | BUILDFLAG(IS_CHROMEOS_ASH) |
| `chrome://cryptohome` | Build condition changed | defined(OS_CHROMEOS) | BUILDFLAG(IS_CHROMEOS_ASH) |
| `chrome://device-emulator` | Build condition changed | defined(OS_CHROMEOS) && !defined(OFFICIAL_BUILD) | BUILDFLAG(IS_CHROMEOS_ASH) && !defined(OFFICIAL_BUILD) |
| `chrome://drive-internals` | Build condition changed | defined(OS_CHROMEOS) | BUILDFLAG(IS_CHROMEOS_ASH) |
| `chrome://first-run` | Left this list | defined(OS_CHROMEOS) | — |
| `chrome://internet-config-dialog` | Build condition changed | defined(OS_CHROMEOS) | BUILDFLAG(IS_CHROMEOS_ASH) |
| `chrome://internet-detail-dialog` | Build condition changed | defined(OS_CHROMEOS) | BUILDFLAG(IS_CHROMEOS_ASH) |
| `chrome://interventions-internals` | Left this list | Always listed | — |
| `chrome://machine-learning-internals` | Build condition changed | defined(OS_CHROMEOS) | BUILDFLAG(IS_CHROMEOS_ASH) |
| `chrome://network` | Build condition changed | defined(OS_CHROMEOS) | BUILDFLAG(IS_CHROMEOS_ASH) |
| `chrome://oobe` | Build condition changed | defined(OS_CHROMEOS) | BUILDFLAG(IS_CHROMEOS_ASH) |
| `chrome://os-credits` | Build condition changed | defined(OS_CHROMEOS) | BUILDFLAG(IS_CHROMEOS_ASH) |
| `chrome://os-settings` | Build condition changed | defined(OS_CHROMEOS) | BUILDFLAG(IS_CHROMEOS_ASH) |
| `chrome://power` | Build condition changed | defined(OS_CHROMEOS) | BUILDFLAG(IS_CHROMEOS_ASH) |

### Changes in Commands listed for debugging

| URL | Observation | Chrome 88 | This release |
| --- | --- | --- | --- |
| `chrome://webuijserror` | Entered this list | — | defined(OS_LINUX) \|\| defined(OS_CHROMEOS) |
| `chrome://webuijsexception` | Left this list | defined(OS_LINUX) \|\| defined(OS_CHROMEOS) | — |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/89.0.4389.72/chrome/common/webui_url_constants.cc#458) · [`components/safe_browsing/core/web_ui/constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/89.0.4389.72/components/safe_browsing/core/web_ui/constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/89.0.4389.72/content/public/common/url_constants.cc).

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
| `chrome://flags` | Unconditional in this list |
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

**Source** · [`kChromeInternalsPathURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/89.0.4389.72/chrome/common/webui_url_constants.cc#588).

| URL | Source condition |
| --- | --- |
| `chrome://internals/query-tiles` | `defined(OS_ANDROID)` |
| `chrome://internals/web-app` | `!(defined(OS_ANDROID))` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/89.0.4389.72/chrome/common/webui_url_constants.cc#598) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/89.0.4389.72/content/public/common/url_constants.cc).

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

**Indexed build** · `89.0.4389.72`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `89.0.4389.128` | 2021-04-13 | `89.0.4389.114` | [`cd7a46bf02a7`](https://chromium.googlesource.com/chromium/src/+/cd7a46bf02a768a1aabf9443f6ee469bc6e28e7c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `89.0.4389.128` | 2021-04-13 | `89.0.4389.114` | [`cd7a46bf02a7`](https://chromium.googlesource.com/chromium/src/+/cd7a46bf02a768a1aabf9443f6ee469bc6e28e7c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `89.0.4389.128` | 2021-04-13 | `89.0.4389.114` | [`cd7a46bf02a7`](https://chromium.googlesource.com/chromium/src/+/cd7a46bf02a768a1aabf9443f6ee469bc6e28e7c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `89.0.4389.114` | 2021-03-30 | `89.0.4389.90` | [`5342041f8583`](https://chromium.googlesource.com/chromium/src/+/5342041f85833c038dcbc5632d62fc10f7592323) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/03/stable-channel-update-for-desktop_30.html) |
| Windows | `89.0.4389.114` | 2021-03-30 | `89.0.4389.90` | [`5342041f8583`](https://chromium.googlesource.com/chromium/src/+/5342041f85833c038dcbc5632d62fc10f7592323) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/03/stable-channel-update-for-desktop_30.html) |
| Linux | `89.0.4389.114` | 2021-03-30 | `89.0.4389.90` | [`5342041f8583`](https://chromium.googlesource.com/chromium/src/+/5342041f85833c038dcbc5632d62fc10f7592323) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/03/stable-channel-update-for-desktop_30.html) |
| macOS | `89.0.4389.90` | 2021-03-12 | `89.0.4389.82` | [`0f7fcb5c6a3f`](https://chromium.googlesource.com/chromium/src/+/0f7fcb5c6a3f7204b0c466c4e6b10e921f58bb8d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/03/stable-channel-update-for-desktop_12.html) |
| Windows | `89.0.4389.90` | 2021-03-12 | `89.0.4389.82` | [`0f7fcb5c6a3f`](https://chromium.googlesource.com/chromium/src/+/0f7fcb5c6a3f7204b0c466c4e6b10e921f58bb8d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/03/stable-channel-update-for-desktop_12.html) |
| Linux | `89.0.4389.90` | 2021-03-12 | `89.0.4389.82` | [`0f7fcb5c6a3f`](https://chromium.googlesource.com/chromium/src/+/0f7fcb5c6a3f7204b0c466c4e6b10e921f58bb8d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/03/stable-channel-update-for-desktop_12.html) |
| macOS | `89.0.4389.82` | 2021-03-05 | `89.0.4389.72` | [`cc292ce67bd7`](https://chromium.googlesource.com/chromium/src/+/cc292ce67bd7875791b806df230f595e69efbe27) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/03/stable-channel-update-for-desktop_5.html) |
| Windows | `89.0.4389.82` | 2021-03-05 | `89.0.4389.72` | [`cc292ce67bd7`](https://chromium.googlesource.com/chromium/src/+/cc292ce67bd7875791b806df230f595e69efbe27) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/03/stable-channel-update-for-desktop_5.html) |
| Linux | `89.0.4389.82` | 2021-03-05 | `89.0.4389.72` | [`cc292ce67bd7`](https://chromium.googlesource.com/chromium/src/+/cc292ce67bd7875791b806df230f595e69efbe27) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/03/stable-channel-update-for-desktop_5.html) |
| macOS | `89.0.4389.72` | 2021-03-02 | `88.0.4324.192` | [`261e7f0f9611`](https://chromium.googlesource.com/chromium/src/+/261e7f0f96118540cd64d09405103097baf57467) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/03/stable-channel-update-for-desktop.html) |
| Windows | `89.0.4389.72` | 2021-03-02 | `88.0.4324.190` | [`261e7f0f9611`](https://chromium.googlesource.com/chromium/src/+/261e7f0f96118540cd64d09405103097baf57467) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/03/stable-channel-update-for-desktop.html) |
| Linux | `89.0.4389.72` | 2021-03-02 | `88.0.4324.182` | [`261e7f0f9611`](https://chromium.googlesource.com/chromium/src/+/261e7f0f96118540cd64d09405103097baf57467) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/03/stable-channel-update-for-desktop.html) |
