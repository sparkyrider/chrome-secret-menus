# Chrome Stable release archive

Desktop milestones through Chrome 159, researched 2026-12-14. The indexed build anchors each URL inventory. Release pages also list the Windows, macOS, and Linux build records available for that milestone.

[Current guide](../README.md) · [URL history](urls/README.md) · [Menu history highlights](menu-history.md) · [Visual changes](screenshots/visual-changes.md) · [Screenshot coverage](screenshots/coverage.md) · [How to read the evidence](#how-to-read-the-evidence) · [Release catalog JSON](../data/releases/desktop-stable.json)

## How to read the evidence

- **Runtime capture** records the index rendered by the exact macOS arm64 Chrome for Testing build in a fresh profile. Older builds expose list membership. The newer index exposes linked and disabled entries plus a separate internal debugging group.
- **Release source** uses the matching Chromium tag or versioned release commit. Source lists preserve build guards for all platforms represented in the file.
- **Contemporary source** gives same-era context for the first release using a pinned Chromium revision. Its connection to the exact Stable build is unverified.
- Record dates reflect Chromium Dash timestamps in UTC or the calendar date printed on a Chrome Releases announcement. Dash includes some staged builds and has limited Windows coverage before Chrome 48.
- A list change shows where evidence differs between indexed builds. Exact introduction, removal, and redirect history requires corroboration across patch versions and source changes.

**Coverage** · 158 shipped milestones, 45 runtime inventories, 112 release-source inventories, and 1 contemporary-source inventory.

The catalog contains **1,252 distinct version numbers** across 2,767 platform records. A version can appear once for each operating system. Only the indexed build anchors the menu comparison. Historical patch records are incomplete, especially for the earliest Windows releases.

## Chrome 159–151

| Milestone | Indexed build | Announcement | URL evidence | Build records |
| --- | --- | --- | --- | --- |
| [Chrome 159](releases/chrome-159.md) | `159.0.8154.59` | [2026-12-08](https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop_01009249016.html) | Runtime capture | 11 |
| [Chrome 158](releases/chrome-158.md) | `158.0.8127.36` | [2026-11-17](https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_01699533288.html) | Runtime capture | 27 |
| [Chrome 157](releases/chrome-157.md) | `157.0.8103.38` | [2026-11-03](https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop.html) | Runtime capture | 27 |
| [Chrome 156](releases/chrome-156.md) | `156.0.8078.47` | [2026-10-20](https://chromereleases.googleblog.com/2026/10/stable-channel-update-for-desktop_02018666648.html) | Runtime capture | 31 |
| [Chrome 155](releases/chrome-155.md) | `155.0.8059.39` | [2026-10-06](https://chromereleases.googleblog.com/2026/10/stable-channel-update-for-desktop_086471744.html) | Runtime capture | 29 |
| [Chrome 154](releases/chrome-154.md) | `154.0.8037.57` | [2026-09-22](https://chromereleases.googleblog.com/2026/09/stable-channel-update-for-desktop_0856730748.html) | Runtime capture | 29 |
| [Chrome 153](releases/chrome-153.md) | `153.0.8010.36` | [2026-09-08](https://chromereleases.googleblog.com/2026/09/stable-channel-update-for-desktop_0808145027.html) | Runtime capture | 26 |
| [Chrome 152](releases/chrome-152.md) | `152.0.7977.64` | [2026-08-25](https://chromereleases.googleblog.com/2026/08/stable-channel-update-for-desktop_0256176589.html) | Runtime capture | 28 |
| [Chrome 151](releases/chrome-151.md) | `151.0.7922.71` | [2026-07-29](https://chromereleases.googleblog.com/2026/07/stable-channel-update-for-desktop_0887107924.html) | Runtime capture | 50 |

## Chrome 150–126

| Milestone | Indexed build | Announcement | URL evidence | Build records |
| --- | --- | --- | --- | --- |
| [Chrome 150](releases/chrome-150.md) | `150.0.7871.46` | [2026-06-30](https://chromereleases.googleblog.com/2026/06/stable-channel-update-for-desktop_0175352312.html) | Runtime capture | 57 |
| [Chrome 149](releases/chrome-149.md) | `149.0.7827.53` | [2026-06-02](https://chromereleases.googleblog.com/2026/06/stable-channel-update-for-desktop.html) | Runtime capture | 46 |
| [Chrome 148](releases/chrome-148.md) | `148.0.7778.96` | [2026-05-05](https://chromereleases.googleblog.com/2026/05/stable-channel-update-for-desktop.html) | Runtime capture | 32 |
| [Chrome 147](releases/chrome-147.md) | `147.0.7727.55` | [2026-04-07](https://chromereleases.googleblog.com/2026/04/stable-channel-update-for-desktop.html) | Runtime capture | 36 |
| [Chrome 146](releases/chrome-146.md) | `146.0.7680.80` | [2026-03-13](https://chromereleases.googleblog.com/2026/03/stable-channel-update-for-desktop_13.html) | Runtime capture | 46 |
| [Chrome 145](releases/chrome-145.md) | `145.0.7632.45` | [2026-02-10](https://chromereleases.googleblog.com/2026/02/stable-channel-update-for-desktop_10.html) | Runtime capture | 42 |
| [Chrome 144](releases/chrome-144.md) | `144.0.7559.59` | [2026-01-13](https://chromereleases.googleblog.com/2026/01/stable-channel-update-for-desktop_13.html) | Runtime capture | 32 |
| [Chrome 143](releases/chrome-143.md) | `143.0.7499.40` | [2025-12-02](https://chromereleases.googleblog.com/2025/12/stable-channel-update-for-desktop.html) | Runtime capture | 35 |
| [Chrome 142](releases/chrome-142.md) | `142.0.7444.59` | [2025-10-28](https://chromereleases.googleblog.com/2025/10/stable-channel-update-for-desktop_28.html) | Runtime capture | 24 |
| [Chrome 141](releases/chrome-141.md) | `141.0.7390.54` | [2025-09-30](https://chromereleases.googleblog.com/2025/09/stable-channel-update-for-desktop_30.html) | Runtime capture | 38 |
| [Chrome 140](releases/chrome-140.md) | `140.0.7339.80` | [2025-09-02](https://chromereleases.googleblog.com/2025/09/stable-channel-update-for-desktop.html) | Runtime capture | 35 |
| [Chrome 139](releases/chrome-139.md) | `139.0.7258.66` | [2025-08-05](https://chromereleases.googleblog.com/2025/08/stable-channel-update-for-desktop.html) | Runtime capture | 30 |
| [Chrome 138](releases/chrome-138.md) | `138.0.7204.49` | [2025-06-24](https://chromereleases.googleblog.com/2025/06/stable-channel-update-for-desktop_24.html) | Runtime capture | 44 |
| [Chrome 137](releases/chrome-137.md) | `137.0.7151.55` | [2025-05-27](https://chromereleases.googleblog.com/2025/05/stable-channel-update-for-desktop_27.html) | Runtime capture | 34 |
| [Chrome 136](releases/chrome-136.md) | `136.0.7103.92` | [2025-05-06](https://chromereleases.googleblog.com/2025/05/stable-channel-update-for-desktop.html) | Runtime capture | 21 |
| [Chrome 135](releases/chrome-135.md) | `135.0.7049.84` | [2025-04-08](https://chromereleases.googleblog.com/2025/04/stable-channel-update-for-desktop_8.html) | Runtime capture | 30 |
| [Chrome 134](releases/chrome-134.md) | `134.0.6998.35` | [2025-03-04](https://chromereleases.googleblog.com/2025/03/stable-channel-update-for-desktop.html) | Runtime capture | 30 |
| [Chrome 133](releases/chrome-133.md) | `133.0.6943.53` | [2025-02-04](https://chromereleases.googleblog.com/2025/02/stable-channel-update-for-desktop.html) | Runtime capture | 31 |
| [Chrome 132](releases/chrome-132.md) | `132.0.6834.83` | [2025-01-14](https://chromereleases.googleblog.com/2025/01/stable-channel-update-for-desktop_14.html) | Runtime capture | 23 |
| [Chrome 131](releases/chrome-131.md) | `131.0.6778.69` | [2024-11-12](https://chromereleases.googleblog.com/2024/11/stable-channel-update-for-desktop_12.html) | Runtime capture | 46 |
| [Chrome 130](releases/chrome-130.md) | `130.0.6723.58` | [2024-10-15](https://chromereleases.googleblog.com/2024/10/stable-channel-update-for-desktop_15.html) | Runtime capture | 32 |
| [Chrome 129](releases/chrome-129.md) | `129.0.6668.58` | [2024-09-17](https://chromereleases.googleblog.com/2024/09/stable-channel-update-for-desktop_17.html) | Runtime capture | 31 |
| [Chrome 128](releases/chrome-128.md) | `128.0.6613.84` | [2024-08-21](https://chromereleases.googleblog.com/2024/08/stable-channel-update-for-desktop_21.html) | Runtime capture | 32 |
| [Chrome 127](releases/chrome-127.md) | `127.0.6533.72` | [2024-07-23](https://chromereleases.googleblog.com/2024/07/stable-channel-update-for-desktop_23.html) | Runtime capture | 32 |
| [Chrome 126](releases/chrome-126.md) | `126.0.6478.55` | [2024-06-11](https://chromereleases.googleblog.com/2024/06/stable-channel-update-for-desktop.html) | Runtime capture | 37 |

## Chrome 125–101

| Milestone | Indexed build | Announcement | URL evidence | Build records |
| --- | --- | --- | --- | --- |
| [Chrome 125](releases/chrome-125.md) | `125.0.6422.60` | [2024-05-15](https://chromereleases.googleblog.com/2024/05/stable-channel-update-for-desktop_15.html) | Runtime capture | 32 |
| [Chrome 124](releases/chrome-124.md) | `124.0.6367.60` | [2024-04-16](https://chromereleases.googleblog.com/2024/04/stable-channel-update-for-desktop_16.html) | Runtime capture | 50 |
| [Chrome 123](releases/chrome-123.md) | `123.0.6312.58` | [2024-03-19](https://chromereleases.googleblog.com/2024/03/stable-channel-update-for-desktop_19.html) | Runtime capture | 27 |
| [Chrome 122](releases/chrome-122.md) | `122.0.6261.57` | [2024-02-20](https://chromereleases.googleblog.com/2024/02/stable-channel-update-for-desktop_20.html) | Runtime capture | 28 |
| [Chrome 121](releases/chrome-121.md) | `121.0.6167.85` | [2024-01-23](https://chromereleases.googleblog.com/2024/01/stable-channel-update-for-desktop_23.html) | Release source | 24 |
| [Chrome 120](releases/chrome-120.md) | `120.0.6099.62` | [2023-12-05](https://chromereleases.googleblog.com/2023/12/stable-channel-update-for-desktop.html) | Release source | 35 |
| [Chrome 119](releases/chrome-119.md) | `119.0.6045.105` | [2023-10-31](https://chromereleases.googleblog.com/2023/10/stable-channel-update-for-desktop_31.html) | Runtime capture | 23 |
| [Chrome 118](releases/chrome-118.md) | `118.0.5993.70` | [2023-10-10](https://chromereleases.googleblog.com/2023/10/stable-channel-update-for-desktop_10.html) | Runtime capture | 19 |
| [Chrome 117](releases/chrome-117.md) | `117.0.5938.62` | [2023-09-12](https://chromereleases.googleblog.com/2023/09/stable-channel-update-for-desktop_12.html) | Runtime capture | 23 |
| [Chrome 116](releases/chrome-116.md) | `116.0.5845.96` | [2023-08-15](https://chromereleases.googleblog.com/2023/08/stable-channel-update-for-desktop_15.html) | Runtime capture | 29 |
| [Chrome 115](releases/chrome-115.md) | `115.0.5790.98` | [2023-07-18](https://chromereleases.googleblog.com/2023/07/stable-channel-update-for-desktop.html) | Runtime capture | 19 |
| [Chrome 114](releases/chrome-114.md) | `114.0.5735.90` | [2023-05-30](https://chromereleases.googleblog.com/2023/05/stable-channel-update-for-desktop_30.html) | Runtime capture | 20 |
| [Chrome 113](releases/chrome-113.md) | `113.0.5672.63` | [2023-05-02](https://chromereleases.googleblog.com/2023/05/stable-channel-update-for-desktop.html) | Runtime capture | 14 |
| [Chrome 112](releases/chrome-112.md) | `112.0.5615.49` | [2023-04-04](https://chromereleases.googleblog.com/2023/04/stable-channel-update-for-desktop.html) | Release source | 15 |
| [Chrome 111](releases/chrome-111.md) | `111.0.5563.64` | [2023-03-07](https://chromereleases.googleblog.com/2023/03/stable-channel-update-for-desktop.html) | Release source | 17 |
| [Chrome 110](releases/chrome-110.md) | `110.0.5481.77` | [2023-02-07](https://chromereleases.googleblog.com/2023/02/stable-channel-update-for-desktop.html) | Release source | 18 |
| [Chrome 109](releases/chrome-109.md) | `109.0.5414.74` | [2023-01-10](https://chromereleases.googleblog.com/2023/01/stable-channel-update-for-desktop.html) | Release source | 10 |
| [Chrome 108](releases/chrome-108.md) | `108.0.5359.71` | [2022-11-29](https://chromereleases.googleblog.com/2022/11/stable-channel-update-for-desktop_29.html) | Release source | 20 |
| [Chrome 107](releases/chrome-107.md) | `107.0.5304.68` | [2022-10-25](https://chromereleases.googleblog.com/2022/10/stable-channel-update-for-desktop_25.html) | Release source | 18 |
| [Chrome 106](releases/chrome-106.md) | `106.0.5249.61` | [2022-09-27](https://chromereleases.googleblog.com/2022/09/stable-channel-update-for-desktop_27.html) | Release source | 14 |
| [Chrome 105](releases/chrome-105.md) | `105.0.5195.52` | [2022-08-30](https://chromereleases.googleblog.com/2022/08/stable-channel-update-for-desktop_30.html) | Release source | 14 |
| [Chrome 104](releases/chrome-104.md) | `104.0.5112.79` | [2022-08-02](https://chromereleases.googleblog.com/2022/08/stable-channel-update-for-desktop.html) | Release source | 10 |
| [Chrome 103](releases/chrome-103.md) | `103.0.5060.53` | [2022-06-21](https://chromereleases.googleblog.com/2022/06/stable-channel-update-for-desktop_21.html) | Release source | 10 |
| [Chrome 102](releases/chrome-102.md) | `102.0.5005.61` | [2022-05-24](https://chromereleases.googleblog.com/2022/05/stable-channel-update-for-desktop_24.html) | Release source | 8 |
| [Chrome 101](releases/chrome-101.md) | `101.0.4951.41` | [2022-04-26](https://chromereleases.googleblog.com/2022/04/stable-channel-update-for-desktop_26.html) | Release source | 10 |

## Chrome 100–76

| Milestone | Indexed build | Announcement | URL evidence | Build records |
| --- | --- | --- | --- | --- |
| [Chrome 100](releases/chrome-100.md) | `100.0.4896.60` | [2022-03-29](https://chromereleases.googleblog.com/2022/03/stable-channel-update-for-desktop_29.html) | Release source | 12 |
| [Chrome 99](releases/chrome-99.md) | `99.0.4844.51` | [2022-03-01](https://chromereleases.googleblog.com/2022/03/stable-channel-update-for-desktop.html) | Release source | 12 |
| [Chrome 98](releases/chrome-98.md) | `98.0.4758.80` | [2022-02-01](https://chromereleases.googleblog.com/2022/02/stable-channel-update-for-desktop.html) | Release source | 8 |
| [Chrome 97](releases/chrome-97.md) | `97.0.4692.71` | [2022-01-04](https://chromereleases.googleblog.com/2022/01/stable-channel-update-for-desktop.html) | Release source | 6 |
| [Chrome 96](releases/chrome-96.md) | `96.0.4664.45` | [2021-11-15](https://chromereleases.googleblog.com/2021/11/stable-channel-update-for-desktop.html) | Release source | 10 |
| [Chrome 95](releases/chrome-95.md) | `95.0.4638.54` | [2021-10-19](https://chromereleases.googleblog.com/2021/10/stable-channel-update-for-desktop_19.html) | Release source | 6 |
| [Chrome 94](releases/chrome-94.md) | `94.0.4606.54` | [2021-09-21](https://chromereleases.googleblog.com/2021/09/stable-channel-update-for-desktop_21.html) | Release source | 12 |
| [Chrome 93](releases/chrome-93.md) | `93.0.4577.63` | [2021-08-31](https://chromereleases.googleblog.com/2021/08/stable-channel-update-for-desktop_31.html) | Release source | 6 |
| [Chrome 92](releases/chrome-92.md) | `92.0.4515.107` | [2021-07-20](https://chromereleases.googleblog.com/2021/07/stable-channel-update-for-desktop_20.html) | Release source | 9 |
| [Chrome 91](releases/chrome-91.md) | `91.0.4472.77` | [2021-05-25](https://chromereleases.googleblog.com/2021/05/stable-channel-update-for-desktop_25.html) | Release source | 17 |
| [Chrome 90](releases/chrome-90.md) | `90.0.4430.72` | [2021-04-14](https://chromereleases.googleblog.com/2021/04/stable-channel-update-for-desktop_14.html) | Release source | 12 |
| [Chrome 89](releases/chrome-89.md) | `89.0.4389.72` | [2021-03-02](https://chromereleases.googleblog.com/2021/03/stable-channel-update-for-desktop.html) | Release source | 15 |
| [Chrome 88](releases/chrome-88.md) | `88.0.4324.96` | [2021-01-19](https://chromereleases.googleblog.com/2021/01/stable-channel-update-for-desktop_19.html) | Release source | 15 |
| [Chrome 87](releases/chrome-87.md) | `87.0.4280.66` | [2020-11-17](https://chromereleases.googleblog.com/2020/11/stable-channel-update-for-desktop_17.html) | Release source | 10 |
| [Chrome 86](releases/chrome-86.md) | `86.0.4240.75` | [2020-10-06](https://chromereleases.googleblog.com/2020/10/stable-channel-update-for-desktop.html) | Release source | 16 |
| [Chrome 85](releases/chrome-85.md) | `85.0.4183.83` | [2020-08-25](https://chromereleases.googleblog.com/2020/08/stable-channel-update-for-desktop_25.html) | Release source | 9 |
| [Chrome 84](releases/chrome-84.md) | `84.0.4147.89` | [2020-07-14](https://chromereleases.googleblog.com/2020/07/stable-channel-update-for-desktop.html) | Release source | 12 |
| [Chrome 83](releases/chrome-83.md) | `83.0.4103.61` | [2020-05-19](https://chromereleases.googleblog.com/2020/05/stable-channel-update-for-desktop_19.html) | Release source | 12 |
| [Chrome 82](releases/chrome-82.md) | — | [2020-03-26](https://blog.chromium.org/2020/03/chrome-and-chrome-os-release-updates.html) | Skipped | — |
| [Chrome 81](releases/chrome-81.md) | `81.0.4044.92` | [2020-04-07](https://chromereleases.googleblog.com/2020/04/stable-channel-update-for-desktop_7.html) | Release source | 15 |
| [Chrome 80](releases/chrome-80.md) | `80.0.3987.87` | [2020-02-04](https://chromereleases.googleblog.com/2020/02/stable-channel-update-for-desktop.html) | Release source | 27 |
| [Chrome 79](releases/chrome-79.md) | `79.0.3945.79` | [2019-12-10](https://chromereleases.googleblog.com/2019/12/stable-channel-update-for-desktop.html) | Release source | 12 |
| [Chrome 78](releases/chrome-78.md) | `78.0.3904.70` | [2019-10-22](https://chromereleases.googleblog.com/2019/10/stable-channel-update-for-desktop_22.html) | Release source | 12 |
| [Chrome 77](releases/chrome-77.md) | `77.0.3865.75` | [2019-09-10](https://chromereleases.googleblog.com/2019/09/stable-channel-update-for-desktop.html) | Release source | 9 |
| [Chrome 76](releases/chrome-76.md) | `76.0.3809.87` | [2019-07-30](https://chromereleases.googleblog.com/2019/07/stable-channel-update-for-desktop_30.html) | Release source | 9 |

## Chrome 75–51

| Milestone | Indexed build | Announcement | URL evidence | Build records |
| --- | --- | --- | --- | --- |
| [Chrome 75](releases/chrome-75.md) | `75.0.3770.80` | [2019-06-04](https://chromereleases.googleblog.com/2019/06/stable-channel-update-for-desktop.html) | Release source | 12 |
| [Chrome 74](releases/chrome-74.md) | `74.0.3729.108` | [2019-04-23](https://chromereleases.googleblog.com/2019/04/stable-channel-update-for-desktop_23.html) | Release source | 12 |
| [Chrome 73](releases/chrome-73.md) | `73.0.3683.75` | [2019-03-12](https://chromereleases.googleblog.com/2019/03/stable-channel-update-for-desktop_12.html) | Release source | 9 |
| [Chrome 72](releases/chrome-72.md) | `72.0.3626.81` | [2019-01-29](https://chromereleases.googleblog.com/2019/01/stable-channel-update-for-desktop.html) | Release source | 15 |
| [Chrome 71](releases/chrome-71.md) | `71.0.3578.80` | [2018-12-04](https://chromereleases.googleblog.com/2018/12/stable-channel-update-for-desktop.html) | Release source | 6 |
| [Chrome 70](releases/chrome-70.md) | `70.0.3538.67` | [2018-10-16](https://chromereleases.googleblog.com/2018/10/stable-channel-update-for-desktop.html) | Release source | 12 |
| [Chrome 69](releases/chrome-69.md) | `69.0.3497.81` | [2018-09-04](https://chromereleases.googleblog.com/2018/09/stable-channel-update-for-desktop.html) | Release source | 9 |
| [Chrome 68](releases/chrome-68.md) | `68.0.3440.75` | [2018-07-24](https://chromereleases.googleblog.com/2018/07/stable-channel-update-for-desktop.html) | Release source | 9 |
| [Chrome 67](releases/chrome-67.md) | `67.0.3396.62` | [2018-05-29](https://chromereleases.googleblog.com/2018/05/stable-channel-update-for-desktop_58.html) | Release source | 12 |
| [Chrome 66](releases/chrome-66.md) | `66.0.3359.117` | [2018-04-17](https://chromereleases.googleblog.com/2018/04/stable-channel-update-for-desktop.html) | Release source | 12 |
| [Chrome 65](releases/chrome-65.md) | `65.0.3325.146` | [2018-03-06](https://chromereleases.googleblog.com/2018/03/stable-channel-update-for-desktop.html) | Release source | 9 |
| [Chrome 64](releases/chrome-64.md) | `64.0.3282.119` | [2018-01-24](https://chromereleases.googleblog.com/2018/01/stable-channel-update-for-desktop_24.html) | Release source | 13 |
| [Chrome 63](releases/chrome-63.md) | `63.0.3239.84` | [2017-12-06](https://chromereleases.googleblog.com/2017/12/stable-channel-update-for-desktop.html) | Release source | 9 |
| [Chrome 62](releases/chrome-62.md) | `62.0.3202.62` | [2017-10-17](https://chromereleases.googleblog.com/2017/10/stable-channel-update-for-desktop.html) | Release source | 12 |
| [Chrome 61](releases/chrome-61.md) | `61.0.3163.79` | [2017-09-05](https://chromereleases.googleblog.com/2017/09/stable-channel-update-for-desktop.html) | Release source | 9 |
| [Chrome 60](releases/chrome-60.md) | `60.0.3112.78` | [2017-07-25](https://chromereleases.googleblog.com/2017/07/stable-channel-update-for-desktop.html) | Release source | 12 |
| [Chrome 59](releases/chrome-59.md) | `59.0.3071.86` | [2017-06-05](https://chromereleases.googleblog.com/2017/06/stable-channel-update-for-desktop.html) | Release source | 12 |
| [Chrome 58](releases/chrome-58.md) | `58.0.3029.81` | [2017-04-19](https://chromereleases.googleblog.com/2017/04/stable-channel-update-for-desktop.html) | Release source | 9 |
| [Chrome 57](releases/chrome-57.md) | `57.0.2987.98` | [2017-03-09](https://chromereleases.googleblog.com/2017/03/stable-channel-update-for-desktop.html) | Release source | 9 |
| [Chrome 56](releases/chrome-56.md) | `56.0.2924.76` | [2017-01-25](https://chromereleases.googleblog.com/2017/01/stable-channel-update-for-desktop.html) | Release source | 6 |
| [Chrome 55](releases/chrome-55.md) | `55.0.2883.75` | [2016-12-01](https://chromereleases.googleblog.com/2016/12/stable-channel-update-for-desktop.html) | Release source | 7 |
| [Chrome 54](releases/chrome-54.md) | `54.0.2840.59` | [2016-10-12](https://chromereleases.googleblog.com/2016/10/stable-channel-update-for-desktop.html) | Release source | 12 |
| [Chrome 53](releases/chrome-53.md) | `53.0.2785.89` | [2016-08-31](https://chromereleases.googleblog.com/2016/08/stable-channel-update-for-desktop_31.html) | Release source | 16 |
| [Chrome 52](releases/chrome-52.md) | `52.0.2743.82` | [2016-07-20](https://chromereleases.googleblog.com/2016/07/stable-channel-update.html) | Release source | 6 |
| [Chrome 51](releases/chrome-51.md) | `51.0.2704.63` | [2016-05-25](https://chromereleases.googleblog.com/2016/05/stable-channel-update_25.html) | Release source | 15 |

## Chrome 50–26

| Milestone | Indexed build | Announcement | URL evidence | Build records |
| --- | --- | --- | --- | --- |
| [Chrome 50](releases/chrome-50.md) | `50.0.2661.75` | [2016-04-13](https://chromereleases.googleblog.com/2016/04/stable-channel-update_13.html) | Release source | 12 |
| [Chrome 49](releases/chrome-49.md) | `49.0.2623.75` | [2016-03-02](https://chromereleases.googleblog.com/2016/03/stable-channel-update.html) | Release source | 16 |
| [Chrome 48](releases/chrome-48.md) | `48.0.2564.82` | [2016-01-20](https://chromereleases.googleblog.com/2016/01/stable-channel-update_20.html) | Release source | 15 |
| [Chrome 47](releases/chrome-47.md) | `47.0.2526.73` | [2015-12-01](https://chromereleases.googleblog.com/2015/12/stable-channel-update.html) | Release source | 12 |
| [Chrome 46](releases/chrome-46.md) | `46.0.2490.71` | [2015-10-13](https://chromereleases.googleblog.com/2015/10/stable-channel-update.html) | Release source | 9 |
| [Chrome 45](releases/chrome-45.md) | `45.0.2454.85` | [2015-09-01](https://chromereleases.googleblog.com/2015/09/stable-channel-update.html) | Release source | 12 |
| [Chrome 44](releases/chrome-44.md) | `44.0.2403.89` | [2015-07-21](https://chromereleases.googleblog.com/2015/07/stable-channel-update_21.html) | Release source | 18 |
| [Chrome 43](releases/chrome-43.md) | `43.0.2357.65` | [2015-05-19](https://chromereleases.googleblog.com/2015/05/stable-channel-update_19.html) | Release source | 19 |
| [Chrome 42](releases/chrome-42.md) | `42.0.2311.90` | [2015-04-14](https://chromereleases.googleblog.com/2015/04/stable-channel-update_14.html) | Release source | 9 |
| [Chrome 41](releases/chrome-41.md) | `41.0.2272.76` | [2015-03-03](https://chromereleases.googleblog.com/2015/03/stable-channel-update.html) | Release source | 13 |
| [Chrome 40](releases/chrome-40.md) | `40.0.2214.91` | [2015-01-21](https://chromereleases.googleblog.com/2015/01/stable-update.html) | Release source | 16 |
| [Chrome 39](releases/chrome-39.md) | `39.0.2171.65` | [2014-11-18](https://chromereleases.googleblog.com/2014/11/stable-channel-update_18.html) | Release source | 12 |
| [Chrome 38](releases/chrome-38.md) | `38.0.2125.101` | [2014-10-07](https://chromereleases.googleblog.com/2014/10/stable-channel-update.html) | Release source | 12 |
| [Chrome 37](releases/chrome-37.md) | `37.0.2062.94` | [2014-08-26](https://chromereleases.googleblog.com/2014/08/stable-channel-update_26.html) | Release source | 11 |
| [Chrome 36](releases/chrome-36.md) | `36.0.1985.125` | [2014-07-16](https://chromereleases.googleblog.com/2014/07/stable-channel-update.html) | Release source | 6 |
| [Chrome 35](releases/chrome-35.md) | `35.0.1916.114` | [2014-05-20](https://chromereleases.googleblog.com/2014/05/stable-channel-update_20.html) | Release source | 6 |
| [Chrome 34](releases/chrome-34.md) | `34.0.1847.116` | [2014-04-08](https://chromereleases.googleblog.com/2014/04/stable-channel-update.html) | Release source | 9 |
| [Chrome 33](releases/chrome-33.md) | `33.0.1750.115` | [2014-02-20](https://chromereleases.googleblog.com/2014/02/stable-channel-update_20.html) | Release source | 13 |
| [Chrome 32](releases/chrome-32.md) | `32.0.1700.77` | [2014-01-14](https://chromereleases.googleblog.com/2014/01/stable-channel-update.html) | Release source | 9 |
| [Chrome 31](releases/chrome-31.md) | `31.0.1650.48` | [2013-11-12](https://chromereleases.googleblog.com/2013/11/stable-channel-update.html) | Release source | 9 |
| [Chrome 30](releases/chrome-30.md) | `30.0.1599.66` | [2013-10-01](https://chromereleases.googleblog.com/2013/10/stable-channel-update.html) | Release source | 9 |
| [Chrome 29](releases/chrome-29.md) | `29.0.1547.57` | [2013-08-20](https://chromereleases.googleblog.com/2013/08/stable-channel-update.html) | Release source | 12 |
| [Chrome 28](releases/chrome-28.md) | `28.0.1500.45` | [2013-06-17](https://chromereleases.googleblog.com/2013/06/stable-channel-update_17.html) | Release source | 12 |
| [Chrome 27](releases/chrome-27.md) | `27.0.1453.93` | [2013-05-21](https://chromereleases.googleblog.com/2013/05/stable-channel-release.html) | Release source | 9 |
| [Chrome 26](releases/chrome-26.md) | `26.0.1410.43` | [2013-03-26](https://chromereleases.googleblog.com/2013/03/stable-channel-update_26.html) | Release source | 7 |

## Chrome 25–1

| Milestone | Indexed build | Announcement | URL evidence | Build records |
| --- | --- | --- | --- | --- |
| [Chrome 25](releases/chrome-25.md) | `25.0.1364.97` | [2013-02-21](https://chromereleases.googleblog.com/2013/02/stable-channel-update_21.html) | Release source | 13 |
| [Chrome 24](releases/chrome-24.md) | `24.0.1312.52` | [2013-01-10](https://chromereleases.googleblog.com/2013/01/stable-channel-update.html) | Release source | 14 |
| [Chrome 23](releases/chrome-23.md) | `23.0.1271.64` | [2012-11-06](https://chromereleases.googleblog.com/2012/11/stable-channel-release-and-beta-channel.html) | Release source | 13 |
| [Chrome 22](releases/chrome-22.md) | `22.0.1229.79` | [2012-09-25](https://chromereleases.googleblog.com/2012/09/stable-channel-update_25.html) | Release source | 8 |
| [Chrome 21](releases/chrome-21.md) | `21.0.1180.57` | [2012-07-31](https://chromereleases.googleblog.com/2012/07/stable-channel-release.html) | Release source | 18 |
| [Chrome 20](releases/chrome-20.md) | `20.0.1132.43` | [2012-06-26](https://chromereleases.googleblog.com/2012/06/stable-channel-update_26.html) | Release source | 9 |
| [Chrome 19](releases/chrome-19.md) | `19.0.1084.46` | [2012-05-15](https://chromereleases.googleblog.com/2012/05/stable-channel-update.html) | Release source | 9 |
| [Chrome 18](releases/chrome-18.md) | `18.0.1025.142` | [2012-03-28](https://chromereleases.googleblog.com/2012/03/stable-channel-release-and-beta-channel.html) | Release source | 15 |
| [Chrome 17](releases/chrome-17.md) | `17.0.963.56` | [2012-02-15](https://chromereleases.googleblog.com/2012/02/chrome-stable-update.html) | Release source | 18 |
| [Chrome 16](releases/chrome-16.md) | `16.0.912.63` | [2011-12-13](https://chromereleases.googleblog.com/2011/12/stable-channel-update.html) | Release source | 9 |
| [Chrome 15](releases/chrome-15.md) | `15.0.874.102` | [2011-10-25](https://chromereleases.googleblog.com/2011/10/chrome-stable-release.html) | Release source | 12 |
| [Chrome 14](releases/chrome-14.md) | `14.0.835.163` | [2011-09-16](https://chromereleases.googleblog.com/2011/09/stable-channel-update_16.html) | Release source | 8 |
| [Chrome 13](releases/chrome-13.md) | `13.0.782.107` | [2011-08-02](https://chromereleases.googleblog.com/2011/08/stable-channel-update.html) | Release source | 13 |
| [Chrome 12](releases/chrome-12.md) | `12.0.742.91` | [2011-06-07](https://chromereleases.googleblog.com/2011/06/chrome-stable-release.html) | Release source | 12 |
| [Chrome 11](releases/chrome-11.md) | `11.0.696.57` | [2011-04-27](https://chromereleases.googleblog.com/2011/04/chrome-stable-update.html) | Release source | 15 |
| [Chrome 10](releases/chrome-10.md) | `10.0.648.127` | [2011-03-08](https://chromereleases.googleblog.com/2011/03/chrome-stable-release.html) | Release source | 18 |
| [Chrome 9](releases/chrome-9.md) | `9.0.597.84` | [2011-02-03](https://chromereleases.googleblog.com/2011/02/stable-channel-update.html) | Release source | 12 |
| [Chrome 8](releases/chrome-8.md) | `8.0.552.215` | [2010-12-02](https://chromereleases.googleblog.com/2010/12/stable-beta-channel-updates.html) | Release source | 9 |
| [Chrome 7](releases/chrome-7.md) | `7.0.517.41` | [2010-10-19](https://chromereleases.googleblog.com/2010/10/stable-channel-update.html) | Release source | 6 |
| [Chrome 6](releases/chrome-6.md) | `6.0.472.53` | [2010-09-02](https://chromereleases.googleblog.com/2010/09/stable-and-beta-channel-updates.html) | Release source | 15 |
| [Chrome 5](releases/chrome-5.md) | `5.0.375.55` | [2010-05-25](https://chromereleases.googleblog.com/2010/05/stable-channel-update.html) | Release source | 21 |
| [Chrome 4](releases/chrome-4.md) | `4.0.249.78` | [2010-01-25](https://chromereleases.googleblog.com/2010/01/stable-channel-update_25.html) | Release source | 7 |
| [Chrome 3](releases/chrome-3.md) | `3.0.195.21` | [2009-09-15](https://chromereleases.googleblog.com/2009/09/stable-channel-update.html) | Release source | 5 |
| [Chrome 2](releases/chrome-2.md) | `2.0.172.28` | [2009-05-21](https://chromereleases.googleblog.com/2009/05/stable-update-google-chrome-2017228.html) | Release source | 5 |
| [Chrome 1](releases/chrome-1.md) | `1.0.154.36` | [2008-12-11](https://chromereleases.googleblog.com/2008/12/stable-release-google-chrome-is-out-of.html) | Contemporary source | 8 |
