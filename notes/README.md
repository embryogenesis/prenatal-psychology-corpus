<!-- SPDX-License-Identifier: CC0-1.0 -->

# Reading notes — protocol

One file per source cluster. Each file is a reading report written against the
local text library (`../../library/`), which is **not** in this repository and
must never be: it holds copyrighted full texts. What is committed here is the
derived layer — citations, short verbatim quotations with locators, paraphrase,
and the mapping of claims onto developmental moments.

## Where the texts are

- `../../library/extracted/<corpus>/*.txt` — text with the original line
  breaks. PDF extractions contain form feeds (`\f`) between pages, so a PDF
  page number is `1 + number of \f before the passage`. EPUB extractions carry
  `@@FILE <path>` markers between spine items instead of pages.
- `../../library/flat/<corpus>/*.flat.txt` — the same text on one line with
  hyphenation joined. **Phrase search runs against `flat/`**; a search against
  `extracted/` misses quotations that span a line break.
- `flat/` can lag `extracted/`. Before concluding that a source is silent on
  something, compare the two directory listings. In `extracted/trauma/` the
  files prefixed `flat_` are flattened duplicates of their neighbours.
- Corpora: `womb` (added for this project), `prenatal`, `trauma`, `cranio`,
  `wal`, `blech`, `morph`, `fetal`, `ijpppm`, `upl`, `spirit`.
- Tools: `../../atlas/tools/library/flatgrep.py <file> '<phrase>'`,
  `freqcount.py <dir> '<term>' …`.

## Rules

1. **Never invent a quotation, a page number or a measurement.** Every
   verbatim quotation must be copied from the text file and confirmed with a
   search against the flat file before it is written down. If a locator cannot
   be established, give the chapter heading and say so.
2. **Quote in the original language.** German stays German. Add an English
   gloss on the next line, marked `gloss:`, when the quotation is not English.
3. **Keep quotations short** — one to three sentences, under about 60 words.
   This is a citation layer, not a reprint.
4. **Frequency locates, reading establishes.** Counts tell you where to read.
   Read the surrounding pages before attributing a claim.
5. **An extraction failure is a finding, not a zero.** A file under ~20 kB is
   probably an image-only scan. Record it under *Not read*.
6. **Mark the standing of every claim** with one register and one warrant.

Registers — what kind of claim it is:

| register | meaning |
| --- | --- |
| `morphological` | descriptive embryology, cell biology, obstetrics |
| `biokinetic` | Blechschmidt's metabolic fields, van der Wal's phenomenological reading of form |
| `biodynamic` | craniosacral/polarity lineage (Sills, Menzam-Sills, Castellino's polarity roots) |
| `psychological` | pre- and perinatal psychology, clinical and theoretical |
| `empirical-psych` | measured findings: fetal behaviour, stress physiology, epidemiology |
| `anthroposophic` / `cosmological` | spiritual and cosmological readings |
| `artistic` | this project's own inventions |

Warrants — how well it stands: `measured`, `inferred`, `reported` (clinical or
experiential report), `claimed`, `contested`, `refuted`, `invented`.

## Attribution, for the typed layer

`tools/extract.mjs` reads every quotation into `data/`. It needs: a blockquote,
then a line `— KEY, locator` (or, in a note of one source, a `- locator:`
bullet); every KEY defined in a table whose first column is `id`; register and
warrant as backticked values (`` `psychological` ``, `` `reported` ``) on the
attribution line or in the paragraph above. An invented text says
`kind: invented (ours)` and gives its `basis:` (or `basis (de):`). Run
`node tools/validate.mjs` after writing a note.

## Shape of a note file

```
# <cluster title>

## Sources read
| id | author, title, year | file | size | read how (full / chapters / searched) |

## Not read / failed

## Summary of the lineage (≤ 400 words)

## Moments
One section per developmental moment, in chronological order, using the
moment ids from `../catalog/MOMENTS.md` where one fits and proposing new ids
where none does. For each moment:
- what the source says happens (paraphrase, with register + warrant)
- what the source says it can *mean* for the person later (the imprint claim)
- what the source says helps / what the resource is (never only the wound)
- 1–4 verbatim quotations: `> quote` then `— <source id>, <locator>`
- visual cues: anything the source says about how it looks, moves, sounds, its tempo

## Design implications for the atlas
## Cautions (contested claims, contradictions between sources, safety)
## Leads (sources cited there that we do not hold)
```
