# `chrome://discards` — Investigate reloading tabs

Start with **Settings → Performance** and check Memory Saver. Chrome can free a background tab’s memory and reload it on return.

**[Chrome 159](../releases/chrome-159.md)** · Internal Debugging Page URLs (Configuration enabled)

## What to check

**Caution.** Chrome for Testing 159.0.8154.59 on macOS arm64 closed when the collector opened this page. Use the earlier screenshots if you have work open. A registered entry does not guarantee a successful visit.

[Troubleshooting guide](../guides/tabs.md)

## Screenshots and changes

- [Discards adds a Memory tab](../screenshots/visual-changes.md#discards-adds-a-memory-tab)
- [Discards separates freeze and discard eligibility](../screenshots/visual-changes.md#discards-separates-freeze-and-discard-eligibility)
- [Screenshot timeline for `chrome://discards`](../screenshots/pages/discards.md)

## Where this address appears

Select a version to see the build and source. Each row covers consecutive releases that list this address. It may have existed earlier, and some builds list pages that won’t open.

| Versions | Source | List | Status |
| --- | --- | --- | --- |
| [Chrome 135](../releases/chrome-135.md) – [Chrome 159](../releases/chrome-159.md) | Browser test | Internal Debugging Page URLs | Configuration enabled |
| [Chrome 122](../releases/chrome-122.md) – [Chrome 134](../releases/chrome-134.md) | Browser test | Chrome URL index hosts | Listed |
| [Chrome 120](../releases/chrome-120.md) – [Chrome 121](../releases/chrome-121.md) | Chromium source | Chrome URL index hosts | Source registration |
| [Chrome 113](../releases/chrome-113.md) – [Chrome 119](../releases/chrome-119.md) | Browser test | Chrome URL index hosts | Listed |
| [Chrome 83](../releases/chrome-83.md) – [Chrome 112](../releases/chrome-112.md) | Chromium source | Chrome URL index hosts | Source registration |
| [Chrome 16](../releases/chrome-16.md) – [Chrome 81](../releases/chrome-81.md) | Chromium source | Chrome URL index hosts | Source registration |

## Related pages

[`chrome://crashes`](crashes.md) · [`chrome://settings`](settings.md) · [`chrome://chrome-urls`](chrome-urls.md)

[Updated Master List](../../README.md#updated-master-list) · [All URL histories](README.md) · [How we verify menus](../about.md)
