# Chrome internal menu history

[Release archive](README.md) · [URL history](urls/README.md) · [Visual changes](screenshots/visual-changes.md) · [Current guide](../README.md)

## The About handler and the URL index

- Chrome 4 and 5 handled internal addresses such as `about:memory`,
  `about:histograms`, and `about:version` through the About response
  dispatcher. [Chrome 4 source inventory](releases/chrome-4.md#historical-about-handler-routes).
- Chrome 6's source lists an `about:about` index. Chrome 8 includes
  `about:flags` in that index. The Chrome 14 source inventories
  `chrome://chrome-urls` and `chrome://flags` and lists debugging commands
  in a separate section. [Chrome 6](releases/chrome-6.md#about-index-paths),
  [Chrome 8](releases/chrome-8.md#about-index-paths),
  [Chrome 14](releases/chrome-14.md#url-inventory).
- Chrome 134 displayed the legacy list in the macOS capture. Chrome 135
  displayed the WebUI index with a dedicated internal debugging group. Pages
  including `chrome://discards` and `chrome://safe-browsing` moved out of
  the main list into that group. [Chrome 135 comparison](releases/chrome-135.md#changes-from-the-previous-release),
  [Chromium change, December 2, 2024](https://chromium.googlesource.com/chromium/src/+/95a86886c516b9929190a2bd829b112e369afe29).

## Networking and plug-ins

- The source lists `about:net-internals` in Chrome 6 and
  `chrome://net-internals` in Chrome 14. The source includes
  `chrome://net-export` by Chrome 26. The Chrome 70 source includes the
  built-in NetLog Events viewer. Chrome 71's Events panel directs readers
  to `chrome://net-export` for capture and the external viewer for
  analysis. `chrome://net-internals` retains tools such as DNS and domain
  security policy inspection.
  [Events viewer screenshots](screenshots/visual-changes.md#network-internals-moves-event-viewing-to-a-separate-tool),
  [Chrome 26](releases/chrome-26.md#chrome-url-index-hosts),
  [Chrome 70 Events panel source](https://chromium.googlesource.com/chromium/src/+/refs/tags/70.0.3538.67/chrome/browser/resources/net_internals/events_view.html),
  [Chrome 71 Events panel source](https://chromium.googlesource.com/chromium/src/+/refs/tags/71.0.3578.80/chrome/browser/resources/net_internals/events_view.html),
  [Viewer removal commit, September 21, 2018](https://chromium.googlesource.com/chromium/src/+/6d4874c7df2f10eec4c4dbe7d65ec6416b3eb14d).
- `chrome://plugins` appears in the Chrome 56 source list under a desktop
  build condition and leaves the list in Chrome 57.
  [Chrome 57 comparison](releases/chrome-57.md#changes-from-the-previous-release),
  [Chromium 56 source](https://chromium.googlesource.com/chromium/src/+/refs/tags/56.0.2924.76/chrome/common/url_constants.cc).

## Recent retirements, renames, and gates

The dates in the Chromium column identify source commits. Follow the linked
Chrome versions for the corresponding Stable announcements and captured builds.

| What changed | Archive evidence | Chromium evidence |
| --- | --- | --- |
| The experimental Private AI diagnostic changed from `chrome://legion-internals` to `chrome://private-ai-internals`. | [Chrome 146 → 147](releases/chrome-147.md#changes-from-the-previous-release) | [Rename, February 26, 2026](https://chromium.googlesource.com/chromium/src/+/302fb77ae999a6cc3fa256d88d005f55402852bb) |
| Chromium retired the Privacy Sandbox overview, then removed the Topics, Attribution Reporting, and Private Aggregation diagnostics. | [Chrome 150 → 151](releases/chrome-151.md#changes-from-the-previous-release) · [Chrome 151 → 152](releases/chrome-152.md#changes-from-the-previous-release) | [Overview, June 9, 2026](https://chromium.googlesource.com/chromium/src/+/cd4f2ebcd9198ca2dbbd799906b4706b23a46424) · [Topics, July 21, 2026](https://chromium.googlesource.com/chromium/src/+/a99ca4de8389ef68b9c8acd247517c4fa659738a) · [Attribution, July 14, 2026](https://chromium.googlesource.com/chromium/src/+/de212a08955ad79b0d64edfb9cb2edf6ad5428d0) · [Private Aggregation, July 16, 2026](https://chromium.googlesource.com/chromium/src/+/063a5015ed40740a35d8bc1d726eaeaf86f74247) |
| The personal context notice and diagnostics left the captured index. | [Chrome 152 → 153](releases/chrome-153.md#changes-from-the-previous-release) | [Notice, July 30, 2026](https://chromium.googlesource.com/chromium/src/+/c7d83e95379913d05e8ca54c899bf728ae193144) · [Diagnostics, August 4, 2026](https://chromium.googlesource.com/chromium/src/+/6e9684ef2b63a6073ba4a94b0d741e617f5fc006) |
| The old heap profiling UI and content annotation diagnostics were removed. | [Chrome 153 → 154](releases/chrome-154.md#changes-from-the-previous-release) | [Heap profiler, August 29, 2026](https://chromium.googlesource.com/chromium/src/+/a96d6bdf29f85803872faee47f723d7ff48bda58) · [Content annotation, August 19, 2026](https://chromium.googlesource.com/chromium/src/+/b097414df3afcaab1a7a24a3c3768a568b050f34) |
| `chrome://chrome-finds-internals` left the macOS index. Chrome 158 source still registers it under an Android build guard. | [Chrome 154 → 155](releases/chrome-155.md#changes-from-the-previous-release) | [Android registration](https://chromium.googlesource.com/chromium/src/+/refs/tags/158.0.8127.36/chrome/browser/ui/webui/chrome_web_ui_configs.cc#353) |
| The Omnibox diagnostic was renamed to `chrome://omnibox-internals`. The older address redirects to it. | [Chrome 156 → 157](releases/chrome-157.md#changes-from-the-previous-release) | [Rename and redirect, October 2, 2026](https://chromium.googlesource.com/chromium/src/+/dc45e295ff43587775c85e7183c509f47e662bfc) |
| The Isolated Web App developer tool went from disabled to enabled in the macOS capture. App installation and updates still require IWA developer mode. | [Chrome 156 → 157](releases/chrome-157.md#changes-from-the-previous-release) | [Chrome 157 tool documentation](https://chromium.googlesource.com/chromium/src/+/refs/tags/157.0.8103.38/chrome/browser/ui/webui/iwa_dev/README.md) |
| The regular list still had 127 entries. `chrome://craft` appeared disabled and `chrome://sync-confirmation` left the list. | [Chrome 158 → 159](releases/chrome-159.md#changes-from-the-previous-release) · [Screenshots](screenshots/visual-changes.md#craft-appears-in-the-url-index) | [Craft registration](https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/chrome/browser/ui/webui/chrome_web_ui_configs.cc#377) · [Previous sync dialog](https://chromium.googlesource.com/chromium/src/+/refs/tags/158.0.8127.36/chrome/browser/ui/webui/chrome_web_ui_configs.cc#413) |
