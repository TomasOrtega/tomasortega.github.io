---
title: "Asynchronous federated learning meets compression"
project_anchor: asynchronous-federated-learning-meets-compression
---

In 2021, Meta announced [FedBuff](https://ai.meta.com/research/publications/federated-learning-with-buffered-asynchronous-aggregation/), a system for asynchronous federated learning with buffered aggregation.
In plain terms, the server waits for a certain number of client updates and then averages the updates in the buffer.

Its analysis did not consider communication compression, a key component of practical federated learning systems.
We proposed [an algorithm](https://github.com/TomasOrtega/FLSim) with a similar buffered asynchronous structure and a *hidden-state* feedback mechanism that supports highly aggressive communication compression.

We proved that the algorithm behaves nicely with respect to the compression parameter: the *asynchrony and compression error cross-terms are negligible* in the convergence rate.

Our analysis also revealed and fixed a bug in the original FedBuff convergence proof, without requiring its bounded-gradient assumption.
Independently, [Mohammad Taha Toghani and César A. Uribe](https://arxiv.org/abs/2210.01161) proposed another fix, though without considering compression.

{% include project-figure.html
  src="/assets/images/logistic-regression.png"
  alt="Logistic regression experiment plot with our proposed algorithm"
  width="400"
  href="https://github.com/TomasOrtega/FLSim/blob/main/logistic_regression/results/logistic_regression.png"
  title="Tomàs Ortega, logistic regression with QAFeL"
  caption="Logistic regression with our proposed algorithm. As in the synchronous regime, more local steps mean faster convergence to a more suboptimal point."
%}
