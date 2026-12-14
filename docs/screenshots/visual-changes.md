# What changed in Chrome’s internal pages

[Screenshot gallery](README.md) · [Milestone coverage](coverage.md) · [Release archive](../README.md)

These comparisons show visible controls, labels, and diagnostic sections. Crops focus on the changed area, and orange marks point to details that are easy to miss. Each original capture is linked beneath its image. Comparisons use the same product, platform, and debugging state. Graphics status and tab rows describe the capture environment.

## Craft appears in the URL index

Chrome 159 lists `chrome://craft` among the regular URLs. Its own [Craft feature check](https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/chrome/browser/ui/webui/craft/craft_ui.cc#22) controls whether the link works. The internal debugging switch applies to a different section.

| Earlier build [`158.0.8127.36`](builds/chrome-for-testing-158.0.8127.36-macos-arm64.md) | Later build [`159.0.8154.59`](builds/chrome-for-testing-159.0.8154.59-macos-arm64.md) |
| --- | --- |
| ![Chrome URL index in Chrome for Testing 158.0.8127.36](views/craft-appears-in-the-url-index-before.webp) | ![Chrome URL index in Chrome for Testing 159.0.8154.59](views/craft-appears-in-the-url-index-after.webp) |
| *Chrome 158. The list goes directly from `chrome://contextual-tasks` to `chrome://crashes`.* · [Original capture](images/05/0556952506657f06e677e175c85e33057740032d78d231f8bf1e0095d5115814.webp) | *Chrome 159. The new `chrome://craft` row is plain text. The feature was disabled in this profile.* · [Original capture](images/c6/c66786369120b36df8761360901fc008f69239644c28410adabecf4325983068.webp) |

Page timeline · [Chrome URL index](pages/chrome-urls.md)

## Tab controls move in Appearance

If you use Ctrl+Tab to switch between recently used tabs, look below Show tab search button. Chrome 158 already offered this shortcut farther down the page. In our Chrome 159 profile the two tab group settings were absent from Appearance, moving the shortcut higher.

| Earlier build [`158.0.8127.36`](builds/chrome-for-testing-158.0.8127.36-macos-arm64.md) | Later build [`159.0.8154.59`](builds/chrome-for-testing-159.0.8154.59-macos-arm64.md) |
| --- | --- |
| ![Appearance in Chrome for Testing 158.0.8127.36](views/tab-controls-move-in-appearance-before.webp) | ![Appearance in Chrome for Testing 159.0.8154.59](views/tab-controls-move-in-appearance-after.webp) |
| *Chrome 158. Two bookmarks bar options for tab groups follow the tab search switch.* · [Original capture](images/29/290e156dc149ae44e095d7b44e07ddef1e941aaba1ed769f5f2c6fc9c4d97250.webp) | *Chrome 159. The Ctrl+Tab switch now follows the tab search switch, above Side panel position.* · [Original capture](images/dd/dd8a59fa6fa66fbdc4a933c9c85aab7fabe1b74e9089a5c565cc749de65fcafc.webp) |

Page timeline · [Appearance](pages/settings-appearance.md)

## Cookie settings explain Incognito blocking

The expanded Allow third-party cookies option now explains what happens in Incognito. Both profiles had the same option selected. This comparison documents the wording change.

| Earlier build [`158.0.8127.36`](builds/chrome-for-testing-158.0.8127.36-macos-arm64.md) | Later build [`159.0.8154.59`](builds/chrome-for-testing-159.0.8154.59-macos-arm64.md) |
| --- | --- |
| ![Third-party cookies in Chrome for Testing 158.0.8127.36](views/cookie-settings-explain-incognito-blocking-before.webp) | ![Third-party cookies in Chrome for Testing 159.0.8154.59](views/cookie-settings-explain-incognito-blocking-after.webp) |
| *Chrome 158. The expanded option explains how sites use cookies and which features depend on them.* · [Original capture](images/87/87cba955919c6636cf6d505103aa3f62f96c0a41db221ba8da272d050cd1da85.webp) | *Chrome 159. An extra line says that Incognito blocks third-party cookies even when the regular profile allows them.* · [Original capture](images/78/78f2b39169dc100fdcafd20d85b6d39467022600993c418042f5c79359f8697b.webp) |

Page timeline · [Third-party cookies](pages/settings-cookies.md)

## The developer tool gains a Developer mode switch

The Isolated Web App developer page changed how it presents setup. Chrome 159 puts Developer mode in the header. In this fresh profile the switch was unavailable and the page still asked for the Isolated Web Apps flag.

| Earlier build [`158.0.8127.36`](builds/chrome-for-testing-158.0.8127.36-macos-arm64.md) | Later build [`159.0.8154.59`](builds/chrome-for-testing-159.0.8154.59-macos-arm64.md) |
| --- | --- |
| ![Isolated Web App Developer Tool in Chrome for Testing 158.0.8127.36](views/the-developer-tool-gains-a-developer-mode-switch-before.webp) | ![Isolated Web App Developer Tool in Chrome for Testing 159.0.8154.59](views/the-developer-tool-gains-a-developer-mode-switch-after.webp) |
| *Chrome 158. The setup instructions link to two flags, one for Isolated Web Apps and one for Developer Mode.* · [Original capture](images/80/8075f35956d4bb849ea001844fb6f97c27fdb5a4297e791fac76e57006f7d0f8.webp) | *Chrome 159. Developer mode appears as a disabled switch in the top right. The instructions below link to one flag.* · [Original capture](images/d4/d4b6b6893bf833de8564efa9857f633cc234eca5151ddeb7c2fb9e6982bd5d7c.webp) |

Page timeline · [Isolated Web App Developer Tool](pages/iwa-dev.md)

## The Isolated Web App developer tool opens

The Chrome 156 index marks `chrome://iwa-dev` disabled. In Chrome 157 the page opens and lists the two flags needed to use developer tools for Isolated Web Apps.

Earlier evidence in the [Chrome 156 URL inventory](../releases/chrome-156.md#url-inventory). Screenshot from [`157.0.8103.38`](builds/chrome-for-testing-157.0.8103.38-macos-arm64.md).

![Isolated Web App Developer Tool in Chrome for Testing 157.0.8103.38](views/the-isolated-web-app-developer-tool-opens-after.webp)

*Chrome 157. The developer page opens and names the two flags needed to use it.* · [Original capture](images/80/8075f35956d4bb849ea001844fb6f97c27fdb5a4297e791fac76e57006f7d0f8.webp)

Page timeline · [Isolated Web App Developer Tool](pages/iwa-dev.md)

## Discards adds a Memory tab

Chrome 154 shows Discards, Database, and Graph. Chrome 155 adds a Memory tab. Both captures were taken with internal debugging enabled.

| Earlier build [`154.0.8037.57`](builds/chrome-for-testing-154.0.8037.57-macos-arm64.md) | Later build [`155.0.8059.39`](builds/chrome-for-testing-155.0.8059.39-macos-arm64.md) |
| --- | --- |
| ![Tab discards in Chrome for Testing 154.0.8037.57](views/discards-adds-a-memory-tab-before.webp) | ![Tab discards in Chrome for Testing 155.0.8059.39](views/discards-adds-a-memory-tab-after.webp) |
| *Chrome 154. The top bar contains Discards, Database, and Graph.* · [Original capture](images/4b/4b0ab6bf6ea9be38525f3d218c6d3337919d0d0cd985092cef0acf9d6c293bf5.webp) | *Chrome 155. A Memory tab joins the top bar beside Graph.* · [Original capture](images/2d/2d0ef21ed2cf86675c8363826052cc9c6aa1f03f75ea0d96451de9881bf56c81.webp) |

Page timeline · [Tab discards](pages/discards.md)

## Two addresses appear in the debugging index

The Chrome 155 list includes `chrome://browser-actuator-internals` and `chrome://critical-actions-internals`. Compare the lines under the disabled switch in the two builds.

| Earlier build [`154.0.8037.57`](builds/chrome-for-testing-154.0.8037.57-macos-arm64.md) | Later build [`155.0.8059.39`](builds/chrome-for-testing-155.0.8059.39-macos-arm64.md) |
| --- | --- |
| ![The internal debugging list with debugging off in Chrome for Testing 154.0.8037.57](views/two-addresses-appear-in-the-debugging-index-before.webp) | ![The internal debugging list with debugging off in Chrome for Testing 155.0.8059.39](views/two-addresses-appear-in-the-debugging-index-after.webp) |
| *Chrome 154. Chrome Finds Internals follows Autofill ML Internals, and Data Sharing Internals follows Contextual Cueing Internals.* · [Original capture](images/79/790a4f1ed1d5d456f10054fc37235783966f8a2dde2f9d107ae3172a85f5c236.webp) | *Chrome 155. Browser Actuator Internals and Critical Actions Internals appear in the list.* · [Original capture](images/eb/eb47801a2769ac1b43f7f84876461f10246e69290235c68b2c9d055bfd2f8acd.webp) |

Page timeline · [The internal debugging list with debugging off](pages/chrome-urls-debug-off.md)

## Content Settings appears in the debugging index

The Chrome 153 list shows `chrome://content-settings` between Content Annotator Internals and Context Hub. This is the internal rules diagnostic, separate from Site settings.

| Earlier build [`152.0.7977.64`](builds/chrome-for-testing-152.0.7977.64-macos-arm64.md) | Later build [`153.0.8010.36`](builds/chrome-for-testing-153.0.8010.36-macos-arm64.md) |
| --- | --- |
| ![The internal debugging list with debugging off in Chrome for Testing 152.0.7977.64](views/content-settings-appears-in-the-debugging-index-before.webp) | ![The internal debugging list with debugging off in Chrome for Testing 153.0.8010.36](views/content-settings-appears-in-the-debugging-index-after.webp) |
| *Chrome 152. Content Annotator Internals is followed by Context Hub.* · [Original capture](images/58/581279efd11c2345bf776c9936c28656ec8c119edffba05811a1fa01730faf94.webp) | *Chrome 153. The internal Content Settings diagnostic is listed between Content Annotator Internals and Context Hub.* · [Original capture](images/2d/2d59cb3c3c39dca1c02c2db6f5964dadc2f716507d59fe769bc6a91db265be6b.webp) |

Page timeline · [The internal debugging list with debugging off](pages/chrome-urls-debug-off.md)

## NetLog export offers NDJSON

Chrome 151 shows capture modes and a maximum log size. Chrome 152 adds a File Format choice between JSON (Default) and NDJSON.

| Earlier build [`151.0.7922.71`](builds/chrome-for-testing-151.0.7922.71-macos-arm64.md) | Later build [`152.0.7977.64`](builds/chrome-for-testing-152.0.7977.64-macos-arm64.md) |
| --- | --- |
| ![NetLog export in Chrome for Testing 151.0.7922.71](views/netlog-export-offers-ndjson-before.webp) | ![NetLog export in Chrome for Testing 152.0.7977.64](views/netlog-export-offers-ndjson-after.webp) |
| *Chrome 151. The form offers logging modes and a maximum log size.* · [Original capture](images/2a/2a14e4021db3bf3ae0ced291e416681f09e90f1cefb21a75355cebb2db4bb382.webp) | *Chrome 152. File Format lets you choose between JSON and NDJSON.* · [Original capture](images/80/8049f2c1d04c7b2d67147c46db7cf8c684a563f210bafe161f0348d4230f4000.webp) |

Page timeline · [NetLog export](pages/net-export.md)

## Network Internals adds Utilities

The Chrome 149 sidebar adds Utilities below Shared Dictionaries. The Events panel still directs readers to NetLog export.

| Earlier build [`148.0.7778.96`](builds/chrome-for-testing-148.0.7778.96-macos-arm64.md) | Later build [`149.0.7827.53`](builds/chrome-for-testing-149.0.7827.53-macos-arm64.md) |
| --- | --- |
| ![Network Internals in Chrome for Testing 148.0.7778.96](views/network-internals-adds-utilities-before.webp) | ![Network Internals in Chrome for Testing 149.0.7827.53](views/network-internals-adds-utilities-after.webp) |
| *Chrome 148. The navigation ends at Shared Dictionaries.* · [Original capture](images/18/18994eb8257a0ec71cd35c1f021b09c1f0c307a79e505d5d0d67250b335de22c.webp) | *Chrome 149. A Utilities entry appears beneath Shared Dictionaries.* · [Original capture](images/23/2379695b9cae47d498a3dd8401746c4fead9771faaf1ad50ab596406759ffab4.webp) |

Page timeline · [Network Internals](pages/net-internals.md)

## The GPU report lists TreesInViz

A TreesInViz line appears in Graphics Feature Status in the Chrome 138 capture. Its displayed status describes the test machine.

| Earlier build [`137.0.7151.55`](builds/chrome-for-testing-137.0.7151.55-macos-arm64.md) | Later build [`138.0.7204.49`](builds/chrome-for-testing-138.0.7204.49-macos-arm64.md) |
| --- | --- |
| ![GPU Internals in Chrome for Testing 137.0.7151.55](views/the-gpu-report-lists-treesinviz-before.webp) | ![GPU Internals in Chrome for Testing 138.0.7204.49](views/the-gpu-report-lists-treesinviz-after.webp) |
| *Chrome 137. Graphics Feature Status lists Skia Graphite, followed by video acceleration rows.* · [Original capture](images/76/765aaae90dc2d37c9349bb2a044b43793692e7d8a6378d93d00fa0cf3ece0d93.webp) | *Chrome 138. Graphics Feature Status includes a TreesInViz row, shown as Disabled on the test machine.* · [Original capture](images/54/548dda2ffe193cd571bb4cefe2003497f42b49fa7d125c5a0296c958babd5af8.webp) |

Page timeline · [GPU Internals](pages/gpu.md)

## The URL index adds an internal debugging switch

The Chrome 134 inventory lists `chrome://discards` with regular WebUI pages. In Chrome 135 it appears as plain text in the separate Internal Debugging Page URLs section until the switch is enabled.

Earlier evidence in the [Chrome 134 URL inventory](../releases/chrome-134.md#url-inventory). Screenshot from [`135.0.7049.84`](builds/chrome-for-testing-135.0.7049.84-macos-arm64.md).

![The internal debugging list with debugging off in Chrome for Testing 135.0.7049.84](views/the-url-index-adds-an-internal-debugging-switch-after.webp)

*Chrome 135. The new switch enables internal debugging pages such as Discards, which is shown as plain text while the switch is off.* · [Original capture](images/26/2664221364cded7d6315d681306c0df3a7f4f96979b6176af80ff2c2469d745f.webp)

Page timeline · [The internal debugging list with debugging off](pages/chrome-urls-debug-off.md)

## Site settings brings permission categories higher

Chrome 131 places an illustration above Recent activity. With the illustration gone in Chrome 132, Location, Camera, Microphone, and Notifications fit in the same viewport.

| Earlier build [`131.0.6778.69`](builds/chrome-for-testing-131.0.6778.69-macos-arm64.md) | Later build [`132.0.6834.83`](builds/chrome-for-testing-132.0.6834.83-macos-arm64.md) |
| --- | --- |
| ![Site settings in Chrome for Testing 131.0.6778.69](views/site-settings-brings-permission-categories-higher-before.webp) | ![Site settings in Chrome for Testing 132.0.6834.83](views/site-settings-brings-permission-categories-higher-after.webp) |
| *Chrome 131. An illustration sits above Recent activity and pushes most permission categories below the viewport.* · [Original capture](images/d1/d1afb620498c481465cab6852bfc54f5844e3f765761ac82f392547259a86031.webp) | *Chrome 132. Removing the illustration brings Location, Camera, Microphone, and Notifications into the same view.* · [Original capture](images/c8/c876d8782a8cf5916dec7601e4771e9f093e0fe96dddf4d56f1167502ca53498.webp) |

Page timeline · [Site settings](pages/settings-content.md)

## Discards separates freeze and discard eligibility

Chrome 132 shows Is Discardable and Is Freezable side by side, with View Reason links where eligibility is unavailable. The Chrome 131 view shows discard eligibility only.

| Earlier build [`131.0.6778.69`](builds/chrome-for-testing-131.0.6778.69-macos-arm64.md) | Later build [`132.0.6834.83`](builds/chrome-for-testing-132.0.6834.83-macos-arm64.md) |
| --- | --- |
| ![Tab discards in Chrome for Testing 131.0.6778.69](views/discards-separates-freeze-and-discard-eligibility-before.webp) | ![Tab discards in Chrome for Testing 132.0.6834.83](views/discards-separates-freeze-and-discard-eligibility-after.webp) |
| *Chrome 131. The table reports discard eligibility.* · [Original capture](images/31/31cdb57ea5309ad7521a4a21676efbf21f179e5334f7b322fde04ab9542473e3.webp) | *Chrome 132. Separate Is Discardable and Is Freezable columns show which actions are available and provide reason links.* · [Original capture](images/dc/dc018c70d42d87eedc4f3bf0c4d365e3adc2bd5816c5bb525fd678d44fb2966f.webp) |

Page timeline · [Tab discards](pages/discards.md)

## Downloads becomes Download History

The same `chrome://downloads` address changes its heading from Downloads to Download History. The search field changes its wording to match.

| Earlier build [`124.0.6367.60`](builds/chrome-for-testing-124.0.6367.60-macos-arm64.md) | Later build [`125.0.6422.60`](builds/chrome-for-testing-125.0.6422.60-macos-arm64.md) |
| --- | --- |
| ![Downloads in Chrome for Testing 124.0.6367.60](views/downloads-becomes-download-history-before.webp) | ![Downloads in Chrome for Testing 125.0.6422.60](views/downloads-becomes-download-history-after.webp) |
| *Chrome 124. The toolbar says Downloads and the search box says Search downloads.* · [Original capture](images/c1/c158e184cbaa223f422185f16628eeabe99af439f0bfca478472b8eced82e7e2.webp) | *Chrome 125. The same page is titled Download History and uses Search download history.* · [Original capture](images/70/70eb940120fb03d18acbad1c2f6c34d3a7ba07a79239f7faad70b645b0670af1.webp) |

Page timeline · [Downloads](pages/downloads.md)

## The GPU report switches to a file download

Chrome 117 offers Copy Report to Clipboard. Chrome 118 offers Download Report to File, changing how you collect the report for troubleshooting.

| Earlier build [`117.0.5938.62`](builds/chrome-for-testing-117.0.5938.62-macos-arm64.md) | Later build [`118.0.5993.70`](builds/chrome-for-testing-118.0.5993.70-macos-arm64.md) |
| --- | --- |
| ![GPU Internals in Chrome for Testing 117.0.5938.62](views/the-gpu-report-switches-to-a-file-download-before.webp) | ![GPU Internals in Chrome for Testing 118.0.5993.70](views/the-gpu-report-switches-to-a-file-download-after.webp) |
| *Chrome 117. Copy Report to Clipboard puts the GPU report on the clipboard.* · [Original capture](images/ce/cebe8d869da3734ed985fc646f38dbcc524d6c942f4bcb4ab75e3c50608e68e6.webp) | *Chrome 118. Download Report to File saves the GPU report as a file.* · [Original capture](images/05/05ccae2ada3473e5b6ac83a321d5dce781407e14605aa24c48c9fc422a37ba93.webp) |

Page timeline · [GPU Internals](pages/gpu.md)

## Network Internals adds Shared Dictionaries

The Chrome 117 sidebar adds Shared Dictionaries below Domain Security Policy. The main panel retains its note about the removed events viewer.

| Earlier build [`116.0.5845.96`](builds/chrome-for-testing-116.0.5845.96-macos-arm64.md) | Later build [`117.0.5938.62`](builds/chrome-for-testing-117.0.5938.62-macos-arm64.md) |
| --- | --- |
| ![Network Internals in Chrome for Testing 116.0.5845.96](views/network-internals-adds-shared-dictionaries-before.webp) | ![Network Internals in Chrome for Testing 117.0.5938.62](views/network-internals-adds-shared-dictionaries-after.webp) |
| *Chrome 116. The navigation ends at Domain Security Policy.* · [Original capture](images/6d/6d16512e59c7f4441bab097c6d53738edd3876be2ca1caddc6c7937d0a27a070.webp) | *Chrome 117. Shared Dictionaries appears below Domain Security Policy.* · [Original capture](images/5b/5be208f1d48b72ae426a067b4eb2f55d941d05cb98fc5fb8ef44297949003262.webp) |

Page timeline · [Network Internals](pages/net-internals.md)

## The GPU report lists Skia Graphite

The Chrome 115 capture adds a Skia Graphite row to Graphics Feature Status. The row can be present while reporting Disabled.

| Earlier build [`114.0.5735.90`](builds/chrome-for-testing-114.0.5735.90-macos-arm64.md) | Later build [`115.0.5790.98`](builds/chrome-for-testing-115.0.5790.98-macos-arm64.md) |
| --- | --- |
| ![GPU Internals in Chrome for Testing 114.0.5735.90](views/the-gpu-report-lists-skia-graphite-before.webp) | ![GPU Internals in Chrome for Testing 115.0.5790.98](views/the-gpu-report-lists-skia-graphite-after.webp) |
| *Chrome 114. Graphics Feature Status shows the existing acceleration rows.* · [Original capture](images/72/7262281272457116856fe18ee88b680aeac114466ecdc566fed9476c94ac9f63.webp) | *Chrome 115. Graphics Feature Status adds Skia Graphite, shown as Disabled on the test machine.* · [Original capture](images/ce/cebe8d869da3734ed985fc646f38dbcc524d6c942f4bcb4ab75e3c50608e68e6.webp) |

Page timeline · [GPU Internals](pages/gpu.md)

## Chromium redesigns the Downloads toolbar

The Chromium 98 snapshot shows a blue toolbar with a rectangular search box. The Chromium 99 snapshot uses a neutral toolbar, a Chromium icon, and a rounded search field at the same address.

| Earlier build [`98.0.4758.0`](builds/chromium-98.0.4758.0-macos-arm64.md) | Later build [`99.0.4844.0`](builds/chromium-99.0.4844.0-macos-arm64.md) |
| --- | --- |
| ![Downloads in Chromium 98.0.4758.0](views/chromium-redesigns-the-downloads-toolbar-before.webp) | ![Downloads in Chromium 99.0.4844.0](views/chromium-redesigns-the-downloads-toolbar-after.webp) |
| *Chromium 98. A blue toolbar contains a rectangular search box.* · [Original capture](images/6f/6fa62757a64379955294bc4e25a75c6dd965cbb9a8d2442b6f9e7984ec8a24ab.webp) | *Chromium 99. A neutral toolbar adds a Chromium icon and a rounded search box.* · [Original capture](images/0c/0c832f1574987d49a94707530885f762daff023202748d27637ef169bc0ab322.webp) |

Page timeline · [Downloads](pages/downloads.md)

## Network Internals moves event viewing to a separate tool

The Chromium 70 snapshot shows the built-in Events viewer with a filter and a live event table. The Chromium 71 Events panel directs readers to NetLog export for capture and to an external viewer for analysis.

| Earlier build [`70.0.3538.0`](builds/chromium-70.0.3538.0-linux-x64.md) | Later build [`71.0.3578.0`](builds/chromium-71.0.3578.0-linux-x64.md) |
| --- | --- |
| ![Network Internals in Chromium 70.0.3538.0](views/network-internals-moves-event-viewing-to-a-separate-tool-before.webp) | ![Network Internals in Chromium 71.0.3578.0](views/network-internals-moves-event-viewing-to-a-separate-tool-after.webp) |
| *Chromium 70. The Events viewer has a search filter and a live table of network events.* · [Original capture](images/b3/b342f2324c8777d694c940bb1c84e9dc069b38ebdb4aa44a5c695ecdd3278a3b.webp) | *Chromium 71. The Events panel points to NetLog export for capture and an external viewer for analysis.* · [Original capture](images/e8/e8221b050660a9e5a1364817963d2a4e72e3c2c831ed42d7efc45483efd36025.webp) |

Page timeline · [Network Internals](pages/net-internals.md)

<!-- Generated by scripts/render-screenshots.mjs. -->
