# How to find changed experiments in `chrome://flags`

[All guides](README.md) · [Experiments screenshot timeline](../screenshots/pages/flags.md)

Open `chrome://flags` to inspect the experiments exposed by the installed build. Search by feature name or by the flag identifier if you have it. The page shows the current selection for each listed experiment. Compare the selection with **Default**. An explicit selection records an override even if the default behavior happens to match it.

If a behavior changed after a flag was edited, record the full Chrome version and the flag's selected value. Reproduce the issue in a temporary profile before changing settings in your normal profile. A flag's availability can vary by version and platform.

Compare the screenshots to see changes in the search box, page tabs, and controls. The gallery captures the Experiments page in its baseline state, with the navigation and the first visible entries. [Chrome for Developers on flags](https://developer.chrome.com/docs/web-platform/chrome-flags)
