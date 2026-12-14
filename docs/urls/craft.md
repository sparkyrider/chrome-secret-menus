# `chrome://craft` — Why Craft is disabled

Chrome 159 lists Craft among regular URLs. It was disabled in the clean Chrome for Testing profile. The internal debugging switch does not control this entry.

**[Chrome 159](../releases/chrome-159.md)** · Chrome URL index hosts (Disabled)

## What to check

Check the [separate Craft feature requirement](https://chromium.googlesource.com/chromium/src/+/refs/tags/159.0.8154.59/chrome/browser/ui/webui/craft/craft_ui.cc#22). The screenshot shows registration only.

[Troubleshooting guide](../guides/chrome-urls.md)

## Screenshots and changes

- [Craft appears in the URL index](../screenshots/visual-changes.md#craft-appears-in-the-url-index)
- [Screenshot timeline for `chrome://chrome-urls`](../screenshots/pages/chrome-urls.md)

## Where this address appears

Each range covers consecutive observations. Follow a version for its build and source. A registration alone cannot confirm that a page opens. The archive records observations, so the first one may be later than the actual introduction.

| Milestones | Evidence | List | Observed state |
| --- | --- | --- | --- |
| [Chrome 159](../releases/chrome-159.md) | Browser capture | Chrome URL index hosts | Disabled |

## Related pages

[`chrome://chrome-urls`](chrome-urls.md) · [`chrome://version`](version.md)

[Updated Master List](../../README.md#updated-master-list) · [All URL histories](README.md) · [How we verify menus](../about.md)
