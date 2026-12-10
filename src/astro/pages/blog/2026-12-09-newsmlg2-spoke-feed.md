---
layout: ../../layouts/BlogPostLayout.astro
date: 2026-12-09
authors:
  - Essenfont


title: "essenfont: every Unicode 17 codepoint in a single OpenType Collection"
description: "A single redistributable OpenType Collection covering every assigned Unicode 17 codepoint — approximately 131,000 characters — built with Ruby and fontisan, released under the OFL."
---

A font that claims coverage of a script makes a testable claim: every assigned
codepoint is rendered, or the skipped codepoints are named. essenfont makes
the maximal claim — a single redistributable OpenType Collection (OTC)
covering every assigned Unicode 17 codepoint, approximately 131,000
characters, in one file.

The collection is produced by an engineering
pipeline rather than by tracing: Ruby and fontisan assemble the OTC, and the
pipeline is published under the SIL Open Font License.

essenfont is developed
under the essenfont organization; the collection, the sources, and the
coverage documentation are available on this site and in the repository.
