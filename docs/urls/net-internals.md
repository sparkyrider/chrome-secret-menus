# `chrome://net-internals` — Find the old network tools

The live Events viewer moved out of Chrome. Our Linux snapshots show the viewer in Chromium 70 and a redirect notice in Chromium 71. Use `chrome://net-export` for a new network log.

**[Chrome 159](../releases/chrome-159.md)** · Chrome URL index hosts (Enabled)

## What to check

For DNS controls, look for `chrome://net-internals/#dns`. Other panels, including sockets and proxy information, vary by release. The Events tab change did not remove the entire page.

[Troubleshooting guide](../guides/network.md)

## Screenshots and changes

- [Network Internals adds Utilities](../screenshots/visual-changes.md#network-internals-adds-utilities)
- [Network Internals adds Shared Dictionaries](../screenshots/visual-changes.md#network-internals-adds-shared-dictionaries)
- [Network Internals moves event viewing to a separate tool](../screenshots/visual-changes.md#network-internals-moves-event-viewing-to-a-separate-tool)
- [Screenshot timeline for `chrome://net-internals`](../screenshots/pages/net-internals.md)

## Where this address appears

Select a version to see the build and source. Each row covers consecutive releases that list this address. It may have existed earlier, and some builds list pages that won’t open.

| Versions | Source | List | Status |
| --- | --- | --- | --- |
| [Chrome 135](../releases/chrome-135.md) – [Chrome 159](../releases/chrome-159.md) | Browser test | Chrome URL index hosts | Enabled |
| [Chrome 122](../releases/chrome-122.md) – [Chrome 134](../releases/chrome-134.md) | Browser test | Chrome URL index hosts | Listed |
| [Chrome 120](../releases/chrome-120.md) – [Chrome 121](../releases/chrome-121.md) | Chromium source | Chrome URL index hosts | Source registration |
| [Chrome 113](../releases/chrome-113.md) – [Chrome 119](../releases/chrome-119.md) | Browser test | Chrome URL index hosts | Listed |
| [Chrome 83](../releases/chrome-83.md) – [Chrome 112](../releases/chrome-112.md) | Chromium source | Chrome URL index hosts | Source registration |
| [Chrome 14](../releases/chrome-14.md) – [Chrome 81](../releases/chrome-81.md) | Chromium source | Chrome URL index hosts | Source registration |

## Related pages

[`chrome://net-export`](net-export.md) · [`chrome://policy`](policy.md)

[Updated Master List](../../README.md#updated-master-list) · [All URL histories](README.md) · [How we verify menus](../about.md)
