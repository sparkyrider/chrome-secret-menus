# Chrome Secret Menus

[![GitHub stars](https://img.shields.io/github/stars/sparkyrider/chrome-secret-menus?style=social)](https://github.com/sparkyrider/chrome-secret-menus)
[![GitHub forks](https://img.shields.io/github/forks/sparkyrider/chrome-secret-menus?style=social)](https://github.com/sparkyrider/chrome-secret-menus/network/members)
[![License](https://img.shields.io/github/license/sparkyrider/chrome-secret-menus)](LICENSE)
[![Latest guide release](https://img.shields.io/github/v/release/sparkyrider/chrome-secret-menus?label=guide%20release)](https://github.com/sparkyrider/chrome-secret-menus/releases/latest)

Paste `chrome://chrome-urls` into Google Chrome's address bar to see its hidden
menus. `chrome://about` opens the same list. This guide explains which pages
help you check settings, troubleshoot a problem, or inspect how Chrome works.

Created and maintained by [@sparkyrider](https://github.com/sparkyrider) · [Search this guide](https://sparkyrider.github.io/chrome-secret-menus/) · [About the project](docs/about.md)

> **Verified December 14, 2026 · Chrome 159 Stable.**
> Announced December 8, 2026. Tested on macOS arm64. [Latest changes](#latest-changes) · [Release archive](docs/README.md)
>
> **127 Chrome URLs** · **41 internal debugging entries** · **34 debug commands**

## Updated Master List

Use **Ctrl+F** or **⌘F** to find an address. Check its [status](#status-terms) before opening it.

[Browse by Version](#browse-chrome-secret-menus-by-version) · [Diagnostics by area](#current-diagnostic-pages-by-area) · [Other registered pages](#other-registered-pages-and-embedded-menus) · [Internal debugging](#complete-internal-debugging-url-set) · [Aliases](#special-routes-aliases-and-embedded-surfaces) · [Retired URLs](#removed-renamed-and-easily-misunderstood-pages) · [Debug commands and warnings](#command-urls-for-debug) · [Find an answer](#find-an-answer)

> [!CAUTION]
> Internal pages can expose account details, browsing history, local paths,
> tokens, policies and device data. Redact screenshots and exports before
> sharing. Never try debug commands in a normal browsing session.

### High-value menus

| URL | Status | What it is for |
| --- | --- | --- |
| `chrome://chrome-urls` | Available | The installation's dynamically generated master list. [History](docs/urls/chrome-urls.md) · [Guide](docs/guides/chrome-urls.md) |
| `chrome://version` | Available | Version, revision, OS, user agent, executable/profile paths, and command line. [History](docs/urls/version.md) · [Guide](docs/guides/version.md) |
| `chrome://settings` | Available | Main settings UI. [History](docs/urls/settings.md) · [Guide](docs/guides/site-permissions.md) |
| `chrome://settings/help` | Available | About Chrome. Shows the installed version and, in regular Google Chrome, checks for updates. |
| `chrome://settings/performance` | Available | Memory Saver, Energy Saver, performance alerts, and site exceptions, subject to device support and policy. |
| `chrome://settings/content` | Available | View and change site permissions. Use `chrome://settings/content/all` to look up one site's permissions and stored data. |
| `chrome://flags` | Available | Temporary experiments. Flags change or disappear without notice and are not production configuration. [History](docs/urls/flags.md) · [Guide](docs/guides/flags.md) |
| `chrome://components` | Available | Installed component versions and update controls. |
| `chrome://policy` | Available | Loaded enterprise policies, their sources, scope, and status. [History](docs/urls/policy.md) · [Guide](docs/guides/policy.md) |
| `chrome://management` | Available | Whether Chrome/profile is managed and which management capabilities are active. [History](docs/urls/management.md) · [Guide](docs/guides/policy.md) |
| `chrome://system` | Available | Browser and operating-system diagnostic data. |
| `chrome://support-tool` | Feature/profile | Guided collection of selected diagnostic data for support cases. Review and redact any export. |
| `chrome://crashes` | Available | Local crash records; upload information depends on crash-reporting settings. [History](docs/urls/crashes.md) · [Guide](docs/guides/tabs.md) |
| `chrome://gpu` | Available | Graphics feature status, driver information, workarounds, and diagnostics. [History](docs/urls/gpu.md) · [Guide](docs/guides/gpu.md) |
| `chrome://traces` | Available | Current Local Traces UI for scenarios, reports, and trace recording. |
| `chrome://net-export` | Available | Capture a NetLog for later analysis. Captures can contain sensitive browsing data. [History](docs/urls/net-export.md) · [Guide](docs/guides/network.md) |
| `chrome://webrtc-internals` | Available | Live WebRTC peer-connection, media, and `getUserMedia` diagnostics. |
| `chrome://media-internals` | Available | Media pipeline players, events, properties, and errors. [History](docs/urls/media-internals.md) · [Guide](docs/guides/gpu.md) |
| `chrome://inspect` | Available | Inspect pages, extensions, workers, and configured remote targets. |
| `chrome://extensions` | Available | Extension management UI. |
| `chrome://extensions-internals` | Available | Extension registry and service diagnostics. |
| `chrome://certificate-manager` | Available | Certificate management backed by Chrome's certificate stack and platform integration. |
| `chrome://password-manager` | Available | Password Manager UI. |
| `chrome://sync-internals` | Available | Sync transport, data types, events, and errors. |
| `chrome://autofill-internals` | Available | Autofill event log and form-filling diagnostics. |
| `chrome://serviceworker-internals` | Available | Service-worker registrations and state. |
| `chrome://web-app-internals` | Available | Installed web-app/PWA configuration and diagnostics. |
| `chrome://dino` | Available | The offline T-Rex game. |

## Current diagnostic pages by area

### Browser, profiles, metrics, and policy

| URL | Status | What it is for |
| --- | --- | --- |
| `chrome://accessibility` | Available | Inspect accessibility trees, active assistive technology, and Chrome's accessibility mode. |
| `chrome://app-service-internals` | Available | Inspect App Service registrations and publishers. The results depend on the OS and installed apps. |
| `chrome://connectors-internals` | Available | Inspect enterprise connector status, including Device Trust and managed client certificates. |
| `chrome://credits` | Available | Open-source notices and licenses. |
| `chrome://device-log` | Available | Events from Bluetooth, USB, networking, and other device subsystems. |
| `chrome://histograms` | Available | In-memory UMA histogram samples. |
| `chrome://metrics-internals` | Available | Metrics-service state and logs. |
| `chrome://prefs-internals` | Available | Effective preference values and stores. Treat the output as sensitive. |
| `chrome://process-internals` | Available | Site-isolation and process-model diagnostics. |
| `chrome://profile-internals` | Internal toggle | Profile attributes and state. It appears in both URL lists, but opening it with debugging turned off displays Chrome's disabled-pages notice. |
| `chrome://signin-internals` | Available | Sign-in, account, token, and identity diagnostics. |
| `chrome://updater` | Available | Chrome updater state on supported desktop installations. |
| `chrome://user-actions` | Internal toggle | Live user-action metric names. |
| `chrome://ukm` | Internal toggle | URL-keyed metrics state and recorded entries. |

### Performance, storage, and rendering

| URL | Status | What it is for |
| --- | --- | --- |
| `chrome://blob-internals` | Available | Active blob objects and backing storage. |
| `chrome://discards` | Internal toggle | Tab lifecycle and manual discard controls. [See the Chrome 159 capture warning](docs/guides/tabs.md). [History](docs/urls/discards.md) |
| `chrome://indexeddb-internals` | Available | IndexedDB origins, paths, and metadata. |
| `chrome://quota-internals` | Available | Storage quota usage and buckets by origin. |
| `chrome://tracing` | Internal toggle | Low-level tracing UI; separate from the newer Local Traces page. |
| `chrome://traces-internals` | Legacy alias | Temporary compatibility alias for `chrome://traces`. |
| `chrome://webnn-internals` | Available | Inspect active WebNN contexts and recorded machine-learning graphs. |

### Network, media, and hardware

| URL | Status | What it is for |
| --- | --- | --- |
| `chrome://bluetooth-internals` | Available | Bluetooth adapters, devices, services, and GATT inspection. |
| `chrome://gcm-internals` | Available | Chrome messaging/registration diagnostics used by push and extensions. The historical GCM name remains in Chrome source. |
| `chrome://media-engagement` | Available | Per-origin media engagement scores used by browser heuristics. |
| `chrome://net-internals` | Partially legacy | Proxy, DNS, sockets, HSTS/domain-security policy, shared-dictionary, and utility tools remain. The old live Events/NetLog viewer was removed; use `chrome://net-export`. [History](docs/urls/net-internals.md) · [Guide](docs/guides/network.md) |
| `chrome://predictors` | Available | Navigation, preconnect, and resource-prediction state. |
| `chrome://site-engagement` | Available | Per-origin site engagement scores. |
| `chrome://translate-internals` | Available | Translate decisions, events, language state, and errors. |
| `chrome://usb-internals` | Available | USB devices, descriptors, permissions, and testing controls. |

### Apps, accounts, and content

| URL | Status | What it is for |
| --- | --- | --- |
| `chrome://apps` | Available | Chrome's app home for installed web apps and, where applicable, legacy Chrome Apps. The page itself is not obsolete. |
| `chrome://app-settings` | Flow/embedded | Per-app settings surface, normally opened with an app identifier. |
| `chrome://bookmarks` | Available | Bookmark Manager. |
| `chrome://craft` | Disabled | Listed but disabled in the Chrome 159 capture. Its [Craft feature check](https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/chrome/browser/ui/webui/craft/craft_ui.cc#22) is independent of the debugging switch. [History](docs/urls/craft.md) · [Guide](docs/guides/chrome-urls.md) |
| `chrome://downloads` | Available | Downloads UI. [History](docs/urls/downloads.md) |
| `chrome://history` | Available | Browsing History UI. [History](docs/urls/history.md) |
| `chrome://iwa-dev` | Available / Feature/profile | Isolated Web App Developer Tool. The page opens in a regular profile. Installing or updating development apps requires IWA developer mode. [Chromium's IWA tool documentation](https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/chrome/browser/ui/webui/iwa_dev/README.md). [History](docs/urls/iwa-dev.md) |
| `chrome://ntp-tiles-internals` | Available | See which sites supply the shortcut tiles on the New Tab Page and where Chrome got them. |
| `chrome://password-manager-internals` | Available | Password-manager event diagnostics. Output can be sensitive. |
| `chrome://print` | Platform/build | Print Preview in builds that include it; normally opened as part of a print flow. |
| `chrome://view-cert` | Platform/build / Flow/embedded | Certificate viewer host used from certificate-related UI; direct navigation may be empty or unsupported. |

### AI, ML, suggestions, and experiments

These surfaces are especially volatile. “Available” means the WebUI was
enabled in the clean test build, not that every underlying model or service was
eligible.

| URL | Status | What it is for |
| --- | --- | --- |
| `chrome://on-device-translation-internals` | Available | On-device Translation API language-pack status and install/uninstall controls. |
| `chrome://skills` | Feature/profile | Chrome Skills UI; functionality can depend on account, region, rollout, and feature configuration. |
| `chrome://suggest-internals` | Available | Suggest service configuration, requests, and responses. |
| `chrome://actor-internals` | Internal toggle | Actor/task execution events and trace export for experimental agentic features. |
| `chrome://autofill-ml-internals` | Internal toggle | Autofill machine-learning model diagnostics. |
| `chrome://context-hub` | Internal toggle | Experimental Context Hub diagnostics. |
| `chrome://contextual-cueing-internals` | Internal toggle | Generated contextual cues, decisions, and debug feedback. |
| `chrome://on-device-internals` | Internal toggle | Built-in AI model-service status, model state, and diagnostic tools. |
| `chrome://optimization-guide-internals` | Internal toggle | Optimization Guide hints, models, downloads, and decisions. |
| `chrome://notebooks-internals` | Internal toggle | Shows Notebooks eligibility and feature configuration for the current profile. |
| `chrome://private-ai-internals` | Internal toggle | Private AI service diagnostics; this replaced the former `chrome://legion-internals` name. |
| `chrome://indigo-internals` | Internal toggle | Shows Indigo service status, Gemini in Chrome integration, and loaded prompts. Its configuration was enabled in the test profile. |

## Other registered pages and embedded menus

Chrome lists these entries alongside standalone pages. **Enabled** and
**Disabled** describe the link in the captured index. Many panels and frames
only work when Chrome opens them as part of a specific task.

| URL | Index status | What it is for |
| --- | --- | --- |
| `chrome://actor-overlay` | Enabled | Overlay for browser actions. |
| `chrome://batch-upload` | Enabled | Dialog for moving local browsing data to an account. |
| `chrome://bookmarks-side-panel.top-chrome` | Enabled | Bookmarks side panel. |
| `chrome://browser-switch` | Enabled | Browser switching for managed sites. |
| `chrome://connection-help` | Enabled | Help for connection errors. |
| `chrome://connection-monitoring-detected` | Enabled | Notice about software monitoring the connection. |
| `chrome://constrained-test` | Enabled | Test surface for a browser-owned dialog. |
| `chrome://contextual-tasks` | Enabled | Contextual tasks interface. |
| `chrome://cross-device-signin-qr-bubble` | Enabled | QR code for signing in across devices. |
| `chrome://customize-chrome-side-panel.top-chrome` | Enabled | Customize Chrome side panel. |
| `chrome://debug-webuis-disabled` | Enabled | Notice shown when internal debugging pages are turned off. |
| `chrome://default-browser-modal` | Enabled | Prompt to make Chrome the default browser. |
| `chrome://drive-picker-host` | Enabled | Container for the Google Drive file picker. |
| `chrome://extensions-zero-state` | Enabled | Extensions view when no extensions are present. |
| `chrome://feedback` | Enabled | Send feedback about Chrome. |
| `chrome://glic` | Enabled | Browser interface for Gemini in Chrome. |
| `chrome://glic-experimental-opt-in` | Enabled | Opt-in flow for experimental Gemini features. |
| `chrome://history-clusters-side-panel.top-chrome` | Enabled | Grouped browsing history in a side panel. |
| `chrome://history-side-panel.top-chrome` | Enabled | History side panel. |
| `chrome://history-sync-optin` | Enabled | Prompt to sync browsing history. |
| `chrome://internals` | Enabled | Container for diagnostic routes. Use `chrome://internals/session-service` for session data. |
| `chrome://intro` | Enabled | Welcome screen for profile setup. |
| `chrome://managed-user-profile-notice` | Enabled | Notice about management of a Chrome profile. |
| `chrome://new-tab-page` | Enabled | Chrome’s built-in New Tab Page. |
| `chrome://new-tab-page-third-party` | Enabled | New Tab Page for third-party providers. |
| `chrome://newtab-footer` | Enabled | Footer in the New Tab Page. |
| `chrome://omnibox-everywhere.top-chrome` | Enabled | Browser-owned address bar surface. |
| `chrome://omnibox-popup.top-chrome` | Enabled | Address bar suggestions popup. |
| `chrome://organizer-panel.top-chrome` | Enabled | Chrome’s organizer panel. |
| `chrome://profile-customization` | Enabled | Customize the profile name and appearance. |
| `chrome://profile-picker` | Enabled | Choose or create a Chrome profile. |
| `chrome://read-later.top-chrome` | Enabled | Reading List side panel. |
| `chrome://reset-password` | Enabled | Password reset prompt. |
| `chrome://saved-tab-groups-unsupported` | Enabled | Notice when a saved tab group is unsupported. |
| `chrome://segmentation-internals` | Enabled | Segmentation platform diagnostics. |
| `chrome://shopping-insights-side-panel.top-chrome` | Enabled | Shopping insights side panel. |
| `chrome://signin-dice-web-intercept.top-chrome` | Enabled | Profile prompt triggered by a web sign-in. |
| `chrome://signin-email-confirmation` | Enabled | Confirm the email address for sign-in. |
| `chrome://signin-error` | Enabled | Error details during sign-in. |
| `chrome://signout-confirmation` | Enabled | Confirm signing out. |
| `chrome://tab-search.top-chrome` | Enabled | Tab search panel. |
| `chrome://terms` | Enabled | Chrome terms of service. |
| `chrome://watermark` | Enabled | Enterprise watermark display. |
| `chrome://webui-toolbar.top-chrome` | Enabled | Browser toolbar surface. |
| `chrome-untrusted://data-sharing` | Enabled | Embedded data sharing interface. |
| `chrome-untrusted://drive-picker-host` | Enabled | Embedded Google Drive picker. |
| `chrome-untrusted://glic` | Enabled | Isolated content for Gemini in Chrome. |
| `chrome-untrusted://lens` | Enabled | Embedded Google Lens content. |
| `chrome-untrusted://lens-overlay` | Enabled | Google Lens overlay content. |
| `chrome-untrusted://print` | Enabled | Isolated print preview content. |
| `chrome-untrusted://read-anything-side-panel.top-chrome` | Enabled | Reading mode side panel content. |
| `chrome://access-code-cast` | Disabled | Connect to a Cast device with an access code. |
| `chrome://comments-side-panel.top-chrome` | Disabled | Comments side panel. |
| `chrome://feature-showcase` | Disabled | Feature introduction screen. |
| `chrome://newtab` | Disabled | Special New Tab route. A new tab can work even with this index entry disabled. |
| `chrome://search-engine-choice` | Disabled | Search engine selection screen. |
| `chrome://tab-group-home` | Disabled | Tab group home screen. |
| `chrome://tabs-from-other-devices.top-chrome` | Disabled | Panel for tabs from other devices. |
| `chrome://webui-browser` | Disabled | WebUI browser interface. |
| `chrome://whats-new` | Disabled | What’s New in Chrome. |
| `chrome-untrusted://ai-overlay-dialog` | Disabled | Embedded AI overlay dialog. |
| `chrome-untrusted://compose` | Disabled | Embedded writing assistance interface. |
| `chrome-untrusted://ntp-microsoft-auth` | Disabled | Microsoft authentication frame for the New Tab Page. |

## Complete Internal Debugging URL set

The Chrome 159 macOS capture started with the master toggle off. Turning it on
made 39 of these 41 entries clickable. The two marked “+ feature” still had
an unmet feature check.

| URL | Gate | Purpose |
| --- | --- | --- |
| `chrome://actor-internals` | Internal toggle | Actor/task event diagnostics and trace export. |
| `chrome://autofill-ml-internals` | Internal toggle | Autofill ML diagnostics. |
| `chrome://browser-actuator-internals` | Internal toggle + feature | Browser Actuator diagnostics. Both the actuator and its internal UI have separate feature checks. |
| `chrome://color-pipeline-internals` | Internal toggle | Color-pipeline configuration and experiments. |
| `chrome://commerce-internals` | Internal toggle | Shopping and commerce service state. |
| `chrome://content-settings` | Internal toggle | Inspect Chrome's content-setting rules, patterns, and sources. Use `chrome://settings/content` to change site permissions. [History](docs/urls/content-settings.md) · [Guide](docs/guides/site-permissions.md) |
| `chrome://context-hub` | Internal toggle | Experimental Context Hub diagnostics. |
| `chrome://contextual-cueing-internals` | Internal toggle | Contextual cue generation and feedback. |
| `chrome://critical-actions-internals` | Internal toggle | Inspect recorded critical actions. The page opens even when action logging is inactive. [Chromium's page documentation](https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/chrome/browser/ui/webui/critical_actions/README.md). |
| `chrome://data-sharing-internals` | Internal toggle | Data-sharing and shared-tab-group service state. |
| `chrome://discards` | Internal toggle | Tab lifecycle and discard controls. |
| `chrome://download-internals` | Internal toggle | Download service tasks and state. |
| `chrome://family-link-user-internals` | Internal toggle | Supervised-user and Family Link state. |
| `chrome://history-clusters-internals` | Internal toggle | History clustering/Journeys diagnostics. |
| `chrome://indigo-internals` | Internal toggle | Indigo service status and integration diagnostics. |
| `chrome://infobar-internals` | Internal toggle | Infobar creation and state diagnostics. |
| `chrome://interstitials` | Internal toggle | Test and preview security/warning interstitials. |
| `chrome://local-state` | Internal toggle | Browser-wide Local State preference viewer. |
| `chrome://location-internals` | Internal toggle | Location service state. |
| `chrome://media-router-internals` | Internal toggle | Cast/media-router diagnostics. |
| `chrome://multistep-filter-internals` | Internal toggle + feature | Multi-step filtering diagnostics. |
| `chrome://network-errors` | Internal toggle | Catalog and preview of network error pages. |
| `chrome://notebooks-internals` | Internal toggle | Notebooks eligibility and configuration. |
| `chrome://omnibox-internals` | Internal toggle | Inspect address-bar autocomplete providers, suggestions, and scores. The old `chrome://omnibox` address redirects here. [History](docs/urls/omnibox-internals.md) · [Guide](docs/guides/chrome-urls.md) |
| `chrome://on-device-internals` | Internal toggle | On-device AI model-service diagnostics. |
| `chrome://optimization-guide-internals` | Internal toggle | Hints, model downloads, and optimization decisions. |
| `chrome://page-action-internals` | Internal toggle | Preview address-bar action icons, chips, and their anchored messages. |
| `chrome://private-ai-internals` | Internal toggle | Private AI service diagnostics. |
| `chrome://profile-internals` | Internal toggle | Profile attributes and state. |
| `chrome://regional-capabilities-internals` | Internal toggle | Region-dependent capability state. |
| `chrome://safe-browsing` | Internal toggle | Safe Browsing databases, logs, and diagnostics. |
| `chrome://subresource-filter-internals` | Internal toggle | Subresource-filter rules and activation state. |
| `chrome://tab-strip-internals` | Internal toggle | Tab-strip implementation and state diagnostics. |
| `chrome://tracing` | Internal toggle | Low-level trace recording/viewing UI. |
| `chrome://ukm` | Internal toggle | URL-keyed metrics state. |
| `chrome://unexportable-keys-internals` | Internal toggle | Hardware-backed/unexportable key service state. |
| `chrome://user-actions` | Internal toggle | Live user-action metric events. |
| `chrome://user-education-internals` | Internal toggle | Feature promos, tutorials, and user-education state. |
| `chrome://webrtc-logs` | Internal toggle | Stored WebRTC diagnostic logs. |
| `chrome://webui-gallery` | Internal toggle | Chrome WebUI component gallery. |
| `chrome://webuijserror` | Internal toggle | Intentionally raises a WebUI JavaScript error for testing. |

## Special routes, aliases, and embedded surfaces

| URL | Status | Note |
| --- | --- | --- |
| `chrome://about` | Legacy alias | Alias for `chrome://chrome-urls`. |
| `chrome://help` | Settings route | Opens About Chrome/update UI through Settings. |
| `chrome://internals/session-service` | Available | The implemented Session Service diagnostic page. The bare `chrome://internals` host is registered but is not a general-purpose hub. |
| `chrome://newtab` | Special route | The New Tab Page is selected by Chrome configuration; the runtime registration can appear disabled even though opening a new tab works. |
| `chrome://organizer-panel.top-chrome` | Flow/embedded | Chrome's organizer panel. The host appears in the Stable list as a browser-owned panel. |
| `chrome://traces-internals` | Legacy alias | Compatibility alias for `chrome://traces`. |
| `*.top-chrome` hosts | Flow/embedded | Side panels, toolbar surfaces, bubbles, and other browser-owned UI. |
| `chrome-untrusted://...` hosts | Flow/embedded | Isolated subframes used by trusted Chrome UI. They are captured in the snapshot but generally are not standalone menus. |

## Removed, renamed, and easily misunderstood pages

The guide based on the July 30, 2026 capture listed `chrome://iwa-dev`, `chrome://notebooks-internals`, and
`chrome://organizer-panel.top-chrome` as development-only. All three appear in
Chrome 159 Stable. The table tracks older addresses that changed or often cause
confusion. [Chrome 151 snapshot](data/chrome-151.0.7922.71-macos-arm64.json).

Dates on Chromium changes indicate when the code landed. A change can reach
a Chrome Stable release weeks later. [Compare releases](docs/menu-history.md#recent-retirements-renames-and-gates).

| URL or area | Chrome 159 status | Current guidance |
| --- | --- | --- |
| `chrome://sync-confirmation` | **Removed** | Chrome 158 [registered this sign-in dialog](https://chromium.googlesource.com/chromium/src/+/refs/tags/158.0.8127.36/chrome/browser/ui/webui/chrome_web_ui_configs.cc#413). It left the [Chrome 159 desktop list](docs/releases/chrome-159.md#changes-from-the-previous-release). Use Settings to manage sync. |
| `chrome://omnibox` | **Legacy alias** | Redirects to `chrome://omnibox-internals`, which requires the internal debugging toggle. Paths, queries, and fragments survive the redirect. [Chromium rename, October 2, 2026](https://chromium.googlesource.com/chromium/src/+/dc45e295ff43587775c85e7183c509f47e662bfc). [History](docs/urls/omnibox.md) · [Guide](docs/guides/chrome-urls.md) |
| `chrome://memory-internals` | **Removed** | Chromium retired its old heap-profiling UI. For trace recording, use `chrome://traces`. [Heap-profiler removal, August 29, 2026](https://chromium.googlesource.com/chromium/src/+/a96d6bdf29f85803872faee47f723d7ff48bda58). |
| `chrome://content-annotator-internals` | **Removed** | The content-annotation diagnostic page and its logging backend were deleted. [Chromium removal, August 19, 2026](https://chromium.googlesource.com/chromium/src/+/b097414df3afcaab1a7a24a3c3768a568b050f34). |
| `chrome://personal-context-internals` | **Removed** | Chromium deleted this unused personal-context diagnostic page. [Chromium removal, August 4, 2026](https://chromium.googlesource.com/chromium/src/+/6e9684ef2b63a6073ba4a94b0d741e617f5fc006). |
| `chrome://personal-context-notice`, `chrome://signin-qrcode-bar` | **Removed** | These embedded desktop surfaces were retired. See the [personal-context notice cleanup, July 30, 2026](https://chromium.googlesource.com/chromium/src/+/c7d83e95379913d05e8ca54c899bf728ae193144) and [sign-in QR banner removal, July 7, 2026](https://chromium.googlesource.com/chromium/src/+/9430be7e664e9b20e752cd331fa7bf49d166c914). |
| `chrome://privacy-sandbox-internals` | **Removed** | The page and its subpages were absent from the July 30, 2026 capture. [WebUI removal, June 9, 2026](https://chromium.googlesource.com/chromium/src/+/cd4f2ebcd9198ca2dbbd799906b4706b23a46424). |
| `chrome://topics-internals`, `chrome://attribution-internals`, `chrome://private-aggregation-internals` | **Removed** | The July 30, 2026 snapshot of Chrome 151 still listed these diagnostics. Chromium removed the [Topics, July 21, 2026](https://chromium.googlesource.com/chromium/src/+/a99ca4de8389ef68b9c8acd247517c4fa659738a), [Attribution Reporting, July 14, 2026](https://chromium.googlesource.com/chromium/src/+/de212a08955ad79b0d64edfb9cb2edf6ad5428d0), and [Private Aggregation, July 16, 2026](https://chromium.googlesource.com/chromium/src/+/063a5015ed40740a35d8bc1d726eaeaf86f74247) pages. |
| `chrome://net-internals/#events` | **Live viewer retired** | The Events tab shows a removal notice. Other `net-internals` tabs remain available. [Events viewer removal, September 21, 2018](https://chromium.googlesource.com/chromium/src/+/6d4874c7df2f10eec4c4dbe7d65ec6416b3eb14d). Use `chrome://net-export` to capture a NetLog. |
| `chrome://internals` | **Not a hub** | Use the implemented `chrome://internals/session-service` subpath. |
| `chrome://traces-internals` | **Legacy alias** | Prefer `chrome://traces`; `chrome://tracing` remains a separate internal-debug UI. |
| `chrome://legion-internals` | **Renamed** | Use `chrome://private-ai-internals`. [Chromium rename, February 26, 2026](https://chromium.googlesource.com/chromium/src/+/302fb77ae999a6cc3fa256d88d005f55402852bb). |

`chrome://apps` remains an app-home WebUI. Legacy packaged Chrome Apps have a
separate, phased ChromeOS retirement schedule; see Google's
[Chrome Apps support timeline](https://support.google.com/chrome/a/answer/15950395)
instead of treating the whole page as removed.

## Command URLs for Debug

> [!WARNING]
> The commands below deliberately crash, kill, hang, restart, or apply memory
> pressure to Chrome processes. This repository records the strings for audit
> purposes. It does not test them.

| Commands | Effect |
| --- | --- |
| `chrome://badcastcrash`, `chrome://inducebrowsercrashforrealz`, `chrome://inducebrowserdcheckforrealz` | Force browser-process crash/check paths. |
| `chrome://uithreadhang` | Hang the browser UI thread. |
| `chrome://crash`, `chrome://crash/rust`, `chrome://crashdump`, `chrome://kill` | Crash/kill the current renderer or request a crash dump. |
| `chrome://crash/browser/member-dereference-after-free`, `chrome://crash/browser/heap-overflow`, `chrome://crash/browser/use-after-free`, `chrome://crash/browser/heap-underflow` | Inject specific browser-process memory faults. |
| `chrome://crash/gpu/member-dereference-after-free`, `chrome://crash/gpu/heap-overflow`, `chrome://crash/gpu/use-after-free`, `chrome://crash/gpu/heap-underflow` | Inject specific GPU-process memory faults. |
| `chrome://crash/renderer/member-dereference-after-free`, `chrome://crash/renderer/heap-overflow`, `chrome://crash/renderer/use-after-free`, `chrome://crash/renderer/heap-underflow` | Inject specific renderer-process memory faults. |
| `chrome://hang`, `chrome://shorthang` | Induce renderer hangs. |
| `chrome://gpuclean`, `chrome://gpucrash`, `chrome://gpuhang` | Exercise GPU reset/crash/hang paths. |
| `chrome://memory-exhaust`, `chrome://memory-pressure-critical`, `chrome://memory-pressure-moderate` | Exhaust memory or simulate memory-pressure levels. |
| `chrome://blink-oom`, `chrome://blink-oom/worker`, `chrome://v8-oom` | Out-of-memory diagnostics listed for Blink and V8. |
| `chrome://webuijserror` | Raise a WebUI JavaScript error. |
| `chrome://quit`, `chrome://restart` | Quit or restart the entire browser. |

The command list varies by platform and build. Your installation shows its
own set under **Command URLs for Debug**.

## Find an answer

- [Why is an internal page missing or disabled?](docs/guides/chrome-urls.md)
- [How do I check graphics acceleration and video decoding?](docs/guides/gpu.md)
- [Why do my tabs keep reloading?](docs/guides/tabs.md)
- [Where did the Events viewer in `chrome://net-internals` go?](docs/guides/network.md)
- [Which settings does my organization manage?](docs/guides/policy.md)
- [Where are site permissions and stored data?](docs/guides/site-permissions.md)
- [Which experiments did I change?](docs/guides/flags.md)
- [Which exact version of Chrome am I running?](docs/guides/version.md)

## Browse Chrome Secret Menus by Version

Check `chrome://version` and pick the first number. If you see `159.0.8154.59`,
choose **159** to see the menu list, changes since Chrome 158 and any screenshots.

<!-- BEGIN version index -->

### Recent Chrome releases

[Chrome 159](docs/releases/chrome-159.md) · [Chrome 158](docs/releases/chrome-158.md) · [Chrome 157](docs/releases/chrome-157.md) · [Chrome 156](docs/releases/chrome-156.md) · [Chrome 155](docs/releases/chrome-155.md)

### All Chrome versions

| Range | Chrome version |
| --- | --- |
| 150–159 | [159](docs/releases/chrome-159.md) · [158](docs/releases/chrome-158.md) · [157](docs/releases/chrome-157.md) · [156](docs/releases/chrome-156.md) · [155](docs/releases/chrome-155.md) · [154](docs/releases/chrome-154.md) · [153](docs/releases/chrome-153.md) · [152](docs/releases/chrome-152.md) · [151](docs/releases/chrome-151.md) · [150](docs/releases/chrome-150.md) |
| 140–149 | [149](docs/releases/chrome-149.md) · [148](docs/releases/chrome-148.md) · [147](docs/releases/chrome-147.md) · [146](docs/releases/chrome-146.md) · [145](docs/releases/chrome-145.md) · [144](docs/releases/chrome-144.md) · [143](docs/releases/chrome-143.md) · [142](docs/releases/chrome-142.md) · [141](docs/releases/chrome-141.md) · [140](docs/releases/chrome-140.md) |
| 130–139 | [139](docs/releases/chrome-139.md) · [138](docs/releases/chrome-138.md) · [137](docs/releases/chrome-137.md) · [136](docs/releases/chrome-136.md) · [135](docs/releases/chrome-135.md) · [134](docs/releases/chrome-134.md) · [133](docs/releases/chrome-133.md) · [132](docs/releases/chrome-132.md) · [131](docs/releases/chrome-131.md) · [130](docs/releases/chrome-130.md) |
| 120–129 | [129](docs/releases/chrome-129.md) · [128](docs/releases/chrome-128.md) · [127](docs/releases/chrome-127.md) · [126](docs/releases/chrome-126.md) · [125](docs/releases/chrome-125.md) · [124](docs/releases/chrome-124.md) · [123](docs/releases/chrome-123.md) · [122](docs/releases/chrome-122.md) · [121](docs/releases/chrome-121.md) · [120](docs/releases/chrome-120.md) |
| 110–119 | [119](docs/releases/chrome-119.md) · [118](docs/releases/chrome-118.md) · [117](docs/releases/chrome-117.md) · [116](docs/releases/chrome-116.md) · [115](docs/releases/chrome-115.md) · [114](docs/releases/chrome-114.md) · [113](docs/releases/chrome-113.md) · [112](docs/releases/chrome-112.md) · [111](docs/releases/chrome-111.md) · [110](docs/releases/chrome-110.md) |
| 100–109 | [109](docs/releases/chrome-109.md) · [108](docs/releases/chrome-108.md) · [107](docs/releases/chrome-107.md) · [106](docs/releases/chrome-106.md) · [105](docs/releases/chrome-105.md) · [104](docs/releases/chrome-104.md) · [103](docs/releases/chrome-103.md) · [102](docs/releases/chrome-102.md) · [101](docs/releases/chrome-101.md) · [100](docs/releases/chrome-100.md) |
| 90–99 | [99](docs/releases/chrome-99.md) · [98](docs/releases/chrome-98.md) · [97](docs/releases/chrome-97.md) · [96](docs/releases/chrome-96.md) · [95](docs/releases/chrome-95.md) · [94](docs/releases/chrome-94.md) · [93](docs/releases/chrome-93.md) · [92](docs/releases/chrome-92.md) · [91](docs/releases/chrome-91.md) · [90](docs/releases/chrome-90.md) |
| 80–89 | [89](docs/releases/chrome-89.md) · [88](docs/releases/chrome-88.md) · [87](docs/releases/chrome-87.md) · [86](docs/releases/chrome-86.md) · [85](docs/releases/chrome-85.md) · [84](docs/releases/chrome-84.md) · [83](docs/releases/chrome-83.md) · [82†](docs/releases/chrome-82.md) · [81](docs/releases/chrome-81.md) · [80](docs/releases/chrome-80.md) |
| 70–79 | [79](docs/releases/chrome-79.md) · [78](docs/releases/chrome-78.md) · [77](docs/releases/chrome-77.md) · [76](docs/releases/chrome-76.md) · [75](docs/releases/chrome-75.md) · [74](docs/releases/chrome-74.md) · [73](docs/releases/chrome-73.md) · [72](docs/releases/chrome-72.md) · [71](docs/releases/chrome-71.md) · [70](docs/releases/chrome-70.md) |
| 60–69 | [69](docs/releases/chrome-69.md) · [68](docs/releases/chrome-68.md) · [67](docs/releases/chrome-67.md) · [66](docs/releases/chrome-66.md) · [65](docs/releases/chrome-65.md) · [64](docs/releases/chrome-64.md) · [63](docs/releases/chrome-63.md) · [62](docs/releases/chrome-62.md) · [61](docs/releases/chrome-61.md) · [60](docs/releases/chrome-60.md) |
| 50–59 | [59](docs/releases/chrome-59.md) · [58](docs/releases/chrome-58.md) · [57](docs/releases/chrome-57.md) · [56](docs/releases/chrome-56.md) · [55](docs/releases/chrome-55.md) · [54](docs/releases/chrome-54.md) · [53](docs/releases/chrome-53.md) · [52](docs/releases/chrome-52.md) · [51](docs/releases/chrome-51.md) · [50](docs/releases/chrome-50.md) |
| 40–49 | [49](docs/releases/chrome-49.md) · [48](docs/releases/chrome-48.md) · [47](docs/releases/chrome-47.md) · [46](docs/releases/chrome-46.md) · [45](docs/releases/chrome-45.md) · [44](docs/releases/chrome-44.md) · [43](docs/releases/chrome-43.md) · [42](docs/releases/chrome-42.md) · [41](docs/releases/chrome-41.md) · [40](docs/releases/chrome-40.md) |
| 30–39 | [39](docs/releases/chrome-39.md) · [38](docs/releases/chrome-38.md) · [37](docs/releases/chrome-37.md) · [36](docs/releases/chrome-36.md) · [35](docs/releases/chrome-35.md) · [34](docs/releases/chrome-34.md) · [33](docs/releases/chrome-33.md) · [32](docs/releases/chrome-32.md) · [31](docs/releases/chrome-31.md) · [30](docs/releases/chrome-30.md) |
| 20–29 | [29](docs/releases/chrome-29.md) · [28](docs/releases/chrome-28.md) · [27](docs/releases/chrome-27.md) · [26](docs/releases/chrome-26.md) · [25](docs/releases/chrome-25.md) · [24](docs/releases/chrome-24.md) · [23](docs/releases/chrome-23.md) · [22](docs/releases/chrome-22.md) · [21](docs/releases/chrome-21.md) · [20](docs/releases/chrome-20.md) |
| 10–19 | [19](docs/releases/chrome-19.md) · [18](docs/releases/chrome-18.md) · [17](docs/releases/chrome-17.md) · [16](docs/releases/chrome-16.md) · [15](docs/releases/chrome-15.md) · [14](docs/releases/chrome-14.md) · [13](docs/releases/chrome-13.md) · [12](docs/releases/chrome-12.md) · [11](docs/releases/chrome-11.md) · [10](docs/releases/chrome-10.md) |
| 1–9 | [9](docs/releases/chrome-9.md) · [8](docs/releases/chrome-8.md) · [7](docs/releases/chrome-7.md) · [6](docs/releases/chrome-6.md) · [5](docs/releases/chrome-5.md) · [4](docs/releases/chrome-4.md) · [3](docs/releases/chrome-3.md) · [2](docs/releases/chrome-2.md) · [1](docs/releases/chrome-1.md) |

† Google skipped [Chrome 82](docs/releases/chrome-82.md). The page explains why.

<!-- END version index -->

## Latest changes

- **December 8, 2026** · Google [announced Chrome 159 Stable](https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop_01009249016.html) for Windows and macOS (**159.0.8154.58** and **159.0.8154.59**) and Linux (**159.0.8154.58**).
- **December 9, 2026** · Google [announced Chrome 160 Early Stable](https://chromereleases.googleblog.com/2026/12/early-stable-update-for-desktop_01645175185.html) for a small percentage of Windows and macOS users (**160.0.8195.19** and **160.0.8195.20**).
- **December 14, 2026** · We verified the master list using a fresh **Chrome for Testing 159.0.8154.59** profile on macOS arm64. Check your installed version at `chrome://version`.

Chrome listed **127 Chrome URLs** (114 enabled, 13 disabled), **41 internal debugging
entries** (39 configuration-enabled, 2 disabled), and **34 debug commands**.
[December 14, 2026 snapshot](data/chrome-159.0.8154.59-macos-arm64.json).

**What changed since Chrome 158?** The total stayed at 127. The regular list
gained `chrome://craft` as a disabled entry and lost `chrome://sync-confirmation`.
The internal debugging and command lists matched the previous capture.
The [visual comparisons](docs/screenshots/visual-changes.md) also show changes
to tab settings, third-party cookie guidance, and the Isolated Web App tool.
[Compare the Craft entries](docs/screenshots/visual-changes.md#craft-appears-in-the-url-index) ·
[Chrome 159 inventory and changes](docs/releases/chrome-159.md) ·
[Renamed and retired pages](#removed-renamed-and-easily-misunderstood-pages).

## Browse previous Chrome releases

The [desktop Stable archive](docs/README.md) covers **Chrome 1–159**. It has
one page for each of the 158 shipped milestones plus a note explaining
[why Chrome 82 was skipped](docs/releases/chrome-82.md). Each shipped milestone
has one indexed build. The tables also list known Windows, macOS, and Linux
builds. A build record alone does not mean the browser was run.

- **45 inventories** come from running Chrome for Testing on macOS arm64.
- **112 inventories** come from matching release source. For [Chrome 1](docs/releases/chrome-1.md), only a same-era Chromium revision was available.
- [Screenshot coverage](docs/screenshots/coverage.md) identifies the specific builds and platforms photographed. Archived Chromium images are labeled separately.

Browse the [URL history](docs/urls/README.md) by address or follow
[major menu changes](docs/menu-history.md) across releases.

## See how the pages changed

Start with [what changed between builds](docs/screenshots/visual-changes.md)
for screenshots of new controls, reorganized settings, and diagnostic
panels. The [full timelines](docs/screenshots/README.md) link every capture
to its exact build, product, and platform. The
[visual troubleshooting guides](docs/guides/README.md) connect these screens
to common problems, including graphics acceleration, tab reloads, and site
permissions.

## Start with Chrome's own list

Your browser builds its own list from the platform, profile, policies, and
features it has enabled. Chrome 159 groups entries under three headings.

1. **List of Chrome URLs** includes ordinary settings and diagnostic pages,
   embedded dialogs, side panels, and registered features. Disabled entries
   appear as plain text.
2. **Internal Debugging Page URLs** has an **Enable internal debugging pages**
   button. In a disposable profile, use it to inspect a diagnostic page, then
   disable it when finished. A page with its own unmet feature or profile
   requirement stays unavailable.
3. **Command URLs for Debug** lists commands that can crash, hang, quit, or
   restart Chrome. Chrome shows these as plain text.

### Status terms

| Status | Meaning |
| --- | --- |
| **Disabled** | Listed without a working link in the captured index. |
| **Available** | Enabled in the Chrome 159 macOS capture, or directly verified for a subpage. |
| **Internal toggle** | Requires the master toggle under Internal Debugging Page URLs. |
| **Feature/profile** | Registered, but usefulness or availability depends on a feature, account, region, policy, or profile state. |
| **Platform/build** | Compiled or registered only on certain operating systems or build configurations. |
| **Flow/embedded** | Intended for a Chrome-owned dialog, side panel, setup flow, or embedded frame rather than direct use. |
| **Partially legacy** | The page remains useful, but a major older function has been removed. |
| **Legacy alias** | Still resolves, but another host is canonical. |
| **Removed** | No longer registered in the stated Chrome release. |
| **Upstream only** | Found in the pinned Chromium development source and absent from the Chrome 159 release source. |

## Platform and build differences

The runtime inventories cover macOS arm64. The Chrome 159 source also identifies
pages compiled for other operating systems and builds.

| URL | Where/when |
| --- | --- |
| `chrome://conflicts` | Windows module/conflict diagnostics. |
| `chrome://sandbox` | Windows, Linux, ChromeOS, and Android; not macOS. |
| `chrome://linux-proxy-config` | Linux, ChromeOS, and OpenBSD. |
| `chrome://unexportable-keys-internals` | macOS in Chrome 159. |
| `chrome://chrome-finds-internals` | Chrome 159 registers this diagnostic under its Android build guard. It was also listed in the July 30, 2026 desktop capture. [Registration in Chrome 159](https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/chrome/browser/ui/webui/chrome_web_ui_configs.cc#353). |
| `chrome://webxr-internals` | Builds with WebXR/VR support. |
| `chrome://print`, extension pages, certificate UI | Depend on their corresponding build features. |

Android and ChromeOS have substantial additional host sets. Always use the
device's own master list instead of mechanically replacing `chrome://` in this
desktop inventory.

## Chromium development preview

The [Chromium development revision from December 14, 2026](https://chromium.googlesource.com/chromium/src/+/05a820871ae45f77e447e7a0700cdd3545409c63/chrome/browser/ui/webui/chrome_web_ui_configs.cc#379)
includes the following **upstream only** examples. They are absent from the
Chrome 159 desktop registrations and the tested index.

| Address | What the development source shows |
| --- | --- |
| `chrome://agent-permission-prompt` | [Permission dialog](https://chromium.googlesource.com/chromium/src/+/05a820871ae45f77e447e7a0700cdd3545409c63/chrome/browser/ui/webui/agent_permission_prompt/agent_permission_prompt_ui.h#18) for regular profiles with the Agents feature. |
| `chrome://agents-flyout.top-chrome` | A browser-owned [flyout](https://chromium.googlesource.com/chromium/src/+/05a820871ae45f77e447e7a0700cdd3545409c63/chrome/browser/ui/webui/agents_flyout/agents_flyout_ui.cc#33) that requires an agent service for the profile. |
| `chrome://ttc-internals` | [Internal diagnostics](https://chromium.googlesource.com/chromium/src/+/05a820871ae45f77e447e7a0700cdd3545409c63/chrome/browser/ttc/debug/ttc_internals_ui.h#19) in builds that [enable TTC debug tools](https://chromium.googlesource.com/chromium/src/+/05a820871ae45f77e447e7a0700cdd3545409c63/chrome/browser/ui/webui/chrome_web_ui_configs.cc#493). |

## Edge and Brave

- **Microsoft Edge** lists its pages at `edge://edge-urls`.
- **Brave** lists its pages at `brave://chrome-urls`. [Brave's list implementation](https://github.com/brave/brave-core/blob/89d7419b40e907125dc4713e81cd4af4211beb71/chromium_src/components/webui/chrome_urls/resources/app.html.ts.lit_mangler.ts).

Chromium derivatives add, remove, rename, and gate their own pages. A Chrome
status in this guide must not be treated as an Edge or Brave guarantee.

## Verification and primary sources

Google's release records identify the Stable build. The running browser and
the matching Chromium tag establish which menus it lists.

- [Chrome Releases](https://chromereleases.googleblog.com/),
  [Google's VersionHistory API](https://developer.chrome.com/docs/web-platform/versionhistory/guide),
  and [Chromium Dash](https://chromiumdash.appspot.com/releases?platform=Mac)
  for desktop versions and staged rollouts.
- [Chrome for Testing availability](https://googlechromelabs.github.io/chrome-for-testing/)
  for official versioned test binaries and channel metadata.
- [Chrome 159 release notes](https://chromestatus.com/release-notes/159)
  and [Chrome Enterprise 159 release notes](https://chromeenterprise.google/resources/release-notes/?ver=159)
  for platform changes and enterprise rollout details.
- [Chrome flags documentation](https://developer.chrome.com/docs/web-platform/chrome-flags)
  and [Chrome Help's flags warning](https://support.google.com/chrome/answer/16552482).
- Chrome Help for [checking for updates](https://support.google.com/chrome/answer/95414),
  [performance features](https://support.google.com/chrome/answer/12929150)
  and Chrome for Developers on
  [debugging built-in AI models](https://developer.chrome.com/docs/ai/debug-built-in-model).
- The Chrome 159 [browser registrations](https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/chrome/browser/ui/webui/chrome_web_ui_configs.cc),
  [content registrations](https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/content/browser/webui/content_web_ui_configs.cc),
  [command list](https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/chrome/common/webui_url_constants.cc),
  and [debug URL definitions](https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/third_party/blink/public/common/chrome_debug_urls.h).
- The [list handler](https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/chrome/browser/ui/webui/chrome_urls/chrome_urls_handler.cc)
  and [list UI](https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/components/webui/chrome_urls/resources/app.ts)
  show how Chrome groups entries and applies the master toggle.
- The [Session Service route](https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/chrome/browser/ui/webui/internals/internals_ui.cc),
  [Local Traces alias](https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/content/browser/tracing/traces_internals/traces_internals_ui.h),
  and [network diagnostics](https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/chrome/browser/ui/webui/net_internals/net_internals_ui.cc)
  document the special routes in this guide.

Contributions should include reproducible version, platform, runtime-group, and
source evidence. See [CONTRIBUTING.md](CONTRIBUTING.md).
