<!-- SPDX-License-Identifier: CC0-1.0 -->

# Primary papers for the pelvic floor in the second stage and for the first hour after medicated or induced labour — Maran 2018; Brimdyr 2015; Cadwell 2018

Registers: `morphological` (Maran: MRI of the mother's pelvic floor),
`empirical-psych` (Brimdyr, Cadwell: video-coded newborn behaviour and
hospital records). Warrants per datum: `measured` (in the paper named),
`inferred` (my reading or arithmetic, or the authors' interpretation beyond
their data), `reported` (the paper repeats a number from another study;
written "cited" in prose). Written 2026-12-21.

Sections: 1 sources · 2 not read · 3 summary · 4 Maran 2018 (MAR18) · 5
Brimdyr 2015 (BRI15) · 6 Cadwell 2018 (CAD18) · 7 corrections and
confirmations against earlier notes · 8 what the piece can use · 9 design
implications · 10 cautions · 11 still open / wanted.

Locators: "pdf p." = 1 + form feeds before the passage in the extracted
file. BRI15: printed page = pdf p. + 318 (*Birth* 42:319–328). CAD18: the
printed folio equals the pdf page (advance version, "Volume XX, Number XX,
2018"; no volume or page range in the file). MAR18: online-first version,
DOI only; no printed folios in the file.

## 1. Sources read

| id | author, title, year | file | size | read how |
| --- | --- | --- | --- | --- |
| MAR18 | J.-C. Maran, L. Cassagnes, V. Delmas, D. Musset, R. Frydman, G. Mage, M. Canis, L. Boyer, O. Ami, "Comparative anatomy on 3-D MRI of the urogenital sinus and the periurethral area before and during the second stage of labor during childbirth", *Surg Radiol Anat* (2017, online first; issue 2018), DOI 10.1007/s00276-017-1925-9 | `library/extracted/anat/maran-2018-mri-urogenital-sinus-labour.txt` | 40,286 B, 10 pdf pp. | **full**: text, Table 1 and Table 2 from the text layer (Table 2 partly scrambled, see §4c), figure captions, references. Figures not seen as images |
| BRI15 | K. Brimdyr, K. Cadwell, A.-M. Widström, K. Svensson, M. Neumann, E. A. Hart, S. Harrington, R. Phillips, "The association between common labor drugs and suckling when skin-to-skin during the first hour after birth", *Birth* 42(4) (2015) 319–328 | `library/extracted/fetal/brimdyr-2015-labour-drugs-suckling.txt` | 41,270 B, 10 pdf pp. | **full**: text, Fig. 1 (stage list), Fig. 2 (flow chart), Tables 1–2 from the text layer; Figs. 3–6 (curves) not read for values; references |
| CAD18 | K. Cadwell, K. Brimdyr, R. Phillips, "Mapping, measuring, and analyzing the process of skin-to-skin contact and early breastfeeding in the first hour after birth", *Breastfeeding Medicine* (2018), DOI 10.1089/bfm.2018.0048 | `library/extracted/fetal/cadwell-2018-skin-to-skin-first-hour.txt` | 37,472 B, 8 pdf pp. | **full**: text, Table 1 (stages), Table 2 (Robson groups), Fig. 1 (algorithm counts, text layer); Table 3 is scrambled in the text layer and was read only where its totals match the text |

All three are listed in `catalog/WANTED.md` (lines 85 and 100). Quotations
checked against `library/flat/` with `atlas/tools/library/flatgrep.py`.

## 2. Not read / failed

- No extraction failure. Figure images (MAR18 Figs. 1–4, BRI15 Figs. 3–6)
  not looked at; every number below is from text or tables.
- MAR18 Table 2: in the text layer the rows PCM_6 and PRM_1 are
  incomplete or shifted (PCM_6 has two values of four; a stray "99,7 ROP"
  sits after the p-values). Only the ICM rows are used for arithmetic.
- CAD18 Table 3 (distribution by Robson group): scrambled; used only to
  confirm column totals that the text also gives.

## 3. Summary of the lineage (≤ 400 words)

Two lineages, two moments.

**MAR18** is the fourth paper from the IMAGINAITRE open-MRI series
(Clermont-Ferrand promoter, scanner at the Essonne clinic, Evry) and the
earliest: Ami 2019 (note 21 §2), Ami 2022 and Maran & Ami 2026 (note 24
§§3, 5) report the **same seven women**. MAR18 is the one that looks at the
mother's pelvic floor as a set of muscles and fasciae, measured as 3-D
meshes before labour and at full dilatation. Findings: the levator ani
"hammock" inverts its curvature in all cases; the iliococcygeus and
pubococcygeus lengthen; the tendinous arch of the levator ani (TALA) is
pushed down and outward but keeps its length; the puborectalis is loaded
late; a half-full bladder rises above the pubis and the urethra is pressed
against it. n = 7 (6 for lengths). `morphological`, `measured`, with the
protective readings `inferred`.

**BRI15** and **CAD18** come from the Healthy Children Project (Brimdyr,
Cadwell) with Widström and Svensson, at one Baby-Friendly US hospital
(Loma Linda), four weeks in 2013, **one consented cohort of 96 mothers**
analysed twice. BRI15 asks whether labour drugs (epidural fentanyl,
synthetic oxytocin) go with fewer babies reaching Widström's Stage 8
(suckling) within the first hour; it finds a dose-related decline,
starting at about 150 µg fentanyl, on 63 dyads who stayed low-risk.
CAD18 maps what actually happened to 84 dyads against the hospital's own
standard of immediate, continuous, uninterrupted skin-to-skin contact:
37 % did not get immediate contact, and 23 of 84 (27 %) suckled in the
hour. After induction 5 of 34 did.

Neither paper times the nine stages. Both code only whether Stage 8 was
reached within the hour. The stage timetable stays with Widström 2011
(note 28 §5).

The seam: MAR18 is anatomy on a small series and says so. BRI15 is an
observational association in self-selected women; the two drugs travel
together and the paper cannot separate them. CAD18 is a process audit of
a hospital, and its strongest finding is about the hospital: how often
care routines and emergencies took the baby off the chest.

## 4. Maran et al. 2018 — the pelvic floor on 3-D MRI, before labour and at full dilatation (MAR18)

Moment `birth.stage2`. Register `morphological`.

### 4a. Design

| item | value | locator | warrant |
| --- | --- | --- | --- |
| cohort | 27 women scanned before labour; 7 again in the second stage | §Materials and methods, pdf p. 2 | `measured` |
| pre-labour scan | "during the final 4 days of their pregnancy and before the onset of labor" | §Clinical protocol, pdf p. 2 | stated (see §7 item 1: a fourth version) |
| intrapartum scan | "immediately before the start of the expulsive effort"; full dilatation, head engaged "between the superior pelvic strait and the middle of the pelvic brim" | pdf p. 2 | stated |
| position | dorsal decubitus for both scans reported; lateral-decubitus sequences taken but "Only the results of the MRI in the dorsal decubitus position ... are reported" | pdf pp. 2–3 | stated |
| scanner | 1 T open Philips Panorama, same building as the maternity ward; transfer "did not exceed 3 min (from bed to bed)"; fetal heart unrecorded ≤ 10 cumulative min | §Safety, pdf p. 3 | stated |
| sequences | 3-D T1 gradient echo, 160 sections, acquisition voxel 2.2 mm, reconstructed 1 mm; 1-min dynamic sagittal | pdf p. 3 | stated |
| registration | on fixed bony points: acetabulum, pubis, iliac crests, sacral promontory, coccyx | pdf p. 3 | stated |
| statistics | Wilcoxon signed-rank, p < 0.05; Pearson and Spearman | pdf p. 3 | stated |
| epidural | **not mentioned** (Ami 2019 lists "effective epidural" as inclusion criterion, note 21 line 73) | — | silence |

> MRI scans were performed on all 27 included patients during the final 4 days of their pregnancy and before the onset of labor

— MAR18, pdf p. 2 (§Clinical protocol); `morphological`, `measured`

### 4b. The seven women (Table 1, pdf p. 4)

Per case, as printed (header order reversed in the text layer, read off by
value): age 23, 28, 28, 31, 31, 34, 24; parity 1, 2, 1, 2, 2, **3**, 1;
term 40, 41, 41, 41, 39, 39, 41 weeks; Magnin 25.1–27.5; birthweight
3095–4525 g; "Height in cm" 49–55 (newborn length, `inferred`); perineum
4 intact, 1 scuffing, 2 single tear; delivery 5 normal, 2 caesarean at full
dilatation (patient 7 after failed forceps); Dietz descent 23.07–53.79 mm,
angle 17.6–48.5°. Text: median age 28, "three were primipara, three were
secundipara, and one was tertipara"; median Magnin 26 (25.1–27.5); median
birthweight 3755 g; median descent 29.9 mm at 25.3° (pdf pp. 3–4).
`measured`.

The two caesareans: "stagnation when fully dilated", both overdue (pdf p.
4). The table shows both at 41 weeks.

### 4c. What the pelvic floor does

| structure | finding | n | locator | warrant |
| --- | --- | --- | --- | --- |
| levator ani as a whole | curvature inverts, "in all cases, regardless of the fetal head descent level"; thrust forward and down onto the pubic insertions of the puborectalis and lateral insertions of the iliococcygeus | 7 | §Anatomic changes, pdf p. 4 | `measured` (qualitative) |
| TALA (tendinous arch) | "pushed downward and sideways"; length not significantly changed | 6 | pdf p. 4; Table 2 | `measured` |
| iliococcygeus (ICM), pubococcygeus (PCM) | significantly longer during labour (Wilcoxon p < 0.05; Table 2 prints p = 0.036) | 6 | pdf p. 4; Table 2 | `measured` |
| ICM, side difference | right 8.1 mm longer than left on average in the second stage | 6 | pdf p. 4 | `measured`; my recomputation from Table 2: right mean 79.0 → 92.4 mm (+17 %), left 76.9 → 84.3 mm (+10 %), right − left during 8.1 mm (`inferred`) |
| ICM, left, per case | change −3.1, −1.2, +32.8, +13.5, −4.6, +6.8 mm — **shorter in 3 of 6** | 6 | Table 2 | `inferred` (my arithmetic) |
| puborectalis (PRM) | pubic insertions "stretched and flattened"; length not significantly changed; moderate correlation of PRM stretch with descent (Pearson 0.576, p = 0.05; Spearman 0.595, p = 0.041) | 6 | pdf pp. 4–6 | `measured` |
| obturator internus | thickens, mainly anteriorly; ICM insertions pushed sideways | 7 | Fig. 1 caption, pdf p. 5 | `measured` (qualitative) |
| rectum | "pushed backward and flattened" against the levator | 7 | Fig. 1 caption; Fig. 3 caption | qualitative |
| bladder and urethra | urethra pushed forward and compressed against the symphysis; half-full bladder moves above the pubis in 6 of 7 and is "stretched lengthwise and taut between the urachus and pubis"; empty bladder (1 of 7) stays under the pubis and the urethra is "brought down and pulled" | 7 | pdf p. 6; Fig. 4 | `measured` (counts) |
| retropubic fat; caput | fat pushed under the pubis; caput succedaneum visible | — | Fig. 2 caption, pdf p. 5 | qualitative |
| levator hiatus dimensions | methods say 2-D hiatal area and diameters "were assessed"; **no value is reported**; transverse diameters "were not retained"; 2-D distances "were not measured in this study" | — | pdf pp. 3–4 | silence (see §7 item 5) |
| head orientation vs asymmetry | no clear correlation "in this small series" | 6 | pdf p. 6 | `measured` (null) |

> An inversion of the levator ani muscle’s curvature was observed in all cases, regardless of the fetal head descent level.

— MAR18, pdf p. 4 (§Anatomic changes in UGS); `morphological`, `measured`, `birth.stage2`

> The right ICM was 8.1 mm longer on average than the left ICM during the second stage of labor

— MAR18, pdf p. 4; `morphological`, `measured`, `birth.stage2`

> the various musculofascial structures of the pelvic cavity were sequentially mobilized during the passage of the fetal head

— MAR18, pdf p. 8 (§Discussion); `morphological`, `inferred`

> these changes all minimized the hindrance of the organs in the pelvic cavity to allow the passage of the fetal head

— MAR18, pdf p. 8 (§Discussion); `morphological`, `inferred`

**Imprint claim**: none for the child. For the mother the paper frames
perineal expansion "as a risk factor for postpartum perineal defects"
(Abstract) and incontinence, without follow-up data.

**What helps (the authors' readings, `inferred`)**: the TALA as a
stretch-resistant protector; a half-full bladder as protective for the
urethrovesical junction.

> The TALA is a central node of tension and did not show any significant changes during the descent of the fetal head, which supports the hypothesis of its protective role.

— MAR18, pdf p. 9 (§Conclusion); `morphological`, `inferred`

> The bladder being in semi-repletion seems to be protective for the urethrovesical junction from a biomechanical point of view.

— MAR18, pdf p. 9 (§Conclusion); `morphological`, `inferred`

**Visual cues**: the hammock turns into a funnel (concave below); the arch
it hangs from moves down and out without stretching; the iliococcygeus
stands up more vertically, its front part lifted higher (frontal view);
the rectum is flattened back against sacrum and levator; the bladder,
if half-full, rides up over the pubic bone; the vagina "is no longer
visible during the expansion of the perineum" (Fig. 1 caption). Right
side stretched more than left. One still frame per woman: no tempo.

### 4d. Statistical wording

Two sentences invert the logic of the test and need care if quoted:
"to test the null hypothesis of a significant difference" (pdf p. 3), and
the TALA "remained statistically significantly conserved in length
(Wilcoxon signed-rank test, p < 0.05)" (pdf p. 4). A non-significant
Wilcoxon on six pairs does not show conservation; it fails to show change.
The protective reading of the TALA therefore stands as `inferred`. The
Conclusion also says "Significant asymmetry was measured ... on the ICM
and PCM", while the Results report the asymmetry for the ICM only.

> remained statistically significantly conserved in length

— MAR18, pdf p. 4; `morphological`, `contested`

## 5. Brimdyr et al. 2015 — labour drugs and suckling in the first hour (BRI15)

Moments `birth.interventions`, `post.self-attachment`. Register
`empirical-psych`.

### 5a. Design

| item | value | locator | warrant |
| --- | --- | --- | --- |
| setting | Loma Linda University Medical Center, ~2,500 births/yr; staff trained in skin-to-skin (PRECESS); routine uninterrupted skin-to-skin ≥ 1 h after all vaginal births | §Sample and Setting, pdf p. 3 (321) | stated |
| period | 4 weeks in 2013 (1 week each in May, July, August, December); Fig. 2 and Tables say "2012" | pdf p. 3 (321); Fig. 2, pdf p. 5 (323) | **internal discrepancy**; CAD18 says 2013 |
| flow | 130 approached → 96 consented → removed: 25 "became high risk during labor or first hour postpartum", 5 repeat caesareans, 1 maternal condition, 2 drug outliers (IV remifentanil; spinal) → **63** | Fig. 2, pdf p. 5 (323) | `measured` |
| groups (text and Fig. 2) | 10 neither drug; 16 fentanyl without synOT; 12 synOT without fentanyl; 25 both | §Results, pdf p. 4 (322) | `measured` |
| groups (Table 1 header) | prints n = 25 for "Fentanyl without synOT", 16 for "SynOT without fentanyl", 12 for "Fentanyl with synOT" | pdf p. 6 (324) | **mislabelled**; text and flow chart agree with each other |
| allocation | "self-selected" | pdf p. 3 (321) | stated; not randomised |
| outcome | Stage 8 (suckling) reached or not within the first hour, video coded by two assistants blind to medication | §Video Analysis, pdf p. 4 (322) | stated |
| epidural | standard bag: 375 mg ropivacaine + 500 µg fentanyl in 250 mL; 100 µg fentanyl bolus after test dose; 8 mL/h, patient boluses 4 mL every 15 min | pdf pp. 3–4 (321–322) | stated |
| oxytocin protocol | +1 mU/min every 30 min to max 24 mU/min | pdf p. 4 (322) | stated |
| comparability | no group differences in age, parity, birthweight, gestational age, Apgar 1 and 5 min | pdf p. 4 (322) | `measured` |
| removal < 10 min | no difference in suckling between babies removed < 10 min and those left on the chest (p = 0.533) | pdf p. 4 (322) | `measured` |

> The study participants self-selected to labor without any pain medication or to labor with epidural anesthesia.

— BRI15, pdf p. 3 (printed 321); `empirical-psych`, `measured`

> This paper reports only on the achievement of the baby regarding Stage 8, suckling

— BRI15, pdf p. 4 (printed 322); `empirical-psych`, `measured`

### 5b. Findings

| finding | value | locator | warrant |
| --- | --- | --- | --- |
| fentanyl dose and suckling | logistic regression, inverse, p = 0.001, R² = 0.264 | pdf p. 4 (322); Fig. 3 | `measured` |
| where the decline starts | "at about 150 mcg of fentanyl" (Kaplan–Meier on dose; Fig. 4) | pdf p. 5 (323) | `measured` (read by the authors from a curve) |
| multiple regression | fentanyl p = 0.01, synOT p = 0.026, 5-min Apgar p = 0.046; Exp(B) 0.991 (per µg fentanyl), 1.000 (per mU synOT), 0.142 (per Apgar point) | Table 2, pdf p. 6 (324) | `measured`; minus signs of B are not in the text layer; Exp(B) < 1 implies negative B for all three (`inferred`) |
| per 100 µg fentanyl | odds of suckling × ≈ 0.41 (0.991¹⁰⁰) | — | `inferred` (my arithmetic, assumes the model is linear in dose) |
| drugs travel together | fentanyl and synOT correlated (r = 0.402); fentanyl dose and epidural duration r = 0.936 | pdf p. 4 (322) | `measured` |
| fentanyl dose by group | without synOT mean 169.64 µg (102.9–243.3); with synOT 264.45 µg (15.7–613.4) | pdf pp. 4, 6 (322, 324) | `measured` |
| synOT dose | 3,937.92 vs 5,704.40 (printed "mcg"; Table 2 and Fig. 6 use milli-units), p = 0.416 | pdf p. 4 (322) | `measured`; unit as printed is inconsistent |
| placental transfer | fetal/maternal fentanyl ratio 0.892 | pdf p. 2 (320) | `reported` (Moisés 2005) |
| typical timing | stages achieved "unassisted, at varying rates and usually achieve suckling within 60–90 minutes after birth" | pdf p. 2 (320) | `reported` (Widström 1990, 2011) |

Not given anywhere in the text: how many of the 63 babies suckled in the
hour, overall or by group. The proportions are only in the curves.

> A strong inverse correlation was found between the amount and duration of exposure to epidural fentanyl and the amount of synthetic oxytocin against the likelihood of achieving suckling during the ﬁrst hour after a vaginal birth.

— BRI15, pdf p. 1 (printed 319), Abstract; `empirical-psych`, `measured`, `post.self-attachment`

> the stepwise decrease in proportion of infant suckling within the ﬁrst hour begins at about 150 mcg of fentanyl

— BRI15, pdf p. 5 (printed 323); `empirical-psych`, `measured`, `post.self-attachment`

> It is well known that synOT leads to stronger contractions that are associated with higher pain levels.

— BRI15, pdf p. 7 (printed 325); `empirical-psych`, `inferred`

**What it can mean later**: nothing measured beyond the hour. The
Background cites associations with breastfeeding duration and, as
"possible links", ADHD and autism (refs 37–38); those are `reported`
second-hand and outside this study.

**What helps**: the hospital's own setting is the resource here — routine
uninterrupted skin-to-skin, staff trained, video showing that most babies
of drug-free labours reached suckling (proportion not printed). The
authors direct the finding to "labor management" and, in the same
paragraph, to mothers:

> Knowledge of this association should be taken into account when considering risks and beneﬁts of administering these medications during the course of labor management.

— BRI15, pdf p. 9 (printed 327), §Conclusions; `empirical-psych`, `inferred`

> Mothers who desire to breastfeed their babies should also evaluate this risk when considering the use of these medications.

— BRI15, pdf p. 9 (printed 327), §Conclusions; `empirical-psych`, `inferred`

The second sentence places the weighing on the mother. On this paper's own
data the drugs go with longer epidurals, higher doses after augmentation,
and an oxytocin protocol set by the hospital; the dose a woman receives is
largely set by the care she is given. For the piece: name the care
(protocols, augmentation practice, support in labour) as what carries the
dose, not the mother's choice.

The paper also raises its own hard question about care: 25 of 96 low-risk
women became high-risk during labour or in the first hour.

> Future research should investigate why > 25 percent of the consented, low-risk mothers moved into the medically high-risk category.

— BRI15, pdf p. 7 (printed 325); `empirical-psych`, `measured`

## 6. Cadwell et al. 2018 — what happened to 84 dyads in the first hour (CAD18)

Moments `post.self-attachment`, `post.separation`, `birth.interventions`.
Register `empirical-psych`.

### 6a. Design

Same hospital, same four weeks of 2013, same 96 consented mothers as
BRI15 (pdf p. 2). Exclusions here: 5 repeat caesareans "mistakenly
consented", 1 undisclosed condition, 1 under 37 weeks, 1 unexpected cleft,
4 with parity unrecorded → **84**, classified by Robson group. Unlike BRI15,
**the 25 who became high-risk are kept in**: they are most of the 31 who
did not get immediate contact. Process measured with the HCP-S2S-IA
algorithm: immediate → continuous → uninterrupted → Stage 8 reached.
`measured`.

### 6b. The pathway (Fig. 1, pdf p. 4; text pdf pp. 3–5)

| step | n | of | locator | warrant |
| --- | --- | --- | --- | --- |
| planned vaginal birth, consented and classified | 84 | — | Fig. 1 | `measured` |
| no immediate skin-to-skin: emergency caesarean | 10 (11.9 %) | 84 | pdf p. 3 | `measured` |
| no immediate skin-to-skin after vaginal birth: emergency care for mother or baby | 21 (25 %) | 84 | pdf p. 3 | `measured` |
| of those, skin-to-skin begun within 5 min | 12 | 21 | pdf pp. 3–4 | `measured` (Fig. 1 counts them in the 53 below) |
| immediate (or ≤ 5 min) | 53 (63.1 %) | 84 | pdf p. 4 | `measured` |
| removed during the hour (4 emergency, 1 routine weighing) | 5 | 53 | pdf p. 4 | `measured` |
| immediate, continuous, uninterrupted | 48 (57.1 %) | 84 | pdf p. 4 | `measured` |
| staff or family interfered | 0 | 48 | pdf p. 4 | `measured` |
| reached Stage 8 (suckling) in the hour | **23 (47.9 %)** | 48 | pdf p. 4 | `measured` |
| reached Stage 8, of all | **23 (27.4 %)** | 84 | pdf p. 1, p. 7 | `measured` |

Reasons for emergency care after vaginal birth (pdf p. 3): respiratory
failure (5 newborns), chorioamnionitis (4 dyads), postpartum haemorrhage
(4 mothers), heart murmurs (2), one "jittery" newborn to NICU, meconium (3,
to the exam table first), and "Two mothers refused their babies after the
birth".

> 31 of 84 newborns (37%) did not receive immediate SSC after vaginal birth as planned and only 23 (27.4%) self-attached and suckled.

— CAD18, pdf p. 1, Abstract; `empirical-psych`, `measured`, `post.self-attachment`

> self-attaches and begins to suckle (eighth stage), usually within the first hour or so

— CAD18, pdf p. 2; `empirical-psych`, `reported`

### 6c. By labour onset

| group | reached Stage 8 in the hour | locator | warrant |
| --- | --- | --- | --- |
| nulliparas, spontaneous labour (Robson 1), of those with uninterrupted contact | 7 of 15 | pdf p. 4 | `measured` |
| nulliparas, induced (Robson 2A), same | **0 of 6** | pdf pp. 4–5 | `measured` |
| multiparas, spontaneous (Robson 3) | 10 of 14 | pdf p. 5 | `measured` |
| multiparas, induced (Robson 4A) | 5 of 9 | pdf p. 5 | `measured` |
| VBAC (Robson 5) | 1 of 4 | pdf p. 5 | `measured` |
| all inductions, of all participants | 5 (14.7 %) | pdf p. 5 | `measured`; 5/34 = 14.7 %, though the same paragraph says 35 inductions (§10) |
| all spontaneous onsets | 18 of 50 (36 %) | pdf p. 5 | `measured` |
| separated straight after birth | induced 21 of 34 (61.8 %); not induced 22 (44 %; denominator 50 `inferred`) | pdf p. 7 | `measured` |

> Of these neonates, only 5 (14.7%) reached the suckling stage

— CAD18, pdf p. 5 (of the inductions); `empirical-psych`, `measured`, `birth.interventions`

> Of the 34 inductions, 21 (61.8%) were separated immediately after birth

— CAD18, pdf p. 7; `empirical-psych`, `measured`, `post.separation`

Epidural and oxytocin augmentation are **not** in this analysis (pdf p. 7,
§Limitations); the authors refer to BRI15 for them. Induction here is
therefore confounded with everything that follows it, including
separation and emergency care.

### 6d. The authors' questions to the hospital

> Why are so many mothers and babies that were categorized as ‘‘healthy’’ during labor unable to experience SSC immediately after the birth?

— CAD18, pdf p. 7 (§Discussion); `empirical-psych`, `inferred`, `post.separation`

> Could these examination and resuscitation procedures that took less than 5 minutes have taken place while the baby remained in SSC with mom?

— CAD18, pdf p. 7 (§Discussion); `empirical-psych`, `inferred`, `post.separation`

**What helps**: the paper's answer is organisational: training, doing
checks on the chest, reducing delays and interruptions (pdf p. 7,
§Conclusions). Responsibility sits with the care pathway; the paper names
no maternal failing. **Visual cues**: none beyond the stage list (CAD18
Table 1 = BRI15 Fig. 1, adapted from Widström 2011; near-identical wording).

## 7. Corrections and confirmations against earlier notes

1. **Note 21 line 72** (Ami 2019: pre-labour MRI "between 36 and 39 weeks
   of gestation") and **note 24 lines 599–601** ("Three versions"):
   MAR18 gives a **fourth**: "during the final 4 days of their pregnancy"
   (pdf p. 2). Four papers on the same seven women give four timings for
   the pre-labour scan. None is confirmed; treat pre-labour timing as
   unsettled. **Says something else.**
2. **Note 24 lines 462–464 and 604** (tertipara: patient 4 in Ami 2019,
   patient 6 in MAR26): MAR18 Table 1 prints parity 1, 2, 1, 2, 2, 3, 1
   for patients 1–7 — **patient 6 is the tertipara**, with MAR26 against
   Ami 2019. Two of three now agree. **Confirms MAR26; corrects Ami 2019
   and note 21 §2.**
3. **Note 21 line 75** ("details 'described' in Maran et al. 2018 (ref. 6,
   not held)"): now held. Per-case age, parity, weeks, Magnin, weight,
   length, perineum, delivery and Dietz values in MAR18 Table 1 are
   identical to MAR26 Table 2 as transcribed in note 24 §5b (lines
   451–457). **Confirms.**
4. **Note 24 line 251** (AMI22 "median ... 26 (IQR 25.1-27.5)" is a
   range): MAR18 prints "26 (25.1–27.5)" without calling it IQR, and
   Table 1 shows 25.1 and 27.5 as minimum and maximum. **Confirms note
   24.**
5. **Note 24 lines 520, 535 and 1025–1027** (no levator-hiatus dimensions
   or perineal thickness in MAR26; hoped for in MAR18): MAR18 says 2-D
   hiatal dimensions "were assessed" (Methods) but reports **no value**,
   drops transverse diameters, and says 2-D distances "were not measured"
   (Results). The lead closes **negative**. Perineal thickness also absent.
6. **Note 24 line 588 and lines 527–530** (MAR26: TALA moves 4–16 mm
   caudally, inter-TALA distance 0.5 mm, deformation "predominantly in the
   sagittal plane"): MAR18 says the TALA keeps its length and is "pushed
   downward and sideways" (pdf p. 4). Down: **confirms**. Sideways: in
   tension with MAR26's near-zero change in inter-TALA distance — MAR18
   reports no lateral measurement, so its "sideways" is qualitative.
   **Says something slightly else.**
7. **Note 24 line 519 and site `fact.12.rigid-pelvis`** (levator "convex
   hammock" inverted to concave): MAR18 "inversion of the levator ani
   muscle's curvature ... in all cases". **Confirms**, but from the same
   seven women and the same group: not independent.
8. **Note 24 lines 532 and 589** (bladder above the pubis 6/7;
   empty one pulled down 1/7): MAR18 the same, plus the urethra pressed
   against the symphysis. **Confirms** (same women).
9. **Note 24 lines 687–691 and 1019–1020** (per-stage onsets, durations,
   spreads and n "must come from Widström 2011 ... and Cadwell, Brimdyr &
   Phillips 2018"): **CAD18 gives no stage timings at all** — only
   whether Stage 8 was reached within the hour. BRI15 likewise. **Corrects
   the expectation.** Note 24 also gives CAD18 as "*Breastfeed Med*
   13:485": the held file is the advance version without volume or pages;
   not confirmable here.
10. **Note 24 line 1021–1022 and note 28 lines 971–972** ("Stage timings
    after caesarean and after labour medication (Brimdyr 2015)"; "First-hour
    stage timings after caesarean, instrumental birth and epidural ...
    Brimdyr 2015, Cadwell 2018 remain candidates"): BRI15 excludes
    caesareans and times no stage; CAD18 times none. **Neither fills the
    gap.** The gap remains open.
11. **Note 24 line 706** (WID 2019 citing BRI15: epidural fentanyl
    depresses suckling "in a dose-dependent manner"): BRI15 shows a
    dose-related decline, starting at about 150 µg (pdf p. 5). **Confirms
    the direction**, with qualifications WID does not carry: self-selected,
    not randomised, R² = 0.264, fentanyl confounded with synOT (r = 0.402)
    and with epidural duration (r = 0.936), caesareans and the 25 women who
    became high-risk excluded. WID's "A placental transfer of 90%" matches
    BRI15's cited ratio 0.892 (Moisés 2005). **Confirms.**
12. **Note 24 line 707** (WID: synthetic oxytocin and breastfeeding, citing
    ref. 29 = BRI15): BRI15 multiple regression synOT p = 0.026. **Confirms**,
    same caveats.
13. **Note 24 line 708** (WID: "Medicated babies can successfully go through
    the nine stages and self-attach", no reference): BRI15 does not report
    how many medicated babies suckled; its curves imply some did. Neither
    supports nor refutes on printed numbers. **Open.**
14. **Note 24 line 699** (WID: "Separation causes a critical break of the
    stages", citing Brimdyr 2018 algorithm): CAD18 measures separation as
    a process step, and only 4 of 12 babies delayed < 5 min and 3 of 10
    delayed 5–10 min suckled in the hour (pdf p. 5), against 23 of 48 with
    uninterrupted contact. Association, small n, confounded with the
    reasons for separation. **Consistent; does not show the break
    mechanism.**
15. **Note 35 line 222** (row 2.10, BRI19, "63", "low-income convenience
    sample"): BRI15's analysed n is also 63, same authors, same hospital.
    BRI19 is probably a reanalysis of the same 2013 cohort (`inferred`;
    BRI19 read from its abstract only). BRI15 does not describe the women as
    low-income. If BRI19 and BRI15 are one cohort, they are not two
    confirmations.
16. **Note 02 line 18 and site `fact.13.golden-hour`** (Widström 2011:
    suckling median 62 min, 15 of 28): BRI15 cites the usual range as
    "60–90 minutes" (`reported`); CAD18 measures 23 of 48 (47.9 %) with
    uninterrupted contact suckling within 60 min. Different measure
    (proportion within an hour, not median onset), compatible with about
    half reaching suckling by one hour. **Confirms, as a second dataset.**

## 8. What the piece can use

Greps run on `a-beginning/src/data/` and `a-beginning/src/scenes/` for
fentanyl, epidural, oxytocin, suckl, self-attach, skin-to-skin, levator,
pelvic floor, perine, urethra, bladder, induc, first hour. Relevant hits:
`hard.stage1.drugs` (hard.js line 287), `hard.onset.induction` (266–268),
`hard.stage2.episiotomy` (387), `hard.post.separation` (458),
`fact.12.rigid-pelvis` (factoids.js 1047), `fact.13.golden-hour` (1131),
chapter 12 scene geometry (c12-plan.js, c12-panels.js: perineum named, no
pelvic floor muscles).

| # | candidate | target | locator | status |
| --- | --- | --- | --- | --- |
| 1 | Hard thing, drugs: "In 63 low-risk births at one US hospital, babies whose mothers had received more epidural fentanyl, or more synthetic oxytocin, were less likely to suckle on her chest within the first hour; the drop began at about 150 micrograms of fentanyl. The women chose whether to have an epidural and were not randomised; the two drugs went together (r = 0.40), though the authors analysed them separately." | `hard.stage1.drugs` | BRI15 pdf pp. 1, 3, 4–5 | **adds** (site now has the 90 % transfer and the review's assertion, no dose finding) |
| 2 | Same card, the counterweight sentence: replace "A review asserts that medicated babies can go through the nine stages" only if a measured number is found; BRI15 prints none. Keep as is. | `hard.stage1.drugs` | §7 item 13 | **duplicates** (no change) |
| 3 | Hard thing, separation: "In one US hospital trained in skin-to-skin, 31 of 84 babies of planned vaginal births did not go straight to the mother's chest — mostly emergency care for mother or child — and 23 of 84 suckled within the hour. The authors asked whether checks of under five minutes could have been done on her chest." | `hard.post.separation` | CAD18 pdf pp. 1, 3–4, 7 | **adds** a second, larger dataset; the last sentence **duplicates** in substance the German midwife's report already there |
| 4 | Fact card, golden hour: append "In a US study, 23 of 48 babies left on the chest without interruption suckled within the first hour." | `fact.13.golden-hour` | CAD18 pdf p. 4 | **adds** (confirms the "often longer than an hour" reading with n = 48) |
| 5 | Hard thing, induction: "After induced labour, 5 of 34 babies suckled within the first hour against 18 of 50 after labour that began by itself; induced babies were also more often separated from their mothers right after birth (21 of 34 against 22 of 50). The study did not separate induction from what followed it." Frame the responsibility as the hospital pathway's. | `hard.onset.induction` | CAD18 pdf pp. 5, 7 | **adds** (site has no first-hour figure for induction) |
| 6 | Fact card, chapter 12, pelvic floor: "As the head comes down, the pelvic floor turns from a hammock into a funnel in every woman scanned. The iliococcygeus and pubococcygeus lengthen — the iliococcygeus by about a sixth on the right, less on the left — while the puborectalis does not and the tendon arch they hang from moves down without stretching." | `fact.12.rigid-pelvis` or a new card | MAR18 pdf p. 4; Table 2 (my arithmetic) | first sentence **duplicates** (`fact.12.rigid-pelvis` already says hammock → funnel); the lengthening and the unstretched arch **add** |
| 7 | Fact card, chapter 12, bladder: "In labour the head presses the urethra against the pubic bone; a half-full bladder rides up above the pubis (6 of 7 women scanned)." | new card, `birth.stage2` | MAR18 pdf p. 6; Fig. 4 | **adds** (no bladder in labour on the site) |
| 8 | Drawing (c12): the levator should invert (concave below) at full dilatation, the rectum flattened back, the bladder above the pubis; right side stretched more. One frame, no timing. | c12-geom.js / c12-plan.js | MAR18 Figs. 1, 3, 4 captions | **adds** (pelvic floor muscles not drawn now) |
| 9 | `hard.stage2.episiotomy` "No figure is held": MAR18/MAR26 give perineal outcome for 7 women (4 intact, 1 scuffing, 2 single tears). Seven is not a figure for a card. | — | MAR18 Table 1 | not recommended |

Responsibility wording for 1, 3 and 5: BRI15's own Conclusions ask
mothers to "evaluate this risk"; the piece should not. The dose and the
separation are set by protocols, augmentation practice and staffing; the
same paper reports that a quarter of low-risk women became high-risk in
labour. Name that.

## 9. Design implications for the atlas

- `post.self-attachment`: the measured unit in BRI15 and CAD18 is a
  yes/no at 60 min, not a stage clock. Keep Widström 2011's onsets as the
  only timetable; mark CAD18's 23 of 48 as "reached suckling by 60 min".
- `birth.stage2`: MAR18 gives the pelvic-floor configuration at one
  instant (full dilatation, just before pushing), on the back. Movement
  between pre-labour and that instant is interpolation (`artistic`).
- Propose no new moment id. The induction finding sits on
  `birth.interventions` and `post.separation`.

## 10. Cautions

- **MAR18**: n = 7 (6 for lengths; patient 5 with intact membranes
  excluded from Table 2); all on the back; same women as Ami 2019, AMI22,
  MAR26 — the four papers are one dataset. Wilcoxon wording inverted
  (§4d). Table 2 partly scrambled in the text layer. Left ICM shorter in
  3 of 6 cases despite the group result. The protective readings (TALA,
  half-full bladder) are interpretation on 6–7 cases.
- **BRI15**: self-selected exposure; fentanyl confounded with synOT and
  with epidural duration; the analysis drops the 25 women who became
  high-risk and all caesareans, so the hardest cases are outside it.
  "Strong inverse correlation" sits beside R² = 0.264. Kaplan–Meier curves
  are drawn over dose, not time. Table 1 group labels do not match the
  text; year printed as 2012 and 2013. synOT given in "mcg" in the text and
  milli-units in tables. Exp(B) 0.142 for the 5-min Apgar implies that
  higher Apgar went with *lower* odds of suckling; the authors do not
  discuss the direction. Funded by the hospital and the Healthy Children
  Project, which developed the PRECESS training and published the stage DVD
  used to train the coders (refs 45–48).
- **CAD18**: inductions given as 35 (16 + 19) and as 34 (5/34 = 14.7 %;
  "Of the 34 inductions"); Robson counts give 16 + 15 + 3 = 34. Spontaneous
  dyads who suckled "56.6 %" against "43.8 %" do not sum to 100; 18 of 32
  is 56.3 %. Protocol tolerance given as 8 min and as 10 min of separation
  (pdf p. 5). Epidural and oxytocin augmentation not analysed. One
  hospital, one month in total.
- **BRI15 and CAD18 are one cohort.** Do not count them as two studies.
- None of the three follows the child beyond the first hour.

## 11. Still open / wanted

- **Stage timings after medicated labour, instrumental birth and
  caesarean**: not in BRI15 or CAD18 (§7 item 10). Candidates: Brimdyr et
  al. 2019 *Early Hum Dev* (note 35 BRI19, held as abstract only) — time in
  each of the nine stages by drug exposure, probably the same cohort;
  Ransjö-Arvidson et al. 2001 *Birth* 28:5 (BRI15 ref. 8; note 35 row 2.9,
  abstract only).
- **The proportions behind BRI15's curves** (how many babies suckled per
  group): only in Figs. 3–6 as images; reading them needs the PDF page
  images.
- **Synthetic oxytocin and newborn feeding**: Fernandez et al. 2012 *Acta
  Paediatr* 101:749 (BRI15 ref. 33); Bell et al. 2013 *Early Hum Dev* 89:137
  (ref. 35); Jonas et al. 2009 *Breastfeed Med* 4:71 (ref. 50, maternal
  oxytocin on day 2). Not held.
- **Fentanyl dose and breastfeeding**: Beilin et al. 2005 *Anesthesiology*
  103:1211 (ref. 13, the randomised > 150 µg finding); Wilson et al. 2010
  *Anaesthesia* 65:145 (ref. 49, randomised, no effect at lower doses).
  The two randomised trials would test BRI15's observational finding.
  Not held.
- **Delayed initiation and neonatal mortality**: Smith et al. 2017 *PLoS
  One* 12:e0180722 (CAD18 ref. 20, 33 % higher risk for initiation at
  2–23 h, as cited). Not held.
- **Implementation algorithm**: Brimdyr et al. 2017 *Matern Child Nutr*
  e12571 (CAD18 ref. 26; WID ref. 31, the separation claim). Not held.
- **Pelvic floor in labour**: Güttler et al. 2012 *Eur Radiol* 22:2020
  (MAR18 ref. 12); Bamberg et al. 2016 *J Perinat Med* (ref. 4, head
  dimensions in open MRI); Lien et al. 2005 *Am J Obstet Gynecol* 192:1669
  (ref. 23, pudendal nerve stretch model). Levator hiatus dimensions in
  labour remain unmeasured in anything held.

## Fact check against the papers (2026-12-22)

Every figure that went onto the site from this note was checked against the paper itself. The wording above has been corrected in place to match the paper; this list records what was changed:

- MAR18 p. 4: the iliococcygeus and pubococcygeus lengthened; the puborectalis did not; the right–left difference is measured for the iliococcygeus only. The bladder moving above the pubis is not described as clearing the way: the urethra was pressed against the pubis. That these are the women of Ami 2019 is not stated in MAR18.
- BRI15 p. 4: the authors analysed fentanyl and oxytocin separately and together; the women chose whether to have an epidural, not the oxytocin.
- CAD18 pdf p. 7: 21 of 34 induced and 22 of 50 non-induced babies were separated immediately after birth.
