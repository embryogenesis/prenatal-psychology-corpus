<!-- SPDX-License-Identifier: CC0-1.0 -->

# Blechschmidt, *Der menschliche Embryo / The Human Embryo* (1963) — the plate volume: method, specimens, and an index of the plates as drawing reference

One bilingual (German/English) atlas of 47 plates after plaster–styrol
reconstructions of sectioned human embryos from about 13 days to the start of
the third month, with a foreword, an introduction, two survey sheets, a
literature list and an index. The text is
`../../library/extracted/anat/blechschmidt-1963-der-menschliche-embryo.txt`,
extracted with `pdftotext -raw` (the default extraction scrambles the rotated
legends word by word). It is the plate volume that `catalog/WANTED.md`
(phenomenological embryology, priority 2) asks for as "visual reference for the
growth gestures".

Registers: `morphological` for what the specimens and plates show (counts,
sizes, structures named, specimen provenance); `biokinetic` for Blechschmidt's
reading of the stages as "developmental movements" (the introduction). Warrants:
`measured` for sizes and somite counts he gives, `reported` for ages (no method
is stated), `claimed` / `inferred` for the kinetic interpretation (it rests on
comparing stages; no force or flow is measured in this volume).

The plates were **looked at**: all 128 PDF pages were rendered at 40 dpi,
pages 20–113 were then viewed in contact sheets and about 30 of them at 60–70
dpi. The "what is shown" column below is my reading of the image together with
the legend nouns; the book itself states a view or cut plane for only one plate
(31, "Paramediane Schnittebene"). Plates are copyrighted (© 1963 Schattauer):
described only; nothing traced or copied; no image is in the repository.

Every quotation was confirmed against the flat file with `flatgrep.py`. The book
prints each text twice, German then English. Quotations are taken from the
English column where its text layer is clean (the German column has lost its
umlauts: "fiir", "Praparate"; two German quotations keep that damage and say so).
Locators: `pdf p. N` = 1 + form feeds before the passage; printed page in
brackets (front matter roman; plate and survey pages arabic; for plate pages
printed = pdf − 18).

## 1. Sources read

| id | author, title, year | file | size | read how |
| --- | --- | --- | --- | --- |
| BLE63 | Erich Blechschmidt, *Der menschliche Embryo. Dokumentationen zur Kinetischen Anatomie* / *The Human Embryo. Documentations on Kinetic Anatomy*, "Zweite, unveränderte Auflage" / "Second, unaltered Edition", F.-K. Schattauer-Verlag, Stuttgart; "© 1963 by F.-K. Schattauer-Verlag"; foreword dated Göttingen, January 1963; "45 mehrfarbige und 47 einfarbige Tafeln" / "45 coloured and 47 black-white plates"; drawings by W. Kircheiss (Dipl.-Ing.); printed by W. F. Mayr, Miesbach. PDF = Internet Archive scan (identifier `dermenschlicheem0000dreb`, scanned 2023-11); 128 pp.; filed as "Blachschmidt" | `blech/blechschmidt-1963-der-menschliche-embryo.txt` / `.flat.txt` (`-raw` extraction; 6317 lines; 118 form feeds = 129 text units, 14 of them empty) | 179 kB / 178 kB | **text: full** — title pages, foreword (pdf 9–10), contents (11), introduction (13–18), both survey sheets (20, 22), every plate legend page (24–112, even pages), captions, literature (115–116), index (117–123). **Images: viewed** — pdf 20–113 in contact sheets, ~30 pages at 60–70 dpi, survey sheets 20–23 and the contents page at 110–200 dpi |

Edition: the book says "second, unaltered edition" and prints only the 1963
copyright; the date of the first edition is not stated in the volume. The foreword
refers to "the earlier, preliminary treatise … published in 1961", which the
literature list gives as *Die vorgeburtlichen Entwicklungsstadien des Menschen*
(German and English), Karger, Basel–New York 1961 — the title note 03 lists as
*The Stages of Human Development Before Birth*.

## 2. Not read / failed

- Nothing failed. The text layer is image-OCR of a Latin-type scan with these
  damages (findings, because they change numbers):
  - printed "3½" in captions and contents is read as "31/4", "34/4", "314" in the
    text layer ("ca. 34/4 Wochen"). The image (pdf 11, pdf 25) reads **ca. 3½
    weeks**. Quote the image, not the text layer.
  - survey sheet row c: the text layer reads "mit 4 Somitenpaar 1,88 mm"; the
    printed line is "1 Somitenpaar" (pdf 20 image).
  - survey sheet row m: the text layer reads "Anfang des **8.** Monats"; the
    printed line is "Anfang des **3.** Monats" (pdf 22 image; plate captions and
    contents say 3rd month).
  - "ro mm", "To mm", "tomm", "Io mm" = 10 mm in several captions; "Kein" =
    "klein"; the plate numbers on the legend pages are often garbled ("TAPES",
    "DAFPEL 6") — plate numbers here are counted from the sequence and checked
    against the index.
  - the numbered leader lines of the legends are mixed into the text in
    reading order of columns, so legend numbers do not always sit next to their
    names; the plate **index** (pdf 117–123, "plate/number") is the reliable
    cross-reference.
- The drawings carry only numbers; no arrows, no scale bars, no cut planes
  except plate 31. Magnification is given only on the survey sheets
  (§4), not on the plates.
- Not held: the 1961 Karger volume; *Die pränatalen Organsysteme des Menschen*
  (1973), the other half of the WANTED entry (see § 9).

## 3. What the book is, in his own words (method)

**Material and technique.** Series of microtome sections of human embryos
(paraffin-embedded, stained) were turned into enlarged "total reconstructions"
about 80 cm high. Wax plates, the older technique, were too soft for that size;
he developed a plaster-of-Paris/styrol mixture for self-supporting models
(technique paper: Z. Anat. Entw. 118, 1954, p. 170–174, as the literature list
gives it). The reconstructions stand in the Göttingen anatomical institute. The
plates are **drawings** made from the models by W. Kircheiss, because photographs of
the models made relations appear that do not exist. `morphological`, `reported`
(by the maker).

> The collection thus made is the only one of its kind so far in existence.

— BLE63, pdf p. 10 [VI]; `morphological`, `claimed`

> mixture of plaster of Paris with styrol provides a substance with the necessary properties for the production of the reconstructions

— BLE63, pdf p. 10 [VI]; `morphological`, `reported`

> the artificial portions of the reconstructions, e. g. the layer edges of all the sections from which they are built up, are not shown

— BLE63, pdf p. 10 [VI]; `morphological`, `reported`

The drawings are therefore **idealised in two steps** that the book itself states:
the model's slab edges are removed from the drawing, and the colours are not those
of the models.

> The colours are intended only to show the relative positions, not to mark off individual organs into different germinal layer areas.

— BLE63, pdf p. 10 [VI]; `morphological`, `reported`

> have not been reproduced to match those set up in the Institute

— BLE63, pdf p. 10 [VI], on the colours; `morphological`, `reported`

So the flesh-tone, pink, grey-blue and green of the plates are the draughtsman's
code, not a record of specimen colour. Colours show "relative positions" and he
rejects germ-layer colouring ("The earlier, hypothetical germinal layer theory is
not used today", same page).

**Nomenclature.** The Paris anatomical nomenclature wherever possible, with the word
*Anlage* put before a name where the organ is not yet recognisable as the
preliminary of a later part (pdf p. 10). His own terms recur: *Entocystscheibe*
(entocyst disc, the bilaminar disc), *Dorsalwulst* (dorsal bulge, the neural fold),
*Haftstiel* (body stalk), *Herzwulst* (cardiac prominence), *Leberwulst* (hepatic
prominence), *Beugefalten* (flexion folds = visceral arches in the head),
*Nackenbeuge / Scheitelbeuge* (neck bend / crown bend), *Obere / Untere
Rückenbeuge* (upper / lower dorsal bend, at the limb buds), *Nabelschnurcoelom*
(coelom in the cord), *Chorda umbilicalis* (the cord at 30 mm).

**The thesis of the introduction** (`biokinetic`, `claimed`). Form and function are
not directly related; the "static picture" of the body is tied to the movements
by which it came about, "developmental movements"; kinetic anatomy would be "a new
basis of physiology". Development is a "development reaction" of a "development
substratum" (the egg, with the genes) to "development stimuli"; each stage is a
pattern within which the next forms. The embryo is the "natural plan" of the adult.
Organ function after birth presupposes its primitive form in the embryo
("performance-development", *Leistungsentwicklung*).

> The embryo is therefore the “natural plan” of the adult.

— BLE63, pdf p. 17 [XIII]; `biokinetic`, `claimed`

> Organ function in extrauterine life cannot be practised unless it has already taken place in the embryo in a simple form.

— BLE63, pdf p. 17 [XIII]; `biokinetic`, `claimed`

His examples, all stated as results of comparing the stages shown, none shown as
a measured force:

- arm: "a primitive 'grasping movement' with typical pronation of the under-arm,
  flexion of the fingers and opposition of the thumb";
- leg: from a primitive "sitting position" through a "standing position" back to a
  sitting position, anticipating later walking;
- lung and chest: periodic increase of chest girth, growth of the ribs, change of
  vault and flattening of the diaphragm, phrenic centres, pulmonary circulation =
  "primitive breathing movements";
- skin: the thickened ectoderm zones are the skin regions that first receive
  sensory innervation.

> is a primitive “grasping movement” with typical pronation of the under-arm, flexion of the fingers and opposition of the thumb

— BLE63, pdf p. 17 [XIII]; `biokinetic`, `claimed`

> from a primitive “sitting position” through a “standing position” back to a sitting position

— BLE63, pdf p. 17 [XIII]; `biokinetic`, `claimed`

> Its kinetics is an expression of primitive breathing movements.

— BLE63, pdf p. 17 [XIII], of the lungs; `biokinetic`, `claimed`

German of the same thesis, from the introduction (OCR umlauts lost, "angepafte" =
"angepaßte"):

> kein Organ eine Eigenform besitzt, sondern nur eine angepafte Gestalt

gloss: no organ has a form of its own, only an adapted shape.

— BLE63, pdf p. 13 [IX]; `biokinetic`, `claimed`

**What the volume does not contain** (counts on the flat file): no "metabolic field"
or any Stoffwechsel/metabol- word (0), no growth "forces" or arrows, no "dura"
(0), no placenta (0), no mother, pregnancy, birth beyond one sentence on the lungs
"after birth", no "shrinkage" (0), no "living" (0). The eight metabolic fields,
densation, distusion and the rest, which notes 03 and 45 attribute to Blechschmidt,
are **later** (1970s English books); this 1963 volume has the words
*Entwicklungsbewegung*, *Entwicklungsreaktion*, *Entwicklungsreiz*,
*Leistungsentwicklung* and nothing finer. Any arrow laid on these plates is the
project's, not the book's (note 45 § 4 says as much for the plates of B1–B3).

**Dead specimens, fixation, shrinkage — what he says.** Four statements, no more.

First, the sizes are of fixed material: the contents page says the length figures
"beziehen sich auf die formolfixierten Präparate" (German OCR: "Die Langenmafe
beziehen sich aufdie formolfixierten Praparate"; English: "taken on
formalin-prepared specimens"). The survey sheet marks the specimens of the
older group "(Formol)" and the younger ones "(in Paraffin)" (c, e) and "(in
Alkohol)" (f); a, b and d carry no medium. **The lengths of a–f and g–l are
therefore not in the same medium**, and he gives no conversion.

Second, fixation has a deadline: embryos

> They are only usable for a matter of a few seconds after their death for an exact kinetic-anatomic investigation.

— BLE63, pdf p. 16 [XII]; `morphological`, `reported`

Third, he names the objection that the method works on dead material, and answers it:

> Up until now it has not been thought that dead objects could provide an explanation of organic performances.

— BLE63, pdf p. 18 [XIV]; `biokinetic`, `claimed`

> every experiment creates abnormal, usually purposefully abnormal conditions

— BLE63, pdf p. 18 [XIV]; `biokinetic`, `claimed`

His answer: kinetic-anatomic facts are, "like mathematical laws or axioms", the
presuppositions of experiments, not their results, so they need no experimental
proof. This is an argument, not a measurement.

Fourth, the plates "may be regarded as standard tables" "under the usual reservations".

> Under the usual reservations, they may be regarded as standard tables

— BLE63, pdf p. 18 [XIV]; `morphological`, `claimed`

No word on tissue shrinkage in fixation and embedding, on distortion of the
curvature of the body by fixation, on how "length" was measured (greatest length
along the curve? straight chord?), on how the embryos were obtained (spontaneous
or surgical; the word "operativ" occurs only in titles of other authors' papers in
the literature list), on the mother, or on the state of the specimen at fixation.
A specimen-specific variant is flagged once: plate 11 lists an "A. umbilicalis
impar (Varietät)" and "V. umbilicalis impar" for the 4.2 mm embryo (pdf p. 40;
index) — a single umbilical artery in the model drawn as the stage.
Consequence for the project's rule (shapes from dead, fixed specimens): every plate
here is a **fixed, dehydrated-in-paraffin, sectioned, re-assembled** shape, further
smoothed by the draughtsman; the curvature of the early embryos in particular is
fixed-specimen curvature (§ 5).

## 4. The specimens: the two survey sheets

Plate 1 (pdf p. 21 [3]) and plate 2 (pdf p. 23 [5]) are black-and-white outline
sheets; the text pages facing them (pdf p. 20 [2], pdf p. 22 [4]) tabulate the
specimens. Ages are his, in days or weeks, **no reference point stated** (the
words Befruchtung, Ovulation, Menstruation do not occur in the volume): kept as his,
not converted (MOMENTS.md: PF / PO / GA). Row letters are his: a–f, then g, h, i, k, l, m (j is
skipped in the printed table).

Younger stages (survey I, pdf p. 20), all drawn about ×30, each in dorsal view and
as a median profile:

| row | specimen as printed | length / size | age as given | medium | his text (summary) |
| --- | --- | --- | --- | --- | --- |
| a | human germ disc ("Entocystscheibe"); "eigene Sammlung" | 0.23 mm max. | ca. 13 Tage | — | contour of the disc almost circular; primitive pit and axial process (first traces) |
| b | germ disc; Carnegie Coll. no. 5960 – Heuser | 1.6 × 0.9 mm | ca. 18 Tage | — | disc enlarged "antiapically"; dorsal bulges appearing; neurenteric canal and notochord laid down |
| c | embryo, "2 Mesodermseptenpaare bzw. 1 Somitenpaar"; "Embryo Da1 – Ludwig" | 1.88 mm | ca. 20 Tage | in Paraffin | dorsal flexion, "sandal" shape; amnion has grown ventrally along the body stalk; end bud forming |
| d | "3 metamere Mesodermseptenpaare bzw. 4 Somitenpaare"; Carnegie no. 3709 – Univ. Chicago H 279 | 1.74 mm | 21–23 Tage | — | two rows of somites by metameric septation; dorsal bulges not yet closed |
| e | "6 … Septenpaare bzw. 7 Somitenpaare"; Carnegie no. 4216 – Payne | 2.17 mm | 21–23 Tage | in Paraffin | markedly dorsal-flexed; heart between yolk sac and "tuba intestinalis superior", body stalk at the inferior one; neural tube closed between 3rd and 7th somite pair |
| f | embryo with 10 somite pairs; Carnegie no. 5074 – Corner | 3.0 mm | ca. 23 Tage | in Alkohol | still dorsal-flexed, beginning to curve dorsally convex; both ends overhang the yolk sac; omphalo-enteric duct appearing; neural tube open only at the two ends |

Note the two counting systems in one row: *Mesodermseptenpaare* ("metameric
mesoderm septa") and somite pairs. His somite number for c is lower than the
number in the bibliography for the same specimen: the literature list gives
"Embryo 1 Somitenpaar (Da1)", Ludwig 1928.

> Embryo with dorsal flexion (characteristic of this age group); it exhibits a sandal-like shape.

— BLE63, pdf p. 20 [2], row c; `morphological`, `reported`

Older stages (survey II, pdf p. 22), all "eigene Sammlung" except m, drawn at the
magnification given:

| row | specimen | length | age as given | medium | × | his text (summary) |
| --- | --- | --- | --- | --- | --- | --- |
| g | embryo, 27 somite pairs | 3.4 mm | 25–27 Tage | Formol | 10 | upper end bent ventrally; heart-level distance dorsal–ventral contour increased; neural tube closed; no limb anlage; three flexion folds (visceral arches) |
| h | 33 somite pairs | 4.2 mm | ca. 4 Wochen | Formol | 10 | ventral flexion stronger; limb anlagen as skin folds; four flexion folds; cord "strangförmig" |
| i | embryo | 6.3 mm | ca. 5 Wochen | Formol | 10 | maximal ventral curvature; liver bulge behind the heart; limb anlagen begin to articulate (knee, elbow); maxillary bulge, rim of the nasal pit; eyes still lateral |
| k | embryo | 10 mm | ca. 6 Wochen | Formol | 10 | beginning to straighten; abdomen enlarged by the liver; outer ear with transverse furrows; finger anlagen as slight elevations on the hand plate |
| l | embryo | 17.5 mm | ca. 7 Wochen | Formol | 5 | straightening advanced; hand in pronation, fingers longish; toe anlagen as elevations on the foot plate; pinna; bridge of the nose; eyes turned forward |
| m | embryo | 30 mm | "Anfang des 3. Monats" | not stated | 3 | egg-shaped trunk; external genitalia distinct; nail phalanges; forehead arches in front of the cerebrum; eyelids closed; "face already comparable in detail with that of the adult"; cord twisted |

> The curving ventrally at its maximum.

— BLE63, pdf p. 22 [4], row i (English column); `morphological`, `reported`

> Embryo beginning to straighten. Bulk of the abdomen increased by the development of the liver.

— BLE63, pdf p. 22 [4], row k; `morphological`, `reported`

> Erection continued, hand in pronation, fingers longish.

— BLE63, pdf p. 22 [4], row l; `morphological`, `reported`

> The torso has en egg-like shape.

— BLE63, pdf p. 22 [4], row m (the printed English has "en"); `morphological`, `reported`

> The forehead now arches far in front of the cerebrum. The eyelids cover the eyes.

— BLE63, pdf p. 22 [4], row m; `morphological`, `reported`

**Age and size conventions to keep as his.** (a) Lengths are never defined (greatest
length, crown–rump, neck–line?). The literature list uses "Nackenlinie" for Piper's
6.8 mm embryo and "Somitenpaare" counts for the younger ones, so
a CRL-type measure is probable but not stated. (b) The caption on every plate
gives a *calendar month* wording beside the length: 3.4 mm "Ende des 1. Monats",
4.2 mm "Anfang des 2. Monats", 10 mm "Mitte des 2. Monats", 17.5 mm "Ende des 2.
Monats", 30 mm "Anfang des 3. Monats" — while the survey gives 4, 5, 6, 7
weeks for 4.2, 6.3, 10, 17.5 mm. The two scales agree only if his month is four
weeks counted from the beginning of development. (c) 3.1 mm (plates 3–6) is
"ca. 3½ Wochen" on the plates and in the contents, and is **absent from the survey
sheets**; survey row f is 3.0 mm with 10 somite pairs at "ca. 23 Tage" (Carnegie
5074). Whether plates 3–6 draw the same specimen as row f, or another one, is not
stated; the legend of plate 3 names "VII. Somit" in the lateral segment. Unresolved.
(d) The survey gives "ca. 10 ×" for g–k, "5 ×" for l and "3 ×" for m; the plates carry
no scale; each plate is filled to the page, so relative size across plates is **not**
preserved, whereas survey plate 2 is drawn at the printed magnifications (checked by
eye only). (e) Sex: the 30 mm fetus is female by the legends — "Ovarium",
"Uterus", "Clitoris", "Labium maius/minus" (plate 47, pdf p. 112); the other
specimens carry no sex information.

## 5. Index of the plates (pdf page → specimen, stage, what is shown, use as reference)

Each plate = a **legend page** (outline drawing with numbered leaders and a key,
black-and-white, "TAFEL n") and the **colour page** facing it ("PLATE n", with the
size and stage line and the printed page number). Pdf pages: legend 2n + 18, colour
2n + 19 (n = 3 … 47); printed page of the colour page = 2n + 1. Series are
dissections in layers of one reconstruction: from the intact surface to progressively
deeper layers (vessels, nerves, skeleton, muscles, viscera), at the same
orientation within a series. Views are mine, from the images; legend nouns are
the book's. Sizes and stages are the captions (his).

| plate | pdf (legend / colour) | specimen, size, stage as captioned | what is shown | useful as reference for |
| --- | --- | --- | --- | --- |
| 1 | 21 | survey I: a–f, 0.23–3.0 mm, ca. 13–23 d | line drawings, each specimen from the dorsal side and in median profile; amnion, yolk sac, body stalk, chorion, allantois, primitive pit, neurenteric canal, neural groove/tube, neuropores, somites, tubae intestinales, otic placode, heart | the earliest sequence: disc → dorsal flexion ("sandal") → closing tube; the only plate with chorion (index "Chorion 1/4") and a whole-ovum outline |
| 2 | 23 | survey II: g–m, 3.4–30 mm | line drawings in lateral view at 10×–3×: from the tight ventral curl to the straightening body with hand and foot plates | one-page silhouette series of **posture change** 4–8 wk: curl, maximum curl at 6.3 mm, rising, "Aufrichtung" |
| 3 | 24/25 | 3.1 mm, ca. 3½ weeks | dorsal view, intact: neural folds and groove, open at the head end, somite row down both sides, amnion edge and yolk-sac rim cut, cord/stalk stump below | the plate-like, straight, nearly flat embryo before it curls (compare note 03 "still upright"); neurulation (`emb.neurulation`) |
| 4 | 26/27 | 3.1 mm | ventral aspect into the opened gut/yolk-sac endoderm: wide gut floor, "Obere/Untere Darmpforte" (upper/lower intestinal portal), heart end at the top, stalk below | how open the gut still is to the yolk sac; the portals as folding hinges (`emb.folding`) |
| 5 | 28/29 | 3.1 mm | oblique lateral, partly opened: head end with optic sac anlage, mandibular and hyoid folds, pharyngeal pouch membranes, primitive pericardium, yolk sac cut away | the first head folds and the heart sitting below them |
| 6 | 30/31 | 3.1 mm | cut-open lateral-oblique: lumen of the neural tube, notochord, gut, pericardium, otic placode, cardiac prominence, neuropores | inside of the closing tube; heart tube position |
| 7 | 32/33 | 3.4 mm, 27 somite pairs, "Ende des 1. Monats" | left lateral, external: head bent over the heart bulge, three flexion folds, somite row, end bud, amnion/yolk stalk/cord stump (index: amnion 7/16, Haftstiel 7/23, allantois 7/25, cord coelom 7/17–19) | the **C-curl** in profile with the cord's origin; `emb.folding`; amnion at the cut |
| 8 | 34/35 | 3.4 mm | lateral, body wall off: brain vesicles, cranial nerves V, VII, VIII as "mesenchymal guide structures", vessels (veins blue, arteries red), heart, gut, notochord | head-to-heart relation; vessels and nerves before the muscles |
| 9 | 36/37 | 3.4 mm | deeper: heart, foregut and pharynx, Seessel's pocket, pouches, gut loop | gut and heart as one curled system |
| 10 | 38/39 | 3.4 mm | heart, liver bulge, gut tube, with the outline of the head above (neuromeres, thyroid epithelium, Rathke pocket region) | pharynx–heart–gut in a column; the hinge under the head |
| 11 | 40/41 | 4.2 mm, 33 somite pairs, "Anfang des 2. Monats" | left lateral, external: head with optic region, maxillary bulge, neck notch, four flexion folds, heart and liver prominences, arm and leg buds with upper and lower "Rückenbeuge", mesonephric region, amnion with serosa, region of the former body stalk, cord | **limb buds** first as folds, cord stump, liver and heart bulges: `emb.limbs-face`; single umbilical artery in the legend |
| 12 | 42/43 | 4.2 mm | ventral-oblique external: face turned toward the viewer, cord stump with cut vessels | the face and the cord's cut base from the front |
| 13–18 | 44/45 … 54/55 | 4.2 mm | six layers of one lateral dissection: 13 nervous system, vessels, aortic arches, heart (cranial nerves, "Leitstrukturen"); 14 heart, liver, intestine, vessels; 15 deeper, pharynx, cavum oris opened; 16 pink organ mass (gut and liver region) with the great veins; 17 body wall with a window onto heart and liver; 18 large window: heart, gut, liver, cord coelom | the heart and liver as the great bulges under the head; layers of body wall (Plate 17–18 show wall thickness) |
| 19 | 56/57 | 6.3 mm, "ca. 5 Wochen" | left lateral, external: big head, eye, nasal pit, maxillary bulge, visceral arches, neck bend, arm bud (hand plate), leg bud, heart and liver prominences, cord | maximum curl in profile, face forming (`emb.limbs-face`) |
| 20–22 | 58/59, 60/61, 62/63 | 6.3 mm | lateral dissection series: 20 skeleton anlagen (somite derivatives), nerves, eye cup, lens, gut and mesonephric ducts (green); 21 vessels (arteries red, veins grey-blue), optic fissure, optic cup; 22 deeper: aorta and arches, ear vesicle, vestibular and cochlear parts | eye cup and lens; nerve and vessel plans; the vertebral column as a repeated row |
| 23 | 64/65 | 10 mm, "Mitte des 2. Monats" | left lateral, external: crown bend, neck bend, eye, nasal pit, maxillary bulge, **external ear**, hand plate (index 23/17), foot plate (23/23), cord (23/21), tail apex | beginning of straightening; hand and foot plates; the face in profile |
| 24–30 | 66/67 … 78/79 | 10 mm | lateral dissection series: 24 spinal nerves, brain vesicles, eye, heart/liver; 25 nerves and vertebral/rib anlagen; 26 **vessels over head and trunk** (printed p. 53, the page Höppner cites, note 47); 27 vessels only, rest in outline; 28 muscle anlagen (red) and cartilage; 29 viscera (liver, gut, lung anlage) beside the rib anlagen; 30 body wall with a window into thorax and abdomen | stack of systems; vessels first as networks |
| 31 | 80/81 | 10 mm | **paramedian section** (legend: "Paramediane Schnittebene"): brain ventricles, striatum, thalamus, cerebellum anlage, hypophysis (oro- and neuro-), nasal vestibule, choana, spinal canal, gut | the only plate with a stated cut plane; brain–face–gut in one profile |
| 32 | 82/83 | 17.5 mm, "Ende des 2. Monats" | left lateral, external: supraorbital and infraorbital bulges, nose, external acoustic meatus, shoulder, elbow, back of the hand on the chest, foot, cord stump | **the human posture at 7 weeks**: hands to the chest, curled legs, face with nose; `emb.limbs-face` |
| 33–38 | 84/85 … 94/95 | 17.5 mm | dissection series: 33 dorsolateral view: spinal cord, nerve roots, vertebral and rib cartilage, ear region; 34 chondrocranium, hand skeleton, nerves, organs; 35 nervous system alone, brain to plexuses; 36 skeleton, vessels, nerves; 37 vessels and nerves, rest outline; 38 muscle anlagen over the skeleton | arms/hands as cartilage and nerves; the nerve plan as a drawn tree |
| 39–42 | 96/97 … 102/103 | 17.5 mm | 39 windows into the head, thorax and abdomen with organs in situ; 40–42 the trunk organs as one block: heart, lung buds, liver, gut loops, aortic arch, ductus arteriosus, descending aorta, sympathetic chain; 41 windows cut; 42 view of the block with its spinal and sympathetic cord | **organs as one packed mass**; arch and ductus (a later "breathing" motif, per his thesis) |
| 43 | 104/105 | 17.5 mm | ventral: trunk opened; pharyngeal derivatives (thymus, thyroid, parathyroids), larynx, trachea, lung, heart, external acoustic meatus | front view of the throat–chest organs |
| 44 | 106/107 | 17.5 mm | **median section**: brain, thalamus, striatum, ventricles, gut tube (green), urogenital organs, spinal canal | whole-body profile in section |
| 45 | 108/109 | 30 mm, "Anfang des 3. Monats" | ventral: whole fetus; head opened to show brain (hippocampus, choroid plexus, caudate, insula), chest opened to ribs and muscles; arms and legs as outline; legs crossed; "Chorda umbilicalis (enthält den sog. physiologischen Nabelbruch)" | the fetus's pose: hands to the chest, legs crossed; cord with the physiological umbilical hernia |
| 46 | 110/111 | 30 mm | ventral: thorax and abdomen opened; heart, lungs, thymus, diaphragm, liver, **small intestine still in the cord coelom**; amnion epithelium of the cord (46/24); genitals | the herniated gut in the cord; heart and lungs enclosed by the ribs |
| 47 | 112/113 | 30 mm | deeper: lungs, trachea bifurcation, oesophagus, stomach, kidneys, adrenals, pancreas, jejunum, ovary, uterine tube (Müllerian duct), uterus, clitoris; vagus and recurrent nerves | the deepest layer; sex organs of the female fetus |

> Chorda umbilicalis (enthalt den sog. physiologischen Nabelbruch)

gloss: the cord (contains the so-called physiological umbilical hernia).

— BLE63, pdf p. 108 [90] (legend of plate 45; German OCR, umlaut lost); `morphological`, `reported`

> Intestinum tenue (noch im Nabelcoelom)

gloss: small intestine (still in the umbilical coelom).

— BLE63, pdf p. 110 [92] (legend of plate 46); `morphological`, `reported`

The "Leitstrukturen" in plate 8 and following ("N. V, mesenchymale Leitstruktur")
name the nerve's path as a mesenchymal guiding structure — a kinetic-anatomy
term, `biokinetic`, `claimed`.

**What the series cover, and what they omit (relevant to "child includes
periphery").** By the index, amnion appears on plates 1, 3–7, 11, 12 and 46; the yolk sac on plate
1 and, cut, on plates 3–6 (yolk *stalk* 12/14, 15/30, 29/42); body stalk (Haftstiel) on
1, 3–7, 11, 12; allantois on 1, 4, 6–13, 15–18, 20, 21, 24, 26, 28–31, 34, 44; chorion
only plate 1 (item 4). **There is no placenta (0 hits), no decidua and no maternal tissue of any kind**
(the "Uterus" of plate 47 is the fetus's own); no sac with fluid is drawn; the cord is always a cut stump
(plate 46 draws its amnion epithelium). The extra-embryonic part of the child is therefore
**not** in this volume after day 23: the plates cannot be used to size or place
sac, placenta or membranes.

## 6. Moments

### `emb.bilaminar`, `emb.gastrulation` — plate 1 rows a–b (survey I)

The germ disc is called "Entocystscheibe" (0.23 mm, ca. 13 days, own collection) and
at 1.6 × 0.9 mm (ca. 18 days, Carnegie 5960) already carries the primitive pit,
axial process and "neurenteric canal" (primitive canal). Outline drawings only,
no colour plate. `morphological`, `reported` (ages his). Cross-check: note 45 § 5
quotes B1 for the same 0.23 mm disc as the only one analysed by reconstruction;
this volume confirms the disc, the size and "eigene Sammlung" and gives its age.

### `emb.neurulation` — plates 3–6; survey rows c–f

Dorsal flexion at about 20–23 days ("sandal" shape); the neural folds ("Dorsalwülste")
rise, and the tube closes between the 3rd and 7th somite pair while both ends
stay open (neuropores). `morphological`, `reported`. Use: plate 3 is the
cleanest view of the flat, straight, two-lipped body before curling.

### `emb.folding` — plates 7–18; survey rows f–i

His own sequence in words: dorsal flexion → "dorsally convex" → upper end bent
ventrally (27 somites) → ventral flexion stronger (33 somites) → "maximal
Ventralkrümmung" at 6.3 mm → "Beginn der Aufrichtung" at 10 mm. The distance between
the dorsal and ventral contour at the heart is the measure he gives (rows g, h).
`morphological`, `reported`; reading of the fold as developmental movement:
`biokinetic`, `claimed` (the volume gives no mechanism; for the mechanical account
see note 03 and B1).

Note against note 03: the sequence here shows the curl as **both** a
maximum-curl and an unrolling in the fixed series; the lengths printed
(3.0, 3.1, 3.4, 4.2 …) increase monotonically; the volume itself offers no instance of an
embryo that is "shorter while curled" (§ 8).

### `emb.limbs-face` — plates 11, 19, 23, 32 (external views) and the dissection series

Limb anlagen: absent at 3.4 mm; "Hautfalten" at 4.2 mm; with knee and elbow
regions at 6.3 mm; finger anlagen as elevations at 10 mm; toe anlagen, hand in
pronation at 17.5 mm; nail phalanges at 30 mm. The face: maxillary bulge and nasal
pit rim (6.3 mm, eyes lateral); external ear furrows and lateral nasal wall
(10 mm); eyes turned forward, nasal bridge appearing (17.5 mm); eyelids closed,
forehead arching in front of the brain (30 mm). `morphological`, `reported`.
The grasping/sitting reading of arm and leg: `biokinetic`, `claimed` (quotations
in § 3).

### `emb.heart` — plates 4–6, 8–10, 13–18

The "Herzwulst" lies between the yolk sac and the upper intestinal portal at 3.1
mm (survey e); from 3.4 mm the heart is a bulge with the liver bulge behind it. The
plates show the chambers and great vessels as shapes, not beating. `morphological`.

### `fet.umbilical` — cord, in the plates only as anatomy

Cord: "strangförmig" (rope-like) at 4.2 mm, with coelom (Nabelschnurcoelom,
index 7/17–19, 9/24–27), **twisted** at 30 mm, containing the small intestine
(physiological hernia) on plates 45–46. Nothing on blood flow, on the mother or on
the placenta. `morphological`, `reported`.

> Umbilical cord is twisted.

— BLE63, pdf p. 22 [4], row m; `morphological`, `reported`

### `fet.transition` — plates 45–47

The 30 mm specimen at "Anfang des 3. Monats" is the only fetal one; its plates are
organ-level (viscera, brain). The sentence that his face can be "compared with
that of an adult" is the plate-volume's one gesture toward expression. `morphological`.

## 7. Design implications for the atlas

- **Use as shape reference for the embryo proper only**, with the caveats of
  `draw-the-living-embryo`: fixed (formalin; paraffin/alcohol for rows c–f), sectioned,
  model-built, hand-redrawn, and with an unrecorded history of how each embryo died
  and was obtained. The curvature in plates 7–19 is the curvature of a fixed
  specimen; he reports no shrinkage correction and no living observation. The
  scale of each plate is not preserved: take proportions from the survey sheets
  (×30 / ×10 / ×5 / ×3) and from the printed lengths, not from the plate page.
- **Per gesture** (his captions, usable as labels with his register): the dorsal
  flexion "sandal" (plates 1c, 3); the ventral C-curl and the rising ("Aufrichtung")
  (plate 2, 7, 11, 19, 23, 32); arm to chest, hand pronated (plates 32, 45);
  legs crossed (45–47); the hernia of the gut into the cord (45–46); the
  face turning forward (plates 19, 23, 32).
- **The plates do not draw the child's periphery.** Sac, placenta and membranes are
  absent after plate 1; cord only as a stump. Anything drawn for those must come
  from other sources (England, Nilsson, notes 13/14/31). The cord appears here with
  its coelom and herniated gut at 4–8 weeks (as his count), which is the only
  cord content the plates carry.
- **Environment, briefly.** The introduction proposes the plates as tables for
  "when the origin of possible deformities was laid" and says that embryopathies are
  linked to the development periods shown. This is a timing table for
  vulnerability — one more reason for the supporting environment and society to
  secure those weeks; the book itself says nothing on mother or environment.
- Do not put an arrow on a plate as if the book drew it (§ 3, last paragraph).

## 8. Bearing on other notes

The primary contradicts nothing earlier. Four findings bear on other notes; five
are cross-checks.

**Findings**

- **Note 47, Höppner Fig. 11.7 ("Blechschmidt, *The human embryo*, 1963, p. 53"; H10).** Printed p. 53 is **plate 26** (pdf p. 71): 10 mm embryo ("Mitte des 2. Monats"), left lateral, vessels over head and trunk. Legend (pdf p. 70): Plexus venosus mesencephalicus, A. chorioidea, V. praeotica, V. capitis, A. cerebri anterior — vessels on the brain vesicles. The volume has no word "dura" (0 hits): "before the dura girdles develop" is Höppner's comment, not the plate's. The source plate can be viewed here. BLE63 pdf p. 70–71 [52–53].
- **Note 03, leads: "Blechschmidt: *Der menschliche Embryo / The Human Embryo* (1963)".** The volume is the "second, unaltered edition", © 1963 Schattauer, 47 plates; its "preliminary treatise" is Karger 1961, which the literature list titles *Die vorgeburtlichen Entwicklungsstadien des Menschen* (German/English) = note 03's *The Stages of Human Development Before Birth*. BLE63 pdf p. 6–8, 10, 115 [VI, 97].
- **Note 45 § 5, the plates and arrows.** The 47 black-and-white legend pages (plates 1–2 survey + 45 key pages) carry numbered leaders only — **no arrows**; the text has no force or metabolic-field vocabulary. BLE63 pdf p. 21–113.
- **`catalog/WANTED.md`, phenomenological embryology, "the drawings and photographs".** The 1963 volume has **drawings only**; the author says photographs of the models were unsuitable (accidental light and shade create relations that do not exist). Any photographs would be in the 1973 volume, which stays wanted. BLE63 pdf p. 10 [VI].

**Cross-checks**

- 03 § `emb.folding`: "3.1 mm embryo (~24 days)" (B1) and "2.57 mm (~26 days)": the
  1963 volume gives 3.1 mm as "ca. 3½ weeks" (≈ 24–25 days, consistent) but has no
  2.57 mm specimen; its lengths rise monotonically with age (3.0, 3.1, 3.4, 4.2 mm),
  so the "shorter while curled" statement cannot be tested here (nor is the
  length measure defined).
- 03 summary, "growth grasping / growth kicking": the 1963 words are "primitive
  'grasping movement'" and the sitting–standing–sitting leg; "growth" and "metabolic
  field" do not occur. Consistent with B1/B2 being later books.
- 45 § 5, B1 "almost 1 meter high" reconstructions: BLE63 says "approx. 80 cm. in
  height" (pdf p. 10); different book, different statement.
- 45 § 5, the 0.23 mm disc: BLE63 plate 1a = 0.23 mm max., ca. 13 days, own
  collection (pdf p. 20, 21).
- 45 § 5, "dead, fixed, stained": the author states it for the length figures
  (formalin) and for the method (§ 3).

## 9. Cautions and leads

- The only bridge from these plates to a living embryo is the author's thesis that
  dead fixed objects suffice; no source here tests it. His thesis rests on
  comparison of stages; the plates themselves are `morphological` and stand on
  their own.
- Ages: his, no reference point; plates are not for dating. Months are four-week
  months by the evidence of § 4.
- The 1963 "Normentafeln" are a single series from one collection; one specimen
  per stage; variants are not shown except by mention (plate 11, single umbilical
  artery).

**Leads** (cited in the volume, not held; author, title, year, priority, why):

| priority | item | why |
| --- | --- | --- |
| 2 | E. Blechschmidt, *Die pränatalen Organsysteme des Menschen* (1973) | the later plate volume; photographs and drawings; the WANTED entry's second half |
| 2 | E. Blechschmidt, *Die vorgeburtlichen Entwicklungsstadien des Menschen* / *The Stages of Human Development Before Birth* (Karger 1961) | the "preliminary treatise"; German/English; the earlier presentation of the same reconstructions with text |
| 2 | F. Hochstetter, *Bilder der äußeren Körperformen einiger menschlicher Embryonen aus den beiden ersten Monaten* (Bruckmann 1907) | external-form pictures of specimens; a check on the plate silhouettes (plates 2, 7, 11, 19, 23) |
| 3 | J. Kollmann, *Handatlas der Entwicklungsgeschichte des Menschen* (Fischer 1907); H. Voss, *Embryologischer Atlas für Studenten*, 2nd ed. (1962) | older visual atlases the book names |
| 3 | Blechschmidt, "Die Entwicklungsbewegungen der Somiten …" (Z. Anat. Ent. 120, 1957); "Die Differenzierungsbewegungen der menschlichen Nase" (1957); "Entwicklungsfunktionelle Untersuchungen an der menschlichen Ohrmuschel" (Acta Anat. 25, 1955); "Die Gestaltungsfunktionen der menschlichen Oberhaut" I–II (1963) | single-organ kinetic papers on the structures the plates show |
| 3 | Blechschmidt, scientific films *Die frühembryonale Entfaltung der Lunge* (C 776/1959), *Die Entstehung der Linsennähte* (C 721/1956), Institut für den Wissenschaftlichen Film, Göttingen | moving renderings of his reconstructions (viewing, not text) |
