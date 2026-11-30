---
title: Norm arithmetic in Lean
---

If you have bounds for the norms of `x + y` and `x - y`, you can bound the norm of `x` by adding the two vectors to get `2 • x`. The `norm_arith` tactic searches for decompositions like this, and Lean checks the resulting proof.

```lean
import NormArith

example {E : Type*} [SeminormedAddCommGroup E] [NormedSpace ℝ E]
    (x y : E) (a b : ℝ)
    (h₁ : ‖x + y‖ ≤ a) (h₂ : ‖x - y‖ ≤ b) :
    ‖x‖ ≤ (a + b) / 2 := by
  norm_arith
```

I used AI to generate the tactic, its documentation, and a paper about the method. All three are in the [norm-arith repository](https://github.com/TomasOrtega/norm-arith).
