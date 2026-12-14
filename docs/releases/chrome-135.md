# Chrome 135

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 136 →](chrome-136.md) · [← Chrome 134](chrome-134.md)

**Stable announcement** · [April 8, 2025](https://chromereleases.googleblog.com/2025/04/stable-channel-update-for-desktop_8.html) · Build used `135.0.7049.84`

**Tested with** · Chrome for Testing `135.0.7049.84` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-135.0.7049.84-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/135.0.7049.84/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`6c019e56001911b3fd467e03bf68c435924d62f4`](https://chromium.googlesource.com/chromium/src/+/6c019e56001911b3fd467e03bf68c435924d62f4).

Chrome shows which links are enabled. We left the switch for internal debugging pages off. Your list may differ depending on the build, profile, flags, policies and enabled features.

[Screenshots from Chrome for Testing 135.0.7049.84](../screenshots/builds/chrome-for-testing-135.0.7049.84-macos-arm64.md).

## Visual changes

- [The URL index adds an internal debugging switch](../screenshots/visual-changes.md#the-url-index-adds-an-internal-debugging-switch)

Related guides · [`chrome://chrome-urls`](../urls/chrome-urls.md)

## Changes from the previous release

Changes to the URL lists since [Chrome 134](chrome-134.md).

### Changes in Chrome URL index hosts

| URL | Change | Chrome 134 | This release |
| --- | --- | --- | --- |
| `chrome://about` | Removed from list | Listed | — |
| `chrome://commerce-internals` | Removed from list | Listed | — |
| `chrome://data-sharing-internals` | Removed from list | Listed | — |
| `chrome://discards` | Removed from list | Listed | — |
| `chrome://download-internals` | Removed from list | Listed | — |
| `chrome://family-link-user-internals` | Removed from list | Listed | — |
| `chrome://glic-fre` | Added to list | — | Disabled |
| `chrome://help` | Removed from list | Listed | — |
| `chrome://history-clusters-internals` | Removed from list | Listed | — |
| `chrome://internals/session-service` | Removed from list | Listed | — |
| `chrome://interstitials` | Removed from list | Listed | — |
| `chrome://local-state` | Removed from list | Listed | — |
| `chrome://location-internals` | Removed from list | Listed | — |
| `chrome://media-router-internals` | Removed from list | Listed | — |
| `chrome://memory-internals` | Removed from list | Listed | — |
| `chrome://network-errors` | Removed from list | Listed | — |
| `chrome://omnibox` | Removed from list | Listed | — |
| `chrome://on-device-internals` | Removed from list | Listed | — |
| `chrome://optimization-guide-internals` | Removed from list | Listed | — |
| `chrome://prefs-internals` | Removed from list | Listed | — |
| `chrome://safe-browsing` | Removed from list | Listed | — |
| `chrome://traces-internals` | Removed from list | Listed | — |
| `chrome://tracing` | Removed from list | Listed | — |
| `chrome://ukm` | Removed from list | Listed | — |
| `chrome://user-actions` | Removed from list | Listed | — |
| `chrome://user-education-internals` | Removed from list | Listed | — |
| `chrome://webrtc-logs` | Removed from list | Listed | — |
| `chrome://webui-gallery` | Removed from list | Listed | — |
| `chrome://webuijserror` | Removed from list | Listed | — |

**Internal Debugging Page URLs** now has its own section.

## URL inventory

### Chrome URL index hosts

| URL | Status |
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

| URL | Status |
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

| URL | Status |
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

We used `135.0.7049.84` for the menu list. These build dates come from Chromium Dash and, for early releases, the Chrome Releases blog. You may have received the update later.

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
