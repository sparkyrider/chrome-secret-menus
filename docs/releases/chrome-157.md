# Chrome 157

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 158 →](chrome-158.md) · [← Chrome 156](chrome-156.md)

**Stable announcement** · [November 3, 2026](https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop.html) · Indexed build `157.0.8103.38`

**Evidence** · Exact Chrome for Testing `157.0.8103.38` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-157.0.8103.38-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/157.0.8103.38/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`a733b5afbb3ba618844ff8876b89ad1a774b2f18`](https://chromium.googlesource.com/chromium/src/+/a733b5afbb3ba618844ff8876b89ad1a774b2f18).

The WebUI index reports configuration state. Internal debugging pages have a separate master toggle, which was off during the capture. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 157.0.8103.38](../screenshots/builds/chrome-for-testing-157.0.8103.38-macos-arm64.md).

## Visual changes

- [The Isolated Web App developer tool opens](../screenshots/visual-changes.md#the-isolated-web-app-developer-tool-opens)

Related guides · [`chrome://iwa-dev`](../urls/iwa-dev.md) · [`chrome://omnibox`](../urls/omnibox.md)

## Changes from the previous release

Compared with [Chrome 156](chrome-156.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 156 | This release |
| --- | --- | --- | --- |
| `chrome://iwa-dev` | State changed | Disabled | Enabled |
| `chrome://tabs-from-other-devices.top-chrome` | Left this list | Disabled | — |

### Changes in Internal Debugging Page URLs

| URL | Observation | Chrome 156 | This release |
| --- | --- | --- | --- |
| `chrome://omnibox` | Left this list | Configuration enabled | — |
| `chrome://omnibox-internals` | Entered this list | — | Configuration enabled |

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
| `chrome://iwa-dev` | Enabled |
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
| `chrome://omnibox-everywhere.top-chrome` | Enabled |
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
| `chrome://feature-showcase` | Disabled |
| `chrome://newtab` | Disabled |
| `chrome://search-engine-choice` | Disabled |
| `chrome://tab-group-home` | Disabled |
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
| `chrome://content-settings` | Configuration enabled |
| `chrome://context-hub` | Configuration enabled |
| `chrome://contextual-cueing-internals` | Configuration enabled |
| `chrome://critical-actions-internals` | Configuration enabled |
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
| `chrome://network-errors` | Configuration enabled |
| `chrome://notebooks-internals` | Configuration enabled |
| `chrome://omnibox-internals` | Configuration enabled |
| `chrome://on-device-internals` | Configuration enabled |
| `chrome://optimization-guide-internals` | Configuration enabled |
| `chrome://page-action-internals` | Configuration enabled |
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
| `chrome://browser-actuator-internals` | Configuration disabled |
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
| `chrome://blink-oom` | Listed command |
| `chrome://blink-oom/worker` | Listed command |
| `chrome://v8-oom` | Listed command |
| `chrome://webuijserror` | Listed command |
| `chrome://quit` | Listed command |
| `chrome://restart` | Listed command |

## Desktop Stable builds

**Indexed build** · `157.0.8103.38`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `157.0.8103.81` | 2026-11-18 | `157.0.8103.80` | [`889506582cb8`](https://chromium.googlesource.com/chromium/src/+/889506582cb857405853ea070cac2e36fcf16534) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `157.0.8103.81` | 2026-11-18 | `157.0.8103.80` | [`889506582cb8`](https://chromium.googlesource.com/chromium/src/+/889506582cb857405853ea070cac2e36fcf16534) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `157.0.8103.80` | 2026-11-12 | `157.0.8103.79` | [`5cb0fce6746a`](https://chromium.googlesource.com/chromium/src/+/5cb0fce6746acfc926045c45b23d811d479c49b9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `157.0.8103.80` | 2026-11-12 | `157.0.8103.79` | [`5cb0fce6746a`](https://chromium.googlesource.com/chromium/src/+/5cb0fce6746acfc926045c45b23d811d479c49b9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `157.0.8103.79` | 2026-11-11 | `157.0.8103.78` | [`6dc9bc3bdaea`](https://chromium.googlesource.com/chromium/src/+/6dc9bc3bdaea5c35ed6d41fceab2f7a3a2227c4f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `157.0.8103.79` | 2026-11-11 | `157.0.8103.78` | [`6dc9bc3bdaea`](https://chromium.googlesource.com/chromium/src/+/6dc9bc3bdaea5c35ed6d41fceab2f7a3a2227c4f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `157.0.8103.78` | 2026-11-11 | `157.0.8103.52` | [`4b3d0dabb825`](https://chromium.googlesource.com/chromium/src/+/4b3d0dabb8250b6f152d2d85d79e7706e309d087) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_01744469280.html) |
| Windows | `157.0.8103.78` | 2026-11-11 | `157.0.8103.52` | [`4b3d0dabb825`](https://chromium.googlesource.com/chromium/src/+/4b3d0dabb8250b6f152d2d85d79e7706e309d087) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_01744469280.html) |
| Linux | `157.0.8103.78` | 2026-11-11 | `157.0.8103.50` | [`4b3d0dabb825`](https://chromium.googlesource.com/chromium/src/+/4b3d0dabb8250b6f152d2d85d79e7706e309d087) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_01744469280.html) |
| macOS | `157.0.8103.52` | 2026-11-11 | `157.0.8103.51` | [`0985600c06a6`](https://chromium.googlesource.com/chromium/src/+/0985600c06a688b9c669e74afde7dacd5aaed047) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `157.0.8103.52` | 2026-11-11 | `157.0.8103.51` | [`0985600c06a6`](https://chromium.googlesource.com/chromium/src/+/0985600c06a688b9c669e74afde7dacd5aaed047) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `157.0.8103.51` | 2026-11-09 | `157.0.8103.50` | [`653674df2937`](https://chromium.googlesource.com/chromium/src/+/653674df293788cf4932c40d914e9e15b41a2d31) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `157.0.8103.51` | 2026-11-09 | `157.0.8103.50` | [`653674df2937`](https://chromium.googlesource.com/chromium/src/+/653674df293788cf4932c40d914e9e15b41a2d31) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `157.0.8103.50` | 2026-11-09 | `157.0.8103.40` | [`049750111b1e`](https://chromium.googlesource.com/chromium/src/+/049750111b1e5c11565c792b2aeed5541f332bad) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_018223192.html) |
| Windows | `157.0.8103.50` | 2026-11-09 | `157.0.8103.40` | [`049750111b1e`](https://chromium.googlesource.com/chromium/src/+/049750111b1e5c11565c792b2aeed5541f332bad) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_018223192.html) |
| Linux | `157.0.8103.50` | 2026-11-09 | `157.0.8103.38` | [`049750111b1e`](https://chromium.googlesource.com/chromium/src/+/049750111b1e5c11565c792b2aeed5541f332bad) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_018223192.html) |
| macOS | `157.0.8103.40` | 2026-11-09 | `157.0.8103.39` | [`6f75a8afa26c`](https://chromium.googlesource.com/chromium/src/+/6f75a8afa26ce5537c82b4887f152dfdc7183e05) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `157.0.8103.40` | 2026-11-09 | `157.0.8103.39` | [`6f75a8afa26c`](https://chromium.googlesource.com/chromium/src/+/6f75a8afa26ce5537c82b4887f152dfdc7183e05) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `157.0.8103.39` | 2026-11-03 | `157.0.8103.38` | [`9a31f0acec18`](https://chromium.googlesource.com/chromium/src/+/9a31f0acec1854d44e49a73fbf8017598151a583) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `157.0.8103.39` | 2026-11-03 | `157.0.8103.38` | [`9a31f0acec18`](https://chromium.googlesource.com/chromium/src/+/9a31f0acec1854d44e49a73fbf8017598151a583) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `157.0.8103.38` | 2026-11-03 | `157.0.8103.26` | [`a733b5afbb3b`](https://chromium.googlesource.com/chromium/src/+/a733b5afbb3ba618844ff8876b89ad1a774b2f18) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop.html) |
| Windows | `157.0.8103.38` | 2026-11-03 | `157.0.8103.27` | [`a733b5afbb3b`](https://chromium.googlesource.com/chromium/src/+/a733b5afbb3ba618844ff8876b89ad1a774b2f18) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop.html) |
| Linux | `157.0.8103.38` | 2026-11-03 | `156.0.8078.79` | [`a733b5afbb3b`](https://chromium.googlesource.com/chromium/src/+/a733b5afbb3ba618844ff8876b89ad1a774b2f18) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop.html) |
| Windows | `157.0.8103.27` | 2026-10-28 | `157.0.8103.26` | [`f9d7b13a569b`](https://chromium.googlesource.com/chromium/src/+/f9d7b13a569b352a0267234ea5740fdecc83ffa2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `157.0.8103.26` | 2026-10-28 | `156.0.8078.75` | [`4c20950d2f18`](https://chromium.googlesource.com/chromium/src/+/4c20950d2f187a6976cf5e2a1234ca896dcdfd1c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `157.0.8103.26` | 2026-10-28 | `157.0.8103.15` | [`4c20950d2f18`](https://chromium.googlesource.com/chromium/src/+/4c20950d2f187a6976cf5e2a1234ca896dcdfd1c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `157.0.8103.15` | 2026-10-22 | `156.0.8078.49` | [`1aa07b638799`](https://chromium.googlesource.com/chromium/src/+/1aa07b638799e59656559ae6c6649d4b197f555e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
