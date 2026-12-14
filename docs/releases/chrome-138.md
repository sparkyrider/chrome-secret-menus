# Chrome 138

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 139 →](chrome-139.md) · [← Chrome 137](chrome-137.md)

**Stable announcement** · [June 24, 2025](https://chromereleases.googleblog.com/2025/06/stable-channel-update-for-desktop_24.html) · Indexed build `138.0.7204.49`

**Evidence** · Exact Chrome for Testing `138.0.7204.49` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-138.0.7204.49-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/138.0.7204.49/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`d2b48fd5f7813ed477a2d68fa232b8178fa4fb1e`](https://chromium.googlesource.com/chromium/src/+/d2b48fd5f7813ed477a2d68fa232b8178fa4fb1e).

The WebUI index reports configuration state. Internal debugging pages have a separate master toggle, which was off during the capture. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 138.0.7204.49](../screenshots/builds/chrome-for-testing-138.0.7204.49-macos-arm64.md).

## Visual changes

- [The GPU report lists TreesInViz](../screenshots/visual-changes.md#the-gpu-report-lists-treesinviz)

Related guides · [`chrome://gpu`](../urls/gpu.md)

## Changes from the previous release

Compared with [Chrome 137](chrome-137.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 137 | This release |
| --- | --- | --- | --- |
| `chrome://debug-webuis-disabled` | Entered this list | — | Enabled |
| `chrome://extensions-zero-state` | Entered this list | — | Enabled |
| `chrome://tab-group-home` | Entered this list | — | Disabled |

### Changes in Internal Debugging Page URLs

| URL | Observation | Chrome 137 | This release |
| --- | --- | --- | --- |
| `chrome://infobar-internals` | Entered this list | — | Configuration enabled |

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
| `chrome://debug-webuis-disabled` | Enabled |
| `chrome://device-log` | Enabled |
| `chrome://dino` | Enabled |
| `chrome://downloads` | Enabled |
| `chrome://extensions` | Enabled |
| `chrome://extensions-internals` | Enabled |
| `chrome://extensions-zero-state` | Enabled |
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
| `chrome://privacy-sandbox-base-dialog` | Enabled |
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
| `chrome-untrusted://data-sharing` | Enabled |
| `chrome-untrusted://lens` | Enabled |
| `chrome-untrusted://lens-overlay` | Enabled |
| `chrome-untrusted://print` | Enabled |
| `chrome-untrusted://privacy-sandbox-dialog` | Enabled |
| `chrome-untrusted://read-anything-side-panel.top-chrome` | Enabled |
| `chrome://access-code-cast` | Disabled |
| `chrome://history-sync-optin` | Disabled |
| `chrome://newtab` | Disabled |
| `chrome://newtab-footer` | Disabled |
| `chrome://omnibox-popup.top-chrome` | Disabled |
| `chrome://search-engine-choice` | Disabled |
| `chrome://tab-group-home` | Disabled |
| `chrome://whats-new` | Disabled |
| `chrome-untrusted://compose` | Disabled |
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
| `chrome://infobar-internals` | Configuration enabled |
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

**Indexed build** · `138.0.7204.49`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `138.0.7204.185` | 2025-07-30 | `138.0.7204.184` | [`1a058aeb041b`](https://chromium.googlesource.com/chromium/src/+/1a058aeb041b4cbf93140e00bb2075106c8bc669) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `138.0.7204.185` | 2025-07-30 | `138.0.7204.184` | [`1a058aeb041b`](https://chromium.googlesource.com/chromium/src/+/1a058aeb041b4cbf93140e00bb2075106c8bc669) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `138.0.7204.184` | 2025-07-29 | `138.0.7204.183` | [`7ea839044480`](https://chromium.googlesource.com/chromium/src/+/7ea839044480a944888296dc0cccc5afb60b736c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `138.0.7204.184` | 2025-07-29 | `138.0.7204.183` | [`7ea839044480`](https://chromium.googlesource.com/chromium/src/+/7ea839044480a944888296dc0cccc5afb60b736c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `138.0.7204.183` | 2025-07-29 | `138.0.7204.170` | [`e90faf484ddb`](https://chromium.googlesource.com/chromium/src/+/e90faf484ddbc033fc9bf337621761d3dd5c5289) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/07/stable-channel-update-for-desktop_29.html) |
| Windows | `138.0.7204.183` | 2025-07-29 | `138.0.7204.170` | [`e90faf484ddb`](https://chromium.googlesource.com/chromium/src/+/e90faf484ddbc033fc9bf337621761d3dd5c5289) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/07/stable-channel-update-for-desktop_29.html) |
| Linux | `138.0.7204.183` | 2025-07-29 | `138.0.7204.168` | [`e90faf484ddb`](https://chromium.googlesource.com/chromium/src/+/e90faf484ddbc033fc9bf337621761d3dd5c5289) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/07/stable-channel-update-for-desktop_29.html) |
| macOS | `138.0.7204.170` | 2025-07-29 | `138.0.7204.169` | [`0a5f704688ef`](https://chromium.googlesource.com/chromium/src/+/0a5f704688efacc0ba7d73f4ac79db959bcded57) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `138.0.7204.170` | 2025-07-29 | `138.0.7204.169` | [`0a5f704688ef`](https://chromium.googlesource.com/chromium/src/+/0a5f704688efacc0ba7d73f4ac79db959bcded57) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `138.0.7204.169` | 2025-07-22 | `138.0.7204.168` | [`f67687ed433d`](https://chromium.googlesource.com/chromium/src/+/f67687ed433da666b8d134ca10de067bcc94c6fe) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `138.0.7204.169` | 2025-07-22 | `138.0.7204.168` | [`f67687ed433d`](https://chromium.googlesource.com/chromium/src/+/f67687ed433da666b8d134ca10de067bcc94c6fe) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `138.0.7204.168` | 2025-07-22 | `138.0.7204.159` | [`3e8d82e86e9f`](https://chromium.googlesource.com/chromium/src/+/3e8d82e86e9f508e88ed406c2a24657a6c691d30) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/07/stable-channel-update-for-desktop_22.html) |
| Windows | `138.0.7204.168` | 2025-07-22 | `138.0.7204.159` | [`3e8d82e86e9f`](https://chromium.googlesource.com/chromium/src/+/3e8d82e86e9f508e88ed406c2a24657a6c691d30) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/07/stable-channel-update-for-desktop_22.html) |
| Linux | `138.0.7204.168` | 2025-07-22 | `138.0.7204.157` | [`3e8d82e86e9f`](https://chromium.googlesource.com/chromium/src/+/3e8d82e86e9f508e88ed406c2a24657a6c691d30) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/07/stable-channel-update-for-desktop_22.html) |
| macOS | `138.0.7204.159` | 2025-07-22 | `138.0.7204.158` | [`10ccb0a46b64`](https://chromium.googlesource.com/chromium/src/+/10ccb0a46b64841185572d6e7b78210bd74bde5d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `138.0.7204.159` | 2025-07-22 | `138.0.7204.158` | [`10ccb0a46b64`](https://chromium.googlesource.com/chromium/src/+/10ccb0a46b64841185572d6e7b78210bd74bde5d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `138.0.7204.158` | 2025-07-15 | `138.0.7204.157` | [`903c1a4e1274`](https://chromium.googlesource.com/chromium/src/+/903c1a4e1274a274ac03d20a24ab16634d064418) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `138.0.7204.158` | 2025-07-15 | `138.0.7204.157` | [`903c1a4e1274`](https://chromium.googlesource.com/chromium/src/+/903c1a4e1274a274ac03d20a24ab16634d064418) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `138.0.7204.157` | 2025-07-15 | `138.0.7204.102` | [`e533e98b1267`](https://chromium.googlesource.com/chromium/src/+/e533e98b1267baa1f1c46d666b120e64e5146aa9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/07/stable-channel-update-for-desktop_15.html) |
| Windows | `138.0.7204.157` | 2025-07-15 | `138.0.7204.102` | [`e533e98b1267`](https://chromium.googlesource.com/chromium/src/+/e533e98b1267baa1f1c46d666b120e64e5146aa9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/07/stable-channel-update-for-desktop_15.html) |
| Linux | `138.0.7204.157` | 2025-07-15 | `138.0.7204.100` | [`e533e98b1267`](https://chromium.googlesource.com/chromium/src/+/e533e98b1267baa1f1c46d666b120e64e5146aa9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/07/stable-channel-update-for-desktop_15.html) |
| macOS | `138.0.7204.102` | 2025-07-15 | `138.0.7204.101` | [`f9f664b8a827`](https://chromium.googlesource.com/chromium/src/+/f9f664b8a827bbd641377218cc3140686f1385ee) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `138.0.7204.102` | 2025-07-15 | `138.0.7204.101` | [`f9f664b8a827`](https://chromium.googlesource.com/chromium/src/+/f9f664b8a827bbd641377218cc3140686f1385ee) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `138.0.7204.101` | 2025-07-08 | `138.0.7204.100` | [`a2159ad9ab80`](https://chromium.googlesource.com/chromium/src/+/a2159ad9ab8037bd34a21b9903003e0964c2075b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `138.0.7204.101` | 2025-07-08 | `138.0.7204.100` | [`a2159ad9ab80`](https://chromium.googlesource.com/chromium/src/+/a2159ad9ab8037bd34a21b9903003e0964c2075b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `138.0.7204.100` | 2025-07-08 | `138.0.7204.94` | [`5f45b4744e3d`](https://chromium.googlesource.com/chromium/src/+/5f45b4744e3d5ba82c2ca6d942f1e7a516110752) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `138.0.7204.100` | 2025-07-08 | `138.0.7204.98` | [`5f45b4744e3d`](https://chromium.googlesource.com/chromium/src/+/5f45b4744e3d5ba82c2ca6d942f1e7a516110752) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `138.0.7204.100` | 2025-07-08 | `138.0.7204.92` | [`5f45b4744e3d`](https://chromium.googlesource.com/chromium/src/+/5f45b4744e3d5ba82c2ca6d942f1e7a516110752) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `138.0.7204.98` | 2025-07-08 | `138.0.7204.97` | [`3945acd2a157`](https://chromium.googlesource.com/chromium/src/+/3945acd2a15782b78c45e9c9c447b51d2599cf04) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `138.0.7204.94` | 2025-07-08 | `138.0.7204.93` | [`545025748884`](https://chromium.googlesource.com/chromium/src/+/5450257488848fa5bab09dea663ce77edfb17672) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `138.0.7204.97` | 2025-06-30 | `138.0.7204.96` | [`14f98e519099`](https://chromium.googlesource.com/chromium/src/+/14f98e519099bc5d4beb1c54e49807a284fe3e63) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `138.0.7204.96` | 2025-06-30 | `138.0.7204.51` | [`f01343ee86bd`](https://chromium.googlesource.com/chromium/src/+/f01343ee86bdb55cc999f82381f038cdbf20db62) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/06/stable-channel-update-for-desktop_30.html) |
| macOS | `138.0.7204.93` | 2025-06-30 | `138.0.7204.92` | [`6ba765882015`](https://chromium.googlesource.com/chromium/src/+/6ba765882015a451663f48e7c0330d883250061c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| macOS | `138.0.7204.92` | 2025-06-30 | `138.0.7204.51` | [`f079b9bc781e`](https://chromium.googlesource.com/chromium/src/+/f079b9bc781e3c2adb1496ea1d72812deb0ddb3d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/06/stable-channel-update-for-desktop_30.html) |
| Linux | `138.0.7204.92` | 2025-06-30 | `138.0.7204.49` | [`f079b9bc781e`](https://chromium.googlesource.com/chromium/src/+/f079b9bc781e3c2adb1496ea1d72812deb0ddb3d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/06/stable-channel-update-for-desktop_30.html) |
| macOS | `138.0.7204.51` | 2025-06-30 | `138.0.7204.50` | [`6b11d3f9cba9`](https://chromium.googlesource.com/chromium/src/+/6b11d3f9cba9dd3ee5c76c50fabcc6b81ec10f9e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `138.0.7204.51` | 2025-06-30 | `138.0.7204.50` | [`6b11d3f9cba9`](https://chromium.googlesource.com/chromium/src/+/6b11d3f9cba9dd3ee5c76c50fabcc6b81ec10f9e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `138.0.7204.50` | 2025-06-24 | `138.0.7204.49` | [`0d4712a3edf9`](https://chromium.googlesource.com/chromium/src/+/0d4712a3edf9bf23eeeef02d799ac84541244fd2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/06/stable-channel-update-for-desktop_24.html) |
| Windows | `138.0.7204.50` | 2025-06-24 | `138.0.7204.49` | [`0d4712a3edf9`](https://chromium.googlesource.com/chromium/src/+/0d4712a3edf9bf23eeeef02d799ac84541244fd2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/06/stable-channel-update-for-desktop_24.html) |
| macOS | `138.0.7204.49` | 2025-06-24 | `138.0.7204.35` | [`d2b48fd5f781`](https://chromium.googlesource.com/chromium/src/+/d2b48fd5f7813ed477a2d68fa232b8178fa4fb1e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/06/stable-channel-update-for-desktop_24.html) |
| Windows | `138.0.7204.49` | 2025-06-24 | `138.0.7204.35` | [`d2b48fd5f781`](https://chromium.googlesource.com/chromium/src/+/d2b48fd5f7813ed477a2d68fa232b8178fa4fb1e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/06/stable-channel-update-for-desktop_24.html) |
| Linux | `138.0.7204.49` | 2025-06-24 | `137.0.7151.119` | [`d2b48fd5f781`](https://chromium.googlesource.com/chromium/src/+/d2b48fd5f7813ed477a2d68fa232b8178fa4fb1e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/06/stable-channel-update-for-desktop_24.html) |
| macOS | `138.0.7204.35` | 2025-06-18 | `137.0.7151.121` | [`0ab811c9b69f`](https://chromium.googlesource.com/chromium/src/+/0ab811c9b69f109739dd2a31d91983c1af2cd3bf) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `138.0.7204.35` | 2025-06-18 | `137.0.7151.121` | [`0ab811c9b69f`](https://chromium.googlesource.com/chromium/src/+/0ab811c9b69f109739dd2a31d91983c1af2cd3bf) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
