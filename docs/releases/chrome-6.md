# Chrome 6

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 7 →](chrome-7.md) · [← Chrome 5](chrome-5.md)

**Stable announcement** · [September 2, 2010](https://chromereleases.googleblog.com/2010/09/stable-and-beta-channel-updates.html) · Build used `6.0.472.53`

**Menu list** · [Chromium source](https://chromium.googlesource.com/chromium/src/+/refs/tags/6.0.472.53) · [Download URLs (JSON)](../../data/source/chrome-6.json).

We read the menu list from Chromium source. The table shows any build conditions exactly as written in the code. We haven’t checked which pages open in this Chrome build.

## Changes from the previous release

Changes to the URL lists since [Chrome 5](chrome-5.md).

**Historical About handler routes** no longer has its own section.

**About index paths** now has its own section.

## URL inventory

### About index paths

**Source** · [`kAllAboutPaths`](https://chromium.googlesource.com/chromium/src/+/refs/tags/6.0.472.53/chrome/browser/browser_about_handler.cc#122).

| URL | Source condition |
| --- | --- |
| `about:appcache-internals` | Unconditional in this list |
| `about:view-http-cache` | Unconditional in this list |
| `about:credits` | Unconditional in this list |
| `about:dns` | Unconditional in this list |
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
| `about:register` | `defined(OS_CHROMEOS)` |
| `about:system` | `defined(OS_CHROMEOS)` |

## Desktop Stable builds

We used `6.0.472.53` for the menu list. These build dates come from Chromium Dash and, for early releases, the Chrome Releases blog. You may have received the update later.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Linux | `6.0.472.63` | 2010-09-24 | `6.0.472.62` | [`f36e29b444fc`](https://chromium.googlesource.com/chromium/src/+/f36e29b444fcde362e2da3bb650243df6802df5c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| macOS | `6.0.472.63` | 2010-09-23 | `6.0.472.62` | [`f36e29b444fc`](https://chromium.googlesource.com/chromium/src/+/f36e29b444fcde362e2da3bb650243df6802df5c) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Windows | `6.0.472.63` | 2010-09-22 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/09/stable-and-beta-channel-updates_22.html) |
| macOS | `6.0.472.62` | 2010-09-17 | `6.0.472.59` | [`8851069dc096`](https://chromium.googlesource.com/chromium/src/+/8851069dc0968502daa14d5aec9a31020b936f02) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2010/09/stable-beta-channel-updates_17.html) |
| Windows | `6.0.472.62` | 2010-09-17 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/09/stable-beta-channel-updates_17.html) |
| Linux | `6.0.472.62` | 2010-09-17 | `6.0.472.59` | [`8851069dc096`](https://chromium.googlesource.com/chromium/src/+/8851069dc0968502daa14d5aec9a31020b936f02) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2010/09/stable-beta-channel-updates_17.html) |
| macOS | `6.0.472.59` | 2010-09-15 | `6.0.472.55` | [`5d2c96e58456`](https://chromium.googlesource.com/chromium/src/+/5d2c96e58456480425ea6a78f024a94602b629d0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) |
| Linux | `6.0.472.59` | 2010-09-15 | `6.0.472.55` | [`5d2c96e58456`](https://chromium.googlesource.com/chromium/src/+/5d2c96e58456480425ea6a78f024a94602b629d0) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) |
| Windows | `6.0.472.59` | 2010-09-14 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/09/stable-beta-channel-updates_14.html) |
| macOS | `6.0.472.55` | 2010-09-07 | `6.0.472.53` | [`96f6d348a097`](https://chromium.googlesource.com/chromium/src/+/96f6d348a097ced57e0c72d38f472a87182fd13e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2010/09/stable-beta-channel-updates.html) |
| Windows | `6.0.472.55` | 2010-09-07 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/09/stable-beta-channel-updates.html) |
| Linux | `6.0.472.55` | 2010-09-07 | `6.0.472.53` | [`96f6d348a097`](https://chromium.googlesource.com/chromium/src/+/96f6d348a097ced57e0c72d38f472a87182fd13e) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2010/09/stable-beta-channel-updates.html) |
| macOS | `6.0.472.53` | 2010-09-02 | `5.0.375.127` | [`3011df9257cb`](https://chromium.googlesource.com/chromium/src/+/3011df9257cbb4530269eff5fb1e6fbce50bb3fa) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Mac&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2010/09/stable-and-beta-channel-updates.html) |
| Linux | `6.0.472.53` | 2010-09-02 | `5.0.375.127` | [`3011df9257cb`](https://chromium.googlesource.com/chromium/src/+/3011df9257cbb4530269eff5fb1e6fbce50bb3fa) | [Chromium Dash](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Linux&num=1000) · [Chrome Releases](https://chromereleases.googleblog.com/2010/09/stable-and-beta-channel-updates.html) |
| Windows | `6.0.472.53` | 2010-09-02 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/09/stable-and-beta-channel-updates.html) |
