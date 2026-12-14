# Chrome 11

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 12 →](chrome-12.md) · [← Chrome 10](chrome-10.md)

**Stable announcement** · [April 27, 2011](https://chromereleases.googleblog.com/2011/04/chrome-stable-update.html) · Indexed build `11.0.696.57`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/11.0.696.57) · [Source inventory JSON](../../data/source/chrome-11.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 10](chrome-10.md). Entries describe what each captured or source-defined list contains.

### Changes in About index paths

| URL | Observation | Chrome 10 | This release |
| --- | --- | --- | --- |
| `about:about` | Entered this list | — | Always listed |

## URL inventory

### About index paths

**Source** · [`kAllAboutPaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/11.0.696.57/chrome/browser/browser_about_handler.cc#141).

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
| `about:gpu` | Unconditional in this list |
| `about:histograms` | Unconditional in this list |
| `about:memory` | Unconditional in this list |
| `about:net-internals` | Unconditional in this list |
| `about:plugins` | Unconditional in this list |
| `about:stats` | Unconditional in this list |
| `about:sync-internals` | Unconditional in this list |
| `about:tasks` | Unconditional in this list |
| `about:tcmalloc` | Unconditional in this list |
| `about:terms` | Unconditional in this list |
| `about:version` | Unconditional in this list |
| `about:sandbox` | `defined(OS_LINUX)` |
| `about:network` | `defined(OS_CHROMEOS)` |
| `about:os-credits` | `defined(OS_CHROMEOS)` |

## Desktop Stable builds

**Indexed build** · `11.0.696.57`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `11.0.696.77` | 2011-06-06 | `11.0.696.71` | [`cbe3fe67de50`](https://chromium.googlesource.com/chromium/src/+/cbe3fe67de50b34051ebe1e522dc6afd22441fe2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `11.0.696.77` | 2011-06-06 | `11.0.696.71` | [`cbe3fe67de50`](https://chromium.googlesource.com/chromium/src/+/cbe3fe67de50b34051ebe1e522dc6afd22441fe2) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `11.0.696.71` | 2011-05-24 | `11.0.696.68` | [`8618d872b0dd`](https://chromium.googlesource.com/chromium/src/+/8618d872b0dd84a0eb4eac267aa510bc609eb350) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/05/stable-channel-update_24.html) |
| Windows | `11.0.696.71` | 2011-05-24 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/05/stable-channel-update_24.html) |
| Linux | `11.0.696.71` | 2011-05-24 | `11.0.696.68` | [`8618d872b0dd`](https://chromium.googlesource.com/chromium/src/+/8618d872b0dd84a0eb4eac267aa510bc609eb350) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/05/stable-channel-update_24.html) |
| Windows | `11.0.696.68` | 2011-05-13 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/05/stable-channel-update.html) |
| macOS | `11.0.696.68` | 2011-05-12 | `11.0.696.65` | [`f70b53ef065a`](https://chromium.googlesource.com/chromium/src/+/f70b53ef065a1d842e710e0fe04cc73f8983b6f4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `11.0.696.68` | 2011-05-12 | `11.0.696.65` | [`f70b53ef065a`](https://chromium.googlesource.com/chromium/src/+/f70b53ef065a1d842e710e0fe04cc73f8983b6f4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `11.0.696.65` | 2011-05-06 | `11.0.696.57` | [`4936b32746ba`](https://chromium.googlesource.com/chromium/src/+/4936b32746ba86fef1abaf82be4861cb33de709d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/05/beta-and-stable-channel-update.html) |
| Windows | `11.0.696.65` | 2011-05-06 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/05/beta-and-stable-channel-update.html) |
| Linux | `11.0.696.65` | 2011-05-06 | `11.0.696.57` | [`4936b32746ba`](https://chromium.googlesource.com/chromium/src/+/4936b32746ba86fef1abaf82be4861cb33de709d) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/05/beta-and-stable-channel-update.html) |
| Windows | `11.0.696.60` | 2011-04-28 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/04/beta-and-stable-channel-update.html) |
| macOS | `11.0.696.57` | 2011-04-27 | `10.0.648.205` | [`18f144687d61`](https://chromium.googlesource.com/chromium/src/+/18f144687d6136e150f237c149f2e9d2d065be94) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/04/chrome-stable-update.html) |
| Linux | `11.0.696.57` | 2011-04-27 | `10.0.648.205` | [`18f144687d61`](https://chromium.googlesource.com/chromium/src/+/18f144687d6136e150f237c149f2e9d2d065be94) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/04/chrome-stable-update.html) |
| Windows | `11.0.696.57` | 2011-04-27 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/04/chrome-stable-update.html) |
