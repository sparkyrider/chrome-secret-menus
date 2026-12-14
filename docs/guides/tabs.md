# Why Chrome tabs reload and how to check Memory Saver and tab discards

[All guides](README.md) · [Tab discards timeline](../screenshots/pages/discards.md) · [Performance settings timeline](../screenshots/pages/settings-performance.md)

Chrome may reload a tab after Memory Saver has freed its memory. Start with **Settings → Performance** and check whether Memory Saver is enabled and whether the site has an exception. A renderer crash can look similar.

> [!CAUTION]
> On macOS arm64, our [Chrome for Testing 159.0.8154.59 run](../screenshots/builds/chrome-for-testing-159.0.8154.59-macos-arm64.md) closed when the collector opened `chrome://discards` in a temporary profile. We could not verify the page in that build. Start with **Settings → Performance** and the [Chrome 158 capture](../screenshots/pages/discards.md) if you have work open.

In a disposable profile, open `chrome://discards` to inspect tab lifecycle information. In builds that gate diagnostics, enable internal debugging from `chrome://chrome-urls` in the test profile first.

1. Find the tab that reloads and record its state around the occurrence. The table can include lifecycle state, visibility, and discard information.
2. Review **Settings → Performance** for **Memory Saver** and site exceptions. Compare behavior on the same version with the same tab workload.
3. If the tab crashed, inspect `chrome://crashes` for a corresponding local crash record. Page reloads, discards, and renderer crashes can produce similar symptoms.

If Ctrl+Tab switches between your last two tabs, check **Settings → Appearance**. The [Chrome 158 and 159 screenshots](../screenshots/visual-changes.md#tab-controls-move-in-appearance) show where the option moved. Switching order and tab reloads are separate behaviors.

The archive records when `chrome://discards` moved from the ordinary list to the WebUI index's internal debugging section. Chrome 135 is an observed point in that transition. [Chrome 135 changes](../releases/chrome-135.md#changes-from-the-previous-release) · [Chrome Performance settings help](https://support.google.com/chrome/answer/12929150)
