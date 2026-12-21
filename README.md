<!-- SPDX-License-Identifier: CC0-1.0 -->

# Prenatal psychology — literature corpus

The reading behind [`../a-beginning/`](../a-beginning/): what is held,
what was read, what each source says about each developmental moment, and how
well it stands.

**This repository holds no full texts and must never hold any.** The books,
papers and transcripts are copyrighted; their extracted text lives outside
every repository, in `../library/` (see `../atlas/docs/LIBRARY.md`). What is
kept here is the derived layer: catalogue entries, short verbatim quotations
with locators, paraphrase, and the mapping of claims onto moments.

```
catalog/CATALOG.md   what is held, where, how large, how central, which note covers it
catalog/MOMENTS.md   shared ids for the developmental moments
catalog/WANTED.md    what is missing or unreadable, by priority
catalog/wanted.json  the same works as a bibliography (CSL-JSON)
notes/README.md      the reading protocol: locators, quotation rules, registers, warrants
notes/NN-*.md        one reading report per source cluster
data/*.json          the same notes as typed records, generated (see "The data")
tools/               extract.mjs (notes -> data/), validate.mjs (the checks)
```

## The notes

| | cluster |
| --- | --- |
| 01 | Castellino and the womb-surround lineage from web and second-hand sources; Emerson/Linn, *Remembering Our Home*; the name question |
| 02 | Franz Renggli |
| 03 | Jaap van der Wal, Erich Blechschmidt, Grossinger |
| 04 | Karlton Terry, Cherionna Menzam-Sills, Franklyn Sills, Kalef, Austermann |
| 05 | Janov, Grof, Winnicott, Ployé, Ruppert, Odent, Liedloff |
| 06 | Evertz, the *Handbook of Prenatal and Perinatal Psychology*, Hidas/Raffai, Verny, Piontelli, Hüther, Janus, the ISPPM journal |
| 07 | the biological fact base: fertilisation, the first day, Carnegie stages, fetal growth, birth |
| 08 | Castellino in his own words: the 2020 and 2024 teaching series, the Stress Matrix, the 1995 paper; corrections to 01 |
| 09 | BJ Lyman, Ikegawa, Browne, nine talks |
| 10 | transcribed videos: Terry, Käppeli, Sills, *Two Layers of Support*, Kate White, Mary Jackson |
| 11 | Renggli's website: 21 articles 2000–2021, the current course structure; what changes against 02 |
| 12 | medical fact sheet: gametes, tract, fertilisation, first day — from nine textbooks; corrections against 07 |
| 13 | medical fact sheet: cleavage, implantation, weeks 2–3 — day-by-day table; the lineage's physiological claims checked |
| 14 | Piontelli: dated fetal movements, twins, what can be inferred from behaviour; corrections to 06 |
| 15 | texts recovered by OCR: the Janus volume of 1991, Harms (two books), Auhagen-Stephanos on conception in the laboratory, two Renggli articles |
| 16 | Winnicott: *The Maturational Processes* and *Through Paediatrics to Psycho-Analysis*, with the 1949 birth paper; corrections to 05 |
| 17 | Otto Rank, *Das Trauma der Geburt* (1924) |
| 18 | medical, primary: Hertig, Rock & Adams (1956), O'Rahilly & Müller (1987, 2010), Gasser's atlas — every early specimen, sizes day by day, corrections to 13 and 07 |

## How far to trust them

The notes were written by reading agents under the protocol in
`notes/README.md`: every quotation copied from the text and searched in the
flattened copy before being written down. A sample of quotations used in the
planning documents was re-checked afterwards and matched. Known limits:

- Notes 14, 15 and 16 are partial readings of long books; each states what was
  read in full and what by keyword.
- Notes 06 and 07 are partial. In 06 about half the Handbook was read and a
  few quotations were adjusted after their check; in 07 many figures rest on
  abstracts or search summaries and are marked row by row.
- Video transcripts are machine-made and carry no speaker labels.
- "Standing" paragraphs about what mainstream psychology accepts (note 05)
  are the note-writer's general knowledge, and say so.
- Note 01 was written before Castellino's own teaching was available; where it
  differs from 08, 08 holds (21 corrections are listed there).

Before a quotation is shown to a user it is checked again against the source.

## The data

The notes are the master; `data/` is generated from them and is never edited
by hand. `node tools/extract.mjs` writes it; `node tools/validate.mjs` checks
it. Neither needs anything but Node.

```
data/sources.json      every source a note defines: id "NN/KEY", the citation as
                       written, author, title and year where they can be read off
                       it, the library file, and how it was read
data/quotations.json   every quoted passage: the text, gloss, source id, locator,
                       register(s), warrant(s), moment ids, and the note and line
                       it stands on; invented texts (kind "invented") with the
                       verbatim basis they were made after
data/moments.json      the ids of catalog/MOMENTS.md
```

What a note must look like for this to work, beyond the protocol: a quotation
is a blockquote followed by `— KEY, locator` (or, in the voice notes, by a
`- locator:` bullet when the note has one source), and every KEY is defined
in a table whose first column is `id` (or `file`) in the same note or, for
the same work, in another.

`validate.mjs` fails when `data/` is stale against the notes, when a source
does not resolve, when a register, warrant or moment id is not one of the
allowed values, when an invented text has no basis, and, when `../library/`
(or `LIBRARY_DIR`) is present, when a quotation is not found word for word in
it: each part between omission marks, of four words or more, after
normalising case, quotation marks, dashes, line-break hyphens and the time
stamps and speaker labels of transcripts. Without the library that check is
skipped and says so.

How far to trust the fields:

- **Text, source and locator** are read off the notes mechanically and the
  text is checked against the library. As of 2026-12-21: 1,351 quotations,
  1,346 long enough to check (four words or more), all 1,346 found.
- **Register and warrant** are read off the notes, which mostly tag a
  paragraph or a whole note rather than each quotation. `tagsFrom` says
  where the tags were found: `line` (the attribution or the entry itself),
  `section` (the nearest tagged paragraph above, in the same section), or
  `note` (the note's own default). `section` is an approximation: a paragraph
  that tags several claims gives all its tags to the quotation below it. A
  default that names several warrants for several kinds of entry is not
  applied. 779 quotations carry both, 260 have no register and 556 no
  warrant; `validate.mjs --list` names them. Filling them is reading work on
  the notes, not on the data.
- **Author, title and year** are parsed from the citation as written and are
  missing where the note writes it in another form; the `citation` field is
  the authority.
- **Moments** are only those named in a quotation's attribution or its
  section heading (284 quotations).
- A source key used in several notes for the same work resolves to the
  earliest note's record; the others stay in `sources.json` as written.

## Licence

CC0 1.0 Universal for the project's own writing: the notes and the
catalogue are dedicated to the public domain (`LICENSE`). Quotations remain
their authors' and are not covered by the dedication; the same holds for the
licences named beside individual sources.
