# Chrome 136

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 137 →](chrome-137.md) · [← Chrome 135](chrome-135.md)

**Stable announcement** · [May 6, 2025](https://chromereleases.googleblog.com/2025/05/stable-channel-update-for-desktop.html) · Indexed build `136.0.7103.92`

**Evidence** · Exact Chrome for Testing `136.0.7103.92` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-136.0.7103.92-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/136.0.7103.92/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`cb81a4cc5087a8303a6c8827ee2b80b71d26e334`](https://chromium.googlesource.com/chromium/src/+/cb81a4cc5087a8303a6c8827ee2b80b71d26e334).

The WebUI index reports configuration state. Internal debugging pages have a separate master toggle, which was off during the capture. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 136.0.7103.92](../screenshots/builds/chrome-for-testing-136.0.7103.92-macos-arm64.md).

## Changes from the previous release

Compared with [Chrome 135](chrome-135.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 135 | This release |
| --- | --- | --- | --- |
| `chrome://glic` | State changed | Disabled | Enabled |
| `chrome://glic-fre` | State changed | Disabled | Enabled |
| `chrome://history-side-panel.top-chrome` | Entered this list | — | Enabled |
| `chrome://history-sync-optin` | Entered this list | — | Disabled |

### Changes in Internal Debugging Page URLs

| URL | Observation | Chrome 135 | This release |
| --- | --- | --- | --- |
| `chrome://traces` | Entered this list | — | Configuration enabled |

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
| `chrome://glic` | Enabled |
| `chrome://glic-fre` | Enabled |
| `chrome://gpu` | Enabled |
| `chrome://histograms` | Enabled |
| `chrome://history` | Enabled |
| `chrome://history-clusters-side-panel.top-chrome` | Enabled |
| `chrome://history-side-panel.top-chrome` | Enabled |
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
| `chrome://history-sync-optin` | Disabled |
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
| `chrome://traces` | Configuration enabled |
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

**Indexed build** · `136.0.7103.92`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `136.0.7103.116` | 2025-05-27 | `136.0.7103.115` | [`5e3a5617c213`](https://chromium.googlesource.com/chromium/src/+/5e3a5617c213baaa2faa2bd2cc0e73201a3a5f9c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `136.0.7103.116` | 2025-05-27 | `136.0.7103.115` | [`5e3a5617c213`](https://chromium.googlesource.com/chromium/src/+/5e3a5617c213baaa2faa2bd2cc0e73201a3a5f9c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `136.0.7103.115` | 2025-05-21 | `136.0.7103.114` | [`8eb57f0b66c7`](https://chromium.googlesource.com/chromium/src/+/8eb57f0b66c71bb0370308715a7529d432d3f820) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `136.0.7103.115` | 2025-05-21 | `136.0.7103.114` | [`8eb57f0b66c7`](https://chromium.googlesource.com/chromium/src/+/8eb57f0b66c71bb0370308715a7529d432d3f820) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `136.0.7103.114` | 2025-05-14 | `136.0.7103.113` | [`cedfcc36d433`](https://chromium.googlesource.com/chromium/src/+/cedfcc36d433dba0d681ec32e86b8d0593fc820c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `136.0.7103.114` | 2025-05-14 | `136.0.7103.113` | [`cedfcc36d433`](https://chromium.googlesource.com/chromium/src/+/cedfcc36d433dba0d681ec32e86b8d0593fc820c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `136.0.7103.113` | 2025-05-14 | `136.0.7103.94` | [`76fa3c178240`](https://chromium.googlesource.com/chromium/src/+/76fa3c1782406c63308c70b54f228fd39c7aaa71) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/05/stable-channel-update-for-desktop_14.html) |
| Windows | `136.0.7103.113` | 2025-05-14 | `136.0.7103.94` | [`76fa3c178240`](https://chromium.googlesource.com/chromium/src/+/76fa3c1782406c63308c70b54f228fd39c7aaa71) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/05/stable-channel-update-for-desktop_14.html) |
| Linux | `136.0.7103.113` | 2025-05-14 | `136.0.7103.92` | [`76fa3c178240`](https://chromium.googlesource.com/chromium/src/+/76fa3c1782406c63308c70b54f228fd39c7aaa71) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/05/stable-channel-update-for-desktop_14.html) |
| macOS | `136.0.7103.94` | 2025-05-14 | `136.0.7103.93` | [`fa0be0b33deb`](https://chromium.googlesource.com/chromium/src/+/fa0be0b33debeb378a8e6ad9c599be34e2dc3b37) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `136.0.7103.94` | 2025-05-14 | `136.0.7103.93` | [`fa0be0b33deb`](https://chromium.googlesource.com/chromium/src/+/fa0be0b33debeb378a8e6ad9c599be34e2dc3b37) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `136.0.7103.93` | 2025-05-06 | `136.0.7103.92` | [`d15f7e0b7b45`](https://chromium.googlesource.com/chromium/src/+/d15f7e0b7b458c1502136e8aee33a8187c49a489) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `136.0.7103.93` | 2025-05-06 | `136.0.7103.92` | [`d15f7e0b7b45`](https://chromium.googlesource.com/chromium/src/+/d15f7e0b7b458c1502136e8aee33a8187c49a489) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `136.0.7103.92` | 2025-05-06 | `136.0.7103.49` | [`cb81a4cc5087`](https://chromium.googlesource.com/chromium/src/+/cb81a4cc5087a8303a6c8827ee2b80b71d26e334) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/05/stable-channel-update-for-desktop.html) |
| Windows | `136.0.7103.92` | 2025-05-06 | `136.0.7103.49` | [`cb81a4cc5087`](https://chromium.googlesource.com/chromium/src/+/cb81a4cc5087a8303a6c8827ee2b80b71d26e334) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/05/stable-channel-update-for-desktop.html) |
| Linux | `136.0.7103.92` | 2025-05-06 | `136.0.7103.59` | [`cb81a4cc5087`](https://chromium.googlesource.com/chromium/src/+/cb81a4cc5087a8303a6c8827ee2b80b71d26e334) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/05/stable-channel-update-for-desktop.html) |
| Linux | `136.0.7103.59` | 2025-04-29 | `135.0.7049.114` | [`d4b493843f5f`](https://chromium.googlesource.com/chromium/src/+/d4b493843f5f23217df99a83aa28747602841382) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/04/stable-channel-update-for-desktop_29.html) |
| macOS | `136.0.7103.49` | 2025-04-29 | `136.0.7103.48` | [`031848bc6ad0`](https://chromium.googlesource.com/chromium/src/+/031848bc6ad02b97854f3d6154d3aefd0434756a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `136.0.7103.49` | 2025-04-29 | `136.0.7103.48` | [`031848bc6ad0`](https://chromium.googlesource.com/chromium/src/+/031848bc6ad02b97854f3d6154d3aefd0434756a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `136.0.7103.48` | 2025-04-23 | `135.0.7049.116` | [`8d621d9143e4`](https://chromium.googlesource.com/chromium/src/+/8d621d9143e4526d70d688abf40651c149908708) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `136.0.7103.48` | 2025-04-23 | `135.0.7049.116` | [`8d621d9143e4`](https://chromium.googlesource.com/chromium/src/+/8d621d9143e4526d70d688abf40651c149908708) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
