# Chrome 149

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 150 →](chrome-150.md) · [← Chrome 148](chrome-148.md)

**Stable announcement** · [June 2, 2026](https://chromereleases.googleblog.com/2026/06/stable-channel-update-for-desktop.html) · Indexed build `149.0.7827.53`

**Evidence** · Exact Chrome for Testing `149.0.7827.53` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-149.0.7827.53-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/149.0.7827.53/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`9d2c8156a72129edca4785abb98866fad60ea338`](https://chromium.googlesource.com/chromium/src/+/9d2c8156a72129edca4785abb98866fad60ea338).

The WebUI index reports configuration state. Internal debugging pages have a separate master toggle, which was off during the capture. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 149.0.7827.53](../screenshots/builds/chrome-for-testing-149.0.7827.53-macos-arm64.md).

## Visual changes

- [Network Internals adds Utilities](../screenshots/visual-changes.md#network-internals-adds-utilities)

Related guides · [`chrome://net-internals`](../urls/net-internals.md)

## Changes from the previous release

Compared with [Chrome 148](chrome-148.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 148 | This release |
| --- | --- | --- | --- |
| `chrome-untrusted://drive-picker-host` | Entered this list | — | Disabled |
| `chrome://accessibility-annotator-info` | Entered this list | — | Enabled |
| `chrome://drive-picker-host` | Entered this list | — | Disabled |
| `chrome://feature-showcase` | Entered this list | — | Disabled |
| `chrome://glic-fre` | Left this list | Enabled | — |
| `chrome://webui-toolbar.top-chrome` | State changed | Disabled | Enabled |

### Changes in Internal Debugging Page URLs

| URL | Observation | Chrome 148 | This release |
| --- | --- | --- | --- |
| `chrome://accessibility-annotator-internals` | Entered this list | — | Configuration enabled |
| `chrome://indigo-internals` | Entered this list | — | Configuration disabled |
| `chrome://subresource-filter-internals` | Entered this list | — | Configuration enabled |

## URL inventory

### Chrome URL index hosts

| URL | Observation |
| --- | --- |
| `chrome://accessibility` | Enabled |
| `chrome://accessibility-annotator-info` | Enabled |
| `chrome://actor-overlay` | Enabled |
| `chrome://app-service-internals` | Enabled |
| `chrome://app-settings` | Enabled |
| `chrome://apps` | Enabled |
| `chrome://autofill-internals` | Enabled |
| `chrome://batch-upload` | Enabled |
| `chrome://blob-internals` | Enabled |
| `chrome://bluetooth-internals` | Enabled |
| `chrome://bookmarks` | Enabled |
| `chrome://bookmarks-side-panel.top-chrome` | Enabled |
| `chrome://browser-switch` | Enabled |
| `chrome://certificate-manager` | Enabled |
| `chrome://chrome-urls` | Enabled |
| `chrome://components` | Enabled |
| `chrome://connection-help` | Enabled |
| `chrome://connection-monitoring-detected` | Enabled |
| `chrome://connectors-internals` | Enabled |
| `chrome://constrained-test` | Enabled |
| `chrome://contextual-tasks` | Enabled |
| `chrome://crashes` | Enabled |
| `chrome://credits` | Enabled |
| `chrome://customize-chrome-side-panel.top-chrome` | Enabled |
| `chrome://debug-webuis-disabled` | Enabled |
| `chrome://default-browser-modal` | Enabled |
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
| `chrome://gpu` | Enabled |
| `chrome://histograms` | Enabled |
| `chrome://history` | Enabled |
| `chrome://history-clusters-side-panel.top-chrome` | Enabled |
| `chrome://history-side-panel.top-chrome` | Enabled |
| `chrome://history-sync-optin` | Enabled |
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
| `chrome://newtab-footer` | Enabled |
| `chrome://ntp-tiles-internals` | Enabled |
| `chrome://on-device-translation-internals` | Enabled |
| `chrome://password-manager` | Enabled |
| `chrome://password-manager-internals` | Enabled |
| `chrome://policy` | Enabled |
| `chrome://predictors` | Enabled |
| `chrome://prefs-internals` | Enabled |
| `chrome://print` | Enabled |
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
| `chrome://skills` | Enabled |
| `chrome://suggest-internals` | Enabled |
| `chrome://support-tool` | Enabled |
| `chrome://sync-confirmation` | Enabled |
| `chrome://sync-internals` | Enabled |
| `chrome://system` | Enabled |
| `chrome://tab-search.top-chrome` | Enabled |
| `chrome://terms` | Enabled |
| `chrome://traces` | Enabled |
| `chrome://traces-internals` | Enabled |
| `chrome://translate-internals` | Enabled |
| `chrome://updater` | Enabled |
| `chrome://usb-internals` | Enabled |
| `chrome://version` | Enabled |
| `chrome://view-cert` | Enabled |
| `chrome://watermark` | Enabled |
| `chrome://web-app-internals` | Enabled |
| `chrome://webnn-internals` | Enabled |
| `chrome://webrtc-internals` | Enabled |
| `chrome://webui-toolbar.top-chrome` | Enabled |
| `chrome-untrusted://data-sharing` | Enabled |
| `chrome-untrusted://glic` | Enabled |
| `chrome-untrusted://lens` | Enabled |
| `chrome-untrusted://lens-overlay` | Enabled |
| `chrome-untrusted://print` | Enabled |
| `chrome-untrusted://read-anything-side-panel.top-chrome` | Enabled |
| `chrome://access-code-cast` | Disabled |
| `chrome://attribution-internals` | Disabled |
| `chrome://comments-side-panel.top-chrome` | Disabled |
| `chrome://drive-picker-host` | Disabled |
| `chrome://feature-showcase` | Disabled |
| `chrome://newtab` | Disabled |
| `chrome://omnibox-popup.top-chrome` | Disabled |
| `chrome://search-engine-choice` | Disabled |
| `chrome://tab-group-home` | Disabled |
| `chrome://tabs-from-other-devices.top-chrome` | Disabled |
| `chrome://topics-internals` | Disabled |
| `chrome://webui-browser` | Disabled |
| `chrome://whats-new` | Disabled |
| `chrome-untrusted://ai-overlay-dialog` | Disabled |
| `chrome-untrusted://compose` | Disabled |
| `chrome-untrusted://drive-picker-host` | Disabled |
| `chrome-untrusted://ntp-microsoft-auth` | Disabled |

### Internal Debugging Page URLs

| URL | Observation |
| --- | --- |
| `chrome://accessibility-annotator-internals` | Configuration enabled |
| `chrome://actor-internals` | Configuration enabled |
| `chrome://autofill-ml-internals` | Configuration enabled |
| `chrome://color-pipeline-internals` | Configuration enabled |
| `chrome://commerce-internals` | Configuration enabled |
| `chrome://content-annotator-internals` | Configuration enabled |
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
| `chrome://private-ai-internals` | Configuration enabled |
| `chrome://profile-internals` | Configuration enabled |
| `chrome://regional-capabilities-internals` | Configuration enabled |
| `chrome://safe-browsing` | Configuration enabled |
| `chrome://subresource-filter-internals` | Configuration enabled |
| `chrome://tab-strip-internals` | Configuration enabled |
| `chrome://tracing` | Configuration enabled |
| `chrome://ukm` | Configuration enabled |
| `chrome://unexportable-keys-internals` | Configuration enabled |
| `chrome://user-actions` | Configuration enabled |
| `chrome://user-education-internals` | Configuration enabled |
| `chrome://webrtc-logs` | Configuration enabled |
| `chrome://webui-gallery` | Configuration enabled |
| `chrome://webuijserror` | Configuration enabled |
| `chrome://chrome-finds-internals` | Configuration disabled |
| `chrome://indigo-internals` | Configuration disabled |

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

**Indexed build** · `149.0.7827.53`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `149.0.7827.201` | 2026-06-25 | `149.0.7827.200` | [`6a7b3dbec3b2`](https://chromium.googlesource.com/chromium/src/+/6a7b3dbec3b2ca25877c2553b5473b2f277ef644) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `149.0.7827.201` | 2026-06-25 | `149.0.7827.200` | [`6a7b3dbec3b2`](https://chromium.googlesource.com/chromium/src/+/6a7b3dbec3b2ca25877c2553b5473b2f277ef644) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `149.0.7827.200` | 2026-06-25 | `149.0.7827.199` | [`c35c164b1b6d`](https://chromium.googlesource.com/chromium/src/+/c35c164b1b6d1adca9eddf914ed6d0d0743dba6a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `149.0.7827.200` | 2026-06-25 | `149.0.7827.199` | [`c35c164b1b6d`](https://chromium.googlesource.com/chromium/src/+/c35c164b1b6d1adca9eddf914ed6d0d0743dba6a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `149.0.7827.200` | 2026-06-25 | `149.0.7827.196` | [`c35c164b1b6d`](https://chromium.googlesource.com/chromium/src/+/c35c164b1b6d1adca9eddf914ed6d0d0743dba6a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `149.0.7827.199` | 2026-06-25 | `149.0.7827.198` | [`5bbcd10e80dc`](https://chromium.googlesource.com/chromium/src/+/5bbcd10e80dc2ae6cae531f4de2a9deb432369f8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `149.0.7827.199` | 2026-06-25 | `149.0.7827.198` | [`5bbcd10e80dc`](https://chromium.googlesource.com/chromium/src/+/5bbcd10e80dc2ae6cae531f4de2a9deb432369f8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `149.0.7827.198` | 2026-06-24 | `149.0.7827.197` | [`97c67c115ae4`](https://chromium.googlesource.com/chromium/src/+/97c67c115ae424f3f1e1b66cde1a2beccfe4cf15) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `149.0.7827.198` | 2026-06-24 | `149.0.7827.197` | [`97c67c115ae4`](https://chromium.googlesource.com/chromium/src/+/97c67c115ae424f3f1e1b66cde1a2beccfe4cf15) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `149.0.7827.197` | 2026-06-23 | `149.0.7827.196` | [`c4198d130c11`](https://chromium.googlesource.com/chromium/src/+/c4198d130c11d41dd01ec4f57b781c40cce65d38) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `149.0.7827.197` | 2026-06-23 | `149.0.7827.196` | [`c4198d130c11`](https://chromium.googlesource.com/chromium/src/+/c4198d130c11d41dd01ec4f57b781c40cce65d38) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `149.0.7827.196` | 2026-06-23 | `149.0.7827.158` | [`43eb30368c6c`](https://chromium.googlesource.com/chromium/src/+/43eb30368c6ca3d14d540487954abb2780aeae3a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `149.0.7827.196` | 2026-06-23 | `149.0.7827.158` | [`43eb30368c6c`](https://chromium.googlesource.com/chromium/src/+/43eb30368c6ca3d14d540487954abb2780aeae3a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `149.0.7827.196` | 2026-06-23 | `149.0.7827.155` | [`43eb30368c6c`](https://chromium.googlesource.com/chromium/src/+/43eb30368c6ca3d14d540487954abb2780aeae3a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `149.0.7827.158` | 2026-06-23 | `149.0.7827.157` | [`c9ac957cf437`](https://chromium.googlesource.com/chromium/src/+/c9ac957cf43730412d5ea27d0ca82f9ed3c6884a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `149.0.7827.158` | 2026-06-23 | `149.0.7827.157` | [`c9ac957cf437`](https://chromium.googlesource.com/chromium/src/+/c9ac957cf43730412d5ea27d0ca82f9ed3c6884a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `149.0.7827.157` | 2026-06-17 | `149.0.7827.156` | [`1cb2993636f5`](https://chromium.googlesource.com/chromium/src/+/1cb2993636f5844f333dff605ac63a93a38ad101) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `149.0.7827.157` | 2026-06-17 | `149.0.7827.156` | [`1cb2993636f5`](https://chromium.googlesource.com/chromium/src/+/1cb2993636f5844f333dff605ac63a93a38ad101) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `149.0.7827.156` | 2026-06-16 | `149.0.7827.155` | [`cd0bc356a693`](https://chromium.googlesource.com/chromium/src/+/cd0bc356a693574f1eb1fa12a130f259abbcf4dd) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `149.0.7827.156` | 2026-06-16 | `149.0.7827.155` | [`cd0bc356a693`](https://chromium.googlesource.com/chromium/src/+/cd0bc356a693574f1eb1fa12a130f259abbcf4dd) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `149.0.7827.155` | 2026-06-16 | `149.0.7827.116` | [`07b52360cc15`](https://chromium.googlesource.com/chromium/src/+/07b52360cc15066f987c910ab34dfbcd4a8778d2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `149.0.7827.155` | 2026-06-16 | `149.0.7827.116` | [`07b52360cc15`](https://chromium.googlesource.com/chromium/src/+/07b52360cc15066f987c910ab34dfbcd4a8778d2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `149.0.7827.155` | 2026-06-16 | `149.0.7827.114` | [`07b52360cc15`](https://chromium.googlesource.com/chromium/src/+/07b52360cc15066f987c910ab34dfbcd4a8778d2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `149.0.7827.116` | 2026-06-16 | `149.0.7827.115` | [`059c64964087`](https://chromium.googlesource.com/chromium/src/+/059c64964087769ae0661a8792d569c1cf46f636) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `149.0.7827.116` | 2026-06-16 | `149.0.7827.115` | [`059c64964087`](https://chromium.googlesource.com/chromium/src/+/059c64964087769ae0661a8792d569c1cf46f636) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `149.0.7827.115` | 2026-06-11 | `149.0.7827.114` | [`daf70f9ddee4`](https://chromium.googlesource.com/chromium/src/+/daf70f9ddee4b45d4f8870f574fbde61c0db4ca7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `149.0.7827.115` | 2026-06-11 | `149.0.7827.114` | [`daf70f9ddee4`](https://chromium.googlesource.com/chromium/src/+/daf70f9ddee4b45d4f8870f574fbde61c0db4ca7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `149.0.7827.114` | 2026-06-11 | `149.0.7827.104` | [`5be7af702aa7`](https://chromium.googlesource.com/chromium/src/+/5be7af702aa73ed64f47858cecc86290e42f2a20) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/06/stable-channel-update-for-desktop_01962725236.html) |
| Windows | `149.0.7827.114` | 2026-06-11 | `149.0.7827.104` | [`5be7af702aa7`](https://chromium.googlesource.com/chromium/src/+/5be7af702aa73ed64f47858cecc86290e42f2a20) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/06/stable-channel-update-for-desktop_01962725236.html) |
| Linux | `149.0.7827.114` | 2026-06-11 | `149.0.7827.102` | [`5be7af702aa7`](https://chromium.googlesource.com/chromium/src/+/5be7af702aa73ed64f47858cecc86290e42f2a20) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/06/stable-channel-update-for-desktop_01962725236.html) |
| macOS | `149.0.7827.104` | 2026-06-11 | `149.0.7827.103` | [`2a7ea099bbc2`](https://chromium.googlesource.com/chromium/src/+/2a7ea099bbc21597cd8b76519bdae9144cbd9573) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `149.0.7827.104` | 2026-06-11 | `149.0.7827.103` | [`2a7ea099bbc2`](https://chromium.googlesource.com/chromium/src/+/2a7ea099bbc21597cd8b76519bdae9144cbd9573) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `149.0.7827.103` | 2026-06-08 | `149.0.7827.102` | [`39b29242bd61`](https://chromium.googlesource.com/chromium/src/+/39b29242bd61cdd8cf7d5c293800d97c4ac403d6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `149.0.7827.103` | 2026-06-08 | `149.0.7827.102` | [`39b29242bd61`](https://chromium.googlesource.com/chromium/src/+/39b29242bd61cdd8cf7d5c293800d97c4ac403d6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `149.0.7827.102` | 2026-06-08 | `149.0.7827.55` | [`112f665d98a2`](https://chromium.googlesource.com/chromium/src/+/112f665d98a2fe84b156c74fbea2aed742f16c15) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/06/stable-channel-update-for-desktop_0153744567.html) |
| Windows | `149.0.7827.102` | 2026-06-08 | `149.0.7827.55` | [`112f665d98a2`](https://chromium.googlesource.com/chromium/src/+/112f665d98a2fe84b156c74fbea2aed742f16c15) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/06/stable-channel-update-for-desktop_0153744567.html) |
| Linux | `149.0.7827.102` | 2026-06-08 | `149.0.7827.53` | [`112f665d98a2`](https://chromium.googlesource.com/chromium/src/+/112f665d98a2fe84b156c74fbea2aed742f16c15) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/06/stable-channel-update-for-desktop_0153744567.html) |
| macOS | `149.0.7827.55` | 2026-06-08 | `149.0.7827.54` | [`3188f8a607ae`](https://chromium.googlesource.com/chromium/src/+/3188f8a607ae7e067593be8aab7f02d2451fec07) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `149.0.7827.55` | 2026-06-08 | `149.0.7827.54` | [`3188f8a607ae`](https://chromium.googlesource.com/chromium/src/+/3188f8a607ae7e067593be8aab7f02d2451fec07) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `149.0.7827.53` | 2026-06-02 | `148.0.7778.215` | [`9d2c8156a721`](https://chromium.googlesource.com/chromium/src/+/9d2c8156a72129edca4785abb98866fad60ea338) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/06/stable-channel-update-for-desktop.html) |
| macOS | `149.0.7827.54` | 2026-05-29 | `149.0.7827.53` | [`42ce21f112d0`](https://chromium.googlesource.com/chromium/src/+/42ce21f112d0b2ba486bbb5cadb225f78b4ddb97) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `149.0.7827.54` | 2026-05-29 | `149.0.7827.53` | [`42ce21f112d0`](https://chromium.googlesource.com/chromium/src/+/42ce21f112d0b2ba486bbb5cadb225f78b4ddb97) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `149.0.7827.53` | 2026-05-29 | `149.0.7827.29` | [`9d2c8156a721`](https://chromium.googlesource.com/chromium/src/+/9d2c8156a72129edca4785abb98866fad60ea338) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `149.0.7827.53` | 2026-05-29 | `149.0.7827.22` | [`9d2c8156a721`](https://chromium.googlesource.com/chromium/src/+/9d2c8156a72129edca4785abb98866fad60ea338) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `149.0.7827.29` | 2026-05-21 | `148.0.7778.180` | [`b5cf2f5701df`](https://chromium.googlesource.com/chromium/src/+/b5cf2f5701df14b5b910f94394b7292f4bb1ca77) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `149.0.7827.22` | 2026-05-20 | `148.0.7778.180` | [`e44bf5d2837a`](https://chromium.googlesource.com/chromium/src/+/e44bf5d2837ae8a8b51feb6025022cfc81bf3865) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
