# Chrome 12

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 13 →](chrome-13.md) · [← Chrome 11](chrome-11.md)

**Stable announcement** · [June 7, 2011](https://chromereleases.googleblog.com/2011/06/chrome-stable-release.html) · Build used `12.0.742.91`

**Menu list** · [Chromium source](https://chromium.googlesource.com/chromium/src/+/refs/tags/12.0.742.91) · [Download URLs (JSON)](../../data/source/chrome-12.json).

We read the menu list from Chromium source. The table shows any build conditions exactly as written in the code. We haven’t checked which pages open in this Chrome build.

## Changes from the previous release

Changes to the URL lists since [Chrome 11](chrome-11.md).

### Changes in About index paths

| URL | Change | Chrome 11 | This release |
| --- | --- | --- | --- |
| `about:gpu` | Removed from list | Always listed | — |
| `about:gpu-internals` | Added to list | — | Always listed |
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

We used `12.0.742.91` for the menu list. These build dates come from Chromium Dash and, for early releases, the Chrome Releases blog. You may have received the update later.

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
