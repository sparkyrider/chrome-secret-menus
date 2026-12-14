# Chrome 133

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 134 →](chrome-134.md) · [← Chrome 132](chrome-132.md)

**Stable announcement** · [February 4, 2025](https://chromereleases.googleblog.com/2025/02/stable-channel-update-for-desktop.html) · Indexed build `133.0.6943.53`

**Evidence** · Exact Chrome for Testing `133.0.6943.53` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-133.0.6943.53-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/133.0.6943.53/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`9a80935019b0925b01cc21d254da203bc3986f04`](https://chromium.googlesource.com/chromium/src/+/9a80935019b0925b01cc21d254da203bc3986f04).

This build displayed the legacy index. It reported list membership for linked pages. The separate internals subsection appears below when the build rendered it. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 133.0.6943.53](../screenshots/builds/chrome-for-testing-133.0.6943.53-macos-arm64.md).

## Changes from the previous release

Compared with [Chrome 132](chrome-132.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 132 | This release |
| --- | --- | --- | --- |
| `chrome-untrusted://hats` | Left this list | Listed | — |
| `chrome-untrusted://ntp-microsoft-auth` | Entered this list | — | Listed |
| `chrome://glic` | Entered this list | — | Listed |
| `chrome://identity-internals` | Left this list | Listed | — |
| `chrome://internals/session-service` | Entered this list | — | Listed |
| `chrome://lens-search-bubble` | Left this list | Listed | — |
| `chrome://user-education-internals` | Entered this list | — | Listed |
| `chrome://webuijserror` | Entered this list | — | Listed |
| `chrome://welcome` | Left this list | Listed | — |

**Subpages under chrome://internals** is absent as a separate section in this inventory.

### Changes in Commands listed for debugging

| URL | Observation | Chrome 132 | This release |
| --- | --- | --- | --- |
| `chrome://webuijserror` | Entered this list | — | Listed command |

## URL inventory

### Chrome URL index hosts

| URL | Observation |
| --- | --- |
| `chrome://about` | Listed |
| `chrome://access-code-cast` | Listed |
| `chrome://accessibility` | Listed |
| `chrome://app-service-internals` | Listed |
| `chrome://app-settings` | Listed |
| `chrome://apps` | Listed |
| `chrome://attribution-internals` | Listed |
| `chrome://autofill-internals` | Listed |
| `chrome://batch-upload` | Listed |
| `chrome://blob-internals` | Listed |
| `chrome://bluetooth-internals` | Listed |
| `chrome://bookmarks` | Listed |
| `chrome://bookmarks-side-panel.top-chrome` | Listed |
| `chrome://browser-switch` | Listed |
| `chrome://certificate-manager` | Listed |
| `chrome://chrome` | Listed |
| `chrome://chrome-signin` | Listed |
| `chrome://chrome-urls` | Listed |
| `chrome://commerce-internals` | Listed |
| `chrome://compare` | Listed |
| `chrome://components` | Listed |
| `chrome://connection-help` | Listed |
| `chrome://connection-monitoring-detected` | Listed |
| `chrome://connectors-internals` | Listed |
| `chrome://crashes` | Listed |
| `chrome://credits` | Listed |
| `chrome://customize-chrome-side-panel.top-chrome` | Listed |
| `chrome://data-sharing-internals` | Listed |
| `chrome://device-log` | Listed |
| `chrome://dino` | Listed |
| `chrome://discards` | Listed |
| `chrome://download-internals` | Listed |
| `chrome://downloads` | Listed |
| `chrome://extensions` | Listed |
| `chrome://extensions-internals` | Listed |
| `chrome://family-link-user-internals` | Listed |
| `chrome://feedback` | Listed |
| `chrome://flags` | Listed |
| `chrome://gcm-internals` | Listed |
| `chrome://glic` | Listed |
| `chrome://gpu` | Listed |
| `chrome://help` | Listed |
| `chrome://histograms` | Listed |
| `chrome://history` | Listed |
| `chrome://history-clusters-internals` | Listed |
| `chrome://history-clusters-side-panel.top-chrome` | Listed |
| `chrome://indexeddb-internals` | Listed |
| `chrome://inspect` | Listed |
| `chrome://internals` | Listed |
| `chrome://interstitials` | Listed |
| `chrome://intro` | Listed |
| `chrome://local-state` | Listed |
| `chrome://location-internals` | Listed |
| `chrome://managed-user-profile-notice` | Listed |
| `chrome://management` | Listed |
| `chrome://media-engagement` | Listed |
| `chrome://media-internals` | Listed |
| `chrome://media-router-internals` | Listed |
| `chrome://memory-internals` | Listed |
| `chrome://metrics-internals` | Listed |
| `chrome://net-export` | Listed |
| `chrome://net-internals` | Listed |
| `chrome://network-errors` | Listed |
| `chrome://new-tab-page` | Listed |
| `chrome://new-tab-page-third-party` | Listed |
| `chrome://newtab` | Listed |
| `chrome://ntp-tiles-internals` | Listed |
| `chrome://omnibox` | Listed |
| `chrome://omnibox-popup.top-chrome` | Listed |
| `chrome://on-device-internals` | Listed |
| `chrome://on-device-translation-internals` | Listed |
| `chrome://optimization-guide-internals` | Listed |
| `chrome://password-manager` | Listed |
| `chrome://password-manager-internals` | Listed |
| `chrome://policy` | Listed |
| `chrome://predictors` | Listed |
| `chrome://prefs-internals` | Listed |
| `chrome://print` | Listed |
| `chrome://privacy-sandbox-dialog` | Listed |
| `chrome://privacy-sandbox-internals` | Listed |
| `chrome://private-aggregation-internals` | Listed |
| `chrome://process-internals` | Listed |
| `chrome://profile-customization` | Listed |
| `chrome://profile-internals` | Listed |
| `chrome://profile-picker` | Listed |
| `chrome://quota-internals` | Listed |
| `chrome://read-later.top-chrome` | Listed |
| `chrome://reset-password` | Listed |
| `chrome://safe-browsing` | Listed |
| `chrome://search-engine-choice` | Listed |
| `chrome://segmentation-internals` | Listed |
| `chrome://serviceworker-internals` | Listed |
| `chrome://settings` | Listed |
| `chrome://shopping-insights-side-panel.top-chrome` | Listed |
| `chrome://signin-dice-web-intercept.top-chrome` | Listed |
| `chrome://signin-email-confirmation` | Listed |
| `chrome://signin-error` | Listed |
| `chrome://signin-internals` | Listed |
| `chrome://signin-reauth` | Listed |
| `chrome://site-engagement` | Listed |
| `chrome://suggest-internals` | Listed |
| `chrome://support-tool` | Listed |
| `chrome://sync-confirmation` | Listed |
| `chrome://sync-internals` | Listed |
| `chrome://system` | Listed |
| `chrome://tab-search.top-chrome` | Listed |
| `chrome://terms` | Listed |
| `chrome://topics-internals` | Listed |
| `chrome://traces-internals` | Listed |
| `chrome://tracing` | Listed |
| `chrome://translate-internals` | Listed |
| `chrome://ukm` | Listed |
| `chrome://usb-internals` | Listed |
| `chrome://user-actions` | Listed |
| `chrome://user-education-internals` | Listed |
| `chrome://version` | Listed |
| `chrome://view-cert` | Listed |
| `chrome://web-app-internals` | Listed |
| `chrome://webrtc-internals` | Listed |
| `chrome://webrtc-logs` | Listed |
| `chrome://webui-gallery` | Listed |
| `chrome://webuijserror` | Listed |
| `chrome://whats-new` | Listed |
| `chrome-untrusted://compose` | Listed |
| `chrome-untrusted://data-sharing` | Listed |
| `chrome-untrusted://lens` | Listed |
| `chrome-untrusted://lens-overlay` | Listed |
| `chrome-untrusted://ntp-microsoft-auth` | Listed |
| `chrome-untrusted://print` | Listed |
| `chrome-untrusted://privacy-sandbox-dialog` | Listed |
| `chrome-untrusted://read-anything-side-panel.top-chrome` | Listed |
| `chrome://internals/session-service` | Listed |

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

**Indexed build** · `133.0.6943.53`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `133.0.6943.143` | 2025-02-27 | `133.0.6943.142` | [`c0343fb2cd38`](https://chromium.googlesource.com/chromium/src/+/c0343fb2cd38e04fcb4190e8615244f80947f083) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `133.0.6943.143` | 2025-02-26 | `133.0.6943.142` | [`c0343fb2cd38`](https://chromium.googlesource.com/chromium/src/+/c0343fb2cd38e04fcb4190e8615244f80947f083) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `133.0.6943.142` | 2025-02-25 | `133.0.6943.141` | [`f217c2438a8e`](https://chromium.googlesource.com/chromium/src/+/f217c2438a8e1f4b9e730de378ce20f754b2c3d0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `133.0.6943.142` | 2025-02-25 | `133.0.6943.141` | [`f217c2438a8e`](https://chromium.googlesource.com/chromium/src/+/f217c2438a8e1f4b9e730de378ce20f754b2c3d0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `133.0.6943.141` | 2025-02-25 | `133.0.6943.128` | [`2a5d6da0d616`](https://chromium.googlesource.com/chromium/src/+/2a5d6da0d6165d7b107502095a937fe7704fcef6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/02/stable-channel-update-for-desktop_25.html) |
| Windows | `133.0.6943.141` | 2025-02-25 | `133.0.6943.128` | [`2a5d6da0d616`](https://chromium.googlesource.com/chromium/src/+/2a5d6da0d6165d7b107502095a937fe7704fcef6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/02/stable-channel-update-for-desktop_25.html) |
| Linux | `133.0.6943.141` | 2025-02-25 | `133.0.6943.126` | [`2a5d6da0d616`](https://chromium.googlesource.com/chromium/src/+/2a5d6da0d6165d7b107502095a937fe7704fcef6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/02/stable-channel-update-for-desktop_25.html) |
| macOS | `133.0.6943.128` | 2025-02-25 | `133.0.6943.127` | [`1879fe630836`](https://chromium.googlesource.com/chromium/src/+/1879fe6308367dfe3c77e193388558217927e33d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `133.0.6943.128` | 2025-02-25 | `133.0.6943.127` | [`1879fe630836`](https://chromium.googlesource.com/chromium/src/+/1879fe6308367dfe3c77e193388558217927e33d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `133.0.6943.127` | 2025-02-18 | `133.0.6943.126` | [`d2bb6cbbd2fd`](https://chromium.googlesource.com/chromium/src/+/d2bb6cbbd2fd9bb033259efd2ebd1490a6445abb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `133.0.6943.127` | 2025-02-18 | `133.0.6943.126` | [`d2bb6cbbd2fd`](https://chromium.googlesource.com/chromium/src/+/d2bb6cbbd2fd9bb033259efd2ebd1490a6445abb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `133.0.6943.126` | 2025-02-18 | `133.0.6943.100` | [`cffa127ce7b6`](https://chromium.googlesource.com/chromium/src/+/cffa127ce7b6be72885391527c15b452056a2e81) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/02/stable-channel-update-for-desktop_18.html) |
| Windows | `133.0.6943.126` | 2025-02-18 | `133.0.6943.100` | [`cffa127ce7b6`](https://chromium.googlesource.com/chromium/src/+/cffa127ce7b6be72885391527c15b452056a2e81) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/02/stable-channel-update-for-desktop_18.html) |
| Linux | `133.0.6943.126` | 2025-02-18 | `133.0.6943.98` | [`cffa127ce7b6`](https://chromium.googlesource.com/chromium/src/+/cffa127ce7b6be72885391527c15b452056a2e81) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/02/stable-channel-update-for-desktop_18.html) |
| macOS | `133.0.6943.100` | 2025-02-18 | `133.0.6943.99` | [`b81f4196add7`](https://chromium.googlesource.com/chromium/src/+/b81f4196add7c5ff0a7ebbe13d1d6cfcb2ed17d0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `133.0.6943.100` | 2025-02-18 | `133.0.6943.99` | [`b81f4196add7`](https://chromium.googlesource.com/chromium/src/+/b81f4196add7c5ff0a7ebbe13d1d6cfcb2ed17d0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `133.0.6943.99` | 2025-02-12 | `133.0.6943.98` | [`78e57710d79f`](https://chromium.googlesource.com/chromium/src/+/78e57710d79ff9c6421c7cfa5862264fb18b2d9d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `133.0.6943.99` | 2025-02-12 | `133.0.6943.98` | [`78e57710d79f`](https://chromium.googlesource.com/chromium/src/+/78e57710d79ff9c6421c7cfa5862264fb18b2d9d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `133.0.6943.98` | 2025-02-12 | `133.0.6943.55` | [`da53563ceb66`](https://chromium.googlesource.com/chromium/src/+/da53563ceb66412e2637507c8724bd0cab05e453) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/02/stable-channel-update-for-desktop_12.html) |
| Windows | `133.0.6943.98` | 2025-02-12 | `133.0.6943.60` | [`da53563ceb66`](https://chromium.googlesource.com/chromium/src/+/da53563ceb66412e2637507c8724bd0cab05e453) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/02/stable-channel-update-for-desktop_12.html) |
| Linux | `133.0.6943.98` | 2025-02-12 | `133.0.6943.53` | [`da53563ceb66`](https://chromium.googlesource.com/chromium/src/+/da53563ceb66412e2637507c8724bd0cab05e453) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/02/stable-channel-update-for-desktop_12.html) |
| macOS | `133.0.6943.55` | 2025-02-12 | `133.0.6943.54` | [`8f8e7b4efd17`](https://chromium.googlesource.com/chromium/src/+/8f8e7b4efd17251045fe77b0435305d88876a3be) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `133.0.6943.60` | 2025-02-06 | `133.0.6943.59` | [`9b47b513b8a4`](https://chromium.googlesource.com/chromium/src/+/9b47b513b8a4d5273451257e3d78e644ac309ed7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `133.0.6943.59` | 2025-02-06 | `133.0.6943.54` | [`350f3e46a2e5`](https://chromium.googlesource.com/chromium/src/+/350f3e46a2e5bc0bc6c845a427cfdfd5b3ee367b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `133.0.6943.54` | 2025-02-04 | `133.0.6943.53` | [`8afbb35a1bb6`](https://chromium.googlesource.com/chromium/src/+/8afbb35a1bb6648f0b2efc81825743a512fa9c48) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `133.0.6943.54` | 2025-02-04 | `133.0.6943.53` | [`8afbb35a1bb6`](https://chromium.googlesource.com/chromium/src/+/8afbb35a1bb6648f0b2efc81825743a512fa9c48) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `133.0.6943.53` | 2025-02-04 | `133.0.6943.35` | [`9a80935019b0`](https://chromium.googlesource.com/chromium/src/+/9a80935019b0925b01cc21d254da203bc3986f04) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/02/stable-channel-update-for-desktop.html) |
| Windows | `133.0.6943.53` | 2025-02-04 | `133.0.6943.35` | [`9a80935019b0`](https://chromium.googlesource.com/chromium/src/+/9a80935019b0925b01cc21d254da203bc3986f04) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/02/stable-channel-update-for-desktop.html) |
| Linux | `133.0.6943.53` | 2025-02-04 | `132.0.6834.159` | [`9a80935019b0`](https://chromium.googlesource.com/chromium/src/+/9a80935019b0925b01cc21d254da203bc3986f04) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/02/stable-channel-update-for-desktop.html) |
| macOS | `133.0.6943.35` | 2025-01-29 | `132.0.6834.161` | [`74d13a8de4a4`](https://chromium.googlesource.com/chromium/src/+/74d13a8de4a4b06af27e6ffef8a9180224c5b393) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `133.0.6943.35` | 2025-01-29 | `132.0.6834.161` | [`74d13a8de4a4`](https://chromium.googlesource.com/chromium/src/+/74d13a8de4a4b06af27e6ffef8a9180224c5b393) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
