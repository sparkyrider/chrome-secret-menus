# Chrome 146

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 147 →](chrome-147.md) · [← Chrome 145](chrome-145.md)

**Stable announcement** · [March 13, 2026](https://chromereleases.googleblog.com/2026/03/stable-channel-update-for-desktop_13.html) · Indexed build `146.0.7680.80`

**Evidence** · Exact Chrome for Testing `146.0.7680.80` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-146.0.7680.80-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/146.0.7680.80/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`f08938029c887ea624da7a1717059788ed95034d`](https://chromium.googlesource.com/chromium/src/+/f08938029c887ea624da7a1717059788ed95034d).

The WebUI index reports configuration state. Internal debugging pages have a separate master toggle, which was off during the capture. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 146.0.7680.80](../screenshots/builds/chrome-for-testing-146.0.7680.80-macos-arm64.md).

## Changes from the previous release

Compared with [Chrome 145](chrome-145.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 145 | This release |
| --- | --- | --- | --- |
| `chrome://chrome` | Left this list | Enabled | — |
| `chrome://chrome-signin` | Left this list | Enabled | — |
| `chrome://compare` | Left this list | Enabled | — |
| `chrome://constrained-test` | Entered this list | — | Enabled |
| `chrome://contextual-tasks` | State changed | Disabled | Enabled |
| `chrome://default-browser-modal` | Entered this list | — | Enabled |
| `chrome://skills` | Entered this list | — | Disabled |

### Changes in Internal Debugging Page URLs

| URL | Observation | Chrome 145 | This release |
| --- | --- | --- | --- |
| `chrome://tab-strip-internals` | State changed | Configuration disabled | Configuration enabled |
| `chrome://unexportable-keys-internals` | State changed | Configuration disabled | Configuration enabled |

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
| `chrome://traces` | Enabled |
| `chrome://traces-internals` | Enabled |
| `chrome://translate-internals` | Enabled |
| `chrome://usb-internals` | Enabled |
| `chrome://version` | Enabled |
| `chrome://view-cert` | Enabled |
| `chrome://watermark` | Enabled |
| `chrome://web-app-internals` | Enabled |
| `chrome://webrtc-internals` | Enabled |
| `chrome-untrusted://data-sharing` | Enabled |
| `chrome-untrusted://lens` | Enabled |
| `chrome-untrusted://lens-overlay` | Enabled |
| `chrome-untrusted://print` | Enabled |
| `chrome-untrusted://privacy-sandbox-dialog` | Enabled |
| `chrome-untrusted://read-anything-side-panel.top-chrome` | Enabled |
| `chrome://access-code-cast` | Disabled |
| `chrome://comments-side-panel.top-chrome` | Disabled |
| `chrome://newtab` | Disabled |
| `chrome://omnibox-popup.top-chrome` | Disabled |
| `chrome://search-engine-choice` | Disabled |
| `chrome://skills` | Disabled |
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
| `chrome://legion-internals` | Configuration disabled |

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

**Indexed build** · `146.0.7680.80`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `146.0.7680.180` | 2026-04-07 | `146.0.7680.179` | [`74d4d9dc2fd7`](https://chromium.googlesource.com/chromium/src/+/74d4d9dc2fd7fc4db86076d5b3b58366174da864) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `146.0.7680.180` | 2026-04-07 | `146.0.7680.179` | [`74d4d9dc2fd7`](https://chromium.googlesource.com/chromium/src/+/74d4d9dc2fd7fc4db86076d5b3b58366174da864) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `146.0.7680.179` | 2026-04-01 | `146.0.7680.178` | [`347d8fd10aba`](https://chromium.googlesource.com/chromium/src/+/347d8fd10aba5b885fb19ba5ea809b39b94afd0b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `146.0.7680.179` | 2026-04-01 | `146.0.7680.178` | [`347d8fd10aba`](https://chromium.googlesource.com/chromium/src/+/347d8fd10aba5b885fb19ba5ea809b39b94afd0b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `146.0.7680.178` | 2026-03-31 | `146.0.7680.177` | [`19ad7ae2ac64`](https://chromium.googlesource.com/chromium/src/+/19ad7ae2ac645174d8fbf01dfde5f19a6c54f641) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `146.0.7680.178` | 2026-03-31 | `146.0.7680.177` | [`19ad7ae2ac64`](https://chromium.googlesource.com/chromium/src/+/19ad7ae2ac645174d8fbf01dfde5f19a6c54f641) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `146.0.7680.177` | 2026-03-31 | `146.0.7680.167` | [`ae03f7fb2cf1`](https://chromium.googlesource.com/chromium/src/+/ae03f7fb2cf1215853896d6a4c15fdceee2badb7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/03/stable-channel-update-for-desktop_31.html) |
| Windows | `146.0.7680.177` | 2026-03-31 | `146.0.7680.167` | [`ae03f7fb2cf1`](https://chromium.googlesource.com/chromium/src/+/ae03f7fb2cf1215853896d6a4c15fdceee2badb7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/03/stable-channel-update-for-desktop_31.html) |
| Linux | `146.0.7680.177` | 2026-03-31 | `146.0.7680.164` | [`ae03f7fb2cf1`](https://chromium.googlesource.com/chromium/src/+/ae03f7fb2cf1215853896d6a4c15fdceee2badb7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/03/stable-channel-update-for-desktop_31.html) |
| macOS | `146.0.7680.167` | 2026-03-31 | `146.0.7680.166` | [`6cce0be89adc`](https://chromium.googlesource.com/chromium/src/+/6cce0be89adc648937dcdf4251e98e85d6a5e271) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `146.0.7680.167` | 2026-03-31 | `146.0.7680.166` | [`6cce0be89adc`](https://chromium.googlesource.com/chromium/src/+/6cce0be89adc648937dcdf4251e98e85d6a5e271) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `146.0.7680.166` | 2026-03-25 | `146.0.7680.165` | [`fd445576e470`](https://chromium.googlesource.com/chromium/src/+/fd445576e470eaa9d0d55779a12ca46f8e8d3b73) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `146.0.7680.166` | 2026-03-25 | `146.0.7680.165` | [`fd445576e470`](https://chromium.googlesource.com/chromium/src/+/fd445576e470eaa9d0d55779a12ca46f8e8d3b73) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `146.0.7680.165` | 2026-03-23 | `146.0.7680.164` | [`4b989da09e15`](https://chromium.googlesource.com/chromium/src/+/4b989da09e15a7dc0de0785cb5ff232aadae3f0f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `146.0.7680.165` | 2026-03-23 | `146.0.7680.164` | [`4b989da09e15`](https://chromium.googlesource.com/chromium/src/+/4b989da09e15a7dc0de0785cb5ff232aadae3f0f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `146.0.7680.164` | 2026-03-23 | `146.0.7680.155` | [`bbd8c5dd25fb`](https://chromium.googlesource.com/chromium/src/+/bbd8c5dd25fb2f569d98e626a9517cf2171abdff) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/03/stable-channel-update-for-desktop_23.html) |
| Windows | `146.0.7680.164` | 2026-03-23 | `146.0.7680.155` | [`bbd8c5dd25fb`](https://chromium.googlesource.com/chromium/src/+/bbd8c5dd25fb2f569d98e626a9517cf2171abdff) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/03/stable-channel-update-for-desktop_23.html) |
| Linux | `146.0.7680.164` | 2026-03-23 | `146.0.7680.153` | [`bbd8c5dd25fb`](https://chromium.googlesource.com/chromium/src/+/bbd8c5dd25fb2f569d98e626a9517cf2171abdff) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/03/stable-channel-update-for-desktop_23.html) |
| macOS | `146.0.7680.155` | 2026-03-23 | `146.0.7680.154` | [`e3e839051bf8`](https://chromium.googlesource.com/chromium/src/+/e3e839051bf8e1017829a36d21e883b7380f219a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `146.0.7680.155` | 2026-03-23 | `146.0.7680.154` | [`e3e839051bf8`](https://chromium.googlesource.com/chromium/src/+/e3e839051bf8e1017829a36d21e883b7380f219a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `146.0.7680.154` | 2026-03-18 | `146.0.7680.153` | [`1e5cd4f52844`](https://chromium.googlesource.com/chromium/src/+/1e5cd4f52844384678ae88d53a597a4c05a956da) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `146.0.7680.154` | 2026-03-18 | `146.0.7680.153` | [`1e5cd4f52844`](https://chromium.googlesource.com/chromium/src/+/1e5cd4f52844384678ae88d53a597a4c05a956da) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `146.0.7680.153` | 2026-03-18 | `146.0.7680.81` | [`85fd829a1b20`](https://chromium.googlesource.com/chromium/src/+/85fd829a1b2049479ead5ed578f5ed105a094fe4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/03/stable-channel-update-for-desktop_18.html) |
| Windows | `146.0.7680.153` | 2026-03-18 | `146.0.7680.81` | [`85fd829a1b20`](https://chromium.googlesource.com/chromium/src/+/85fd829a1b2049479ead5ed578f5ed105a094fe4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/03/stable-channel-update-for-desktop_18.html) |
| Linux | `146.0.7680.153` | 2026-03-18 | `146.0.7680.80` | [`85fd829a1b20`](https://chromium.googlesource.com/chromium/src/+/85fd829a1b2049479ead5ed578f5ed105a094fe4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/03/stable-channel-update-for-desktop_18.html) |
| macOS | `146.0.7680.81` | 2026-03-18 | `146.0.7680.80` | [`35f664b1dab7`](https://chromium.googlesource.com/chromium/src/+/35f664b1dab76520bb1032a75c4713593b7d67ea) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `146.0.7680.81` | 2026-03-18 | `146.0.7680.80` | [`35f664b1dab7`](https://chromium.googlesource.com/chromium/src/+/35f664b1dab76520bb1032a75c4713593b7d67ea) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `146.0.7680.80` | 2026-03-14 | `146.0.7680.76` | [`f08938029c88`](https://chromium.googlesource.com/chromium/src/+/f08938029c887ea624da7a1717059788ed95034d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `146.0.7680.80` | 2026-03-14 | `146.0.7680.76` | [`f08938029c88`](https://chromium.googlesource.com/chromium/src/+/f08938029c887ea624da7a1717059788ed95034d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `146.0.7680.80` | 2026-03-14 | `146.0.7680.75` | [`f08938029c88`](https://chromium.googlesource.com/chromium/src/+/f08938029c887ea624da7a1717059788ed95034d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `146.0.7680.76` | 2026-03-12 | `146.0.7680.75` | [`2a4a5f9f74e5`](https://chromium.googlesource.com/chromium/src/+/2a4a5f9f74e59de3011d74e1f2cff58924e2ef25) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `146.0.7680.76` | 2026-03-12 | `146.0.7680.75` | [`2a4a5f9f74e5`](https://chromium.googlesource.com/chromium/src/+/2a4a5f9f74e59de3011d74e1f2cff58924e2ef25) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `146.0.7680.75` | 2026-03-12 | `146.0.7680.72` | [`d865c3fe4958`](https://chromium.googlesource.com/chromium/src/+/d865c3fe495882da3a7c6575337a02867c4536b1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/03/stable-channel-update-for-desktop_12.html) |
| Windows | `146.0.7680.75` | 2026-03-12 | `146.0.7680.72` | [`d865c3fe4958`](https://chromium.googlesource.com/chromium/src/+/d865c3fe495882da3a7c6575337a02867c4536b1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/03/stable-channel-update-for-desktop_12.html) |
| Linux | `146.0.7680.75` | 2026-03-12 | `146.0.7680.71` | [`d865c3fe4958`](https://chromium.googlesource.com/chromium/src/+/d865c3fe495882da3a7c6575337a02867c4536b1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/03/stable-channel-update-for-desktop_12.html) |
| macOS | `146.0.7680.72` | 2026-03-10 | `146.0.7680.71` | [`cb10bb07c0a5`](https://chromium.googlesource.com/chromium/src/+/cb10bb07c0a5dac19a421f7cbfd002146e74aaed) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `146.0.7680.72` | 2026-03-10 | `146.0.7680.71` | [`cb10bb07c0a5`](https://chromium.googlesource.com/chromium/src/+/cb10bb07c0a5dac19a421f7cbfd002146e74aaed) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `146.0.7680.71` | 2026-03-10 | `146.0.7680.66` | [`e00a64ead1ab`](https://chromium.googlesource.com/chromium/src/+/e00a64ead1abef9447943efede7bc26362ac3797) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/03/stable-channel-update-for-desktop_10.html) |
| Windows | `146.0.7680.71` | 2026-03-10 | `146.0.7680.66` | [`e00a64ead1ab`](https://chromium.googlesource.com/chromium/src/+/e00a64ead1abef9447943efede7bc26362ac3797) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/03/stable-channel-update-for-desktop_10.html) |
| Linux | `146.0.7680.71` | 2026-03-10 | `145.0.7632.159` | [`e00a64ead1ab`](https://chromium.googlesource.com/chromium/src/+/e00a64ead1abef9447943efede7bc26362ac3797) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/03/stable-channel-update-for-desktop_10.html) |
| macOS | `146.0.7680.66` | 2026-03-05 | `146.0.7680.65` | [`8074df26380b`](https://chromium.googlesource.com/chromium/src/+/8074df26380b9303d287ee8ae2abec0b73bef9d7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `146.0.7680.66` | 2026-03-05 | `146.0.7680.65` | [`8074df26380b`](https://chromium.googlesource.com/chromium/src/+/8074df26380b9303d287ee8ae2abec0b73bef9d7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `146.0.7680.65` | 2026-03-05 | `146.0.7680.31` | [`efe36a9d4244`](https://chromium.googlesource.com/chromium/src/+/efe36a9d42443b4091a5be1be21e93ceff9b7a5e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `146.0.7680.65` | 2026-03-05 | `146.0.7680.31` | [`efe36a9d4244`](https://chromium.googlesource.com/chromium/src/+/efe36a9d42443b4091a5be1be21e93ceff9b7a5e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `146.0.7680.31` | 2026-02-25 | `145.0.7632.118` | [`4d3225104176`](https://chromium.googlesource.com/chromium/src/+/4d3225104176d18430bb7bef9f67394686316c2f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `146.0.7680.31` | 2026-02-25 | `145.0.7632.118` | [`4d3225104176`](https://chromium.googlesource.com/chromium/src/+/4d3225104176d18430bb7bef9f67394686316c2f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
