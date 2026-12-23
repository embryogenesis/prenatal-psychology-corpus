<!-- SPDX-License-Identifier: CC0-1.0 -->

# Primary papers for the mother, the placenta and birth — Ami 2019; Vidal 2025; Tun 2021; Kaiser 2024; Ebbing 2025; Parga 2018

Registers: `morphological` (Ami skull and brain shapes, Tun, Kaiser),
`physiological` (Vidal peristalsis, Parga sound, Tun flow simulation),
`epidemiological` (Ebbing). Warrants per datum: `measured` (in this
paper), `cited` (the paper repeats another study's number — the source is
named), `inferred` (my reading, or the authors' interpretation beyond
their data), `modelled` (simulation output). Ages: each paper's own
convention is stated where it states one; where it does not, that is said.
None of these papers uses post-fertilisation age except where noted; most
use "weeks of gestation" without defining it.

Sections: 1 sources · 2 Ami 2019 (head moulding in labour) · 3 Vidal 2025
(uterine peristalsis) · 4 Tun 2021 (placental micro-architecture) · 5
Kaiser 2024 (chondrocranium 13–19 wk) · 6 Ebbing 2025 (cord length) · 7
Parga 2018 (womb sounds) · 8 bearing on notes 07 and 14 · 9 specimens
and consent · 10 still unanswered · 11 cautions.

Locators: XML papers (Europe PMC JATS) are cited by section heading as
printed and by table/figure number (`Ami §Results I, Table 1`). The PDF
(Parga) is cited by PDF page (`Parga pdf p. N`). The XML was converted to
text by a local script (`python3 -I`, $TMPDIR); tables were read as the
JATS rows. Supplementary files (XLSX, DOCX, electronic supplementary
material, 3D PDF) are not in the XML and were not read.

## Further findings on these papers, from notes 22–28

Details and locators are in the note named.

- §2 (Ami 2019): the scans were at Hôpital Privé de l'Essonne, Evry; the
  other papers by the group (note 24) describe the same seven women and
  are not replications; the lead author has a declared financial interest
  in the reconstruction software. Patient parity and the timing of the
  pre-labour scan are `contested` between the papers.
- §3 (Vidal 2025): its pressure amplitudes come from 1964–72 catheter
  studies (via van Gestel 2003); it cites Kunz 1998 for transport, which
  has no transport data; the sperm-transport inference rests on Kunz 1996
  with particles (note 25).
- §6 (cord): Linde 2018, the source of Ebbing's percentiles, is read with
  its table in centimetres (note 23); Georgiadis 2014 in note 27.
- §7 (sound): not every level traces to Querleu; Gerhardt & Abrams 2000
  give sheep measurements by frequency band (note 27).

## 1. Sources read

| id | citation | file | read how |
| --- | --- | --- | --- |
| AMI | O. Ami, J. C. Maran, P. Gabor, E. B. Whitacre, D. Musset, C. Dubray, G. Mage, L. Boyer, N. Todd, "Three-dimensional magnetic resonance imaging of fetal head molding and brain shape changes during the second stage of labor", *PLoS ONE* 14(5) (2019) e0215721, doi:10.1371/journal.pone.0215721 | `Ami_O_et_al_2019_...PMC6519794.xml` | full text read in full: abstract, introduction, methods, results, tables 1–2, figure captions 1–5, discussion, limitations; supporting XLSX not held; per-patient demographics are in the companion paper (Maran et al. 2018, ref. 6; held, note 71) |
| VID | A. Vidal, C. Bora, J. von Holzen, M. Gulz, V. C. Obmann, J. Pape, T. Karrer, G. Yilmaz, M. von Wolff, J. Malejczyk, "Cine-MRI for quantifying uterine peristalsis: a systematic review and meta-analysis", *J Clin Med* 14(3) (2025) 1021, doi:10.3390/jcm14031021 | `Vidal_A_et_al_2025_...PMC11818271.xml` | read in full: all sections, tables 1–3, figure captions 1–3; supplementary search strategy (S1) and cine video (S2) not held; none of the 13 included primary studies held |
| TUN | W. M. Tun, G. Poologasundarampillai, H. Bischof, G. Nye, O. N. F. King, M. Basham, Y. Tokudome, R. M. Lewis, E. D. Johnstone, P. Brownbill, M. Darrow, I. L. Chernyavsky, "A massively multi-scale approach to characterizing tissue architecture by synchrotron micro-CT applied to the human placenta", *J R Soc Interface* 18(179) (2021) 20210140, doi:10.1098/rsif.2021.0140 | `Tun_WM_et_al_2021_...PMC8169212.xml` | read in full: results, discussion, methods, ethics, table 1, figure captions 1–4; electronic supplementary material (table S1 of specimens, figures S1–S9, notes S8–S9) not held — several numbers the text points to live there |
| KAI | M. Kaiser, T. Zikmund, S. Vora, B. Metscher, I. Adameyko, J. M. Richman, J. Kaiser, "3D atlas of the human fetal chondrocranium in the middle trimester", *Sci Data* 11 (2024) 626, doi:10.1038/s41597-024-03455-1 | `Kaiser_M_et_al_2024_...PMC11176318.xml` | read in full (short data descriptor: background, methods, table 1, data records, technical validation, figure captions 1–3); the 3D models themselves (BioStudies S-BSST1227) and the interactive 3D PDF not opened |
| EBB | C. Ebbing, A. Halmøy, S. Rasmussen, K. K. Mauland, J. Kessler, D. Moster, "Umbilical cord length and neurodevelopmental disorders, a national cohort study", *PLoS ONE* 20(4) (2025) e0322444, doi:10.1371/journal.pone.0322444 | `Ebbing_C_et_al_2025_...PMC12017576.xml` | read in full: methods, results, tables 1–3, figure captions 1–4, discussion, limitations; supplements S1 (ICD codes), S1–S2 tables not held. Figures 3–4 (prevalence by percentile, forest plots) are images, not read |
| PAR | J. J. Parga, R. Daland, K. Kesavan, P. M. Macey, L. Zeltzer, R. M. Harper, "A description of externally recorded womb sounds in human subjects during gestation", *PLoS ONE* 13(5) (2018) e0197045, doi:10.1371/journal.pone.0197045 | `Parga_JJ_et_al_2018_...pdf` (14 pdf pp., text layer, extracted with `pdftotext -layout`) | read in full, every page (pdf pp. 1–14: text, Table 1, figure captions and axis labels of Figs 1–6, limitations, references); figures are vector plots whose data points survive only as scattered glyphs — values read off them are approximate; S1 Fig (photo) and S1 File (MP3) not held |

Author lists as in the JATS front matter (EBB's front matter also
names S. Kattimani, apparently the academic editor; not listed).

## 2. Ami et al. 2019 — the head in the second stage of labour (AMI)

Register `morphological` (MRI shapes), with clinical outcome data.
Setting: France; promoter University of Clermont-Ferrand Medical Center,
scans at Hôpital Privé de l'Essonne, Evry (AMI22 §Research Protocol;
note 24 §6c); open 1-tesla Philips Panorama MRI in the maternity building; study IMAGINAITRE (§Materials and methods).

### 2a. Who was scanned

| item | value | locator | warrant |
| --- | --- | --- | --- |
| pre-labour MRI | 27 pregnant women, "between 36 and 39 weeks of gestation" | Abstract; §Clinical protocol | `measured` |
| second-stage MRI | 7 of the 27; the paper's n for every moulding result is 7 | Abstract; §Materials and methods | `measured` |
| inclusion | aged 21–39, effective epidural, "primipara, secundipara or tertipara", no known factor impairing vaginal delivery, strictly cephalic | §Clinical protocol | stated |
| exclusion | scarred uterus, > 3 prior pregnancies, Magnin score < 22 cm, among others | §Clinical protocol | stated |
| the 7 women | 23–34 years, "beyond 39 weeks gestation", Magnin score 25.1–27.5 (cm) | §Patient population | `measured`; details "described" in Maran et al. 2018 (ref. 6; held, note 71) |
| parity per case | not given per case except patient 4, "the tertipara patient" | §Results II | — |
| membranes | ruptured in 6 of 7 | §Patient population | `measured` |
| timing in labour | second-stage MRI "no more than 10 minutes before the onset of expulsive efforts"; second stage defined as full dilatation with the head engaged "between the superior pelvic strait and the middle of the pelvic brim" (clinical exam) | §Clinical protocol | stated |
| position | "dorsal decubitus" (on the back) for both scans, "at rest ... just before pushing" | §Clinical protocol | stated |
| scan length | sequences ≈ 30 s each, total acquisition ≤ 12 min; MRI-to-delivery-room transfer < 3 min | §Imaging protocol; §Clinical protocol | stated |
| descent | 23.1–53.8 mm (Dietz method); angle of progression 17.6°–48.5° | §Patient population; Table 2 | `measured` |
| newborns | 3095–4525 g; 1-min Apgar 4 in one, 10 in the rest; 10-min Apgar all 10 | §Patient population | `measured` |

Age convention: "weeks of gestation" — not defined in the paper
(obstetric practice is from the last menstrual period; `inferred`).

### 2b. What changes in shape (per case)

FOD = fronto-occipital diameter. ΔFOD = FOD before labour minus FOD in
the second stage (mm), i.e. the shortening of the head front to back.
Table 2, all `measured` (n = 1 per row).

| patient | descent (mm) | angle (°) | ΔFOD (mm) | Magnin | ΔFOD/Magnin | delivery | Apgar 1/10 min | brain before / during |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 27.37 | 21.6 | 11.64 | 25.1 | 0.46 | normal | 10/10 | normal / sugar loaf |
| 2 | 23.07 | 17.6 | 9.23 | 26.7 | 0.34 | normal | 10/10 | normal / sugar loaf |
| 3 | 31.15 | 26.5 | 13.21 | 26.1 | 0.50 | C-section at complete dilatation | 10/10 | normal / sugar loaf |
| 4 | 53.79 | 48.5 | 15.16 | 25.1 | 0.60 | normal | 4/10 | normal / sugar loaf |
| 5 | 30.56 | 24.2 | 5.66 | 27.5 | 0.20 | normal | 10/10 | normal / sugar loaf |
| 6 | 29.91 | 26.1 | 1.83 | 27.1 | 0.06 | normal | 10/10 | normal / sugar loaf |
| 7 | 25.54 | 25.3 | 13.31 | 25.6 | 0.51 | C-section at complete dilatation, failed forceps | 10/10 | normal / sugar loaf |

- Range of front-to-back shortening: 1.83–15.16 mm; median of the seven
  11.64 mm (my arithmetic, `inferred`). The FOD values themselves (before,
  during) are not given — only the difference. No biparietal or other
  diameters are reported numerically.
- ΔFOD before vs during: p = .035, Wilcoxon signed-rank (§Results II).
  "Sugarloaf" deformation of skull and brain more frequent in the second
  stage than before labour: Fisher's exact p = .00058 (§Results I).
- Shape word the paper uses: "sugarloaf" / "sugar loaf" — the head
  shortened front to back and drawn up into a cone (Figs 2–4). "Fetal head
  molding was observed mostly on the anteroposterior axis" (§Results II).
- Patient 4 (largest change, 15.16 mm): tertipara, the largest baby
  (4525 g), spontaneous delivery after ≈ 15 min of pushing; heart-rate
  abnormalities only in the last 15 min; meconium; Apgar 4 at 1 min; cord
  pH 7.29, lactate 4 mmol/L (§Results II; §Discussion).

### 2c. Which bones overlap (Table 1, n = 7, second-stage MRI)

Before labour: no overlapping sutures in any fetus (§Results I).

| patient | metopic | coronal | sagittal | lambdoid | moulding persists after birth |
| --- | --- | --- | --- | --- | --- |
| 1 | right frontal below left frontal | no overlap | no overlap | right parietal under occipital | yes |
| 2 | no | both frontals under the parietals | no | occipital under parietal | no |
| 3 | left frontal on right frontal | right parietal under right frontal | no | parietal under occipital | no |
| 4 | no | both frontals under the parietals | left parietal over right | occipital over parietal | no |
| 5 | no | right frontal under right parietal | right parietal over left | occipital under parietal | no |
| 6 | no | both frontals under the parietals | no | occipital under parietal | no |
| 7 | no | right frontal under right parietal | no | occipital under parietal | yes |

- Overlap greatest at the coronal and lambdoid sutures (front–back),
  less at sagittal and metopic (Fig 2 caption; §Results I).
- Never overlapping, in any of the 7: sphenotemporal, sphenofrontal,
  sphenoparietal, sphenobasioccipital, occipitomastoid sutures
  (§Results I).
- Fontanelles: bregmatic (anterior) and lambdoid (posterior) "markedly
  decreased in size in all patients"; the lambdoid fontanelle "is closed"
  in patient 1 (Fig 2b); the sphenoid fontanelle "was enlarged in all
  fetuses during delivery" (§Results I; Fig 4).
- Side asymmetry: parietals relative to each other — left below right 1,
  right below left 4, none 2; frontals (metopic) — left below right 1,
  right below left 3, none 3 (§Results I).
- **Internal contradiction.** The text says "In all cases, at least one
  of the parietal bones was shifted to a position below the corresponding
  frontal bone (coronal suture)", but Table 1 reads mostly the other way
  (frontal *under* parietal in patients 2, 4, 5, 6, 7), shows parietal
  under frontal only in patient 3, and "no overlap" at the coronal suture
  for patient 1 (§Results I vs Table 1). The Discussion again states
  "parietal bones sliding below the frontal bones". Which bone rides over
  which at the coronal suture is therefore not settled by this paper.

### 2d. The brain

- "In all patients, the fetal brain was observed to change in shape in
  the second stage of labor. This change in fetal brain shape mirrored the
  shifting of fetal skull bones" (Fig 5 caption). All 7 classed "Sugar
  Loaf" during the second stage, all "Normal" before (Table 2).
- No brain volume, no brain diameter, no strain value is reported. The
  brain finding is qualitative (`measured` as shape class only).
- No injury assessed: no diffusion or fat-saturated T1, so ischaemia or
  bleeding could not be seen (§Limitations). The link to the
  asymptomatic neonatal haemorrhages "up to 43%" (§Introduction, `cited`
  from Looney 2007, Callaway 2016, Rooks 2008) is the authors'
  suggestion, not their finding (§Discussion, `inferred`).

### 2e. After birth and mode of delivery

- Moulding persisted on the obstetrician's clinical exam in 2 of 7
  (patients 1 and 7); 5 of 7 had cranial parameters "identical to those
  measured before delivery" (Abstract; Table 1). The method of the
  post-natal measurement is not described.
- Delivery: 5 vaginal without instruments, 2 emergency C-sections
  (patients 3 and 7; one after failed forceps) for cephalopelvic dystocia
  (§Patient population; Table 2). The two C-section fetuses had two of the
  three largest ΔFOD; the largest (patient 4) delivered easily (§Results
  II). Conclusion of the authors: degree of moulding on MRI "is not itself
  predictive of the type of delivery".
- **Inconsistencies.** (i) The Discussion says the greatest moulding was
  seen "in two of the three fetuses that required C-section", but only
  two had a C-section. (ii) Patient 4's Apgar is "10" at 10 min in Table 2
  and "5-minute Apgar score was 10" in §Results II.

### 2f. Limits (paper's own and mine)

- n = 7, all physiological labours chosen as low-risk; the authors: "These
  findings need to be confirmed in a larger series" (§Conclusion).
- Mother supine and at rest between contractions; no images during a
  contraction or a push (§Limitations: "changes occur quickly over time,
  especially during uterine contractions and releases"). The shapes are
  therefore those of a head *between* pushes at mid-pelvis, not at
  crowning (`inferred`).
- Absolute diameters, the post-natal measurement method and per-case
  parity are not in this paper.
- The reconstructions use Predibirth, credited as "(Olivier Ami,
  France)" — the first author's software (§Post-processing). The paper
  declares "no competing interests exist" (front matter).

## 3. Vidal et al. 2025 — uterine peristalsis on cine-MRI (VID)

Register `physiological`. Non-pregnant uterus throughout. The paper is a
systematic review (13 studies, 365 women, PROSPERO CRD 42024591834;
searched to May 2024) with a meta-analysis of 2 studies (§2.1–2.2; §3.1;
§3.2). Nothing in it is `measured` by its authors: every number is `cited`
from an included study (named per row) or from van Gestel 2003. Age
convention: cycle phase (follicular / periovulatory / luteal /
menstrual), not days; women's ages in years.

Peristalsis is defined as "a wave-like motion that arises in the uterine
junctional zone continuously throughout the menstrual cycle in the
non-pregnant uterus" (§1). The junctional zone = stratum submucosum of
the myometrium, "mainly of longitudinal smooth muscle fibres" (§1, `cited`
refs 2–4).

### 3a. The cycle in one table (VID Table 3, cited from van Gestel et al. 2003)

Table 3 is not from cine-MRI: its footnote credits van Gestel, IJland,
Hoogland, Evers, *Hum Reprod Update* 9 (2003) 131–138 (a review of
ultrasound and pressure studies; n not given in VID). Amplitude in mmHg
comes from intrauterine pressure recording: VGE Table I lists 1964–1972 open-tip catheter studies, and 13.6 / 5.2 / 2.9 mmHg are Braaksma 1970 (thesis) for menses / mid / late follicular (note 25 §3c). Values as
printed:

| phase | subphase | frequency (as printed "Contractions/min") | amplitude (mmHg) | direction |
| --- | --- | --- | --- | --- |
| menstruation | — | 0.33–3.0 | 13.6 | FC (fundus → cervix) |
| follicular | "Mild" [sic; probably mid] | 1.5–3.3 | 5.2 | FC/CF |
| follicular | late | 3.0–6.0 | 2.9 | CF (cervix → fundus) |
| luteal | early | 2.0–4.0 | "Amplitude rises" | — (blank) |
| luteal | late | 0.8–1.8 | "CF/opposing" (in amplitude column) | "Opposing/no contractions" |

"Opposing" = "contractions are initiated in both the cervical and fundal
regions" (Table 3 footnote). The late-luteal row is shifted by one column
in the XML; the reading above is the printed cells. The pattern a modeller
can use, with that caveat: fastest waves (3–6 per min as printed) running
cervix → fundus in the late follicular phase around ovulation, with the
smallest pressure amplitude; slow, large, fundus → cervix waves at
menstruation; quieting and opposing waves in the late luteal phase
(`cited`, van Gestel 2003; units as printed, not checked against van
Gestel). The Maastricht group (IJland, via VGE) counts many FC waves (~3.9/min) in the late follicular phase; the groups disagree (note 25 §3c).

### 3b. Per study (VID Table 1; all cine-MRI; values `cited` from the named study)

Frequency column header says "Contractions/min" but several cells say
"/2 min"; the unit per cell is as printed.

| study | design, n (controls) | ages (yr) | phase(s) imaged | frequency, study group | controls | direction |
| --- | --- | --- | --- | --- | --- | --- |
| Nishino 2005 | prospective, 26 (fibroids) | 41 [19–51] | fol 5, POV 3, LP 14, MP 3 | — | — | CF mid-cycle; FC during menstruation |
| Kido 2006 | prospective, 12 | 26.1 [22–31] | diurnal-variation study | UP "identified in 93.8% ... during the POV, in 52.1% ... during the MP and in 31.3% ... during the LF" | — | — |
| Kido 2007 | case-control, 26 (12) endometriosis | 35.1 [24–51] | POV 10, LP 13, MP 3 | 2.5 ± 1 per 2 min | 4.4 ± 1.6 per 2 min (p < 0.05) | CF |
| Orisaka 2007 | prospective, 19 (3) fibroids | 34.8 [24–42] | fol 2, POV 1, LP 11, MP 5 | — | — | — |
| Yoshino 2010 | prospective, 51 (intramural fibroids) | 36.5 [29–41] | LP 51 | — | — | — |
| Leonhardt 2012 | case-control, 55 (28) PCOS | 29.5 ± 4.5 | fol 6, POV 14, LP 7 | 1.5 ± 0.6 | 1.1 ± 0.5 (p = 0.01) | CF |
| Yoshino 2012 | prospective, 15 (myomectomy) | — | LP 15 | 2–6 | — | — |
| Kido 2014 | case-control, 20 (20) fibroids, 3 T | 45.5 ± 3.7 | POV 40 | 1.3–2.5 | "7.6−4.7" (as printed) (p < 0.05) | CF |
| Shitano 2015 | prospective, 31 | 30.0 [20–44] | POV 31 | 4.4–5.1 | — | — |
| Daido 2016 | case-control, 22 (16) lactating | 29.0 ± 3.2 | fol 13, LP 12 | 2.8 ± 1.9 | 6.3 ± 1.8 (p < 0.01) | — |
| Kiguchi 2017 | case-control, 28 (50) postmenopausal | 62.6 [55–71] | POV 28 | 0 | 4.5–4.6 (p < 0.0001) | — |
| Nakashima 2019 | prospective, 7 | 40 ± 2 | fol 4, POV 2, LP 6, MP 7 | "max 6.5 ± 0.5 (no time unit)" | — | CF; "bilateral cornua to cervix and opposite cornu" |
| Soares 2023 | case-control, 18 (25) deep endometriosis | 36.6 ± 6.0 | fol 6, POV 15, LP 22 | 3.83 ± 0.48 per 2 min | 2.44 ± 0.4 (p = 0.23) | CF or FC |

Abbreviations as in VID: POV periovulatory, LP luteal, MP menstrual,
fol follicular, CF cervix → fundus, FC fundus → cervix.

Usable for a healthy periovulatory uterus on cine-MRI (`cited`):
controls 4.4 ± 1.6 per 2 min (Kido 2007, n = 12); 4.4–5.1 (Shitano 2015,
n = 31, unit as printed); premenopausal controls 4.5–4.6 (Kiguchi 2017,
n = 50). Postmenopausal uterus: 0 (Kiguchi, n = 28). Direction in the
periovulatory phase where reported: CF (Kido 2007, Leonhardt 2012, Kido
2014).

### 3c. Amplitude

- Cine-MRI amplitude is not reported in any Table 1 row. The only
  amplitude in the text: lactating women "mean 2.8 ± 1.9 mmHg" vs controls
  "mean 6.3 ± 1.8 mmHg" (§3.3, `cited` Daido 2016). **The same two
  numbers sit in Table 1's frequency column.** MRI does not measure
  pressure; one of the two places is wrong, probably the text (`inferred`).
  Do not use these as mmHg.
- Fibroids: "reduced contraction amplitudes and frequencies" (§3.3,
  `cited` refs 23, 29, 33), no numbers.

### 3d. Function — sperm transport and implantation

- Claim: "Cervix-to-fundus contractions facilitate sperm transport and
  implantation" (§3.3, `cited` Kunz & Leyendecker 2002 and Kido 2006);
  "Prior to ovulation, an increased frequency of uterine contractions in
  the cervico-fundal direction is observed, facilitating the transport of
  spermatozoa to the fallopian tubes"; direction changes attributed to
  hormones from the dominant follicle (§4, `cited` Kunz et al. 1998).
- Luteal phase: "hypokinetic changes, creating a suitable environment for
  embryo implantation" (§4, `cited` Fanchin 1998, Bulletti 2000).
- **Strength of evidence:** none of the 13 cine-MRI studies measured
  sperm or particle transport (none of the Table 1 rows reports a
  transport outcome). The transport function rests on the cited
  Kunz/Leyendecker work (ultrasound and hysterosalpingoscintigraphy, see
  note 07 KUN). The review's own pooled result concerns endometriosis
  only. Warrant for "peristalsis carries sperm": `cited`, not tested here.

### 3e. The meta-analysis (2 studies)

Kido 2007 + Soares 2023; 44 women with endometriosis vs 37 without
(§3.4). Luteal: SMD 0.74, 95 % CI 0.27–1.21, I² = 0 %. Periovulatory: SMD
0.8, 95 % CI −3.78 to 5.37 (the minus sign is missing in §3.4 and present
in the abstract), I² = 98 %. Association only; endometriosis is
"associated with" altered peristalsis (§6).

### 3f. Errors and weaknesses in VID

- "Sixteen studies were prospective" (§3.2) in a review of 13.
- "Maximum contraction frequency during the periovulatory phase is 4.4
  min in healthy controls, whereas PCOS patients show less UP [22]"
  (§3.3): the unit is garbled, and Table 1 gives Leonhardt's PCOS group
  1.5 ± 0.6 *above* controls 1.1 ± 0.5.
- Kido 2006 scores 6 stars and is rated "Good quality"; every other
  6-star study is "Poor quality" (Table 2).
- "Soares et al., 2007" in §4 is the 2023 study.
- Figure 2–3 captions speak of odds ratios; the analysis is SMD (§2.6).
- Units per 1 min vs per 2 min are mixed in Table 1; the meta-analysis
  used "frequency of uterine contractions per 2 min" (§2.6).
- Authors' limits: small samples, heterogeneous populations, "data on
  parameters of uterine activity were inconsistent or poorly described"
  (§5). 9 of 13 studies Asian, mostly from one Kyoto group (Kido, Togashi)
  (§3.2; reference list).

## 4. Tun et al. 2021 — the term placenta from micrometre to millimetre (TUN)

Register `morphological` (micro-CT of fixed, perfused tissue) and
`physiological` only as simulation (`modelled`). All dimensions are of
**fixed, ex-vivo-perfused tissue blocks of a few mm³**, not of a whole
placenta. Setting: St Mary's Hospital, Manchester; imaging at Diamond
Light Source beamline I13-2 (§Methods; §Ethics).

### 4a. What the paper does not give

Asked-for items absent from TUN (checked by reading every section):
- **villous-tree branching generations** — not counted or reported;
- **villus diameters** (stem / intermediate / terminal) — not reported;
  only the syncytiotrophoblast thickness (below);
- **whole-placenta volume, weight, diameter, total villous surface** — not
  reported; the only organ-scale image is a vascular cast "unpublished
  image from [5]" (Fig 1a; Junaid et al. 2017), illustrated, not measured
  here.
For those, note 07 (SAD p. 117: 15–25 cm, ~3 cm thick, 500–600 g) remains
the source until a stereology paper is read.

### 4b. Specimens

| item | value | locator |
| --- | --- | --- |
| placentas | 4 cotyledons perfused: "two pregnancies complicated by FGR and two from uncomplicated pregnancies" | §Methods, Ex vivo placental perfusion |
| term | "All human placental tissues ... were acquired from term placentas" (gestational ages not given in text; table S1 not held) | §Ethics |
| collection | within 30 min of delivery; chorionic plate artery and vein of an intact cotyledon cannulated; cotyledon tissue mass ca 30–40 g | §Methods |
| perfusion | fetal side 6 ml/min (Earle's buffer, 5 % CO₂/N₂); after QC (venous outflow ≥ 75 % of inflow at 5 min) maternal side 14 ml/min (21 % O₂/5 % CO₂/N₂) via one glass cannula (i.d. 2 mm) 5 mm below the decidua at the cotyledon centre; 3 h; then perfusion-fixed from the maternal side with zinc fixative Z7 for 15 min | §Methods |
| contrast | Batson's no. 17 resin (Specimen 1) or NiAl-LDH "Yasuaki" resin (Specimen 3) via the fetal artery; PTA stain (Specimen 4) | §Results; §Methods |
| blocks | 5 mm vertical slice next to the maternal inflow, PFA overnight, 5 mm cubes; imaged as "3 × 3 × 3 mm³ cubes" | §Methods |
| imaging | synchrotron phase-contrast micro-CT, 8–30 keV, 8× optics, isotropic pixel 0.81 µm (0.8125 µm px⁻¹), 3001–4001 projections | §Three-dimensional tomographic imaging; §CT-based stereology |
| datasets analysed | Specimen 1: normal term, CP-dried, Batson's; Specimen 2: FGR, plunge-frozen in liquid N₂, imaged at −20 °C. Full volume 2520 × 2520 × 2120 px = 2.05 × 2.05 × 1.72 mm, "approximately 8 mm³", "14.2 billion voxels" | §Results; §Segmentation; Figs 2–4 |

Inconsistencies of size: "The scanned 9 mm³ cubed samples generated
approximately 8 mm³" (§Results) vs "3 × 3 × 3 mm³ cubes" (§Methods);
2.05 × 2.05 × 1.72 mm = 7.2 mm³ and 2520 × 2520 × 2120 = 13.5 × 10⁹
voxels by my arithmetic (`inferred`), not 14.2 × 10⁹.

### 4c. Numbers (all fixed tissue)

| quantity | value | n / region | locator | warrant |
| --- | --- | --- | --- | --- |
| syncytiotrophoblast thickness | "approx. 3 µm" envelope around an intermediate villus | Specimen 2 | §Results, tissue preparation; Fig 2g | `measured` (approx.) |
| fetal vessel diameter, whole network | median 6.8 µm (IQR 6.2–8.6) | Specimen 1, ~8 mm³, down-sampled | §Characterization of feto-placental vascular network; Fig 2d | `measured` |
| fetal vessel diameter, one connected tree | median 4.4 µm (IQR 3.4–6.0) | Specimen 1, ~0.2 mm³, full resolution | same | `measured` |
| vessel segment length | 73.8 µm (IQR 47.4–115.6) whole; 21.2 µm (IQR 13.6–34.1) one tree | Specimen 1 | same; Fig 2e | `measured` |
| vessel tortuosity | 1.2 (IQR 1.1–1.4) whole; 1.2 (IQR 1.1–1.3) one tree | Specimen 1 | same | `measured` |
| smallest terminal capillary | "as small as approximately 2.5 µm" (the IQR printed with it, 6.2–8.6, is the whole-network IQR — copy error) | Specimen 1 | §Discussion | `measured` |
| resolution floor | only vessels ≥ 3 px (2.4 µm) included | — | §Structural analysis | stated |
| intervillous pore diameter | median 72.2 µm (IQR 50.6–97.2) central region; 57.6 µm (IQR 40.6–77.8) around the single tree; "mean diameter of a pore (approx. 80 µm)" | Specimen 1, ~1.8 mm³ | §Characterization of the porous materno-placental tissue domain; Fig 2h | `measured` (watershed pore model) |
| throat (pore-to-pore connection) diameter | 27.0 µm (IQR 14.4–43.6) central; 31.0 µm (IQR 16.8–47.0) single-tree region; minimum 0.86 µm (≈ red-cell thickness 0.8–1 µm, `cited` ref. 39) | Specimen 1 | same; §Discussion; Fig 2i | `measured` |
| porous tortuosity | between 1 and 3 | Specimens 1 and 2 | same (S6G, not held) | `measured` |
| villous tissue volume fraction | 0.64 (Specimen 1), 0.65 (Specimen 2); area fraction per slice 0.54–0.73 (S1), 0.58–0.71 (S2) | central ~1.8 mm³ | §Uncertainty quantification; Fig 4a | `measured` |
| intervillous space fraction | ≈ 0.35–0.36 (1 − tissue fraction) | same | — | `inferred` (my arithmetic; paper does not print it) |
| specific surface area Sᵥ | 3D micro-CT 0.045 µm⁻¹; 2D stereology 0.028 ± 0.006 µm⁻¹ (range 0.017–0.037); "up to 40% relative difference" | Specimen 2 | Table 1 | `measured` |
| volume fraction, 2D stereology | 0.67 ± 0.04 (vs 0.65 3D) | Specimen 2, 22 images | Table 1; §CT-based stereology | `measured` |
| correlation length λ | ≈ 200 µm; minimal representative ROI "of the order of magnitude of 0.1 mm³" | Specimens 1–2 | Table 1; §Discussion | `measured` / `inferred` |
| error scaling | σ/µ ∼ V_ROI^(−1/2): "to reduce the estimation error ... by a factor of 2, a fourfold increase in the ROI volume is required" | — | §Uncertainty quantification; Fig 4c | `measured` + theory |

Overall scale range stated: structures "from approximately 10⁻⁶ to 10⁻¹
m" (§Introduction); vessels and pores "of the order of 10–1000 µm"
(§Discussion).

### 4d. Maternal blood flow in the intervillous space (simulation)

- Stokes flow in the segmented pore space of a ~0.2 mm³ crop (2×
  down-sampled), pressure drop 10 Pa (y, ~950 µm) or 5 Pa (x, z, ~500 µm),
  i.e. "approximately 10 Pa mm⁻¹" (`cited` Burton 2009, Perazzolo 2017);
  viscosity fixed at 0.003 Pa s; no-slip walls (§Simulation of maternal
  blood flow). `modelled`.
- Velocities 0–1670 µm/s, means 8 (x), 10 (y), 7 (z) µm/s; "exponential
  distribution of velocities", range "approximately 0–2 mm s⁻¹" (§Mesoscopic
  flow analysis; §Discussion; Fig 3d). `modelled`. Compared with in-vivo
  MRI slow (< 0.5 mm/s) and fast (> 1 mm/s) regions (`cited` Dellschaft
  2020).
- Permeability tensor diagonal ≈ (1.5, 3.4, 2.0) µm²: resistance in y
  about half that in x and z — "relatively strong flow anisotropy"
  (§Mesoscopic flow analysis). `modelled`.
- Connectivity: a pore-throat diameter of about 25 % of the pore size
  suffices to connect a central pore to the domain edge; "no unconnected,
  isolated porous region" (§Mesoscopic flow analysis; §Discussion).
  `measured` on the segmentation.
- For an illustrator: maternal blood does not run in vessels here; it
  seeps through a sponge of ~60–80 µm cavities joined by ~30 µm necks,
  around villi that hold fetal capillaries of ~4–7 µm, behind a ~3 µm
  syncytial skin (`inferred` composite of the measured rows above).

### 4e. Measured versus illustrated, and the artefacts

- Measured: Figs 2 and 4, Table 1 (quantities above). Illustrated: Fig 1
  (renderings; 1a an earlier cast), Fig 3a–c (streamlines, `modelled`).
- Processing changes shape: Batson's resin "shrinks inside larger vessels
  and possibly over-inflates smaller vessels"; ethanol/wax makes the
  trophoblast delaminate; cryo-freezing caused syncytiotrophoblast
  shedding but preserved morphology best (§Comparative analysis).
- Pore sizes may be inflated by perfusion fixation relative to the
  delivered (collapsed) placenta; immersion-fixed historic stereology has
  "likely underestimated the volume fractions of the IVS" (§Discussion,
  `inferred` by authors, `cited` ref. 42).
- U-Net vs manual dice: vascular 0.81 and 0.88, tissue 0.97 and 0.96
  (§Validation); some maternal pore mislabelled as fetal tissue, which
  "could lead to overestimation of the surface area" (§Discussion).
- n = 2 analysed specimens (one normal, one FGR) for all numbers; one
  normal placenta carries all vascular and pore statistics.

## 5. Kaiser et al. 2024 — the cartilage skull, 13–19 weeks (KAI)

Register `morphological`. A data descriptor: its content is the 3D models
(BioStudies S-BSST1227: tiff slices, STL of cartilage and of bone per
specimen, interactive 3D PDF; §Data Records). The text itself carries
little anatomy.

### 5a. Specimens and age convention

- n = 7 heads, one per week: 13, 14, 15, 16, 17, 18, 19 weeks (§Data
  Records; Table 1).
- Age convention: "13 to 19 weeks of gestation" (§Methods), "13 weeks"
  etc. (Table 1), "14 weeks old sample" (Fig 3). **The paper does not say
  whether weeks are post-conception or from the last menstrual period,**
  and does not say how age was assigned. The Background uses "days post
  conception" only for Carnegie stages of other collections. Treat as
  unknown; if "gestation" follows obstetric use, these are LMP weeks
  (`inferred`).
- The paper calls them "human embryos" (§Methods, Fig 2) though 13–19
  weeks is fetal; the title says "fetal".
- Preparation: PBS → 30 % methanol, methanol series, 1 % PTA in 90 %
  methanol 3–4 weeks, rehydration, 1 % agarose (§Staining). Heads were
  "cut in the neck area", so the larynx is incomplete in some (§Technical
  Validation).
- Scanner: GE Phoenix v|tome|x L 240, 90 kV, 220 µA, 2500 projections;
  voxel 25–36 µm by specimen (§X-ray computed microtomography; Table 1).

### 5b. What the models contain

Cartilages and structures named: larynx, Meckel's cartilage "with ear
ossicles", inner ear, cranial base, nasal capsule (§Technical Validation;
Fig 2). Segmentation was split into "cartilage" and "ossification" by
grey value (§Data processing).

**Ossification centres are not named, counted or dated in the text.**
The Background says the cranial base bones "develop from multiple
ossification centers" and that the sphenoid forms by "the eventual merging
of multiple small bilateral bones" (§Background, general statements, no
data). Which centre appears when would have to be read off the 3D models
(not done).

### 5c. Volumes (KAI Table 1)

| age (wk, convention unstated) | voxel (µm) | cartilage volume (as printed "µm3") | ossification volume (as printed) | ossified share |
| --- | --- | --- | --- | --- |
| 13 | 25 | 798 | 34 | 4 % |
| 14 | 25 | 1020 | 84 | 8 % |
| 15 | 29 | 1449 | 200 | 12 % |
| 16 | 32 | 1916 | 461 | 19 % |
| 17 | 36 | 2194 | 294 | 12 % |
| 18 | 36 | 2068 | 1108 | 35 % |
| 19 | 35 | 1553 | 1052 | 40 % |

- `measured`, n = 1 per row. Share = ossification / (cartilage +
  ossification), my arithmetic (`inferred`).
- **Unit is almost certainly wrong as printed.** 798 µm³ is a cube of
  ~9 µm side, smaller than one 25 µm voxel; 798 mm³ (a cube of ~9 mm) fits
  a 13-week skull base. Read as mm³ (`inferred`); check against the STL
  files.
- Pattern: cartilage grows to a peak at 17 weeks (2194) and then falls
  (1553 at 19) while bone rises sharply between 17 and 18 weeks (294 →
  1108) — cartilage being replaced by bone. The 16 → 17 drop in bone (461
  → 294) is one specimen to the next and may be individual variation or
  segmentation, not development (`inferred`; the paper does not comment).
- No linear sizes (lengths, widths) are given.

### 5d. Provenance and consent (verbatim points)

- Existing collection at the University of British Columbia, gathered by
  Dr Virginia Diewert under a mid-1980s BC Health Research Foundation
  grant: "pathological specimens of elective or spontaneous terminations
  carried out in the local Women's Hospital (BC Women's Hospital)"
  (§Sample collection).
- The original protocol described the specimens as "collected in a
  non-invasive manner or consisting of materials that would normally be
  discarded"; "no personal identifiers were provided"; "No post hoc
  identification is possible since the DNA is degraded" (§Sample
  collection).
- "The waiver of informed consent for the publication of the data was
  requested for the new protocol"; UBC ethics #H22-02933; first approval
  2008, new approval 2022 (§Sample collection). Whether the women were
  asked at the time is not stated; the text implies they were not
  (`inferred` from the waiver and the "discarded material" wording).

## 6. Ebbing et al. 2025 — cord length in Norway, 1999–2013 (EBB)

Register `epidemiological`. Medical Birth Registry of Norway (MBRN),
all singleton live births 1999–2013 at 22–44 weeks, followed to 2019
(§Materials and Methods).

### 6a. The cord-length distribution — not in this paper

**EBB gives no cord-length values in cm** — no mean, median, or
percentile table by gestational week or sex. Short and long are defined
only relative to the empirical distribution: short < 5th percentile,
long ≥ 95th percentile (§Exposures). The cm cut-offs are not printed in
the text or tables read (they may be in supplements, not held). The
reference distribution itself is from the authors' earlier paper, Linde,
Rasmussen, Kessler, Ebbing, *PLoS One* 13(3) (2018) e0194814 (EBB ref. 12;
held, note 23) and the Finnish register study Georgiadis et al., *Placenta* 35
(2014) 275–280 (ref. 15; held, note 27). Note 07's "50–60 cm at birth" (SAD)
cannot be checked against EBB.

What EBB does say about length (all `cited`, not measured here):
- The cord "develops throughout pregnancy" and "is longer in boys than
  girls" (§Introduction, refs 12, 15); "boys having longer cords from 28
  weeks of gestation" (§Discussion, refs 12, 32).
- Fetal motor activity "has been demonstrated to stimulate umbilical cord
  growth" (refs 18–19, Miller et al. 1981–82, the "stretch hypothesis");
  immobility conditions associated with short cord (refs 20–21); "the
  latter is disputed" (§Introduction).
- Hypertension in pregnancy associated with long cord (§Discussion, ref.
  12).

### 6b. How it was measured and defined

| item | value | locator |
| --- | --- | --- |
| who measured | "The attending midwife or physician ... shortly after delivery" | §Exposures |
| how | "measured with a disposable tape and length was reported in centimeters" | §Exposures |
| percentiles built on | 795,489 births with known gestational age and cord length | §Results; Table 1 footnote d |
| stratified by | "parity, sex and gestational age" (§Exposures); Table 1 footnote d says "customized for parity" only — the two statements differ | §Exposures; Table 1 |
| extra version | birthweight-specific percentiles (S2 Table, not held) | §Exposures |
| gestational age | ultrasound in 97 %, else last menstrual period | §Materials and Methods |
| validation | cord length in MBRN "validated" (ref. 53, Sunde 2017) | §Strengths and limitations |

Who is short / long, by sex (Table 1, `measured`): long cords 58.6 % boys
(26,071 of 44,450 with sex given), short cords 56.7 % girls (17,494 of
30,806); whole population 51.3 % boys. So if percentiles were
sex-specific, these proportions should be near 50/50; they are not, which
supports the Table 1 footnote (parity only) over §Exposures (`inferred`).

### 6c. Cohort

- 858,397 births, 51.3 % boys (Abstract). Gestational age at birth
  (Table 1): < 27 wk 0.2 %, 28–32 0.7 %, 33–36 4.1 %, 37–41 88.1 %, 42+
  6.6 %. Congenital malformations in 4.4 % (37,546; §Results) — Table 1
  says 34,969 (4.3 %) of the 795,489.
- Table 1 maternal-age rows look mislabelled (20–24 years only 1.7 %, 40+
  17.3 %), implausible for Norway (`inferred`); do not use them.

### 6d. Associations (adjusted ORs; associations only, not causes)

Exposure vs rest of distribution; multilevel logistic regression with
within-mother clustering (§Statistical analysis). From the Abstract and
Table 2 (sex-stratified adjusted).

| association | OR (95 % CI) | locator |
| --- | --- | --- |
| cord length and ADHD (positive, dose-response) | 1.15 (1.09–1.22) | Abstract |
| short cord – intellectual disability | 2.42 (2.17–2.69); boys 2.38 (2.07–2.75), girls 2.51 (2.12–2.97) | Abstract; Table 2 |
| short cord – impaired hearing | 1.41 (1.29–1.54); boys 1.40, girls 1.46 | Abstract; Table 2 |
| short cord – epilepsy | 1.31 (1.18–1.46) (attenuated with birthweight-specific percentiles) | Abstract; §Strengths and limitations |
| short cord – CP | 1.31 (1.07–1.61) | Abstract |
| long cord – CP | 1.34 (1.13–1.60); boys 1.46 (1.19–1.81), girls 1.09 (0.81–1.46) | Abstract; Table 2 |
| long cord – ASD, boys only | 1.23 (1.11–1.36); girls 0.89 (0.73–1.08) | Table 2 |
| impaired vision | no association | Abstract |

The authors' reading ("cord length might reflect fetal motor activity")
is a hypothesis (§Discussion, `inferred`); they also allow that the
arrow may run the other way or that both share causes ("the direction of
the DAG may be the opposite"). Table 2 prints a CI "1.68-1.68" for crude
short-cord CP in boys (typo).

Consent: "The Regional Committee for Medical and Health Research Ethics
in Norway and the Registry Owners approved this study and waived the need
of informed consent" (REK 2018/1789) (§Covariates).

## 7. Parga et al. 2018 — womb sounds recorded on the belly (PAR)

Register `physiological` (acoustics). Setting: midwife clinics, UCLA,
Westwood, California; recruitment August 2016 – February 2017 (pdf p. 3).

### 7a. Who and how

| item | value | locator | warrant |
| --- | --- | --- | --- |
| n | 50 pregnant women + 5 non-pregnant women; each recorded once, not followed over time | pdf p. 3; Table 1 | `measured` |
| pregnant women | age 33 ± 3.8 yr; gestational age 30 ± 6.7 weeks (range "13 to 40 weeks", Abstract); BMI 27.5 ± 3.7; time since last meal 2.1 ± 1.2 h | Table 1, pdf p. 3; pdf p. 1 | `measured` |
| non-pregnant | age 35 ± 5.8; BMI 24.9 ± 6.4; last meal 2.6 ± 2 h | Table 1 | `measured` |
| age convention | "Gestational Age (Weeks)", not defined (obstetric LMP use `inferred`) | Table 1 | — |
| microphones | 4 electronic stethoscopes (Thinklabs One) **on the skin of the abdomen**, one each in the right upper, right lower, left upper and left lower quadrant; simultaneous four-channel recording (Tascam US-4x4 interface, Logic Pro X) | pdf p. 1 Abstract; pdf p. 3 | stated |
| room, time | "quiet clinic room" / "private clinic room", between 2 pm and 5 pm | pdf pp. 1, 3 | stated |
| protocol | 6 min: 2 min standing, 2 min sitting, 2 min lying supine; mothers "asked to remain silent ... to exclude maternal voice" | pdf p. 3 | stated |
| comparison | 4 commercial "womb sound" tracks from Amazon (#1 "Natural Womb Sounds", Joe Baker; #2 "Womb Sounds"; #3 "60 Minutes Womb Sounds"; #4 "Mellow", *Happiest Baby on the Block*), 2 min each | pdf pp. 3, 8 | stated |
| analysis | long-term average spectrum (LTAS) in PRAAT; bands low 10–100 Hz, mid 100–500 Hz, high 500–5000 Hz; linear mixed model per band (gestational age fixed, mother random); intensity peaks for events | pdf p. 4 | stated |

No microphone was inside the uterus, the vagina or the amniotic sac.
What was recorded is sound at the abdominal skin surface, through a
stethoscope chest-piece.

### 7b. Levels — what the paper does and does not give

- **No calibrated sound pressure level, no dB SPL, no A/C/Z weighting**
  is reported for the authors' own recordings. Their levels are relative
  spectral densities, "Average energy (dB/Hz)" (Fig 1 axis) and "Loudness
  (dB/Hz)" (Fig 2), "Loudness (dB)" (Fig 5) — no reference pressure stated
  (pdf pp. 5–6, 9). "While other sound studies have emphasized sound
  pressure levels, we focused on decomposing sound into spectral and
  temporal domains" (pdf p. 4).
- Numbers in dB that appear are `cited`, not measured:
  - "the womb environment is noisy, ranging from 70–90 dB" (pdf p. 2,
    cited Querleu et al. 1988); repeated as endogenous sounds "as high as
    70 to 90 dB" (pdf p. 11). No weighting stated.
  - high-pitch external noise attenuated by "10 to 25dB" (pdf p. 11,
    cited Querleu); low-pitch external noise not muffled (cited Gerhardt &
    Abrams 1996).
  - maternal voice "likely amplified as it enters the uterus by
    approximately 5dB, reaching levels of 60-75dB" (pdf p. 12, cited
    Richards et al. 1992); GER00 cites Richards 1992 but does not repeat these
    numbers and gives no maternal-voice level (note 27 §5d).
  - intra-abdominal sounds exceed NICU recommendations (45–50 dB baseline,
    65 dB spikes) "by 10 to 30 dB" (pdf p. 2, cited refs 9–10, i.e. sheep
    and in-labour hydrophone studies).

### 7c. Frequency content (measured, relative)

- Across gestation (Fig 1, n = 50, binned by week, x-axis 15–40 weeks):
  energy in the mid band (t = −3.391) and high band (t = −3.417) falls
  with gestational age; the low band does not change (t = −0.717, n.s.)
  (pdf p. 4). Read off the plot (approximate, `measured` but uncalibrated):
  low and mid bands mostly between ~15 and ~35 dB/Hz; high band mostly
  between ~−20 and ~0 dB/Hz — some 25–40 dB/Hz below the others (pdf p.
  5, Fig 1). Effect size per week (slope) is not printed.
- Position (Fig 2, **one mother**): lying supine damps high frequencies
  most; sitting and standing show "regularly spaced peaks" read as
  resonance, spacing Δf ≈ 81 Hz sitting and ≈ 166 Hz standing (pdf p. 6,
  Fig 2 labels). Authors: the abdomen acts as "a resonant chamber" (pdf
  pp. 2, 12). `measured` (n = 1) / interpretation `inferred`.
- Commercial tracks: broadband noise, more high-frequency ("whispery")
  energy; spectra plotted to 20 kHz; "Only #4 has a similar balance of
  energy at low versus high frequencies" (Fig 5 caption, pdf p. 9).

### 7d. Sources heard

| source | what the paper says | locator | warrant |
| --- | --- | --- | --- |
| bowel | "the most prominent acoustic feature": "frequent, loud popping sounds reminiscent of gas movement"; detected as peaks above the 90th percentile of loudness; intervals "Poisson ... with parameter k0.2s", "on average, 5 'loud' bowel sounds per second"; one mother supine: interval modes at ~0.5 s (primary) and ~0.25 s (secondary), "Weak rhythmicity"; bowel pattern the same in non-pregnant abdomens; time since meal had no visible effect | pdf pp. 5–7; Figs 3–4 | `measured` (rate pooled; histogram n = 1) |
| maternal heartbeat | "periodicity from the maternal cardiovascular system"; its amplitude dominated by bowel sounds | pdf pp. 4, 11 | `measured` (qualitative; no rate or level given) |
| fetal heartbeat | heard, "distinguished from maternal heartbeat by the rate" | pdf p. 4 | `measured` (qualitative; no level) |
| respiratory | "respiratory sounds" heard | pdf p. 4 | qualitative |
| maternal voice | excluded by design (mothers silent); only cited numbers (§7b) | pdf pp. 3, 12 | — |
| commercial heartbeat | #2 audible heartbeat ~70 bpm; #4 triangle-shaped "beat" ~70 bpm; no bowel "pops" in any commercial track | pdf p. 9; Fig 6 | `measured` |

Internal tension: a Poisson interval distribution has its most likely
interval at zero, yet the single-mother histogram shows modes at 0.25 and
0.5 s; and "5 per second" (mean 0.2 s) sits below both modes. The rate is
also partly fixed by the 90th-percentile threshold chosen (`inferred`).
For sound design: irregular low "pops" several times a second over a
low-frequency bed, heartbeat underneath, little above 500 Hz — with the
caveat below.

### 7e. Limits as evidence for what the fetus hears

1. Skin-surface stethoscopes, not hydrophones in the uterus: the paper
   says "The validity of externally-placed microphones for recordings has
   not been examined" (pdf p. 12). The fetus hears in fluid, by bone
   conduction (pdf p. 2, cited); a stethoscope on the belly hears the
   abdominal wall, gut and skin, including bowel loops that may lie
   between the stethoscope and the uterus (`inferred`).
2. The fall in mid/high energy with gestation has three readings the
   authors give themselves: distance of bowel from the recording site,
   progesterone slowing the bowel, or uterine filtering (pdf p. 11). The
   data do not separate them.
3. No calibration, so no level at the fetal ear; the 70–90 dB figure is
   Querleu's, not theirs.
4. Stethoscope frequency response not reported; a chest-piece is built to
   favour body sounds (`inferred`), which shapes any spectrum.
5. Cross-sectional (each woman once); n = 1 for the position and interval
   figures; no fetal response measured.
6. Inclusion rationale cites "fetal hearing develops between 16 and 24
   weeks" (pdf p. 3, cited Sohmer & Freeman 2001), yet recordings start at
   13 weeks.
7. Purpose is NICU sound design for preterm infants (Abstract), not fetal
   audition.

Consent: "The UCLA Institutional Review Board approved the study, and
informed written consent was obtained from all participants" (pdf p. 3).
No specific funding; stethoscopes donated by Thinklabs (pdf pp. 1, 13).

## 8. Bearing on other notes

None of the six papers flatly refutes a row in note 07 or 14. They sharpen,
qualify or re-warrant the items below.

1. **Skull moulding, note 07 `birth.stage2`** (textbook MOO: "flat skull bones
   separated by sutures and six fontanelles; their softness lets the head
   change shape"). AMI (n = 7, MRI, second stage): moulding is mainly
   *overlap* of bones at the coronal and lambdoid sutures, less at sagittal and
   metopic, none at the sphenoidal and occipitomastoid sutures; the head
   shortens front to back by 1.8–15.2 mm (ΔFOD) into a "sugarloaf"; anterior
   and posterior fontanelles shrink, the sphenoid fontanelle *enlarges*; the
   brain changes shape with the skull in all 7; 5 of 7 heads looked normal
   again on the post-natal exam (AMI §Results I, Tables 1–2). Which bone
   rides over which at the coronal suture is contradictory within AMI (§2c).
2. **Cord length, note 07 `post.cord`** (textbook SAD p. 121: "50–60 cm long
   at birth"). EBB does not give a cm distribution. EBB adds (`cited` from
   Linde 2018 and Georgiadis 2014): boys' cords longer than girls', from 28
   weeks; short and long are defined as < 5th / ≥ 95th empirical percentile,
   not by fixed cm. LIN 2018, the reference-range paper, uses < 10th / > 90th
   and gives measured medians at 40 weeks of about 59–61 cm; "50–60 cm" is the
   lower half of normal (note 23 §8 items 4–5).
3. **Peristalsis and sperm transport, note 07 `con.sperm-journey`** (KUN:
   "cervico-fundal waves increasing towards ovulation"). VID agrees (`cited`
   van Gestel 2003; cine-MRI controls ~4.4 per 2 min periovulatory, CF
   direction in Kido 2007, Leonhardt 2012, Kido 2014), and adds that waves run
   fundus → cervix at menstruation and become "opposing" or absent late
   luteal (VID Table 3). VID contributes no new evidence that peristalsis
   transports sperm: none of the 13 cine-MRI studies measured transport. The
   transport claim rests on KUN (note 25), with TRE for oviduct timing.
4. **Cord windings, note 14 `fet.umbilical`** (PIO92 citing Moessinger: windings
   come from fetal movement). EBB states the movement–cord-length link both
   ways: activity "has been demonstrated to stimulate umbilical cord growth"
   (Miller 1981–82, `cited`) and its role "is disputed" (§Introduction). EBB's
   own data are associations of cord length with later diagnoses, consistent
   with but not testing the stretch hypothesis. The link is `cited`,
   contested.
5. **Hearing onset, note 14** (PIO92: responses at 22–24 weeks GA, citing
   Birnholz & Benacerraf). PAR gives a further cited range, "fetal hearing
   develops between 16 and 24 weeks" (pdf p. 3, citing Sohmer & Freeman
   2001): another secondary figure, not a measurement (note 14 item 10).
6. **Ossification, note 07 week 9–12 row** ("primary ossification centres by
   wk 12", age post-fertilisation in that table). KAI's 13-week skull base
   already carries bone (ossification volume 34 vs cartilage 798, unit
   problematic), consistent with the row. KAI's weeks are of unstated
   convention, so its data do not sit on the post-fertilisation axis of note
   07 without saying so.
7. **Womb sound, note 06** (EV25: womb sound "mainly below 100 Hz and 60–90
   dB, high frequencies above 200 Hz are largely filtered and reach a maximum
   of 40 dB"; HW: "pelvis resonates at 2500–3000 Hz"). PAR finds substantial
   energy in 100–500 Hz at the belly surface (falling with gestation, not
   absent), and resonance spacings of ~81 and ~166 Hz in one mother, nothing at
   2500–3000 Hz. PAR's 70–90 dB is Querleu 1988, the same lineage as EV25's
   figure, so not an independent confirmation.

## 9. Specimens and consent as each paper states them

| paper | material | who / where | consent and ethics as stated | locator |
| --- | --- | --- | --- | --- |
| AMI | 27 living pregnant women MRI-scanned before labour, 7 again in the second stage | University of Clermont-Ferrand Medical Center (promoter), France | "All the women agreed to participate and signed an informed consent"; IRB "Ile de France II" (ID-RCB 2012-A01469-34) and ANSM approval; dedicated obstetric–radiology team, transfer < 3 min | §Materials and methods; §Clinical protocol |
| VID | none (literature); 365 women in 13 published studies | — | not applicable; PROSPERO CRD 42024591834; consent in the primary studies not reported | §2.1 |
| TUN | cotyledons from 4 term placentas (2 FGR, 2 uncomplicated), ex vivo perfused within 30 min of delivery | St Mary's Hospital, Manchester | "appropriate informed written consent and ethical approval (Tommy's Project REC 15/NW/0829)" | §Ethics; §Methods |
| KAI | 7 fetal heads, 13–19 weeks, from "elective or spontaneous terminations", mid-1980s | Diewert collection, UBC; BC Women's Hospital, Vancouver | originally described as "materials that would normally be discarded", no identifiers; "waiver of informed consent for the publication of the data was requested"; UBC ethics #H22-02933 (approvals 2008, 2022) | §Sample collection |
| EBB | registry records of 858,397 live-born singletons | Medical Birth Registry of Norway and linked registries | ethics committee (REK 2018/1789) and registry owners "waived the need of informed consent" | §Covariates |
| PAR | 50 pregnant and 5 non-pregnant women, skin-surface recordings | UCLA midwife clinics | "informed written consent was obtained from all participants"; UCLA IRB | pdf p. 3 |

The one specimen set without consent from the women concerned is KAI's —
tissue from terminations in the 1980s, used under a consent waiver. The
atlas should say this wherever KAI's skull models appear, in the same way
note 18 does for the Hertig–Rock ova.

## 10. Still unanswered

- Absolute fetal head diameters (FOD, BPD) before and in labour, and how
  quickly the shape returns after birth (hours? days?) — AMI gives only
  ΔFOD and a yes/no post-natal exam. Kriewall 1977 (AMI ref. 14) is not
  held. Bamberg et al. (AMI ref. 13) is held as *J Perinat Med* 45:305–308
  (2017, online 2016; note 78); it is the same single birth as Bamberg 2012
  (note 28) and gives three head diameters at three stills (FOD 10.3 → 10.8
  → 11.2 cm; vertex–skull base 6.4 → 5.6 cm), no time axis, no rotation
  angle. One fetus, 37 5/7 weeks, 2585 g, epidural, supine. The
  cardinal-movement gap is open.
- The head *during* a contraction or a push, and at crowning: not imaged
  by AMI.
- Cord length in cm by week and sex (percentiles): Linde et al. 2018
  (*PLoS One* e0194814; note 23) and Georgiadis et al. 2014 (*Placenta*
  35:275; note 27) are held and read there.
- Villous-tree branching generations, villus diameters by type, whole
  placenta villous volume and surface: not in TUN; needs a stereology
  source: Mayhew 2003 is held (note 31); Benirschke & Kaufmann is not.
- Which cranial-base ossification centres appear in which week: in the
  KAI 3D models (BioStudies S-BSST1227), not in its text; and KAI's age
  convention and volume unit.
- Uterine peristalsis in the cine-MRI primary studies with units checked
  (per min vs per 2 min), and the Kunz/Leyendecker transport experiments
  in full (only KUN's abstract is held, note 07).
- Calibrated intrauterine sound levels with weighting and spectra
  (Querleu 1988, Richards 1992, Gerhardt & Abrams 1996 — all cited by PAR,
  none held; Benzaquen 1990, also cited by PAR, is held and read in full,
  note 78).
- Uterine peristalsis in *pregnancy* (all VID data are non-pregnant).

## 11. Cautions

- Small n everywhere except EBB: AMI 7, TUN 2 analysed specimens (1
  normal), KAI 7 (one per week), PAR 50 cross-sectional with n = 1 for the
  position and bowel-interval figures. VID's meta-analysis pools 2 studies.
- Ages: AMI, KAI, PAR say "weeks of gestation" without defining it; EBB
  uses ultrasound-dated GA (97 %). None is post-fertilisation. Keep them
  off the post-fertilisation axis of notes 07 and 18 unless converted and
  marked `inferred`.
- Units printed wrong or ambiguous: KAI volumes "µm3" (probably mm³); VID
  frequencies per 1 vs per 2 min mixed, Daido's numbers given as mmHg in
  the text and as frequency in Table 1; TUN IQRs copied onto unrelated
  minima.
- TUN numbers are of perfusion-fixed, resin-filled, dried or frozen
  blocks; each step shrinks or inflates something (§4e). The in-vivo
  placenta, full of maternal blood, is not what was measured.
- PAR is not a recording of what the fetus hears. It is the sound of the
  belly surface through a stethoscope, uncalibrated. Use it for the
  *texture* (bowel pops, heartbeat, low-frequency weight, posture-dependent
  resonance), not for levels.
- EBB: associations with modest ORs (1.1–2.5) in registry data; no
  cord-length datum causes a diagnosis. Do not let the cord stand in the
  atlas as a sign of the child's later mind.
- AMI's authors developed the reconstruction software and suggest a link
  between moulding and neonatal haemorrhage they did not measure; keep the
  haemorrhage figure ("up to 43%") as `cited` and the link as their
  hypothesis.
- Quoted fragments were checked against the converted text; the PDF's
  figure values (Fig 1, Fig 2 Δf labels) were read from the text layer of
  vector plots and are approximate.
