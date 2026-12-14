# How to check hardware acceleration and video decoding in `chrome://gpu`

[All guides](README.md) · [GPU screenshot timeline](../screenshots/pages/gpu.md)

Open `chrome://gpu` and start with **Graphics Feature Status**. Read the specific feature that matches the problem. A status for video decoding can differ from the status for compositing or WebGL.

![Graphics Feature Status from Chrome for Testing 158 on macOS arm64.](../screenshots/views/page-gpu.webp)

*Chrome 158. Graphics Feature Status shows which features use hardware acceleration on the test Mac. Download Report to File saves the diagnostic report.* · [Original capture](../screenshots/images/59/594d695bcaafb6d9d3d790bc9e4feabfd5853ef7148ac4332326ae610e561747.webp)

| Symptom | Fields to compare |
| --- | --- |
| Video playback consumes more CPU than expected | **Video Decode** in Graphics Feature Status. During playback, the relevant player entry in `chrome://media-internals` provides session-specific evidence. |
| A WebGL or WebGPU application fails to initialize | **WebGL**, **WebGL2**, or **WebGPU**, as appropriate. Check **Problems Detected** and the graphics details farther down the page. |
| Graphics stopped working after a browser or driver update | Compare Chrome version, OS, driver details, and feature status on the same device. Record whether the test runs on the physical GPU or in a VM. |

**Settings → System** contains the graphics acceleration preference when Chrome exposes it. Compare that setting with the reported feature status while troubleshooting. A single enabled or disabled line describes one graphics capability.

Chrome 117 offers **Copy Report to Clipboard**. Chrome 118 replaces it with **Download Report to File**. Compare the same section to see where **Skia Graphite** and **TreesInViz** appear across builds. [GPU report comparisons](../screenshots/pages/gpu.md)

GPU exports can reveal machine configuration and command-line values. The gallery captures the Graphics Feature Status section and the report button. [GPU timeline](../screenshots/pages/gpu.md)
