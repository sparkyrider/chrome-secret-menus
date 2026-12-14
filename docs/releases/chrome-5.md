# Chrome 5

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 6 →](chrome-6.md) · [← Chrome 4](chrome-4.md)

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/5.0.375.55) · [Source inventory JSON](../../data/source/chrome-5.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 4](chrome-4.md). Entries describe what each captured or source-defined list contains.

### Changes in Historical About handler routes

| URL | Observation | Chrome 4 | This release |
| --- | --- | --- | --- |
| `about:linux-proxy-config` | Entered this list | — | defined(OS_LINUX) |
| `about:objects` | Left this list | Always listed | — |
| `about:os-credits` | Entered this list | — | defined(OS_CHROMEOS) |
| `about:plugins` | Left this list | Always listed | — |
| `about:tasks` | Entered this list | — | defined(TRACK_ALL_TASK_OBJECTS) |

## URL inventory

### Historical About handler routes

**Source** · [`StartDataRequest`](https://chromium.googlesource.com/chromium/src/+/refs/tags/5.0.375.55/chrome/browser/browser_about_handler.cc#654).

| URL | Source condition |
| --- | --- |
| `about:dns` | Unconditional in this list |
| `about:histograms` | Unconditional in this list |
| `about:memory` | Unconditional in this list |
| `about:memory-redirect` | Unconditional in this list |
| `about:tasks` | `defined(TRACK_ALL_TASK_OBJECTS)` |
| `about:stats` | Unconditional in this list |
| `about:tcmalloc` | `defined(USE_TCMALLOC)` |
| `about:version` | Unconditional in this list |
| `about:credits` | Unconditional in this list |
| `about:os-credits` | `defined(OS_CHROMEOS)` |
| `about:terms` | Unconditional in this list |
| `about:linux-proxy-config` | `defined(OS_LINUX)` |
| `about:sync` | Unconditional in this list |

## Desktop Stable builds

**Announcement for the indexed build** · 2010-05-25 · [Chrome Releases](https://chromereleases.googleblog.com/2010/05/stable-channel-update.html).

**Indexed build** · `5.0.375.55`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `5.0.375.127` | 2010-08-19 | `5.0.375.126` | [`16e7c539ed2d`](https://chromium.googlesource.com/chromium/src/+/16e7c539ed2d72720e542466df8330e78c4d0df3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2010/08/stable-channel-update_19.html) |
| Linux | `5.0.375.127` | 2010-08-19 | `5.0.375.126` | [`16e7c539ed2d`](https://chromium.googlesource.com/chromium/src/+/16e7c539ed2d72720e542466df8330e78c4d0df3) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2010/08/stable-channel-update_19.html) |
| Windows | `5.0.375.127` | 2010-08-19 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/08/stable-channel-update_19.html) |
| Linux | `5.0.375.126` | 2010-08-11 | `5.0.375.125` | — | — |
| macOS | `5.0.375.126` | 2010-08-10 | `5.0.375.125` | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/08/stable-channel-update.html) |
| Windows | `5.0.375.126` | 2010-08-10 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/08/stable-channel-update.html) |
| macOS | `5.0.375.125` | 2010-07-26 | `5.0.375.99` | [`5f5827805cf9`](https://chromium.googlesource.com/chromium/src/+/5f5827805cf9103e4d38a7224bd2bcd1f604ca8d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2010/07/stable-channel-update_26.html) |
| Linux | `5.0.375.125` | 2010-07-26 | `5.0.375.99` | [`5f5827805cf9`](https://chromium.googlesource.com/chromium/src/+/5f5827805cf9103e4d38a7224bd2bcd1f604ca8d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2010/07/stable-channel-update_26.html) |
| Windows | `5.0.375.125` | 2010-07-26 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/07/stable-channel-update_26.html) |
| Windows | `5.0.375.99` | 2010-07-02 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/07/stable-channel-update.html) |
| macOS | `5.0.375.99` | 2010-07-01 | `5.0.375.86` | [`2544c4012ca3`](https://chromium.googlesource.com/chromium/src/+/2544c4012ca37e2672b0fb656838d1fb0d76a6d4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `5.0.375.99` | 2010-07-01 | `5.0.375.86` | [`2544c4012ca3`](https://chromium.googlesource.com/chromium/src/+/2544c4012ca37e2672b0fb656838d1fb0d76a6d4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `5.0.375.86` | 2010-06-24 | `5.0.375.70` | [`f0e144159dee`](https://chromium.googlesource.com/chromium/src/+/f0e144159dee995efb9dbaaadf55d530136270e7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2010/06/stable-channel-update_24.html) |
| Linux | `5.0.375.86` | 2010-06-24 | `5.0.375.70` | [`f0e144159dee`](https://chromium.googlesource.com/chromium/src/+/f0e144159dee995efb9dbaaadf55d530136270e7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2010/06/stable-channel-update_24.html) |
| Windows | `5.0.375.86` | 2010-06-24 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/06/stable-channel-update_24.html) |
| macOS | `5.0.375.70` | 2010-06-08 | `5.0.375.55` | [`dc500d1028c3`](https://chromium.googlesource.com/chromium/src/+/dc500d1028c37e639a84b08e96de0d5ab2e97777) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2010/06/stable-channel-update.html) |
| Linux | `5.0.375.70` | 2010-06-08 | `5.0.375.55` | [`dc500d1028c3`](https://chromium.googlesource.com/chromium/src/+/dc500d1028c37e639a84b08e96de0d5ab2e97777) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2010/06/stable-channel-update.html) |
| Windows | `5.0.375.70` | 2010-06-08 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/06/stable-channel-update.html) |
| macOS | `5.0.375.55` | 2010-05-25 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/05/stable-channel-update.html) |
| Windows | `5.0.375.55` | 2010-05-25 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/05/stable-channel-update.html) |
| Linux | `5.0.375.55` | 2010-05-25 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/05/stable-channel-update.html) |
