# What happened to the Events viewer in `chrome://net-internals`?

[All guides](README.md) · [Network Internals timeline](../screenshots/pages/net-internals.md) · [NetLog export timeline](../screenshots/pages/net-export.md)

To record network events, use `chrome://net-export` to capture a NetLog and a separate viewer to inspect it. In our Linux snapshots, Chromium 70.0.3538.0 still showed a live Events table. Chromium 71.0.3578.0 directed readers to the separate tools. [Compare the Events panels](../screenshots/visual-changes.md#network-internals-moves-event-viewing-to-a-separate-tool) · [Chromium NetLog history](https://chromium.googlesource.com/website/+/0d561e32d81e2df56b93145dfa9e9f4ec16fa756/site/developers/design-documents/network-stack/netlog/index.md)

## Which network diagnostic should I use?

| Question | Where to look |
| --- | --- |
| Which network events occurred while the page was slow or failed? | `chrome://net-export` captures a NetLog for analysis. |
| Which DNS controls does this Chrome build expose? | `chrome://net-internals/#dns` opens the DNS panel when present. |
| Is Chrome reporting a policy that affects networking? | `chrome://policy` lists applicable settings and their source. |
| What happened to the old Events tab? | The old NetLog viewer moved out of Chrome. The repository tracks which network tools stayed in the page. [Menu history](../menu-history.md#networking-and-plug-ins) |

For a reproducible NetLog, start capture, reproduce the problem once, stop capture, and record the approximate start and end of the incident. Inspect exports locally before sharing them. A log may include origins, network metadata, and further sensitive data depending on capture mode. [Chromium NetLog documentation](https://www.chromium.org/for-testers/providing-network-details/)
