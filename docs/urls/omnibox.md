# `chrome://omnibox` — Find the renamed address bar diagnostic

In Chrome 157 the old address redirects to `chrome://omnibox-internals`. The destination requires the internal debugging switch.

**[Chrome 159](../releases/chrome-159.md)** · Absent from this index. Check aliases and redirects.

## What to check

Compare the [rename and redirect evidence](../menu-history.md#recent-retirements-renames-and-gates) with the earlier screenshot timeline. The old name can still resolve after leaving the index.

[Troubleshooting guide](../guides/chrome-urls.md)

## Screenshots and changes

- [Screenshot timeline for `chrome://omnibox`](../screenshots/pages/omnibox.md)

## Where this address appears

Each range covers consecutive observations. Follow a version for its build and source. A registration alone cannot confirm that a page opens. The archive records observations, so the first one may be later than the actual introduction.

| Milestones | Evidence | List | Observed state |
| --- | --- | --- | --- |
| [Chrome 135](../releases/chrome-135.md) – [Chrome 156](../releases/chrome-156.md) | Browser capture | Internal Debugging Page URLs | Configuration enabled |
| [Chrome 122](../releases/chrome-122.md) – [Chrome 134](../releases/chrome-134.md) | Browser capture | Chrome URL index hosts | Listed |
| [Chrome 120](../releases/chrome-120.md) – [Chrome 121](../releases/chrome-121.md) | Release source | Chrome URL index hosts | Source registration |
| [Chrome 113](../releases/chrome-113.md) – [Chrome 119](../releases/chrome-119.md) | Browser capture | Chrome URL index hosts | Listed |
| [Chrome 83](../releases/chrome-83.md) – [Chrome 112](../releases/chrome-112.md) | Release source | Chrome URL index hosts | Source registration |
| [Chrome 18](../releases/chrome-18.md) – [Chrome 81](../releases/chrome-81.md) | Release source | Chrome URL index hosts | Source registration |

## Related pages

[`chrome://omnibox-internals`](omnibox-internals.md) · [`chrome://chrome-urls`](chrome-urls.md)

[Updated Master List](../../README.md#updated-master-list) · [All URL histories](README.md) · [How we verify menus](../about.md)
