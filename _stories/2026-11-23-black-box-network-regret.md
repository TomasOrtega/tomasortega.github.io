---
title: "A black-box reduction for network regret"
project_anchor: a-black-box-reduction-for-network-regret
description: "Our reduction turns a single node's comparator-adaptive regret guarantee into one for the whole network. Neighbors exchange predictions once per round."
image: /assets/images/network-regret-method-comparison.png
image_alt: "Average network regret falls with edge-corrected learning and stays roughly flat when nodes learn independently."
---

During my thesis, I worked on extending comparator-adaptive online learning to decentralized networks.
In our preprint, "Black-Box Comparator-Adaptive Network Regret," I think Hamid Jafarkhani and I have found the right approach! [Preprint on arXiv](https://arxiv.org/abs/2611.31032v1)

Suppose you have an online learning algorithm for a single node, with a certain comparator-adaptive regret bound.
Our black-box reduction lets you get comparator-adaptive network regret with one round of communication between neighbors per learning step.

Network regret evaluates each node's prediction on every node's loss. That matters when predictions are used elsewhere in the network.
Juliette Achddou, Cesa-Bianchi, and Qiu also make a case for using it in decentralized learning. [Their paper](https://arxiv.org/abs/2411.16477)

In our earlier work, we had to bound a pairwise disagreement term.
This was painful because the analysis used a linearly growing number of gossip steps per round. [Earlier work]({{ '/blog/#parameter-free-decentralized-learning' | relative_url }})

In this work, we show that we can bound pairwise disagreement with the graph's weighted total variation.
Each node can compute its contribution to the total variation by just talking to its immediate neighbors!

The second ingredient was constructing a reduction that relates the total-variation-penalized problem to the original problem.
We were inspired by Ashok Cutkosky and Francesco Orabona's [paper on black-box reductions](https://arxiv.org/abs/1802.06293).

Giving every pair of neighbors the same weight in the feedback update works on any connected, undirected graph without preprocessing.
With a little preprocessing, we can adapt these weights to the network topology and improve the constants in the regret bound.

{% include project-figure.html
  src=page.image
  alt=page.image_alt
  width="650"
  href="https://arxiv.org/pdf/2611.31032v1#page=9"
  caption="In a synthetic experiment with eight nodes, average network regret falls with the edge correction (blue) and stays roughly flat when nodes learn independently (orange). Green is the centralized baseline."
  credit="Black-Box Comparator-Adaptive Network Regret, Figure 3"
%}

The experiment code and Lean formalization are [on GitHub](https://github.com/TomasOrtega/comparator-adaptive-network-regret).
