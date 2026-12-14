# Chrome 80

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 81 →](chrome-81.md) · [← Chrome 79](chrome-79.md)

**Stable announcement** · [February 4, 2020](https://chromereleases.googleblog.com/2020/02/stable-channel-update-for-desktop.html) · Indexed build `80.0.3987.87`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/80.0.3987.87) · [Source inventory JSON](../../data/source/chrome-80.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 79](chrome-79.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 79 | This release |
| --- | --- | --- | --- |
| `chrome://autofill-internals` | Entered this list | — | Always listed |
| `chrome://new-tab-page` | Entered this list | — | !defined(OS_ANDROID) |
| `chrome://sandbox` | Build condition changed | defined(OS_LINUX) \|\| defined(OS_ANDROID) | defined(OS_WIN) \|\| defined(OS_LINUX) \|\| defined(OS_ANDROID) |

### Changes in Commands listed for debugging

| URL | Observation | Chrome 79 | This release |
| --- | --- | --- | --- |
| `chrome://memory-pressure-critical` | Entered this list | — | Always listed |
| `chrome://memory-pressure-moderate` | Entered this list | — | Always listed |

## URL inventory

### Chrome URL index hosts

**Source** · [`kChromeHostURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/80.0.3987.87/chrome/common/webui_url_constants.cc#504) · [`components/safe_browsing/web_ui/constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/80.0.3987.87/components/safe_browsing/web_ui/constants.cc) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/80.0.3987.87/content/public/common/url_constants.cc).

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
| `chrome://cryptohome` | `defined(OS_CHROMEOS)` |
| `chrome://drive-internals` | `defined(OS_CHROMEOS)` |
| `chrome://first-run` | `defined(OS_CHROMEOS)` |
| `chrome://linux-credits` | `defined(OS_CHROMEOS)` |
| `chrome://machine-learning-internals` | `defined(OS_CHROMEOS)` |
| `chrome://network` | `defined(OS_CHROMEOS)` |
| `chrome://oobe` | `defined(OS_CHROMEOS)` |
| `chrome://os-credits` | `defined(OS_CHROMEOS)` |
| `chrome://os-settings` | `defined(OS_CHROMEOS)` |
| `chrome://power` | `defined(OS_CHROMEOS)` |
| `chrome://internet-config-dialog` | `defined(OS_CHROMEOS)` |
| `chrome://internet-detail-dialog` | `defined(OS_CHROMEOS)` |
| `chrome://assistant-optin` | `defined(OS_CHROMEOS)` |
| `chrome://discards` | `defined(OS_WIN) \|\| defined(OS_MACOSX) \|\| defined(OS_LINUX)` |
| `chrome://linux-proxy-config` | `defined(OS_POSIX) && !defined(OS_MACOSX) && !defined(OS_ANDROID)` |
| `chrome://sandbox` | `defined(OS_WIN) \|\| defined(OS_LINUX) \|\| defined(OS_ANDROID)` |
| `chrome://conflicts` | `defined(OS_WIN)` |
| `chrome://nacl` | `BUILDFLAG(ENABLE_NACL)` |
| `chrome://extensions` | `BUILDFLAG(ENABLE_EXTENSIONS)` |
| `chrome://print` | `BUILDFLAG(ENABLE_PRINT_PREVIEW)` |
| `chrome://devices` | `BUILDFLAG(ENABLE_SERVICE_DISCOVERY)` |
| `chrome://webrtc-logs` | Unconditional in this list |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

**Source** · [`kChromeDebugURLs`](https://chromium.googlesource.com/chromium/src/+/refs/tags/80.0.3987.87/chrome/common/webui_url_constants.cc#630) · [`content/public/common/url_constants.cc`](https://chromium.googlesource.com/chromium/src/+/refs/tags/80.0.3987.87/content/public/common/url_constants.cc).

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
| `chrome://quit` | Unconditional in this list |
| `chrome://restart` | Unconditional in this list |

## Desktop Stable builds

**Indexed build** · `80.0.3987.87`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `80.0.3987.163` | 2020-04-02 | `80.0.3987.162` | [`3770caa190b6`](https://chromium.googlesource.com/chromium/src/+/3770caa190b6b8f1d73d46a6f38006d73b987eb9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `80.0.3987.163` | 2020-04-02 | `80.0.3987.162` | [`3770caa190b6`](https://chromium.googlesource.com/chromium/src/+/3770caa190b6b8f1d73d46a6f38006d73b987eb9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `80.0.3987.163` | 2020-04-02 | `80.0.3987.162` | [`3770caa190b6`](https://chromium.googlesource.com/chromium/src/+/3770caa190b6b8f1d73d46a6f38006d73b987eb9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `80.0.3987.162` | 2020-03-31 | `80.0.3987.149` | [`f12b46f00f17`](https://chromium.googlesource.com/chromium/src/+/f12b46f00f17488ad16cb242bf4f248bdde9618b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/03/stable-channel-update-for-desktop_31.html) |
| Windows | `80.0.3987.162` | 2020-03-31 | `80.0.3987.149` | [`f12b46f00f17`](https://chromium.googlesource.com/chromium/src/+/f12b46f00f17488ad16cb242bf4f248bdde9618b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/03/stable-channel-update-for-desktop_31.html) |
| Linux | `80.0.3987.162` | 2020-03-31 | `80.0.3987.149` | [`f12b46f00f17`](https://chromium.googlesource.com/chromium/src/+/f12b46f00f17488ad16cb242bf4f248bdde9618b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/03/stable-channel-update-for-desktop_31.html) |
| macOS | `80.0.3987.149` | 2020-03-17 | `80.0.3987.132` | [`45ebe0933997`](https://chromium.googlesource.com/chromium/src/+/45ebe0933997167e42e992e566a6c6e55f514ba1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `80.0.3987.149` | 2020-03-17 | `80.0.3987.132` | [`45ebe0933997`](https://chromium.googlesource.com/chromium/src/+/45ebe0933997167e42e992e566a6c6e55f514ba1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `80.0.3987.149` | 2020-03-17 | `80.0.3987.132` | [`45ebe0933997`](https://chromium.googlesource.com/chromium/src/+/45ebe0933997167e42e992e566a6c6e55f514ba1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `80.0.3987.132` | 2020-03-03 | `80.0.3987.122` | [`aef8d0d95ba7`](https://chromium.googlesource.com/chromium/src/+/aef8d0d95ba78d006e1ee65dff907bd824c7389b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/03/stable-channel-update-for-desktop.html) |
| Windows | `80.0.3987.132` | 2020-03-03 | `80.0.3987.122` | [`aef8d0d95ba7`](https://chromium.googlesource.com/chromium/src/+/aef8d0d95ba78d006e1ee65dff907bd824c7389b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/03/stable-channel-update-for-desktop.html) |
| Linux | `80.0.3987.132` | 2020-03-03 | `80.0.3987.122` | [`aef8d0d95ba7`](https://chromium.googlesource.com/chromium/src/+/aef8d0d95ba78d006e1ee65dff907bd824c7389b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/03/stable-channel-update-for-desktop.html) |
| macOS | `80.0.3987.122` | 2020-02-24 | `80.0.3987.116` | [`2c8e91c909ea`](https://chromium.googlesource.com/chromium/src/+/2c8e91c909ea3c0861814b6b711182c65e478d79) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/02/stable-channel-update-for-desktop_24.html) |
| Windows | `80.0.3987.122` | 2020-02-24 | `80.0.3987.116` | [`2c8e91c909ea`](https://chromium.googlesource.com/chromium/src/+/2c8e91c909ea3c0861814b6b711182c65e478d79) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/02/stable-channel-update-for-desktop_24.html) |
| Linux | `80.0.3987.122` | 2020-02-24 | `80.0.3987.116` | [`2c8e91c909ea`](https://chromium.googlesource.com/chromium/src/+/2c8e91c909ea3c0861814b6b711182c65e478d79) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/02/stable-channel-update-for-desktop_24.html) |
| macOS | `80.0.3987.116` | 2020-02-18 | `80.0.3987.106` | [`38cc4e3d7a9c`](https://chromium.googlesource.com/chromium/src/+/38cc4e3d7a9c060c22144d5097b8bd617917e0fd) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/02/stable-channel-update-for-desktop_18.html) |
| Windows | `80.0.3987.116` | 2020-02-18 | `80.0.3987.106` | [`38cc4e3d7a9c`](https://chromium.googlesource.com/chromium/src/+/38cc4e3d7a9c060c22144d5097b8bd617917e0fd) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/02/stable-channel-update-for-desktop_18.html) |
| Linux | `80.0.3987.116` | 2020-02-18 | `80.0.3987.106` | [`38cc4e3d7a9c`](https://chromium.googlesource.com/chromium/src/+/38cc4e3d7a9c060c22144d5097b8bd617917e0fd) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/02/stable-channel-update-for-desktop_18.html) |
| macOS | `80.0.3987.106` | 2020-02-13 | `80.0.3987.100` | [`138c6482cbb1`](https://chromium.googlesource.com/chromium/src/+/138c6482cbb10f755416ba0ea93e2a5a7f3e74f8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/02/stable-channel-update-for-desktop_13.html) |
| Windows | `80.0.3987.106` | 2020-02-13 | `80.0.3987.100` | [`138c6482cbb1`](https://chromium.googlesource.com/chromium/src/+/138c6482cbb10f755416ba0ea93e2a5a7f3e74f8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/02/stable-channel-update-for-desktop_13.html) |
| Linux | `80.0.3987.106` | 2020-02-13 | `80.0.3987.100` | [`138c6482cbb1`](https://chromium.googlesource.com/chromium/src/+/138c6482cbb10f755416ba0ea93e2a5a7f3e74f8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/02/stable-channel-update-for-desktop_13.html) |
| macOS | `80.0.3987.100` | 2020-02-11 | `80.0.3987.87` | [`2629099321c1`](https://chromium.googlesource.com/chromium/src/+/2629099321c1cc57846878fcca7f9983ca38401b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/02/stable-channel-update-for-desktop_11.html) |
| Windows | `80.0.3987.100` | 2020-02-11 | `80.0.3987.87` | [`2629099321c1`](https://chromium.googlesource.com/chromium/src/+/2629099321c1cc57846878fcca7f9983ca38401b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/02/stable-channel-update-for-desktop_11.html) |
| Linux | `80.0.3987.100` | 2020-02-11 | `80.0.3987.87` | [`2629099321c1`](https://chromium.googlesource.com/chromium/src/+/2629099321c1cc57846878fcca7f9983ca38401b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/02/stable-channel-update-for-desktop_11.html) |
| macOS | `80.0.3987.87` | 2020-02-04 | `79.0.3945.130` | [`86f7c91cf23b`](https://chromium.googlesource.com/chromium/src/+/86f7c91cf23bceaaeebbd6a0d1d46626ac68d924) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/02/stable-channel-update-for-desktop.html) |
| Windows | `80.0.3987.87` | 2020-02-04 | `79.0.3945.130` | [`86f7c91cf23b`](https://chromium.googlesource.com/chromium/src/+/86f7c91cf23bceaaeebbd6a0d1d46626ac68d924) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/02/stable-channel-update-for-desktop.html) |
| Linux | `80.0.3987.87` | 2020-02-04 | `79.0.3945.130` | [`86f7c91cf23b`](https://chromium.googlesource.com/chromium/src/+/86f7c91cf23bceaaeebbd6a0d1d46626ac68d924) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2020/02/stable-channel-update-for-desktop.html) |
