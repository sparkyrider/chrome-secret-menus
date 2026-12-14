# Why is a page missing or disabled in `chrome://chrome-urls`?

[All guides](README.md) · [URL index screenshot timeline](../screenshots/pages/chrome-urls.md) · [Versioned URL history](../urls/README.md)

A disabled address is registered but unavailable in this profile. A missing one may have moved, been retired or be available only on another platform. Check the [address history](../urls/README.md) and the version in `chrome://version` before changing a setting.

Enter `chrome://chrome-urls` in the address bar. The index reflects the running browser and profile. In the current guide's tested build, the ordinary section shows enabled pages as links and disabled entries as plain text. Open **Internal Debugging Page URLs** to see the separate debugging switch. [Current guide](../../README.md#start-with-chromes-own-list)

The legacy index, visible in Chrome 113 and 134, used a static list of links. Chrome 135's capture shows the WebUI index. It adds a distinct internal debugging list and includes states such as disabled entries. The historical comparisons record both list membership and movement between sections. [Chrome 134 to 135](../releases/chrome-135.md#changes-from-the-previous-release)

- **Find a page in your build.** Search the index for its host name, then compare the screenshot timeline with the relevant milestone if the layout looks different.
- **Find a page that seems missing.** Check the [current status and aliases](../../README.md#removed-renamed-and-easily-misunderstood-pages), then check the historical inventory for its latest observation. A direct alias can resolve even when the index uses a different label.
- **See the debugging switch in action.** The gallery shows the same section with the toggle off and on. Some entries have their own configuration requirements. [Switch off](../screenshots/pages/chrome-urls-debug-off.md) · [Switch on](../screenshots/pages/chrome-urls-debug-on.md)

These two captures show the switch and its effect on the same list in Chrome for Testing 158.

## Debugging off

![Internal debugging switch off, with addresses shown as plain text.](../screenshots/views/page-chrome-urls-debug-off.webp)

*Chrome 158. With debugging off, the page lists internal diagnostic addresses as plain text.* · [Original capture](../screenshots/images/c9/c977f4f2b8a94efead01ca3ef854b36bb31c118548ba6c7c27f7d6f8c192b15a.webp)

## Debugging on

![Internal debugging switch on, with supported pages shown as links.](../screenshots/views/page-chrome-urls-debug-on.webp)

*Chrome 158. Enabling debugging turns supported addresses such as Content Settings and Discards into clickable links.* · [Original capture](../screenshots/images/a6/a6b9651b9eaa7b2580fd889071a3eeaccc8d53ca991d055c756832192bbb79c4.webp)

Chrome shows debug commands in the last section of the index. Some commands can quit, hang, or crash the browser or renderer.
