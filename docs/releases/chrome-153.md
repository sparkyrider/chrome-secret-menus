# Chrome 153

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 154 →](chrome-154.md) · [← Chrome 152](chrome-152.md)

**Stable announcement** · [September 8, 2026](https://chromereleases.googleblog.com/2026/09/stable-channel-update-for-desktop_0808145027.html) · Indexed build `153.0.8010.36`

**Evidence** · Exact Chrome for Testing `153.0.8010.36` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-153.0.8010.36-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/153.0.8010.36/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`507c6ee3e2f3b2ca0e660547e5b9ea4820c67f4c`](https://chromium.googlesource.com/chromium/src/+/507c6ee3e2f3b2ca0e660547e5b9ea4820c67f4c).

The WebUI index reports configuration state. Internal debugging pages have a separate master toggle, which was off during the capture. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 153.0.8010.36](../screenshots/builds/chrome-for-testing-153.0.8010.36-macos-arm64.md).

## Visual changes

- [Content Settings appears in the debugging index](../screenshots/visual-changes.md#content-settings-appears-in-the-debugging-index)

Related guides · [`chrome://chrome-urls`](../urls/chrome-urls.md)

## Changes from the previous release

Compared with [Chrome 152](chrome-152.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 152 | This release |
| --- | --- | --- | --- |
| `chrome://organizer-panel.top-chrome` | Entered this list | — | Enabled |
| `chrome://personal-context-notice` | Left this list | Enabled | — |

### Changes in Internal Debugging Page URLs

| URL | Observation | Chrome 152 | This release |
| --- | --- | --- | --- |
| `chrome://content-settings` | Entered this list | — | Configuration enabled |
| `chrome://personal-context-internals` | Left this list | Configuration enabled | — |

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
| `chrome://cross-device-signin-qr-bubble` | Enabled |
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
| `chrome://omnibox-popup.top-chrome` | Enabled |
| `chrome://on-device-translation-internals` | Enabled |
| `chrome://organizer-panel.top-chrome` | Enabled |
| `chrome://password-manager` | Enabled |
| `chrome://password-manager-internals` | Enabled |
| `chrome://policy` | Enabled |
| `chrome://predictors` | Enabled |
| `chrome://prefs-internals` | Enabled |
| `chrome://print` | Enabled |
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
| `chrome://comments-side-panel.top-chrome` | Disabled |
| `chrome://iwa-dev` | Disabled |
| `chrome://newtab` | Disabled |
| `chrome://omnibox-everywhere.top-chrome` | Disabled |
| `chrome://search-engine-choice` | Disabled |
| `chrome://tab-group-home` | Disabled |
| `chrome://tabs-from-other-devices.top-chrome` | Disabled |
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
| `chrome://content-settings` | Configuration enabled |
| `chrome://context-hub` | Configuration enabled |
| `chrome://contextual-cueing-internals` | Configuration enabled |
| `chrome://data-sharing-internals` | Configuration enabled |
| `chrome://discards` | Configuration enabled |
| `chrome://download-internals` | Configuration enabled |
| `chrome://family-link-user-internals` | Configuration enabled |
| `chrome://history-clusters-internals` | Configuration enabled |
| `chrome://indigo-internals` | Configuration enabled |
| `chrome://infobar-internals` | Configuration enabled |
| `chrome://interstitials` | Configuration enabled |
| `chrome://local-state` | Configuration enabled |
| `chrome://location-internals` | Configuration enabled |
| `chrome://media-router-internals` | Configuration enabled |
| `chrome://memory-internals` | Configuration enabled |
| `chrome://network-errors` | Configuration enabled |
| `chrome://notebooks-internals` | Configuration enabled |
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

**Indexed build** · `153.0.8010.36`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `153.0.8010.55` | 2026-09-23 | `153.0.8010.54` | [`b02a22bdb39d`](https://chromium.googlesource.com/chromium/src/+/b02a22bdb39d359a93df282021bc3d1942e02f86) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `153.0.8010.55` | 2026-09-23 | `153.0.8010.54` | [`b02a22bdb39d`](https://chromium.googlesource.com/chromium/src/+/b02a22bdb39d359a93df282021bc3d1942e02f86) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `153.0.8010.54` | 2026-09-22 | `153.0.8010.53` | [`ab3ecba863fd`](https://chromium.googlesource.com/chromium/src/+/ab3ecba863fd7852cc9b0fe5736187e19ed52a1c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `153.0.8010.54` | 2026-09-22 | `153.0.8010.53` | [`ab3ecba863fd`](https://chromium.googlesource.com/chromium/src/+/ab3ecba863fd7852cc9b0fe5736187e19ed52a1c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `153.0.8010.52` | 2026-09-18 | `153.0.8010.47` | [`78e5e45d4bb4`](https://chromium.googlesource.com/chromium/src/+/78e5e45d4bb41035e17ea4da2cc257f496416ac9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `153.0.8010.53` | 2026-09-17 | `153.0.8010.52` | [`792bf6722e73`](https://chromium.googlesource.com/chromium/src/+/792bf6722e73a45aa9e47c163b9901bdc17f3230) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `153.0.8010.53` | 2026-09-17 | `153.0.8010.52` | [`792bf6722e73`](https://chromium.googlesource.com/chromium/src/+/792bf6722e73a45aa9e47c163b9901bdc17f3230) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `153.0.8010.52` | 2026-09-17 | `153.0.8010.50` | [`78e5e45d4bb4`](https://chromium.googlesource.com/chromium/src/+/78e5e45d4bb41035e17ea4da2cc257f496416ac9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/09/stable-channel-update-for-desktop_0194356994.html) |
| Windows | `153.0.8010.52` | 2026-09-17 | `153.0.8010.50` | [`78e5e45d4bb4`](https://chromium.googlesource.com/chromium/src/+/78e5e45d4bb41035e17ea4da2cc257f496416ac9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/09/stable-channel-update-for-desktop_0194356994.html) |
| macOS | `153.0.8010.50` | 2026-09-17 | `153.0.8010.49` | [`583c5b4655ac`](https://chromium.googlesource.com/chromium/src/+/583c5b4655acea7450a3b5224ea5121ae8caca9b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `153.0.8010.50` | 2026-09-17 | `153.0.8010.49` | [`583c5b4655ac`](https://chromium.googlesource.com/chromium/src/+/583c5b4655acea7450a3b5224ea5121ae8caca9b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `153.0.8010.49` | 2026-09-16 | `153.0.8010.48` | [`b7fe0b5f42c4`](https://chromium.googlesource.com/chromium/src/+/b7fe0b5f42c48dc33bbd3c0504fc859d23c80fa2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `153.0.8010.49` | 2026-09-16 | `153.0.8010.48` | [`b7fe0b5f42c4`](https://chromium.googlesource.com/chromium/src/+/b7fe0b5f42c48dc33bbd3c0504fc859d23c80fa2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `153.0.8010.48` | 2026-09-15 | `153.0.8010.47` | [`199a3a541d76`](https://chromium.googlesource.com/chromium/src/+/199a3a541d76237379e353b348e64045584db057) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `153.0.8010.48` | 2026-09-15 | `153.0.8010.47` | [`199a3a541d76`](https://chromium.googlesource.com/chromium/src/+/199a3a541d76237379e353b348e64045584db057) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `153.0.8010.47` | 2026-09-15 | `153.0.8010.37` | [`73934a44f61e`](https://chromium.googlesource.com/chromium/src/+/73934a44f61e6b3878d1943064c141a5a820f5f7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/09/stable-channel-update-for-desktop_0541751186.html) |
| Windows | `153.0.8010.47` | 2026-09-15 | `153.0.8010.37` | [`73934a44f61e`](https://chromium.googlesource.com/chromium/src/+/73934a44f61e6b3878d1943064c141a5a820f5f7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/09/stable-channel-update-for-desktop_0541751186.html) |
| Linux | `153.0.8010.47` | 2026-09-15 | `153.0.8010.36` | [`73934a44f61e`](https://chromium.googlesource.com/chromium/src/+/73934a44f61e6b3878d1943064c141a5a820f5f7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/09/stable-channel-update-for-desktop_0541751186.html) |
| macOS | `153.0.8010.37` | 2026-09-08 | `153.0.8010.36` | [`b75a5a95ea1a`](https://chromium.googlesource.com/chromium/src/+/b75a5a95ea1a1b55bdbfd6d9f42d47be7507fb8b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `153.0.8010.37` | 2026-09-08 | `153.0.8010.36` | [`b75a5a95ea1a`](https://chromium.googlesource.com/chromium/src/+/b75a5a95ea1a1b55bdbfd6d9f42d47be7507fb8b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `153.0.8010.36` | 2026-09-08 | `153.0.8010.12` | [`507c6ee3e2f3`](https://chromium.googlesource.com/chromium/src/+/507c6ee3e2f3b2ca0e660547e5b9ea4820c67f4c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/09/stable-channel-update-for-desktop_0808145027.html) |
| Windows | `153.0.8010.36` | 2026-09-08 | `153.0.8010.27` | [`507c6ee3e2f3`](https://chromium.googlesource.com/chromium/src/+/507c6ee3e2f3b2ca0e660547e5b9ea4820c67f4c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/09/stable-channel-update-for-desktop_0808145027.html) |
| Linux | `153.0.8010.36` | 2026-09-08 | `152.0.7977.82` | [`507c6ee3e2f3`](https://chromium.googlesource.com/chromium/src/+/507c6ee3e2f3b2ca0e660547e5b9ea4820c67f4c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/09/stable-channel-update-for-desktop_0808145027.html) |
| Windows | `153.0.8010.27` | 2026-09-03 | `153.0.8010.12` | [`ac9b84a0b321`](https://chromium.googlesource.com/chromium/src/+/ac9b84a0b321cc741e9eb650f29e7177b68f0f48) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `153.0.8010.12` | 2026-08-26 | `152.0.7977.65` | [`971a7443b0c9`](https://chromium.googlesource.com/chromium/src/+/971a7443b0c9b0a9b2860529b33331b76077ec62) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `153.0.8010.12` | 2026-08-26 | `152.0.7977.65` | [`971a7443b0c9`](https://chromium.googlesource.com/chromium/src/+/971a7443b0c9b0a9b2860529b33331b76077ec62) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
