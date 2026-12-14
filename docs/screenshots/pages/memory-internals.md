# Memory Internals

`chrome://memory-internals` · [Screenshot gallery](../README.md) · [Milestone coverage](../coverage.md)

<a name="newest-covered-milestone"></a>

## Latest screenshot

Chrome for Testing · `153.0.8010.36` · macOS arm64 · captured 2026-11-23 · [Chromium revision](https://chromium.googlesource.com/chromium/src/+/507c6ee3e2f3b2ca0e660547e5b9ea4820c67f4c) · [Official binary](https://storage.googleapis.com/chrome-for-testing-public/153.0.8010.36/mac-arm64/chrome-mac-arm64.zip).

![Memory Internals in Chrome for Testing 153.0.8010.36](../images/18/18b377dbabcd2c46f3967e79db46843b8ce595c182877cc66e9bbaf259a9db0f.webp)

*Chrome 153. Memory Internals at `chrome://memory-internals/` with internal debugging enabled.*

<a name="capture-evidence-by-image"></a>

## Screenshots by build

We took a screenshot in each build. Builds share a row when the image and settings match.

| Builds | Product | Platform | Debugging | Displayed address | Screenshot |
| --- | --- | --- | --- | --- | --- |
| [`153.0.8010.36`](../builds/chrome-for-testing-153.0.8010.36-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/18/18b377dbabcd2c46f3967e79db46843b8ce595c182877cc66e9bbaf259a9db0f.webp) |
| [`152.0.7977.64`](../builds/chrome-for-testing-152.0.7977.64-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/f6/f64828faee2974a66e167f4af55a4ce202a07e06f1e223a2a0ea740c14a5c172.webp) |
| [`151.0.7922.71`](../builds/chrome-for-testing-151.0.7922.71-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/95/95e1112313732d1bad1afe6ed2d39c24d8f7652dae39343809aa9e84a6667f51.webp) |
| [`150.0.7871.46`](../builds/chrome-for-testing-150.0.7871.46-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/e3/e3249f79b8ba255aab2adf1cce91ff78dad588a31c71f29de0483efb9b0052fb.webp) |
| [`149.0.7827.53`](../builds/chrome-for-testing-149.0.7827.53-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/1a/1a30be65a879aabc44a923029882a57904c12c3c766491a9df92dcb0baddc5c6.webp) |
| [`148.0.7778.96`](../builds/chrome-for-testing-148.0.7778.96-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/d4/d4ab747fce70015f29da4d2c7cb2991bdca67bca7b0ea41b8e672e85e4dd2050.webp) |
| [`147.0.7727.55`](../builds/chrome-for-testing-147.0.7727.55-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/97/97043e27e9a009c70211ad35acf6a7ef617bb35e101e7d5e7ce8a4e12e4e8e1b.webp) |
| [`146.0.7680.80`](../builds/chrome-for-testing-146.0.7680.80-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/4e/4e1677a686f2cf119f9d1854f5fda09a408a9f6289ce893019f7710893699e62.webp) |
| [`145.0.7632.45`](../builds/chrome-for-testing-145.0.7632.45-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/7a/7a5e48178ad1142d17a08d329dccf566dd0a6d03c5c692193a77818fd7dd3c8b.webp) |
| [`144.0.7559.59`](../builds/chrome-for-testing-144.0.7559.59-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/eb/eb1aea8ba71f778939943b9d0012ae7feebf4cc72f7f96e7e931107209bf9be7.webp) |
| [`143.0.7499.40`](../builds/chrome-for-testing-143.0.7499.40-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/75/753bebc94ecb12e6163f13e41e1cff62ae6bdc94621604a218643bca843655b1.webp) |
| [`142.0.7444.59`](../builds/chrome-for-testing-142.0.7444.59-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/71/71fe91961ac902b84a797cb29c0dbc38c76c2c1d8d0ae715c070d1de070a1fb9.webp) |
| [`141.0.7390.54`](../builds/chrome-for-testing-141.0.7390.54-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/f4/f426aec131f821e843fcb8955761b92831d8330d3e6dce1a442bf023d2bed7ec.webp) |
| [`140.0.7339.80`](../builds/chrome-for-testing-140.0.7339.80-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/0a/0ae2c85029162a6fe2c6855e01bf727baa330debe03f047e013310a5bf9693c1.webp) |
| [`139.0.7258.66`](../builds/chrome-for-testing-139.0.7258.66-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/1d/1d39c2dcffa8976f45259de2815d4a092e9f4c8498e159427670f9fd680aa4c7.webp) |
| [`138.0.7204.49`](../builds/chrome-for-testing-138.0.7204.49-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/a1/a14a33e49979a41c4a4b64f746116d5894527aa5b175717be1883cfeed0a31dd.webp) |
| [`137.0.7151.55`](../builds/chrome-for-testing-137.0.7151.55-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/17/17e9bf5b16f58354a43ad8e6e6caa4924640addcbf0d2078fe0f81d3a3ab0245.webp) |
| [`136.0.7103.92`](../builds/chrome-for-testing-136.0.7103.92-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/30/30b5c68ddd585b5fe11ebebf8a14ac8b71f56141d4f7f524395ac420d7169e39.webp) |
| [`135.0.7049.84`](../builds/chrome-for-testing-135.0.7049.84-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/20/20d6c37e9c3c8093230c9d7ae956297c32cea9ca2820419abbd658fdd91ac9ad.webp) |
| [`134.0.6998.35`](../builds/chrome-for-testing-134.0.6998.35-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/03/03f98dd949149717b446a884ecc3414c9102a80380446455be5628b98cb8ad13.webp) |
| [`133.0.6943.53`](../builds/chrome-for-testing-133.0.6943.53-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/a7/a72da71ae28b8838347371c9196b898072338aa2acbf7452fc7db1616ec56396.webp) |
| [`132.0.6834.83`](../builds/chrome-for-testing-132.0.6834.83-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/8d/8d4c8dcfc50e063b1a279fdb260c591bad89b66480abd3ee89f29d309127eec2.webp) |
| [`131.0.6778.69`](../builds/chrome-for-testing-131.0.6778.69-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/5a/5a5d4d8679c2eb4a96b10804afba8a03b888b588dcb5aff80b6a79e44e6072e9.webp) |
| [`130.0.6723.58`](../builds/chrome-for-testing-130.0.6723.58-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/2f/2f61c3bc8d121d2bda59d36be4a94b16dd50334a4d10080527ddff801c36c822.webp) |
| [`129.0.6668.58`](../builds/chrome-for-testing-129.0.6668.58-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/ac/ac9e11698e5f1a57f1592629b581bd3a0de4542232a61634b620ae358d547d05.webp) |
| [`128.0.6613.84`](../builds/chrome-for-testing-128.0.6613.84-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/56/567e434571070f346a7a3a575989909701ac99d30d00325608568f3c9981a5d5.webp) |
| [`127.0.6533.72`](../builds/chrome-for-testing-127.0.6533.72-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/ef/efc0175ded4a04742760c55439b68e18e11f812782eac30d7c221105c7df367e.webp) |
| [`126.0.6478.55`](../builds/chrome-for-testing-126.0.6478.55-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/27/27ad0ccebd272125acae0cf7d59e3d9411712c57fc9ef6e23e8b6bc90f502a3a.webp) |

<!-- Generated by scripts/render-screenshots.mjs. -->
