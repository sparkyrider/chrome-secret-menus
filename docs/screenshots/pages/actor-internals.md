# Actor Internals

`chrome://actor-internals` · [Screenshot gallery](../README.md) · [Milestone coverage](../coverage.md)

<a name="newest-covered-milestone"></a>

## Latest screenshot

Chrome for Testing · `159.0.8154.59` · macOS arm64 · captured 2026-12-14 · [Chromium revision](https://chromium.googlesource.com/chromium/src/+/feb46ee808abee961e9321277b70b55697d3f8ad) · [Official binary](https://storage.googleapis.com/chrome-for-testing-public/159.0.8154.59/mac-arm64/chrome-mac-arm64.zip).

![Actor Internals in Chrome for Testing 159.0.8154.59](../images/f3/f35a2dcc132ce7559b9e9335dd3c31fc5075ed4dd26b5e7b98538aa9ef8addf4.webp)

*Chrome 159. Actor Internals at `chrome://actor-internals/` with internal debugging enabled.*

<a name="capture-evidence-by-image"></a>

## Screenshots by build

We took a screenshot in each build. Builds share a row when the image and settings match.

| Builds | Product | Platform | Debugging | Displayed address | Screenshot |
| --- | --- | --- | --- | --- | --- |
| [`159.0.8154.59`](../builds/chrome-for-testing-159.0.8154.59-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/f3/f35a2dcc132ce7559b9e9335dd3c31fc5075ed4dd26b5e7b98538aa9ef8addf4.webp) |
| [`158.0.8127.36`](../builds/chrome-for-testing-158.0.8127.36-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/94/944aeb37a286fa36d8fbb93c47acb0631bab4c11202c433596c1482f0883033f.webp) |
| [`157.0.8103.38`](../builds/chrome-for-testing-157.0.8103.38-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/58/58f120a6ed77ece009a5250be394471acb058bf97ef42bb9e5ce234f09fbb1cd.webp) |
| [`156.0.8078.47`](../builds/chrome-for-testing-156.0.8078.47-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/e5/e55e8b95e8c057e06d977b0aeb89dc80354c268cbe3ff5059a9f67a96f00713b.webp) |
| [`155.0.8059.39`](../builds/chrome-for-testing-155.0.8059.39-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/a6/a6f2407f5be0fb77fa66862848ad2edf8b6740c31dc547ac27e00c4fc42d531b.webp) |
| [`154.0.8037.57`](../builds/chrome-for-testing-154.0.8037.57-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/8f/8f0c7860a1a1b0f21253b475a58f129480d457f7f11b1f20046b4f67296be070.webp) |
| [`153.0.8010.36`](../builds/chrome-for-testing-153.0.8010.36-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/ab/abcb3d2bb978e0c782291e22aba06817eb961a6b415c2a6607bd63b684df787c.webp) |
| [`152.0.7977.64`](../builds/chrome-for-testing-152.0.7977.64-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/67/67e4aa4209979c25e25f1a940d420293c27935b70dfaac4145d94ad9bd9f92e6.webp) |
| [`151.0.7922.71`](../builds/chrome-for-testing-151.0.7922.71-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/7e/7ec7777b1025c430ad5e78972e146100755060089531c51e15c2707333b523e3.webp) |
| [`150.0.7871.46`](../builds/chrome-for-testing-150.0.7871.46-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/ae/ae54e2f08c3a5ab14bae7ae5e916800b4c8b812879f475e1ae28e592237a8cfe.webp) |
| [`149.0.7827.53`](../builds/chrome-for-testing-149.0.7827.53-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/74/74d35962035fd2938cccc6f1c2e0768785207b1ca5c35318e616c8cb255b5bcd.webp) |
| [`148.0.7778.96`](../builds/chrome-for-testing-148.0.7778.96-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/42/4296f1f83956a0200ae7ad9c71e34975ed3f91f84b0e27bad27ab175d5a26000.webp) |
| [`147.0.7727.55`](../builds/chrome-for-testing-147.0.7727.55-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/e9/e97bb9be174f4d940c02880026afd52b1cd227f0ec1c2ef0ebd1b29419d0bc27.webp) |
| [`146.0.7680.80`](../builds/chrome-for-testing-146.0.7680.80-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/5a/5a2a22cd7b5c9e2afbba7d34464f13aa85c27ab0fd09ffddbd9f4ac9e6937528.webp) |
| [`145.0.7632.45`](../builds/chrome-for-testing-145.0.7632.45-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/93/93e67fe65c7d534653c7673516d106c813e88541b60df0896104f182e8ca64d5.webp) |
| [`144.0.7559.59`](../builds/chrome-for-testing-144.0.7559.59-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/22/226dde8a54ea01fa1fb3f5d427aa6fc3cd2a3ac944c4216dbc8b9908d0f5928b.webp) |
| [`143.0.7499.40`](../builds/chrome-for-testing-143.0.7499.40-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/35/35f8baa2171f0de487ae58792f9f97b7c2611268a5afa4d4498b3e2b3adf3b66.webp) |
| [`142.0.7444.59`](../builds/chrome-for-testing-142.0.7444.59-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/2f/2ff22a9f43090712c091ceea0884d4dd484917fb1d96fa0d0d8e9511b8038635.webp) |
| [`141.0.7390.54`](../builds/chrome-for-testing-141.0.7390.54-macos-arm64.md) · [`140.0.7339.80`](../builds/chrome-for-testing-140.0.7339.80-macos-arm64.md) · [`139.0.7258.66`](../builds/chrome-for-testing-139.0.7258.66-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/ea/eab73a275d102ed650dc982a2f9ab204415fc24af46ac6f0833da1799d32ca34.webp) |

<!-- Generated by scripts/render-screenshots.mjs. -->
