---
title: "Truly decentralized learning on directed graphs"
project_anchor: truly-decentralized-learning-on-directed-graphs
---

Decentralized optimization algorithms typically require bidirectional communication between nodes.

For directed networks and non-convex losses, existing algorithms required each node to know how many listeners it had—its out-degree.
We proposed a [line of work](https://github.com/TomasOrtega/DT-GO) that avoids this requirement.

The framework also naturally accommodates network delays: we can add imaginary nodes to model delayed communication and use the same analysis to obtain convergence guarantees.

{% include project-figure.html
  src="/assets/images/delay_example.png"
  alt="Directed graph with delays"
  width="300"
  href="https://arxiv.org/abs/2405.19513"
  title="Tomàs Ortega, delay example"
  caption="An example of a directed graph with delays. The imaginary nodes (dashed) model communication delays."
%}
