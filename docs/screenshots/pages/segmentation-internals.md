# Segmentation Internals

`chrome://segmentation-internals` · [Screenshot gallery](../README.md) · [Milestone coverage](../coverage.md)

<a name="newest-covered-milestone"></a>

## Latest screenshot

Chrome for Testing · `159.0.8154.59` · macOS arm64 · captured 2026-12-14 · [Chromium revision](https://chromium.googlesource.com/chromium/src/+/feb46ee808abee961e9321277b70b55697d3f8ad) · [Official binary](https://storage.googleapis.com/chrome-for-testing-public/159.0.8154.59/mac-arm64/chrome-mac-arm64.zip).

![Segmentation Internals in Chrome for Testing 159.0.8154.59](../images/ac/ac85bd8b644c71fa6b545fd5a74e02a64d893668e752e53efa88170c5de1fad9.webp)

*Chrome 159. Segmentation Internals at `chrome://segmentation-internals/`.*

<a name="capture-evidence-by-image"></a>

## Screenshots by build

We took a screenshot in each build. Builds share a row when the image and settings match.

| Builds | Product | Platform | Debugging | Displayed address | Screenshot |
| --- | --- | --- | --- | --- | --- |
| [`159.0.8154.59`](../builds/chrome-for-testing-159.0.8154.59-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/ac/ac85bd8b644c71fa6b545fd5a74e02a64d893668e752e53efa88170c5de1fad9.webp) |
| [`158.0.8127.36`](../builds/chrome-for-testing-158.0.8127.36-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/f5/f5232c13db5b3bf60d206c848cc2054957ac5b8f1da8df086fabf3748e2189c2.webp) |
| [`157.0.8103.38`](../builds/chrome-for-testing-157.0.8103.38-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/c9/c9f71ef4b3bfa2ed8a191334fb5cd0ebc971206c23e88993abfe2f2926ddf14d.webp) |
| [`156.0.8078.47`](../builds/chrome-for-testing-156.0.8078.47-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/c8/c8d6bd5b70addc3cab980c114e2944e5a08a4a936b3f34772b18a880dbda3e66.webp) |
| [`155.0.8059.39`](../builds/chrome-for-testing-155.0.8059.39-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/38/38a95d04db00a9dac3e01df9ba2bdf66af3ab922903e47b7a1fedae59b3ad90f.webp) |
| [`154.0.8037.57`](../builds/chrome-for-testing-154.0.8037.57-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/7b/7bd54ca9efddf46cd9cb5916939c2b6f5b6606fd1384c6438d12198c9b9e14fc.webp) |
| [`153.0.8010.36`](../builds/chrome-for-testing-153.0.8010.36-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/72/722cd065b3b4ae09a36d5f858d489d1e193ef242cdd70ebd0c7ddc775a01d29e.webp) |
| [`152.0.7977.64`](../builds/chrome-for-testing-152.0.7977.64-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/d2/d23e0519096593de95404e5d667395dfbedaeae98ae2b6c4a0d36dcbfac5a2b2.webp) |
| [`151.0.7922.71`](../builds/chrome-for-testing-151.0.7922.71-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/b6/b65b1759eca32122455eef19d82337316cd7122171668c2ed302727674edc1ca.webp) |
| [`150.0.7871.46`](../builds/chrome-for-testing-150.0.7871.46-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/8b/8b0024d00d97113a7bca22079c8ffa7001a947412b8b152c11a35c53faabdcda.webp) |
| [`149.0.7827.53`](../builds/chrome-for-testing-149.0.7827.53-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/1b/1bca96c5ab0058bf586d229ab77263dc11aa1eea01a61f7d1285db90ae266ae7.webp) |
| [`148.0.7778.96`](../builds/chrome-for-testing-148.0.7778.96-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/70/70c0631d1c5bfa92dc6bce93014393a4243f9f99213aa12a9ae3fa1971aff22b.webp) |
| [`147.0.7727.55`](../builds/chrome-for-testing-147.0.7727.55-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/c0/c08152c003c9d7bdae454f271c4d992f2c8122a7ad675c771730a127064ea5ce.webp) |
| [`146.0.7680.80`](../builds/chrome-for-testing-146.0.7680.80-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/b5/b55836ee064474d47722a9f6e202f965b248e5e20dabc244199b8e919726f72e.webp) |
| [`145.0.7632.45`](../builds/chrome-for-testing-145.0.7632.45-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/97/9732b9a6409943d40b35cfd0a37d86e5d23c826b5677c182377d28644ed2057e.webp) |
| [`144.0.7559.59`](../builds/chrome-for-testing-144.0.7559.59-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/36/36b07aa3a90f6ba8123b18bde9cf1c6c6ecb494d9ddc92a4855dca6dcdcb5dca.webp) |
| [`143.0.7499.40`](../builds/chrome-for-testing-143.0.7499.40-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/31/31207fd8de1b3cc93cc264a0026bb936b0cefd44ca1ec9bd6e25d76194d55593.webp) |
| [`142.0.7444.59`](../builds/chrome-for-testing-142.0.7444.59-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/6a/6afc8d6c048c26a5dab2aeb8e89e14f6fa2eeacb05967e2d713fa1918fa26b91.webp) |
| [`141.0.7390.54`](../builds/chrome-for-testing-141.0.7390.54-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/d6/d62e417f45cf64c25b641a8957eea0ca25124a467f4f14610a061518f0a558da.webp) |
| [`140.0.7339.80`](../builds/chrome-for-testing-140.0.7339.80-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/8a/8a00cce4c9c663eeb03ab8f60b867518bbf1d8f3651b985747e1bd5f4ce6cd2f.webp) |
| [`139.0.7258.66`](../builds/chrome-for-testing-139.0.7258.66-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/00/0017c872ca0e3a65b212b1468629231e10e058e7acac9e28fc7ffa9ce2d2702d.webp) |
| [`138.0.7204.49`](../builds/chrome-for-testing-138.0.7204.49-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/9f/9f33bf6082b300509659a4f2cd9788de73497c5f73dc3bd0054550c10f33c824.webp) |
| [`137.0.7151.55`](../builds/chrome-for-testing-137.0.7151.55-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/3f/3fb640a8929989d9bc9037e3fc239b603257b3553b3732e18e809f830b758371.webp) |
| [`136.0.7103.92`](../builds/chrome-for-testing-136.0.7103.92-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/0c/0c6865de30193b4da7fb9331c61e4e02760f02e7d5d295563827b32e02b33900.webp) |
| [`135.0.7049.84`](../builds/chrome-for-testing-135.0.7049.84-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/7e/7e8c1d2ca755a4d67aff85b65fcd869d1b9cee425e72f49c4c574f10f30a1704.webp) |
| [`134.0.6998.35`](../builds/chrome-for-testing-134.0.6998.35-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/40/40995ebe773f10551ddf1501aee901169b4103771a16a853fa6446592a5de7b9.webp) |
| [`133.0.6943.53`](../builds/chrome-for-testing-133.0.6943.53-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/1e/1e5cd866befaecc4a399a30331feb35260e8533f6d0318b44aab4edab6e08229.webp) |
| [`132.0.6834.83`](../builds/chrome-for-testing-132.0.6834.83-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/4d/4d771acddd74a0a61faa3365d2837257978d3d6a1822c607cc41b15e29f33079.webp) |
| [`131.0.6778.69`](../builds/chrome-for-testing-131.0.6778.69-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/5b/5b0d3229a213a5cb8bef2884aede867b1db985e502c2f412147edbb6f88ac648.webp) |
| [`130.0.6723.58`](../builds/chrome-for-testing-130.0.6723.58-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/6a/6a09a0a55f5134a523f7e8a4edb05a2cde767f347be8df2579a4a567bcd9dab1.webp) |

<!-- Generated by scripts/render-screenshots.mjs. -->
