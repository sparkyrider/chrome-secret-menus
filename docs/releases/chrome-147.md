# Chrome 147

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 148 →](chrome-148.md) · [← Chrome 146](chrome-146.md)

**Stable announcement** · [April 7, 2026](https://chromereleases.googleblog.com/2026/04/stable-channel-update-for-desktop.html) · Indexed build `147.0.7727.55`

**Evidence** · Exact Chrome for Testing `147.0.7727.55` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-147.0.7727.55-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/147.0.7727.55/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`7dc2b8f6f651b42c0a8f3634c9feb5e0b6b25c91`](https://chromium.googlesource.com/chromium/src/+/7dc2b8f6f651b42c0a8f3634c9feb5e0b6b25c91).

The WebUI index reports configuration state. Internal debugging pages have a separate master toggle, which was off during the capture. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 147.0.7727.55](../screenshots/builds/chrome-for-testing-147.0.7727.55-macos-arm64.md).

## Changes from the previous release

Compared with [Chrome 146](chrome-146.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 146 | This release |
| --- | --- | --- | --- |
| `chrome-untrusted://glic` | Entered this list | — | Enabled |
| `chrome-untrusted://privacy-sandbox-dialog` | Left this list | Enabled | — |
| `chrome://prefs-internals` | Entered this list | — | Enabled |
| `chrome://privacy-sandbox-dialog` | Left this list | Enabled | — |
| `chrome://skills` | State changed | Disabled | Enabled |
| `chrome://webnn-internals` | Entered this list | — | Enabled |

### Changes in Internal Debugging Page URLs

| URL | Observation | Chrome 146 | This release |
| --- | --- | --- | --- |
| `chrome://chrome-finds-internals` | Entered this list | — | Configuration disabled |
| `chrome://content-annotator-internals` | Entered this list | — | Configuration enabled |
| `chrome://legion-internals` | Left this list | Configuration disabled | — |
| `chrome://private-ai-internals` | Entered this list | — | Configuration enabled |

## URL inventory

### Chrome URL index hosts

| URL | Observation |
| --- | --- |
| `chrome://accessibility` | Enabled |
| `chrome://actor-overlay` | Enabled |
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
| `chrome://glic-fre` | Enabled |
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
| `chrome://topics-internals` | Enabled |
| `chrome://traces` | Enabled |
| `chrome://traces-internals` | Enabled |
| `chrome://translate-internals` | Enabled |
| `chrome://usb-internals` | Enabled |
| `chrome://version` | Enabled |
| `chrome://view-cert` | Enabled |
| `chrome://watermark` | Enabled |
| `chrome://web-app-internals` | Enabled |
| `chrome://webnn-internals` | Enabled |
| `chrome://webrtc-internals` | Enabled |
| `chrome-untrusted://data-sharing` | Enabled |
| `chrome-untrusted://glic` | Enabled |
| `chrome-untrusted://lens` | Enabled |
| `chrome-untrusted://lens-overlay` | Enabled |
| `chrome-untrusted://print` | Enabled |
| `chrome-untrusted://read-anything-side-panel.top-chrome` | Enabled |
| `chrome://access-code-cast` | Disabled |
| `chrome://comments-side-panel.top-chrome` | Disabled |
| `chrome://newtab` | Disabled |
| `chrome://omnibox-popup.top-chrome` | Disabled |
| `chrome://search-engine-choice` | Disabled |
| `chrome://tab-group-home` | Disabled |
| `chrome://updater` | Disabled |
| `chrome://webui-browser` | Disabled |
| `chrome://webui-toolbar.top-chrome` | Disabled |
| `chrome://whats-new` | Disabled |
| `chrome-untrusted://compose` | Disabled |
| `chrome-untrusted://ntp-microsoft-auth` | Disabled |

### Internal Debugging Page URLs

| URL | Observation |
| --- | --- |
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

**Indexed build** · `147.0.7727.55`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `147.0.7727.139` | 2026-04-29 | `147.0.7727.138` | [`8041d7faa723`](https://chromium.googlesource.com/chromium/src/+/8041d7faa7239761b6d2e5588f32fd940fcbc55e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `147.0.7727.139` | 2026-04-29 | `147.0.7727.138` | [`8041d7faa723`](https://chromium.googlesource.com/chromium/src/+/8041d7faa7239761b6d2e5588f32fd940fcbc55e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `147.0.7727.138` | 2026-04-28 | `147.0.7727.137` | [`022a56057929`](https://chromium.googlesource.com/chromium/src/+/022a5605792996d967e05acda7091c2bd9b915db) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `147.0.7727.138` | 2026-04-28 | `147.0.7727.137` | [`022a56057929`](https://chromium.googlesource.com/chromium/src/+/022a5605792996d967e05acda7091c2bd9b915db) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `147.0.7727.137` | 2026-04-28 | `147.0.7727.119` | [`68ba233a543d`](https://chromium.googlesource.com/chromium/src/+/68ba233a543d25e75c30f1228dd3bafa2da96937) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/04/stable-channel-update-for-desktop_28.html) |
| Windows | `147.0.7727.137` | 2026-04-28 | `147.0.7727.119` | [`68ba233a543d`](https://chromium.googlesource.com/chromium/src/+/68ba233a543d25e75c30f1228dd3bafa2da96937) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/04/stable-channel-update-for-desktop_28.html) |
| Linux | `147.0.7727.137` | 2026-04-28 | `147.0.7727.116` | [`68ba233a543d`](https://chromium.googlesource.com/chromium/src/+/68ba233a543d25e75c30f1228dd3bafa2da96937) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/04/stable-channel-update-for-desktop_28.html) |
| macOS | `147.0.7727.119` | 2026-04-28 | `147.0.7727.118` | [`731fa85cc989`](https://chromium.googlesource.com/chromium/src/+/731fa85cc98988340edb55cfbfb65313ea1a382c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `147.0.7727.119` | 2026-04-28 | `147.0.7727.118` | [`731fa85cc989`](https://chromium.googlesource.com/chromium/src/+/731fa85cc98988340edb55cfbfb65313ea1a382c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `147.0.7727.118` | 2026-04-23 | `147.0.7727.117` | [`e46e70b7112e`](https://chromium.googlesource.com/chromium/src/+/e46e70b7112e24cb0501b746c09f8228ff88850a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `147.0.7727.118` | 2026-04-23 | `147.0.7727.117` | [`e46e70b7112e`](https://chromium.googlesource.com/chromium/src/+/e46e70b7112e24cb0501b746c09f8228ff88850a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `147.0.7727.117` | 2026-04-22 | `147.0.7727.116` | [`474cc805edd6`](https://chromium.googlesource.com/chromium/src/+/474cc805edd6b22006509896c910f6b6da2427ad) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `147.0.7727.117` | 2026-04-22 | `147.0.7727.116` | [`474cc805edd6`](https://chromium.googlesource.com/chromium/src/+/474cc805edd6b22006509896c910f6b6da2427ad) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `147.0.7727.116` | 2026-04-22 | `147.0.7727.103` | [`dbcf1b1bfb50`](https://chromium.googlesource.com/chromium/src/+/dbcf1b1bfb506cc580859bcb5ff9460a8443af90) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/04/stable-channel-update-for-desktop_22.html) |
| Windows | `147.0.7727.116` | 2026-04-22 | `147.0.7727.103` | [`dbcf1b1bfb50`](https://chromium.googlesource.com/chromium/src/+/dbcf1b1bfb506cc580859bcb5ff9460a8443af90) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/04/stable-channel-update-for-desktop_22.html) |
| Linux | `147.0.7727.116` | 2026-04-22 | `147.0.7727.101` | [`dbcf1b1bfb50`](https://chromium.googlesource.com/chromium/src/+/dbcf1b1bfb506cc580859bcb5ff9460a8443af90) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/04/stable-channel-update-for-desktop_22.html) |
| macOS | `147.0.7727.103` | 2026-04-22 | `147.0.7727.102` | [`af6c996c197a`](https://chromium.googlesource.com/chromium/src/+/af6c996c197a876af592489ff6dfce7c5adbef86) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `147.0.7727.103` | 2026-04-22 | `147.0.7727.102` | [`af6c996c197a`](https://chromium.googlesource.com/chromium/src/+/af6c996c197a876af592489ff6dfce7c5adbef86) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `147.0.7727.102` | 2026-04-15 | `147.0.7727.101` | [`3f2fe84a9b32`](https://chromium.googlesource.com/chromium/src/+/3f2fe84a9b32a7b3430c73e52da571b0b2c18dd5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `147.0.7727.102` | 2026-04-15 | `147.0.7727.101` | [`3f2fe84a9b32`](https://chromium.googlesource.com/chromium/src/+/3f2fe84a9b32a7b3430c73e52da571b0b2c18dd5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `147.0.7727.101` | 2026-04-15 | `147.0.7727.57` | [`56536d2a8034`](https://chromium.googlesource.com/chromium/src/+/56536d2a8034c51b0e68e1a0483ab9f1a0165ae3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/04/stable-channel-update-for-desktop_15.html) |
| Windows | `147.0.7727.101` | 2026-04-15 | `147.0.7727.57` | [`56536d2a8034`](https://chromium.googlesource.com/chromium/src/+/56536d2a8034c51b0e68e1a0483ab9f1a0165ae3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/04/stable-channel-update-for-desktop_15.html) |
| Linux | `147.0.7727.101` | 2026-04-15 | `147.0.7727.55` | [`56536d2a8034`](https://chromium.googlesource.com/chromium/src/+/56536d2a8034c51b0e68e1a0483ab9f1a0165ae3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/04/stable-channel-update-for-desktop_15.html) |
| macOS | `147.0.7727.57` | 2026-04-15 | `147.0.7727.56` | [`b4f28b5637d0`](https://chromium.googlesource.com/chromium/src/+/b4f28b5637d02137aa7f80eb8d589b0c005c3426) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `147.0.7727.57` | 2026-04-15 | `147.0.7727.56` | [`b4f28b5637d0`](https://chromium.googlesource.com/chromium/src/+/b4f28b5637d02137aa7f80eb8d589b0c005c3426) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `147.0.7727.56` | 2026-04-07 | `147.0.7727.55` | [`b28eac7a1a97`](https://chromium.googlesource.com/chromium/src/+/b28eac7a1a97ec8d7bc58eca0242958254be494d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `147.0.7727.56` | 2026-04-07 | `147.0.7727.55` | [`b28eac7a1a97`](https://chromium.googlesource.com/chromium/src/+/b28eac7a1a97ec8d7bc58eca0242958254be494d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `147.0.7727.55` | 2026-04-07 | `147.0.7727.50` | [`7dc2b8f6f651`](https://chromium.googlesource.com/chromium/src/+/7dc2b8f6f651b42c0a8f3634c9feb5e0b6b25c91) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/04/stable-channel-update-for-desktop.html) |
| Windows | `147.0.7727.55` | 2026-04-07 | `147.0.7727.50` | [`7dc2b8f6f651`](https://chromium.googlesource.com/chromium/src/+/7dc2b8f6f651b42c0a8f3634c9feb5e0b6b25c91) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/04/stable-channel-update-for-desktop.html) |
| Linux | `147.0.7727.55` | 2026-04-07 | `146.0.7680.177` | [`7dc2b8f6f651`](https://chromium.googlesource.com/chromium/src/+/7dc2b8f6f651b42c0a8f3634c9feb5e0b6b25c91) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/04/stable-channel-update-for-desktop.html) |
| macOS | `147.0.7727.50` | 2026-04-01 | `147.0.7727.49` | [`5a40bc538bcb`](https://chromium.googlesource.com/chromium/src/+/5a40bc538bcbf1b9f4010f026d38a8afa2821905) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `147.0.7727.50` | 2026-04-01 | `147.0.7727.49` | [`5a40bc538bcb`](https://chromium.googlesource.com/chromium/src/+/5a40bc538bcbf1b9f4010f026d38a8afa2821905) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `147.0.7727.49` | 2026-04-01 | `147.0.7727.24` | [`7fdebb68aa77`](https://chromium.googlesource.com/chromium/src/+/7fdebb68aa7792503f4e14dc34645c014a0b0b23) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `147.0.7727.49` | 2026-04-01 | `147.0.7727.24` | [`7fdebb68aa77`](https://chromium.googlesource.com/chromium/src/+/7fdebb68aa7792503f4e14dc34645c014a0b0b23) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `147.0.7727.24` | 2026-03-25 | `146.0.7680.166` | [`09d377d9438d`](https://chromium.googlesource.com/chromium/src/+/09d377d9438dc95267369f74a073acd81bdde38f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `147.0.7727.24` | 2026-03-25 | `146.0.7680.166` | [`09d377d9438d`](https://chromium.googlesource.com/chromium/src/+/09d377d9438dc95267369f74a073acd81bdde38f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
