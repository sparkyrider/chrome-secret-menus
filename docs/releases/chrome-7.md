# Chrome 7

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 8 →](chrome-8.md) · [← Chrome 6](chrome-6.md)

**Stable announcement** · [October 19, 2010](https://chromereleases.googleblog.com/2010/10/stable-channel-update.html) · Indexed build `7.0.517.41`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/7.0.517.41) · [Source inventory JSON](../../data/source/chrome-7.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 6](chrome-6.md). Entries describe what each captured or source-defined list contains.

### Changes in About index paths

| URL | Observation | Chrome 6 | This release |
| --- | --- | --- | --- |
| `about:gpu` | Entered this list | — | Always listed |
| `about:labs` | Entered this list | — | Always listed |
| `about:register` | Left this list | defined(OS_CHROMEOS) | — |

## URL inventory

### About index paths

**Source** · [`kAllAboutPaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/7.0.517.41/chrome/browser/browser_about_handler.cc#128).

| URL | Source condition |
| --- | --- |
| `about:appcache-internals` | Unconditional in this list |
| `about:view-http-cache` | Unconditional in this list |
| `about:credits` | Unconditional in this list |
| `about:dns` | Unconditional in this list |
| `about:gpu` | Unconditional in this list |
| `about:histograms` | Unconditional in this list |
| `about:labs` | Unconditional in this list |
| `about:memory` | Unconditional in this list |
| `about:net-internals` | Unconditional in this list |
| `about:plugins` | Unconditional in this list |
| `about:stats` | Unconditional in this list |
| `about:sync` | Unconditional in this list |
| `about:tasks` | Unconditional in this list |
| `about:tcmalloc` | Unconditional in this list |
| `about:terms` | Unconditional in this list |
| `about:version` | Unconditional in this list |
| `about:linux-proxy-config` | `defined(OS_LINUX)` |
| `about:sandbox` | `defined(OS_LINUX)` |
| `about:network` | `defined(OS_CHROMEOS)` |
| `about:os-credits` | `defined(OS_CHROMEOS)` |
| `about:system` | `defined(OS_CHROMEOS)` |

## Desktop Stable builds

**Indexed build** · `7.0.517.41`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `7.0.517.44` | 2010-11-04 | `7.0.517.41` | [`1bd39b764e2f`](https://chromium.googlesource.com/chromium/src/+/1bd39b764e2ff2c2e8a3c01f12c31dcadba28311) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2010/11/stable-channel-update.html) |
| Windows | `7.0.517.44` | 2010-11-04 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/11/stable-channel-update.html) |
| Linux | `7.0.517.44` | 2010-11-04 | `7.0.517.41` | [`1bd39b764e2f`](https://chromium.googlesource.com/chromium/src/+/1bd39b764e2ff2c2e8a3c01f12c31dcadba28311) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2010/11/stable-channel-update.html) |
| macOS | `7.0.517.41` | 2010-10-19 | `6.0.472.63` | [`9a9057fe6ac2`](https://chromium.googlesource.com/chromium/src/+/9a9057fe6ac20056ff27d6dc5611c1483fae02f7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2010/10/stable-channel-update.html) |
| Linux | `7.0.517.41` | 2010-10-19 | `6.0.472.63` | [`9a9057fe6ac2`](https://chromium.googlesource.com/chromium/src/+/9a9057fe6ac20056ff27d6dc5611c1483fae02f7) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2010/10/stable-channel-update.html) |
| Windows | `7.0.517.41` | 2010-10-19 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/10/stable-channel-update.html) |
