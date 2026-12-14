# Optimization Guide Internals

`chrome://optimization-guide-internals` · [Screenshot gallery](../README.md) · [Milestone coverage](../coverage.md)

<a name="newest-covered-milestone"></a>

## Latest screenshot

Chrome for Testing · `159.0.8154.59` · macOS arm64 · captured 2026-12-14 · [Chromium revision](https://chromium.googlesource.com/chromium/src/+/feb46ee808abee961e9321277b70b55697d3f8ad) · [Official binary](https://storage.googleapis.com/chrome-for-testing-public/159.0.8154.59/mac-arm64/chrome-mac-arm64.zip).

![Optimization Guide Internals in Chrome for Testing 159.0.8154.59](../images/5a/5aef5fa1e489cffdd453ed753a177ad8f0e215aca75ec011b45a2d9e156196bb.webp)

*Chrome 159. Optimization Guide Internals at `chrome://optimization-guide-internals/` with internal debugging enabled.*

<a name="capture-evidence-by-image"></a>

## Screenshots by build

We took a screenshot in each build. Builds share a row when the image and settings match.

| Builds | Product | Platform | Debugging | Displayed address | Screenshot |
| --- | --- | --- | --- | --- | --- |
| [`159.0.8154.59`](../builds/chrome-for-testing-159.0.8154.59-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/5a/5aef5fa1e489cffdd453ed753a177ad8f0e215aca75ec011b45a2d9e156196bb.webp) |
| [`158.0.8127.36`](../builds/chrome-for-testing-158.0.8127.36-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/cf/cf1a827d3c674a7d945c2bd0e9fd104c24901bd13e345b2ab3fc39fd364013cc.webp) |
| [`157.0.8103.38`](../builds/chrome-for-testing-157.0.8103.38-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/a4/a43a79c65ea3daef0aa9bd55f0f378bad16e4cc75d35e7401be498df6d814583.webp) |
| [`156.0.8078.47`](../builds/chrome-for-testing-156.0.8078.47-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/e6/e6e95ef15a5d822662d1927f6f3f0eb1564b6b32d8df1978dac2e005a2250148.webp) |
| [`155.0.8059.39`](../builds/chrome-for-testing-155.0.8059.39-macos-arm64.md) · [`154.0.8037.57`](../builds/chrome-for-testing-154.0.8037.57-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/b2/b2910b55b18d4dd0795da931938975f6949570fd8752c89c6a00543fa67e0f00.webp) |
| [`153.0.8010.36`](../builds/chrome-for-testing-153.0.8010.36-macos-arm64.md) · [`152.0.7977.64`](../builds/chrome-for-testing-152.0.7977.64-macos-arm64.md) · [`151.0.7922.71`](../builds/chrome-for-testing-151.0.7922.71-macos-arm64.md) · [`150.0.7871.46`](../builds/chrome-for-testing-150.0.7871.46-macos-arm64.md) · [`149.0.7827.53`](../builds/chrome-for-testing-149.0.7827.53-macos-arm64.md) · [`148.0.7778.96`](../builds/chrome-for-testing-148.0.7778.96-macos-arm64.md) · [`147.0.7727.55`](../builds/chrome-for-testing-147.0.7727.55-macos-arm64.md) · [`146.0.7680.80`](../builds/chrome-for-testing-146.0.7680.80-macos-arm64.md) · [`145.0.7632.45`](../builds/chrome-for-testing-145.0.7632.45-macos-arm64.md) · [`144.0.7559.59`](../builds/chrome-for-testing-144.0.7559.59-macos-arm64.md) · [`143.0.7499.40`](../builds/chrome-for-testing-143.0.7499.40-macos-arm64.md) · [`142.0.7444.59`](../builds/chrome-for-testing-142.0.7444.59-macos-arm64.md) · [`141.0.7390.54`](../builds/chrome-for-testing-141.0.7390.54-macos-arm64.md) · [`140.0.7339.80`](../builds/chrome-for-testing-140.0.7339.80-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/6a/6abea56d993748c2fa41bdb8bb68f045921c5af9b32cb52e0b6cdfa68cfc4a46.webp) |
| [`139.0.7258.66`](../builds/chrome-for-testing-139.0.7258.66-macos-arm64.md) · [`138.0.7204.49`](../builds/chrome-for-testing-138.0.7204.49-macos-arm64.md) · [`137.0.7151.55`](../builds/chrome-for-testing-137.0.7151.55-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/26/263a75af10918a198b5227e02f990990d95d5e28f2af4bcefb82c3ee29686108.webp) |
| [`136.0.7103.92`](../builds/chrome-for-testing-136.0.7103.92-macos-arm64.md) · [`135.0.7049.84`](../builds/chrome-for-testing-135.0.7049.84-macos-arm64.md) | Chrome for Testing | macOS arm64 | On | Requested address | [Open image](../images/c4/c4de36b81948f957f7208c73e900db9cd2baf557ac695cde545d7dc3194b8c09.webp) |
| [`134.0.6998.35`](../builds/chrome-for-testing-134.0.6998.35-macos-arm64.md) · [`133.0.6943.53`](../builds/chrome-for-testing-133.0.6943.53-macos-arm64.md) · [`132.0.6834.83`](../builds/chrome-for-testing-132.0.6834.83-macos-arm64.md) · [`131.0.6778.69`](../builds/chrome-for-testing-131.0.6778.69-macos-arm64.md) · [`130.0.6723.58`](../builds/chrome-for-testing-130.0.6723.58-macos-arm64.md) · [`129.0.6668.58`](../builds/chrome-for-testing-129.0.6668.58-macos-arm64.md) · [`128.0.6613.84`](../builds/chrome-for-testing-128.0.6613.84-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/c4/c4de36b81948f957f7208c73e900db9cd2baf557ac695cde545d7dc3194b8c09.webp) |
| [`127.0.6533.72`](../builds/chrome-for-testing-127.0.6533.72-macos-arm64.md) · [`126.0.6478.55`](../builds/chrome-for-testing-126.0.6478.55-macos-arm64.md) · [`125.0.6422.60`](../builds/chrome-for-testing-125.0.6422.60-macos-arm64.md) · [`124.0.6367.60`](../builds/chrome-for-testing-124.0.6367.60-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/6b/6baacc81bca7cd5860ddda88011e156dcdf8ca31f11237cc88c5841be1b797c5.webp) |
| [`123.0.6312.58`](../builds/chrome-for-testing-123.0.6312.58-macos-arm64.md) · [`122.0.6261.57`](../builds/chrome-for-testing-122.0.6261.57-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/1f/1f558fd06bf2c9d08a5b307be32ac0052f9b805444e3a32239b2e73bc2c9716f.webp) |
| [`121.0.6167.85`](../builds/chrome-for-testing-121.0.6167.85-linux-x64.md) | Chrome for Testing | Linux x64 | Off | Requested address | [Open image](../images/dd/dd670dbf1a6fafb413205fef611874d1aa5b473cdc1da3a6dfc2a250666a127e.webp) |
| [`119.0.6045.105`](../builds/chrome-for-testing-119.0.6045.105-macos-arm64.md) · [`118.0.5993.70`](../builds/chrome-for-testing-118.0.5993.70-macos-arm64.md) · [`117.0.5938.62`](../builds/chrome-for-testing-117.0.5938.62-macos-arm64.md) · [`116.0.5845.96`](../builds/chrome-for-testing-116.0.5845.96-macos-arm64.md) · [`115.0.5790.98`](../builds/chrome-for-testing-115.0.5790.98-macos-arm64.md) · [`114.0.5735.90`](../builds/chrome-for-testing-114.0.5735.90-macos-arm64.md) · [`113.0.5672.63`](../builds/chrome-for-testing-113.0.5672.63-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/37/371033b0f1b17934403a501da96a6d379d27a1bbbbf69edd6c348cf361d5d08a.webp) |
| [`112.0.5615.0`](../builds/chromium-112.0.5615.0-macos-arm64.md) · [`111.0.5563.0`](../builds/chromium-111.0.5563.0-macos-arm64.md) · [`110.0.5481.0`](../builds/chromium-110.0.5481.0-macos-arm64.md) · [`107.0.5304.0`](../builds/chromium-107.0.5304.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/37/371033b0f1b17934403a501da96a6d379d27a1bbbbf69edd6c348cf361d5d08a.webp) |
| [`106.0.5249.0`](../builds/chromium-106.0.5249.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/1e/1e3350b891a3489a7ea709aa073d5d9167112d0ae07d910276385a9145da50db.webp) |
| [`105.0.5195.0`](../builds/chromium-105.0.5195.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/7f/7f92cb26b344bc14c8be355ce746856a9e3b287c5cadda6a4d3cfed64c299b2d.webp) |
| [`104.0.5112.0`](../builds/chromium-104.0.5112.0-macos-arm64.md) · [`103.0.5060.0`](../builds/chromium-103.0.5060.0-macos-arm64.md) · [`102.0.5005.0`](../builds/chromium-102.0.5005.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/a6/a6d12705d02877f34c59d632f1ac86c97911ea78c00ff4e9065c5f6a8182e6b1.webp) |

<!-- Generated by scripts/render-screenshots.mjs. -->
