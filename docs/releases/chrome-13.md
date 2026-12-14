# Chrome 13

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 14 →](chrome-14.md) · [← Chrome 12](chrome-12.md)

**Stable announcement** · [August 2, 2011](https://chromereleases.googleblog.com/2011/08/stable-channel-update.html) · Indexed build `13.0.782.107`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/13.0.782.107) · [Source inventory JSON](../../data/source/chrome-13.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 12](chrome-12.md). Entries describe what each captured or source-defined list contains.

### Changes in About index paths

| URL | Observation | Chrome 12 | This release |
| --- | --- | --- | --- |
| `about:flash` | Entered this list | — | Always listed |

## URL inventory

### About index paths

**Source** · [`kAllAboutPaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/13.0.782.107/chrome/browser/browser_about_handler.cc#145).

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
| `about:flash` | Unconditional in this list |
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

**Indexed build** · `13.0.782.107`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `13.0.782.220` | 2011-09-03 | `13.0.782.218` | [`44094166dea7`](https://chromium.googlesource.com/chromium/src/+/44094166dea7d690c1cca92fd2626fcc1d26f4bf) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `13.0.782.220` | 2011-09-03 | `13.0.782.218` | [`44094166dea7`](https://chromium.googlesource.com/chromium/src/+/44094166dea7d690c1cca92fd2626fcc1d26f4bf) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `13.0.782.218` | 2011-08-30 | `13.0.782.215` | [`acbc2de984e3`](https://chromium.googlesource.com/chromium/src/+/acbc2de984e3491ad46ee19e8ad83cfcbb15f594) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/08/stable-update.html) |
| Windows | `13.0.782.218` | 2011-08-30 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/08/stable-update.html) |
| Linux | `13.0.782.218` | 2011-08-30 | `13.0.782.215` | [`acbc2de984e3`](https://chromium.googlesource.com/chromium/src/+/acbc2de984e3491ad46ee19e8ad83cfcbb15f594) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/08/stable-update.html) |
| macOS | `13.0.782.215` | 2011-08-22 | `13.0.782.112` | [`84f18d5597d1`](https://chromium.googlesource.com/chromium/src/+/84f18d5597d1e0265588051deb509854244e023b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/08/stable-channel-update_22.html) |
| Windows | `13.0.782.215` | 2011-08-22 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/08/stable-channel-update_22.html) |
| Linux | `13.0.782.215` | 2011-08-22 | `13.0.782.112` | [`84f18d5597d1`](https://chromium.googlesource.com/chromium/src/+/84f18d5597d1e0265588051deb509854244e023b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/08/stable-channel-update_22.html) |
| macOS | `13.0.782.112` | 2011-08-09 | `13.0.782.107` | [`1c0c16c9443f`](https://chromium.googlesource.com/chromium/src/+/1c0c16c9443f278ba87c9be75c91cf34de6ebed5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/08/stable-channel-update_09.html) |
| Linux | `13.0.782.112` | 2011-08-09 | `13.0.782.107` | [`1c0c16c9443f`](https://chromium.googlesource.com/chromium/src/+/1c0c16c9443f278ba87c9be75c91cf34de6ebed5) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/08/stable-channel-update_09.html) |
| macOS | `13.0.782.107` | 2011-08-02 | `12.0.742.122` | [`ac9c4a104eb4`](https://chromium.googlesource.com/chromium/src/+/ac9c4a104eb4cd6c426eb6dc737f8ca13a13274b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/08/stable-channel-update.html) |
| Linux | `13.0.782.107` | 2011-08-02 | `12.0.742.124` | [`ac9c4a104eb4`](https://chromium.googlesource.com/chromium/src/+/ac9c4a104eb4cd6c426eb6dc737f8ca13a13274b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/08/stable-channel-update.html) |
| Windows | `13.0.782.55` | 2011-07-12 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/07/beta-and-stable-channel-update.html) |
