---
title: "Parameter-free decentralized learning"
project_anchor: parameter-free-decentralized-learning
---

Tuning learning rates is a major pain point in online learning.
In the decentralized setting, the problem is harder because nodes must coordinate with one another and may have different optimal learning rates.

In [our first paper](https://arxiv.org/abs/2510.15644), we proposed a decentralized online learning method that does not require learning rates and achieves sublinear network regret bounds.
To do this, we extended the [*parameter-free* framework from Francesco Orabona and Dávid Pál](https://arxiv.org/abs/1602.04128) with a gossip consensus scheme.
We also developed a new betting-function framework that is easier to analyze and that we believe is of independent interest.

[Follow-up work](https://arxiv.org/abs/2605.27831) introduced DECO-EF, which combines parameter-free
coin-betting predictions with compressed, difference-based gossip.
It gives the first expected sublinear network-regret guarantees for parameter-free decentralized online learning
under compressed communication, to the best of our knowledge.

The first paper's analysis requires a linear gossip schedule—in learning round *t*, we perform *t* rounds of gossip—to achieve sublinear regret bounds, which is impractical.
In our experiments, a constant number of gossip rounds worked well, so we asked whether a constant schedule could also guarantee sublinear network regret.

We followed up on that question in [A black-box reduction for network regret]({{ '/blog/#black-box-network-regret' | relative_url }}).

The code for this project is available [on GitHub](https://github.com/TomasOrtega/Deco).

{% include project-figure.html
  src="/assets/images/decentralized.png"
  alt="Decentralized learning cartoon"
  width="220"
  href="https://en.wikipedia.org/wiki/Federated_learning"
  title="MarcT0K (icons by JGraph), CC BY-SA 4.0, via Wikimedia Commons"
  caption="Decentralized learning. Each node can communicate only with its neighbors; there is no central server."
  credit="MarcT0K (icons by JGraph), via Wikimedia Commons"
  license="CC BY-SA 4.0"
  license_url="https://creativecommons.org/licenses/by-sa/4.0/"
%}
