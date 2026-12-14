# About Chrome Secret Menus

[**@sparkyrider**](https://github.com/sparkyrider) started Chrome Secret Menus as a list of `chrome://` addresses. If a setting disappears after an update, you can now look up your version, check the previous menu list and compare screenshots.

[Updated Master List](../README.md#updated-master-list) · [Release archive](README.md) · [Troubleshooting guides](guides/README.md) · [Star the project on GitHub](https://github.com/sparkyrider/chrome-secret-menus)

## How we check a menu

We pick one desktop build per major version using [Google’s release announcements](https://chromereleases.googleblog.com/) and the [build list](../data/releases/desktop-stable.json). When we can run that build, we open `chrome://chrome-urls` in a fresh Chrome for Testing profile. Otherwise, we check the Chromium source. [The archive](README.md#sources) lists the method for each version and explains the exception for Chrome 1.

The [URL history](urls/README.md) shows when we first found an address. It may have been there earlier. Chrome can also list a page that your profile, policies or feature settings prevent you from opening.

[Side-by-side screenshots](screenshots/visual-changes.md) show what moved. Each caption links to the original image. Check [screenshot coverage](screenshots/coverage.md) to see which builds came from Chrome for Testing and which came from Chromium.

## How to cite this guide

Credit **Chrome Secret Menus by @sparkyrider** and link to the specific page or comparison. Include the build, platform and whether you used a screenshot, a browser test or the source code. To preserve a particular revision, open the source on GitHub and press **Y** to get a permanent link.

## Corrections and contributions

[Report a correction](https://github.com/sparkyrider/chrome-secret-menus/issues/new/choose) with the address, exact version and operating system. Remove private paths, browsing history and account information before sharing screenshots or logs. The [contribution guide](../CONTRIBUTING.md) describes the review process.

Copyright © 2023 sparkyrider. See the [MIT license](../LICENSE). Chrome and Chromium are projects of their respective owners. This project is independent of Google.
