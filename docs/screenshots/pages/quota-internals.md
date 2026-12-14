# Quota Internals

`chrome://quota-internals` · [Screenshot gallery](../README.md) · [Milestone coverage](../coverage.md)

<a name="newest-covered-milestone"></a>

## Latest screenshot

Chrome for Testing · `159.0.8154.59` · macOS arm64 · captured 2026-12-14 · [Chromium revision](https://chromium.googlesource.com/chromium/src/+/feb46ee808abee961e9321277b70b55697d3f8ad) · [Official binary](https://storage.googleapis.com/chrome-for-testing-public/159.0.8154.59/mac-arm64/chrome-mac-arm64.zip).

![Quota Internals in Chrome for Testing 159.0.8154.59](../images/1b/1b3be3ce34b7df8e5bfd3226ae7adb72fb79667e3dd8eb0298573c478978fae0.webp)

*Chrome 159. Quota Internals at `chrome://quota-internals/`.*

<a name="capture-evidence-by-image"></a>

## Screenshots by build

We took a screenshot in each build. Builds share a row when the image and settings match.

| Builds | Product | Platform | Debugging | Displayed address | Screenshot |
| --- | --- | --- | --- | --- | --- |
| [`159.0.8154.59`](../builds/chrome-for-testing-159.0.8154.59-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/1b/1b3be3ce34b7df8e5bfd3226ae7adb72fb79667e3dd8eb0298573c478978fae0.webp) |
| [`158.0.8127.36`](../builds/chrome-for-testing-158.0.8127.36-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/90/9012dbe6b1fdaae02148e36de15dc749d47872edc924d2e9fe948a77b851a1b5.webp) |
| [`157.0.8103.38`](../builds/chrome-for-testing-157.0.8103.38-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/73/7310723213ba903d0ef8bed7c63c84efffbe4f4fea762ac7d9f7e6d34d4c647e.webp) |
| [`156.0.8078.47`](../builds/chrome-for-testing-156.0.8078.47-macos-arm64.md) · [`154.0.8037.57`](../builds/chrome-for-testing-154.0.8037.57-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/ba/bab34778f98c48eb99b0bdab4f00215cbd65078fae3765e71a96a1e4e48328df.webp) |
| [`155.0.8059.39`](../builds/chrome-for-testing-155.0.8059.39-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/13/132b67a440d89f8d108470914caee7472d6f46adf42363d37e2bbb088f7350ae.webp) |
| [`153.0.8010.36`](../builds/chrome-for-testing-153.0.8010.36-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/dc/dca1818056358d354ff55bd74f5c16a4ef9118fb276525857ebfd2b71d9dc2f9.webp) |
| [`152.0.7977.64`](../builds/chrome-for-testing-152.0.7977.64-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/ae/ae34f31dcb85f8925028f62b9ecbd2a4d7ce5669b39a1af940338467c2db27ef.webp) |
| [`151.0.7922.71`](../builds/chrome-for-testing-151.0.7922.71-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/fd/fde9be58e2ae215db04a7dd4c1f86ccbc013924ce1dd5b74cecbffedb6b9b16b.webp) |
| [`150.0.7871.46`](../builds/chrome-for-testing-150.0.7871.46-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/3e/3e9678326d53892a1a254a3e5146fd08bef9b151ce8c21de36c7478463ef3ea8.webp) |
| [`149.0.7827.53`](../builds/chrome-for-testing-149.0.7827.53-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/fd/fd66bfb2baa8197797b85d5d92ea66447bed1b162a15dfcdc14e120e3b62175c.webp) |
| [`148.0.7778.96`](../builds/chrome-for-testing-148.0.7778.96-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/88/882285fc8e986a02935aa47fcb4eee9b739e8ba6173e185411fe9fdab55122d0.webp) |
| [`147.0.7727.55`](../builds/chrome-for-testing-147.0.7727.55-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/3c/3c05a48e83b69026323190cc438fa66573ceac01ccedcdb54809dc91563cd4ab.webp) |
| [`146.0.7680.80`](../builds/chrome-for-testing-146.0.7680.80-macos-arm64.md) · [`145.0.7632.45`](../builds/chrome-for-testing-145.0.7632.45-macos-arm64.md) · [`144.0.7559.59`](../builds/chrome-for-testing-144.0.7559.59-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/64/6450eb5287cb4903daec738b710d14ca4bae16a40c765b792671748c262fcb55.webp) |
| [`143.0.7499.40`](../builds/chrome-for-testing-143.0.7499.40-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/bc/bcaa9ff48185284233e3332a6d6b45252376042a997a1a74cfb98060e2256dd6.webp) |
| [`142.0.7444.59`](../builds/chrome-for-testing-142.0.7444.59-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/63/634cb0359ded9c682d32829ce58204320fc2efefba24d311e36bd6d69f16dccc.webp) |
| [`141.0.7390.54`](../builds/chrome-for-testing-141.0.7390.54-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/7a/7ad2d2364311dc0e016bf5c23bd9b0f5ff58dfcaebea8e686d659b8d6ed98d13.webp) |
| [`140.0.7339.80`](../builds/chrome-for-testing-140.0.7339.80-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/8e/8ec0c68ea70e391aa98f5d2532de82ffa887fe5ab5441ba0d83d371828f104d5.webp) |
| [`139.0.7258.66`](../builds/chrome-for-testing-139.0.7258.66-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/d6/d64c35b5b8bf0271c9dc695032be4794e6910682b1eace4ec9f1cd7182433a1c.webp) |
| [`138.0.7204.49`](../builds/chrome-for-testing-138.0.7204.49-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/4c/4cd2ef42f787032d1dbbca1e8d51691ec1fcc6edd2e6e90383e9ca93387d8e7b.webp) |
| [`137.0.7151.55`](../builds/chrome-for-testing-137.0.7151.55-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/d5/d5e303f916d415e9431d1230e688350be7528a32d44a3fad131ffdd95834aff9.webp) |
| [`136.0.7103.92`](../builds/chrome-for-testing-136.0.7103.92-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/30/3091e629bd687f39506281624d8be4ee40e039a50c0f85ef6e17811162397955.webp) |
| [`135.0.7049.84`](../builds/chrome-for-testing-135.0.7049.84-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/cf/cf289de9881e26b5388e2fa8b38921c481c9a11a9931e815c261f5edc9e68e9c.webp) |
| [`134.0.6998.35`](../builds/chrome-for-testing-134.0.6998.35-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/01/016ae0e3207285f25270ff8da5aae8da2708c6abdfac2a0f278127d77bde20d0.webp) |
| [`133.0.6943.53`](../builds/chrome-for-testing-133.0.6943.53-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/35/352efe4fb5af7ac8806ae0b52cf35657b07f49d22ab66c78a1de49dbe2c7ceb0.webp) |
| [`132.0.6834.83`](../builds/chrome-for-testing-132.0.6834.83-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/5f/5ff3557fc142231698a458189753b5ce8dea2c220b55c7c40d3bc470733d5188.webp) |
| [`131.0.6778.69`](../builds/chrome-for-testing-131.0.6778.69-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/99/99339efc2c6ab4800f326b9e5ae6cc95af522037e90520fa8a8f098b9f0688f0.webp) |
| [`130.0.6723.58`](../builds/chrome-for-testing-130.0.6723.58-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/16/1639372d3d263afcf932dde850f87ad1153eb19a0181cd8e3384aec11f70389f.webp) |
| [`129.0.6668.58`](../builds/chrome-for-testing-129.0.6668.58-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/82/8225bb72a1fc1778e37851f86df81c5c6845e62c8a0b98201eaf2f37cb743171.webp) |
| [`128.0.6613.84`](../builds/chrome-for-testing-128.0.6613.84-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/e3/e3c6ee617c8d8d60ffda03865492fcde86186d81bf562f311b6289204ee79f14.webp) |
| [`127.0.6533.72`](../builds/chrome-for-testing-127.0.6533.72-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/67/675a258fcea9d6281dc484933c964f23719f9ac2e8c546f0abbedf1405e9b783.webp) |
| [`126.0.6478.55`](../builds/chrome-for-testing-126.0.6478.55-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/eb/eb41ef69c19be4150493c926be24a6f973b2585197b05cd91031598414543476.webp) |
| [`125.0.6422.60`](../builds/chrome-for-testing-125.0.6422.60-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/87/87302b3e6c4a28fa3d9a5deded19a884be18cf1496c6a03846548012866b3f90.webp) |
| [`124.0.6367.60`](../builds/chrome-for-testing-124.0.6367.60-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/20/20e0da7ef2e37b5f70c1429d1d2acae93396fb2a30e0a8de26ce1cc39e085fc9.webp) |
| [`123.0.6312.58`](../builds/chrome-for-testing-123.0.6312.58-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/5c/5c96b0ff87ccf6594b501f2e37d52d68be937285f45ce6cad88ced1e74c7d913.webp) |
| [`122.0.6261.57`](../builds/chrome-for-testing-122.0.6261.57-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/4f/4fa1a1d37eab6069a4133a336e1fdd5c10af9031968c541f9eda04140b08b87e.webp) |
| [`121.0.6167.85`](../builds/chrome-for-testing-121.0.6167.85-linux-x64.md) | Chrome for Testing | Linux x64 | Off | Requested address | [Open image](../images/1a/1af3cb10cc8b26bad740f09fe2e98ab2cad3562ae8753eb1224112e1484a33fe.webp) |
| [`119.0.6045.105`](../builds/chrome-for-testing-119.0.6045.105-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/31/318166499907d113de2085eaccb7f4bb6a4fa908cadacf4d39aaff58a934dabb.webp) |
| [`118.0.5993.70`](../builds/chrome-for-testing-118.0.5993.70-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/cd/cde130762c83a726852087da5ad84ddb8a86b072cd280c80a45e34d8b02ab892.webp) |
| [`117.0.5938.62`](../builds/chrome-for-testing-117.0.5938.62-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/8f/8fb81cdc2a916993dc22b0d711c971f15d7c1670f502bd6991fe6d7db902ff3d.webp) |
| [`116.0.5845.96`](../builds/chrome-for-testing-116.0.5845.96-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/3b/3b44f7638fc78d4175e9dc1f57e637b8a185f1c9e9ea67e0938ad387d23cb288.webp) |
| [`115.0.5790.98`](../builds/chrome-for-testing-115.0.5790.98-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/ed/edebe100651a92119b790324a7fe14ac31ac2c6d57f793afc3cd7233a39a7900.webp) |
| [`114.0.5735.90`](../builds/chrome-for-testing-114.0.5735.90-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/9e/9edc116c45e152904ea7298c8f793718c02fe35e0c31fe08f1bf898afc97605f.webp) |
| [`113.0.5672.63`](../builds/chrome-for-testing-113.0.5672.63-macos-arm64.md) | Chrome for Testing | macOS arm64 | Off | Requested address | [Open image](../images/02/0215172a094915e8c805c59e4cf7d8234e22eb8219951a1355a2ff8c974e3871.webp) |
| [`112.0.5615.0`](../builds/chromium-112.0.5615.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/fe/fee47ee56606ae8d2ec56f112428182d6359d1138bde45d4c55c20f216d63bae.webp) |
| [`111.0.5563.0`](../builds/chromium-111.0.5563.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/82/8206cf059871be75b067c0064bd06020b461c6f47639af463ccdd78bfaaef6dc.webp) |
| [`110.0.5481.0`](../builds/chromium-110.0.5481.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/47/47667ac5f219b83e6eba349f82c6348c4fa82e77cc737619ca32a25b97d1b367.webp) |
| [`107.0.5304.0`](../builds/chromium-107.0.5304.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/a1/a148caa68d45fca7715f08db048776e2a14580761c5b991f0af4448172b68f47.webp) |
| [`106.0.5249.0`](../builds/chromium-106.0.5249.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/fc/fc87fcd182cb832e9a61812881141d0fa781e82184e8063bb8ae45c784f4e92c.webp) |
| [`105.0.5195.0`](../builds/chromium-105.0.5195.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/20/20f5c8d02c8aa683d1c705ff8370cfdc9afc3694996ca3c61bdb1c4100bfabe1.webp) |
| [`104.0.5112.0`](../builds/chromium-104.0.5112.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/2d/2d264924d4e61aec4fc5be1de236890af44d938e634175518a86edfc6c445c70.webp) |
| [`103.0.5060.0`](../builds/chromium-103.0.5060.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/c4/c4dbc7668d7df7bdffe9da7f1267f4b3c2009d690732e5c064b853891b08b96a.webp) |
| [`102.0.5005.0`](../builds/chromium-102.0.5005.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/2a/2a89bc0ec5984bdd17a591e424c5e8399391acfc5deeb86790f69291d8c19932.webp) |
| [`101.0.4951.0`](../builds/chromium-101.0.4951.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/fc/fc64d4f9ddf7f36ccb50f54881b5b03bb8cad3add4c2a277fa2aec350e7d4bd1.webp) |
| [`100.0.4896.0`](../builds/chromium-100.0.4896.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/d4/d469d9596eaa6cc12d6c14b776336d963e3febb17779bbe34a0115da4be84f37.webp) |
| [`99.0.4844.0`](../builds/chromium-99.0.4844.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/6f/6f60a999c834aa075d3f14a8ccd1e99f9ff417408e0e537ed74076a480add9d9.webp) |
| [`98.0.4758.0`](../builds/chromium-98.0.4758.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/42/424baba1922b9d0af47f14be2bcff8bd6f0c54018eca48c888cc1e0e100dbf69.webp) |
| [`97.0.4692.0`](../builds/chromium-97.0.4692.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/e3/e399845436f39004cab719658b4f99d5c45b04815460969dd968f55177cd1a00.webp) |
| [`96.0.4664.0`](../builds/chromium-96.0.4664.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/90/90c3c779f57092d0dd54de7290242c58bfc19d6e0cf0519b82e9948002e1d3c2.webp) |
| [`95.0.4638.0`](../builds/chromium-95.0.4638.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/30/3052fde3634da7311a197ed761a9f576e247f0df46e868b1269f563181cb4a18.webp) |
| [`94.0.4606.0`](../builds/chromium-94.0.4606.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/b8/b859fdf00488ea9f0bd3b8daeea85364c668accba51f5fa5345bc882adbecbfd.webp) |
| [`93.0.4577.0`](../builds/chromium-93.0.4577.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/17/17b2d76d14d8e1897a438d81b374b58023322ef674406c0bf6c54f32fefe063e.webp) |
| [`92.0.4515.0`](../builds/chromium-92.0.4515.0-macos-arm64.md) | Chromium | macOS arm64 | Off | Requested address | [Open image](../images/ce/cebcc85cdb9e1c640d44a89f743fc5d16213489a7ee08bcbfd521044b622931b.webp) |

<!-- Generated by scripts/render-screenshots.mjs. -->
