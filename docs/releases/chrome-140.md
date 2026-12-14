# Chrome 140

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 141 →](chrome-141.md) · [← Chrome 139](chrome-139.md)

**Stable announcement** · [September 2, 2025](https://chromereleases.googleblog.com/2025/09/stable-channel-update-for-desktop.html) · Indexed build `140.0.7339.80`

**Evidence** · Exact Chrome for Testing `140.0.7339.80` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-140.0.7339.80-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/140.0.7339.80/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`670b6f192f4668d2ac2c06bd77ec3e4eeda7d648`](https://chromium.googlesource.com/chromium/src/+/670b6f192f4668d2ac2c06bd77ec3e4eeda7d648).

The WebUI index reports configuration state. Internal debugging pages have a separate master toggle, which was off during the capture. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 140.0.7339.80](../screenshots/builds/chrome-for-testing-140.0.7339.80-macos-arm64.md).

## Changes from the previous release

Compared with [Chrome 139](chrome-139.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 139 | This release |
| --- | --- | --- | --- |
| `chrome://actor-overlay` | Entered this list | — | Disabled |
| `chrome://comments-side-panel.top-chrome` | Entered this list | — | Disabled |
| `chrome://newtab-footer` | State changed | Disabled | Enabled |
| `chrome://watermark` | Entered this list | — | Enabled |
| `chrome://webui-browser` | Entered this list | — | Disabled |

### Changes in Internal Debugging Page URLs

| URL | Observation | Chrome 139 | This release |
| --- | --- | --- | --- |
| `chrome://autofill-ml-internals` | Entered this list | — | Configuration enabled |
| `chrome://color-pipeline-internals` | Entered this list | — | Configuration enabled |
| `chrome://tab-strip-internals` | Entered this list | — | Configuration disabled |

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
| `chrome://newtab-footer` | Enabled |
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
| `chrome://actor-overlay` | Disabled |
| `chrome://comments-side-panel.top-chrome` | Disabled |
| `chrome://history-sync-optin` | Disabled |
| `chrome://newtab` | Disabled |
| `chrome://omnibox-popup.top-chrome` | Disabled |
| `chrome://search-engine-choice` | Disabled |
| `chrome://tab-group-home` | Disabled |
| `chrome://webui-browser` | Disabled |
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
| `chrome://tab-strip-internals` | Configuration disabled |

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

**Indexed build** · `140.0.7339.80`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `140.0.7339.215` | 2025-09-30 | `140.0.7339.214` | [`7c36ddec20ac`](https://chromium.googlesource.com/chromium/src/+/7c36ddec20ace45a7341f6cb8bf94702ae5f46da) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `140.0.7339.210` | 2025-09-30 | `140.0.7339.209` | [`e94a84e11c53`](https://chromium.googlesource.com/chromium/src/+/e94a84e11c533d3723422f76dee4f79d6394dac8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `140.0.7339.214` | 2025-09-25 | `140.0.7339.213` | [`754bf5621705`](https://chromium.googlesource.com/chromium/src/+/754bf56217050dfc97f626926b8dbc6f22b12634) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| macOS | `140.0.7339.213` | 2025-09-25 | `140.0.7339.210` | [`e2e6becc9eb7`](https://chromium.googlesource.com/chromium/src/+/e2e6becc9eb74f73aa250b790c4e42ea9da82089) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/09/stable-channel-update-for-desktop_25.html) |
| macOS | `140.0.7339.210` | 2025-09-25 | `140.0.7339.209` | [`e94a84e11c53`](https://chromium.googlesource.com/chromium/src/+/e94a84e11c533d3723422f76dee4f79d6394dac8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| macOS | `140.0.7339.209` | 2025-09-24 | `140.0.7339.208` | [`8099c7395d2a`](https://chromium.googlesource.com/chromium/src/+/8099c7395d2afd8541efb5e261c6760bcb88d98d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `140.0.7339.209` | 2025-09-24 | `140.0.7339.208` | [`8099c7395d2a`](https://chromium.googlesource.com/chromium/src/+/8099c7395d2afd8541efb5e261c6760bcb88d98d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `140.0.7339.208` | 2025-09-23 | `140.0.7339.207` | [`c759967f1b8c`](https://chromium.googlesource.com/chromium/src/+/c759967f1b8ca5857065acaa4f7b5cdb3a12df7b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `140.0.7339.208` | 2025-09-23 | `140.0.7339.207` | [`c759967f1b8c`](https://chromium.googlesource.com/chromium/src/+/c759967f1b8ca5857065acaa4f7b5cdb3a12df7b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `140.0.7339.207` | 2025-09-23 | `140.0.7339.187` | [`17230b545fd1`](https://chromium.googlesource.com/chromium/src/+/17230b545fd18b35aad49122e5af97a463bc7a9c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/09/stable-channel-update-for-desktop_23.html) |
| Windows | `140.0.7339.207` | 2025-09-23 | `140.0.7339.187` | [`17230b545fd1`](https://chromium.googlesource.com/chromium/src/+/17230b545fd18b35aad49122e5af97a463bc7a9c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/09/stable-channel-update-for-desktop_23.html) |
| Linux | `140.0.7339.207` | 2025-09-23 | `140.0.7339.185` | [`17230b545fd1`](https://chromium.googlesource.com/chromium/src/+/17230b545fd18b35aad49122e5af97a463bc7a9c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/09/stable-channel-update-for-desktop_23.html) |
| macOS | `140.0.7339.187` | 2025-09-23 | `140.0.7339.186` | [`958db5dd03e9`](https://chromium.googlesource.com/chromium/src/+/958db5dd03e94b85a68e51c4b5ad0604db52f6d3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `140.0.7339.187` | 2025-09-23 | `140.0.7339.186` | [`958db5dd03e9`](https://chromium.googlesource.com/chromium/src/+/958db5dd03e94b85a68e51c4b5ad0604db52f6d3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `140.0.7339.186` | 2025-09-17 | `140.0.7339.185` | [`c643dfff61ee`](https://chromium.googlesource.com/chromium/src/+/c643dfff61ee0c447b89c05001216825c74120ff) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `140.0.7339.186` | 2025-09-17 | `140.0.7339.185` | [`c643dfff61ee`](https://chromium.googlesource.com/chromium/src/+/c643dfff61ee0c447b89c05001216825c74120ff) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `140.0.7339.185` | 2025-09-17 | `140.0.7339.134` | [`eeea00e459e8`](https://chromium.googlesource.com/chromium/src/+/eeea00e459e8b6cd69698eda5b236a0d4cb3234d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `140.0.7339.185` | 2025-09-17 | `140.0.7339.129` | [`eeea00e459e8`](https://chromium.googlesource.com/chromium/src/+/eeea00e459e8b6cd69698eda5b236a0d4cb3234d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `140.0.7339.185` | 2025-09-17 | `140.0.7339.127` | [`eeea00e459e8`](https://chromium.googlesource.com/chromium/src/+/eeea00e459e8b6cd69698eda5b236a0d4cb3234d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `140.0.7339.134` | 2025-09-17 | `140.0.7339.133` | [`0c9e977cbf4b`](https://chromium.googlesource.com/chromium/src/+/0c9e977cbf4b53e22caa86e5b7414de777871243) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `140.0.7339.129` | 2025-09-17 | `140.0.7339.128` | [`165358ad4f62`](https://chromium.googlesource.com/chromium/src/+/165358ad4f626762f7024e3e950375c8839965fb) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `140.0.7339.133` | 2025-09-09 | `140.0.7339.132` | [`3927f129b801`](https://chromium.googlesource.com/chromium/src/+/3927f129b801f969d4abdb1458d55174cc062723) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| macOS | `140.0.7339.132` | 2025-09-09 | `140.0.7339.82` | [`b0de6c22a855`](https://chromium.googlesource.com/chromium/src/+/b0de6c22a8553d0b423000acc8f87edd7e003f72) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/09/stable-channel-update-for-desktop_9.html) |
| Windows | `140.0.7339.128` | 2025-09-09 | `140.0.7339.127` | [`36aa3351631d`](https://chromium.googlesource.com/chromium/src/+/36aa3351631d175ee5346a1aaf74ef5d49abe308) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Windows | `140.0.7339.127` | 2025-09-09 | `140.0.7339.82` | [`9412745860d8`](https://chromium.googlesource.com/chromium/src/+/9412745860d8c3dfed9cf38f5daa943b163f8c69) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/09/stable-channel-update-for-desktop_9.html) |
| Linux | `140.0.7339.127` | 2025-09-09 | `140.0.7339.80` | [`9412745860d8`](https://chromium.googlesource.com/chromium/src/+/9412745860d8c3dfed9cf38f5daa943b163f8c69) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/09/stable-channel-update-for-desktop_9.html) |
| macOS | `140.0.7339.82` | 2025-09-09 | `140.0.7339.81` | [`bc93617e21c3`](https://chromium.googlesource.com/chromium/src/+/bc93617e21c39ed4afa6ce1c08554e5aa76d132d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `140.0.7339.82` | 2025-09-09 | `140.0.7339.81` | [`bc93617e21c3`](https://chromium.googlesource.com/chromium/src/+/bc93617e21c39ed4afa6ce1c08554e5aa76d132d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `140.0.7339.81` | 2025-09-02 | `140.0.7339.80` | [`5d06bd44ba3e`](https://chromium.googlesource.com/chromium/src/+/5d06bd44ba3e161396991fdc71da46f046172c17) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/09/stable-channel-update-for-desktop.html) |
| Windows | `140.0.7339.81` | 2025-09-02 | `140.0.7339.80` | [`5d06bd44ba3e`](https://chromium.googlesource.com/chromium/src/+/5d06bd44ba3e161396991fdc71da46f046172c17) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/09/stable-channel-update-for-desktop.html) |
| macOS | `140.0.7339.80` | 2025-09-02 | `140.0.7339.41` | [`670b6f192f46`](https://chromium.googlesource.com/chromium/src/+/670b6f192f4668d2ac2c06bd77ec3e4eeda7d648) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/09/stable-channel-update-for-desktop.html) |
| Windows | `140.0.7339.80` | 2025-09-02 | `140.0.7339.41` | [`670b6f192f46`](https://chromium.googlesource.com/chromium/src/+/670b6f192f4668d2ac2c06bd77ec3e4eeda7d648) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/09/stable-channel-update-for-desktop.html) |
| Linux | `140.0.7339.80` | 2025-09-02 | `139.0.7258.154` | [`670b6f192f46`](https://chromium.googlesource.com/chromium/src/+/670b6f192f4668d2ac2c06bd77ec3e4eeda7d648) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2025/09/stable-channel-update-for-desktop.html) |
| macOS | `140.0.7339.41` | 2025-08-27 | `139.0.7258.156` | [`ad7a45a75341`](https://chromium.googlesource.com/chromium/src/+/ad7a45a75341bd4b1918ad98336e3ec6731363ec) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `140.0.7339.41` | 2025-08-27 | `139.0.7258.156` | [`ad7a45a75341`](https://chromium.googlesource.com/chromium/src/+/ad7a45a75341bd4b1918ad98336e3ec6731363ec) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
