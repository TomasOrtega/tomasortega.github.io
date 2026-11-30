---
title: "Privacy-preserving error feedback for distributed learning"
project_anchor: privacy-preserving-error-feedback-for-distributed-learning
---

Practical distributed learning often uses aggressive, biased compression for communication from clients to the server.
Guaranteeing convergence, however, typically requires client-specific control variates for error feedback.

Per-client control variates undermine privacy guarantees and scale poorly with the number of clients.
To address this, we proposed [a framework](https://arxiv.org/abs/2512.22623) that uses previous *aggregated* client updates for feedback.
This permits highly aggressive compression without the privacy and scaling problems of client-specific control variates.
The open-source code is available [on GitHub](https://github.com/TomasOrtega/CAFe).

{% include project-figure.html
  src="/assets/images/mermaid.png"
  alt="Aggregate error feedback block diagram"
  width="400"
  href="https://github.com/TomasOrtega/CAFe"
  title="Tomàs Ortega, aggregate error feedback diagram"
  caption="Compressed aggregate error feedback block diagram."
%}
