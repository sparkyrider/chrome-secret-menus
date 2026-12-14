# `chrome://gpu` — Read the GPU report

Start with **Graphics Feature Status**. Check Video Decode for playback issues or WebGL for a rendering issue. Each row can report a different acceleration status.

**[Chrome 159](../releases/chrome-159.md)** · Chrome URL index hosts (Enabled)

## What to check

Looking for **Copy Report to Clipboard**? The Chrome 117 capture shows that button. In Chrome 118, **Download Report to File** replaces it. Review the report before sharing device details.

[Troubleshooting guide](../guides/gpu.md)

## Screenshots and changes

- [The GPU report lists TreesInViz](../screenshots/visual-changes.md#the-gpu-report-lists-treesinviz)
- [The GPU report switches to a file download](../screenshots/visual-changes.md#the-gpu-report-switches-to-a-file-download)
- [The GPU report lists Skia Graphite](../screenshots/visual-changes.md#the-gpu-report-lists-skia-graphite)
- [Screenshot timeline for `chrome://gpu`](../screenshots/pages/gpu.md)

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

[`chrome://media-internals`](media-internals.md) · [`chrome://settings`](settings.md) · [`chrome://version`](version.md)

[Updated Master List](../../README.md#updated-master-list) · [All URL histories](README.md) · [How we verify menus](../about.md)
