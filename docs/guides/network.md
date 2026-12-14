# Network diagnostics in Chrome

[All guides](README.md) · [Network Internals timeline](../screenshots/pages/net-internals.md) · [NetLog export timeline](../screenshots/pages/net-export.md)

Choose the page that matches the question you are trying to answer.

| Question | Where to look |
| --- | --- |
| Which network events occurred while the page was slow or failed? | `chrome://net-export` captures a NetLog for analysis. |
| Which DNS controls does this Chrome build expose? | `chrome://net-internals/#dns` opens the DNS panel when present. |
| Is Chrome reporting a policy that affects networking? | `chrome://policy` lists applicable settings and their source. |
| What happened to the old Events tab? | The old NetLog viewer moved out of Chrome. The repository tracks which network tools stayed in the page. [Menu history](../menu-history.md#networking-and-plug-ins) |

For a reproducible NetLog, start capture, reproduce the problem once, stop capture, and record the approximate start and end of the incident. Inspect exports locally before sharing them. A log may include origins, network metadata, and further sensitive data depending on capture mode. [Chromium NetLog documentation](https://www.chromium.org/for-testers/providing-network-details/)

The older `chrome://net-internals` handled event collection and viewing. The current toolchain puts capture in `chrome://net-export` and analysis in the external viewer. Compare the Chromium 70 and 71 Events panels to see where the workflow changed. [Events viewer before and after](../screenshots/visual-changes.md#network-internals-moves-event-viewing-to-a-separate-tool) · [Chromium NetLog design and history](https://chromium.googlesource.com/website/+/0d561e32d81e2df56b93145dfa9e9f4ec16fa756/site/developers/design-documents/network-stack/netlog/index.md)
