---
title: "mini-Lean-agent: a coding-agent baseline for Lean"
project_anchor: mini-lean-agent-a-coding-agent-baseline-for-lean
description: "Our Lean agent uses Bash to edit proofs and run Lean. We checked the final submissions with Lean FRO's comparator."
image: /assets/images/mini-lean-agent-workflow.png
image_alt: "Workflows for mini-Lean-agent and AxProverBase."
---

[mini-Lean-agent](https://github.com/TomasOrtega/mini-lean-agent) is a lightweight theorem-proving agent for Lean tasks built on [mini-SWE-agent](https://github.com/SWE-agent/mini-swe-agent).
Final submissions are verified with [Lean FRO's comparator](https://github.com/leanprover/comparator).
With this agent, we showed that modern LLMs do not need a complicated agent architecture to solve Lean problems.

Our [preprint](https://arxiv.org/abs/2610.17331) was submitted to arXiv on October 12, 2026.
Similar ideas appeared in independent work around the same time: [ReuF2F](https://arxiv.org/abs/2610.27046), submitted on October 19, introduced [Leanimum-agent](https://github.com/cmu-l3/Leanimum-agent), and [h1: A Taste of the Bitter Lesson in Automated Theorem Proving](https://arxiv.org/abs/2610.35962), submitted on October 25, introduced the h1 agent.

{% include project-figure.html
  src="/assets/images/mini-lean-agent-workflow.png"
  alt="Workflow comparison: mini-lean-agent uses bash to edit and check Lean proofs; AxProverBase uses specialized modules and tools."
  width="650"
  href="https://arxiv.org/pdf/2610.17331#page=2"
  title="Agent interfaces in mini-lean-agent and AxProverBase"
  caption="mini-lean-agent vs the previous simple agent baseline, AxProverBase"
  credit="mini-Lean-agent preprint, Figure 1"
%}
