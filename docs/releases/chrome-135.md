# Chrome 135

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 136 →](chrome-136.md) · [← Chrome 134](chrome-134.md)

**Stable announcement** · [April 8, 2025](https://chromereleases.googleblog.com/2025/04/stable-channel-update-for-desktop_8.html) · Indexed build `135.0.7049.84`

**Evidence** · Exact Chrome for Testing `135.0.7049.84` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-135.0.7049.84-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/135.0.7049.84/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`6c019e56001911b3fd467e03bf68c435924d62f4`](https://chromium.googlesource.com/chromium/src/+/6c019e56001911b3fd467e03bf68c435924d62f4).

The WebUI index reports configuration state. Internal debugging pages have a separate master toggle, which was off during the capture. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 135.0.7049.84](../screenshots/builds/chrome-for-testing-135.0.7049.84-macos-arm64.md).

## Visual changes

- [The URL index adds an internal debugging switch](../screenshots/visual-changes.md#the-url-index-adds-an-internal-debugging-switch)

Related guides · [`chrome://chrome-urls`](../urls/chrome-urls.md)

## Changes from the previous release

Compared with [Chrome 134](chrome-134.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 134 | This release |
| --- | --- | --- | --- |
| `chrome://about` | Left this list | Listed | — |
| `chrome://commerce-internals` | Left this list | Listed | — |
| `chrome://data-sharing-internals` | Left this list | Listed | — |
| `chrome://discards` | Left this list | Listed | — |
| `chrome://download-internals` | Left this list | Listed | — |
| `chrome://family-link-user-internals` | Left this list | Listed | — |
| `chrome://glic-fre` | Entered this list | — | Disabled |
| `chrome://help` | Left this list | Listed | — |
| `chrome://history-clusters-internals` | Left this list | Listed | — |
| `chrome://internals/session-service` | Left this list | Listed | — |
| `chrome://interstitials` | Left this list | Listed | — |
| `chrome://local-state` | Left this list | Listed | — |
| `chrome://location-internals` | Left this list | Listed | — |
| `chrome://media-router-internals` | Left this list | Listed | — |
| `chrome://memory-internals` | Left this list | Listed | — |
| `chrome://network-errors` | Left this list | Listed | — |
| `chrome://omnibox` | Left this list | Listed | — |
| `chrome://on-device-internals` | Left this list | Listed | — |
| `chrome://optimization-guide-internals` | Left this list | Listed | — |
| `chrome://prefs-internals` | Left this list | Listed | — |
| `chrome://safe-browsing` | Left this list | Listed | — |
| `chrome://traces-internals` | Left this list | Listed | — |
| `chrome://tracing` | Left this list | Listed | — |
| `chrome://ukm` | Left this list | Listed | — |
| `chrome://user-actions` | Left this list | Listed | — |
| `chrome://user-education-internals` | Left this list | Listed | — |
| `chrome://webrtc-logs` | Left this list | Listed | — |
| `chrome://webui-gallery` | Left this list | Listed | — |
| `chrome://webuijserror` | Left this list | Listed | — |

**Internal Debugging Page URLs** appears as a separate section in this inventory.

## URL inventory

### Chrome URL index hosts

| URL | Observation |
| --- | --- |
| `chrome://accessibility` | Enabled |
| `chrome://app-service-internals` | Enabled |
| `chrome://app-settings` | Enabled |
| `chrome://apps` | Enabled |
| `chrome://attribution-internals` | Enabled |
| `chrome://autofill-internals` | Enabled |
| `chrome://batch-upload` | Enabled |
| `chrome://blob-internals` | Enabled |
| `chrome://bluetooth-internals` | Enabled |
| `chrome://bookmarks` | Enabled |
| `chrome://bookmarks-side-panel.top-chrome` | Enabled |
| `chrome://browser-switch` | Enabled |
| `chrome://certificate-manager` | Enabled |
| `chrome://chrome` | Enabled |
| `chrome://chrome-signin` | Enabled |
| `chrome://chrome-urls` | Enabled |
| `chrome://compare` | Enabled |
| `chrome://components` | Enabled |
| `chrome://connection-help` | Enabled |
| `chrome://connection-monitoring-detected` | Enabled |
| `chrome://connectors-internals` | Enabled |
| `chrome://crashes` | Enabled |
| `chrome://credits` | Enabled |
| `chrome://customize-chrome-side-panel.top-chrome` | Enabled |
| `chrome://device-log` | Enabled |
| `chrome://dino` | Enabled |
| `chrome://downloads` | Enabled |
| `chrome://extensions` | Enabled |
| `chrome://extensions-internals` | Enabled |
| `chrome://feedback` | Enabled |
| `chrome://flags` | Enabled |
| `chrome://gcm-internals` | Enabled |
| `chrome://gpu` | Enabled |
| `chrome://histograms` | Enabled |
| `chrome://history` | Enabled |
| `chrome://history-clusters-side-panel.top-chrome` | Enabled |
| `chrome://indexeddb-internals` | Enabled |
| `chrome://inspect` | Enabled |
| `chrome://internals` | Enabled |
| `chrome://intro` | Enabled |
| `chrome://managed-user-profile-notice` | Enabled |
| `chrome://management` | Enabled |
| `chrome://media-engagement` | Enabled |
| `chrome://media-internals` | Enabled |
| `chrome://metrics-internals` | Enabled |
| `chrome://net-export` | Enabled |
| `chrome://net-internals` | Enabled |
| `chrome://new-tab-page` | Enabled |
| `chrome://new-tab-page-third-party` | Enabled |
| `chrome://ntp-tiles-internals` | Enabled |
| `chrome://on-device-translation-internals` | Enabled |
| `chrome://password-manager` | Enabled |
| `chrome://password-manager-internals` | Enabled |
| `chrome://policy` | Enabled |
| `chrome://predictors` | Enabled |
| `chrome://print` | Enabled |
| `chrome://privacy-sandbox-dialog` | Enabled |
| `chrome://privacy-sandbox-internals` | Enabled |
| `chrome://private-aggregation-internals` | Enabled |
| `chrome://process-internals` | Enabled |
| `chrome://profile-customization` | Enabled |
| `chrome://profile-internals` | Enabled |
| `chrome://profile-picker` | Enabled |
| `chrome://quota-internals` | Enabled |
| `chrome://read-later.top-chrome` | Enabled |
| `chrome://reset-password` | Enabled |
| `chrome://saved-tab-groups-unsupported` | Enabled |
| `chrome://segmentation-internals` | Enabled |
| `chrome://serviceworker-internals` | Enabled |
| `chrome://settings` | Enabled |
| `chrome://shopping-insights-side-panel.top-chrome` | Enabled |
| `chrome://signin-dice-web-intercept.top-chrome` | Enabled |
| `chrome://signin-email-confirmation` | Enabled |
| `chrome://signin-error` | Enabled |
| `chrome://signin-internals` | Enabled |
| `chrome://signout-confirmation` | Enabled |
| `chrome://site-engagement` | Enabled |
| `chrome://suggest-internals` | Enabled |
| `chrome://support-tool` | Enabled |
| `chrome://sync-confirmation` | Enabled |
| `chrome://sync-internals` | Enabled |
| `chrome://system` | Enabled |
| `chrome://tab-search.top-chrome` | Enabled |
| `chrome://terms` | Enabled |
| `chrome://topics-internals` | Enabled |
| `chrome://translate-internals` | Enabled |
| `chrome://usb-internals` | Enabled |
| `chrome://version` | Enabled |
| `chrome://view-cert` | Enabled |
| `chrome://web-app-internals` | Enabled |
| `chrome://webrtc-internals` | Enabled |
| `chrome-untrusted://lens` | Enabled |
| `chrome-untrusted://lens-overlay` | Enabled |
| `chrome-untrusted://print` | Enabled |
| `chrome-untrusted://privacy-sandbox-dialog` | Enabled |
| `chrome-untrusted://read-anything-side-panel.top-chrome` | Enabled |
| `chrome://access-code-cast` | Disabled |
| `chrome://glic` | Disabled |
| `chrome://glic-fre` | Disabled |
| `chrome://newtab` | Disabled |
| `chrome://omnibox-popup.top-chrome` | Disabled |
| `chrome://search-engine-choice` | Disabled |
| `chrome://whats-new` | Disabled |
| `chrome-untrusted://compose` | Disabled |
| `chrome-untrusted://data-sharing` | Disabled |
| `chrome-untrusted://ntp-microsoft-auth` | Disabled |

### Internal Debugging Page URLs

| URL | Observation |
| --- | --- |
| `chrome://commerce-internals` | Configuration enabled |
| `chrome://data-sharing-internals` | Configuration enabled |
| `chrome://discards` | Configuration enabled |
| `chrome://download-internals` | Configuration enabled |
| `chrome://family-link-user-internals` | Configuration enabled |
| `chrome://history-clusters-internals` | Configuration enabled |
| `chrome://interstitials` | Configuration enabled |
| `chrome://local-state` | Configuration enabled |
| `chrome://location-internals` | Configuration enabled |
| `chrome://media-router-internals` | Configuration enabled |
| `chrome://memory-internals` | Configuration enabled |
| `chrome://network-errors` | Configuration enabled |
| `chrome://omnibox` | Configuration enabled |
| `chrome://on-device-internals` | Configuration enabled |
| `chrome://optimization-guide-internals` | Configuration enabled |
| `chrome://profile-internals` | Configuration enabled |
| `chrome://safe-browsing` | Configuration enabled |
| `chrome://traces-internals` | Configuration enabled |
| `chrome://tracing` | Configuration enabled |
| `chrome://ukm` | Configuration enabled |
| `chrome://user-actions` | Configuration enabled |
| `chrome://user-education-internals` | Configuration enabled |
| `chrome://webrtc-logs` | Configuration enabled |
| `chrome://webui-gallery` | Configuration enabled |
| `chrome://webuijserror` | Configuration enabled |

### Commands listed for debugging

Chrome lists these commands for debugging. Some can crash or hang the browser or renderer.

| URL | Observation |
| --- | --- |
| `chrome://badcastcrash` | Listed command |
| `chrome://inducebrowsercrashforrealz` | Listed command |
| `chrome://inducebrowserdcheckforrealz` | Listed command |
| `chrome://crash` | Listed command |
| `chrome://crash/rust` | Listed command |
| `chrome://crashdump` | Listed command |
| `chrome://kill` | Listed command |
| `chrome://hang` | Listed command |
| `chrome://shorthang` | Listed command |
| `chrome://gpuclean` | Listed command |
| `chrome://gpucrash` | Listed command |
| `chrome://gpuhang` | Listed command |
| `chrome://memory-exhaust` | Listed command |
| `chrome://memory-pressure-critical` | Listed command |
| `chrome://memory-pressure-moderate` | Listed command |
| `chrome://webuijserror` | Listed command |
| `chrome://quit` | Listed command |
| `chrome://restart` | Listed command |

## Desktop Stable builds

**Indexed build** · `135.0.7049.84`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `135.0.7049.117` | 2025-05-06 | `135.0.7049.116` | [`37b1cea674dc`](https://chromium.googlesource.com/chromium/src/+/37b1cea674dc5655de2bb2f4cd9705648d7f0175) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `135.0.7049.117` | 2025-05-06 | `135.0.7049.116` | [`37b1cea674dc`](https://chromium.googlesource.com/chromium/src/+/37b1cea674dc5655de2bb2f4cd9705648d7f0175) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `135.0.7049.116` | 2025-04-23 | `135.0.7049.115` | [`a9992b37f5bd`](https://chromium.googlesource.com/chromium/src/+/a9992b37f5bd058b0162035c1c8dcfc1bb788ba4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `135.0.7049.116` | 2025-04-23 | `135.0.7049.115` | [`a9992b37f5bd`](https://chromium.googlesource.com/chromium/src/+/a9992b37f5bd058b0162035c1c8dcfc1bb788ba4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `135.0.7049.115` | 2025-04-22 | `135.0.7049.114` | [`e624ba5948ff`](https://chromium.googlesource.com/chromium/src/+/e624ba5948ffb9b6dcc98ae635ebe92ee09d242c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `135.0.7049.115` | 2025-04-22 | `135.0.7049.114` | [`e624ba5948ff`](https://chromium.googlesource.com/chromium/src/+/e624ba5948ffb9b6dcc98ae635ebe92ee09d242c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `135.0.7049.114` | 2025-04-22 | `135.0.7049.97` | [`63fd8a7d9d09`](https://chromium.googlesource.com/chromium/src/+/63fd8a7d9d09e41ba37b84386c85d5f249f848f7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/04/stable-channel-update-for-desktop_22.html) |
| Windows | `135.0.7049.114` | 2025-04-22 | `135.0.7049.97` | [`63fd8a7d9d09`](https://chromium.googlesource.com/chromium/src/+/63fd8a7d9d09e41ba37b84386c85d5f249f848f7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/04/stable-channel-update-for-desktop_22.html) |
| Linux | `135.0.7049.114` | 2025-04-22 | `135.0.7049.95` | [`63fd8a7d9d09`](https://chromium.googlesource.com/chromium/src/+/63fd8a7d9d09e41ba37b84386c85d5f249f848f7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/04/stable-channel-update-for-desktop_22.html) |
| macOS | `135.0.7049.97` | 2025-04-22 | `135.0.7049.96` | [`b41307079c9b`](https://chromium.googlesource.com/chromium/src/+/b41307079c9b35daccd61645369ffd2e9b93438d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `135.0.7049.97` | 2025-04-22 | `135.0.7049.96` | [`b41307079c9b`](https://chromium.googlesource.com/chromium/src/+/b41307079c9b35daccd61645369ffd2e9b93438d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `135.0.7049.96` | 2025-04-15 | `135.0.7049.95` | [`3504c18e3661`](https://chromium.googlesource.com/chromium/src/+/3504c18e3661c2f9d5de0685ccca27f593ad69c5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `135.0.7049.96` | 2025-04-15 | `135.0.7049.95` | [`3504c18e3661`](https://chromium.googlesource.com/chromium/src/+/3504c18e3661c2f9d5de0685ccca27f593ad69c5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `135.0.7049.95` | 2025-04-15 | `135.0.7049.86` | [`de2eb485a195`](https://chromium.googlesource.com/chromium/src/+/de2eb485a1951079e63bdb57ce25544d2dc79c15) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/04/stable-channel-update-for-desktop_15.html) |
| Windows | `135.0.7049.95` | 2025-04-15 | `135.0.7049.86` | [`de2eb485a195`](https://chromium.googlesource.com/chromium/src/+/de2eb485a1951079e63bdb57ce25544d2dc79c15) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/04/stable-channel-update-for-desktop_15.html) |
| Linux | `135.0.7049.95` | 2025-04-15 | `135.0.7049.84` | [`de2eb485a195`](https://chromium.googlesource.com/chromium/src/+/de2eb485a1951079e63bdb57ce25544d2dc79c15) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/04/stable-channel-update-for-desktop_15.html) |
| macOS | `135.0.7049.86` | 2025-04-15 | `135.0.7049.85` | [`6e7506008bbb`](https://chromium.googlesource.com/chromium/src/+/6e7506008bbbcf8f5a396bee037b6862f4fde39e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `135.0.7049.86` | 2025-04-15 | `135.0.7049.85` | [`6e7506008bbb`](https://chromium.googlesource.com/chromium/src/+/6e7506008bbbcf8f5a396bee037b6862f4fde39e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `135.0.7049.85` | 2025-04-08 | `135.0.7049.84` | [`1e112499da81`](https://chromium.googlesource.com/chromium/src/+/1e112499da812a1dde62101ed601dcb93024aaff) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `135.0.7049.85` | 2025-04-08 | `135.0.7049.84` | [`1e112499da81`](https://chromium.googlesource.com/chromium/src/+/1e112499da812a1dde62101ed601dcb93024aaff) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `135.0.7049.84` | 2025-04-08 | `135.0.7049.43` | [`6c019e560019`](https://chromium.googlesource.com/chromium/src/+/6c019e56001911b3fd467e03bf68c435924d62f4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/04/stable-channel-update-for-desktop_8.html) |
| Windows | `135.0.7049.84` | 2025-04-08 | `135.0.7049.43` | [`6c019e560019`](https://chromium.googlesource.com/chromium/src/+/6c019e56001911b3fd467e03bf68c435924d62f4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/04/stable-channel-update-for-desktop_8.html) |
| Linux | `135.0.7049.84` | 2025-04-08 | `135.0.7049.52` | [`6c019e560019`](https://chromium.googlesource.com/chromium/src/+/6c019e56001911b3fd467e03bf68c435924d62f4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/04/stable-channel-update-for-desktop_8.html) |
| macOS | `135.0.7049.43` | 2025-04-08 | `135.0.7049.42` | [`10ca9e75a5c7`](https://chromium.googlesource.com/chromium/src/+/10ca9e75a5c77b8f14808b6503cb9791c33f2ec9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `135.0.7049.43` | 2025-04-08 | `135.0.7049.42` | [`10ca9e75a5c7`](https://chromium.googlesource.com/chromium/src/+/10ca9e75a5c77b8f14808b6503cb9791c33f2ec9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `135.0.7049.52` | 2025-04-01 | `134.0.6998.165` | [`9ba7e609d28c`](https://chromium.googlesource.com/chromium/src/+/9ba7e609d28c509a8ce9265c2247065d8d251173) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/04/stable-channel-update-for-desktop.html) |
| macOS | `135.0.7049.42` | 2025-04-01 | `135.0.7049.41` | [`0f351bbd2617`](https://chromium.googlesource.com/chromium/src/+/0f351bbd2617e0f775543271f34b7d241f8ebcdc) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `135.0.7049.42` | 2025-04-01 | `135.0.7049.41` | [`0f351bbd2617`](https://chromium.googlesource.com/chromium/src/+/0f351bbd2617e0f775543271f34b7d241f8ebcdc) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `135.0.7049.41` | 2025-03-26 | `134.0.6998.167` | [`702b8eb22744`](https://chromium.googlesource.com/chromium/src/+/702b8eb2274405da4df6956387bec64b66c437ba) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `135.0.7049.41` | 2025-03-26 | `134.0.6998.179` | [`702b8eb22744`](https://chromium.googlesource.com/chromium/src/+/702b8eb2274405da4df6956387bec64b66c437ba) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
