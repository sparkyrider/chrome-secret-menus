# Chrome 152

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 153 →](chrome-153.md) · [← Chrome 151](chrome-151.md)

**Stable announcement** · [August 25, 2026](https://chromereleases.googleblog.com/2026/08/stable-channel-update-for-desktop_0256176589.html) · Indexed build `152.0.7977.64`

**Evidence** · Exact Chrome for Testing `152.0.7977.64` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-152.0.7977.64-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/152.0.7977.64/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`506c834ecceaa943c5f41e6cfe7f68acb5c45346`](https://chromium.googlesource.com/chromium/src/+/506c834ecceaa943c5f41e6cfe7f68acb5c45346).

The WebUI index reports configuration state. Internal debugging pages have a separate master toggle, which was off during the capture. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 152.0.7977.64](../screenshots/builds/chrome-for-testing-152.0.7977.64-macos-arm64.md).

## Visual changes

- [NetLog export offers NDJSON](../screenshots/visual-changes.md#netlog-export-offers-ndjson)

Related guides · [`chrome://net-export`](../urls/net-export.md)

## Changes from the previous release

Compared with [Chrome 151](chrome-151.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 151 | This release |
| --- | --- | --- | --- |
| `chrome://attribution-internals` | Left this list | Disabled | — |
| `chrome://cross-device-signin-qr-bubble` | State changed | Disabled | Enabled |
| `chrome://iwa-dev` | Entered this list | — | Disabled |
| `chrome://omnibox-popup.top-chrome` | State changed | Disabled | Enabled |
| `chrome://private-aggregation-internals` | Left this list | Enabled | — |
| `chrome://signin-qrcode-bar` | Left this list | Disabled | — |
| `chrome://topics-internals` | Left this list | Disabled | — |

### Changes in Internal Debugging Page URLs

| URL | Observation | Chrome 151 | This release |
| --- | --- | --- | --- |
| `chrome://indigo-internals` | State changed | Configuration disabled | Configuration enabled |
| `chrome://notebooks-internals` | Entered this list | — | Configuration enabled |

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
| `chrome://password-manager` | Enabled |
| `chrome://password-manager-internals` | Enabled |
| `chrome://personal-context-notice` | Enabled |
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

**Indexed build** · `152.0.7977.64`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `152.0.7977.85` | 2026-09-09 | `152.0.7977.84` | [`f7b831a4e249`](https://chromium.googlesource.com/chromium/src/+/f7b831a4e249fbd98eae4b391c69f70300a849d1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `152.0.7977.85` | 2026-09-09 | `152.0.7977.84` | [`f7b831a4e249`](https://chromium.googlesource.com/chromium/src/+/f7b831a4e249fbd98eae4b391c69f70300a849d1) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `152.0.7977.84` | 2026-09-08 | `152.0.7977.83` | [`4334922f44c7`](https://chromium.googlesource.com/chromium/src/+/4334922f44c77b1208072c4deac29db3af39bbea) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `152.0.7977.84` | 2026-09-08 | `152.0.7977.83` | [`4334922f44c7`](https://chromium.googlesource.com/chromium/src/+/4334922f44c77b1208072c4deac29db3af39bbea) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `152.0.7977.83` | 2026-09-03 | `152.0.7977.82` | [`79460ebecaa5`](https://chromium.googlesource.com/chromium/src/+/79460ebecaa5625e57a5fb679a735659e73dc687) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `152.0.7977.83` | 2026-09-03 | `152.0.7977.82` | [`79460ebecaa5`](https://chromium.googlesource.com/chromium/src/+/79460ebecaa5625e57a5fb679a735659e73dc687) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `152.0.7977.82` | 2026-09-03 | `152.0.7977.77` | [`d04cdb24d67b`](https://chromium.googlesource.com/chromium/src/+/d04cdb24d67b081f6cf80200ffc5233f44b61109) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/09/stable-channel-update-for-desktop_01882797386.html) |
| Windows | `152.0.7977.82` | 2026-09-03 | `152.0.7977.77` | [`d04cdb24d67b`](https://chromium.googlesource.com/chromium/src/+/d04cdb24d67b081f6cf80200ffc5233f44b61109) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/09/stable-channel-update-for-desktop_01882797386.html) |
| Linux | `152.0.7977.82` | 2026-09-03 | `152.0.7977.75` | [`d04cdb24d67b`](https://chromium.googlesource.com/chromium/src/+/d04cdb24d67b081f6cf80200ffc5233f44b61109) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/09/stable-channel-update-for-desktop_01882797386.html) |
| Windows | `152.0.7977.78` | 2026-09-03 | `152.0.7977.77` | [`170c2c9ffb4d`](https://chromium.googlesource.com/chromium/src/+/170c2c9ffb4da86532459d72d9eda6b4944d1670) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `152.0.7977.77` | 2026-09-03 | `152.0.7977.76` | [`529d9a34b491`](https://chromium.googlesource.com/chromium/src/+/529d9a34b491745086b59458f58a5aae8292adaa) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `152.0.7977.77` | 2026-09-03 | `152.0.7977.76` | [`529d9a34b491`](https://chromium.googlesource.com/chromium/src/+/529d9a34b491745086b59458f58a5aae8292adaa) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `152.0.7977.76` | 2026-09-01 | `152.0.7977.75` | [`0d89dfa2dd7c`](https://chromium.googlesource.com/chromium/src/+/0d89dfa2dd7c1ec4b8a14b9f303f887bb63b6174) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `152.0.7977.76` | 2026-09-01 | `152.0.7977.75` | [`0d89dfa2dd7c`](https://chromium.googlesource.com/chromium/src/+/0d89dfa2dd7c1ec4b8a14b9f303f887bb63b6174) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `152.0.7977.75` | 2026-09-01 | `152.0.7977.66` | [`4999cc1efed3`](https://chromium.googlesource.com/chromium/src/+/4999cc1efed37c4d91dc4ce6ec4b0a50e2a9a8cb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/09/stable-channel-update-for-desktop.html) |
| Windows | `152.0.7977.75` | 2026-09-01 | `152.0.7977.66` | [`4999cc1efed3`](https://chromium.googlesource.com/chromium/src/+/4999cc1efed37c4d91dc4ce6ec4b0a50e2a9a8cb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/09/stable-channel-update-for-desktop.html) |
| Linux | `152.0.7977.75` | 2026-09-01 | `152.0.7977.64` | [`4999cc1efed3`](https://chromium.googlesource.com/chromium/src/+/4999cc1efed37c4d91dc4ce6ec4b0a50e2a9a8cb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/09/stable-channel-update-for-desktop.html) |
| macOS | `152.0.7977.66` | 2026-09-01 | `152.0.7977.65` | [`898fcbc9183f`](https://chromium.googlesource.com/chromium/src/+/898fcbc9183f7e89e74b8857a4fbf524d4072d79) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `152.0.7977.66` | 2026-09-01 | `152.0.7977.65` | [`898fcbc9183f`](https://chromium.googlesource.com/chromium/src/+/898fcbc9183f7e89e74b8857a4fbf524d4072d79) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `152.0.7977.65` | 2026-08-25 | `152.0.7977.64` | [`fc4d67f17880`](https://chromium.googlesource.com/chromium/src/+/fc4d67f1788019a27e32511137ceccbd2fafdaaa) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `152.0.7977.65` | 2026-08-25 | `152.0.7977.64` | [`fc4d67f17880`](https://chromium.googlesource.com/chromium/src/+/fc4d67f1788019a27e32511137ceccbd2fafdaaa) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `152.0.7977.64` | 2026-08-25 | `152.0.7977.54` | [`506c834eccea`](https://chromium.googlesource.com/chromium/src/+/506c834ecceaa943c5f41e6cfe7f68acb5c45346) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/08/stable-channel-update-for-desktop_0256176589.html) |
| Windows | `152.0.7977.64` | 2026-08-25 | `152.0.7977.54` | [`506c834eccea`](https://chromium.googlesource.com/chromium/src/+/506c834ecceaa943c5f41e6cfe7f68acb5c45346) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/08/stable-channel-update-for-desktop_0256176589.html) |
| Linux | `152.0.7977.64` | 2026-08-25 | `151.0.7922.173` | [`506c834eccea`](https://chromium.googlesource.com/chromium/src/+/506c834ecceaa943c5f41e6cfe7f68acb5c45346) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/08/stable-channel-update-for-desktop_0256176589.html) |
| macOS | `152.0.7977.54` | 2026-08-19 | `152.0.7977.42` | [`24072c1aa400`](https://chromium.googlesource.com/chromium/src/+/24072c1aa400ec4a89dc738b6b6acd12a8589b6f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `152.0.7977.54` | 2026-08-19 | `152.0.7977.42` | [`24072c1aa400`](https://chromium.googlesource.com/chromium/src/+/24072c1aa400ec4a89dc738b6b6acd12a8589b6f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `152.0.7977.42` | 2026-08-12 | `151.0.7922.139` | [`db8ceb709fe9`](https://chromium.googlesource.com/chromium/src/+/db8ceb709fe92f3bb010fb982d6300e54de6dc6a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `152.0.7977.42` | 2026-08-12 | `151.0.7922.139` | [`db8ceb709fe9`](https://chromium.googlesource.com/chromium/src/+/db8ceb709fe92f3bb010fb982d6300e54de6dc6a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
