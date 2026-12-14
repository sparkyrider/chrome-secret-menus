# Chrome 2

[Release archive](../README.md) · [URL history](../urls/README.md) · [Screenshot coverage](../screenshots/coverage.md) · [Chrome 3 →](chrome-3.md) · [← Chrome 1](chrome-1.md)

**Stable announcement** · [May 21, 2009](https://chromereleases.googleblog.com/2009/05/stable-update-google-chrome-2017228.html) · Build used `2.0.172.28`

**Menu list** · [Chromium source](https://chromium.googlesource.com/chromium/src/+/50599ad70bb9e4d4423a16858951bab06ee923ac) · [Download URLs (JSON)](../../data/source/chrome-2.json).

We read the menu list from Chromium source. The table shows any build conditions exactly as written in the code. We haven’t checked which pages open in this Chrome build.

## Changes from the previous release

We used a different method for [Chrome 1](chrome-1.md) (Chromium (Dec 2008)). We can’t tell from these lists alone which URLs changed.

## URL inventory

### Historical About handler routes

**Source** · [`StartDataRequest`](https://chromium.googlesource.com/chromium/src/+/50599ad70bb9e4d4423a16858951bab06ee923ac/chrome/browser/browser_about_handler.cc#395).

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

We used `2.0.172.28` for the menu list. These build dates come from Chromium Dash and, for early releases, the Chrome Releases blog. You may have received the update later.

| Platform | Version | Record date (UTC for Dash) | Previous feed version | Chromium revision | Source |
| --- | --- | --- | --- | --- | --- |
| Windows | `2.0.172.43` | 2009-08-25 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2009/08/stable-update-security-fixes.html) |
| Windows | `2.0.172.37` | 2009-07-16 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2009/07/stable-beta-update-bug-fixes.html) |
| Windows | `2.0.172.33` | 2009-06-22 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2009/06/stable-beta-update-security-fix.html) |
| Windows | `2.0.172.31` | 2009-06-09 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2009/06/stable-update-2-webkit-security-fixes.html) |
| Windows | `2.0.172.28` | 2009-05-21 | — | — | [Chrome Releases](https://chromereleases.googleblog.com/2009/05/stable-update-google-chrome-2017228.html) |
