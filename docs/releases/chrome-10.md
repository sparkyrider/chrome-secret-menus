# Chrome 10

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 11 →](chrome-11.md) · [← Chrome 9](chrome-9.md)

**Stable announcement** · [March 8, 2011](https://chromereleases.googleblog.com/2011/03/chrome-stable-release.html) · Indexed build `10.0.648.127`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/10.0.648.127) · [Source inventory JSON](../../data/source/chrome-10.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 9](chrome-9.md). Entries describe what each captured or source-defined list contains.

### Changes in About index paths

| URL | Observation | Chrome 9 | This release |
| --- | --- | --- | --- |
| `about:linux-proxy-config` | Left this list | defined(OS_LINUX) | — |
| `about:sync` | Left this list | Always listed | — |
| `about:sync-internals` | Entered this list | — | Always listed |

## URL inventory

### About index paths

**Source** · [`kAllAboutPaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/10.0.648.127/chrome/browser/browser_about_handler.cc#135).

| URL | Source condition |
| --- | --- |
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

**Indexed build** · `10.0.648.127`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `10.0.648.205` | 2011-04-14 | `10.0.648.204` | [`6d33dd8d05bb`](https://chromium.googlesource.com/chromium/src/+/6d33dd8d05bb7d27a664ef1d264be77a31fa02e4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/04/stable-channel-update.html) |
| Windows | `10.0.648.205` | 2011-04-14 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/04/stable-channel-update.html) |
| Linux | `10.0.648.205` | 2011-04-14 | `10.0.648.204` | [`6d33dd8d05bb`](https://chromium.googlesource.com/chromium/src/+/6d33dd8d05bb7d27a664ef1d264be77a31fa02e4) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/04/stable-channel-update.html) |
| macOS | `10.0.648.204` | 2011-03-24 | `10.0.648.151` | [`3dd8afedfe2b`](https://chromium.googlesource.com/chromium/src/+/3dd8afedfe2bce2c470f863243713fcf599c9a0f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/03/stable-channel-update.html) |
| Windows | `10.0.648.204` | 2011-03-24 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/03/stable-channel-update.html) |
| Linux | `10.0.648.204` | 2011-03-24 | `10.0.648.151` | [`3dd8afedfe2b`](https://chromium.googlesource.com/chromium/src/+/3dd8afedfe2bce2c470f863243713fcf599c9a0f) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/03/stable-channel-update.html) |
| macOS | `10.0.648.151` | 2011-03-17 | `10.0.648.134` | [`7087c6247a97`](https://chromium.googlesource.com/chromium/src/+/7087c6247a97c3eec88a959c222f2d8f51ec3f1b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/03/stable-and-beta-channel-updates_17.html) |
| Windows | `10.0.648.151` | 2011-03-17 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/03/stable-and-beta-channel-updates_17.html) |
| Linux | `10.0.648.151` | 2011-03-17 | `10.0.648.134` | [`7087c6247a97`](https://chromium.googlesource.com/chromium/src/+/7087c6247a97c3eec88a959c222f2d8f51ec3f1b) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/03/stable-and-beta-channel-updates_17.html) |
| macOS | `10.0.648.134` | 2011-03-15 | `10.0.648.133` | [`7e6d844e7003`](https://chromium.googlesource.com/chromium/src/+/7e6d844e70034b68d3284ec4f5b79e7ddc9e3644) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/03/stable-and-beta-channel-updates_15.html) |
| Windows | `10.0.648.134` | 2011-03-15 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/03/stable-and-beta-channel-updates_15.html) |
| Linux | `10.0.648.134` | 2011-03-15 | `10.0.648.133` | [`7e6d844e7003`](https://chromium.googlesource.com/chromium/src/+/7e6d844e70034b68d3284ec4f5b79e7ddc9e3644) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/03/stable-and-beta-channel-updates_15.html) |
| macOS | `10.0.648.133` | 2011-03-11 | `10.0.648.127` | [`de2c2eb57a8c`](https://chromium.googlesource.com/chromium/src/+/de2c2eb57a8cfc0e41a73508b6bd726b43d0b0cc) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/03/stable-and-beta-channel-updates.html) |
| Windows | `10.0.648.133` | 2011-03-11 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/03/stable-and-beta-channel-updates.html) |
| Linux | `10.0.648.133` | 2011-03-11 | `10.0.648.127` | [`de2c2eb57a8c`](https://chromium.googlesource.com/chromium/src/+/de2c2eb57a8cfc0e41a73508b6bd726b43d0b0cc) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/03/stable-and-beta-channel-updates.html) |
| macOS | `10.0.648.127` | 2011-03-08 | `9.0.597.107` | [`e8740d27a85d`](https://chromium.googlesource.com/chromium/src/+/e8740d27a85d4ad5ac70a63115aeb6cc8c7687a9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/03/chrome-stable-release.html) |
| Linux | `10.0.648.127` | 2011-03-08 | `9.0.597.107` | [`e8740d27a85d`](https://chromium.googlesource.com/chromium/src/+/e8740d27a85d4ad5ac70a63115aeb6cc8c7687a9) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/03/chrome-stable-release.html) |
| Windows | `10.0.648.127` | 2011-03-08 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/03/chrome-stable-release.html) |
