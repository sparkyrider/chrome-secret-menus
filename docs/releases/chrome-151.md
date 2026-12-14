# Chrome 151

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 152 →](chrome-152.md) · [← Chrome 150](chrome-150.md)

**Stable announcement** · [July 29, 2026](https://chromereleases.googleblog.com/2026/07/stable-channel-update-for-desktop_0887107924.html) · Indexed build `151.0.7922.71`

**Evidence** · Exact Chrome for Testing `151.0.7922.71` · macOS arm64 · Verified July 30, 2026 · [Snapshot JSON](../../data/chrome-151.0.7922.71-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/151.0.7922.71/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`ef35003457e93c278f911a334b06e4a5f8967e06`](https://chromium.googlesource.com/chromium/src/+/ef35003457e93c278f911a334b06e4a5f8967e06).

The WebUI index reports configuration state. Internal debugging pages have a separate master toggle, which was off during the capture. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 151.0.7922.71](../screenshots/builds/chrome-for-testing-151.0.7922.71-macos-arm64.md).

## Changes from the previous release

Compared with [Chrome 150](chrome-150.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 150 | This release |
| --- | --- | --- | --- |
| `chrome://cross-device-signin-qr-bubble` | Entered this list | — | Disabled |
| `chrome://feature-showcase` | State changed | Disabled | Enabled |
| `chrome://glic-experimental-opt-in` | State changed | Disabled | Enabled |
| `chrome://omnibox-everywhere.top-chrome` | Entered this list | — | Disabled |
| `chrome://privacy-sandbox-internals` | Left this list | Enabled | — |
| `chrome://signin-qrcode-bar` | Entered this list | — | Disabled |

### Changes in Internal Debugging Page URLs

| URL | Observation | Chrome 150 | This release |
| --- | --- | --- | --- |
| `chrome://contextual-cueing-internals` | Entered this list | — | Configuration enabled |

### Changes in Commands listed for debugging

| URL | Observation | Chrome 150 | This release |
| --- | --- | --- | --- |
| `chrome://crash/browser/heap-overflow` | Entered this list | — | Listed command |
| `chrome://crash/browser/heap-underflow` | Entered this list | — | Listed command |
| `chrome://crash/browser/member-dereference-after-free` | Entered this list | — | Listed command |
| `chrome://crash/browser/use-after-free` | Entered this list | — | Listed command |
| `chrome://crash/gpu/heap-overflow` | Entered this list | — | Listed command |
| `chrome://crash/gpu/heap-underflow` | Entered this list | — | Listed command |
| `chrome://crash/gpu/member-dereference-after-free` | Entered this list | — | Listed command |
| `chrome://crash/gpu/use-after-free` | Entered this list | — | Listed command |
| `chrome://crash/renderer/heap-overflow` | Entered this list | — | Listed command |
| `chrome://crash/renderer/heap-underflow` | Entered this list | — | Listed command |
| `chrome://crash/renderer/member-dereference-after-free` | Entered this list | — | Listed command |
| `chrome://crash/renderer/use-after-free` | Entered this list | — | Listed command |
| `chrome://uithreadhang` | Entered this list | — | Listed command |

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
| `chrome://feature-showcase` | Enabled |
| `chrome://feedback` | Enabled |
| `chrome://flags` | Enabled |
| `chrome://gcm-internals` | Enabled |
| `chrome://glic` | Enabled |
| `chrome://glic-experimental-opt-in` | Enabled |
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
| `chrome://cross-device-signin-qr-bubble` | Disabled |
| `chrome://newtab` | Disabled |
| `chrome://omnibox-everywhere.top-chrome` | Disabled |
| `chrome://omnibox-popup.top-chrome` | Disabled |
| `chrome://search-engine-choice` | Disabled |
| `chrome://signin-qrcode-bar` | Disabled |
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
| `chrome://contextual-cueing-internals` | Configuration enabled |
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
| `chrome://uithreadhang` | Listed command |
| `chrome://crash/browser/member-dereference-after-free` | Listed command |
| `chrome://crash/browser/heap-overflow` | Listed command |
| `chrome://crash/browser/use-after-free` | Listed command |
| `chrome://crash/browser/heap-underflow` | Listed command |
| `chrome://crash/gpu/member-dereference-after-free` | Listed command |
| `chrome://crash/gpu/heap-overflow` | Listed command |
| `chrome://crash/gpu/use-after-free` | Listed command |
| `chrome://crash/gpu/heap-underflow` | Listed command |
| `chrome://crash/renderer/member-dereference-after-free` | Listed command |
| `chrome://crash/renderer/heap-overflow` | Listed command |
| `chrome://crash/renderer/use-after-free` | Listed command |
| `chrome://crash/renderer/heap-underflow` | Listed command |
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

**Indexed build** · `151.0.7922.71`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `151.0.7922.176` | 2026-08-26 | `151.0.7922.175` | [`b1f96787f6e2`](https://chromium.googlesource.com/chromium/src/+/b1f96787f6e2ea1ad9bfa5e15e61a4dc9a9a0275) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.176` | 2026-08-26 | `151.0.7922.175` | [`b1f96787f6e2`](https://chromium.googlesource.com/chromium/src/+/b1f96787f6e2ea1ad9bfa5e15e61a4dc9a9a0275) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `151.0.7922.175` | 2026-08-25 | `151.0.7922.174` | [`02fcc75bd274`](https://chromium.googlesource.com/chromium/src/+/02fcc75bd274240484d344e0ef73fd82953276bc) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.175` | 2026-08-25 | `151.0.7922.174` | [`02fcc75bd274`](https://chromium.googlesource.com/chromium/src/+/02fcc75bd274240484d344e0ef73fd82953276bc) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `151.0.7922.174` | 2026-08-20 | `151.0.7922.173` | [`39c51c70dd5f`](https://chromium.googlesource.com/chromium/src/+/39c51c70dd5feca6b6aba5bb7997b595011c553d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.174` | 2026-08-20 | `151.0.7922.173` | [`39c51c70dd5f`](https://chromium.googlesource.com/chromium/src/+/39c51c70dd5feca6b6aba5bb7997b595011c553d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `151.0.7922.173` | 2026-08-20 | `151.0.7922.172` | [`a96602f30358`](https://chromium.googlesource.com/chromium/src/+/a96602f30358e9b5d256a0464e7e4d4bec223004) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.173` | 2026-08-20 | `151.0.7922.172` | [`a96602f30358`](https://chromium.googlesource.com/chromium/src/+/a96602f30358e9b5d256a0464e7e4d4bec223004) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `151.0.7922.173` | 2026-08-20 | `151.0.7922.169` | [`a96602f30358`](https://chromium.googlesource.com/chromium/src/+/a96602f30358e9b5d256a0464e7e4d4bec223004) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `151.0.7922.172` | 2026-08-20 | `151.0.7922.171` | [`d92c6f366858`](https://chromium.googlesource.com/chromium/src/+/d92c6f366858072e4a819d440f9509128abec614) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.172` | 2026-08-20 | `151.0.7922.171` | [`d92c6f366858`](https://chromium.googlesource.com/chromium/src/+/d92c6f366858072e4a819d440f9509128abec614) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `151.0.7922.171` | 2026-08-19 | `151.0.7922.170` | [`cc5584af0df9`](https://chromium.googlesource.com/chromium/src/+/cc5584af0df9786f00efdb71f666c6664f836c2d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.171` | 2026-08-19 | `151.0.7922.170` | [`cc5584af0df9`](https://chromium.googlesource.com/chromium/src/+/cc5584af0df9786f00efdb71f666c6664f836c2d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `151.0.7922.170` | 2026-08-18 | `151.0.7922.169` | [`fa19f0c9d2e3`](https://chromium.googlesource.com/chromium/src/+/fa19f0c9d2e340c1c5429d5fff181b6c2d51bbae) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.170` | 2026-08-18 | `151.0.7922.169` | [`fa19f0c9d2e3`](https://chromium.googlesource.com/chromium/src/+/fa19f0c9d2e340c1c5429d5fff181b6c2d51bbae) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `151.0.7922.169` | 2026-08-18 | `151.0.7922.140` | [`4b1c7520055f`](https://chromium.googlesource.com/chromium/src/+/4b1c7520055f77780fe76d89bb89b76e4d19f64c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.169` | 2026-08-18 | `151.0.7922.140` | [`4b1c7520055f`](https://chromium.googlesource.com/chromium/src/+/4b1c7520055f77780fe76d89bb89b76e4d19f64c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `151.0.7922.169` | 2026-08-18 | `151.0.7922.137` | [`4b1c7520055f`](https://chromium.googlesource.com/chromium/src/+/4b1c7520055f77780fe76d89bb89b76e4d19f64c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `151.0.7922.140` | 2026-08-18 | `151.0.7922.139` | [`cf74a6bc7418`](https://chromium.googlesource.com/chromium/src/+/cf74a6bc74180ccc6f2c1afed69a62a9cdda1cd9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.140` | 2026-08-18 | `151.0.7922.139` | [`cf74a6bc7418`](https://chromium.googlesource.com/chromium/src/+/cf74a6bc74180ccc6f2c1afed69a62a9cdda1cd9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `151.0.7922.139` | 2026-08-12 | `151.0.7922.138` | [`ea11a4bbd0a4`](https://chromium.googlesource.com/chromium/src/+/ea11a4bbd0a446173baa44b1f30c6d03d32e4a5f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.139` | 2026-08-12 | `151.0.7922.138` | [`ea11a4bbd0a4`](https://chromium.googlesource.com/chromium/src/+/ea11a4bbd0a446173baa44b1f30c6d03d32e4a5f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `151.0.7922.138` | 2026-08-11 | `151.0.7922.137` | [`41fa82442390`](https://chromium.googlesource.com/chromium/src/+/41fa82442390a4d4456c78f2d69a832d5720cb27) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.138` | 2026-08-11 | `151.0.7922.137` | [`41fa82442390`](https://chromium.googlesource.com/chromium/src/+/41fa82442390a4d4456c78f2d69a832d5720cb27) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `151.0.7922.137` | 2026-08-11 | `151.0.7922.110` | [`8f5d36bc16f5`](https://chromium.googlesource.com/chromium/src/+/8f5d36bc16f57115aeeff34baf4ad6aa964d509c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.137` | 2026-08-11 | `151.0.7922.110` | [`8f5d36bc16f5`](https://chromium.googlesource.com/chromium/src/+/8f5d36bc16f57115aeeff34baf4ad6aa964d509c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `151.0.7922.137` | 2026-08-11 | `151.0.7922.108` | [`8f5d36bc16f5`](https://chromium.googlesource.com/chromium/src/+/8f5d36bc16f57115aeeff34baf4ad6aa964d509c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `151.0.7922.110` | 2026-08-11 | `151.0.7922.109` | [`2ccadf9e6d76`](https://chromium.googlesource.com/chromium/src/+/2ccadf9e6d760667310dc510c978ded23d99be67) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.110` | 2026-08-11 | `151.0.7922.109` | [`2ccadf9e6d76`](https://chromium.googlesource.com/chromium/src/+/2ccadf9e6d760667310dc510c978ded23d99be67) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `151.0.7922.109` | 2026-08-06 | `151.0.7922.108` | [`28a7a6c409e0`](https://chromium.googlesource.com/chromium/src/+/28a7a6c409e03c701d3474ef9e3b1f0be6249039) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.109` | 2026-08-06 | `151.0.7922.108` | [`28a7a6c409e0`](https://chromium.googlesource.com/chromium/src/+/28a7a6c409e03c701d3474ef9e3b1f0be6249039) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `151.0.7922.108` | 2026-08-06 | `151.0.7922.77` | [`4744b886309d`](https://chromium.googlesource.com/chromium/src/+/4744b886309d987d292e43232776d2206cccb13d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.108` | 2026-08-06 | `151.0.7922.77` | [`4744b886309d`](https://chromium.googlesource.com/chromium/src/+/4744b886309d987d292e43232776d2206cccb13d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `151.0.7922.108` | 2026-08-06 | `151.0.7922.75` | [`4744b886309d`](https://chromium.googlesource.com/chromium/src/+/4744b886309d987d292e43232776d2206cccb13d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `151.0.7922.77` | 2026-08-06 | `151.0.7922.76` | [`ff37cfca2101`](https://chromium.googlesource.com/chromium/src/+/ff37cfca210138f2a40b843b4a8195ab7e4fc7ff) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.77` | 2026-08-06 | `151.0.7922.76` | [`ff37cfca2101`](https://chromium.googlesource.com/chromium/src/+/ff37cfca210138f2a40b843b4a8195ab7e4fc7ff) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `151.0.7922.76` | 2026-08-04 | `151.0.7922.75` | [`031bfd60f544`](https://chromium.googlesource.com/chromium/src/+/031bfd60f544af71d8dd7246970d1af3e1acf3ad) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.76` | 2026-08-04 | `151.0.7922.75` | [`031bfd60f544`](https://chromium.googlesource.com/chromium/src/+/031bfd60f544af71d8dd7246970d1af3e1acf3ad) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `151.0.7922.75` | 2026-08-04 | `151.0.7922.72` | [`1ddc0a2003eb`](https://chromium.googlesource.com/chromium/src/+/1ddc0a2003eb30c3990568d74ed0437451e9c374) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.75` | 2026-08-04 | `151.0.7922.72` | [`1ddc0a2003eb`](https://chromium.googlesource.com/chromium/src/+/1ddc0a2003eb30c3990568d74ed0437451e9c374) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `151.0.7922.75` | 2026-08-04 | `151.0.7922.71` | [`1ddc0a2003eb`](https://chromium.googlesource.com/chromium/src/+/1ddc0a2003eb30c3990568d74ed0437451e9c374) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `151.0.7922.72` | 2026-07-29 | `151.0.7922.71` | [`2903d8558c75`](https://chromium.googlesource.com/chromium/src/+/2903d8558c752b5a554a1a47b4ea7219ba1a31ef) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.72` | 2026-07-29 | `151.0.7922.71` | [`2903d8558c75`](https://chromium.googlesource.com/chromium/src/+/2903d8558c752b5a554a1a47b4ea7219ba1a31ef) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `151.0.7922.71` | 2026-07-29 | `151.0.7922.47` | [`ef35003457e9`](https://chromium.googlesource.com/chromium/src/+/ef35003457e93c278f911a334b06e4a5f8967e06) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/07/stable-channel-update-for-desktop_0887107924.html) |
| Windows | `151.0.7922.71` | 2026-07-29 | `151.0.7922.47` | [`ef35003457e9`](https://chromium.googlesource.com/chromium/src/+/ef35003457e93c278f911a334b06e4a5f8967e06) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/07/stable-channel-update-for-desktop_0887107924.html) |
| Linux | `151.0.7922.71` | 2026-07-29 | `150.0.7871.186` | [`ef35003457e9`](https://chromium.googlesource.com/chromium/src/+/ef35003457e93c278f911a334b06e4a5f8967e06) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/07/stable-channel-update-for-desktop_0887107924.html) |
| macOS | `151.0.7922.47` | 2026-07-22 | `151.0.7922.34` | [`c583827a3546`](https://chromium.googlesource.com/chromium/src/+/c583827a354674180dc8856eb65aeb3f0afa5ee9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.47` | 2026-07-22 | `151.0.7922.34` | [`c583827a3546`](https://chromium.googlesource.com/chromium/src/+/c583827a354674180dc8856eb65aeb3f0afa5ee9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `151.0.7922.34` | 2026-07-15 | `150.0.7871.126` | [`782af9cb30a5`](https://chromium.googlesource.com/chromium/src/+/782af9cb30a53f54487e5d2e44738645a8ec457c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `151.0.7922.34` | 2026-07-15 | `150.0.7871.126` | [`782af9cb30a5`](https://chromium.googlesource.com/chromium/src/+/782af9cb30a53f54487e5d2e44738645a8ec457c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
