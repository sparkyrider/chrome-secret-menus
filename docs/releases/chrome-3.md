# Chrome 3

[Release archive](../README.md) · [URL history](../urls/README.md) · [Chrome 4 →](chrome-4.md) · [← Chrome 2](chrome-2.md)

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

**Announcement for the indexed build** · 2009-09-15 · [Chrome Releases](https://chromereleases.googleblog.com/2009/09/stable-channel-update.html).

**Indexed build** · `3.0.195.21`. The table includes desktop Stable build records found in Chromium Dash and the Chrome Releases announcements for the earliest releases. Record dates may precede public rollouts.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Windows | `3.0.195.21` | 2009-09-15 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2009/09/stable-channel-update.html) |
