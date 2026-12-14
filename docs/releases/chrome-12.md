# Chrome 12

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 13 →](chrome-13.md) · [← Chrome 11](chrome-11.md)

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/12.0.742.91) · [Source inventory JSON](../../data/source/chrome-12.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 11](chrome-11.md). Entries describe what each captured or source-defined list contains.

### Changes in About index paths

| URL | Observation | Chrome 11 | This release |
| --- | --- | --- | --- |
| `about:gpu` | Left this list | Always listed | — |
| `about:gpu-internals` | Entered this list | — | Always listed |
| `about:tasks` | Build condition changed | Always listed | defined(TRACK_ALL_TASK_OBJECTS) |

## URL inventory

### About index paths

**Source** · [`kAllAboutPaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/12.0.742.91/chrome/browser/browser_about_handler.cc#144).

| URL | Source condition |
| --- | --- |
| `about:about` | Unconditional in this list |
| `about:appcache-internals` | Unconditional in this list |
| `about:blob-internals` | Unconditional in this list |
| `about:view-http-cache` | Unconditional in this list |
| `about:credits` | Unconditional in this list |
| `about:conflicts` | `defined(OS_WIN)` |
| `about:dns` | Unconditional in this list |
| `about:flags` | Unconditional in this list |
| `about:gpu-internals` | Unconditional in this list |
| `about:histograms` | Unconditional in this list |
| `about:memory` | Unconditional in this list |
| `about:net-internals` | Unconditional in this list |
| `about:plugins` | Unconditional in this list |
| `about:stats` | Unconditional in this list |
| `about:sync-internals` | Unconditional in this list |
| `about:tasks` | `defined(TRACK_ALL_TASK_OBJECTS)` |
| `about:tcmalloc` | Unconditional in this list |
| `about:terms` | Unconditional in this list |
| `about:version` | Unconditional in this list |
| `about:sandbox` | `defined(OS_LINUX)` |
| `about:network` | `defined(OS_CHROMEOS)` |
| `about:os-credits` | `defined(OS_CHROMEOS)` |

## Desktop Stable builds

**Announcement for the indexed build** · 2011-06-07 · [Chrome Releases](https://chromereleases.googleblog.com/2011/06/chrome-stable-release.html).

**Indexed build** · `12.0.742.91`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Linux | `12.0.742.124` | 2011-07-12 | `12.0.742.112` | [`1aa4d9fdd640`](https://chromium.googlesource.com/chromium/src/+/1aa4d9fdd6401ad746c82e5ec57c47e09db19186) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/07/beta-and-stable-channel-update.html) |
| macOS | `12.0.742.122` | 2011-07-12 | `12.0.742.112` | [`58b1c8364784`](https://chromium.googlesource.com/chromium/src/+/58b1c83647840f0c46967280bdfd66446428663b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/07/beta-and-stable-channel-update.html) |
| Windows | `12.0.742.122` | 2011-07-12 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/07/beta-and-stable-channel-update.html) |
| macOS | `12.0.742.112` | 2011-06-28 | `12.0.742.100` | [`8774ccc96771`](https://chromium.googlesource.com/chromium/src/+/8774ccc9677108a40588b4dd2ebbb838ca4b5670) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/06/stable-channel-update_28.html) |
| Windows | `12.0.742.112` | 2011-06-28 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/06/stable-channel-update_28.html) |
| Linux | `12.0.742.112` | 2011-06-28 | `12.0.742.100` | [`8774ccc96771`](https://chromium.googlesource.com/chromium/src/+/8774ccc9677108a40588b4dd2ebbb838ca4b5670) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/06/stable-channel-update_28.html) |
| macOS | `12.0.742.100` | 2011-06-14 | `12.0.742.91` | [`a49250eecf54`](https://chromium.googlesource.com/chromium/src/+/a49250eecf549057dae2df59f1b95768cef5cff0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/06/stable-beta-channel-updates.html) |
| Windows | `12.0.742.100` | 2011-06-14 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/06/stable-beta-channel-updates.html) |
| Linux | `12.0.742.100` | 2011-06-14 | `12.0.742.91` | [`a49250eecf54`](https://chromium.googlesource.com/chromium/src/+/a49250eecf549057dae2df59f1b95768cef5cff0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/06/stable-beta-channel-updates.html) |
| macOS | `12.0.742.91` | 2011-06-07 | `11.0.696.77` | [`0209d413e150`](https://chromium.googlesource.com/chromium/src/+/0209d413e1503ea8a688b986dd8a65d08514b967) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/06/chrome-stable-release.html) |
| Linux | `12.0.742.91` | 2011-06-07 | `11.0.696.77` | [`0209d413e150`](https://chromium.googlesource.com/chromium/src/+/0209d413e1503ea8a688b986dd8a65d08514b967) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/06/chrome-stable-release.html) |
| Windows | `12.0.742.91` | 2011-06-07 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/06/chrome-stable-release.html) |
