---
title: Goedel-Prover-V3, a Lean agent for research-level math
description: A 27B Lean agent that runs on one GPU and proved 17 of 46 research-level ArXivLean theorems with one attempt each.
image: /assets/images/goedel-prover-v3-arxivlean.jpg
image_alt: ArXivLean solve rates by cost, with both Goedel-Prover-V3 variants on the plotted Pareto frontier.
---

We released Goedel-Prover-V3, a 27B Lean agent that runs locally on a single 80 GB GPU. [Project page](https://princeton-pli.github.io/Goedel-Prover-V3/)

I’m proud that we can now use a model for formal math even when we can’t host a TB-sized model. If you have a high-end laptop or home computer, you may be able to run it there, too.

Our benchmark results span undergraduate through research-level math.

- **PutnamBench (undergraduate)** — 99% (665 of 672, up to four attempts per problem)
- **FATE-H (graduate)** — 95% (95 of 100, one attempt)
- **FATE-X (PhD qualifying exams)** — 59% (59 of 100, one attempt), the highest score among the open-weight models in our comparison
- **ArXivLean (research level)** — 37% (17 of 46 on the June 2026 set, one attempt)

{% include project-figure.html
  src="/assets/images/goedel-prover-v3-putnambench.jpg"
  alt="PutnamBench problems solved versus token budget. Goedel-Prover-V3 reaches 665, Leanstral 1.5 reaches 587, and base Qwen3.8-27B reaches 427."
  width="530"
  href="https://x.com/parksimon0808/status/2128945032178942298"
  caption="PutnamBench problems solved as the token budget per attempt increases."
  credit="Simon Park’s announcement thread"
%}

On ArXivLean, the FP8 version set a new cost–performance frontier in our comparison at about $2 per problem. [Benchmark results](https://princeton-pli.github.io/Goedel-Prover-V3/#benchmark-performance)

{% include project-figure.html
  src=page.image
  alt=page.image_alt
  width="530"
  href="https://x.com/parksimon0808/status/2128945035768947183"
  caption="ArXivLean problems solved versus average cost per problem, with one attempt per problem."
  credit="Simon Park’s announcement thread"
%}

With [mini-Lean-agent]({{ '/blog/#mini-lean-agent' | relative_url }}), we showed that frontier models could generate formal proofs cost-effectively with a minimal harness. This time, we used that harness to generate proof trajectories with DeepSeek-V4.1-Flash on problems ranging from competitions to research math. We then fine-tuned Qwen3.8-27B in two rounds of supervised training.

Some takeaways:

- **Simplicity is your friend.** We trained on mini-Lean-agent traces, so we didn’t need to waste GPUs running Lean search tools or use complicated dependencies.
- **RL can be overkill. SFT can still drive huge gains.** We went from 64% with base Qwen to 99% with Goedel-Prover-V3 on PutnamBench at pass@4.
- **Public datasets that are often used to train are contaminated.** I’d bet a nice dinner that most closed-source models have seen these datasets in training.

The model weights, training data, and inference code are available now. The full technical report is forthcoming.

[Model weights](https://huggingface.co/PrincetonPLI/Goedel-Prover-V3) · [FP8 weights](https://huggingface.co/PrincetonPLI/Goedel-Prover-V3-FP8) · [Training data](https://huggingface.co/datasets/PrincetonPLI/Goedel-Prover-V3-train) · [Code](https://github.com/princeton-pli/Goedel-Prover-V3) · [Announcement thread](https://x.com/parksimon0808/status/2128945025480597656)
