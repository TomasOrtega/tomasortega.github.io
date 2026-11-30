---
title: "Error-correcting codes from generalized quadrangles"
project_anchor: error-correcting-codes-from-generalized-quadrangles
---

Together with Simeon Ball, we developed [a method](https://arxiv.org/pdf/2405.20524) to construct point-line incidence matrices for several families of generalized quadrangles in polynomial time.
The running times have degrees 4, 6, and 11 depending on the family—high, but still an improvement over existing exponential methods.

Using these constructions, we built what is, to our knowledge, [the largest repository of point-line incidence matrices for generalized quadrangles](https://github.com/TomasOrtega/QuasiCyclicGQs).
The matrices are also quasi-cyclic, a desirable property when constructing error-correcting codes from generalized quadrangles.
The repository includes matrices in the [.alist format](https://www.inference.org.uk/mackay/codes/alist.html) for running LDPC simulations.

{% include project-figure.html
  src="/assets/images/gq-2-2.svg"
  alt="GQ(2,2)"
  width="220"
  href="https://commons.wikimedia.org/wiki/File:GQ(2,2).svg"
  title="Wcherowi, CC BY-SA 4.0, via Wikimedia Commons"
  caption="Visualization of GQ(2,2)."
  credit="Wcherowi, via Wikimedia Commons"
  license="CC BY-SA 4.0"
  license_url="https://creativecommons.org/licenses/by-sa/4.0/"
%}
