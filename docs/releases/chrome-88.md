# Chrome 88

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 89 →](chrome-89.md) · [← Chrome 87](chrome-87.md)

**Stable announcement** · [January 19, 2021](https://chromereleases.googleblog.com/2021/01/stable-channel-update-for-desktop_19.html) · Indexed build `88.0.4324.96`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/88.0.4324.96) · [Source inventory JSON](../../data/source/chrome-88.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 87](chrome-87.md). Entries describe what each captured or source-defined list contains.

### Changes in Commands listed for debugging

| URL | Observation | Chrome 87 | This release |
| --- | --- | --- | --- |
| `chrome://webuijsexception` | Entered this list | — | defined(OS_LINUX) \|\| defined(OS_CHROMEOS) |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/88.0.4324.96/chrome/common/webui_url_constants.cc#452) · [`components/safe_browsing/core/web_ui/constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/88.0.4324.96/components/safe_browsing/core/web_ui/constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/88.0.4324.96/content/public/common/url_constants.cc).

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
| `chrome://device-emulator` | `defined(OS_CHROMEOS) && !defined(OFFICIAL_BUILD)` |
| `chrome://device-log` | Unconditional in this list |
| `chrome://download-internals` | Unconditional in this list |
| `chrome://flags` | Unconditional in this list |
| `chrome://gcm-internals` | Unconditional in this list |
| `chrome://history` | Unconditional in this list |
| `chrome://interstitials` | Unconditional in this list |
| `chrome://interventions-internals` | Unconditional in this list |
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
| `chrome://apps` | `(!defined(OS_ANDROID)) && (!defined(OS_CHROMEOS))` |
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
| `chrome://certificate-manager` | `defined(OS_CHROMEOS)` |
| `chrome://crostini-credits` | `defined(OS_CHROMEOS)` |
| `chrome://cryptohome` | `defined(OS_CHROMEOS)` |
| `chrome://drive-internals` | `defined(OS_CHROMEOS)` |
| `chrome://first-run` | `defined(OS_CHROMEOS)` |
| `chrome://machine-learning-internals` | `defined(OS_CHROMEOS)` |
| `chrome://network` | `defined(OS_CHROMEOS)` |
| `chrome://oobe` | `defined(OS_CHROMEOS)` |
| `chrome://os-credits` | `defined(OS_CHROMEOS)` |
| `chrome://os-settings` | `defined(OS_CHROMEOS)` |
| `chrome://power` | `defined(OS_CHROMEOS)` |
| `chrome://internet-config-dialog` | `defined(OS_CHROMEOS)` |
| `chrome://internet-detail-dialog` | `defined(OS_CHROMEOS)` |
| `chrome://assistant-optin` | `defined(OS_CHROMEOS)` |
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

**Source** · [`kChromeInternalsPathURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/88.0.4324.96/chrome/common/webui_url_constants.cc#584).

| URL | Source condition |
| --- | --- |
| `chrome://internals/query-tiles` | `defined(OS_ANDROID)` |
| `chrome://internals/web-app` | `!(defined(OS_ANDROID))` |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/88.0.4324.96/chrome/common/webui_url_constants.cc#594) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/88.0.4324.96/content/public/common/url_constants.cc).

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
| `chrome://webuijsexception` | `defined(OS_LINUX) \|\| defined(OS_CHROMEOS)` |
| `chrome://quit` | Unconditional in this list |
| `chrome://restart` | Unconditional in this list |

## Desktop Stable builds

**Indexed build** · `88.0.4324.96`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `88.0.4324.192` | 2021-02-22 | `88.0.4324.182` | [`74888a0d1aed`](https://chromium.googlesource.com/chromium/src/+/74888a0d1aed0200e928f849068f3b2c37085c00) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/02/stable-channel-update-for-desktop_22.html) |
| Windows | `88.0.4324.190` | 2021-02-22 | `88.0.4324.182` | [`c00fdbdcea04`](https://chromium.googlesource.com/chromium/src/+/c00fdbdcea043e897c363b7096f98f0753eb72d8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/02/stable-channel-update-for-desktop_22.html) |
| macOS | `88.0.4324.182` | 2021-02-16 | `88.0.4324.150` | [`675a18a7538b`](https://chromium.googlesource.com/chromium/src/+/675a18a7538bc710abc05d882eaf2bf11aae3fa8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/02/stable-channel-update-for-desktop_16.html) |
| Windows | `88.0.4324.182` | 2021-02-16 | `88.0.4324.150` | [`675a18a7538b`](https://chromium.googlesource.com/chromium/src/+/675a18a7538bc710abc05d882eaf2bf11aae3fa8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/02/stable-channel-update-for-desktop_16.html) |
| Linux | `88.0.4324.182` | 2021-02-16 | `88.0.4324.150` | [`675a18a7538b`](https://chromium.googlesource.com/chromium/src/+/675a18a7538bc710abc05d882eaf2bf11aae3fa8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/02/stable-channel-update-for-desktop_16.html) |
| macOS | `88.0.4324.150` | 2021-02-04 | `88.0.4324.146` | [`2489b0741310`](https://chromium.googlesource.com/chromium/src/+/2489b0741310c3a50c990c1d6acb9f113bd879a8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/02/stable-channel-update-for-desktop_4.html) |
| Windows | `88.0.4324.150` | 2021-02-04 | `88.0.4324.146` | [`2489b0741310`](https://chromium.googlesource.com/chromium/src/+/2489b0741310c3a50c990c1d6acb9f113bd879a8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/02/stable-channel-update-for-desktop_4.html) |
| Linux | `88.0.4324.150` | 2021-02-04 | `88.0.4324.146` | [`2489b0741310`](https://chromium.googlesource.com/chromium/src/+/2489b0741310c3a50c990c1d6acb9f113bd879a8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/02/stable-channel-update-for-desktop_4.html) |
| macOS | `88.0.4324.146` | 2021-02-02 | `88.0.4324.96` | [`1cc23a5452e7`](https://chromium.googlesource.com/chromium/src/+/1cc23a5452e78b11e16725838c341efb8cb818fd) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/02/stable-channel-update-for-desktop.html) |
| Windows | `88.0.4324.146` | 2021-02-02 | `88.0.4324.104` | [`1cc23a5452e7`](https://chromium.googlesource.com/chromium/src/+/1cc23a5452e78b11e16725838c341efb8cb818fd) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/02/stable-channel-update-for-desktop.html) |
| Linux | `88.0.4324.146` | 2021-02-02 | `88.0.4324.96` | [`1cc23a5452e7`](https://chromium.googlesource.com/chromium/src/+/1cc23a5452e78b11e16725838c341efb8cb818fd) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/02/stable-channel-update-for-desktop.html) |
| Windows | `88.0.4324.104` | 2021-01-21 | `88.0.4324.96` | [`402ce63dc368`](https://chromium.googlesource.com/chromium/src/+/402ce63dc3680fa8a335e30f95c6fabbe7cda3eb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `88.0.4324.96` | 2021-01-19 | `87.0.4280.141` | [`d21eae909270`](https://chromium.googlesource.com/chromium/src/+/d21eae909270fb2595005d03a50650736fbaa205) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/01/stable-channel-update-for-desktop_19.html) |
| Windows | `88.0.4324.96` | 2021-01-19 | `87.0.4280.141` | [`d21eae909270`](https://chromium.googlesource.com/chromium/src/+/d21eae909270fb2595005d03a50650736fbaa205) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/01/stable-channel-update-for-desktop_19.html) |
| Linux | `88.0.4324.96` | 2021-01-19 | `87.0.4280.141` | [`d21eae909270`](https://chromium.googlesource.com/chromium/src/+/d21eae909270fb2595005d03a50650736fbaa205) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2021/01/stable-channel-update-for-desktop_19.html) |
