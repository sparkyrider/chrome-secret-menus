# Chrome 3

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 4 →](chrome-4.md) · [← Chrome 2](chrome-2.md)

**Stable announcement** · [September 15, 2009](https://chromereleases.googleblog.com/2009/09/stable-channel-update.html) · Indexed build `3.0.195.21`

**Evidence** · Release source · [Pinned Chromium tree](https://chromium.googlesource.com/chromium/src/+/925d3cee0d69ca31eb476fbbb60e048aedb5da85) · [Source inventory JSON](../../data/source/chrome-3.json).

The inventory records what the pinned Chromium source lists or dispatches. Conditional rows preserve the source build expressions. Runtime availability remains unverified.

## Changes from the previous release

Comparable inventories match [Chrome 2](chrome-2.md).

## URL inventory

### Historical About handler routes

**Source** · [`StartDataRequest`](https://chromium.googlesource.com/chromium/src/+/925d3cee0d69ca31eb476fbbb60e048aedb5da85/chrome/browser/browser_about_handler.cc#406).

| URL | Source condition |
| --- | --- |
| `about:dns` | Unconditional in this list |
| `about:histograms` | Unconditional in this list |
| `about:memory` | Unconditional in this list |
| `about:memory-redirect` | Unconditional in this list |
| `about:objects` | Unconditional in this list |
| `about:plugins` | Unconditional in this list |
| `about:stats` | Unconditional in this list |
| `about:version` | Unconditional in this list |
| `about:credits` | Unconditional in this list |
| `about:terms` | Unconditional in this list |
| `about:linux-splash` | `defined(OS_LINUX)` |

## Desktop Stable builds

**Indexed build** · `3.0.195.21`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Windows | `3.0.195.38` | 2009-12-14 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2009/12/stable-update-crash-fixes.html) |
| Windows | `3.0.195.33` | 2009-11-12 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2009/11/stable-update-fix-google-chrome-not.html) |
| Windows | `3.0.195.27` | 2009-10-12 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2009/10/betastable-channel-update.html) |
| Windows | `3.0.195.24` | 2009-09-30 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2009/09/stable-channel-update_30.html) |
| Windows | `3.0.195.21` | 2009-09-15 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2009/09/stable-channel-update.html) |
