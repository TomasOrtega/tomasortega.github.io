---
title: Commonly Cited
---

I built [Commonly Cited](https://commonly-cited.tomasortega.net/), a tool that gives the most commonly cited authors in a given paper's references.
It has a web interface and a command-line interface.

A bibliography often shortens a long author list to “et al.” The web app looks up the full list in Crossref, so those coauthors count too. The audit shows which works the app matched and which references are still unresolved.

The command-line tool can also split the credit for a reference among its authors. With that option, a paper with four authors contributes a quarter to each person's total. [Source code](https://github.com/TomasOrtega/get-commonly-cited)
