# About Chrome Secret Menus

[**@sparkyrider**](https://github.com/sparkyrider) created and maintains this independent field guide to Chrome’s hidden menus. It started as a list of internal addresses. Today it also tracks how the pages change, so you can tell whether a missing setting moved, disappeared or depends on your build.

[Updated Master List](../README.md#updated-master-list) · [Release archive](README.md) · [Troubleshooting guides](guides/README.md) · [Star the project on GitHub](https://github.com/sparkyrider/chrome-secret-menus)

## How we check a menu

1. **Identify the release.** Start with Google’s [desktop release announcements](https://chromereleases.googleblog.com/) and the [version catalog](../data/releases/desktop-stable.json). Each shipped milestone has one indexed build. A platform or patch listing alone does not mean we ran that build.
2. **Record the evidence.** When possible, run Chrome for Testing with a temporary profile and record the index, exact build, platform and settings. Earlier inventories use pinned Chromium source. Chrome 1 uses a same-era revision and carries a separate label. [See the evidence for each release](README.md#how-to-read-the-evidence).
3. **Compare like with like.** An address can be registered but disabled. A site, feature, profile or policy can change what opens. The [URL history](urls/README.md) distinguishes source observations from live captures. An address may have existed before our first observation.
4. **Show what changed.** The [visual comparisons](screenshots/visual-changes.md) identify the exact browser builds on both sides. We use crops and occasional callouts to point out a changed control. A caption and a link to the original capture preserve context. [Screenshot coverage](screenshots/coverage.md) distinguishes archived Chromium from Chrome for Testing.

## How to cite this guide

Credit **Chrome Secret Menus by @sparkyrider** and link to the specific page or comparison. For a version claim, include the build, platform and evidence type. To preserve a particular revision, open the source on GitHub and press **Y** to get a permanent link.

## Corrections and contributions

[Report a correction](https://github.com/sparkyrider/chrome-secret-menus/issues/new) with the address, exact version and operating system. Remove private paths, browsing history and account information before sharing screenshots or logs. The [contribution guide](../CONTRIBUTING.md) describes the review process.

Copyright © 2023 sparkyrider. See the [MIT license](../LICENSE). Chrome and Chromium are projects of their respective owners. This project is independent of Google.
