# Chrome 150

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 151 →](chrome-151.md) · [← Chrome 149](chrome-149.md)

**Stable announcement** · [June 30, 2026](https://chromereleases.googleblog.com/2026/06/stable-channel-update-for-desktop_0175352312.html) · Indexed build `150.0.7871.46`

**Evidence** · Exact Chrome for Testing `150.0.7871.46` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-150.0.7871.46-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/150.0.7871.46/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`5b586c06e0d27582900f17e2d59c5370d8d6e0bb`](https://chromium.googlesource.com/chromium/src/+/5b586c06e0d27582900f17e2d59c5370d8d6e0bb).

The WebUI index reports configuration state. Internal debugging pages have a separate master toggle, which was off during the capture. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 150.0.7871.46](../screenshots/builds/chrome-for-testing-150.0.7871.46-macos-arm64.md).

## Changes from the previous release

Compared with [Chrome 149](chrome-149.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 149 | This release |
| --- | --- | --- | --- |
| `chrome-untrusted://drive-picker-host` | State changed | Disabled | Enabled |
| `chrome://accessibility-annotator-info` | Left this list | Enabled | — |
| `chrome://drive-picker-host` | State changed | Disabled | Enabled |
| `chrome://glic-experimental-opt-in` | Entered this list | — | Disabled |
| `chrome://personal-context-notice` | Entered this list | — | Enabled |

### Changes in Internal Debugging Page URLs

| URL | Observation | Chrome 149 | This release |
| --- | --- | --- | --- |
| `chrome://accessibility-annotator-internals` | Left this list | Configuration enabled | — |
| `chrome://context-hub` | Entered this list | — | Configuration enabled |
| `chrome://multistep-filter-internals` | Entered this list | — | Configuration disabled |
| `chrome://personal-context-internals` | Entered this list | — | Configuration enabled |

## URL inventory

### Chrome URL index hosts

| URL | Observation |
| --- | --- |
| `chrome://accessibility` | Enabled |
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
| `chrome://drive-picker-host` | Enabled |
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
| `chrome://personal-context-notice` | Enabled |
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
| `chrome-untrusted://drive-picker-host` | Enabled |
| `chrome-untrusted://glic` | Enabled |
| `chrome-untrusted://lens` | Enabled |
| `chrome-untrusted://lens-overlay` | Enabled |
| `chrome-untrusted://print` | Enabled |
| `chrome-untrusted://read-anything-side-panel.top-chrome` | Enabled |
| `chrome://access-code-cast` | Disabled |
| `chrome://attribution-internals` | Disabled |
| `chrome://comments-side-panel.top-chrome` | Disabled |
| `chrome://feature-showcase` | Disabled |
| `chrome://glic-experimental-opt-in` | Disabled |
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
| `chrome-untrusted://ntp-microsoft-auth` | Disabled |

### Internal Debugging Page URLs

| URL | Observation |
| --- | --- |
| `chrome://actor-internals` | Configuration enabled |
| `chrome://autofill-ml-internals` | Configuration enabled |
| `chrome://color-pipeline-internals` | Configuration enabled |
| `chrome://commerce-internals` | Configuration enabled |
| `chrome://content-annotator-internals` | Configuration enabled |
| `chrome://context-hub` | Configuration enabled |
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
| `chrome://personal-context-internals` | Configuration enabled |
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
| `chrome://multistep-filter-internals` | Configuration disabled |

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

**Indexed build** · `150.0.7871.46`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `150.0.7871.189` | 2026-08-04 | `150.0.7871.188` | [`99dc70575a59`](https://chromium.googlesource.com/chromium/src/+/99dc70575a5975cd1bba5cb8cc0b4ee48f86a114) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.189` | 2026-08-04 | `150.0.7871.188` | [`99dc70575a59`](https://chromium.googlesource.com/chromium/src/+/99dc70575a5975cd1bba5cb8cc0b4ee48f86a114) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `150.0.7871.188` | 2026-07-29 | `150.0.7871.187` | [`4ded7fd52d59`](https://chromium.googlesource.com/chromium/src/+/4ded7fd52d59b479c4d99da8bce9d31226a3ec5e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.188` | 2026-07-29 | `150.0.7871.187` | [`4ded7fd52d59`](https://chromium.googlesource.com/chromium/src/+/4ded7fd52d59b479c4d99da8bce9d31226a3ec5e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `150.0.7871.187` | 2026-07-23 | `150.0.7871.186` | [`30f6543ae91e`](https://chromium.googlesource.com/chromium/src/+/30f6543ae91e6a860e73b76e3216b663b050f4e5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.187` | 2026-07-23 | `150.0.7871.186` | [`30f6543ae91e`](https://chromium.googlesource.com/chromium/src/+/30f6543ae91e6a860e73b76e3216b663b050f4e5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `150.0.7871.186` | 2026-07-23 | `150.0.7871.184` | [`0fcdce5f4fde`](https://chromium.googlesource.com/chromium/src/+/0fcdce5f4fdec8d442d7df760cb541f1ca6e446d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.186` | 2026-07-23 | `150.0.7871.184` | [`0fcdce5f4fde`](https://chromium.googlesource.com/chromium/src/+/0fcdce5f4fdec8d442d7df760cb541f1ca6e446d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `150.0.7871.186` | 2026-07-23 | `150.0.7871.181` | [`0fcdce5f4fde`](https://chromium.googlesource.com/chromium/src/+/0fcdce5f4fdec8d442d7df760cb541f1ca6e446d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `150.0.7871.184` | 2026-07-23 | `150.0.7871.183` | [`b00ca1446251`](https://chromium.googlesource.com/chromium/src/+/b00ca14462515db4f5accb9f5b328ffaa65da7ff) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.184` | 2026-07-23 | `150.0.7871.183` | [`b00ca1446251`](https://chromium.googlesource.com/chromium/src/+/b00ca14462515db4f5accb9f5b328ffaa65da7ff) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `150.0.7871.183` | 2026-07-22 | `150.0.7871.182` | [`c16624083ac4`](https://chromium.googlesource.com/chromium/src/+/c16624083ac49967b0d707d1922e03f3e0e2cacb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.183` | 2026-07-22 | `150.0.7871.182` | [`c16624083ac4`](https://chromium.googlesource.com/chromium/src/+/c16624083ac49967b0d707d1922e03f3e0e2cacb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `150.0.7871.182` | 2026-07-21 | `150.0.7871.181` | [`ceb5052f4ed4`](https://chromium.googlesource.com/chromium/src/+/ceb5052f4ed4c45523eac0ea5d136f5def50e0d6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.182` | 2026-07-21 | `150.0.7871.181` | [`ceb5052f4ed4`](https://chromium.googlesource.com/chromium/src/+/ceb5052f4ed4c45523eac0ea5d136f5def50e0d6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `150.0.7871.181` | 2026-07-21 | `150.0.7871.130` | [`24b04c927b23`](https://chromium.googlesource.com/chromium/src/+/24b04c927b23c39cf9c5227cc8dc6f64a744c8e9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.181` | 2026-07-21 | `150.0.7871.130` | [`24b04c927b23`](https://chromium.googlesource.com/chromium/src/+/24b04c927b23c39cf9c5227cc8dc6f64a744c8e9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `150.0.7871.181` | 2026-07-21 | `150.0.7871.128` | [`24b04c927b23`](https://chromium.googlesource.com/chromium/src/+/24b04c927b23c39cf9c5227cc8dc6f64a744c8e9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `150.0.7871.130` | 2026-07-21 | `150.0.7871.129` | [`0138be0c38e0`](https://chromium.googlesource.com/chromium/src/+/0138be0c38e0c826e761ef27cec3f2a51ee7d502) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.130` | 2026-07-21 | `150.0.7871.129` | [`0138be0c38e0`](https://chromium.googlesource.com/chromium/src/+/0138be0c38e0c826e761ef27cec3f2a51ee7d502) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `150.0.7871.129` | 2026-07-16 | `150.0.7871.128` | [`e69b30bba288`](https://chromium.googlesource.com/chromium/src/+/e69b30bba288603e514cffb4c79c359cac68e923) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.129` | 2026-07-16 | `150.0.7871.128` | [`e69b30bba288`](https://chromium.googlesource.com/chromium/src/+/e69b30bba288603e514cffb4c79c359cac68e923) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `150.0.7871.128` | 2026-07-16 | `150.0.7871.127` | [`81891e5ca708`](https://chromium.googlesource.com/chromium/src/+/81891e5ca708047763816c778216799ef14c66cb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.128` | 2026-07-16 | `150.0.7871.127` | [`81891e5ca708`](https://chromium.googlesource.com/chromium/src/+/81891e5ca708047763816c778216799ef14c66cb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `150.0.7871.128` | 2026-07-16 | `150.0.7871.124` | [`81891e5ca708`](https://chromium.googlesource.com/chromium/src/+/81891e5ca708047763816c778216799ef14c66cb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `150.0.7871.127` | 2026-07-16 | `150.0.7871.126` | [`86e682ff10b1`](https://chromium.googlesource.com/chromium/src/+/86e682ff10b168a25994de599ae5794936efe46a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.127` | 2026-07-16 | `150.0.7871.126` | [`86e682ff10b1`](https://chromium.googlesource.com/chromium/src/+/86e682ff10b168a25994de599ae5794936efe46a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `150.0.7871.126` | 2026-07-15 | `150.0.7871.125` | [`d5cade2ae03c`](https://chromium.googlesource.com/chromium/src/+/d5cade2ae03c4f6f316b2e7ded9bed344dc608fa) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.126` | 2026-07-15 | `150.0.7871.125` | [`d5cade2ae03c`](https://chromium.googlesource.com/chromium/src/+/d5cade2ae03c4f6f316b2e7ded9bed344dc608fa) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `150.0.7871.125` | 2026-07-14 | `150.0.7871.124` | [`0e1f2fbe541b`](https://chromium.googlesource.com/chromium/src/+/0e1f2fbe541be34886118f3d54cf53f7e12bf905) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.125` | 2026-07-14 | `150.0.7871.124` | [`0e1f2fbe541b`](https://chromium.googlesource.com/chromium/src/+/0e1f2fbe541be34886118f3d54cf53f7e12bf905) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `150.0.7871.124` | 2026-07-14 | `150.0.7871.116` | [`9261fd0a595a`](https://chromium.googlesource.com/chromium/src/+/9261fd0a595ac4964ea84e6bd4a025c1173a2ffa) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.124` | 2026-07-14 | `150.0.7871.116` | [`9261fd0a595a`](https://chromium.googlesource.com/chromium/src/+/9261fd0a595ac4964ea84e6bd4a025c1173a2ffa) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `150.0.7871.124` | 2026-07-14 | `150.0.7871.114` | [`9261fd0a595a`](https://chromium.googlesource.com/chromium/src/+/9261fd0a595ac4964ea84e6bd4a025c1173a2ffa) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `150.0.7871.116` | 2026-07-14 | `150.0.7871.115` | [`d9959d726ecd`](https://chromium.googlesource.com/chromium/src/+/d9959d726ecd7be64ddccc5322c56e9afbe3af42) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.116` | 2026-07-14 | `150.0.7871.115` | [`d9959d726ecd`](https://chromium.googlesource.com/chromium/src/+/d9959d726ecd7be64ddccc5322c56e9afbe3af42) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `150.0.7871.115` | 2026-07-08 | `150.0.7871.114` | [`25f5b661e5b0`](https://chromium.googlesource.com/chromium/src/+/25f5b661e5b08141ec24b17d1ce96c5ceb5828da) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.115` | 2026-07-08 | `150.0.7871.114` | [`25f5b661e5b0`](https://chromium.googlesource.com/chromium/src/+/25f5b661e5b08141ec24b17d1ce96c5ceb5828da) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `150.0.7871.114` | 2026-07-08 | `150.0.7871.102` | [`f405107495a0`](https://chromium.googlesource.com/chromium/src/+/f405107495a07cb1bfcf687d4af8d91117098db6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.114` | 2026-07-08 | `150.0.7871.102` | [`f405107495a0`](https://chromium.googlesource.com/chromium/src/+/f405107495a07cb1bfcf687d4af8d91117098db6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `150.0.7871.114` | 2026-07-08 | `150.0.7871.100` | [`f405107495a0`](https://chromium.googlesource.com/chromium/src/+/f405107495a07cb1bfcf687d4af8d91117098db6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `150.0.7871.102` | 2026-07-08 | `150.0.7871.101` | [`448f6068f38c`](https://chromium.googlesource.com/chromium/src/+/448f6068f38c2d865be9488952bed3777391a3fb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.102` | 2026-07-08 | `150.0.7871.101` | [`448f6068f38c`](https://chromium.googlesource.com/chromium/src/+/448f6068f38c2d865be9488952bed3777391a3fb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `150.0.7871.101` | 2026-07-07 | `150.0.7871.100` | [`51b83660c360`](https://chromium.googlesource.com/chromium/src/+/51b83660c3609f271ccbbd65785bf7e50a21312d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.101` | 2026-07-07 | `150.0.7871.100` | [`51b83660c360`](https://chromium.googlesource.com/chromium/src/+/51b83660c3609f271ccbbd65785bf7e50a21312d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `150.0.7871.100` | 2026-07-07 | `150.0.7871.49` | [`b5a9b587b835`](https://chromium.googlesource.com/chromium/src/+/b5a9b587b83512ef1fab99cb7510c58a06d22089) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.100` | 2026-07-07 | `150.0.7871.49` | [`b5a9b587b835`](https://chromium.googlesource.com/chromium/src/+/b5a9b587b83512ef1fab99cb7510c58a06d22089) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `150.0.7871.100` | 2026-07-07 | `150.0.7871.46` | [`b5a9b587b835`](https://chromium.googlesource.com/chromium/src/+/b5a9b587b83512ef1fab99cb7510c58a06d22089) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `150.0.7871.49` | 2026-07-07 | `150.0.7871.47` | [`7ab03afd1c99`](https://chromium.googlesource.com/chromium/src/+/7ab03afd1c9903523ed81ffbb459a307bcb8a0bf) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.49` | 2026-07-07 | `150.0.7871.47` | [`7ab03afd1c99`](https://chromium.googlesource.com/chromium/src/+/7ab03afd1c9903523ed81ffbb459a307bcb8a0bf) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `150.0.7871.46` | 2026-06-30 | `149.0.7827.200` | [`5b586c06e0d2`](https://chromium.googlesource.com/chromium/src/+/5b586c06e0d27582900f17e2d59c5370d8d6e0bb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/06/stable-channel-update-for-desktop_0175352312.html) |
| macOS | `150.0.7871.47` | 2026-06-24 | `150.0.7871.46` | [`0c3cca15d786`](https://chromium.googlesource.com/chromium/src/+/0c3cca15d78645281db2d339b2dc3d6fad4ee90a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.47` | 2026-06-24 | `150.0.7871.46` | [`0c3cca15d786`](https://chromium.googlesource.com/chromium/src/+/0c3cca15d78645281db2d339b2dc3d6fad4ee90a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `150.0.7871.46` | 2026-06-24 | `150.0.7871.24` | [`5b586c06e0d2`](https://chromium.googlesource.com/chromium/src/+/5b586c06e0d27582900f17e2d59c5370d8d6e0bb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.46` | 2026-06-24 | `150.0.7871.24` | [`5b586c06e0d2`](https://chromium.googlesource.com/chromium/src/+/5b586c06e0d27582900f17e2d59c5370d8d6e0bb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `150.0.7871.24` | 2026-06-17 | `149.0.7827.157` | [`791ba97058eb`](https://chromium.googlesource.com/chromium/src/+/791ba97058eb8c1e257ea50380b0d8c6bb9b8f64) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `150.0.7871.24` | 2026-06-17 | `149.0.7827.157` | [`791ba97058eb`](https://chromium.googlesource.com/chromium/src/+/791ba97058eb8c1e257ea50380b0d8c6bb9b8f64) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
