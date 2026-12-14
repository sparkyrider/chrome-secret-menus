# Chrome 144

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 145 →](chrome-145.md) · [← Chrome 143](chrome-143.md)

**Stable announcement** · [January 13, 2026](https://chromereleases.googleblog.com/2026/01/stable-channel-update-for-desktop_13.html) · Indexed build `144.0.7559.59`

**Evidence** · Exact Chrome for Testing `144.0.7559.59` · macOS arm64 · Verified November 23, 2026 · [Snapshot JSON](../../data/chrome-144.0.7559.59-macos-arm64.json) · [Official test binary](https://storage.googleapis.com/chrome-for-testing-public/144.0.7559.59/mac-arm64/chrome-mac-arm64.zip).

**Chromium revision** · [`cd1d73dd77daadf4581dc29ca73482fc241e079d`](https://chromium.googlesource.com/chromium/src/+/cd1d73dd77daadf4581dc29ca73482fc241e079d).

The WebUI index reports configuration state. Internal debugging pages have a separate master toggle, which was off during the capture. Capture results can vary with the build, profile, flags, policy and feature configuration.

[Screenshots from Chrome for Testing 144.0.7559.59](../screenshots/builds/chrome-for-testing-144.0.7559.59-macos-arm64.md).

## Changes from the previous release

Compared with [Chrome 143](chrome-143.md). Entries describe what each captured or source-defined list contains.

### Changes in Chrome URL index hosts

| URL | Observation | Chrome 143 | This release |
| --- | --- | --- | --- |
| `chrome://privacy-sandbox-base-dialog` | Left this list | Enabled | — |
| `chrome://updater` | Entered this list | — | Enabled |

### Changes in Internal Debugging Page URLs

| URL | Observation | Chrome 143 | This release |
| --- | --- | --- | --- |
| `chrome://legion-internals` | Entered this list | — | Configuration disabled |
| `chrome://regional-capabilities-internals` | Entered this list | — | Configuration enabled |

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
| `chrome://translate-internals` | Enabled |
| `chrome://updater` | Enabled |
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
| `chrome://contextual-tasks` | Disabled |
| `chrome://newtab` | Disabled |
| `chrome://omnibox-popup.top-chrome` | Disabled |
| `chrome://reload-button.top-chrome` | Disabled |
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
| `chrome://regional-capabilities-internals` | Configuration enabled |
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
| `chrome://legion-internals` | Configuration disabled |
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

**Indexed build** · `144.0.7559.59`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `144.0.7559.135` | 2026-02-13 | `144.0.7559.134` | [`088ac9a61aca`](https://chromium.googlesource.com/chromium/src/+/088ac9a61aca0836d7caed62a750a86edb9d25e8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `144.0.7559.135` | 2026-02-13 | `144.0.7559.134` | [`088ac9a61aca`](https://chromium.googlesource.com/chromium/src/+/088ac9a61aca0836d7caed62a750a86edb9d25e8) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `144.0.7559.134` | 2026-02-04 | `144.0.7559.133` | [`cafd1a37ba19`](https://chromium.googlesource.com/chromium/src/+/cafd1a37ba1924aecbf8af361bc4af71bc1dcbd5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `144.0.7559.134` | 2026-02-04 | `144.0.7559.133` | [`cafd1a37ba19`](https://chromium.googlesource.com/chromium/src/+/cafd1a37ba1924aecbf8af361bc4af71bc1dcbd5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `144.0.7559.133` | 2026-02-03 | `144.0.7559.132` | [`7da823b1d594`](https://chromium.googlesource.com/chromium/src/+/7da823b1d594d1b49797911900e003ec96a8c0e7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `144.0.7559.133` | 2026-02-03 | `144.0.7559.132` | [`7da823b1d594`](https://chromium.googlesource.com/chromium/src/+/7da823b1d594d1b49797911900e003ec96a8c0e7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `144.0.7559.132` | 2026-02-03 | `144.0.7559.112` | [`8990ccf77859`](https://chromium.googlesource.com/chromium/src/+/8990ccf77859863f68a0d18957786bd7cb29ff76) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop.html) |
| Windows | `144.0.7559.132` | 2026-02-03 | `144.0.7559.112` | [`8990ccf77859`](https://chromium.googlesource.com/chromium/src/+/8990ccf77859863f68a0d18957786bd7cb29ff76) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop.html) |
| Linux | `144.0.7559.132` | 2026-02-03 | `144.0.7559.109` | [`8990ccf77859`](https://chromium.googlesource.com/chromium/src/+/8990ccf77859863f68a0d18957786bd7cb29ff76) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop.html) |
| macOS | `144.0.7559.112` | 2026-02-03 | `144.0.7559.111` | [`a33c3578c4b9`](https://chromium.googlesource.com/chromium/src/+/a33c3578c4b9d84ba52bbffce2bdf6a08d6d0781) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `144.0.7559.112` | 2026-02-03 | `144.0.7559.111` | [`a33c3578c4b9`](https://chromium.googlesource.com/chromium/src/+/a33c3578c4b9d84ba52bbffce2bdf6a08d6d0781) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `144.0.7559.111` | 2026-01-28 | `144.0.7559.110` | [`88ee190639a0`](https://chromium.googlesource.com/chromium/src/+/88ee190639a06bc888745494fb18032b39a47509) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `144.0.7559.111` | 2026-01-28 | `144.0.7559.110` | [`88ee190639a0`](https://chromium.googlesource.com/chromium/src/+/88ee190639a06bc888745494fb18032b39a47509) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `144.0.7559.110` | 2026-01-27 | `144.0.7559.109` | [`cfecec24a8e1`](https://chromium.googlesource.com/chromium/src/+/cfecec24a8e1b3d5f3b58e52f11d1327ac1534c0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `144.0.7559.110` | 2026-01-27 | `144.0.7559.109` | [`cfecec24a8e1`](https://chromium.googlesource.com/chromium/src/+/cfecec24a8e1b3d5f3b58e52f11d1327ac1534c0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `144.0.7559.109` | 2026-01-27 | `144.0.7559.98` | [`6a8d5e49388f`](https://chromium.googlesource.com/chromium/src/+/6a8d5e49388fcc8a7d56d2a275e4ef424eb10960) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/01/stable-channel-update-for-desktop_27.html) |
| Windows | `144.0.7559.109` | 2026-01-27 | `144.0.7559.98` | [`6a8d5e49388f`](https://chromium.googlesource.com/chromium/src/+/6a8d5e49388fcc8a7d56d2a275e4ef424eb10960) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/01/stable-channel-update-for-desktop_27.html) |
| Linux | `144.0.7559.109` | 2026-01-27 | `144.0.7559.96` | [`6a8d5e49388f`](https://chromium.googlesource.com/chromium/src/+/6a8d5e49388fcc8a7d56d2a275e4ef424eb10960) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/01/stable-channel-update-for-desktop_27.html) |
| macOS | `144.0.7559.98` | 2026-01-27 | `144.0.7559.97` | [`2e9005764e56`](https://chromium.googlesource.com/chromium/src/+/2e9005764e56bf52be782b82b379a009e21007b7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `144.0.7559.98` | 2026-01-27 | `144.0.7559.97` | [`2e9005764e56`](https://chromium.googlesource.com/chromium/src/+/2e9005764e56bf52be782b82b379a009e21007b7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `144.0.7559.97` | 2026-01-20 | `144.0.7559.96` | [`80be69ef794b`](https://chromium.googlesource.com/chromium/src/+/80be69ef794ba862ff256b0b23f051cbbc32e1ed) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `144.0.7559.97` | 2026-01-20 | `144.0.7559.96` | [`80be69ef794b`](https://chromium.googlesource.com/chromium/src/+/80be69ef794ba862ff256b0b23f051cbbc32e1ed) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `144.0.7559.96` | 2026-01-20 | `144.0.7559.61` | [`d7b80622cfab`](https://chromium.googlesource.com/chromium/src/+/d7b80622cfab91c265741194e7942eefd2d21811) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/01/stable-channel-update-for-desktop_20.html) |
| Windows | `144.0.7559.96` | 2026-01-20 | `144.0.7559.61` | [`d7b80622cfab`](https://chromium.googlesource.com/chromium/src/+/d7b80622cfab91c265741194e7942eefd2d21811) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/01/stable-channel-update-for-desktop_20.html) |
| Linux | `144.0.7559.96` | 2026-01-20 | `144.0.7559.59` | [`d7b80622cfab`](https://chromium.googlesource.com/chromium/src/+/d7b80622cfab91c265741194e7942eefd2d21811) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2026/01/stable-channel-update-for-desktop_20.html) |
| macOS | `144.0.7559.61` | 2026-01-20 | `144.0.7559.60` | [`bbd41d5b7fd7`](https://chromium.googlesource.com/chromium/src/+/bbd41d5b7fd74d6b25c2d1ff4f1f823c1b4c16a3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `144.0.7559.61` | 2026-01-20 | `144.0.7559.60` | [`bbd41d5b7fd7`](https://chromium.googlesource.com/chromium/src/+/bbd41d5b7fd74d6b25c2d1ff4f1f823c1b4c16a3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| Linux | `144.0.7559.59` | 2026-01-14 | `143.0.7499.192` | [`cd1d73dd77da`](https://chromium.googlesource.com/chromium/src/+/cd1d73dd77daadf4581dc29ca73482fc241e079d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `144.0.7559.60` | 2026-01-13 | `144.0.7559.59` | [`c5d4451293ea`](https://chromium.googlesource.com/chromium/src/+/c5d4451293ea59cb2ec4fc2400edaf21ec126113) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `144.0.7559.60` | 2026-01-13 | `144.0.7559.59` | [`c5d4451293ea`](https://chromium.googlesource.com/chromium/src/+/c5d4451293ea59cb2ec4fc2400edaf21ec126113) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
| macOS | `144.0.7559.59` | 2026-01-07 | `143.0.7499.194` | [`cd1d73dd77da`](https://chromium.googlesource.com/chromium/src/+/cd1d73dd77daadf4581dc29ca73482fc241e079d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `144.0.7559.59` | 2026-01-07 | `143.0.7499.194` | [`cd1d73dd77da`](https://chromium.googlesource.com/chromium/src/+/cd1d73dd77daadf4581dc29ca73482fc241e079d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&num=1000) |
