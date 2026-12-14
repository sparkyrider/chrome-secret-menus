# `chrome://chrome-urls` — Find hidden Chrome menus

Enter `chrome://chrome-urls` in the address bar. The list comes from the browser you are running. `chrome://about` opens the same index. A disabled entry appears as text.

**[Chrome 159](../releases/chrome-159.md)** · Chrome URL index hosts (Enabled)

## What to check

The Chrome 134 and 135 captures show the transition to a separate internal debugging list. If a page is still disabled after the switch is on, check for a separate feature or profile requirement.

[Troubleshooting guide](../guides/chrome-urls.md)

## Screenshots and changes

- [Craft appears in the URL index](../screenshots/visual-changes.md#craft-appears-in-the-url-index)
- [Two addresses appear in the debugging index](../screenshots/visual-changes.md#two-addresses-appear-in-the-debugging-index)
- [Content Settings appears in the debugging index](../screenshots/visual-changes.md#content-settings-appears-in-the-debugging-index)
- [The URL index adds an internal debugging switch](../screenshots/visual-changes.md#the-url-index-adds-an-internal-debugging-switch)
- [Screenshot timeline for `chrome://chrome-urls`](../screenshots/pages/chrome-urls.md)

## Where this address appears

Each range covers consecutive observations. Follow a version for its build and source. A registration alone cannot confirm that a page opens. The archive records observations, so the first one may be later than the actual introduction.

| Milestones | Evidence | List | Observed state |
| --- | --- | --- | --- |
| [Chrome 135](../releases/chrome-135.md) – [Chrome 159](../releases/chrome-159.md) | Browser capture | Chrome URL index hosts | Enabled |
| [Chrome 122](../releases/chrome-122.md) – [Chrome 134](../releases/chrome-134.md) | Browser capture | Chrome URL index hosts | Listed |
| [Chrome 120](../releases/chrome-120.md) – [Chrome 121](../releases/chrome-121.md) | Release source | Chrome URL index hosts | Source registration |
| [Chrome 113](../releases/chrome-113.md) – [Chrome 119](../releases/chrome-119.md) | Browser capture | Chrome URL index hosts | Listed |
| [Chrome 83](../releases/chrome-83.md) – [Chrome 112](../releases/chrome-112.md) | Release source | Chrome URL index hosts | Source registration |
| [Chrome 14](../releases/chrome-14.md) – [Chrome 81](../releases/chrome-81.md) | Release source | Chrome URL index hosts | Source registration |

## Related pages

[`chrome://version`](version.md) · [`chrome://flags`](flags.md) · [`chrome://policy`](policy.md)

[Updated Master List](../../README.md#updated-master-list) · [All URL histories](README.md) · [How we verify menus](../about.md)
