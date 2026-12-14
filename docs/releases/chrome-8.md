# Chrome 8

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 9 →](chrome-9.md) · [← Chrome 7](chrome-7.md)

**Stable announcement** · [December 2, 2010](https://chromereleases.googleblog.com/2010/12/stable-beta-channel-updates.html) · Indexed build `8.0.552.215`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/refs/tags/8.0.552.215) · [Source inventory JSON](../../data/source/chrome-8.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Compared with [Chrome 7](chrome-7.md). Entries describe what each captured or source-defined list contains.

### Changes in About index paths

| URL | Observation | Chrome 7 | This release |
| --- | --- | --- | --- |
| `about:blob-internals` | Entered this list | — | Always listed |
| `about:flags` | Entered this list | — | Always listed |
| `about:labs` | Left this list | Always listed | — |
| `about:system` | Left this list | defined(OS_CHROMEOS) | — |

## URL inventory

### About index paths

**Source** · [`kAllAboutPaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/8.0.552.215/chrome/browser/browser_about_handler.cc#132).

| URL | Source condition |
| --- | --- |
| `about:appcache-internals` | Unconditional in this list |
| `about:blob-internals` | Unconditional in this list |
| `about:view-http-cache` | Unconditional in this list |
| `about:credits` | Unconditional in this list |
| `about:dns` | Unconditional in this list |
| `about:flags` | Unconditional in this list |
| `about:gpu` | Unconditional in this list |
| `about:histograms` | Unconditional in this list |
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

## Desktop Stable builds

**Indexed build** · `8.0.552.215`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| macOS | `8.0.552.237` | 2011-01-12 | `8.0.552.231` | [`cc081d0076b1`](https://chromium.googlesource.com/chromium/src/+/cc081d0076b1bf8f4b0e48258ee1ab3edd0d07da) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/01/chrome-stable-release.html) |
| Windows | `8.0.552.237` | 2011-01-12 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2011/01/chrome-stable-release.html) |
| Linux | `8.0.552.237` | 2011-01-12 | `8.0.552.224` | [`cc081d0076b1`](https://chromium.googlesource.com/chromium/src/+/cc081d0076b1bf8f4b0e48258ee1ab3edd0d07da) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2011/01/chrome-stable-release.html) |
| macOS | `8.0.552.231` | 2010-12-16 | `8.0.552.224` | [`bee7e41d8c9d`](https://chromium.googlesource.com/chromium/src/+/bee7e41d8c9d48255f5f475df02cc92259b8d1ce) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| macOS | `8.0.552.224` | 2010-12-13 | `8.0.552.215` | [`6b743946c46d`](https://chromium.googlesource.com/chromium/src/+/6b743946c46dbefe57e1dd44863e97c1b8ad40b6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2010/12/stable-beta-channel-updates_13.html) |
| Windows | `8.0.552.224` | 2010-12-13 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/12/stable-beta-channel-updates_13.html) |
| Linux | `8.0.552.224` | 2010-12-13 | `8.0.552.215` | [`6b743946c46d`](https://chromium.googlesource.com/chromium/src/+/6b743946c46dbefe57e1dd44863e97c1b8ad40b6) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2010/12/stable-beta-channel-updates_13.html) |
| macOS | `8.0.552.215` | 2010-12-02 | `7.0.517.44` | [`6883a3812454`](https://chromium.googlesource.com/chromium/src/+/6883a38124540e9bc4a76a1a442942dbbe65920a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `8.0.552.215` | 2010-12-02 | `7.0.517.44` | [`6883a3812454`](https://chromium.googlesource.com/chromium/src/+/6883a38124540e9bc4a76a1a442942dbbe65920a) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
