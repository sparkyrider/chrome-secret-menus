# App Service Internals

`chrome://app-service-internals` · [Screenshot gallery](../README.md) · [Milestone coverage](../coverage.md)

<a name="newest-covered-milestone"></a>

## Latest screenshot

Chrome for Testing · `159.0.8154.59` · macOS arm64 · captured 2026-12-14 · [Chromium revision](https://chromium.googlesource.com/chromium/src/+/feb46ee808abee961e9321277b70b55697d3f8ad) · [Official binary](https://storage.googleapis.com/chrome-for-testing-public/159.0.8154.59/mac-arm64/chrome-mac-arm64.zip).

![App Service Internals in Chrome for Testing 159.0.8154.59](../images/5d/5db2e40199e80db144a134418ebf6aad637d59556940fee23833c1b001436b2f.webp)

*Chrome 159. App Service Internals at `chrome://app-service-internals/`.*

<a name="capture-evidence-by-image"></a>

## Screenshots by build

We took a screenshot in each build. Builds share a row when the image and settings match.

| Builds | Product | Platform | Debugging | Displayed address | Screenshot |
| --- | --- | --- | --- | --- | --- |
| [`159.0.8154.59`](../builds/chrome-for-testing-159.0.8154.59-macos-arm64.md) · [`158.0.8127.36`](../builds/chrome-for-testing-158.0.8127.36-macos-arm64.md) · [`157.0.8103.38`](../builds/chrome-for-testing-157.0.8103.38-macos-arm64.md) · [`156.0.8078.47`](../builds/chrome-for-testing-156.0.8078.47-macos-arm64.md) · [`155.0.8059.39`](../builds/chrome-for-testing-155.0.8059.39-macos-arm64.md) · [`154.0.8037.57`](../builds/chrome-for-testing-154.0.8037.57-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/5d/5db2e40199e80db144a134418ebf6aad637d59556940fee23833c1b001436b2f.webp) |
| [`153.0.8010.36`](../builds/chrome-for-testing-153.0.8010.36-macos-arm64.md) · [`152.0.7977.64`](../builds/chrome-for-testing-152.0.7977.64-macos-arm64.md) · [`151.0.7922.71`](../builds/chrome-for-testing-151.0.7922.71-macos-arm64.md) · [`150.0.7871.46`](../builds/chrome-for-testing-150.0.7871.46-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/51/513025f9ebf87a41990a55770207e560c020b40fadec8d8d166318ea7c9639e0.webp) |
| [`149.0.7827.53`](../builds/chrome-for-testing-149.0.7827.53-macos-arm64.md) · [`148.0.7778.96`](../builds/chrome-for-testing-148.0.7778.96-macos-arm64.md) · [`147.0.7727.55`](../builds/chrome-for-testing-147.0.7727.55-macos-arm64.md) · [`146.0.7680.80`](../builds/chrome-for-testing-146.0.7680.80-macos-arm64.md) · [`145.0.7632.45`](../builds/chrome-for-testing-145.0.7632.45-macos-arm64.md) · [`144.0.7559.59`](../builds/chrome-for-testing-144.0.7559.59-macos-arm64.md) · [`143.0.7499.40`](../builds/chrome-for-testing-143.0.7499.40-macos-arm64.md) · [`142.0.7444.59`](../builds/chrome-for-testing-142.0.7444.59-macos-arm64.md) · [`141.0.7390.54`](../builds/chrome-for-testing-141.0.7390.54-macos-arm64.md) · [`140.0.7339.80`](../builds/chrome-for-testing-140.0.7339.80-macos-arm64.md) · [`139.0.7258.66`](../builds/chrome-for-testing-139.0.7258.66-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/56/5674e014f870509c7eed1e61ceb7d98a1624f256875d484e6bf0052061de499c.webp) |
| [`138.0.7204.49`](../builds/chrome-for-testing-138.0.7204.49-macos-arm64.md) · [`137.0.7151.55`](../builds/chrome-for-testing-137.0.7151.55-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/e5/e53bdb6cbd5737cd1f5c1ddfe05b059fa8d6450d2147928f0810210cdccd5a70.webp) |
| [`136.0.7103.92`](../builds/chrome-for-testing-136.0.7103.92-macos-arm64.md) · [`135.0.7049.84`](../builds/chrome-for-testing-135.0.7049.84-macos-arm64.md) · [`134.0.6998.35`](../builds/chrome-for-testing-134.0.6998.35-macos-arm64.md) · [`133.0.6943.53`](../builds/chrome-for-testing-133.0.6943.53-macos-arm64.md) · [`132.0.6834.83`](../builds/chrome-for-testing-132.0.6834.83-macos-arm64.md) · [`131.0.6778.69`](../builds/chrome-for-testing-131.0.6778.69-macos-arm64.md) · [`130.0.6723.58`](../builds/chrome-for-testing-130.0.6723.58-macos-arm64.md) · [`129.0.6668.58`](../builds/chrome-for-testing-129.0.6668.58-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/39/39b6d683d99971d6442308afceb4d80246093940d123da1bd26541aa8fa7442a.webp) |
| [`128.0.6613.84`](../builds/chrome-for-testing-128.0.6613.84-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/4d/4d325f51541af814fb9dce9a351cc9598e113548b04f38b71ec4ede08fd0587b.webp) |
| [`127.0.6533.72`](../builds/chrome-for-testing-127.0.6533.72-macos-arm64.md) · [`126.0.6478.55`](../builds/chrome-for-testing-126.0.6478.55-macos-arm64.md) · [`125.0.6422.60`](../builds/chrome-for-testing-125.0.6422.60-macos-arm64.md) · [`124.0.6367.60`](../builds/chrome-for-testing-124.0.6367.60-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/39/39bb420672f6b144146347a58bed0aaa3618e0d0b3b89c9369020d5007a7a42b.webp) |
| [`123.0.6312.58`](../builds/chrome-for-testing-123.0.6312.58-macos-arm64.md) · [`122.0.6261.57`](../builds/chrome-for-testing-122.0.6261.57-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/23/2370c6cbb2d9e2c03ed5d98088b363f74b52e5a20fb7bb5bc52fe308d2932ef9.webp) |
| [`121.0.6167.85`](../builds/chrome-for-testing-121.0.6167.85-linux-x64.md) | Chrome for Testing | Linux x64 | Off | Requested address | [Open image](../images/15/15b1cec8f1c47b69eb9b30f18e3e9bc060b6fbac092f4260d84bab062865861f.webp) |
| [`119.0.6045.105`](../builds/chrome-for-testing-119.0.6045.105-macos-arm64.md) · [`118.0.5993.70`](../builds/chrome-for-testing-118.0.5993.70-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/1f/1f5a1bafdc9089a6ac3cf6cfdb1367b0542034e7d398de1decd91310de914a09.webp) |
| [`117.0.5938.62`](../builds/chrome-for-testing-117.0.5938.62-macos-arm64.md) · [`116.0.5845.96`](../builds/chrome-for-testing-116.0.5845.96-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/ba/bac0509613a1b43deda9037da20166299c1c5a49cbd7b6c8883417c7a00e5821.webp) |
| [`115.0.5790.98`](../builds/chrome-for-testing-115.0.5790.98-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/26/2659a3307551a8eb028b9bd259d980b21482b10ddf4cade8892185697f29112a.webp) |
| [`114.0.5735.90`](../builds/chrome-for-testing-114.0.5735.90-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/d3/d306710d3afe5e364379e05f3a3495c61e723f6ec79f83257564aaeceaa1c303.webp) |
| [`113.0.5672.63`](../builds/chrome-for-testing-113.0.5672.63-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/fb/fb982eda8ad9dba016d3fa842667209a8a25360644f3fe6e82d0b8bcca31d04d.webp) |
| [`112.0.5615.0`](../builds/chromium-112.0.5615.0-macos-arm64.md) · [`111.0.5563.0`](../builds/chromium-111.0.5563.0-macos-arm64.md) · [`110.0.5481.0`](../builds/chromium-110.0.5481.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/fb/fb982eda8ad9dba016d3fa842667209a8a25360644f3fe6e82d0b8bcca31d04d.webp) |
| [`107.0.5304.0`](../builds/chromium-107.0.5304.0-macos-arm64.md) · [`106.0.5249.0`](../builds/chromium-106.0.5249.0-macos-arm64.md) · [`105.0.5195.0`](../builds/chromium-105.0.5195.0-macos-arm64.md) · [`104.0.5112.0`](../builds/chromium-104.0.5112.0-macos-arm64.md) · [`103.0.5060.0`](../builds/chromium-103.0.5060.0-macos-arm64.md) · [`102.0.5005.0`](../builds/chromium-102.0.5005.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/d3/d31281caf96dd2f798539dbb233f3796ac01e804161fd76aff0151e2e090b265.webp) |
| [`101.0.4951.0`](../builds/chromium-101.0.4951.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/66/66a8719eb17044d9adfb184ac5c02312a55189ed15610d9d76686b8c1d169595.webp) |
| [`100.0.4896.0`](../builds/chromium-100.0.4896.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/ff/ffb174dccdad9343fbf2f0801b6cd3d2c11fba6f5ca13f75a532f319dc4ad367.webp) |
| [`99.0.4844.0`](../builds/chromium-99.0.4844.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/1c/1c566d121a30fc0a3bc65696106fa32beebfd690a83a391a4f0d6325c8023d2c.webp) |
| [`98.0.4758.0`](../builds/chromium-98.0.4758.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/40/40c0ebe49a48fa1775009881bf697c9074ab75cf49e83a17c07eb5a9050df7ce.webp) |
| [`97.0.4692.0`](../builds/chromium-97.0.4692.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/50/50545710a8ba3b347e7e5a32ec6b062f7a571179dab9d29e738447916885fbeb.webp) |
| [`96.0.4664.0`](../builds/chromium-96.0.4664.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/b9/b93285bd149df9ce7331baa9879d8297b9533cd9bdf8202ef1394403c3920839.webp) |

<!-- Generated by scripts/render-screenshots.mjs. -->
