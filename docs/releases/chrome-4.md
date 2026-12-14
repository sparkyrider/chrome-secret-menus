# Chrome 4

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 5 →](chrome-5.md) · [← Chrome 3](chrome-3.md)

**Stable announcement** · [January 25, 2010](https://chromereleases.googleblog.com/2010/01/stable-channel-update_25.html) · Build used `4.0.249.78`

**Menu list** · [Chromium source](https://chromium.googlesource.com/chromium/src/+/refs/tags/4.0.249.78) · [Download URLs (JSON)](../../data/source/chrome-4.json).

We read the menu list from Chromium source. The table shows any build conditions exactly as written in the code. We haven’t checked which pages open in this Chrome build.

## Changes from the previous release

Changes to the URL lists since [Chrome 3](chrome-3.md).

### Changes in Historical About handler routes

| URL | Change | Chrome 3 | This release |
| --- | --- | --- | --- |
| `about:linux-splash` | Removed from list | defined(OS_LINUX) | — |
| `about:sync` | Added to list | — | Always listed |
| `about:tcmalloc` | Added to list | — | defined(USE_TCMALLOC) |

## URL inventory

### Historical About handler routes

**Source** · [`StartDataRequest`](https://chromium.googlesource.com/chromium/src/+/refs/tags/4.0.249.78/chrome/browser/browser_about_handler.cc#589).

| URL | Source condition |
| --- | --- |
| `about:dns` | Unconditional in this list |
| `about:histograms` | Unconditional in this list |
| `about:memory` | Unconditional in this list |
| `about:memory-redirect` | Unconditional in this list |
| `about:objects` | Unconditional in this list |
| `about:plugins` | Unconditional in this list |
| `about:stats` | Unconditional in this list |
| `about:tcmalloc` | `defined(USE_TCMALLOC)` |
| `about:version` | Unconditional in this list |
| `about:credits` | Unconditional in this list |
| `about:terms` | Unconditional in this list |
| `about:sync` | Unconditional in this list |

## Desktop Stable builds

We used `4.0.249.78` for the menu list. These build dates come from Chromium Dash and, for early releases, the Chrome Releases blog. You may have received the update later.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Windows | `4.1.249.1064` | 2010-04-27 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/04/stable-update-bug-and-security-fixes.html) |
| Windows | `4.1.249.1059` | 2010-04-20 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/04/stable-update-security-fixes.html) |
| Windows | `4.1.249.1045` | 2010-03-30 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/03/stable-update-disable-translate.html) |
| Windows | `4.1.249.1042` | 2010-03-23 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/03/stable-update-fix-extension-install.html) |
| Windows | `4.1.249.1036` | 2010-03-17 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/03/stable-channel-update.html) |
| Windows | `4.0.249.89` | 2010-02-10 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/02/stable-channel-update.html) |
| Windows | `4.0.249.78` | 2010-01-25 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2010/01/stable-channel-update_25.html) |
