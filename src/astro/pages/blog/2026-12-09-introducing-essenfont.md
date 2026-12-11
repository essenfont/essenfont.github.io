---
layout: ../../layouts/BlogPostLayout.astro
date: 2026-12-09
authors:
  - Essenfont
title: "essenfont: every assigned codepoint of Unicode 17 in one distributable collection"
description: "essenfont compiles the full assigned repertoire of Unicode 17.0 — 159,801 characters — into a single redistributable OpenType Collection, built entirely from donor fonts by a Ruby and fontisan pipeline, with per-plane and per-block web builds and a coverage gate in every release."
---

A claim of script coverage is a testable claim, and text systems make it
implicit every day. When a font is selected to render a document, the
system asks it for every codepoint the document contains, and the font
answers with a glyph or with the notdef box that readers know as tofu. For
the scripts of the world's major languages, coverage is solved. For the
long tail, it is not: a document that names the Tai Yo script, a paper
that cites Sidetic, an article on the Beria Erfe script, a catalog of
Egyptian Hieroglyphs Extended-B — each of these meets the reader as a row
of empty boxes, because no font installed on the reading system covered
those codepoints.

The tail grows by design rather than by neglect. Each revision of the
Unicode Standard encodes scripts and ranges that communities have
prepared, sometimes for decades, and each encoding makes newly supported
content renderable everywhere except on systems whose fonts predate it.
Unicode 17.0 added 4,803 characters in one release. A coverage strategy
based on installing fonts for the scripts a system's users are expected
to meet therefore decays on every release of the standard, and the
reader's experience of a newly encoded script is, on the day of its
announcement, a row of boxes.

essenfont is a font project that makes the maximal coverage claim and
backcasts it with engineering. It ships every assigned codepoint of
Unicode 17.0 — 159,801 characters, per the release announcement of the
Unicode Standard — in a single redistributable OpenType Collection, one
file that a system can install as a foundation of last resort. The
collection is produced by an automated pipeline rather than by design:
every glyph is extracted from an established donor font, normalized, and
compiled, and the pipeline's verification stage refuses a release whose
character map union fails its coverage gate. The project describes itself
as the successor in spirit to the Unicode Last Resort Font, with the
decisive difference that its glyphs are real outlines drawn from real
fonts, not placeholder boxes.

## Why one file was not previously possible

The barrier that kept a universal font from existing is structural, and it
is stated in the format's own specification. TrueType records its glyph
count in a sixteen-bit field, which caps a font at 65,535 glyphs; the
assigned repertoire of Unicode 17.0 exceeds that cap by more than a
factor of two, so no single TrueType font can carry it. The traditional
workarounds — splitting coverage across families of separate fonts,
shipping per-script downloads — move the problem to the reader, who must
now know which fonts to install for which content, and to the document,
which cannot name the fonts a reader will lack.

The OpenType Collection format removes the barrier: an OTC file carries
multiple fonts in one distributable unit, and a rendering system that
opens the collection consults every face it contains. essenfont's design
follows from that capability. The repertoire is partitioned by Unicode
plane — the Basic Multilingual Plane, the Supplementary planes for
historical scripts and ideographs, and the Supplementary Punctuation
Area — each plane becomes one or more faces inside the collection, and
the planes whose content exceeds the per-face cap are partitioned
further. The Supplementary Ideographic Plane, whose CJK ideographs alone
occupy the great majority of the repertoire, is split across six faces
inside the collection, each within the format's cap, with the partition
recorded and stable across releases.

## Glyphs from donors, not from tracing

The pipeline's first discipline is provenance: essenfont does not hand-design
glyphs. Every glyph in the collection is extracted from a canonical donor
font — the Noto families, Symbola, the BabelStone fonts, UniHieroglyphica,
the Full-Sung CJK collection, Noto Serif Tai Yo, Kedebideri, Lentariso,
and more than 180 others — and the donor registry records each source
with its SHA-256 digest, so the build consumes exactly the fonts it
declares. Where two donors cover the same codepoint, a first-wins mapping
rule, stated in order of donor priority, resolves the assignment; the
Private Use Area and the surrogate code points are excluded by rule,
because they are not part of the assigned repertoire. The rule structure
means the mapping is reproducible: two runs of the pipeline over the same
donors produce the same character map, byte for byte, which is the
property that lets a release be audited after the fact.

The donor-derived design is what makes the coverage claim affordable.
Hand-drawing 159,801 glyphs is a project of generations; extracting them
from fonts whose scripts were already designed and reviewed by their
communities is a project of engineering. It also distributes credit
correctly: the collection's quality is the quality of its donors, and the
provenance records shipped with every release name which font contributed
which codepoints, with the license of each donor stated beside it. The
provenance data also answers the question a skeptical reader should ask
of a universal font — whether a rare script's glyphs were drawn by
someone who knows the script — with a traceable answer: the glyphs come
from the fonts that the script's own communities and specialists
published, and the coverage pages name the donor for any codepoint the
reader cares to check.

## The pipeline

The build is a seven-stage Ruby pipeline, published in the repository and
run at release time. The manifest stage loads the donor registry with
digest verification. The loader stage opens each donor through the
fontisan library, validating its checksum and its format signature before
the first glyph is read, with a direct path for donors whose structure
permits extraction without conversion. The conversion stage normalizes
donors to a common thousand-units-per-em outline space, because donors
were designed at different scales and a collection whose faces disagree
about the em cannot be metrically sane. The mapping stage applies the
codepoint rules — first-wins donor priority, exclusions — and produces the
character map. The partition stage divides the mapped repertoire across
faces by plane under the glyph-cap constraint. The compilation stage
writes the OpenType Collection through fontisan's collection builder. And
the metrics stage repairs the font-level tables — the horizontal metrics,
the bounding values, the OS/2 fields — from the actual glyph extents of
the compiled faces, so the collection's metrics describe the collection
rather than any donor.

fontisan is the font-processing library beneath the pipeline, developed
by the Fontist project as a pure-Ruby replacement for the assorted native
tools that font engineering has historically required. The dependency is
stated here because it is the pipeline's second provenance guarantee:
every stage from loading to compilation is Ruby code operating through
one library, with no silent callouts to unaudited binaries.

Verification closes the pipeline. A release is refused unless the
compiled faces are normalized to the declared units per em, unless each
face is within the format's glyph cap, and unless the union of the
collection's character maps passes the coverage gate against the assigned
repertoire of Unicode 17.0. The gate is checked by the build, not
asserted in documentation, which is what makes the claim on the front of
this page a test result. The pipeline's release record carries the
verification artifacts — the coverage manifest, the character map, and
the provenance ledger — beside the fonts themselves, so a downstream
auditor can re-run the checks rather than trust the summary.

## Unicode 17 as the current target

The project tracks the Unicode Standard by version, and version 17.0 is
the current build's target. The release added 4,803 characters, bringing
the standard to 159,801 assigned characters, and the additions — new
scripts, new ideograph blocks, extended historical ranges — are precisely
the codepoints that no existing installed font covers. A system that
installs essenfont 0.6 renders the whole of Unicode 17 as of its release,
and the project's coverage pages, regenerated at release time, publish
the character map union, the per-plane contents, and the donor
provenance as data.

## Distribution

The collection ships in the forms its consumers need. The canonical
artifact is the OpenType Collection, roughly 105 megabytes in its current
release, carrying five faces for installation as a system font; it
installs through the operating system's own installer — Font Book on
macOS, the context-menu installer on Windows, the font cache on Linux —
and through Fontist, which installs it by declaration with `fontist
install "Essenfont"` and records the license and provenance in the
Fontist system. For the web, where the collection format is not
embeddable, the project publishes per-plane fonts in TTF, WOFF, and WOFF2
forms and around two hundred per-block WOFF2 subsets of roughly eighty
kilobytes each, usable with `@font-face` and `unicode-range` declarations
so a page loads only the blocks it renders. An npm package carries the
same artifacts to Node-based toolchains.

The per-block subsets answer the web's real constraint, which is not
storage but latency. A page that quotes one Sidetic word should not
download the ideographic planes to render it; with a `unicode-range`
declaration per block, the browser fetches the tens of kilobytes that
contain the characters actually used, and the site's generated font CSS
ships those declarations pre-written. The release automation publishes
the CSS alongside the subsets, so a web integrator references one
stylesheet and inherits the partitioning decisions rather than deriving
them.

Release automation keeps the published forms in step with the font: a
scheduled workflow polls for new releases every six hours, and a webhook
trigger fires on release publication; the regeneration step rebuilds the
coverage pages, the plane and donor tables, the web font CSS, and the
per-block subsets, so the site's published data is a function of the
released font rather than of a separate editorial process.

A note on positioning belongs here, because the project's relationship to
the fonts it supersedes is part of its design. essenfont is not a
replacement for a well-designed primary typeface, and no universal
collection can be one: rendering quality for a document's main script
belongs to the font chosen for that document, at the size and style the
document sets. It is a foundation — the
installed answer for the codepoints a primary font does not carry, and a
system configured to consult it as a last resort stops showing tofu for
any assigned character while keeping the typography of its chosen fonts
for everything else. The installation pages of this site document that
configuration for each operating system and for the browser.

## Licensing

The collection's licensing follows its donors, and the project states it
without simplification. The collection is released under the SIL Open
Font License 1.1, and so are all but one family of its donors; the CJK
ideographs derive from the Full-Sung collection, which is available under
a grant from its author that extends to non-commercial use, with
commercial use of the Full-Sung-derived glyphs subject to the grantor's
permission. The boundary is therefore stated in the same breath as the
coverage claim: a system may render and redistribute the collection
freely under the OFL's terms for the great majority of its codepoints,
and an integrator whose use is commercial and whose content renders CJK
ideographs should consult the shipped license pack before redistributing
the Full-Sung-derived glyphs. The license pack carries each donor's
license, and the coverage pages name the source of every codepoint, so a
redistributor can determine its own obligations from the artifact rather
than from this page.

## Availability

essenfont is developed in the open under the essenfont organization,
alongside the Fontist package manager and the fontisan font-processing
library that its pipeline builds on. The current release, version 0.6.7,
is published on GitHub with the collection, the per-plane and per-block
web fonts, the coverage and provenance data, the license pack, and the
integrity manifests; the build pipeline and the donor registry are in the
repository; and the coverage pages on this site are generated from each
release, publishing the plane contents, the donor table, and the license
overview as data. A rendering system that installs the collection gains
the assigned repertoire of Unicode 17 — and a system that renders tofu
today renders text tomorrow.
