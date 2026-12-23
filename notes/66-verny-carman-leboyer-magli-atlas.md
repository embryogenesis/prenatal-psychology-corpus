<!-- SPDX-License-Identifier: CC0-1.0 -->

# Verny, Carman, Leboyer, the Magli atlas, Muntinga

The books are extracted and flattened in `../../library/extracted/` and
`../../library/flat/` (`womb`, `anat`, `cranio`). Every quotation below was
confirmed against the flat file named in the table; locators are PDF pages
(1 + form feeds before the passage) or `@@FILE` items for EPUBs.

**One extraction caution, for the atlas only.** MAG is a two-column journal
supplement; `pdftotext -layout` keeps the columns side by side, so its flat
file interleaves the two columns line by line. A sentence that wraps inside a
column is therefore usually *not* contiguous in the flat file. The atlas
quotations below are the short runs that are contiguous in flat; everything
else from MAG is paraphrase with a page. A plain re-extraction,
`anat/magli-jones-atlas-oocytes-preimplantation-embryos_reextract.txt`
(plain `pdftotext` with the ligatures fi/ff/fl expanded, same 93 PDF pages and
form feeds), is searchable sentence by sentence: sentences that wrap inside a
column are contiguous there. The quotations below are checked against the
`-layout` file.

## Sources read

| id | author, title, year | file | size | read how |
| --- | --- | --- | --- | --- |
| MAG | M. C. Magli, G. M. Jones, K. Lundin, E. Van den Abbeel (eds.) and the ESHRE Special Interest Group Embryology, *Atlas of Human Embryology: from Oocytes to Preimplantation Embryos*, *Human Reproduction* 27, Suppl. 1 (2012), chapters by Rienzi et al. (oocyte, i2–i21), Papale et al. (zygote, i22–i49), Prados et al. (cleavage, i50–i71), Hardarson et al. (blastocyst, i72–i91) | `anat/magli-jones-atlas-oocytes-preimplantation-embryos.txt` (93 PDF pp.; PDF page N = journal page i(N−1)) | 345 kB | **full** for the running text of all four chapters; figure captions read in chapters 1, 3, 4 and sampled in 2; reference lists not read |
| LEB | Frédérick Leboyer, *Birth without Violence*, revised edition, tr. Yvonne Fitzgerald with the author, Healing Arts Press 2002 (French original *Pour une naissance sans violence*, Seuil 1974) | `womb/leboyer-birth-without-violence.txt` (EPUB) | 88 kB | **full** (prefaces, parts one to four, afterword) |
| LEBp | the same revised edition as an Internet Archive scan | `womb/leboyer-birth-without-violence-pdf.txt` (150 PDF pp.) | 102 kB | used only for PDF page numbers beside LEB |
| VSL | Thomas Verny with John Kelly, *The Secret Life of the Unborn Child*, 1981 (Internet Archive scan, OCR text layer) | `womb/verny-secret-life-of-the-unborn-child.txt` (260 PDF pp.; printed page ≈ PDF page − 2) | 438 kB | chapter 1 full; chapters 3 (around "Intrauterine Bonding"), 5 ("The Birth Experience", pp. 103–107) and 10 ("Retrieving Early Memories", pp. 184–192) read closely; rest searched (memory, womb, birth, breast, Sontag, Reinold, Spelt) |
| VNU | Thomas Verny and Pamela Weintraub, *Nurturing the Unborn Child: A Nine-Month Program for Soothing, Stimulating, and Communicating with Your Baby*, 1991 | `womb/verny-nurturing-the-unborn-child.txt` (EPUB) | 326 kB | front matter, Introduction and "Why the Program Works" full; month chapters searched (conception, implant, fertiliz, heart, cord) |
| CAR | Elizabeth Carman and Neil Carman, *Cosmic Cradle: Spiritual Dimensions of Life before Birth*, revised edition 2013 (first 2000) | `womb/carman-cosmic-cradle.txt` (451 PDF pp.; calibre PDF); repaired text `womb/carman-cosmic-cradle_OCR.txt` (ligatures restored, page-exact) | 682 kB | contents; ch. 2 (one adult's womb and birth account, PDF pp. 74–76), ch. 11 "Cosmic Conception" (PDF pp. 246–253) and ch. 12 opening read closely; rest searched (womb, cord, birth, tummy, miscarri, twin) |
| MUN | Edward Muntinga, *Die weibliche Brust. Theoretische und praktische Ansätze in der Osteopathie*, 2nd ed., 2015 | `anat/muntinga-die-weibliche-brust.txt` (99 PDF pp.) | 183 kB | searched (Stillen, Milch, Neugeboren, Säugling, Oxytocin, Warzenhof, Schwangerschaft) and every hit read |
| BAR | Jean-Pierre Barral, *The Thorax* (Eastland Press; year not in the extracted front matter) | `cranio/barral-the-thorax.txt` (170 PDF pp.) | 462 kB | triage only: searched pregnan, labor, fetus, birth, newborn, infant, umbilic |
| CLA | Marion Edward Clark, *Applied Anatomy: Designed for the Use of Osteopathic Students and Practitioners…* (1906 by catalogue knowledge, unverified here) | `cranio/clark-applied-anatomy.txt` (697 PDF pp.) | 1,569 kB | triage only: same terms plus parturition |

Two pairs are the same book: LEB/LEBp, and VSL is the 1981 book that note 06
§"Not held" and note 48 §911 item 6 refer to.

## Not read / failed

- Nothing failed; all nine files carry full text (smallest 88 kB).
- **CAR** (`carman-cosmic-cradle.txt`) has lost its ligatures in extraction:
  "fi" and "ff" vanish ("rst" for *first*, "ve" for *five*, "o" for *off*), so
  phrase searches containing those letter pairs fail there; quotations below
  avoid them. The repaired text `carman-cosmic-cradle_OCR.txt` has the ligatures
  restored, is page-exact, and phrase search works.
- **VSL** is an OCR layer with scattered errors ("Chery]", page numbers read
  as "2)"); none affects the quotations below.
- **BAR, one line:** one paragraph (PDF p. 12, "OBSTETRIC") says sustained
  fetal malposition may give scoliosis and that "children born in a breech
  position often suffer from congenital torticollis"; claimed, no data, no
  source. Nothing else on pregnancy, birth or the newborn.
- **CLA, one line:** an osteopathic "parturition center" in the lumbar cord
  and lesions said to disturb labour or worsen morning sickness (searched
  hits around "parturition"); historical osteopathic theory, nothing usable.
- **MUN, one line:** structural anatomy of the breast (10–20 lobes,
  milk ducts, oxytocin causing milk ejection) and osteopathic technique; on
  breast-feeding only a paragraph on low milk supply citing a parenting
  website; nothing on the first feed or the first hour. Triaged out for
  chapter 13.
- VNU's month-by-month exercise programme (journal, mandala, claying,
  affirmations) was not read beyond its descriptions; it is advice to
  mothers, not about the child's beginning.
- CAR chapters 14–18 (indigenous and historical pre-existence lore, all
  second-hand) were searched, not read.

## Summary of the lineage (≤ 400 words)

Four different kinds of book.

**MAG** is the dish. It is the ESHRE embryology group's picture atlas of
living human oocytes, zygotes, cleavage embryos and blastocysts from IVF and
ICSI, photographed in many clinics, each figure graded and many with their
outcome ("transferred and implanted", "delivery of a healthy girl"). It gives
no culture conditions (the images come from about fifty laboratories) and no
diameters for embryos; its value is the range of what living embryos look like
and which variations were followed by a pregnancy. It predates the Istanbul
update of 2025 already read in note 20 and agrees with it where they overlap.

**LEB** is the founding text of gentle birth, read here at
first hand; other notes know Leboyer through Janov, Renggli and the
Nelson trial (notes 02, 05, 28). It is a prose poem: birth as terror for the
child, then the remedy — dim light, silence, hands that move slowly, the baby
prone on the mother's belly, the cord left until it stops, a warm bath, back
to the mother. Its claims about lifelong effect are sweeping and unsupported.

**VSL** (1981) and **VNU** (1991) are Verny's popular books: measured fetal
studies of the 1940s–80s mixed with anecdote, and a strong thesis that the
mother's thoughts shape the child. VSL is cautious in places ("this theory is
just that, a theory") and categorical in others (birth complications and
schizophrenia, criminality). Its anecdotes — Boris Brott's scores, "Kristina"
refusing her mother's breast — became the field's stock stories.

**CAR** gathers pre-birth memories, announcing dreams and conception visions
as evidence for a pre-existing soul, with cultural parallels. Cosmological
throughout; physiology often wrong (conception "within minutes").

**MUN, BAR, CLA**: osteopathic manuals; nothing for the piece.

## Moments

### `pre.ovulation` / chapter 3 — the egg in its cloud, as embryologists see it after retrieval

- MAG, ch. 1 (Rienzi et al.), `morphological`, `measured` (photographs,
  stimulated cycles) and `consensus`: in a mature cumulus–oocyte complex the
  cumulus is expanded and "mucified" by hyaluronic acid secreted between the
  cells, which separates them; the corona cells next to the zona become less
  compact and radiate away from it. A typical mature complex is retrieved
  34–38 h after the ovulation trigger. After stimulation about 85 % of
  retrieved oocytes show the first polar body (mature), about 10 % a germinal
  vesicle, about 5 % neither (MAG p. 6, citing Rienzi & Ubaldi 2009).
  Stimulation can break the synchrony between the egg's maturity and its
  cloud: an expanded cloud can hold an immature egg.
- Polar body: "this by-product of meiosis fragments with time" — its state
  reflects post-ovulatory age (MAG p. 20). About one third of retrieved ova
  show a large perivitelline space, linked to over-mature eggs (MAG p. 19).
- Giant oocytes, about twice the volume of a normal one ("about 200 mm" in
  the extraction = µm), are tetraploid and never transferred (MAG p. 9).
- Rarely two oocytes share one follicular complex and one zona wall between
  them; suggested, not shown, as a route to dizygotic twins; no pregnancy has
  been reported from such pairs (MAG p. 10).
- Visual cues: "a ﬂuffy ‘cloud-like’" mass (MAG p. 4); figure 1 caption: the
  outer cumulus cells "separated from" "each other by extracellular matrix
  and the corona cells immediately" "adjacent to the oocyte becoming less
  compact and radiating away" from the zona (MAG p. 5; three contiguous runs
  of one caption).

> a ﬂuffy ‘cloud-like’

— MAG, p. 4 (i3), running text, the cumulus–corona mass of a mature oocyte

> by the expanded, loose mass of CCs

— MAG, p. 6 (i5), "a typical mature pre-ovulatory COC displays radiating corona cells surrounded" (paraphrase of the half not contiguous in flat)

### `con.pronuclei` / chapter 5 — the first day in the dish

- MAG, ch. 2 (Papale et al.), `morphological`. Fertilisation check at
  17 ± 1 h after insemination (Istanbul 2011 `consensus`); pronuclear events
  after conventional IVF lag about 1 h behind ICSI (Nagy 1998, `cited`)
  (MAG p. 25) — both already in note 20.
- New here: pronuclei keep growing — "an increase in size of close to 50%
  from abuttal to 17 h post-ICSI" (Payne 1997, `cited`; MAG p. 28). The two
  are normally similar in size; the female one, often lying toward the second
  polar body, can be slightly smaller (MAG p. 28). At apposition the male
  pronucleus rotates onto the female one and brings the centrosome into the
  furrow between them; further rotation aligns them on the polar axis, and
  the position of the second polar body defines the plane of the first
  cleavage; these movements "could cause the formation" of the clear cortical
  halo (MAG pp. 29, 31; `cited`/`inferred` by the authors).
- One pronucleus in about 1 % of eggs after IVF or ICSI; three pronuclei in
  about 1 % after ICSI (a second polar body not extruded) and about 5 % after
  IVF (two sperm entering) (MAG pp. 26–27; `cited`).
- Figure 101 (MAG p. 29): one zygote photographed at 11.7, 15.4, 18.3 and
  28.3 h after ICSI, the pronuclei changing place and pattern over the hours.

> The size of PNs depends on the time of observation with an increase in size of close to 50% from abuttal to 17 h post-ICSI (Payne et al., 1997).

— MAG, p. 28 (i27), "B.2 Small"

> male PN rotating onto the female PN and placing the

— MAG, p. 29 (i28), "C.1 Alignment …"

### `tube.cleavage` / chapter 6 — cleavage as it really looks

- MAG, ch. 3 (Prados et al.), `morphological`; Istanbul 2011 schedule
  repeated (2 cells at 26 ± 1 h ICSI / 28 ± 1 h IVF; 4 at 44 ± 1 h; 8 at
  68 ± 1 h) (MAG p. 52).
- **Asynchrony is ordinary**: "it is frequent to observe 3-, 5-, 6-, 7- or
  9-cell embryos" (MAG p. 52). For those odd counts the cells *should* differ
  in size, because one or more cells has divided ahead of the others: a
  3-cell embryo one large and two small cells, 5 cells three large and two
  small, 6 cells two large and four small, 7 cells one large and six small;
  only 2, 4 and 8 cells should be equal ("stage-specific" size; MAG p. 59 and
  Diagrams 1–2). Unequal = more than 25 % difference in diameter (MAG p. 59).
- **Arrangement**: the four cells "are normally arranged in a tetrahedron in
  the spherical" space of the zona; a flat "clover" arrangement also occurs
  and can persist into a "double clover" 8-cell embryo; ovoid eggs give
  planar arrangements (MAG pp. 52, 64–69). Explained by the second division
  running meridional in one cell and equatorial in the other (Gulyas 1975,
  `cited`; MAG p. 64–65).
- **Fragments are common**: "Very frequently, the mitosis of embryos leads to
  externalization" of membrane-bound pieces of cytoplasm without nuclei (MAG
  p. 52). Under 10 % of the embryo's volume is agreed to have no impact (MAG
  p. 52); grades mild < 10 %, moderate 10–25 %, severe > 25 % (MAG p. 59).
  Time-lapse shows two kinds: lasting fragments, and
  "pseudo-fragmentation", seen during or just after a division and gone
  later (Van Blerkom 2001, `cited`; MAG p. 59). Fragments < 45 µm on day 2
  and < 40 µm on day 3 carry no DNA (Johansson 2003, `cited`; MAG p. 59;
  already in note 20 via IST).
- **Variation followed by pregnancy** (`measured`, single cases, captions):
  a 4-cell embryo with 15–20 % concentrated fragmentation "by ICSI,
  transferred and implanted" (Fig. 229, MAG p. 56); a 4-cell embryo with one
  cell 25 % smaller, "not stage-speciﬁc cell size. The embryo was transferred
  and implanted." (Fig. 248, MAG p. 61); a zygote with very unequal
  pronuclei, transferred on day 3 with two others, "the patient delivered a
  healthy baby boy" (Fig. 107, MAG p. 28; which embryo implanted is
  unknown).
- **Pace**: the chapter says "In normal-developing embryos, cell division
  occurs every 18 –20 h." (MAG p. 52; citing static-observation papers of
  1980–2006). Time-lapse medians already in the piece (Gomez 2022, note 20
  §2b) give about 12 h between the 2- and 4-cell stages. See Cautions.
- **Compaction and morula**: compaction begins at about 8 cells, cell borders
  then become barely visible; a good morula on day 4 is "composed of 16–32
  blastomeres and all of the blastomeres should be included in the
  compaction process" (Tao 2002, `cited`; MAG p. 70). The same chapter's
  opening says cleavage stages run "to the com-" "pacted morula composed of
  8–16 cells" (MAG p. 52). The two counts disagree inside one chapter.

> it is frequent to observe 3-, 5-, 6-, 7- or 9-cell embryos

— MAG, p. 52 (i51), Introduction

> A 3-cell embryo should preferably have one

— MAG, p. 59 (i58), "C. Blastomere size" (continues, not contiguous in flat: "large and two small blastomeres (Fig. 253)")

> Very frequently, the mitosis of embryos leads to externalization

— MAG, p. 52 (i51), Introduction

### `tube.blastocyst` / chapter 6–7 — the cavity, the cell count, collapse, dying cells

- MAG, ch. 4 (Hardarson et al.), `morphological`. Fluid begins to gather
  between morula cells and a cavity appears; "This normally happens between
  Days 4 and 5 in human embryos" in vitro (MAG p. 74). The outer cells flatten
  and seal with tight junctions; Na/K pumps raise the salt inside and water
  follows by osmosis; the growing pressure enlarges the cavity and thins the
  zona (Watson 2004, `cited`; MAG p. 74).
- **Cell number varies tenfold**: "range between 24 and 322 cells"
  (Hardarson 2003, `cited`; MAG p. 74).
- **Collapse is normal**: "regular cycles of expansion and collapse are
  normal and can be observed even without" intervention, on time-lapse in the
  incubator; graders wait 1–2 h before re-grading (`consensus`; MAG p. 80).
  Note 20 has the Istanbul 2025 figure of about one blastocyst in four.
- **Female blastocysts**: "female blastocysts may be less expanded than"
  their male siblings "but may be just as viable", attributed to X
  inactivation between the 8-cell and blastocyst stages (van den Berg 2009,
  `cited`; MAG p. 80; second half not contiguous in flat).
- **Cells die in good blastocysts too**: in differentially stained surplus
  blastocysts the share of dead cells was similar in inner cell mass and
  trophectoderm, under 10 % in good day-5 and day-6 blastocysts, up to 27 %
  and 38.5 % in abnormal and polyspermic ones (Hardy 1989, `cited`). Death
  is mostly apoptosis; "Dead cells within the blastocyst can be dissolved by
  the process of phagocytosis." Cells that stopped dividing are often left
  out, in the space under the zona or inside the cavity (MAG pp. 88–89).
- **The trophectoderm does the hatching**: without functioning outer cells
  the embryo "would remain within the ZP" (Sathananthan 2003, `cited`; MAG
  p. 86). Two or more hatching points in about 2 % (Fong 2001, `cited`),
  some from the ICSI needle hole (MAG p. 91). Fully hatched blastocysts in the
  captions are "more than twice the size of the original expanded
  blastocyst" (MAG p. 80; individual images).
- Strings between inner cells and outer wall: in mouse blastocysts long
  filopodia were found in 40 % of those from the body and in almost all from
  culture (Salas-Vidal & Lomeli 2004, `cited`, mouse; MAG p. 91).
- **Two inner cell masses**: a human IVF monozygotic pregnancy came from a
  blastocyst with two inner cell masses and was dichorionic diamniotic
  (Meintjes 2001, `cited`); in one time-lapse series of 26 thawed embryos two
  "had a double ICM already evident at the early blastocyst stage", the second
  apparently formed when inner cells stuck to the opposite wall after an early
  collapse (Payne 2007, conference presentation, `cited`; MAG p. 85). Mouse:
  double inner cell mass 3.1 % in vitro against 0.6 % from the body (Chida
  2000, `cited`).

> range between 24 and 322 cells

— MAG, p. 74 (i73), "A. Degree of expansion"

> regular cycles of expansion and collapse are normal and can be observed even without

— MAG, p. 80 (i79)

> Dead cells within the blastocyst can be dissolved by the process of phagocytosis.

— MAG, p. 89 (i88), "D. Cellular degeneration in blastocysts"

What MAG does not give: no diameters of morula, blastocyst or hatched
blastocyst in µm (scale bars absent), no culture conditions, no hatching
times. Note 20 §11 item 1 stays open.

### `fet.hearing`, `fet.third-trimester` / chapter 11 — Verny's stories and the last month in Leboyer

- VSL ch. 1, `psychological` / `reported` (second-hand): the conductor Boris
  Brott, heard by Verny in a radio interview, said he knew certain scores
  "sight unseen", the cello line above all; his mother, a cellist, found they
  were the pieces she had played while pregnant (VSL PDF pp. 24–25, printed
  22–23). The study behind the field (Spelt 1948, conditioning of fetuses with
  vibration and noise) is already in note 27.
- VNU Introduction, `psychological` / `reported`, a small child's words
  relayed by her mother to the authors: asked what it felt like, three-year-
  old Susie said "It felt dark and crowded, like a big bowl of water.", and of
  being born: "It wasn’t crowded anymore," … "I could stretch." The mother
  adds that the child spoke only of hearing and feeling, never of seeing
  (VNU `@@FILE OEBPS/NurturingTheUnbornChild-3.xhtml`).
- VSL ch. 10, `psychological` / `reported` (a letter to Verny after a TV
  programme): Ron Gibbs, born 1913, of memories before birth (below).
- LEB part two, `psychological` (Leboyer's reading) / `claimed`: in the last
  month the child, pressed by walls that close in, meets contractions that
  first frighten, then become pleasure: "To his surprise the grip is now an
  embrace." He names them "The contractions of the final month of pregnancy,
  warming the uterus, preparing it for its new role." Then labour turns the
  embrace into crushing (LEB part two §§8–9; LEBp PDF pp. 45–46).
- Leboyer also tells the growth of the membranes against the child: in the
  first half of pregnancy "the egg" (membranes and waters) grows faster than
  the child, then the reverse (LEB part two §8) — a lineage statement of the
  periphery; not checked against note 31 here.

> this may sound strange, but music has been a part of me since before birth.

— VSL, PDF p. 24 (printed p. 22), ch. 1, Brott as quoted by Verny

> All the scores I knew sight unseen were ones she had played while she was pregnant with me.

— VSL, PDF p. 25 (printed p. 23), ch. 1

> I remember a feeling of warmth and comfort—I had a sense of hearing muffled sounds outside my environment and I could see a red hazy covering around me.

— VSL, PDF p. 187 (printed p. 185), ch. 10, letter from Ron Gibbs

> It felt dark and crowded, like a big bowl of water.

— VNU, `@@FILE OEBPS/NurturingTheUnbornChild-3.xhtml` (Introduction)

> To his surprise the grip is now an embrace.

— LEB, `@@FILE OPS/s00005-06-part-two.xhtml`, §9 (LEBp PDF p. 45)

### Early stages in regression / chapter 6 — Verny's "sphere"

- VSL ch. 10, `psychological` / `reported` (typical account, not one named
  person; regression "through drugs, hypnosis, free association or other
  means"); Verny says he has heard "dozens" of similar accounts and that they
  "often correspond to events in the early stages of pregnancy", and in the
  same breath: "I cannot say that they represent bonafide prenatal memories"
  (VSL PDF p. 192, printed p. 190).

> I am a sphere, a ball, a balloon, I am hollow, I have no arms, no legs, no teeth, I don’t feel myself to have a front or back, up or down. I float, I fly, I spin.

— VSL, PDF p. 192 (printed p. 190), ch. 10

### `birth.stage2`, `birth.interventions` / chapter 12 — a birth held back

- CAR ch. 2, `psychological` / `reported`, an adult ("Summer") recounting
  her birth, with her mother's later account beside it: as the head reached
  the birth canal she "suddenly could not breathe"; heard her mother scream;
  felt cold air; was taken to the nursery and felt alone. Her mother told her
  at 22 that a nurse, frightened because the hospital had blamed another nurse
  for a stillbirth the day before, held the mother's legs together to slow
  the delivery until the doctor came (CAR PDF pp. 75–76). The account is set
  inside Carman's reincarnation frame (memories of former lives before and
  after); the birth part stands apart from it.
- VSL ch. 5, `psychological` / `reported`: two patients' birth memories
  centred on the mother's fear, one by caesarean ("I could feel her terror as
  the knife began cutting across her stomach."), and Verny's own caution:
  "One of the problems with these accounts—from a strictly scientific
  standpoint—is that they are very often difficult to corroborate." (VSL PDF
  p. 109, printed p. 107).

> But just as I reached the birth canal, I suddenly could not breathe.

— CAR, PDF p. 75, ch. 2, Summer

> I was screaming because the nurse sat on my knees and held my legs together, trying to slow down delivery.

— CAR, PDF p. 76, ch. 2, Summer's mother, as Summer quotes her

> The nurses pulled me out into the cold, wrapped me up, and put me in the nursery. I felt a yearning, a sad feeling of being alone, a cold feeling in my heart.

— CAR, PDF p. 75, ch. 2, Summer

### `post.cord`, `post.reception`, `post.first-look` / chapter 13 — Leboyer at first hand

What happens, in Leboyer's account (`psychological` / `claimed` as a record
of the child's experience; `reported` as his description of the births he
attended):

- The room: the least light, "a candle for instance"; silence; whispered
  instructions; patience, "another rhythm" (LEB part three §§3–6).
- Emergence: if the shoulders stick, a finger under the armpit to help the
  rotation; "Most important of all, we never, never, at any time touch his
  head." Straight onto the mother's belly (§8).
- **The cord**: cutting at once is "an act of extreme cruelty"; left intact
  while it beats, the cord and the lungs work "like a relay"; it "continues to
  beat strongly for several minutes, four or five, sometimes even longer."
  Leboyer agrees with medicine that "the child must not, at all costs, be
  deprived of oxygen, not even for one moment." (§§9, 11; LEBp PDF pp.
  75–76).
- **The cry**: Leboyer does *not* say the child does not cry. The first cry
  is the burn of air in the opening chest; "Then, often, everything stops.
  The child pauses, as if dumbfounded by his own suffering." Breathing comes
  back of itself, with pauses; "In all, the child has given only one or two
  cries." And: "Maybe a child has to give one or two cries when he’s being
  born, but must they be cries of anguish?" (§§13–14; LEBp PDF pp. 78–79).
  Earlier, of the first births in silence: "We had not thought it necessary
  to tell the mothers beforehand that their babies probably would not cry."
  — and the mothers, frightened, asked whether the baby was dead (§4; LEBp
  PDF p. 62).
- **Position and hands**: prone on the belly, arms and legs tucked under;
  "Never flat on his back." (§16); the feet given "an open hand the baby’s
  feet can meet, offering gentle resistance but able to be pushed away."
  (§16); massage of the back in the rhythm of the contractions; "Most of all,
  let them move very, very slowly." (§18). Leboyer prefers a calm midwife's
  hands at first while the mother is still overwhelmed (§20) — a point the
  Widström material in note 28 does not share.
- **Bath and first look**: the bath at body temperature; the child opens its
  eyes: "But this child is looking!" — "Whether he “sees” in the way we do is
  another issue." (§21; LEBp PDF p. 104). Then dried, swaddled, back on the
  mother, ear on her heart (part four §1).

What it can mean later, in Leboyer's words (`claimed`, no evidence offered):
an abrupt change-over "will leave a mark for the rest of life. Any future
change will always be perceived as threatening."; the way of breathing "was
established, once and for all, the moment we were born"; a child so born
"will always be an adventurer", "free forever from nightmares and guilt"
(part three §§11, 22, 24; part four §7). These are predictions of fate and
stay out of the piece (see Cautions).

> If the changeover comes abruptly it will leave a mark for the rest of life. Any future change will always be perceived as threatening.

— LEB, `@@FILE OPS/s00006-07-part-three.xhtml`, §11 (LEBp PDF p. 75)

> which continues to beat strongly for several minutes, four or five, sometimes even longer.

— LEB, part three §11 (LEBp PDF p. 76)

> Maybe a child has to give one or two cries when he’s being born, but must they be cries of anguish?

— LEB, part three §14 (not contiguous in LEBp)

> Most of all, let them move very, very slowly.

— LEB, part three §18 (LEBp PDF p. 93)

### `pre.ancestral`, `con.intercourse` / chapters 0–1 — Carman's conception visions

- CAR ch. 11, `cosmological` / `claimed`: the soul enters at intercourse;
  without it "the fertilized egg might not survive on its own"; couples
  report a pillar of light, a "click", an electrical current at the moment of
  conception; one mother: "Within minutes after intercourse, I had conceived
  our son." (CAR PDF pp. 246–252). Wrong physiology as stated: fertilisation
  in the tube takes hours, not minutes (notes 12, 25), and the timing of
  conception is not felt. The piece's chapter 0 already holds 38 voices of the
  same kind (Ikegawa, Newton, Makichen); nothing here adds a new kind.
- CAR ch. 12–13: miscarriage and stillbirth read as souls that fulfil their
  life plan in the womb (CAR PDF p. 269); a child's statement, three times removed (a doctor's book,
  via Carman), that she had been in another woman's womb before and was
  "They pulled me back with a long silver cord." (CAR PDF p. 282). Not used.

## Design implications for the atlas

- Chapter 6 can show the dish course honestly irregular: odd cell counts with
  their expected unequal sizes, a tetrahedral four, a few small fragments
  that come and go — all within what was followed by pregnancy in MAG. The
  undisturbed course is then not a set of perfect spheres.
- Chapter 6–7: the blastocyst breathes — expands and collapses — and a few of
  its cells die and are eaten by their neighbours. Both belong to the drawn,
  undisturbed course, not to the hard things.
- Chapter 13: Leboyer's own sequence (dim, quiet, belly, cord left, slow
  hands, bath, back to the mother) can be cited at first hand instead of
  through Janov and Renggli, and his cry is "one or two", not none.

## Cautions

- **Mother-blame in VSL.** "Her tools are her thoughts and feelings" (VSL PDF
  p. 18); the "Kristina" story (a newborn refusing her mother's breast and
  taking a stranger's; the mother had wanted an abortion): "She refused to
  bond with her mother after birth because her mother had refused to bond with
  her before it." (VSL PDF p. 80). Second-hand (Fedor-Freybergh to Verny),
  n = 1, no record, and it blames the mother. Not for the piece; the rule
  "responsibility, not blame" (AGENTS.md rule 5) excludes it.
- **Fate predictions in VSL and LEB.** VSL ties birth complications to
  schizophrenia, psychosis and criminal behaviour (PDF p. 106) and
  premature birth to feeling rushed for life (PDF p. 105); LEB promises
  fearless, guilt-free lives. Keep out (AGENTS.md rule 5).
- **MAG's "every 18–20 h" against time-lapse.** The 2012 chapter's figure
  rests on static observations; the time-lapse medians the piece uses (about
  12 h from 2 to 4 cells, Gomez 2022) are the better measure. Not a
  correction to the piece.
- **MAG's morula count is inconsistent** (8–16 cells on p. 52, 16–32 for a
  good day-4 morula on p. 70).
- **VNU's conception timing is wrong**: "Your egg is fertilized about two
  hours after sexual intercourse." (VNU `@@FILE
  OEBPS/NurturingTheUnbornChild-9.xhtml`). VNU also recommends Nilsson's
  photographs for visualisation, which the piece already shows were of dead
  embryos (fact in `factoids.js`).
- **Reinold** (VSL PDF p. 78; VNU "Why the Program Works"): mothers under
  ultrasound were told, falsely, that the baby was not moving; "Seconds after
  each woman learned her child was lying motionless, the image on the
  ultrasound screen began stirring." A conference paper reported by Verny;
  ethically troubling design; no publication held. Lead only.
- **Leboyer and the Nelson trial** (note 28 §§7–8): the trial tested his
  rituals against an already gentle birth and found no measurable difference;
  the primary text does not change that. His cord minutes ("four or five,
  sometimes even longer") sit beside the measured pulse felt by hand (median
  68 s) and Doppler flow to about 4½–5 min where present (note 32 §4; note
  31 §8a).
- **CAR** is cosmological throughout and its accounts are retold by the
  authors; the one birth account used above (Summer) carries the mother's
  corroboration, itself retold.

## Leads (cited there, not held)

- Hardarson et al. 2003 (blastocyst cell numbers 24–322); Hardy et al. 1989
  (dead-cell index in human blastocysts); van den Berg et al. 2009 (X
  inactivation and blastocyst expansion); Payne et al. 2007 (double ICM on
  time-lapse, ESHRE abstract); Meintjes et al. 2001 (MZ twins from a
  blastocyst with two ICMs); Van Blerkom et al. 2001 (pseudo-fragmentation);
  Payne et al. 1997 (pronuclear growth on time-lapse); Tao et al. 2002
  (morula grading).
- Sontag 1941/1944 (fetal movement after maternal fright, cited in VSL);
  Reinold (ISPP conference paper, cited in VSL and VNU).
- Leboyer, *Pour une naissance sans violence* (Seuil 1974), the French
  original.

## Candidates for A Beginning

Checked against `a-beginning/src/data/{voices,factoids,hard,reflection,forces}.js`,
the header comments and card texts of `src/scenes/s3.js`, `s7.js`, `c6.js`,
`c7.js`, `c11*.js`, `c13.js`, and notes 05, 20, 27, 28, 32, 46, 64.

**1. Chapter 3, `pre.ovulation` — fact.** The look of the cloud, in the dish
after retrieval: expanded and loosened by gel secreted between its cells, the
innermost (corona) cells radiating from the shell; retrieved 34–38 h after the
trigger.
> a ﬂuffy ‘cloud-like’

— MAG p. 4 (i3); "each other by extracellular matrix and the corona cells immediately" "adjacent to the oocyte becoming less compact and radiating away", Fig. 1 caption, MAG p. 5. English; `morphological`, `measured` (photographs, stimulated IVF cycles).
Adds: the piece lists the look of the cloud's cells and gel as invented
(`s3.js` invented list, "the cloud's size … density, number of cells drawn
(330) and look of its cells and gel"); this gives the living look, and the
embryologists' own word for it is the piece's word.

**2. Chapter 5, `con.pronuclei` — correction.** `s7.js` line 157
(`grow = ease(clamp01((T - T_PN) / 0.9))`) and line 291 draw the pronuclei
reaching full size 0.9 h after they appear (at about 8 h). MAG, citing
time-lapse (Payne 1997), has them still growing by close to 50 % between
lying together (8–9 h) and 17 h:
> The size of PNs depends on the time of observation with an increase in size of close to 50% from abuttal to 17 h post-ICSI (Payne et al., 1997).

— MAG p. 28 (i27). English; `morphological`, `cited` (ICSI, dish).
Fills: the growth curve, now invented, has a measured shape; note 20 §3c (IST:
pronuclei "grow until shortly before breakdown") agrees.

**3. Chapter 5, `con.pronuclei` — fact.** The pronuclei turn: the male one
rotates onto the female one, and their final alignment, with the second polar
body, sets the plane of the first division; the turning may make the halo.
> male PN rotating onto the female PN and placing the

— MAG p. 29 (i28); "polar body deﬁnes the plane of the ﬁrst cleavage division", MAG p. 31. English; `morphological`, `cited` (Van Blerkom 1997 et al.) / the halo link `inferred` by the authors.
Adds: a movement inside the first day that the piece does not show; links the
halo already drawn (`s7.js` card "The clearer zone") to a cause.

**4. Chapter 6, `tube.cleavage` — fact (drawing).** Odd cell counts are
ordinary and have expected unequal sizes (3 cells: one large, two small; 5:
three large, two small; 6: two large, four small; 7: one large, six small);
four cells lie as a tetrahedron (sometimes a flat "clover").
> it is frequent to observe 3-, 5-, 6-, 7- or 9-cell embryos

— MAG p. 52 (i51); "A 3-cell embryo should preferably have one", MAG p. 59; "the embryo are normally arranged in a tetrahedron in the spherical", MAG p. 52. English; `morphological`, `consensus` (ESHRE atlas, Istanbul 2011).
Fills: `c6.js` line 20 ("drawConceptus has no 3-cell figure") and line 203
(cells "spread evenly and cut into a mosaic", invented).

**5. Chapter 6, `tube.cleavage` — fact.** Fragments are common in the dish
and some come and go; under a tenth of the volume makes no difference, and
embryos with more were followed by pregnancy.
> Very frequently, the mitosis of embryos leads to externalization

— MAG p. 52 (i51); "pseudo-fragmentation, character-" MAG p. 59; Fig. 229 "by ICSI, transferred and implanted", MAG p. 56. English; `morphological`, `consensus` / `measured` (single cases).
Adds: the piece's dish course has no fragments at all; nothing in data or
scenes mentions them.

**6. Chapter 6–7, `tube.blastocyst` — fact.** Cell numbers in blastocysts
vary about tenfold.
> range between 24 and 322 cells

— MAG p. 74 (i73), citing Hardarson 2003. English; `morphological`, `cited` (dish).
Adds a range beside the single count in `c7.js` header ("58 cells on day 5:
38 outer, 20 inner").

**7. Chapter 7, `tube.blastocyst` / `imp.hatching` — fact.** The blastocyst
collapses and re-expands again and again in the incubator; this is normal.
> regular cycles of expansion and collapse are normal and can be observed even without

— MAG p. 80 (i79). English; `morphological`, `consensus` (time-lapse).
Fills: the piece mentions collapse only as part of one filmed hatching
(`c7.js` card, "through a crack after a slight collapse"); the regular
breathing of the blastocyst is not drawn or said.

**8. Chapter 7, `tube.blastocyst` — fact.** Some cells die in healthy
blastocysts (under 10 % in good day-5/6 blastocysts) and their neighbours eat
them; arrested cells are left out under the shell.
> Dead cells within the blastocyst can be dissolved by the process of phagocytosis.

— MAG p. 89 (i88), with Hardy 1989 (dead-cell index < 10 %). English; `morphological`, `cited` (surplus IVF blastocysts).
Fills a gap: cell death as part of the undisturbed course appears nowhere in
the piece (the nearest is `factoids.js` line 95, "nobody is drawn dying", on
sperm).

**9. Chapter 7, `tube.blastocyst` — fact (minor).** Female blastocysts may
be less expanded than their brothers and as viable.
> female blastocysts may be less expanded than

— MAG p. 80 (i79), citing van den Berg 2009. English; `morphological`, `cited`.
Adds: a measured difference between girls and boys at five days, in the dish;
none in the piece.

**10. Chapter 7, `tube.blastocyst` — fact (minor; twins).** Two inner cell
masses in one blastocyst have been filmed (2 of 26 thawed embryos), the
second forming after a collapse; one such blastocyst gave dichorionic
monozygotic twins.
> had a double ICM already evident at the early blastocyst stage

— MAG p. 85 (i84), citing Payne 2007 (conference) and Meintjes 2001. English; `morphological`, `cited`.
Adds a dish observation of how identical twins can begin; note 20 had only
IST's "rare, few case reports".

**11. Chapter 6, `tube.blastocyst` — voice.** Verny's typical account of the
earliest stage in regression: a hollow sphere without front or back.
> I am a sphere, a ball, a balloon, I am hollow, I have no arms, no legs, no teeth, I don’t feel myself to have a front or back, up or down. I float, I fly, I spin.

— VSL PDF p. 192 (printed 190), ch. 10. English; `psychological`, `reported` (regression; speaker: a typical patient as Verny paraphrases; assigned by Verny to "the early stages of pregnancy", with his caveat "I cannot say that they represent bonafide prenatal memories").
Adds: chapter 6 has 8 voices and none of the hollow ball the blastocyst is.

**12. Chapter 11, `fet.hearing` — voice.** Boris Brott on scores he knew
before he had seen them, which his mother had played while pregnant.
> this may sound strange, but music has been a part of me since before birth.

— VSL PDF p. 24 (printed 22), with "All the scores I knew sight unseen were ones she had played while she was pregnant with me." (PDF p. 25). English; `psychological`, `reported` (second-hand: radio interview retold by Verny; mother's account inside his).
Adds: no voice on music heard before birth in `voices.js`; the field's best-known
story, unverified.

**13. Chapter 11–12, `fet.third-trimester` / `birth.emergence` — voice.** A
three-year-old on the womb and on being born.
> It felt dark and crowded, like a big bowl of water.

— VNU `@@FILE OEBPS/NurturingTheUnbornChild-3.xhtml`, with "It wasn’t crowded anymore," … "I could stretch." English; `psychological`, `reported` (a child's words as her mother reported them to the authors; not a regression).
Adds: the crowding of the last months and the release of birth in a child's
own plain words; existing child voices for chapter 11 speak of dark, warm and
dancing, not of crowding.

**14. Chapter 11, `fet.senses` — voice.** A man born 1913, in a letter.
> I remember a feeling of warmth and comfort—I had a sense of hearing muffled sounds outside my environment and I could see a red hazy covering around me.

— VSL PDF p. 187 (printed 185), ch. 10. English; `psychological`, `reported` (speaker: author-self, a letter to Verny).
Adds: red light through the belly wall, which `c11-cards.js` models
physically (light through the belly), in a person's words. Lower priority.

**15. Chapter 12, `birth.interventions` — hard + voice.** A birth held back:
a nurse held the mother's legs together to slow the delivery until the doctor
came, because the hospital had blamed another nurse for a stillbirth the day
before. The child's side, as the adult remembers it: breath gone at the
canal, cold, the nursery, alone.
> I was screaming because the nurse sat on my knees and held my legs together, trying to slow down delivery.

— CAR PDF p. 76, ch. 2 (the mother, as her daughter quotes her); and "But just as I reached the birth canal, I suddenly could not breathe." (PDF p. 75). English; `psychological`, `reported` (retold by the authors; the mother's account is the corroboration).
Fills: `hard.js` line 263 has "being held back" only as Janov's reading; this
names the practice plainly and puts responsibility where it was — an
institution's fear — not on the mother. Shown in words only.

**16. Chapter 13, `post.cord` — correction (refinement).**
`factoids.js` lines 1071–1075, `fact.13.need-not-cry`: story "Gently born
babies do not need to cry (Renggli; Janov)", display "Some writers on gentle
birth hold that a gently born baby need not cry." Leboyer himself, read at
first hand, expects "one or two cries" and objects to cries of anguish:
> Maybe a child has to give one or two cries when he’s being born, but must they be cries of anguish?

— LEB `@@FILE OPS/s00006-07-part-three.xhtml`, §14; and "In all, the child has given only one or two cries." (§14; LEBp PDF p. 79). English; `psychological`, `reported` (his account of births he attended).
What it changes: the founding text can be cited directly, and its claim is
"no cry of anguish", not "no cry"; the trial line stays as it is.

**17. Chapter 13, `post.cord` — hard (reading).** Add Leboyer to the reading
of `hard.post.cord-early` (`hard.js` line 395, which names Sills,
Menzam-Sills, Castellino, van der Wal, Käppeli, Terry, but not the source of
the whole idea):
> Cutting the cord the moment a baby has emerged from his mother’s womb is an act of extreme cruelty

— LEB part three §9; with "which continues to beat strongly for several minutes, four or five, sometimes even longer." (§11; LEBp PDF p. 76). English; `psychological`, `claimed`.
Adds the original voice of the late-cut cord; his minutes can stand beside
the measured ones already in the entry (68 s by hand, 4½–5 min by Doppler).

**18. Chapter 13, `post.reception` — reflection (resource, lineage).**
Leboyer's hands: slow, the baby prone on the mother's belly, never laid flat
on its back, the feet given a hand to push against, the head never touched.
> Most of all, let them move very, very slowly.

— LEB part three §18 (LEBp PDF p. 93); "Never flat on his back." (§16, LEBp p. 86); "an open hand the baby’s feet can meet, offering gentle resistance but able to be pushed away." (§16). English; `psychological`, `reported`.
Adds what helps, at first hand; the piece cites only Leboyer's light, bath
and cord (via the trial).

**19. Chapter 11, `fet.third-trimester` — reading (lineage; none of the five
kinds fits exactly, nearest `reflection`).** Leboyer reads the tightenings of
the last month as an embrace before labour.
> To his surprise the grip is now an embrace.

— LEB part two §9 (LEBp PDF p. 45); "The contractions of the final month of pregnancy, warming the uterus, preparing it for its new role." (LEBp p. 46). English; `psychological`, `claimed`.
Adds a school's reading beside the measured Braxton Hicks card in
`c11-cards.js` (line 111), which has none.

**20. After / Reflection — voice (later life; optional).** A woman born in
February 1939 whose father enlisted at once, on never having felt bonded to
her mother.
> There was the war. I was born in February 1939. My mother saw my father enlist right away.

— VSL PDF p. 164 (printed 162), ch. 8, a letter to Verny. English; `psychological`, `reported` (author-self).
Adds: a beginning shaped by war, named as the surrounding circumstance, not
as a parent's failure (AGENTS.md rule 5). Outside the journey proper.

Counts: fact 9 (1, 3–10), correction 2 (2, 16), voice 6 (11–15, 20; 15 also
hard), hard 2 (15, 17), reflection 1 (18), lineage reading 1 (19).
