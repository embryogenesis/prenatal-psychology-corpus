<!-- SPDX-License-Identifier: CC0-1.0 -->

# Mice in a glass bowl, cortisol across the placenta, and the quiet fetus of 1940 — Newton, Foshee & Newton 1966; Newton, Peeler & Newton 1968; Gitau et al. 1998; Windle 1940

Four primaries for claims the corpus held only through relays: Niles Newton's
two mouse experiments on disturbance and labour (relayed by Newton 1987, note
74), the paired maternal–fetal cortisol letter (relayed as "Glover" in note 06),
and Windle's textbook, the source of Greenacre's fetal quiet (note 78). The
texts are under `../../library/extracted/` (`prenatal`, `fetal`).

Registers and warrants. NEW66, NEW68: `morphological` (labour physiology),
warrant `measured` for their own data — **all in mice** (CF1 strain) — and
`inferred` for the authors' readings (ecology, the fetus ejection reflex).
GIT98: `empirical-psych` / `morphological`, `measured` (43 women and their
fetuses, 13–35 weeks). VER21 (the Handbook chapter that relays the cortisol
claim): `empirical-psych`, `reported`. WIN40: `morphological`, `measured` for
Windle's own laboratory data (**cat** above all; also guinea pig, sheep, rat)
and for his own few human observations at hysterotomy; `reported` for the
human data he relays (Minkowski, Hooker, Ahlfeld, De Snoo, Sontag and Wallace);
`claimed` for his statements on what the fetus does or does not experience.
The species is named on every datum below.

Locators: `pdf p. N` = 1 + form feeds before the passage in the extracted
file; the printed page follows in brackets. Printed page = PDF page + 1559 for
NEW66 (*Science* 151, pp. 1560–1561), + 1095 for NEW68 (pp. 1096–1102), + 706
for GIT98 (pp. 707–708), and PDF page − 18 for WIN40 (PDF p. 19 = printed 1;
front matter is roman-paged). Every quotation was confirmed against the flat
file with `flatgrep.py` (§10).

## 1. Sources read

| id | author, title, year | file | size | read how |
| --- | --- | --- | --- | --- |
| NEW66 | Niles Newton, Donald Foshee, Michael Newton, "Parturient Mice: Effect of Environment on Labor", *Science* 151 (25 March 1966) 1560–1561; received 10 November 1965; supported by NIH grant FR-5086 | `prenatal/newton-foshee-newton-1966-parturient-mice.txt` (2 PDF pp. + empty p. 3) | 13 kB | **full**: abstract, text, Fig. 1 legend, 5 references. **Ignored:** PDF p. 1 down to "(1958)." (lines 1–45 of the file) and the reference list of 14 items interleaved further down are the end of the preceding report (Mandell, Chaffey, Brill, Mandell, Rodnick, Rubin, Sheff, on urine volume and osmolality in the REM state, received 13 January 1966); the last lines of PDF p. 2 are the start of the next report ("Russian Luna IX Pictures: Provisional Analysis") |
| NEW68 | Niles Newton, Dudley Peeler, Michael Newton, "Effect of disturbance on labor: An experiment with 100 mice with dated pregnancies", *Am J Obstet Gynecol* 101(8) (15 August 1968) 1096–1102; Northwestern University, University of Mississippi, University of Chicago; Public Health Service grant FR-05386 and the John R. and Doris J. Haire Foundation | `prenatal/newton-peeler-newton-1968-disturbance-on-labor.txt` (7 PDF pp. + empty p. 8) | 25 kB | **full**: abstract, introduction, method, results, Tables I–VI (layout scrambled, rebuilt in §4 with the sums checked), comment, 26 references |
| GIT98 | Rachel Gitau, Alan Cameron, Nicholas M. Fisk, Vivette Glover, "Fetal exposure to maternal cortisol", *Lancet* 352 (29 August 1998) 707–708, research letter; Imperial College School of Medicine, Queen Charlotte's and Chelsea Hospital, London | `fetal/gitau-1998-fetal-exposure-maternal-cortisol.txt` (2 PDF pp. + empty p. 3) | 12 kB | **full** for this letter: text, figure and legend, 5 references. **Ignored:** the other research letters in the file — the end of a letter on a meningococcal outbreak linked to a sports club (PDF p. 1, top, with its table) and a letter on restenosis after carotid angioplasty (Crawley, Clifton, Taylor, Brown; PDF p. 2) |
| WIN40 | William Frederick Windle, *Physiology of the Fetus: Origin and Extent of Function in Prenatal Life*, W. B. Saunders, Philadelphia and London. Title page dated **1941**; verso "Copyright, 1940, by W. B. Saunders Company"; this copy is a 1941 printing of the 1940 book (St. Olaf College Biology Library stamp, PDF p. 2) | `fetal/windle-1940-physiology-of-the-fetus.txt` (272 PDF pp.; text printed pp. 1–227 = PDF pp. 19–245, index pp. 229–249, library date-due slip) | 520 kB | **chapters**: contents (PDF pp. 13–17) recorded; read in full ch. X "The Genesis of Function in the Nervous System" (pp. 138–157), XI "Conditions Regulating Fetal Nervous Activity" (158–172), XII "Fetal Motor Reactions and Reflexes" (173–182), XIII "The Fetal Senses" (183–190), VI "Fetal Respiratory Movements" (78–98); read in part ch. I (Introduction, pp. 1–10), ch. II "The Fetal Heart" (heart rate and nervous control, pp. 17–21), ch. VII (swallowing, p. 100); the rest searched |
| VER21 | Thomas R. Verny, "The Pre- and Perinatal Origins of Childhood and Adult Diseases and Personality Disorders", ch. 5 in Evertz, Janus, Linder (eds.), *Handbook of Prenatal and Perinatal Psychology*, Springer 2021, doi:10.1007/978-3-030-41716-1_5 (the corpus's HB-5, note 06) | `prenatal/handbook_epub.txt`, spine item `978-3-030-41716-1_5_Chapter.xhtml` | (2.8 MB book) | **searched**: the one sentence on maternal–fetal cortisol and its two references |

**Contents of WIN40** (PDF pp. 13–17; the OCR of the dotted leaders is
garbled, chapter titles checked against the chapter openings): Preface (v–vii);
I Introduction (1: relation of fetal to maternal organism, experimental
methods); II The Fetal Heart (11: initiation of the beat, fetal
electrocardiogram, pulse rates, nervous control, blood pressures); III The Fetal
Circulation (29); IV The Blood of the Fetus (49); V Fetal Respiration (59:
gaseous exchange, oxygen capacity, dissociation curves, asphyxia at birth, 75);
VI Fetal Respiratory Movements (78: in the intact animal, under experimental
conditions, oxygen and carbon dioxide, aspiration of amniotic contents, fetal
hiccup, summary); VII The Fetal Digestive System (99: swallowing, gastric and
intestinal motility, meconium); VIII The Fetal Kidneys and Fluids (112:
amniotic fluid, the fetal skin); IX The Fetal Muscles (128); X The Genesis of
Function in the Nervous System (138: myogenic and neuromotor responses, genesis
of reflex behaviour, the concept of a total pattern, early reflexes in
mammalian embryos); XI Conditions Regulating Fetal Nervous Activity (158: plan
of structural development, myelogeny, (a) the quiescence of intra-uterine life
164, (b) afferent stimulation in utero 165, (c) neural thresholds 166, (d)
muscle tonus and mass movements 168, (e) susceptibility gradients to asphyxia
169, (f) inhibition by higher centres 170); XII Fetal Motor Reactions and
Reflexes (173: feeding, posture and progression, eye reflexes, palmar and
plantar reflexes); XIII The Fetal Senses (183: the skin as receptor — pressure,
touch, pain 184, temperature 186; proprioception 186; olfactory, gustatory,
visceral 188; hearing and vision 188); XIV The Fetal Endocrine Glands (191); XV
Fetal Nutrition and Metabolism (206). References follow each chapter.

## 2. Not read / failed

- Nothing failed; all four files carry a text layer.
- **NEW66, Table 1** (birth sequence for each mouse, hour by hour, F/U) is
  scrambled into single numbers in the extraction and cannot be rebuilt; the
  totals in the text are used. Fig. 1 (bar charts) is lost except its legend.
  OCR: "first-born pulps" and "termnwere" in the abstract; "UniversityMedical",
  "Departmentof". The two 1966 papers are distinct: NEW66 cites the other,
  *Obstet Gynecol* 27:371 (1966), as "in press" (ref. 3); that paper is not held.
- **NEW68**: two-column layout broken into one word per line on pp. 1–3; the
  tables are scattered. Tables I, III, IV, V, VI are rebuilt in §4 and each
  rebuild was checked by its sums (group totals 349 / 350 / 349 = 1,048 pups;
  alive + dead per row; percentages). **Table II** is only partly rebuilt: the
  column headings are lost ("be~e~~!~~d~", "gzi"); the order continuous –
  control – periodic is inferred from the text (the continuous group has no
  labour inertia and the lowest SD; the control SD is "almost three times" that
  of the continuous group: 3.4 against 1.2). The counts of "prolonged labor" for
  control and periodic (5 and 6) cannot be assigned to a column. OCR:
  "difierences", "in@ence", "ef’iects", "9fj" (= 96), "8yz" (= 8½),
  "compouncling", "cnvironments", "Universtty". Superscript reference numbers
  are partly garbled ("elsewhere.ll", "~", "*l"); attributions to references
  are made only where the number is legible.
- **NEW68, Table I footnote †**: printed "F = 2.04; d.f. = 2,90; p > 0.20" (as
  far as the scramble can be read). F(2, 90) = 2.04 corresponds to p ≈ 0.14
  (my arithmetic), not > 0.20; the text says only "not significant at the 0.05
  level". Either the OCR or the print is wrong; the conclusion (not
  significant) stands.
- **GIT98**: clean; "11␤-hydroxysteroid" is a lost β. The procedure by which
  fetal blood was drawn is not named in the letter (see §4).
- **WIN40**: PDF pp. 1, 7 are OCR noise (cover, dedication "To S. I. Korn");
  pp. 3, 4, 8, 12, 18 are empty. The contents pages are garbled in their
  leaders. In the body, superscript reference numbers appear as `*`, `!`, `?`,
  `°`; line-end hyphenation is sometimes left as a space in the flat file
  ("Mam malian", "em bryos", "sim ple"), so quotations below avoid those words.
  In one passage on hearing (PDF p. 207, printed 189) the column order is
  scrambled ("Sontag sented good evidence that the human and Wallace have pre-
  fetus"); it is paraphrased, not quoted. Figures (photographs, kymograph and
  crystograph records, Table 5 of heart rates) are partly lost; the heart-rate
  table is not used.
- **Not read in WIN40**: ch. III–V, VII–IX, XIV, XV beyond searching; the index.
- Works named in these texts and not held: see §9 Leads.

## 3. Summary of the lineage (≤ 400 words)

**Newton, Foshee & Newton 1966 (mice).** 30 CF1 mice at term, moved for 52
hours, every hour or every 2 hours, between their familiar covered nest box and
a glass bowl on gravel scented with cat-cage bedding. Of 25 that delivered, 19
had the first pup in the cage, 6 in the bowl (p < .01); 138 pups were found in
cages, 87 in bowls (p = .05). Pup deaths were few and not higher in the bowl.

**Newton, Peeler & Newton 1968 (mice).** 93 mothers, 31 per group, moved every
2 hours for 36 hours: cage–cage (control), bowl–cage (periodic), bowl–bowl
(continuous disturbance). Continuous disturbance delayed the first pup (median
18.5 h against 10.0 h; means 17.1 against 12.8, p < 0.05); periodic did not.
The first-to-last-pup span did not differ in mean, only in spread: continuous
mothers had no pauses, periodic mothers the longest. Pup deaths: 12.3 % against
8.0 % in controls (p = 0.036); after pauses of 6–22 hours 7 of 16 pups were
dead. Mothers chose cover. The authors read this as a reflex with an ecology —
hold the young back until safe, empty the canal fast once committed — the
"fetus ejection reflex".

**Gitau et al. 1998 (women).** 43 paired maternal and fetal samples at 13–35
weeks, at clinically indicated fetal procedures: maternal cortisol about 11
times fetal; fetal rises with maternal (r = 0.62, "about 40%" of the variance).
The relayed "100 women at 32 weeks" is not this letter.

**Windle 1940 (cat above all).** The 1930s laboratory in synthesis: reflex arcs
close before the embryo moves on its own (cat 14 mm; "the 8th week in man");
tracts are laid from the motor side towards the sensory; behaviour starts in
simple local reflexes, not in a "total pattern"; the fetus is quiet in the
intact uterus because little reaches it and its thresholds rise towards term;
breathing is a "dormant system" that oxygen want calls out. He denies the fetus
sensation.

Seams: NEW66/NEW68 measure mice; every step to women is the authors' question.
GIT98 is a correlation in pregnancies with a clinical indication. WIN40's quiet
and thresholds are cat and guinea-pig data; his human material is a few
hysterotomies and relayed clinical reports.

## 4. Moments

### `birth.onset`, `birth.stage1` — the nest and the bowl (NEW66, mice)

- **Design.** Nulliparous CF1 mice ("previous work had shown them to be
  placid"), mated in one night (males in "for approximately 13 hours from 8
  p.m. to 9 a.m."); on day 18, 32 judged pregnant were caged singly in opaque
  replicas of their home cages, each with a wooden nesting box (22.5 × 15 × 9.4
  cm, soft rayon bedding, removable lid). Preference check: at term the mice
  were inside the covered box in 47 of 60 observations of 21 individuals (pdf
  p. 1 [1560]). The strange environment: a glass fish bowl about 17.5 cm high,
  two cups of coarse gravel and a quarter cup of urine-soaked bedding from cat
  cages, wire mesh on top; food pellets and apples (no water) in both. Four
  groups: A and B moved every hour, C and D every 2 hours; start 2 p.m., 52
  hours; after each move the vacated cage was searched and the pups removed and
  counted; all mothers killed and autopsied at the end. `morphological`,
  `measured` (mice).
- **Numbers.** 32 → 2 delivered before 2 p.m. (excluded) → 30 started → 5 with
  no recorded delivery (2 with two pups each at autopsy, 2 empty, 1 died during
  the experiment carrying eight) → **25 analysed**; 24 empty at autopsy, one
  still carrying two after delivering 11. First pups: **19 in the nesting-box
  cage, 6 in the bowl** (χ² 6.76, df 1, p < .01; the value is (19 − 6)²/25,
  without continuity correction — my arithmetic). Total pups: **138 cage, 87
  bowl** (Wilcoxon matched-pairs signed-ranks, p = .05). Split by rotation
  interval, the same direction in both halves; significant only for total pups
  in the 2-hour group (p = .01). Pups "judged dead upon removal": **4 of 87 from
  bowls, 7 of 138 from cages** (4.6 % and 5.1 %, my arithmetic) — no excess in
  the bowl. In 5 of 25 mothers there was a pause of 2 hours or more ("labor
  inertia"). pdf p. 2 [1561]. `morphological`, `measured` (mice).
- **What they conclude.** Environment acts before the first pup, an earlier
  part of labour than their previous experiment (pups 2 → 3, "64.7- to
  72.1-percent slower" under disturbance; *Obstet Gynecol* 1966, not held).
  The step to labour in general is stated as suggestion: "these data suggest".
  `morphological`, `inferred`.
- **Imprint claim.** None; the paper is about the course of labour, not the
  offspring.
- **Resource.** The covered nest the mother already knows. In the paper's own
  measure the mice went to it when they could (47 of 60).

> Nineteen first pups were delivered in the cage with nesting box, compared with six in the bowl.

— NEW66, pdf p. 2 [1561]; `morphological`, `measured`

> with a quarter cup of uriniferous bedding from cat cages to imbue the bowl with a strange odor

— NEW66, pdf p. 1 [1560]; `morphological`, `measured`

> Such prolonged labors and labor inertias seem atypical for the mouse.

— NEW66, pdf p. 2 [1561]; `morphological`, `inferred`

- **Visual cues.** Two places side by side: an opaque cage with a lidded
  wooden box and soft bedding, and a clear glass bowl on gravel, open to view,
  smelling of cat. Hands lifting the mother across every hour or two.

### `birth.onset`, `birth.stage2`, `birth.complications` — disturbance and the course of labour (NEW68, mice)

- **Design.** 384 nulliparous CF1 females exposed to males (8:00–8:30 p.m. in,
  9:00–10:30 a.m. out, all conceptions within 14½ hours; ovulation primed by
  sensory contact with males, the "Newton dated pregnancy technique"); on day 18,
  **100 judged pregnant**; each placed alone in a large home-type cage (47 ×
  27.5 × 13.5 cm, opaque sides), assigned in turn along a curving line to one of
  three groups. Next morning 4 had delivered (excluded); at 10 a.m. rotation
  began for **96**, every 2 hours on the even hour, picked up "gently by the
  tail". Control: cage ↔ cage, each with ten fluffed rayon balls as cover.
  Continuous disturbance: bowl ↔ bowl (glass, 17.5 cm, gravel, cat-cage bedding).
  Periodic disturbance: bowl ↔ cage, starting in the bowl. Apple for moisture in
  all. After 36 hours 3 were undelivered (one per group; 6, 8, 6 pups in utero);
  **93 delivered, 31 per group**, 349 / 350 / 349 pups; no maternal deaths. Data
  collected by college students. pdf pp. 1–3 [1096–1098]. `morphological`,
  `measured` (mice).
- **Table I — hours from the start of rotation to the first and last pup.**
  (Rebuilt; continuous / control / periodic, as the text confirms: the
  continuous median is 8½ hours later than the control, 18.50 − 10.00; OCR "8yz")

  | | continuous | control | periodic |
  | --- | --- | --- | --- |
  | first pup, median | 18.50 | 10.00 | 7.75 |
  | first pup, mean | 17.10 | 12.77 | 10.45 |
  | last pup, median | 19.00 | 12.67 | 10.80 |
  | last pup, mean | 18.45 | 15.10 | 14.07 |

  First pup: ANOVA F = 5.90, df 2, 90, p < 0.01; continuous v periodic t =
  3.155, p < 0.01; continuous v control t = 2.053, p < 0.05; periodic v
  control t = 1.102, p > 0.20. Last pup: not significant (see §2 on the
  printed p). pdf p. 3 [1098]. `morphological`, `measured` (mice).
- **Table II — hours from first to last pup** (rebuilt; column order inferred,
  §2). Range 2–6 / 2–16 / 2–28; median 2.47 / 2.46 / 3.18; mean 3.36 / 4.26 /
  5.61; SD 1.2 / 3.4 / 6.0 (continuous / control / periodic). Means not
  significantly different; variances different (F_max = 26.1, p < 0.01).
  Labour inertia (a 2-hour period or longer with no pups between births): none
  / 4 / 5. Prolonged labour (> 4 h): 2 in the continuous group ("only 6 hours"),
  5 and 6 in the other two. The text puts two 22-hour pauses in the periodic
  group, which then "spread their deliveries over a 6 hour period" — a 6-hour
  span does not fit a 22-hour pause or a range to 28 hours; printed so.
  pdf pp. 3–4 [1098–1099]. `morphological`, `measured` (mice).
- **Table III — pup deaths.** By where pups were found: bowls 60 dead of 480
  (12.5 %), cages 41 of 568 (7.2 %) — **not tested**: it "cannot be
  tested statistically" because related and unrelated samples are mixed. By group: continuous 43 of
  349 (12.3 %), periodic 30 of 350 (8.6 %), control 28 of 349 (8.0 %); Walker
  and Lev comparison of proportions: control v continuous z = 2.10, p = 0.036;
  periodic v continuous z = 1.82, p = 0.068; control v periodic z = 0.28, p =
  0.779. By pause: pups born after the four long gaps (6, 8, 22, 22 h) 7 dead of
  16 (43.8 %), all other pups 94 of 1,032 (9.1 %); the five 2-hour gaps showed no
  excess; no test, the cases being too few. pdf p. 4 [1099]. `morphological`,
  `measured` (mice).
- **Tables IV–VI — where the pups came.** Periodic group (equal time in bowl
  and cage): first pups 6 in the bowl, 25 in the cage (χ² 10.44, p < 0.001);
  pups 131 bowl, 219 cage (Wilcoxon p = 0.043; 219 from 350 − 131 and from
  Table VI). Continuous group: more first pups in the *second* bowl met (22 v 9,
  χ² 4.64, p < 0.05; first 18 h 13 v 2), read as avoidance of "the first bowl
  which gave them the first experience of their lives with this type of
  environment"; controls showed no preference (14 v 17). Under the rayon cover:
  299 of 349 control pups (85.6 %), 205 of 219 periodic-group cage pups (93.6
  %), all cage pups 504 of 568 (88.7 %); Wilcoxon p < 0.0001 each. pdf p. 5
  [1100]. `morphological`, `measured` (mice).
- **Their reading.** Continuous disturbance gave "labor inhibition up to a
  certain crucial point, followed by a quick later stage of labor"; periodic
  disturbance the quickest first pup and the most erratic later labour (p. 5).
  Ecologically: postpone delivery until safe; once a pup is in the canal, empty
  it fast to "flee or fight" (p. 6). Physiologically: two mechanisms — a
  calm-dependent oxytocin reflex, the "fetus ejection reflex", triggered by
  gentle stimulation of the lower genital tract at term and "easily conditioned
  and inhibited", and a fast biphasic uterine response to "violent and
  disagreeable stimuli" (adrenaline 5 µg in rabbits; noradrenaline infusion in
  women at term, both cited) (p. 6 [1101]). The controls, too, were picked up
  every 2 hours; their pauses may come from "moving the mouse at some
  particularly sensitive time" (p. 5). `morphological`, `inferred`.
- **Human material, relayed in the introduction.** Animals seek seclusion to
  give birth (cat, lioness, bitch, rat, rabbit, sow, mare, ewe); in women,
  contractions "frequently seem to decrease or disappear temporarily" on moving
  from home to hospital or labour room to delivery room ("uncontrolled clinical
  observations"); of 601,222 spontaneous labours the delivery peak is 3–4 a.m.
  (Kaiser and Halberg 1962). pdf p. 1 [1096]. `morphological`, `reported`.
- **The earlier experiment, relayed.** After the second pup, mice disturbed for
  one minute ("gentle but complete olfactory and kinesthetic change") took 20.66
  and 21.83 minutes to the next pup against 12.0 and 13.25 in controls (*Obstet
  Gynecol* 1966, not held). pdf p. 2 [1097]. `morphological`, `reported`.
- **Imprint claim.** Only on survival: the "viability of the offspring" depends
  in part on the perinatal environment (p. 6). Nothing on later behaviour.
- **Resource.** Cover, and leaving the mother where she is: the mice chose the
  rayon when they could, and the periodically deprived ones chose it more.
- **Their closing questions** (p. 6 [1101]): should labour research control
  the environment "provided the mammal for study is conscious", and are animals
  with more developed nervous systems "equally sensitive" — what do home and
  hospital do to labour and perinatal mortality? Asked, not answered.

> One hundred expectant mice at term, all impregnated the same night, were assigned to one of three experimental groups.

— NEW68, pdf p. 1 [1096]; `morphological`, `measured`

> The continuous disturbance group were the most consistent performers in later labor.

— NEW68, pdf p. 4 [1099]; `morphological`, `measured`

> Pups born after these delays were about five times as likely to be born dead.

— NEW68, pdf p. 4 [1099]; `morphological`, `measured`

> Under feral conditions, survival is likely to be enhanced if delivery can be postponed until the female is in safe, sheltered surroundings.

— NEW68, pdf p. 6 [1101]; `morphological`, `inferred`

> The fetus ejection reflex may function best in a sheltered, undisturbing environment.

— NEW68, pdf p. 6 [1101]; `morphological`, `inferred`

- **Visual cues.** Rows of cages in a curving line; a glass bowl with gravel;
  a heap of fluffed rayon under which most pups lie. The tempo: a move every 2
  hours on the even hour, a wait of half a day for the first pup in the bowl,
  then the litter in two to three hours.

### `fet.umbilical` — how much of the mother's cortisol reaches the fetus (GIT98, women; the relay VER21)

- **The question.** Schwartz (1997) held that maternal cortisol contributes
  much to fetal cortisol until parturition; Benediktsson and Seckl (1998) that
  placental 11β-hydroxysteroid dehydrogenase keeps it out. Earlier paired
  studies found no correlation "but had narrow ranges of concentrations"
  (pdf p. 1 [707]).
- **Design.** Plasma cortisol in **paired maternal and fetal venous samples**
  "from blood taken for clinically-indicated fetal testing at 13–35 weeks'
  gestation (n=43)", informed consent, ethics approval. Excluded: fetuses small
  for gestational age, with abnormal blood pH or pO₂, major abnormalities or
  aneuploidy. Maternal blood "immediately before the procedure", fetal blood
  "within 10 min of needle entry", a window in which fetal cortisol is known not
  to rise (ref. 3, Giannakoulopoulos et al. 1994, "Fetal plasma cortisol and
  β-endorphin response to intrauterine needling"). Radioimmunoassay. **The
  letter does not name the procedure** (cordocentesis, intrahepatic vein
  sampling or other) nor the indications, nor the gestational-age distribution
  of the 43; "needle entry" and ref. 3 place it among ultrasound-guided fetal
  blood sampling. `empirical-psych`, `measured` (women and fetuses).
- **Results.** Maternal mean **547 nmol/L (SD 316)**, range 88–1188; fetal
  mean **53 nmol/L (SD 33.0)**, range 13–184; **maternal/fetal ratio 11.4
  (SD 7.0)**. Fetal linearly related to maternal, **r = 0.62, p < 0.001**;
  regression y = 17.2 + 0.065 x (fetal on maternal), 95 % CI of the slope
  0.039–0.091. Neither correlated with gestational age (r = −0.02 maternal,
  0.12 fetal). pdf p. 1 [707]. `empirical-psych`, `measured`.
- **Their reading.** Maternal cortisol "may account for about 40%" of the
  fetal variance (r² = 0.38); the association "need not be causative" — both may
  follow placental CRH. Also compatible with 80–90 % placental metabolism: since
  fetal levels are so much lower, 10–20 % passing from the mother "could still
  double fetal concentrations"; with Pearson Murphy's 1974 finding (15 % of
  ³H-cortisol crossing unmetabolised before abortion) this fits "40–50% of fetal
  cortisol being derived from the mother". Both earlier positions "may both be
  correct". The step to outcome is a possibility: the correlation "may help to
  explain" lower birthweight and impaired brain development after antenatal
  stress (Lou et al. 1994), and animal studies show long-term changes in the
  offspring's stress axis — "a possible mechanism" (pp. 1–2 [707–708]).
  `empirical-psych`, `inferred`.
- **Imprint claim.** Not made by the letter beyond "a possible mechanism".
- **Resource.** Implicit in the arithmetic: the placenta breaks down most of the
  mother's cortisol; the fetal level is about a tenth of hers. A raised maternal
  level still raises the fetal one — which places the matter in the mother's
  surroundings, not in her.
- **The relay (VER21).** Verny's Handbook chapter: "A study of 100 mothers at
  Queen Charlotte's Hospital, at 32 weeks' gestation, demonstrated a strong
  correlation between plasma levels of the stress hormone cortisol in the
  mother and in the fetus (Glover 1999; Teixeira et al. 1999)". Its references:
  Glover V. (1999), "Maternal stress or anxiety during pregnancy and the
  development of the baby", *The Practising Midwife* 2(5) 20–22; Teixeira J.,
  Fisk N. M., Glover V. (1999), "Association between maternal anxiety in
  pregnancy and increased uterine artery resistance index: cohort based study",
  *BMJ* 318(7177) 153–157. Neither is held. **GIT98 is not the source of the
  "100 women at 32 weeks"**: it has 43 pregnancies at 13–35 weeks, the same
  hospital and the same senior author. By its title, Teixeira 1999 is a cohort
  on anxiety and uterine-artery Doppler, not on fetal cortisol; that the "100"
  and "32 weeks" belong to that cohort and were joined to the cortisol finding
  in the relay is a hypothesis (by title; not checked). Fetal blood in 100
  unselected women at 32 weeks would need an invasive procedure without
  indication; GIT98 shows the paired samples came only from clinically
  indicated procedures. `empirical-psych`, `reported` (VER21).

> We measured plasma cortisol concentrations in paired maternal and fetal venous samples from blood taken for clinically-indicated fetal testing at 13–35 weeks’ gestation (n=43).

— GIT98, pdf p. 1 [707]; `empirical-psych`, `measured`

> Fetal concentrations were linearly related to maternal cortisol concentrations (r=0·62, p<0·001, figure 1).

— GIT98, pdf p. 1 [707]; `empirical-psych`, `measured`

> Thus, since fetal concentrations are much lower, a contribution of 10–20% from the mother, could still double fetal concentrations.

— GIT98, pdf p. 1 [707]; `empirical-psych`, `inferred`

> A study of 100 mothers at Queen Charlotte’s Hospital, at 32 weeks’ gestation, demonstrated a strong correlation between plasma levels of the stress hormone cortisol in the mother and in the fetus

— VER21, ch. 5 (HB-5), section before "Effect of Maternal Stress on the Unborn Child"; `empirical-psych`, `reported`

- **Visual cues.** A scatter of 43 points, fetal against maternal: the fetal
  axis runs to 200 nmol/L, the maternal to 1500; the line rises gently (0.065).
  For a picture: the mother's level as a tall column, the child's as a short
  one beside it that rises when hers rises.

### `emb.first-movement`, `fet.movement` — reflex arcs before movement; motor before sensory (WIN40)

- **Three steps (cat, rat, guinea pig, sheep).** Myogenic responses (muscle
  contracting to direct stimulation) precede reflexes "by at least one day in
  most mammals"; neuromotor responses next; then reflexes, once afferent,
  connector and efferent neurons are joined (pdf pp. 157–159 [139–141]). True
  behaviour appears "about one day after" muscle is first excitable (p. 165
  [147]). First reflexes in the **cat** embryo at about 14 mm crown–rump: a
  quick outward-backward twitch of the forelimb when the amniotic sac is tapped,
  and a contralateral head turn from the snout; the arcs are local,
  one-segment, two- and three-neuron (pp. 165–171 [147–153]). Fig. 47 gives the
  comparable stage as rat 12 mm, cat 14 mm, **human 18 mm (7 weeks)** (p. 156
  [138]). `morphological`, `measured` (cat; histology and stimulation).
- **Against the "total pattern".** Coghill's salamander doctrine — local
  reflexes individuating from a mass movement — does not fit mammalian embryos,
  whose spinal cord has no longitudinal integrating system at the stage of first
  movement; mass reactions in mammals are a sign of partial anoxaemia (pp.
  162–174 [144–156]). Windle takes a side; he does not leave the question open.
  `morphological`, `measured` (cat) and `contested` (the opposing school:
  Coghill, Angulo y González, Hooker's early papers, per Windle).
- **Order of growth.** Within every functional system tracts form "from motor
  toward sensory side": primary motor neurons first (rat embryos 3 mm),
  connector neurons second, primary afferent tracts third; reflex synapses
  complete on the 24th day in the cat, "during the 8th week in man"; four
  groups of secondary neurons by the 5th week in man (pp. 179–180 [161–162]).
  The optic reflex system is built the same way, retina last (p. 180 [162]).
  Cerebral cortex is late; cerebral electrical potentials absent through most
  of prenatal life (guinea pig: only 2–3 weeks before term) (p. 181 [163]).
  `morphological`, `measured` (cat, rat; the human weeks are given without a
  source on this page, `reported`).
- **Myelin.** Not a condition of function: "a great deal of well organized
  activity" before any myelin; in the cat no myelin before the 42nd day, while
  30-day fetuses breathe rhythmically; myelin may compensate for growing
  distances by faster conduction (pp. 181–182 [163–164]). `morphological`,
  `measured` (cat, rat) and `inferred`.
- **Human data in these chapters.** Movements detectable by stethoscope from the
  14th week, felt by the mother usually not before the 17th (p. 183 [165];
  clinical, `reported`). Windle's own observations at hysterotomy under local
  anaesthesia (Fitzgerald and Windle, unpublished): the fetus of the third and
  fourth months lies quietly in the amnion; light tapping on the membrane gives
  quick jerky movements that stop when the stimulus stops; once removed, the
  fetus makes sustained, tonic "spontaneous" squirming and excitability falls
  fast (p. 202 [184]); flexor withdrawal with crossed extension at 40 mm (p. 194
  [176]); swallowing seen at 14 weeks (p. 192 [174]); orbicularis oculi at 12
  weeks (40 mm) (p. 197 [179]); the Babinski response "remarkably resistant to
  asphyxia" (p. 189 [171]). `morphological`, `measured` (human, n not given).
  Relayed: Hooker's grasp (finger flexion at 11 weeks, fist at 12, gripping
  from 18, weak at 25) and Minkowski's plantar responses (none before 10 weeks,
  dorsal flexion 11–15 weeks, inverting under anaesthesia or asphyxia) (p. 198
  [180]); lip movements related to sucking from about 10 weeks (p. 192 [174]).
  `morphological`, `reported`.

> This is from motor toward sensory side.

— WIN40, pdf p. 179 [161]; `morphological`, `measured`

> Similar reflex arcs are completed during the 8th week in man.

— WIN40, pdf p. 179 [161]; `morphological`, `reported`

> behavior has its genesis, not in a mass reaction or total pattern like that of lower vertebrates

— WIN40, pdf p. 171 [153]; `morphological`, `measured`

> The human fetus of the third and fourth months lies quietly within its crystal clear amnion.

— WIN40, pdf p. 202 [184]; `morphological`, `measured`

- **Visual cues.** The human fetus at three to four months, still, in a clear
  sac; a tap on the membrane and a quick jerk of arm or leg that stops at once.
  Out of the sac and off the placenta, the movements change: slower, sustained,
  squirming — a sign of failing oxygen, not of the living fetus.

### `fet.states`, `fet.third-trimester` — the quiet fetus: little stimulation, high thresholds (WIN40; the passage Greenacre uses)

- **The passage.** Section XI (b), "Afferent stimulation in utero" (pdf p. 183,
  printed 165): the intact fetus is quiet although it can do much when taken out;
  the reason is "at least twofold" — lack of adequate stimulation and high
  thresholds. The fetus is "adequately nourished and warmed in a medium lacking
  practically all the stimulating influences" it will meet later; "No
  significant excitation of the external receptors occurs." Evidence: **cat** —
  in "several hundred embryos and young fetuses" delivered without anaesthesia,
  spontaneous movement was rarely seen at the moment of delivery; it began within
  seconds or minutes, from anoxaemia or handling (pp. 183–184 [165–166]).
  Sheep embryos of 40–50 days do show rhythmic movements at delivery, possibly
  automatic; cat embryos of 23–28 days do not (p. 184 [166]). `morphological`,
  `measured` (cat, sheep).
- **Thresholds.** "Later in prenatal life all fetuses become less responsive":
  **guinea pig and cat** fetuses near term do not respond to palpation through
  the abdomen but can be roused from "profound 'slumber'" by a needle (p. 184
  [166]); partial anoxaemia lowers thresholds and turns jerks into sustained
  squirming (cat, 63 days, decerebrate mother rebreathing; Fig. 62, p. 185
  [167]); carbon dioxide alone calls out respiratory rhythms early in fetal life
  but not late without oxygen want — "a rising threshold" (cat, p. 186 [168]).
  Whether descending tracts inhibit lower centres is "a very attractive"
  theory, not proved (sheep transections; p. 189 [171]). `morphological`,
  `measured` (guinea pig, cat, sheep) and `inferred` (the inhibition theory).
- **Other quiet.** Experimental animals' fetuses are "singularly quiet until
  late in prenatal life" (p. 183 [165]). In the cat a mild uterine contraction
  brings fetal quiet and relaxation a run of breathing movements (p. 100 [82]).
  In women, De Snoo's saccharin injections (polyhydramnios) with methylene blue
  gave dye in the mother's urine at the times she felt more movement, from which
  "the child apparently sleeps for many hours in utero" and then wakes, moves and
  drinks (p. 118 [100]); `morphological`, `reported` (relayed, 1937; mothers'
  reports).
- **Imprint claim.** None. Windle's quiet is a physiological condition, not an
  experience: the senses chapter opens with "the belief is not implied that the
  fetus is consciously aware of any sensation" (p. 201 [183]).
- **Resource.** The intact sac, warmth and placental oxygen; Windle's own
  evidence is that what makes a fetus thrash is lost oxygen and handling.

> The relative quiescence of the normal fetus in utero is somewhat surprising when one considers all the activities of which the growing specimen is capable when removed from the uterus.

— WIN40, pdf p. 183 [165]; `morphological`, `measured`

> The reason seems to be at least twofold: lack of adequate stimulation and high thresholds in the fetal central nervous system.

— WIN40, pdf p. 183 [165]; `morphological`, `inferred`

> Experimental evidence in the cat supports the view that there is little spontaneous motor discharge in the absence of afferent impulses.

— WIN40, pdf p. 183 [165]; `morphological`, `measured`

> they can be aroused from their profound “slumber” by pricking or prodding them with a needle thrust into the abdomen and uterus.

— WIN40, pdf p. 184 [166]; `morphological`, `measured`

> the child apparently sleeps for many hours in utero and, becoming wakeful, begins to move and drink the sweet amniotic fluid.

— WIN40, pdf p. 118 [100], relaying De Snoo 1937; `morphological`, `reported`

- **Greenacre's use, checked** (GRE45 pdf p. 9 [38], note 78 §4). (1) Her
  quotation is from this page and the page number (165) is right; the wording
  differs: GRE45 prints "quiescences", "all of the activities" and "The reasons
  seem to be twofold" where Windle has "quiescence", "all the activities" and
  "The reason seems to be at least twofold". (2) She introduces it as the same
  point "stated in another way" as her own — that motor function maturing
  slightly before sensory would let stimuli be "discharged without any degree of
  tension". Windle's reason is on the input side: little reaches the fetus and
  its thresholds are high. His motor-before-sensory statements are about the
  order in which tracts are built in the embryo (p. 179 [161]) and about
  muscle being excitable directly "before any of the sensory neurons can be
  activated" (p. 202 [184]) — a matter of about a day around the first reflexes
  in the cat — not about a lasting ratio in the fetus. The tension argument is
  hers. (3) Her sentence that the endings "which will later serve as receptors
  of pain, are the most primitive of all sensory nerve endings" is not in the
  chapters read; Windle has primitive free endings beneath the epithelium first,
  and says nothing in their structure or response shows "that some subserve
  pain and others touch" (p. 203 [185]); in the cat, pain and touch cannot be
  told apart before the 45th day, and "even at full term" are "not well
  differentiated". (4) Her ref. 23 "p. 141" is Windle's statement of the two
  schools (reflex v total pattern); she reports both as standing, but Windle
  concludes for simple reflexes (p. 171 [153]). (5) Her p. 163 quotation (myelin)
  is verbatim, and her paraphrase of p. 164 (myelin and conduction speed) is
  accurate. (6) Where she leans towards a "rudimentary consciousness" and
  reasons from Langworthy's and "Windle's formulations" that the sensory-motor
  area is dormant in the fetus (GRE45 pdf p. 14), Windle's own position is that
  the fetus "experiences no sensation whatsoever" (p. 203 [185]).

- **Visual cues.** Stillness inside, movement outside: a term kitten or guinea
  pig lies unmoving under the mother's palpating hand; a needle prick and it
  kicks and stops. The fetal "sleep" of 1940 is the cat's "slumber" in
  inverted commas; the human "sleep" is a midwife's inference from saccharin and
  dye.

### `fet.senses`, `fet.hearing` — touch, temperature, taste, hearing, light (WIN40)

- **Method first.** Most fetal sensory data come from animals "under narcosis and
  asphyxia"; exposed quickly and without general anaesthesia, fetuses respond to
  much milder stimuli than a minute later (p. 201 [183]). Species and method
  explain most disagreements. `morphological`, `inferred`.
- **Skin.** Free nerve endings under the epithelium are the first receptors;
  reflexes follow their stimulation in **cat** embryos of about 14 mm, at first
  only to faradic shocks, from 15–16 mm to a single hair over an innervated
  spot; face before limbs, head to tail, near to far; later rising thresholds
  dull many surfaces (pp. 202–203 [184–185]). Pain and touch cannot be told
  apart by structure or response; in the cat, innocuous and injurious stimuli
  give much the same response until after the 45th day (p. 203 [185]).
  `morphological`, `measured` (cat).
- **Temperature.** One systematic study, **guinea pig** fetuses (Carmichael and
  Lehner 1937): drops of saline warmer or cooler than body temperature give more
  responses the further from body temperature; cold slightly more effective early
  (p. 204 [186]). `morphological`, `reported`.
- **Proprioception.** Probably early; muscle spindles appear in the **human**
  only about the third month (p. 205 [187]); the vestibular righting reflex
  appears late in the **cat** (about day 54, body righting at least four days
  earlier; p. 196 [178]). `morphological`, `measured` (cat) / `reported` (human).
- **Smell, taste.** Olfaction: adequate stimuli "doubtful" in utero, where no air
  reaches the nose. Taste shown at birth in man and animals; De Snoo's saccharin
  in polyhydramnios "seem[s] to indicate" that the fetus responded to sweetness
  and swallowed more (p. 206 [188]; also p. 118 [100]). `morphological`,
  `reported` (human, relayed).
- **Hearing.** Peiper's attempts to see fetal movement to sound near term, and
  others' confirmation; Windle's caution that tapping on a metal bath tub may
  have reached the fetus as pressure, as his own taps on the amnion did; then
  Sontag and Wallace (1935), whom he accepts as good evidence that the human
  fetus reacts to sound applied to the mother's abdomen, more strongly as term
  approaches (pp. 206–207 [188–189]; paraphrased, OCR scrambled). Cochlear
  potentials in the **guinea pig** at 52 days of gestation (p. 207 [189]).
  `empirical-psych`, `reported` (human); `morphological`, `reported` (guinea pig).
- **Light.** No stimulation by light before birth; the visual system probably
  works imperfectly late in fetal life; pupillary responses to strong light in
  late fetal life (p. 207 [189]). `morphological`, `inferred`.
- **What the fetus feels.** Windle's position, not a measurement: early
  sensory function is reflex only.

> Strictly speaking, the fetus experiences no sensation whatsoever; it simply responds automatically, reflexly, in the early part of prenatal life.

— WIN40, pdf p. 203 [185]; `morphological`, `claimed`

> there is nothing about their structure and nothing about the response itself which would indicate that some subserve pain and others touch or cutaneous pressure.

— WIN40, pdf p. 203 [185]; `morphological`, `measured`

> No one would think of accepting results in adult physiology of sense organs obtained in animals under narcosis and asphyxia. Yet that is the kind of data predominating in respect to the fetus.

— WIN40, pdf p. 201 [183]; `morphological`, `inferred`

> Although there can be no stimulation by light before birth, it is probable that the visual mechanism is functional to an imperfect degree in late prenatal life.

— WIN40, pdf p. 207 [189]; `morphological`, `inferred`

- **Visual cues.** A single hair touching a spot on a kitten embryo's snout; the
  face waking before the limbs, the front before the back.

### `fet.third-trimester` — breathing movements and hiccup (WIN40)

- **Human.** Aborted or surgically removed fetuses make respiratory movements
  "as early as the twelfth week" (p. 96 [78]); Ahlfeld (1888, 1905) recorded
  rhythmic fetal movements through the abdomen in late pregnancy (Fig. 32:
  about 52 and about 80 per minute; Reifferscheid 1911) and held that the fetus
  inhales amniotic fluid (pp. 96–97 [78–79]). Windle's objection: in the human
  they appear "not often", must be watched for patiently, and are transient (p.
  98 [80]). Of gestation, about 30 % passes in man before respiratory efforts can
  be induced (cat 45 %, sheep a little over 25 %; p. 113 [95]). Hiccup is known
  only in the human (Mermann 1880; DeLee: from the fifth month, 15–30 a minute)
  and never seen in Windle's animals (pp. 112–113 [94–95]). `morphological`,
  `reported`.
- **Animals.** In the intact **cat** uterus, breathing-like movements (up to 120
  a minute) come only in the last two weeks and in short runs; they start
  within a minute of delivery as the umbilical blood darkens; carbon dioxide
  (8–10 %) or oxygen want calls them out, more severe want gives gasps (pp.
  99–104 [81–86]). **Sheep**: apnoeic in utero with umbilical venous blood over
  90 % saturated (p. 104 [86]). **Guinea pig**: thorotrast in the amniotic sac
  is swallowed but not inhaled unless the mother is made hypoxic (pp. 109–110
  [91–92]). Conclusion: the respiratory centre has a high threshold; deep
  gasping, and aspiration of amniotic contents, mean asphyxia (p. 114 [96]).
  `morphological`, `measured` (cat, sheep, guinea pig).

> The respiratory mechanism seems to be a dormant system charged with potentialities long in advance of the time it can be of any use to the fetus.

— WIN40, pdf p. 113 [95]; `morphological`, `inferred`

- **Note against later work.** Windle's "normal apnoea" in utero is the 1940
  laboratory view; regular breathing movements in the intact human uterus are
  a later ultrasound finding (sporadic from 10 weeks, Piontelli, note 14; note
  27). His evidence is from opened
  or manipulated animals and from Ahlfeld's abdominal tracings.

### `emb.heart`, `fet.third-trimester` — heart rate and its control (WIN40)

- **Human.** Average at term 130–150 a minute, extremes 110 and 180, below 100
  "should be viewed with alarm"; premature infants about 120; slows during birth
  and runs at 170–180 for 15–30 minutes after breathing starts; heart sounds not
  reliably heard before about the fifth month; one series of 30 women: a mean
  156 at the fifth lunar month falling to 142 at the ninth, slightly up in the
  tenth (p. 35 [17]). `morphological`, `reported` (clinical, relayed).
- **Control.** Vagal control weak before birth (chick, rabbit, sheep: no vagal
  tone in the sheep fetus; slowing at cord ligation by Marey's law); "the fetal
  heart pumps blood about as fast as it can" with little nervous control
  (pp. 36–39 [18–21]). `morphological`, `measured` (several species, relayed)
  and `inferred`.

> It is well established that the average frequently at term is 130 to 150 beats per minute.

— WIN40, pdf p. 35 [17] ("frequently" for "frequency", as printed); `morphological`, `reported`

- **Visual cues.** None in the text beyond the numbers; a tempo for the sound
  layer: 150 at mid-pregnancy easing to 140 near term (one series of 30).

### Human and animal evidence in WIN40 (all moments)

- Windle states the limit himself in the first chapter and repeats it in the
  senses chapter; his human material is (a) his own hysterotomies under local
  anaesthesia, number not given, (b) Minkowski and Hooker, (c) clinical
  obstetrics (stethoscope, quickening, Ahlfeld, DeLee, De Snoo, Sontag and
  Wallace). Everything on quiet, thresholds, anoxaemia, breathing and myelin
  rests on cat, guinea pig and sheep, with rat and rabbit.

> It is always necessary to proceed cautiously in attempting to interpret human fetal behavior in terms of results obtained in lower forms.

— WIN40, pdf p. 19 [1]; `morphological`, `inferred`

## 5. Bearing on earlier notes

**NEW66, NEW68** (`prenatal/newton-foshee-newton-1966-…`, `…/newton-peeler-newton-1968-…`)

1. **Note 74 §4, "The experiments (in mice)", and NEW87.** Confirmed: 100 mice
   at term with dated pregnancies (NEW68: 100 judged pregnant of 384 exposed; 96
   rotated; 93 analysed, 31 per group); the first pup "significantly delayed"
   under continuous disturbance (median 18.5 v 10.0 h; mean t = 2.053, p < 0.05).
   Confirmed: the 12.5 % of 480 and 7.2 % of 568 (NEW68 Table III, by place
   found: bowls 60/480, cages 41/568).
2. **Discrepancy — the 12.5 % v 7.2 % is the untested comparison.** NEW68 says
   that bowl-versus-cage difference "cannot be tested statistically"; the tested
   result is by group: 12.3 % (continuous) v 8.0 % (control), z = 2.10, p =
   0.036. "Cages" pools the control cages (with rayon cover) and the cages of the
   periodic group. NEW87's "glass bowls with cat odor … homelike cages" is
   accurate as description; note 74 §5 item 4's proposed card ("12.5 % of 480
   against 7.2 % of 568") states as a finding what the authors did not test.
3. **Discrepancy — "speeded so that completion of the birth of the entire
   litter came rapidly"** (NEW87, relayed in note 74 §4 as `measured`). NEW68
   measured no difference in the mean first-to-last-pup time; the continuous
   group's later labour was the *least variable* (SD 1.2 h v 3.4 control, no
   labour inertia; F_max 26.1, p < 0.01). The time to the *last* pup was longest
   in the continuous group (mean 18.45 h v 15.10), not significant. "Quick later
   stage" is the authors' reading of low spread after a late start (NEW68 p. 5)
   — `inferred`, not `measured`.
4. **Note 74 §4, "the 1966 and 1968 papers are not held".** NEW66 (*Science*) and
   NEW68 are held and read here. The second 1966 paper (*Obstet Gynecol*
   27:371–377, "Experimental inhibition of labor through environmental
   disturbance") is not held; its result is known only as relayed by NEW66 and
   NEW68 (12.0 / 13.25 → 20.66 / 21.83 minutes from pup 2 to pup 3 after a
   one-minute disturbance).
5. **Note 74 §5 item 1 and note 05** ("Term from Niles Newton's rat studies").
   NEW66 and NEW68 confirm mice (CF1), not rats. NEW68 uses the term "fetus
   ejection reflex" (p. 6 [1101]) and refers to an earlier fuller discussion
   ("elsewhere"; the reference number is garbled, probably the 1966 *Obstet
   Gynecol* paper); this agrees with NEW87's dating of the hypothesis to 1966.
6. **Note 74 §5 item 4, the "room" card.** NEW68 adds what the card lacks: the
   bowl was a glass fish bowl on gravel with cat-cage bedding, not a strange
   cage; disturbance was 2-hourly handling; the mice were nulliparous; the
   finding on the first pup holds for *continuous* disturbance only, not for
   periodic. NEW66 found no excess of pup deaths in the bowl (4/87 v 7/138).

**GIT98, VER21**

7. **Note 06 line 252** ("Maternal and fetal cortisol correlate strongly at 32
   weeks GA in 100 women (Glover, in HB-5)"). The HB-5 sentence is Verny's,
   citing Glover 1999 (*Practising Midwife*) and Teixeira et al. 1999 (*BMJ*);
   neither is held. The paired measurement is GIT98: **n = 43, 13–35 weeks**,
   fetal venous blood at clinically indicated procedures, r = 0.62, fetal ≈ 1/11
   of maternal, no correlation with gestational age. "100" and "32 weeks" are
   not GIT98's; they are not established for any maternal–fetal cortisol study
   in the corpus. The `measured` warrant in note 06 is too strong for the relay;
   `reported` (Verny), with GIT98 as the measured primary.
8. **Note 06 line 450 and WANTED "Glover 1999".** If "Glover 1999" means the
   maternal–fetal cortisol measurement, the paper is GIT98 (1998), held. The
   Glover 1999 actually cited is a three-page midwifery article.
9. **Notes 43 and 69 (the placental barrier).** GIT98 is a human measurement
   consistent with "most … broken down, a part gets through" (note 43 B.2; note
   69, Nathanielsz): fetal about a tenth of maternal (means 53 v 547 nmol/L); 40–50 % of fetal
   cortisol estimated maternal in origin (inferred from a 1974 tracer study).

**WIN40**

10. **Note 78 §4, Greenacre's fetal quiet.** Quotation found (WIN40 pdf p. 183,
    printed 165); page right, three small wording slips in GRE45 (§4 above).
    Note 78's sentence "The reason she gives for the fetal quiet is Preyer's and
    Windle's: motor discharge matures slightly before sensory perception, so
    incoming stimuli would be effectively discharged …" should separate the two:
    the motor-before-sensory order is in Windle (embryonic tract growth, cat;
    "8th week in man"); the consequence for tension is Greenacre's; Windle's own
    reason for the quiet is lack of stimulation and high thresholds, from cat
    and guinea-pig evidence.
11. **Note 78 §4 / GRE45, pain endings "most primitive".** Not in WIN40 ch.
    X–XIII; Windle says the first free endings cannot be classed as pain or
    touch.
12. **Note 78, "total pattern" v reflex.** Greenacre's ref. 23, p. 141, is the
    right page; Windle concludes for simple reflexes (p. 153), which GRE45 does
    not say.
13. **Note 78 §4, fetal consciousness.** GRE45's "rudimentary consciousness"
    draws on Windle's dormant-area idea; Windle himself denies the fetus any
    sensation (p. 185) and disclaims conscious awareness (p. 183).
14. **Note 78 §8 Leads, Windle priority 2; WANTED line 77.** Held and read here.
15. **Note 74 (GRE41, Sontag and Wallace 1935).** WIN40 accepts Sontag and
    Wallace as good evidence of fetal response to sound near term, with the
    caution that earlier "sound" stimuli may have acted as pressure.
16. **Note 14 (de Snoo 1937, via Piontelli).** WIN40 gives the same reference
    (*Monatschr Geburtsh Gyn* 105:88) and the method: saccharin injected into the
    amniotic sac of women with polyhydramnios; girth fell, and in one child with
    oesophageal atresia it did not (p. 118 [100]). Consistent.
17. **Notes 14, 27 (fetal breathing).** WIN40's "normal apnoea" predates
    ultrasound; it is a historical position, not a counter-finding.

## 6. Design implications for the atlas

- **The room, said in mice (NEW68).** A card for chapter 12 can carry the
  measured result with its animal: "In mice moved every two hours between glass
  bowls smelling of cat, the first pup came about eight hours later than in mice
  moved between familiar cages, and more pups died (12 % against 8 %)." how: "93
  mice, 31 per group, 1968; continuous disturbance only; periodic disturbance did
  not delay." Avoid "labour then went faster": what was measured is that it ran
  without pauses.
- **Cover (NEW68 Table VI).** Nine in ten pups were born under the fluffed rayon
  though most of the cage was open. A drawing of the room around a birth can
  take this as the animal fact behind seclusion: cover, dimness, not being
  moved. The step to women is the authors' question (NEW68 p. 6), not a result.
- **Responsibility.** In both mouse papers the variable is what was done *to*
  the mother — moving, glass, smell of a predator. The atlas says the same of
  human birth: the place, the staff, the handling and the institutions that
  arrange them carry the conditions; the mother is not the variable.
- **Cortisol (GIT98).** For the cord and placenta: the mother's level as a tall
  column, the child's a tenth of it, rising with hers (r = 0.62, 43 pregnancies,
  13–35 weeks). Say "in pregnancies with a clinical reason for fetal blood
  sampling". Do not use "100 women at 32 weeks".
- **The quiet fetus (WIN40).** The 1940 picture — a fetus at rest because little
  reaches it, roused by a prick — is drawn from cats and guinea pigs. If the
  atlas shows Greenacre's "ease, relaxation and passivity" (note 78), label it as
  her reading of a cat-based physiology, and set beside it the human picture of
  Windle's own hysterotomies: a still fetus at three to four months who jerks
  when the sac is tapped and stops.
- **Do not draw the thrashing fetus as normal.** Windle's point for every
  species: sustained squirming, gasping and inhaled fluid mean lost oxygen.

## 7. Cautions

- NEW66/NEW68: mice, nulliparous, one strain, laboratory light; the
  "disturbance" combined handling, glass, gravel, an open field of view and cat
  odour — the components are not separated. Students did the handling and
  recording; the methods do not say they were blind to the hypothesis. The 1966
  totals are small (25 mothers); NEW66 Table 1 is unreadable here.
- NEW68: the table layout had to be rebuilt; Table II's column order is
  inferred, and the "22 hours … 6 hour period" sentence does not fit its own
  range. The authors' "length of gestation" (p. 6) is hours from the start of
  rotation on day 19, not gestation length; the last-pup difference was not
  significant.
- NEW68's step from mice to "home and hospital environments" is a question. The
  human items in its introduction (home-to-hospital slowing, 3–4 a.m. peak) are
  relayed, not measured by the authors.
- GIT98: n = 43, procedures with a clinical indication (abnormal pregnancies
  by selection, though SGA and acidaemia excluded); single samples; correlation,
  "need not be causative". The 40–50 % maternal share is an inference from a 1974
  tracer study before abortion.
- VER21: the "100 mothers at 32 weeks" sentence has no traceable measurement in
  the corpus.
- WIN40: 1940; cat, guinea pig and sheep under decerebration, spinal section or
  anaesthesia; no human fetal data from the intact undisturbed uterus except
  clinical observations (stethoscope, quickening, Ahlfeld's tracings). His
  denial of fetal sensation is a position, not a test. Language of the time
  ("mentally defective woman" for Ehrhardt's patient, "monsters" elsewhere in the
  period literature) is not quoted.
- Animal welfare: WIN40's methods (anaemic decerebration of pregnant cats,
  needle prodding of fetuses) and the mouse experiments are reported as
  history of evidence; the atlas need not depict them.

## 8. What should change elsewhere (not edited here)

- **Note 74 §4**: the "speeded up" sentence → the authors' reading (`inferred`),
  with NEW68's measured result (no difference in mean duration; lower
  variability, no labour inertia in continuous disturbance). "the 1966 and 1968
  papers are not held" → held, note 83 (except *Obstet Gynecol* 1966).
- **Note 74 §5 item 4 (card)**: replace "12.5 % of 480 against 7.2 % of 568"
  with the tested group comparison (12.3 % v 8.0 %, p = 0.036) or mark the
  former untested; add "continuous disturbance"; how: "NEW68, read (note 83)".
- **Note 05**: "rat studies" → mice (CF1), 1966 and 1968 (already flagged in note
  74 §5 item 1).
- **Note 06 line 252**: "(Glover, in HB-5)" → "Verny, HB-5, citing Glover 1999 and
  Teixeira et al. 1999; the paired measurement held is Gitau et al. 1998 (note
  83): 43 pregnancies, 13–35 weeks, r = 0.62, fetal about a tenth of maternal";
  warrant `reported` for the "100 at 32 weeks". Line 450 lead: point to note 83.
- **Note 78 §4**: separate Windle's reason (stimulation, thresholds) from
  Greenacre's tension inference; add that the pain-endings sentence is not
  Windle's and that Windle denies fetal sensation. **Note 78 §8**: Windle row →
  held.
- **CATALOG**: add NEW66, NEW68, GIT98, WIN40 (note 83); VER21 is part of the
  Handbook already catalogued.
- **WANTED / wanted.json**: `newton-1966-1968` → held for *Science* 1966 and
  *AJOG* 1968 (titles now known); keep *Obstet Gynecol* 27:371–377 (1966) as
  wanted. `windle-1940` → held. `glover-1999` → the maternal–fetal cortisol
  measurement is Gitau et al. 1998 (held); Glover 1999 (*Practising Midwife*
  2(5) 20–22) and Teixeira, Fisk & Glover 1999 (*BMJ* 318:153–157) as
  low-priority leads if the "100 at 32 weeks" is to be traced.
- **README note index**: add row 83.

## 9. Leads (cited here, not held)

| pri. | author, title, year | why |
| --- | --- | --- |
| 2 | N. Newton, D. Foshee, M. Newton, "Experimental inhibition of labor through environmental disturbance", *Obstet Gynecol* 27 (1966) 371–377 | the pup 2 → 3 experiment; the first fuller statement of the fetus ejection reflex |
| 3 | Teixeira, Fisk, Glover 1999, *BMJ* 318:153–157; Glover 1999, *Practising Midwife* 2(5):20–22 | the "100 mothers at 32 weeks" of VER21 |
| 3 | Giannakoulopoulos et al. 1994, *Lancet* 344:77–81 (GIT98 ref. 3; also note 34) | the fetal cortisol response to needling; the sampling window |
| 3 | Pearson Murphy et al. 1974, *AJOG* 118:538–541 (GIT98 ref. 4) | the 15 % unmetabolised transfer behind "40–50 %" |
| 3 | Kaiser & Halberg 1962, *Ann N Y Acad Sci* 98:1056 (NEW68 ref. 8) | the 601,222 labours and the 3–4 a.m. peak |
| 3 | Cross 1955, *Br Med Bull* 11:151 (NEW68 ref. 22) | "reflex release of oxytocin may be inhibited in emotional disturbance" |
| 3 | Sontag & Wallace 1935, *Child Dev* 6:253 (WIN40 ch. XIII ref. 28) | fetal response to sound, accepted by Windle |
| 3 | Hooker 1939, *Atlas of Early Human Fetal Behavior*; Minkowski 1938 (WIN40) | the human reflex data Windle relays |
| 3 | De Snoo 1937, *Monatschr Geburtsh Gyn* 105:88 (WIN40) | saccharin and fetal swallowing; "sleeps for many hours" |

## 10. Quotation check

Each blockquote above was extracted from this note and searched with
`flatgrep.py` in the flat file of its id (`library/flat/prenatal/newton-foshee-newton-1966-…`,
`…/prenatal/newton-peeler-newton-1968-…`, `…/fetal/gitau-1998-…`,
`…/fetal/windle-1940-…`, `…/prenatal/handbook_epub.flat.txt` for VER21); every
one returned exactly one hit. Quotations avoid OCR-damaged runs ("pulps",
"difierences", "8yz", "compouncling") and the WIN40 words whose line-end
hyphenation the flat file leaves split. In-line quoted phrases in the bullets
were checked the same way; where the OCR is damaged they are given as
paraphrase. The GRE45 wording compared in §4 was checked in
`library/flat/trauma/greenacre-1945-biological-economy-of-birth.flat.txt`.
