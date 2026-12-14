# Chrome 156

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 157 →](chrome-157.md) · [← Chrome 155](chrome-155.md)

**Stable announcement** · [October 20, 2026](https://chromereleases.googleblog.com/2026/10/stable-channel-update-for-desktop_02018666648.html) · Indexed build `156.0.8078.47`

**Evidence** · Exact Chrome for Testing `156.0.8078.47` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-156.0.8078.47-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/156.0.8078.47/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`1d17a2e2ee147bb7d6ae2ab6abdb3a2510c17775`](https://chromium.googlesource.com/chromium/src/+/1d17a2e2ee147bb7d6ae2ab6abdb3a2510c17775).

The WebUI index reports configuration state. Internal debugging pages have a separate master toggle, which was off during the capture. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 156.0.8078.47](../screenshots/builds/chrome-for-testing-156.0.8078.47-macos-arm64.md).

## Changes from the previous release

Compared with [Chrome 155](chrome-155.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 155 | This release |
| --- | --- | --- | --- |
| `chrome://omnibox-everywhere.top-chrome` | State changed | Disabled | Enabled |

### Changes in Commands listed for debugging

| URL | Observation | Chrome 155 | This release |
| --- | --- | --- | --- |
| `chrome://blink-oom` | Entered this list | — | Listed command |
| `chrome://blink-oom/worker` | Entered this list | — | Listed command |
| `chrome://v8-oom` | Entered this list | — | Listed command |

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
| `chrome://iwa-dev` | Disabled |
| `chrome://newtab` | Disabled |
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
| `chrome://omnibox` | Configuration enabled |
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

**Indexed build** · `156.0.8078.47`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `156.0.8078.82` | 2026-11-04 | `156.0.8078.81` | [`58d3ba996be0`](https://chromium.googlesource.com/chromium/src/+/58d3ba996be0cba47b6bcd928490da32a0e0edaf) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `156.0.8078.82` | 2026-11-04 | `156.0.8078.81` | [`58d3ba996be0`](https://chromium.googlesource.com/chromium/src/+/58d3ba996be0cba47b6bcd928490da32a0e0edaf) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `156.0.8078.81` | 2026-11-03 | `156.0.8078.80` | [`060bedfb508f`](https://chromium.googlesource.com/chromium/src/+/060bedfb508f73250e93aeb9ca8149b3958995d8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `156.0.8078.81` | 2026-11-03 | `156.0.8078.80` | [`060bedfb508f`](https://chromium.googlesource.com/chromium/src/+/060bedfb508f73250e93aeb9ca8149b3958995d8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `156.0.8078.80` | 2026-10-29 | `156.0.8078.79` | [`fb096c0011f9`](https://chromium.googlesource.com/chromium/src/+/fb096c0011f9d50f0a264a9376420cdea9c421e3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `156.0.8078.80` | 2026-10-29 | `156.0.8078.79` | [`fb096c0011f9`](https://chromium.googlesource.com/chromium/src/+/fb096c0011f9d50f0a264a9376420cdea9c421e3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `156.0.8078.79` | 2026-10-29 | `156.0.8078.76` | [`a21ce95c24ce`](https://chromium.googlesource.com/chromium/src/+/a21ce95c24ce3964416f09ae1862f53f319eb4d0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/10/stable-channel-update-for-desktop_02107719452.html) |
| Windows | `156.0.8078.79` | 2026-10-29 | `156.0.8078.76` | [`a21ce95c24ce`](https://chromium.googlesource.com/chromium/src/+/a21ce95c24ce3964416f09ae1862f53f319eb4d0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/10/stable-channel-update-for-desktop_02107719452.html) |
| Linux | `156.0.8078.79` | 2026-10-29 | `156.0.8078.73` | [`a21ce95c24ce`](https://chromium.googlesource.com/chromium/src/+/a21ce95c24ce3964416f09ae1862f53f319eb4d0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/10/stable-channel-update-for-desktop_02107719452.html) |
| macOS | `156.0.8078.76` | 2026-10-29 | `156.0.8078.75` | [`93ce6b54af3f`](https://chromium.googlesource.com/chromium/src/+/93ce6b54af3fee27e384d1f30346e80db47a14da) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `156.0.8078.76` | 2026-10-29 | `156.0.8078.75` | [`93ce6b54af3f`](https://chromium.googlesource.com/chromium/src/+/93ce6b54af3fee27e384d1f30346e80db47a14da) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `156.0.8078.75` | 2026-10-28 | `156.0.8078.74` | [`861389936bf3`](https://chromium.googlesource.com/chromium/src/+/861389936bf33ea77529ee5dcc0605e68f6bb620) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `156.0.8078.75` | 2026-10-28 | `156.0.8078.74` | [`861389936bf3`](https://chromium.googlesource.com/chromium/src/+/861389936bf33ea77529ee5dcc0605e68f6bb620) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `156.0.8078.74` | 2026-10-27 | `156.0.8078.73` | [`d331de35ca8a`](https://chromium.googlesource.com/chromium/src/+/d331de35ca8ab1358c7a17e4bd41627d55eaef51) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `156.0.8078.74` | 2026-10-27 | `156.0.8078.73` | [`d331de35ca8a`](https://chromium.googlesource.com/chromium/src/+/d331de35ca8ab1358c7a17e4bd41627d55eaef51) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `156.0.8078.73` | 2026-10-27 | `156.0.8078.49` | [`2f9a11097447`](https://chromium.googlesource.com/chromium/src/+/2f9a11097447f226133bc1a31c787291a5eeab98) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/10/stable-channel-update-for-desktop_0562499947.html) |
| Windows | `156.0.8078.73` | 2026-10-27 | `156.0.8078.49` | [`2f9a11097447`](https://chromium.googlesource.com/chromium/src/+/2f9a11097447f226133bc1a31c787291a5eeab98) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/10/stable-channel-update-for-desktop_0562499947.html) |
| Linux | `156.0.8078.73` | 2026-10-27 | `156.0.8078.47` | [`2f9a11097447`](https://chromium.googlesource.com/chromium/src/+/2f9a11097447f226133bc1a31c787291a5eeab98) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/10/stable-channel-update-for-desktop_0562499947.html) |
| macOS | `156.0.8078.49` | 2026-10-27 | `156.0.8078.48` | [`29eb03535d5f`](https://chromium.googlesource.com/chromium/src/+/29eb03535d5f2f4f899b95f22a92413ffde5284e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `156.0.8078.49` | 2026-10-22 | `156.0.8078.48` | [`29eb03535d5f`](https://chromium.googlesource.com/chromium/src/+/29eb03535d5f2f4f899b95f22a92413ffde5284e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `156.0.8078.48` | 2026-10-20 | `156.0.8078.47` | [`d0c02bfad08e`](https://chromium.googlesource.com/chromium/src/+/d0c02bfad08ec92a6ffcf989e53cd995e6381a4c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `156.0.8078.48` | 2026-10-20 | `156.0.8078.47` | [`d0c02bfad08e`](https://chromium.googlesource.com/chromium/src/+/d0c02bfad08ec92a6ffcf989e53cd995e6381a4c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `156.0.8078.47` | 2026-10-20 | `156.0.8078.36` | [`1d17a2e2ee14`](https://chromium.googlesource.com/chromium/src/+/1d17a2e2ee147bb7d6ae2ab6abdb3a2510c17775) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/10/stable-channel-update-for-desktop_02018666648.html) |
| Windows | `156.0.8078.47` | 2026-10-20 | `156.0.8078.36` | [`1d17a2e2ee14`](https://chromium.googlesource.com/chromium/src/+/1d17a2e2ee147bb7d6ae2ab6abdb3a2510c17775) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/10/stable-channel-update-for-desktop_02018666648.html) |
| Linux | `156.0.8078.47` | 2026-10-20 | `155.0.8059.84` | [`1d17a2e2ee14`](https://chromium.googlesource.com/chromium/src/+/1d17a2e2ee147bb7d6ae2ab6abdb3a2510c17775) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/10/stable-channel-update-for-desktop_02018666648.html) |
| macOS | `156.0.8078.36` | 2026-10-14 | `156.0.8078.35` | [`5a93aa59e304`](https://chromium.googlesource.com/chromium/src/+/5a93aa59e3043e747eff68659dcf7d20193d160e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `156.0.8078.36` | 2026-10-14 | `156.0.8078.35` | [`5a93aa59e304`](https://chromium.googlesource.com/chromium/src/+/5a93aa59e3043e747eff68659dcf7d20193d160e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `156.0.8078.35` | 2026-10-14 | `156.0.8078.12` | [`4befba4e8237`](https://chromium.googlesource.com/chromium/src/+/4befba4e8237fc6452fe5918001a01235180e6fc) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `156.0.8078.35` | 2026-10-14 | `156.0.8078.12` | [`4befba4e8237`](https://chromium.googlesource.com/chromium/src/+/4befba4e8237fc6452fe5918001a01235180e6fc) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `156.0.8078.12` | 2026-10-07 | `155.0.8059.40` | [`634b046faf21`](https://chromium.googlesource.com/chromium/src/+/634b046faf2137b83af71c87baf362b533af9104) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `156.0.8078.12` | 2026-10-07 | `155.0.8059.40` | [`634b046faf21`](https://chromium.googlesource.com/chromium/src/+/634b046faf2137b83af71c87baf362b533af9104) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
