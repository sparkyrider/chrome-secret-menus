# `chrome://net-export` — Capture a Chrome network log

Start logging, reproduce the connection problem once, then stop logging. Write down when the failure happened so you can locate the relevant events in a NetLog viewer.

**[Chrome 159](../releases/chrome-159.md)** · Chrome URL index hosts (Enabled)

## What to check

Check the output format your viewer supports. The Chrome 152 comparison shows the additional NDJSON option. Logs can contain sensitive browsing information. Keep them local and review before sharing.

[Troubleshooting guide](../guides/network.md)

## Screenshots and changes

- [NetLog export offers NDJSON](../screenshots/visual-changes.md#netlog-export-offers-ndjson)
- [Screenshot timeline for `chrome://net-export`](../screenshots/pages/net-export.md)

## Where this address appears

Each range covers consecutive observations. Follow a version for its build and source. A registration alone cannot confirm that a page opens. The archive records observations, so the first one may be later than the actual introduction.

| Milestones | Evidence | List | Observed state |
| --- | --- | --- | --- |
| [Chrome 135](../releases/chrome-135.md) – [Chrome 159](../releases/chrome-159.md) | Browser capture | Chrome URL index hosts | Enabled |
| [Chrome 122](../releases/chrome-122.md) – [Chrome 134](../releases/chrome-134.md) | Browser capture | Chrome URL index hosts | Listed |
| [Chrome 120](../releases/chrome-120.md) – [Chrome 121](../releases/chrome-121.md) | Release source | Chrome URL index hosts | Source registration |
| [Chrome 113](../releases/chrome-113.md) – [Chrome 119](../releases/chrome-119.md) | Browser capture | Chrome URL index hosts | Listed |
| [Chrome 83](../releases/chrome-83.md) – [Chrome 112](../releases/chrome-112.md) | Release source | Chrome URL index hosts | Source registration |
| [Chrome 26](../releases/chrome-26.md) – [Chrome 81](../releases/chrome-81.md) | Release source | Chrome URL index hosts | Source registration |

## Related pages

[`chrome://net-internals`](net-internals.md) · [`chrome://version`](version.md)

[Updated Master List](../../README.md#updated-master-list) · [All URL histories](README.md) · [How we verify menus](../about.md)
