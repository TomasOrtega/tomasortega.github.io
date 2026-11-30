---
title: "Maintaining communication while entering the Martian atmosphere"
project_anchor: maintaining-communication-while-entering-the-martian-atmosphere
---

During the Entry, Descent, and Landing phase of rover missions to Mars, communication is lost because of the large Doppler shift caused by the spacecraft's rapid deceleration in the Martian atmosphere.
During my time at JPL, we proposed [a system](https://ieeexplore.ieee.org/document/9438418) that tracks this Doppler shift to maintain communications throughout the phase.

This system will be implemented in the next generation of NASA's spacecraft radios.

As part of this work, we also derived an analytical approximation for the frequency-error standard deviation of phase-locked loops, which is of independent interest.

{% include project-figure.html
  src="/assets/images/mars-edl.jpg"
  alt="Mars Entry, Descent, and Landing visualization"
  width="480"
  href="https://commons.wikimedia.org/wiki/File:675608main_edl20120809-full.jpg"
  title="NASA/JPL-Caltech, public domain, via Wikimedia Commons"
  caption="Mars Entry, Descent, and Landing. Our system helps most during peak deceleration."
  credit="NASA/JPL-Caltech, public domain, via Wikimedia Commons"
%}
