---
title: Fitting a lattice to noisy points
---

Suppose you have a set of noisy measurements in the plane and you think they came from a lattice. The code estimates an origin and two basis vectors for that lattice. It alternates between assigning integer coordinates to the measurements and refitting the basis and origin to reduce the squared error.

I implemented the fit in Python and MATLAB. The repository also has an AMPL model. [Code and examples](https://github.com/TomasOrtega/Noisy-lattice-problem)

{% include project-figure.html
  src="/assets/images/noisy-lattice-example.png"
  alt="Noisy measurements shown as circles, with crosses at the fitted lattice points and dotted lines tracing the lattice."
  width="560"
  href="https://github.com/TomasOrtega/Noisy-lattice-problem"
  caption="Circles mark the measurements. Crosses mark the points on the fitted lattice."
%}
