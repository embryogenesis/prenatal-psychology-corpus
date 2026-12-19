<!-- SPDX-License-Identifier: CC0-1.0 -->

# Primary papers for growth, loss, cord, movement and fluid — Kiserud 2017 (WHO fetal growth charts); Linde 2018; Jarvis 2016/2017; Domingo-Muelas 2023; Lu 2016; Magann 2021

Registers: `morphological` (Kiserud biometry, Linde cord length, Domingo-Muelas embryo
geometry), `physiological` (Lu movements, Magann fluid volume and turnover),
`epidemiological` (Linde associations, Jarvis loss rates, Kiserud covariate effects).
Warrants per datum: `measured` (in the paper named), `cited` (the paper repeats another
study's number — the source is named; "cited from X"), `inferred` (my reading or arithmetic,
or the authors' interpretation beyond their data), `modelled` (output of a formula,
regression or simulation — e.g. estimated fetal weight, which is a formula applied to three
ultrasound lengths, not a weighing). Ages: each paper's own convention is stated in its
section. **Every week number in the growth, cord and fluid sections is gestational age (GA,
from the last menstrual period) unless marked PF (post-fertilisation).** The atlas counts
PF; PF ≈ GA − 2 weeks (`inferred`, the usual offset; none of these papers states it except
Jarvis's glossary).

Sections: 1 sources · 2 Kiserud 2017 (WHO fetal growth charts) · 3 Linde 2018 (cord length,
knots, entanglement) · 4 Jarvis (embryo loss) · 5 Domingo-Muelas 2023 (live imaging of human
blastocysts) · 6 Lu 2016 (fetal movements, 4D ultrasound) · 7 Magann 2021 (amniotic fluid) ·
8 corrections to earlier notes · 9 populations, consent, ethics · 10 still unanswered · 11
cautions.

Locators: PDFs (Kiserud, Linde, Jarvis) are cited by PDF page = the journal's own "N / 36",
"N / 20", "Page N of 45" footer (checked: they coincide with 1 + form feeds in the
`pdftotext -layout` extraction). XML papers (Domingo-Muelas, Lu, Magann; PubMed Central
JATS) have no pages — locator = section heading as printed, plus table/figure number. XML
was converted to text by a local script (`python3 -I`, in $TMPDIR). Tables were read as JATS
rows where present; figures in XML papers are image links only and were not seen.

## 1. Sources read

| id | citation | file | read how |
| --- | --- | --- | --- |
| KIS | T. Kiserud, G. Piaggio, G. Carroli, M. Widmer, J. Carvalho, L. Neerup Jensen, D. Giordano, J. G. Cecatti, H. Abdel Aleem, S. A. Talegawkar, A. Benachi, A. Diemert, A. Tshefu Kitoto, J. Thinkhamrop, P. Lumbiganon, A. Tabor, A. Kriplani, R. Gonzalez Perez, K. Hecher, M. A. Hanson, A. M. Gülmezoglu, L. D. Platt, "The World Health Organization Fetal Growth Charts: A Multinational Longitudinal Study of Ultrasound Biometric Measurements and Estimated Fetal Weight", *PLoS Med* 14(1) (2017) e1002220, doi:10.1371/journal.pmed.1002220 | `Kiserud_2017_WHO_fetal_growth_charts_PLoS_Med.pdf` (36 pdf pp., text layer) | **read in full**, pdf pp. 1–33 (all text, Tables 1–17, figure captions 1–5); reference list pp. 33–36 skimmed. Tables 6–11, 14, 15 parsed from the text layer by script and checked against rendered page images of pp. 21 (Table 11) and 26 (Table 15): all 27 × 9 and 27 × 7 cells agree. Figures 1–5 are plots (not read for values; the text quotes some Fig 4 values). Supporting files S1 File (CSV/XLSX of all charts), S1–S4 Tables, S1–S6 Figs not held |
| LIN | L. E. Linde, S. Rasmussen, J. Kessler, C. Ebbing, "Extreme umbilical cord lengths, cord knot and entanglement: Risk factors and risk of adverse outcomes, a population-based study", *PLoS ONE* 13(3) (2018) e0194814, doi:10.1371/journal.pone.0194814 | `Linde_2018_extreme_umbilical_cord_lengths_PLoS_One.pdf` (20 pdf pp.) | **read in full**, pdf pp. 1–18 (text, Tables 1–6, captions Figs 1–3); references skimmed. **The cord-length percentiles in cm exist only as Fig 3 (a bitmap) and S1 Table (DOCX, not held).** Fig 3 was extracted as its embedded 1500 × 1614 px image and values were read off by eye (± ≈ 2 cm) |
| JAR | G. E. Jarvis, "Early embryo mortality in natural human reproduction: What the data say" [version 2; peer review: 2 approved, 1 approved with reservations], *F1000Research* 5 (2016; v2 2017) 2765, doi:10.12688/f1000research.8937.2 (v1: doi:10.12688/f1000research.8937.1) | `Jarvis_2016_early_embryo_mortality_F1000Research.pdf` (45 pdf pp.) | **main article read in full**, pdf pp. 1–15 (text, Box 1 glossary, Tables 1–5, captions Figs 1–4); reference list pp. 16–19 skimmed; peer-review reports pp. 20–45 **skimmed only** (the Orzack & Zuckerman report read in part, pp. 20–21 and 25–26). Figs 2–4 are plots, not read for values; Datasets 1–4 not held. His companion paper (Jarvis 2016, "Estimating limits for natural human embryo mortality", F1000Res 5:2083, his ref. 39), on which the 10–40 % / 40–60 % ranges rest, **not held** |
| DOM | A. Domingo-Muelas, R. M. Skory, A. A. Moverley, G. Ardestani, O. Pomp, C. Rubio, P. Tetlak, B. Hernandez, E. A. Rhon-Calderon, L. Navarro-Sánchez, C. M. García-Pascual, S. Bissiere, M. S. Bartolomei, D. Sakkas, C. Simón, N. Plachta, "Human embryo live-imaging reveals nuclear DNA shedding during blastocyst expansion and biopsy", *Cell* 186(15) (2023) 3166–3181.e18, doi:10.1016/j.cell.2023.06.003, PMC11170958 (author manuscript) | `Domingo_Muelas_2023_human_embryo_live_imaging_Cell.PMC11170958.xml` | **read in full**: summary, introduction, results, discussion, limitations, STAR Methods, legends of Figs 1–6 and S1–S7, video captions S1–S7; Fig 7 legend is empty in the XML; figure images, videos and graphs not seen (values that exist only in graphs — e.g. mitosis duration — are not available); references skimmed |
| LU | Y. Lu, T. Yang, H. Luo, F. Deng, Q. Cai, W. Sun, H. Song, "Visualization and quantitation of fetal movements by real-time three-dimensional ultrasound with live xPlane imaging in the first trimester of pregnancy", *Croat Med J* 57(5) (2016) 474–481, doi:10.3325/cmj.2016.57.474, PMC5141454 | `Lu_2016_fetal_movements_real_time_3D_ultrasound_Croat_Med_J.PMC5141454.xml` | **read in full** (abstract, all sections, Tables 1–2, captions Figs 1–5); figure images not seen. The XML links a correction (*Croat Med J* 58(1) (2017) 84, PMC5346891) whose text is not in the file — **not read** |
| MAG | E. F. Magann, J. R. Whittington, J. C. Morrison, S. P. Chauhan, "Amniotic Fluid Volume Assessment: Eight Lessons Learned", *Int J Womens Health* 13 (2021) 773–779, doi:10.2147/IJWH.S316841, PMC8375311 | `Magann_2021_amniotic_fluid_volume_eight_lessons_Int_J_Womens_Health.PMC8375311.xml` | **read in full** (short review: abstract, eight lessons, summary, disclosure, references). Figs 1–3 are images not in the XML — **Fig 1 (the normal-volume curve) not seen** |

## 2. Kiserud et al. 2017 — the WHO fetal growth charts (KIS)

Register `morphological` (ultrasound lengths), with `epidemiological` covariate effects.
Fetal component of the WHO Multicentre Growth Reference Study (KIS pdf p. 4, Introduction).

### 2a. Age convention (exact)

| item | value | locator | warrant |
| --- | --- | --- | --- |
| age used in every chart | **gestational age from the last menstrual period (LMP)**: "The LMP-based age was used for the analyses" | §Gestational Age Assessment, pdf p. 6 | stated |
| how LMP age was checked | crown–rump length (CRL) measured at 8+0 to 12+6 weeks (by LMP), average of three measurements, midline sagittal section, fetus horizontal, 90° to the beam; GA by CRL from the Robinson & Fleming 1975 chart (cited, ref. 23, not held) | §Gestational Age Assessment, pdf p. 6 | stated |
| admission rule | eligible only if CRL age "confirmed LMP-based age within 7 d" | same | stated |
| why LMP, not CRL | protocol changed: CRL dating "translates natural variation of size into variation of gestational age, which is not desirable for a study of growth"; no evidence that ultrasound dating beats a reliable LMP confirmed by CRL; LMP is the low-cost method everywhere | §Adjustments of Analyses Compared with the Protocol, pdf p. 8 | stated (argument) |
| week labels in Tables 6–15 | "Gestational Age (Weeks)" 14 … 40, integers. **Whether "20" means 20+0 d exactly or the completed week 20+0 to 20+6 is not stated** for the fetal charts; only the birthweight table (Table 4) says "completed gestational week" | Tables 4, 6–15 | stated / gap |
| conversion for the atlas | PF ≈ GA − 2 weeks; the WHO chart starts at GA 14 ≈ PF 12 and ends at GA 40 ≈ PF 38 | — | `inferred` |

### 2b. Who was measured

| item | value | locator | warrant |
| --- | --- | --- | --- |
| design | prospective, observational, longitudinal; scans scheduled at ≈ 14, 18, 24, 28, 32, 36, 40 wk (± 1 wk) after a dating scan at 8+0–12+6 wk | Abstract; §Ultrasound Measurements, pdf pp. 2, 6 | `measured` |
| centres (10 countries) | Rosario (Argentina), Campinas (Brazil), Kinshasa (D. R. Congo), Copenhagen (Denmark), Assiut (Egypt), Paris-Clamart (France), Hamburg (Germany), New Delhi (India), Bergen (Norway), Khon Kaen (Thailand) | §Setting, pdf p. 5 | stated |
| period | enrolment October 2009 – September 2014; last birth April 2015 | §Participants (Results), pdf p. 9 | `measured` |
| women | 1,439 enrolled; 52 (3.6 %) withdrew consent → 1,387 participants; 1,362 contributed ultrasound data to the curves | §Participants, Table 1, pdf pp. 9–10 | `measured` |
| scans | 8,372 sessions; 8,203 kept for statistics; **7,924 sets of measurements at 14–40 wk analysed**; median 6 scans per woman (range 0–7); 72 % had all scheduled scans | Abstract; §Compliance; §Thermal Index, pdf pp. 2, 14 | `measured` |
| per measurement | each parameter measured 3 times on 3 separate images; the median used | §Ultrasound Measurements, pdf p. 6 | stated |
| inclusion | no known health, environmental or socioeconomic constraints; altitude < 1,500 m; age ≥ 18 and ≤ 40 y; BMI 18–30 kg/m²; singleton; GA at entry 8+0 to 12+6 wk by reliable LMP confirmed by CRL; no chronic illness; no long-term medication "(including fertility treatment)"; not smoking now or in previous 6 mo; no recurrent miscarriage; no previous preterm birth (< 37 wk) or birthweight < 2,500 g; no anomaly at entry | §Participants, pdf p. 5 | stated |
| not excluded afterwards | maternal and fetal conditions arising in pregnancy (pre-eclampsia, diabetes, malaria, malformations…) were kept; excluding them gave "indistinguishable" EFW percentile estimates | §Adjustments…; §Influence of Clinical Conditions, pdf pp. 8, 18 | stated |
| mothers | median age 28 y (IQR 25–31); height 162 cm (Table 2 total: 163) (IQR 157–168); weight 61 kg (55–68); BMI 23.1; 58 % nulliparous; median intake 1,840 cal (text p. 10: 1,848) | Abstract; Table 2, pdf pp. 2, 11 | `measured` |
| ethnicity (Table 2) | white 802 (57.8 %), Asian 270 (19.5 %), African 293 (21.1 %, Egypt counted as African), other 22 (1.6 %) | Table 2, pdf p. 11 | `measured` |
| births | 1,319 with delivery data; median pregnancy 276 d (= 39+3 wk; IQR 269–282 d); median birthweight 3,300 g (IQR 2,980–3,615); 46.8 % girls; preterm 7.5 %; caesarean 32.1 % | Table 3, pdf p. 12 | `measured` |
| losses | Table 1: 34 = 29 miscarriages, 2 medical abortions, 3 intrauterine deaths (the Abstract says "Thirty-one women had a miscarriage" — the 31 apparently counts the 2 medical abortions); perinatal mortality 0.4 % (3 intrauterine + 3 neonatal deaths) | Abstract; Table 1; pdf pp. 2, 10, 14 | `measured` |
| equipment | identical machines in all centres: Voluson Expert E8 (GE), curvilinear 4–8 and 1–5 MHz abdominal and 6–12 MHz vaginal probes; thermal index < 1.0 (median 0.2); woman lying on her side ("lateral recumbent") | §Ultrasound Measurements; §Thermal Index, pdf pp. 6, 7, 14 | stated / `measured` |

### 2c. How each length was taken (KIS §Ultrasound Measurements, pdf pp. 6–7)

- **BPD** — "outer–inner" distance of the parietal bones, cross-section at the level of the
  thalami and cavum septi pellucidi or cerebral peduncles; cerebellum not in the section;
  midline echo horizontal. (Outer–inner: from the outer edge of the near bone to the inner
  edge of the far bone — so BPD is *less* than the outer skull width; `inferred` from the
  term, not defined further.)
- **HC** — same image; ellipse along the **outer** perimeter of the skull.
- **AC** — transverse section "as close as possible to circular" with the stomach and the
  umbilical vein–portal sinus junction; calipers on the outer body outline; ellipse.
- **FL** — full femoral shaft, plane near 90° to the beam, **distal femoral epiphysis
  excluded**. **HL** — full humeral shaft, same rule. So FL and HL are ossified shaft
  lengths, not whole bone lengths.
- **EFW** — "calculated by including HC, AC, and FL in Hadlock et al.'s third formula"
  (Hadlock 1985, *Am J Obstet Gynecol* 151:333–7, ref. 24, not held). **The formula itself
  is not printed in KIS.** EFW is therefore `modelled` (a regression formula from another
  population applied to these lengths), not a weight.
- Statistics: quantile regression (Koenker; Wei et al. 2006), quantiles smoothed by
  polynomials in GA, fitted on log scale and back-transformed (§Data Analysis, pdf pp. 8–9).
  So the tabulated percentiles are smoothed curves through 7,924 measurement sets, not raw
  week-by-week percentiles.

### 2d. What the charts are not (absences)

- **No crown–rump length chart.** CRL was measured only to admit women and date them
  (8+0–12+6 wk); no CRL percentiles are published (pdf p. 6).
- **No crown–heel or total body length, no sitting height, no limb other than femur and
  humerus, no foot length, no head shape beyond BPD/HC.** Transverse cerebellar diameter,
  fetal foot length, 3D acquisitions and newborn anthropometry other than birthweight were
  "left for secondary studies" (§Adjustments…, pdf p. 8). Not in this paper.
- **Nothing before GA 14 wk** (≈ PF 12 wk) and nothing after 40 wk in the fetal charts
  (birthweight Table 4 runs to 42).
- **EFW is not a weighed fetal mass**; birthweight (Table 4) is the only weighed mass, 37–42
  wk.
- It is a *reference* (describes a low-risk population, conditions kept), not a prescriptive
  "standard"; the authors argue against one chart for all (§Discussion, pdf pp. 24, 30).
  Intergrowth-21st (Papageorghiou 2014, cited) is the prescriptive alternative; it published
  no EFW (pdf p. 21).

### 2e. Tables — percentiles by gestational week (KIS, `measured` biometry; EFW `modelled`)

Transcribed by script from the PDF text layer; checked cell by cell against rendered images
of pdf pp. 21 and 26. All percentiles the paper gives are included (2.5, 5, 10, 25, 50, 75,
90, 95, 97.5 for the whole-population charts; 5–95 for the sex-specific EFW charts). mm =
mm; g = grams. Population: the 10-country low-risk cohort above; GA by LMP confirmed by CRL.

#### Table 6 — biparietal diameter, outer–inner (mm) — KIS Table 6, pdf p. 16

| GA wk | P2.5 | P5 | P10 | P25 | P50 | P75 | P90 | P95 | P97.5 |
| ---| ---| ---| ---| ---| ---| ---| ---| ---| --- |
| 14 | 23 | 24 | 24 | 26 | 27 | 28 | 29 | 30 | 31 |
| 15 | 26 | 27 | 27 | 29 | 30 | 31 | 32 | 33 | 34 |
| 16 | 29 | 30 | 30 | 32 | 33 | 35 | 36 | 37 | 38 |
| 17 | 32 | 33 | 33 | 35 | 36 | 38 | 39 | 40 | 41 |
| 18 | 35 | 36 | 37 | 38 | 40 | 41 | 43 | 44 | 45 |
| 19 | 38 | 39 | 40 | 42 | 43 | 45 | 46 | 47 | 48 |
| 20 | 41 | 42 | 43 | 45 | 47 | 48 | 50 | 51 | 52 |
| 21 | 44 | 45 | 46 | 48 | 50 | 52 | 53 | 54 | 55 |
| 22 | 47 | 48 | 50 | 51 | 53 | 55 | 57 | 58 | 59 |
| 23 | 50 | 52 | 53 | 55 | 57 | 59 | 60 | 61 | 62 |
| 24 | 53 | 55 | 56 | 58 | 60 | 62 | 64 | 65 | 66 |
| 25 | 56 | 58 | 59 | 61 | 63 | 65 | 67 | 68 | 69 |
| 26 | 59 | 60 | 62 | 64 | 66 | 68 | 70 | 71 | 72 |
| 27 | 62 | 63 | 65 | 67 | 69 | 71 | 73 | 74 | 75 |
| 28 | 64 | 66 | 67 | 69 | 72 | 74 | 76 | 77 | 78 |
| 29 | 67 | 68 | 70 | 72 | 74 | 76 | 78 | 80 | 81 |
| 30 | 69 | 71 | 72 | 74 | 77 | 79 | 81 | 82 | 83 |
| 31 | 71 | 73 | 74 | 76 | 79 | 81 | 83 | 85 | 86 |
| 32 | 73 | 75 | 76 | 79 | 81 | 83 | 86 | 87 | 88 |
| 33 | 75 | 77 | 78 | 81 | 83 | 86 | 88 | 89 | 90 |
| 34 | 77 | 79 | 80 | 83 | 85 | 88 | 90 | 91 | 92 |
| 35 | 79 | 80 | 82 | 84 | 87 | 89 | 92 | 93 | 94 |
| 36 | 80 | 82 | 84 | 86 | 89 | 91 | 93 | 95 | 96 |
| 37 | 82 | 84 | 85 | 88 | 90 | 93 | 95 | 96 | 97 |
| 38 | 84 | 85 | 87 | 90 | 92 | 95 | 97 | 98 | 99 |
| 39 | 85 | 87 | 89 | 92 | 94 | 96 | 99 | 100 | 101 |
| 40 | 87 | 88 | 90 | 93 | 96 | 98 | 100 | 101 | 102 |

#### Table 7 — head circumference (mm) — KIS Table 7, pdf p. 17

| GA wk | P2.5 | P5 | P10 | P25 | P50 | P75 | P90 | P95 | P97.5 |
| ---| ---| ---| ---| ---| ---| ---| ---| ---| --- |
| 14 | 86 | 88 | 91 | 95 | 100 | 104 | 107 | 110 | 112 |
| 15 | 97 | 99 | 102 | 106 | 111 | 115 | 119 | 122 | 124 |
| 16 | 108 | 111 | 114 | 118 | 123 | 128 | 132 | 134 | 137 |
| 17 | 120 | 123 | 126 | 130 | 135 | 140 | 144 | 147 | 149 |
| 18 | 132 | 135 | 138 | 143 | 148 | 153 | 157 | 160 | 162 |
| 19 | 145 | 147 | 150 | 155 | 161 | 166 | 170 | 173 | 175 |
| 20 | 157 | 159 | 163 | 168 | 173 | 179 | 183 | 186 | 188 |
| 21 | 169 | 172 | 175 | 180 | 186 | 191 | 196 | 199 | 201 |
| 22 | 181 | 184 | 187 | 193 | 198 | 204 | 209 | 212 | 214 |
| 23 | 193 | 196 | 199 | 205 | 210 | 216 | 221 | 224 | 227 |
| 24 | 204 | 207 | 211 | 216 | 222 | 228 | 233 | 236 | 239 |
| 25 | 215 | 218 | 222 | 227 | 233 | 239 | 245 | 248 | 251 |
| 26 | 225 | 228 | 232 | 238 | 244 | 250 | 256 | 259 | 262 |
| 27 | 234 | 238 | 242 | 248 | 254 | 261 | 267 | 270 | 273 |
| 28 | 243 | 247 | 251 | 257 | 264 | 270 | 277 | 280 | 283 |
| 29 | 251 | 256 | 260 | 266 | 273 | 280 | 286 | 290 | 293 |
| 30 | 259 | 264 | 268 | 274 | 281 | 288 | 295 | 299 | 302 |
| 31 | 266 | 271 | 275 | 282 | 289 | 296 | 303 | 307 | 311 |
| 32 | 273 | 278 | 282 | 289 | 296 | 304 | 311 | 315 | 318 |
| 33 | 279 | 284 | 289 | 295 | 303 | 311 | 318 | 322 | 326 |
| 34 | 285 | 290 | 295 | 302 | 309 | 317 | 324 | 328 | 332 |
| 35 | 291 | 296 | 300 | 307 | 315 | 323 | 330 | 335 | 338 |
| 36 | 296 | 301 | 306 | 313 | 321 | 329 | 336 | 340 | 344 |
| 37 | 302 | 306 | 311 | 318 | 326 | 334 | 341 | 345 | 349 |
| 38 | 307 | 311 | 315 | 324 | 332 | 339 | 347 | 350 | 354 |
| 39 | 313 | 316 | 320 | 329 | 337 | 344 | 352 | 355 | 359 |
| 40 | 319 | 321 | 325 | 334 | 342 | 350 | 357 | 360 | 363 |

#### Table 8 — abdominal circumference (mm) — KIS Table 8, pdf p. 18

| GA wk | P2.5 | P5 | P10 | P25 | P50 | P75 | P90 | P95 | P97.5 |
| ---| ---| ---| ---| ---| ---| ---| ---| ---| --- |
| 14 | 69 | 71 | 73 | 77 | 81 | 86 | 89 | 92 | 95 |
| 15 | 79 | 81 | 83 | 87 | 92 | 96 | 100 | 103 | 106 |
| 16 | 89 | 91 | 93 | 98 | 103 | 108 | 112 | 115 | 118 |
| 17 | 99 | 102 | 104 | 109 | 114 | 119 | 124 | 127 | 130 |
| 18 | 110 | 113 | 116 | 121 | 126 | 131 | 136 | 139 | 142 |
| 19 | 121 | 124 | 127 | 132 | 138 | 143 | 148 | 152 | 155 |
| 20 | 132 | 136 | 139 | 144 | 150 | 155 | 161 | 164 | 167 |
| 21 | 143 | 147 | 150 | 156 | 162 | 168 | 173 | 177 | 180 |
| 22 | 154 | 159 | 162 | 167 | 173 | 180 | 186 | 189 | 193 |
| 23 | 165 | 170 | 173 | 179 | 185 | 192 | 198 | 202 | 205 |
| 24 | 176 | 181 | 184 | 190 | 197 | 203 | 210 | 214 | 217 |
| 25 | 186 | 191 | 195 | 201 | 208 | 215 | 222 | 226 | 229 |
| 26 | 196 | 201 | 205 | 212 | 219 | 226 | 233 | 238 | 241 |
| 27 | 206 | 211 | 215 | 222 | 230 | 237 | 245 | 249 | 253 |
| 28 | 215 | 220 | 225 | 232 | 240 | 248 | 256 | 260 | 264 |
| 29 | 224 | 229 | 234 | 242 | 250 | 258 | 266 | 271 | 276 |
| 30 | 233 | 238 | 243 | 251 | 260 | 269 | 277 | 282 | 287 |
| 31 | 241 | 246 | 252 | 260 | 269 | 279 | 287 | 292 | 298 |
| 32 | 249 | 254 | 260 | 269 | 279 | 288 | 298 | 303 | 308 |
| 33 | 257 | 262 | 269 | 278 | 288 | 298 | 308 | 313 | 319 |
| 34 | 265 | 270 | 277 | 287 | 298 | 308 | 318 | 324 | 330 |
| 35 | 273 | 279 | 286 | 297 | 307 | 318 | 329 | 335 | 342 |
| 36 | 282 | 287 | 294 | 306 | 317 | 329 | 340 | 346 | 353 |
| 37 | 290 | 296 | 304 | 316 | 328 | 340 | 352 | 358 | 365 |
| 38 | 299 | 306 | 313 | 326 | 338 | 351 | 364 | 371 | 378 |
| 39 | 309 | 316 | 324 | 337 | 350 | 363 | 377 | 384 | 392 |
| 40 | 319 | 327 | 335 | 349 | 363 | 377 | 391 | 399 | 406 |

#### Tables 9 and 10 — femur length (shaft, distal epiphysis excluded) and humerus length (shaft), mm — KIS Table 9, pdf p. 19; Table 10, pdf p. 20

| GA wk | FL P2.5 | FL P5 | FL P10 | FL P25 | FL P50 | FL P75 | FL P90 | FL P95 | FL P97.5 | HL P2.5 | HL P5 | HL P10 | HL P25 | HL P50 | HL P75 | HL P90 | HL P95 | HL P97.5 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 14 | 10 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 10 | 11 | 11 | 12 | 14 | 15 | 16 | 16 | 17 |
| 15 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 13 | 13 | 14 | 15 | 16 | 18 | 19 | 19 | 20 |
| 16 | 15 | 16 | 17 | 18 | 19 | 20 | 22 | 22 | 23 | 16 | 16 | 17 | 18 | 19 | 21 | 22 | 22 | 23 |
| 17 | 19 | 19 | 20 | 21 | 22 | 24 | 25 | 26 | 26 | 19 | 19 | 20 | 21 | 23 | 24 | 25 | 25 | 26 |
| 18 | 22 | 22 | 23 | 24 | 26 | 27 | 28 | 29 | 30 | 22 | 22 | 23 | 24 | 26 | 27 | 28 | 28 | 29 |
| 19 | 25 | 26 | 26 | 28 | 29 | 30 | 31 | 32 | 33 | 25 | 25 | 26 | 27 | 28 | 30 | 31 | 31 | 32 |
| 20 | 28 | 29 | 30 | 31 | 32 | 33 | 35 | 35 | 36 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 |
| 21 | 31 | 32 | 33 | 34 | 35 | 36 | 38 | 38 | 39 | 30 | 31 | 31 | 33 | 34 | 35 | 36 | 37 | 38 |
| 22 | 34 | 35 | 35 | 37 | 38 | 39 | 40 | 41 | 42 | 32 | 33 | 34 | 35 | 36 | 37 | 39 | 39 | 40 |
| 23 | 36 | 37 | 38 | 39 | 41 | 42 | 43 | 44 | 45 | 34 | 35 | 36 | 37 | 38 | 40 | 41 | 42 | 42 |
| 24 | 39 | 40 | 41 | 42 | 43 | 45 | 46 | 47 | 47 | 36 | 37 | 38 | 39 | 41 | 42 | 43 | 44 | 45 |
| 25 | 41 | 42 | 43 | 44 | 46 | 47 | 48 | 49 | 50 | 38 | 39 | 40 | 41 | 42 | 44 | 45 | 46 | 47 |
| 26 | 43 | 44 | 45 | 46 | 48 | 49 | 51 | 51 | 52 | 40 | 41 | 42 | 43 | 44 | 46 | 47 | 48 | 49 |
| 27 | 46 | 46 | 47 | 49 | 50 | 52 | 53 | 54 | 55 | 42 | 43 | 43 | 45 | 46 | 47 | 49 | 50 | 51 |
| 28 | 48 | 48 | 49 | 51 | 52 | 54 | 55 | 56 | 57 | 43 | 44 | 45 | 46 | 48 | 49 | 51 | 52 | 52 |
| 29 | 50 | 50 | 51 | 53 | 54 | 56 | 57 | 58 | 59 | 45 | 46 | 47 | 48 | 49 | 51 | 52 | 53 | 54 |
| 30 | 51 | 52 | 53 | 55 | 56 | 58 | 60 | 60 | 61 | 46 | 47 | 48 | 50 | 51 | 53 | 54 | 55 | 56 |
| 31 | 53 | 54 | 55 | 57 | 59 | 60 | 62 | 63 | 64 | 48 | 49 | 50 | 51 | 53 | 54 | 56 | 57 | 58 |
| 32 | 55 | 56 | 57 | 59 | 61 | 62 | 64 | 65 | 66 | 49 | 50 | 51 | 53 | 54 | 56 | 57 | 59 | 59 |
| 33 | 57 | 58 | 60 | 61 | 63 | 65 | 66 | 67 | 68 | 51 | 52 | 53 | 54 | 56 | 58 | 59 | 60 | 61 |
| 34 | 59 | 60 | 61 | 63 | 65 | 67 | 68 | 69 | 70 | 53 | 53 | 54 | 56 | 58 | 59 | 61 | 62 | 63 |
| 35 | 61 | 62 | 63 | 65 | 67 | 69 | 70 | 71 | 73 | 54 | 55 | 56 | 57 | 59 | 61 | 62 | 63 | 64 |
| 36 | 63 | 64 | 65 | 67 | 69 | 70 | 72 | 73 | 75 | 55 | 56 | 57 | 59 | 61 | 62 | 64 | 65 | 66 |
| 37 | 65 | 66 | 67 | 68 | 70 | 72 | 74 | 75 | 76 | 56 | 57 | 58 | 60 | 62 | 64 | 65 | 66 | 67 |
| 38 | 66 | 67 | 68 | 70 | 72 | 74 | 75 | 77 | 78 | 57 | 58 | 59 | 61 | 63 | 65 | 66 | 67 | 68 |
| 39 | 67 | 68 | 69 | 70 | 73 | 75 | 76 | 78 | 79 | 58 | 59 | 60 | 62 | 64 | 65 | 67 | 68 | 69 |
| 40 | 68 | 68 | 69 | 70 | 73 | 75 | 77 | 78 | 79 | 57 | 58 | 60 | 62 | 64 | 66 | 68 | 69 | 69 |

#### Table 11 — estimated fetal weight, both sexes (g; Hadlock 3 from HC, AC, FL) — KIS Table 11, pdf p. 21

| GA wk | P2.5 | P5 | P10 | P25 | P50 | P75 | P90 | P95 | P97.5 |
| ---| ---| ---| ---| ---| ---| ---| ---| ---| --- |
| 14 | 70 | 73 | 78 | 83 | 90 | 98 | 104 | 109 | 113 |
| 15 | 89 | 93 | 99 | 106 | 114 | 124 | 132 | 138 | 144 |
| 16 | 113 | 117 | 124 | 133 | 144 | 155 | 166 | 174 | 181 |
| 17 | 141 | 146 | 155 | 166 | 179 | 193 | 207 | 217 | 225 |
| 18 | 174 | 181 | 192 | 206 | 222 | 239 | 255 | 268 | 278 |
| 19 | 214 | 223 | 235 | 252 | 272 | 292 | 313 | 328 | 340 |
| 20 | 260 | 271 | 286 | 307 | 330 | 355 | 380 | 399 | 413 |
| 21 | 314 | 327 | 345 | 370 | 398 | 428 | 458 | 481 | 497 |
| 22 | 375 | 392 | 412 | 443 | 476 | 512 | 548 | 575 | 595 |
| 23 | 445 | 465 | 489 | 525 | 565 | 608 | 650 | 682 | 705 |
| 24 | 523 | 548 | 576 | 618 | 665 | 715 | 765 | 803 | 830 |
| 25 | 611 | 641 | 673 | 723 | 778 | 836 | 894 | 938 | 970 |
| 26 | 707 | 743 | 780 | 838 | 902 | 971 | 1038 | 1087 | 1125 |
| 27 | 813 | 855 | 898 | 964 | 1039 | 1118 | 1196 | 1251 | 1295 |
| 28 | 929 | 977 | 1026 | 1102 | 1189 | 1279 | 1368 | 1429 | 1481 |
| 29 | 1053 | 1108 | 1165 | 1251 | 1350 | 1453 | 1554 | 1622 | 1682 |
| 30 | 1185 | 1247 | 1313 | 1410 | 1523 | 1640 | 1753 | 1828 | 1897 |
| 31 | 1326 | 1394 | 1470 | 1579 | 1707 | 1838 | 1964 | 2046 | 2126 |
| 32 | 1473 | 1548 | 1635 | 1757 | 1901 | 2047 | 2187 | 2276 | 2367 |
| 33 | 1626 | 1708 | 1807 | 1942 | 2103 | 2266 | 2419 | 2516 | 2619 |
| 34 | 1785 | 1872 | 1985 | 2134 | 2312 | 2492 | 2659 | 2764 | 2880 |
| 35 | 1948 | 2038 | 2167 | 2330 | 2527 | 2723 | 2904 | 3018 | 3148 |
| 36 | 2113 | 2205 | 2352 | 2531 | 2745 | 2959 | 3153 | 3277 | 3422 |
| 37 | 2280 | 2372 | 2537 | 2733 | 2966 | 3195 | 3403 | 3538 | 3697 |
| 38 | 2446 | 2536 | 2723 | 2935 | 3186 | 3432 | 3652 | 3799 | 3973 |
| 39 | 2612 | 2696 | 2905 | 3135 | 3403 | 3664 | 3897 | 4058 | 4247 |
| 40 | 2775 | 2849 | 3084 | 3333 | 3617 | 3892 | 4135 | 4312 | 4515 |

#### Tables 14 and 15 — estimated fetal weight by sex (g), female (F) and male (M) — KIS Table 14, pdf p. 25; Table 15, pdf p. 26

| GA wk | F P5 | F P10 | F P25 | F P50 | F P75 | F P90 | F P95 | M P5 | M P10 | M P25 | M P50 | M P75 | M P90 | M P95 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 14 | 73 | 77 | 82 | 89 | 96 | 102 | 107 | 75 | 79 | 84 | 92 | 99 | 105 | 109 |
| 15 | 92 | 97 | 104 | 113 | 121 | 129 | 135 | 96 | 100 | 107 | 116 | 126 | 134 | 139 |
| 16 | 116 | 122 | 131 | 141 | 152 | 162 | 170 | 121 | 127 | 136 | 146 | 158 | 169 | 175 |
| 17 | 145 | 152 | 164 | 176 | 189 | 202 | 211 | 152 | 158 | 170 | 183 | 197 | 210 | 219 |
| 18 | 180 | 188 | 202 | 217 | 233 | 248 | 261 | 188 | 196 | 210 | 226 | 243 | 260 | 271 |
| 19 | 221 | 231 | 248 | 266 | 285 | 304 | 319 | 232 | 241 | 258 | 277 | 298 | 320 | 333 |
| 20 | 269 | 281 | 302 | 322 | 346 | 369 | 387 | 282 | 293 | 314 | 337 | 362 | 389 | 405 |
| 21 | 324 | 339 | 364 | 388 | 417 | 444 | 466 | 341 | 354 | 380 | 407 | 436 | 469 | 489 |
| 22 | 388 | 405 | 435 | 464 | 499 | 530 | 557 | 408 | 424 | 454 | 487 | 522 | 561 | 586 |
| 23 | 461 | 481 | 516 | 551 | 592 | 629 | 660 | 484 | 503 | 539 | 578 | 619 | 666 | 695 |
| 24 | 542 | 567 | 608 | 649 | 697 | 740 | 776 | 570 | 592 | 635 | 681 | 730 | 785 | 818 |
| 25 | 634 | 663 | 710 | 758 | 815 | 865 | 907 | 666 | 692 | 742 | 795 | 853 | 917 | 956 |
| 26 | 735 | 769 | 823 | 880 | 946 | 1003 | 1051 | 772 | 803 | 860 | 923 | 990 | 1063 | 1109 |
| 27 | 846 | 886 | 948 | 1014 | 1090 | 1156 | 1210 | 888 | 924 | 989 | 1063 | 1141 | 1224 | 1276 |
| 28 | 967 | 1013 | 1083 | 1160 | 1247 | 1323 | 1383 | 1014 | 1055 | 1129 | 1215 | 1305 | 1399 | 1458 |
| 29 | 1096 | 1150 | 1230 | 1319 | 1418 | 1505 | 1570 | 1149 | 1197 | 1281 | 1379 | 1482 | 1587 | 1654 |
| 30 | 1234 | 1296 | 1386 | 1489 | 1601 | 1699 | 1770 | 1293 | 1349 | 1442 | 1555 | 1672 | 1788 | 1863 |
| 31 | 1379 | 1451 | 1553 | 1670 | 1796 | 1907 | 1984 | 1445 | 1509 | 1613 | 1741 | 1874 | 2000 | 2085 |
| 32 | 1530 | 1614 | 1728 | 1861 | 2002 | 2127 | 2209 | 1605 | 1677 | 1793 | 1937 | 2085 | 2224 | 2319 |
| 33 | 1687 | 1783 | 1911 | 2060 | 2217 | 2358 | 2445 | 1770 | 1852 | 1980 | 2140 | 2306 | 2456 | 2562 |
| 34 | 1847 | 1957 | 2101 | 2268 | 2440 | 2598 | 2690 | 1941 | 2032 | 2174 | 2350 | 2534 | 2694 | 2814 |
| 35 | 2008 | 2135 | 2296 | 2481 | 2669 | 2846 | 2943 | 2114 | 2217 | 2372 | 2565 | 2767 | 2938 | 3072 |
| 36 | 2169 | 2314 | 2494 | 2698 | 2902 | 3099 | 3201 | 2290 | 2404 | 2574 | 2783 | 3002 | 3185 | 3334 |
| 37 | 2329 | 2493 | 2695 | 2917 | 3138 | 3357 | 3462 | 2466 | 2591 | 2777 | 3001 | 3238 | 3432 | 3598 |
| 38 | 2484 | 2670 | 2896 | 3136 | 3373 | 3616 | 3725 | 2641 | 2778 | 2981 | 3218 | 3472 | 3676 | 3863 |
| 39 | 2633 | 2843 | 3096 | 3354 | 3605 | 3875 | 3988 | 2813 | 2962 | 3183 | 3432 | 3701 | 3916 | 4125 |
| 40 | 2775 | 3010 | 3294 | 3567 | 3832 | 4131 | 4247 | 2981 | 3142 | 3382 | 3639 | 3923 | 4149 | 4383 |

Oddities in the printed tables (`measured` as printed; reading `inferred`): HL P2.5 falls
from 58 mm (wk 39) to 57 mm (wk 40) and FL P50 is 73 mm at both 39 and 40 wk — edge effects
of the polynomial smoothing at the end of the range, not shrinking bones. The ratio charts
FL/HC (Table 12, pdf p. 22) and FL/BPD (Table 13, pdf p. 23) are not transcribed here; FL/HC
P50 rises 0.56 (14 wk) → 0.70 (24 wk) → 0.73–0.74 (34–40 wk); FL/BPD P50 0.78 → 0.92 → 0.94
— the femur catches up with the head until ≈ 24 wk and then both grow in step (Tables 12–13;
reading `inferred`).

Quick-reference medians for the modeller (from the tables above; `measured`/EFW `modelled`):
GA 14 wk — BPD 27, HC 100, AC 81, FL 13, HL 14 mm, EFW 90 g · GA 20 — 47, 173, 150, 32, 31
mm, 330 g · GA 24 — 60, 222, 197, 43, 41 mm, 665 g · GA 28 — 72, 264, 240, 52, 48 mm, 1,189
g · GA 32 — 81, 296, 279, 61, 54 mm, 1,901 g · GA 36 — 89, 321, 317, 69, 61 mm, 2,745 g · GA
40 — 96, 342, 363, 73, 64 mm, 3,617 g. AC overtakes HC between 36 wk (317 < 321) and 37 wk
(328 > 326) (Tables 7–8).

### 2f. Birthweight (weighed), by sex — KIS Table 4, pdf p. 13 (`measured`; "completed gestational week")

| percentile | F 37 | F 38 | F 39 | F 40 | F 41 | F 42 | M 37 | M 38 | M 39 | M 40 | M 41 | M 42 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 5 | 1,968 | 2,315 | 2,575 | 2,748 | 2,835 | 2,834 | 2,062 | 2,451 | 2,723 | 2,880 | 2,921 | 2,845 |
| 25 | 2,493 | 2,698 | 2,891 | 3,072 | 3,241 | 3,398 | 2,705 | 2,890 | 3,061 | 3,218 | 3,362 | 3,491 |
| 50 | 2,786 | 2,990 | 3,173 | 3,336 | 3,479 | 3,601 | 2,919 | 3,153 | 3,354 | 3,519 | 3,650 | 3,747 |
| 75 | 2,951 | 3,217 | 3,443 | 3,631 | 3,779 | 3,888 | 3,143 | 3,387 | 3,608 | 3,806 | 3,982 | 4,134 |
| 90 | 3,181 | 3,451 | 3,682 | 3,871 | 4,021 | 4,130 | 3,450 | 3,666 | 3,871 | 4,067 | 4,253 | 4,428 |
| 95 | 3,238 | 3,593 | 3,867 | 4,060 | 4,171 | 4,200 | 3,584 | 3,813 | 4,036 | 4,251 | 4,459 | 4,659 |

Note (`inferred`): the weighed birthweight median at 40 wk (F 3,336 g, M 3,519 g) is ≈
100–230 g below the EFW median at 40 wk (F 3,567, M 3,639). The paper does not compare them;
EFW and birthweight are different quantities (formula vs scale) and the 40-week labels may
not mean the same interval. Do not mix the two series in one curve.

### 2g. Sex differences (KIS §Influence of Covariates — Fetal sex, pdf p. 14; Tables 14–15; Fig 2)

- Male fetuses larger by EFW; difference "smaller in the lower quantiles of the distribution
  (3.5%) and larger in the upper quantiles (4.5%)"; significant at 5 % for all percentiles
  (without country adjustment). `measured`/`modelled`.
- "at gestational week 37, the median EFW of female fetuses is 84 g lower than that of male
  fetuses" (2,917 vs 3,001 g, Tables 14–15). At 40 wk the medians are 3,567 vs 3,639 g (72
  g) and P95 4,247 vs 4,383 g (136 g) — arithmetic `inferred`.
- **No sex-specific tables for BPD, HC, AC, FL, HL** — only EFW and birthweight are split by
  sex.
- Births: 46.8 % female overall; ≈ 40 % female in Egypt, Germany and Norway (Table 3;
  §Perinatal Outcomes, pdf pp. 10, 12).

### 2h. Country differences (KIS §Country, pdf pp. 14–16; Figs 3–5; Table 3)

- Country was significant for every EFW percentile (5th–95th) in quantile regression with GA
  interaction, after adjusting for maternal age, parity, height, weight (or BMI) and fetal
  sex (S2–S3 Tables, not held). For the 5th percentile the Wald χ² values were: GA (linear)
  1,797, curvature 207, country 36 (9 df), fetal sex 29, maternal height 26, maternal age
  22, maternal weight negligible (pdf p. 14). `measured`.
- Examples read by the authors from Fig 4 "at the end of gestation": 5th percentile Norway
  3,200 g, overall 2,800 g, France 2,800 g, Egypt 2,700 g; 10th percentile Norway 3,400 g,
  India 2,700 g, global ≈ 3,100 g; "a fetus weighing 3,200 g would be below the 10th
  percentile for Norway but well above it for India" (pdf p. 16). Country differences grow
  to "several hundred grams towards the end of pregnancy", more at the 90th than at the 10th
  percentile (pdf p. 26). `measured`.
- Birthweight medians (Table 3, pdf p. 12): Norway 3,575 g; Germany 3,480; Denmark 3,462;
  France 3,370; Argentina 3,328; Brazil 3,290; D. R. Congo 3,170; Thailand 3,130; Egypt
  3,100; India 2,975. Median GA at birth from 270 d (India; text says 38 wk 4 d) to 283 d
  (Norway; 40 wk 3 d); country differences in birthweight remain significant after adjusting
  for GA at birth (p ≤ 0.0018) (pdf pp. 10, 13). `measured`.
- Maternal covariates (Abstract; pdf p. 17; without country adjustment): +2–3 % EFW per 10 y
  of maternal age and +1–2 % per 10 cm of height, mainly in the lower tail; +1.0–1.5 % per
  10 kg maternal weight, mainly in the upper tail; parous > nulliparous by 1–3 % in the
  lower quantiles (Abstract says 1–1.5 %; two figures for the same effect). `measured`.
- Distribution shape: Bowley asymmetry −0.016 at 15 wk, +0.111 at 40 wk — the spread widens
  upward late in pregnancy (pdf p. 14). `measured`.

### 2i. WHO against other charts (KIS Tables 16–17, pdf pp. 30–31; values `cited` from the named studies except the WHO rows)

| chart | EFW P10 at 20 / 24 / 28 / 32 / 36 wk (g) | EFW P90 at same (g) |
| --- | --- | --- |
| WHO (KIS) | 286 / 576 / 1,026 / 1,635 / 2,352 | 380 / 765 / 1,368 / 2,187 / 3,153 |
| Norway (Johnsen 2006) | 283 / 610 / 1,102 / 1,730 / 2,411 | 408 / 833 / 1,472 / 2,304 / 3,230 |
| US white (Buck Louis 2015) | 289 / 583 / 1,045 / 1,686 / 2,432 | 381 / 771 / 1,391 / 2,276 / 3,368 |
| US Asian (Buck Louis 2015) | 275 / 546 / 978 / 1,574 / 2,262 | 373 / 737 / 1,318 / 2,129 / 3,111 |
| D. R. Congo (Landis 2009) | 288 / 576 / 1,023 / 1,624 / 2,310 | 345 / 700 / 1,277 / 2,083 / 3,032 |

AC P10 / P90 at 36 wk (mm): WHO 294 / 340; Intergrowth-21st 291 / 335; UK (Chitty 1994) 283
/ 330; Norway 299 / 346 (Table 17). Note: the WHO row in Table 16 at 20 wk P10 is 286 g,
matching Table 11 (P10 at 20 = 286).

## 3. Linde et al. 2018 — cord length, knots, entanglement in Norway 1999–2013 (LIN)

Register `morphological` (length) and `epidemiological` (frequencies, associations). Medical
Birth Registry of Norway (MBRN). This is the reference-range paper that note 21 (Ebbing
2025, EBB) could not see.

### 3a. Who, how, by whom

| item | value | locator | warrant |
| --- | --- | --- | --- |
| population | all singleton births in Norway 1999–2013, n = 856,300; GA ">21 weeks and <45 weeks" (Methods) — the Abstract says ">22weeks<45 weeks" | Abstract; §Methods, pdf pp. 1–2 | `measured`; the two GA limits differ |
| who measured | "The attending midwife or physician performed the examinations of the neonate, placenta, membranes and cord, and entered the requested information into a registration form shortly after delivery" | §Methods, pdf p. 2 | stated |
| how | "The length of the umbilical cord was measured in centimetres" — instrument not stated here (EBB 2025 says disposable tape, note 21) | §Methods, pdf p. 2 | stated |
| tick boxes since 1999 | "normal, marginal, velamentous, vessel anomalies, entanglement (around the neck or other body parts) and cord knot" | §Methods, pdf p. 2 | stated |
| n for percentiles | cord lengths 1–290 cm accepted: n = 797,096 | §Methods, pdf p. 3 | `measured` |
| GA | "based on ultrasound dating in the first half of pregnancy when available (in 97.0% of the cases) or the mother's last menstrual period" — weeks are GA, ultrasound-dated | §Methods, pdf p. 3 | stated |
| percentiles | empirical, by GA week, sex and parity (0, 1+); below 29 wk sex and parity had no significant effect, so percentiles are sex- and parity-specific only "for gestational age above 28 weeks"; Kernel-smoothed (SigmaPlot 13) | §Statistics, pdf p. 4 | stated |
| short / long | **short = < 10th percentile; long = > 90th percentile** (GA-, sex- and parity-specific) | Abstract; §Methods, pdf pp. 1, 3 | definition |
| cut-off in cm | **not printed** in text or tables; only via Fig 3 and S1 Table (not held) | — | gap |
| validity | the authors' own validation of midwives' placenta and cord recording "suggest these data are valid" (ref. 16) | §Discussion, pdf p. 16 | `cited` |
| bias stated | at caesarean the cord may be clamped by the surgeon and cut by the midwife, so "a small part of the cord may be lost to measure" — a possible bias toward shorter cords at caesarean; separate analyses did not differ | §Discussion, pdf p. 16 | stated |

### 3b. Cord length by gestational week and sex — read off LIN Fig 3 (pdf p. 11)

**Values below are my readings of a plotted figure (± ≈ 2 cm), not the paper's tabulated
numbers** (those are in S1 Table, not held). The plot shows smoothed P10, P50, P90 for boys
and girls. Warrant: `measured` (registry), values `inferred` by reading the figure. GA by
ultrasound.

| GA at birth (wk) | P10 (cm) | P50 (cm) | P90 (cm) |
| --- | --- | --- | --- |
| 17 (both sexes, one line) | ≈ 12 | ≈ 24 | ≈ 41 |
| 22 (both) | ≈ 19 | ≈ 32 | ≈ 49 |
| 27 (both; sexes start to part) | ≈ 27 | ≈ 40 | ≈ 57 |
| 33 boys / girls | ≈ 36 / 35 | ≈ 49 / 48 | ≈ 68 / 66 |
| 40 boys / girls | ≈ 46–47 / 44–45 | ≈ 60–61 / 58–59 | ≈ 80 / 77 |
| 41–42 (end of curves) boys / girls | ≈ 49 / 47 | ≈ 63–64 / 61–62 | ≈ 83 / 80 |

- Shape: straight lines; "The cord length at birth increases linearly through gestation, and
  continues to increase also beyond 40 weeks" (§Discussion, pdf p. 14). Slope read from the
  plot ≈ 1.6 cm per week before 27 wk; after 27 wk ≈ 1.5 (boys) and ≈ 1.4 (girls) cm/week
  (`inferred`).
- Sex: "sex differences in cord length are evident after 27 weeks, that boys have longer
  cords than girls" (§Discussion, pdf p. 14); the Results say significant "after gestational
  week 28" (pdf p. 4). Girls' OR for a long cord 0.73 (0.72–0.74), for a short cord 1.38
  (1.36–1.40) (Table 2, pdf p. 7). `measured`.
- **The x-axis of Fig 3 starts at 17 wk although the population starts at > 21 or > 22 wk.**
  The paper does not explain the curve segment from 17 to 21 wk; it may be extrapolated by
  the smoothing (`inferred`). Do not use LIN as a measured cord length before 22 wk.
- **What the curve means**: length of the cord of babies **born** at that week. The authors
  warn: "these reference ranges are based on cord length in born individuals and they may
  not be representative for those still in utero" (§Discussion, pdf p. 17). Preterm births
  are a selected group; for an in-utero growth curve this is the best available here but is
  `inferred` as such.
- Note: LIN's Discussion says the Norwegian ranges "do not differ significantly" from the
  Finnish hospital study of Georgiadis et al. 2014 (ref. 10, `cited`, not held) (pdf p. 14).

### 3c. Knots and entanglement — frequencies (LIN Table 1, pdf pp. 5–6; §Results, pdf pp. 9–14; `measured`)

| item | value | n | locator |
| --- | --- | --- | --- |
| entanglement at birth (neck **or** other body part; not distinguished) | 20.67 % | 176,957 / 856,300 | Table 1; "20.7%" §Results pdf p. 9 |
| — by GA at birth 22–27 / 28–36 / 37–41 / 42+ wk | 6.99 / 14.87 / 20.89 / 22.92 % | 232/3,320 · 6,463/43,459 · 157,056/751,904 · 13,206/57,617 | Table 1, pdf p. 6 |
| — boys / girls | 21.71 / 19.57 % | 95,408 / 81,543 | Table 1 |
| neck vs body, number of loops | **not recorded**: "lacking information on number of loops and of which body parts the cord was entangled" | — | §Discussion, pdf p. 16 |
| true knot | 1.32 % | 11,271 / 856,300 | Table 1; §Results pdf p. 11 |
| — boys / girls | 1.57 / 1.05 % | 6,907 / 4,364 | Table 1 |
| — by GA | no significant variation with GA (1.18–1.50 %) | — | Table 1; pdf p. 11 |
| knot + entanglement | 0.43 % | 3,698 | pdf p. 14 |
| marginal / velamentous insertion | 46,021 / 12,064 of 797,064 with length (≈ 5.8 % / 1.5 %) | — | Table 1 (percentages `inferred`) |
| trend | knots 1.49 % (1999–2003) → 1.13 % (2009–2013); entanglement 22.78 % → 19.98 % | — | Table 1 (two rows labelled "2009–2013" — the first must be 2004–2008; typo in the table) |

The authors add: "A fetus may entangle or untangle during the rotational movements during
delivery" and cite a study in which entanglement was less common at caesarean than at
vaginal birth (ref. 17) (pdf p. 16). So these are counts **at birth**, not in the womb
(`inferred` caution).

### 3d. Associations (brief; ORs with 95 % CI; associations only)

| exposure → outcome | OR (95 % CI) | locator |
| --- | --- | --- |
| long cord → knot | 8.42 (8.10–8.76) | pdf p. 11 |
| short cord → knot | aOR 0.11 (0.09–0.13) | pdf p. 11 |
| long cord → entanglement (per GA stratum) | 2.9–3.1 | pdf p. 9 |
| long cord → intrauterine death | 2.21 (2.01–2.44) | Table 4, pdf p. 12 |
| long cord → perinatal death | 1.83 (1.67–2.00) | Table 4 |
| short cord → major malformation | 1.40 (1.35–1.44) | Table 3, pdf p. 8 |
| short cord → breech | 1.74 (1.68–1.80) | Table 3 |
| short cord → intrauterine death | 1.37 (1.22–1.53); preterm only aOR 1.85 (1.60–2.14) | Table 3; pdf p. 6 |
| knot → perinatal death, term | 4.32 (3.50–5.35) | Table 6, pdf p. 15 |
| knot → intrauterine death, term | 5.19 (4.15–6.49) | Table 6 |
| knot + entanglement → perinatal death, 37–41 wk | aOR 9.77 (7.57–12.60) | pdf p. 14 |
| entanglement → intrauterine death, term | 1.94 (1.73–2.18) | Table 5, pdf p. 13 |
| entanglement → breech | 0.34 (0.33–0.36) | Table 5 |
| parity 0 → 2 → long cord | 1.59 (1.55–1.62) (dose-response to 3+) | Table 2, pdf p. 7 |
| maternal BMI > 30 → long cord | 2.36 (2.12–2.63) | Table 2 |
| pre-gestational diabetes → long cord | 1.76 (1.63–1.90) | Table 2 |
| placenta > P90 → long cord | 2.49 (2.44–2.54) | Table 2 |
| recurrence in next pregnancy: long / short / knot / entanglement | 2.53 (2.42–2.64) / 2.39 (2.29–2.49) / 2.64 (2.29–3.06) / 4.61 (4.50–4.72) | pdf p. 14 |

Absolute risks are small: perinatal death 0.20 % term births without knot vs 0.86 % with
knot (Table 6). The "stretch hypothesis" (fetal activity lengthens the cord) is `cited`
(ref. 29) and called "disputed" (ref. 9) by the authors; breech's lower rate of long cords
is offered as support (pdf pp. 17–18) — `inferred`, not shown.

## 4. Jarvis 2016/2017 — how many embryos die between fertilisation and birth (JAR)

Register `epidemiological`. A review and re-analysis, not a new cohort. Time convention: JAR
uses both; his glossary (Box 1, pdf p. 4) defines gestational pregnancy from LMP (≈ 40 wk)
and developmental pregnancy from fertilisation (≈ 38 wk); "4 weeks' gestation (i.e., approx.
2 weeks' post-fertilisation)" (pdf p. 7). Implantation "approximately 6–7 days after
fertilisation"; the missed period ≈ 14 days after ovulation/ fertilisation (Fig 1 caption,
pdf p. 5).

### 4a. His framework (pdf p. 3; `modelled` as a definition)

Per cycle: π_SOC (sperm meets egg) × π_FERT (fertilisation) × π_HCG (implants, hCG rises) ×
π_CLIN (reaches clinical recognition) × π_LB (clinical pregnancy to live birth). Loss before
implantation = 1 − π_HCG; before clinical recognition = 1 − π_HCG·π_CLIN. The key unknowns
are π_SOC and π_FERT: no one has measured natural fertilisation efficiency, so
pre-implantation loss cannot be computed directly.

### 4b. Stage by stage — his best-supported ranges

| stage (PF time) | JAR's estimate | basis | locator | warrant |
| --- | --- | --- | --- | --- |
| fertilisation → implantation (week 1) | **10–40 %** of embryos lost ("plausible range … in normally fertile women"); "remains quantitatively undefined"; with natural-cycle IVF fertilisation (70.9 %, 443/625, 7 studies) as a stand-in, ≈ 25 % | re-analysis (his ref. 39, not held) of three daily-urine-hCG cohorts: Wilcox 1988, Zinaman 1996, Wang 2003, assuming fertilisation and implantation each ≤ 90 % efficient and π_SOC ≈ 0.80 ("speculative") | pdf pp. 10, 14, 15 | `modelled` from `cited` data |
| implantation (hCG detectable) → clinical recognition | **≈ 10–25 %** ("losses between implantation and clinical recognition are approximately 10–25%"); "approximately 20%" in hCG studies from Wilcox 1988 on | 13 hCG studies (Table 3); earlier studies (1980–87) ranged 0–58.3 %, blamed on poor assays and design | pdf pp. 8–10, 15 | `cited` (pooled by JAR) |
| clinical pregnancy → birth | **≈ 10–20 %** ("Estimates for clinical pregnancy loss are approximately 10–20%"); hCG studies 8.3–21.2 %; Leridon's life tables: 12.5–23.7 % of pregnancies ongoing at 4 wk GA (≈ 2 wk PF) | Figs 3–4; Leridon 1977 Table 4.3 (cited) | pdf pp. 7–8, 15 | `cited` |
| implantation (hCG+) → live birth | **≈ one third**; 8 studies from 1988: e.g. Wilcox 31.3 %, Zinaman 31.3 %, Wang 35.7 %, Mumford 2016 23.9 % (Table 3); a further study 98/301 = 32.6 % | Table 3 | pdf pp. 9–10, 15 | `cited` |
| fertilisation → birth (total) | **≈ 40–60 %**; "consistent with Kline's estimate of 50%" and narrower than Edwards's 25–70 % | ref. 39 re-analysis | pdf pp. 10, 15 | `modelled` |
| what he rejects | "estimates of 90%, 85%, 80%, 78%, 76% and 70% total loss are excessive and not supported by available data" | — | pdf p. 15 (also Abstract) | stated |

Individual variation: fertile and sub-fertile sub-cohorts exist in the hCG studies
(sub-fertile 28.1 % Wilcox, 22.8 % Zinaman, 6.0 % Wang); "human fertility is as numerically
heterogeneous as it could possibly be" (pdf pp. 10, 14). The 40–60 % "will vary
substantially between individual women" (Abstract).

### 4c. Sources he takes apart

1. **Roberts & Lowe 1975, *Lancet* ("Where have all the conceptions gone?") — the 78 %.**
   England and Wales 1971, married women 20–29; census numbers combined with six guessed
   values (coital frequency 2/week, 25 % unprotected, 28-day cycle, 2-day fertile window, 50
   % fertilisation, 1/14 of acts in the fertile window). Changing four guesses by 25 % gives
   22 % or 92 %; with 20 % CV noise the 95 % range is 37–90 % (Table 1, Fig 2, pdf pp. 5–7).
   Verdict: "no practical quantitative value" and "should cease to be used as an
   authoritative source" (pdf pp. 6, 13). `modelled` (his sensitivity analysis).
2. **Leridon 1977 life table — the 63 %.** Built from French & Bierman 1962 (Kauai Pregnancy
   Study, 3,197 pregnancies; only 19 % enrolled at 4–7 wk) and, for the first two weeks,
   Hertig 1967. Per 100 ova exposed: 16 not fertilised, 15 die in week 1, 27 in week 2, 31
   live births → 50 % (42/84) embryo loss in the first two weeks, 63 % (53/84) total (pdf p.
   8). Leridon's own early-loss interpolation was "risky": moving 2 losses changes the 4–7
   wk loss from 15.0 % to 10.9 % or 19.1 % (Table 2, pdf p. 8). Its first two weeks stand or
   fall with Hertig.
3. **Hertig & Rock (the "Boston Egg Hunt", from 1938) — the 30 % pre-implantation loss and
   84 % fertilisation.** 210 married women of proven fertility (211 in one publication)
   undergoing "medically essential" gynaecological surgery; 107 judged optimal (ovulation
   shown, coitus within 24 h of estimated ovulation, no interfering pathology); 34 embryos
   up to 17 days; 24 normal, 10 abnormal — or 21/13 in three publications (C-8299, C-8000,
   C-8290 reclassified) (pdf p. 11). Hertig's analysis rests on 15 normal + 6 abnormal
   implanted embryos in 36 women from cycle day 25 onward and 4/8 abnormal pre-implantation
   embryos; from these he derived 16 % unfertilised, 42 % "sterility" (death after
   fertilisation), 42 % "fertility" (Hertig 1967, Fig 9) (Table 4, pdf pp. 11–12). JAR's
   objections (pdf pp. 12–13):
   - cross-sectional observations, longitudinal inferences;
   - detection rates are inconsistent (11.1 % at cycle days 16–17, 46.7 % at 18–19, 10.6 %
     at 20–24, 58.3 % at ≥ 25), and 58 % hCG-positive at ≥ day 25 is about double modern hCG
     studies — that subset is not representative;
   - the 47 cases at cycle days 20–24 (44 % of the data, 5 normal embryos) are left out of
     the analysis;
   - had 3/8 rather than 4/8 been abnormal, pre-implantation loss would be 13 % not 30 %;
     5/8 would give a 111 % fertilisation rate;
   - bootstrap (500 resamples): fertility 42 % [26 %, 59 %]; post-fertilisation loss 42 %
     [5 %, 182 %]; non-fertilisation 16 % [−127 %, 61 %]; pre-implantation survival 69 % [27
     %, 128 %]; implantation-to-week-2 survival 71 % [50 %, 91 %] (pdf p. 12; Table 5, pdf
     p. 13). Pre-implantation loss 30 % with CI [−28 %, 73 %] (pdf p. 15). "Hertig's data
     and flawed analysis cannot be regarded as a reliable quantitative foundation" (pdf p.
     13).
   - The women: proven fertility but needing surgery, "suggests that the women may have had
     sub-optimal reproductive function" (pdf p. 12).
4. **Boklage 1990 — the 73 %** ("at least 73% of natural single conceptions have no real
   chance of surviving 6 weeks"). The 73 % is a coefficient of a two-exponential survival
   model normalised to 0.287 at 21 days, a value derived from Barrett & Marshall 1969, which
   is a clinical fecundability after coitus on one day, not an embryo survival;
   fecundabilities treated as survivals; Wilcox 1985 data counted twice (pdf pp. 10–11). "Of
   doubtful validity".
5. **Macklon et al. 2002 "black box" — the 70 % / "pregnancy loss iceberg"** (30 %
   implantation failure, 30 % early loss, 10 % clinical miscarriage, 30 % live births): "a
   direct, unedited reproduction" of Chard 1991; misrepresents Wilcox (early loss 21.7 %,
   not the implied 43 %; clinical loss implied 25 %; loss of hCG+ embryos implied 57 % vs 31
   % in Wilcox and Zinaman) (pdf p. 15). Cited 212 times by April 2017.
6. **IVF and lavage data.** Not used for natural rates: culture, selection and handling
   change the stages; aneuploidy found in IVF embryos (e.g. "only 9% of IVF embryos have a
   normal karyotype in all their cells", cited) may be partly artefact of the procedures
   (pdf pp. 13–15). Uterine lavage after donor insemination (1980s): 31/88 eggs or embryos
   recovered — too many unresolved variables (pdf pp. 13–14).

### 4d. The opposing view in the peer review (JAR pdf pp. 20–26; read in part)

Orzack & Zuckerman ("approved with reservations") argue that JAR's 40–60 % is itself
"consistent with many of the previous estimates", that ART embryo data should not be
dismissed, and cite Orzack et al. 2015: 84,881 of 139,704 IVF/ART embryos with at least one
aneuploid chromosome, "implied percentage of fetal wastage (60.8%)" (pdf pp. 21, 25–26).
`cited`; JAR's reply (Author Response, from pdf p. 30) not read.

### 4e. What this gives the atlas (`inferred`)

- Defensible statement: of embryos formed at fertilisation, roughly half (40–60 %) are not
  born; about one in three that begin to implant are lost, most before the missed period or
  in the first weeks after it; 10–20 % of clinically recognised pregnancies end in
  miscarriage. The first week cannot be quantified from data — "10–40 %" is a modelled
  bracket.
- Not defensible: 70 %, 75 %, 78 %, 80 %+, any single "true" number for week 1, or any
  figure attributed to Hertig as a measured loss rate.

## 5. Domingo-Muelas et al. 2023 — live imaging of human embryos with DNA and actin dyes (DOM)

Register `morphological` (cell behaviour in 3D), mostly `measured` in vitro. **All human
material: surplus IVF embryos, previously vitrified, thawed and cultured; nothing in vivo.**
Much of the paper is mouse; the rows below mark which species. Ages: no
day-post-fertilisation is given for the human embryos; they are staged by morphology
(cleavage, morula, blastocyst, expanded, hatching).

### 5a. What was imaged and how

| item | value | locator | warrant |
| --- | --- | --- | --- |
| human embryos | "Discarded human blastocysts were donated for research"; de-identified; "previously vitrified embryos were thawed", cultured 1 h in CSC + HSA at 37 °C, 7 % CO2, 6 % O2; left 1–2 h to re-expand before staining | §STAR Methods — Human embryo work; Live embryo imaging | stated |
| cleavage-stage human embryos | used for cell-cycle and compaction analyses (N = 3 each) although Methods name only blastocysts; the Limitations say human cleavage-stage embryos "have become especially difficult to obtain" since blastocyst freezing became standard in 2013 | §Results (Cellular and morphogenetic processes…); Fig 2 legend; §Limitations | stated; source of the cleavage embryos not stated |
| total n human embryos | **not stated as one number**; per experiment N = 2–7 (e.g. compaction N = 3; blastocyst cell cycle N = 3; lagging chromosomes N = 5; nuclear flattening N = 3; DNA shedding events 11 in 3 embryos; biopsy N = 6 per group; keratin N = 3) | figure legends 2–6, S3–S7 | `measured` |
| labels | live dyes, no injection: SPY650-DNA or SPY555-DNA (DNA, 1:1,000), SPY555-actin or SPY650-FastAct (F-actin, 1:2,000), CellEvent caspase-3/7 (mouse); stained 1 h at 8–16-cell, 2 h at morula/early blastocyst; imaged in 1:5,000–10,000 dye | §Live embryo imaging | stated |
| dye safety | tested in **mouse**: same cell-cycle length (N = 18 per group), same blastocyst rate, same birth rate after transfer to foster mothers | §Results (Bypassing…); Fig 1B–C, S1C–D | `measured` (mouse) |
| zona effect (human) | SPY555-actin needs 1–2 h to reach human cell membranes; some dye is held in the human zona; staining improves "as the zona pellucida thins down with blastocyst development" | §Results; Fig S4A | `measured` |
| microscope (human) | Nikon A1RHD25 point-scanning confocal (Nikon BioImaging Lab, Cambridge MA); mouse on Leica SP8, 40× 1.1 NA water objective | §Live embryo imaging | stated |
| sampling | confocal 3D stacks every 5–15 min for 20–40 h (Methods); "imaging windows ranging in the order of 12 to 24 hours to minimize photodamage" (Limitations); 5–10 min in mouse (Results) | §Live embryo imaging; §Limitations | stated (three statements) |
| analysis | Imaris 9.7 manual surface segmentation of cells and nuclei; mean ± values in text, but legends say "Graphs show median with interquartile range"; ± not defined (SD or SEM) | §Quantification…; legends | stated / gap |

### 5b. What was measured in human embryos (`measured`, in vitro)

| quantity | value | n | locator |
| --- | --- | --- | --- |
| interphase, cleavage stage (16–32-cell) | 16.1 ± 0.9 h (mouse 12.7 ± 0.4 h; human 27 ± 4 % longer) | 3 human embryos, 16 cells | §Results; Fig 2B |
| mitosis duration | "similar to mouse" (value only in Fig 2B, not seen); ± 10 min resolution | 12 cells | Fig 2B; §Cell cycle measurements |
| compaction | begins at the 12- to 14-cell stage and takes 6–10 h; asynchronous; cell–cell contact and apical angle rise, sphericity falls; "an inner cell becomes completely enclosed by its neighbors during the compaction process" | 3 embryos; 11 → 77 cells tracked over 0–14 h | §Results; Fig 2C–F |
| inner cells before compaction | at the 16-cell stage, before compaction completes, human embryos "must contain 2–3 inner cells" (Fig S3C); an inner cell seen in brightfield at 16-cell "before the initiation of compaction" (Fig S3A); geometric argument: Newton/kissing number 12 — at 12 cells at least one cell must be inside | — | Fig S3A–C; §Results |
| inner cells stay inside | "inner cells retain their inner position and do not return to an outer location" | — | §Results; Fig S3F |
| divisions | outer–outer and inner–outer divisions both seen during compaction; human nuclei stay near the cleavage furrow and do not "bounce" to the apical pole (mouse does) | 3 embryos, 32 cells (telophase) | Fig 2G–H, 2J |
| apical F-actin | enriched at the apical pole but no ring structures (mouse: rings) | live 3 + fixed 2 morulae | Fig 2I |
| blastocyst tethers | long F-actin "tethers traversing the entire blastocoel", from mural trophectoderm to the ICM region; form during cavitation; more frequent and longer in human than mouse (length normalised to embryo diameter — absolute µm not given) | 3 human, 7 mouse | §Results; Fig 3B, S4D–E |
| interphase, blastocyst | trophectoderm 15.4 ± 0.5 h; ICM 15.8 ± 0.7 h (mouse 13.0 and 12.0 h) | 3 human embryos; 8 + 8 cells | Fig 4C |
| divisions vs collapse | trophectoderm mitoses not synchronised and not linked to blastocoel collapse; the layer stays cohesive while cells divide | 5 collapse events in 2 human embryos | Fig 4D–F |
| lagging chromosomes | 3.8 ± 2.6 % of tracked divisions; each forms a micronucleus, still visible hours later | 5 human embryos | Fig 4G–H, S4H |
| trophectoderm nuclei in expansion | flatten from spherical to ellipsoid as the cavity expands ("rising intracavitary pressure") | 3 embryos, 27/26 cells | Fig 5A |
| ICM nuclei | no significant shape change during expansion | 3 embryos, 16/19 cells | Fig S5H |
| nuclear budding / DNA shedding | buds form on trophectoderm nuclei and pinch off into the cytoplasm ("cytDNA"), only in **expanded** blastocysts, not during cavitation; over 15 h, 2–5 per blastocyst = 2.9 ± 0.3 % of trophectoderm cells; per time point 1.3 ± 0.2 %; nuclear volume falls after a loss | 3 embryos; 11 events | §Results; Fig 5B–D |
| fate | cells with cytDNA can divide; cytDNA is inherited by one daughter, not re-captured | — | Fig 5B; Video S5 |
| keratin cage | a peri-nuclear keratin-8 network appears from early cavitation and cages trophectoderm nuclei in expanded blastocysts; cells with buds have less peri-nuclear K8 | 3 human (33 + 7 cells) | Fig 5J, S5I |
| hatching | "Selected frames of a live human embryo undergoing hatching" — images only | 1 embryo shown | Fig 3C |

**What DOM does not give for humans** (`inferred` from a full read of text and legends):
total cell number of the blastocysts imaged (the Introduction cites "100–200 cells"
generally; biopsy analysis included only blastocysts with > 50 trophectoderm nuclei); any
diameter, volume or cell size in µm (volumes are given as ratios; tether lengths
normalised); ICM cell number ("markedly lower than trophectoderm"); hatching time, where the
zona opens, or cells lost at hatching; blastocyst expansion rate in µm/h. The
blastocoel-to-embryo volume ratio is used as an expansion proxy but no values appear in the
text.

Mouse-only facts on hatching (`measured`, mouse; do not transfer): trophectoderm cells
breach the zona "at the stage of maximal blastocoel expansion"; once outside, nuclei become
rounder (sphericity, 5 embryos, 50 + 50 nuclei) and budding is not higher in the hatched
part (Fig S7A–E). Buds are also found in mouse blastocysts flushed from the uterus at 4
d.p.c. and fixed at once (35 embryos), so in mouse the budding is not a culture artefact
(Fig 5E) — **no in-vivo control exists for human**.

### 5c. Caused by the laboratory procedure, not normal

- **Trophectoderm biopsy** (the step used for genetic testing, PGT-A): a laser opening in
  the zona "away from the inner cell mass", cells allowed to herniate, then suction,
  traction and laser pulses (§STAR Methods — Trophectoderm biopsy). In human blastocysts
  nuclear budding rose from 0.70 % to 6.0 % of trophectoderm cells (N = 6 per group, P =
  0.0022), evenly in mural and polar trophectoderm (Fig 6F–G, S7J–K). In mouse 1.65 % → 3.95
  %; buds near the pipette point toward it (Fig 6, S7G–I). `measured`. The hole in the zona
  in such embryos is made by laser, so any "hatching site" in biopsied or laser-assisted
  embryos is artificial (`inferred`).
- Freezing–thawing (all human embryos), culture medium, dyes and laser light: in human, no
  comparison with unmanipulated embryos (the dye controls are mouse). Ouabain experiments
  (cavity expansion blocked → fewer buds) are mouse only (Fig 5I).
- Authors' reading (`inferred`): DNA shedding under the mechanical stress of expansion
  "could represent an additional process accounting for mosaic aneuploidy"; they note it
  affects < 5 % of cells, while PGT calls an embryo mosaic at 20–80 % aneuploid cells
  (§Discussion).

### 5d. For the modeller (`inferred`)

The human blastocyst in this paper: an outer epithelium whose nuclei flatten as the cavity
swells, caged by keratin; thread-like actin tethers crossing the cavity from the far wall to
the inner cell cluster; divisions every ≈ 15–16 h in both layers, unsynchronised, with the
sheet staying closed; occasional collapses of the cavity unrelated to division. A few outer
cells (≈ 1–3 %) bud off small DNA fragments while the cavity is fully expanded.

## 6. Lu et al. 2016 — fetal movements at 11–14 weeks, real-time 3D (xPlane) ultrasound (LU)

Register `physiological` (motor behaviour), `measured`. Chengdu, China.

### 6a. Design and week convention

| item | value | locator |
| --- | --- | --- |
| who | 50 healthy women, singleton, aged 22–43 (mean 28.96 ± 4.15); July 2014 – February 2015; routine scan at "11 to 14 weeks of gestation"; CRL 45–84 mm (mean 64.7 ± 10.6); NT 1.59 ± 0.38 mm; all later delivered at term with normal Apgar (exclusion otherwise) | §Patients; §Results — Participants |
| week convention | "weeks of gestation", **not defined** (LMP or CRL dating not stated); mean GA 12.83 ± 0.82 (range 11–14). CRL 45–84 mm is the usual nuchal-translucency window ≈ 11+0 to 13+6 wk GA (`inferred`, not stated). So **GA ≈ PF 9–12 wk** (`inferred`) |  §Results — Participants |
| method | one operator; Philips iU Elite, X6-1 matrix probe; live xPlane = two simultaneous real-time planes: midsagittal of the whole fetus + axial through upper thorax and arms; probe moved to parasagittal planes; frame rate up to 19 Hz; MI 0.4, TIB 0.1 | §Methods; §Discussion |
| observation | **10 minutes per fetus** (chosen by ALARA), videotaped, scored off-line by one observer; no intra- or inter-observer agreement | §Methods; §Discussion (limitations) |
| definitions | after de Vries, Visser & Prechtl 1985 and Kurjak 2006 (cited); Table 1 | Table 1 |

### 6b. Counts per 10 minutes (LU Table 2; n = 50 fetuses; `measured`)

| movement (LU definition, abridged) | fetuses showing it | incidence | range per 10 min | median (IQR) per 10 min |
| --- | --- | --- | --- | --- |
| general movements (whole body, variable speed, "a few seconds to about a minute") | 50 | 100 % | 1–7 | 5 (3–6) |
| startle (quick, limbs → neck and trunk, "about one second") | 42 | 84 % | 0–34 | 5 (1.75–11.5) |
| stretching (slow forceful back extension, head retroflexion, arms up) | 20 | 40 % | 0–5 | 0 (0–1) |
| isolated arm movement | 34 | 68 % | 0–4 | 1 (0–2) |
| isolated leg movement | 10 | 20 % | 0–4 | 0 (0–0) |
| hiccup | 11 | 22 % | 0–2 | 0 (0–0) |
| breathing (paradoxical: thorax moves in with each diaphragm contraction) | 18 | 36 % | 0–4 | 0 (0–0) |
| jaw opening | 9 | 18 % | 0–3 | 0 (0–1) |
| isolated head retroflexion | 5 | 10 % | 0–2 | 0 (0–0) |
| isolated head anteflexion | 7 | 14 % | 0–5 | 0 (0–0) |

- GM and startle each more frequent than isolated arm movements (Z = 5.875 and 5.302, P <
  0.001); GM vs startle not different (§Results).
- Only GM frequency rose with GA across 11–14 wk: r = 0.360, P = 0.010; regression y =
  −4.913 + 0.732·x (x = GA in weeks; Fig 5). The other nine showed no significant trend
  (§Correlation…).
- Text error: the Results give startle "range 1.75-11.5", repeating the IQR; Table 2 says
  0–34. Use the table.
- A correction notice exists (*Croat Med J* 58(1) (2017) 84, PMC5346891) — linked in the XML
  front matter; **its content is not in the file and was not read**.
- Per-hour figures are not given; multiplying by 6 (e.g. GM ≈ 30/h) would ignore
  rest–activity cycles (`inferred` caution).
- Authors' own limits: two planes cannot show every body part, so subtle movements (legs
  especially; the secondary plane is through the arms) may be missed; one sonologist; 11–14
  wk only; no comparison group.

### 6c. Against note 14 (Piontelli 2010, PIO10; both use gestational weeks from LMP — PIO10 states it, LU does not)

| movement | LU (11–14 wk, 10 min, n = 50) | note 14 (PIO10, 1-h sessions, 30 per week) | verdict |
| --- | --- | --- | --- |
| general movements | in every fetus; median 5 per 10 min; frequency **rises** with GA from 11 to 14 wk | start 7–8 wk, "peak 10–11, decline to 15" | **disagreement in trend** across 11–14 wk; the measures may differ (LU counts episodes in 10 min; note 14 does not record what PIO10's "peak" counts) — unresolved |
| startle | 84 %, median 5 per 10 min, range to 34 | rise 10–13, peak 13, fall 13–14; whole-body jerk ≈ 1 s; up to 13 wk each GM preceded by a startle | agreement (frequent at 11–14; 1 s); LU's equal GM and startle medians fit PIO10's startle–GM coupling but LU did not test coupling |
| isolated limb movements | arm 68 %, median 1; leg 20 %, median 0 — GM ≫ isolated arm at mean 12.8 wk | localized movements first ≈ 10 wk, rare to 12, outnumber GMs from 13–14 (crossover 13) | **partial disagreement**: LU sees no crossover by 14 wk; LU's planes favour arms and miss legs (their limitation) |
| hiccup | 22 %, max 2 per 10 min | start 9 wk, "conspicuous to 12, peak 11"; bouts up to 60/min | **tension**: LU incidence low for a claimed peak period; a 10-min window can miss bouts (`inferred`) |
| breathing | 36 %; paradoxical by definition | sporadic from 10 wk, paradoxical, steep rise from 11–12 | agreement |
| stretching | 40 % | spine stretches "important from the start"; stretch as part of yawn only 24–25 | agreement (present at 11–14) |
| jaw opening | 18 % | mouth opening in swallowing sequences from 11–12; yawns not before 15 | compatible; LU does not separate yawns (none listed) |
| head retroflexion / anteflexion (isolated) | 10 % / 14 % | not in note 14's table | new to the corpus (cited from de Vries 1985 as categories) |
| method | 3D matrix-probe live xPlane, 19 Hz | real-time 2D method of record; 4D criticised for limits | LU argues 4D is poor for hiccups, breathing and jaw opening, agreeing with PIO10's preference for real-time imaging |

## 7. Magann et al. 2021 — amniotic fluid volume, "eight lessons" (MAG)

Register `physiological`. A short narrative review of the authors' own 30 years of work,
eight "lessons", each summarising one or a few studies. **It contains no week-by-week fluid
volumes in its text.**

### 7a. Volume by week — not in this paper

- The normal-volume curve is shown only as Figure 1, "Normal amniotic fluid volume across
  gestation using quantile regression" (Lesson 2) — an image (`IJWH-13-773-g0001.jpg`) not
  in the XML; **not seen**.
- The underlying sources are only named, with no numbers repeated: Brace & Wolf 1989 (*Am J
  Obstet Gynecol* 161:382–8, ref. 10) and Magann et al. 1997 (*Obstet Gynecol* 90:524–8,
  ref. 11) for dye-dilution or directly measured volumes in normal pregnancies; Ounpraseuth
  et al. 2017 (*J Obstet Gynaecol Res* 43:1122–31, ref. 12) for the quantile-regression
  curve over "1190 normal amniotic fluid volumes" (from the reference title). None of these
  is held. **No volume in mL by week can be cited from MAG.**
- Definition used: abnormal = below the 5th or above the 95th percentile of actual volume
  for gestational age (Lesson 2). Week convention: not stated anywhere in MAG.

### 7b. The only measured volumes in MAG (`cited` from the authors' own studies)

| item | value | n | locator |
| --- | --- | --- | --- |
| dye dilution vs volume collected at caesarean | r = 0.99, p < 0.001 (both valid measures of actual volume) | not given | Lesson 1 (ref. 9, Magann 2002) |
| actual volume before maternal IV hydration | median 450 mL (range 250–953; printed "953 m") | 17 women at elective caesarean "with uncertain fetal maturity status", maturity tests mature; GA not given | Lesson 5 (ref. 15, Magann 2003) |
| after 1,000 mL balanced salt solution IV, 30 min before caesarean | median increase 188 mL (95 % CI 60–254), P < 0.001; AFI median 8.6 (5.8–17.8) rose by 1.7 cm (1.1–3.0) | 17 | Lesson 5 |

### 7c. What the ultrasound indices measure and do not measure (MAG Lessons 1, 4, 6–8)

- **AFI** (amniotic fluid index): "the largest vertical pocket of fluid free of umbilical
  cord or fetal small parts with horizontal measurement of at least 1 cm is measured and
  recorded in each of the 4 quadrants" (quadrants: umbilicus divides upper/lower, linea
  nigra right/left). That the four depths are summed is not stated in MAG (standard
  practice; `inferred`). **SDP** (single deepest pocket): depth of the largest pocket
  without cord or small parts. Both are depths in cm, **not volumes**.
- They "identify normal AFV well, but abnormal volumes (oligohydramnios and polyhydramnios)
  poorly" (Lesson 1, refs 1–8).
- Subjective visual assessment by staff of varying experience was as accurate as AFI/SDP
  against dye-determined volume (63 singleton pregnancies, Lesson 3, ref. 13).
- Colour Doppler shows cord inside apparently clear pockets and lowers AFI and SDP by ≈ 20
  %; in 67 pregnancies average AFI 11.6 → 9.3 and SDP 4.5 → 3.7 (units not printed; cm
  `inferred`); it found no extra true oligohydramnios and re-labelled 9 normal volumes as
  low (Lesson 4, ref. 14).
- Probe perpendicular to floor or to uterine wall: no difference (240 patients, 20 per week,
  28–40 wk; Lesson 6, ref. 16).
- For low fluid use SDP (AFI over-diagnoses oligohydramnios: e.g. SAFE trial, 1,052
  pregnancies, 9.8 % vs 2.2 %, RR 4.51 (2.2–8.57); more inductions, no better outcomes;
  Cochrane 2008) (Lesson 7, refs 17–22).
- For high fluid use AFI: in 506 dye-determined or measured volumes, 39 actual
  polyhydramnios; AFI found 9 (11 false positives), SDP 11 (24 false positives); PPV 55 % vs
  31 % (Lesson 8, ref. 8).
- Cut-off values for AFI or SDP (e.g. the "2 x 2 cm pocket" of the biophysical profile,
  named only in the title of ref. 6) are **not stated**.

### 7d. Turnover (swallowing, urine, lung fluid, membranes) — absent

MAG says nothing about fetal swallowing, fetal urine production, lung fluid, intramembranous
flow or turnover times. Note 14's swallowing ages and note 06's taste claims remain without
a production/clearance figure.

## 8. Corrections to earlier notes

None of the earlier rows is overturned outright except the WHO-chart age convention in note
07; the rest are re-warranted or sharpened. Earlier notes are left unedited; these
statements hold where they differ.

1. **07 §2e, last paragraph** ("WHO fetal growth charts — these use **GA by ultrasound**,
   not PF. Not fetched in this pass"). Wrong for WHO: KIS uses **LMP-based GA**, admitted
   only if CRL at 8+0–12+6 wk agreed within 7 days; "The LMP-based age was used for the
   analyses" (KIS pdf p. 6). The chart is now read (§2 here). Intergrowth-21st was not read.
2. **07 §2e weight column** (SAD Table 8.1, 4-week PF bins). Placed on the WHO GA axis (PF +
   2), SAD's ranges sit **below the WHO EFW medians** throughout and near WHO's 10th–25th
   percentile in late pregnancy (`inferred` comparison of a textbook round series with a
   `modelled` EFW chart):

   | SAD PF wk (GA) | SAD weight (g) | WHO EFW P50 at those GA ends (g) | WHO P10 at those GA ends (g) |
   | --- | --- | --- | --- |
   | 9–12 (11–14) | 10–45 | — / 90 (GA 14) | — / 78 |
   | 13–16 (15–18) | 60–200 | 114–222 | 99–192 |
   | 17–20 (19–22) | 250–450 | 272–476 | 235–412 |
   | 21–24 (23–26) | 500–820 | 565–902 | 489–780 |
   | 25–28 (27–30) | 900–1,300 | 1,039–1,523 | 898–1,313 |
   | 29–32 (31–34) | 1,400–2,100 | 1,707–2,312 | 1,470–1,985 |
   | 33–36 (35–38) | 2,200–2,900 | 2,527–3,186 | 2,167–2,723 |
   | 37–38 (39–40) | 3,000–3,400 | 3,403–3,617 | 2,905–3,084 |

   Use KIS Table 11 (or 14/15 by sex) for week-by-week weight; keep SAD only for CRL, which
   WHO does not give. The 45 g vs 90 g gap at GA 14 may partly reflect Hadlock's formula
   applied at the edge of its range (`inferred`; KIS does not discuss validity at 14 wk).
3. **07 §2e** "a week-by-week table (9 … 38) needs a growth standard": KIS covers GA 14–40
   (PF ≈ 12–38) for BPD, HC, AC, FL, HL, EFW — **not CRL, not crown–heel length**. Weeks PF
   9–11 and all length-of-body values still need another source.
4. **07 `post.cord`** ("1–2 cm diameter, 50–60 cm long at birth", SAD p. 121 [R]) and **note
   21 §8 item 2**. LIN Fig 3 (registry, n = 797,096 lengths, midwife-measured): at 40 wk GA
   the median is ≈ 59 cm (girls) to ≈ 61 cm (boys), P10 ≈ 44–47, P90 ≈ 77–80 cm (read off
   the figure, ± 2 cm). "50–60 cm" is the lower half of normal, not the normal range.
   Diameter: not in LIN.
5. **Note 21 §6a / §8 item 2** said short/long cords are defined "< 5th / ≥ 95th" percentile
   — that is EBB 2025's definition. **LIN 2018, the reference-range paper, uses < 10th / >
   90th** (GA-, sex- and parity-specific). The two papers by the same group use different
   cut-offs. LIN's percentiles are sex- and parity-specific only above 28 wk (no sex effect
   below 29 wk), which bears on the Table 1 vs §Exposures discrepancy noted for EBB.
6. **14 "Later corrections", cord winding from movement** — LIN repeats the stretch
   hypothesis as `cited` and "disputed" (pdf p. 17) and adds only indirect support (breech:
   fewer long cords, knots, entanglements). Status unchanged: `cited`, contested.
   Entanglement (neck **or** body, not separated) is found in 20.7 % of births, rising from
   7 % at 22–27 wk to 21–23 % at term; knots 1.3 % (LIN Table 1). Note 14's gasping case
   with cord round the neck is one instance of a common finding.
7. **14 §1 movement table, weeks 11–14** — LU (n = 50, 10 min each) agrees that startles,
   breathing (paradoxical), hiccups, stretching and isolated arm movements are all present
   by 11–14 wk GA. It disagrees on two points: GM frequency **rises** from 11 to 14 wk (r =
   0.36) where note 14 has GMs peaking at 10–11 and declining; and isolated arm movements
   stay far below GMs (median 1 vs 5 per 10 min) where note 14 has localized movements
   overtaking GMs from 13–14. Both disagreements may come from method (two ultrasound
   planes, 10-min window). Record both readings; neither is settled (§6c).
8. **13 §3 "Early loss, as stated"** (LAR 30 % before implantation; "as many as half"; SAD
   chain 15 % → 10–15 % → 58 % → 42 %; CAR > 50 %; MOO ≈ 45 %, one third to one half never
   implant). Per JAR: the SAD chain is Hertig's 1959/1967 analysis (fertilised 84/100,
   implanted 58 or 69, alive at missed period 42 — JAR Table 5, pdf p. 13), whose confidence
   intervals are "impossibly wide" (pre-implantation loss 30 %, CI −28 to 73 %).
   Best-supported (JAR): pre-implantation loss **not measurable**, modelled 10–40 %;
   implantation → clinical recognition ≈ 10–25 %; clinical miscarriage ≈ 10–20 %;
   implantation → birth ≈ one third; fertilisation → birth ≈ 40–60 %. LAR's "about 30%"
   pre-implantation = Hertig's point estimate; "as many as half" fits JAR's 40–60 % total.
   MOO's and CAR's ">50 %"/"45 %" sit inside or at the top of JAR's range; the 70 %+ figures
   in the lineage sources are excessive per JAR.
9. **18 §7** — "any percentage of conceptions lost needs Wilcox 1988/1999 or Jarvis 2016
   (not read)": JAR now read. It confirms note 18's attribution: the textbook chain comes
   from Hertig et al. 1959 (*Pediatrics*, JAR ref. 100, its Fig 4 → JAR Table 4) and Hertig
   1967 ("The Overall Problem in Man", Fig 9: 16 % not fertilised, 42 % die, 42 % survive),
   not from HRA 1956. JAR also confirms the 211/210 women and the 24/10 vs 21/13
   normal/abnormal split (three re-classified specimens: C-8299, C-8000, C-8290 — the first
   two appear in note 18's abnormal list for stage 5c, the third for stage 6). JAR adds that
   Hertig's analysis omits the 47 cases at cycle days 20–24 (44 % of the data). Note 18 §4
   item 12 ("Wilcox/Jarvis still not read"): Jarvis read; Wilcox 1988 itself still not read
   (only via JAR Table 3).
10. **The project SAFETY doc** (`a-beginning/docs/SAFETY-AND-ETHICS.md`, line 73: loss
    figures in the sources "uncited and contradictory"). JAR explains the contradiction
    (four source types, one of them speculative, one statistically empty) and gives
    defensible ranges (item 8). Not edited here; the doc's rule (no statistic thrown at the
    viewer) is unaffected.
11. **20, 21** — no row in note 20 is contradicted by DOM. DOM adds for note 20's dish
    embryos (all `measured`, in vitro, N = 3–6): compaction begins at 12–14 cells, lasts
    6–10 h; at least one inner cell exists before compaction completes; blastocyst cell
    cycles ≈ 15–16 h; human nuclear budding is raised 0.7 % → 6.0 % by biopsy. Note 13's
    "hatching day 5, complete by day 6" is neither confirmed nor contradicted (DOM gives no
    timing).

## 9. Populations, consent and ethics as the papers state them

- **KIS**: approved by the WHO Research Project Review Panel and WHO Research Ethics Review
  Committee, then by each local committee; Helsinki declaration; "All women were recruited
  specifically for this study, gave written informed consent at inclusion"; measurements
  were revealed to clinicians when important for care (§Design, pdf p. 5). 52 women withdrew
  consent and their data were excluded (pdf p. 9). Population: women of "high or middle
  socioeconomic status", altitude < 1,500 m; 58 % white, 20 % Asian, 21 % African; Egypt and
  D. R. Congo had the most withdrawals (13.9 %, 9.6 %). GE loaned the machines
  (Acknowledgments); one author consults for WHO, one has GE research support "unrelated to
  fetal growth".
- **LIN**: REK Vest approval 2011/949; written consent waived "due to the data being
  analysed anonymously" (§Methods, pdf p. 3). Whole Norwegian birth population 1999–2013; no
  socioeconomic or ethnic data (pdf p. 16).
- **JAR**: review of published data; no participants. Hertig's 210 women were married, of
  proven fertility, undergoing gynaecological surgery that was "medically essential" (pdf
  pp. 11–12) — JAR does not discuss their consent.
- **DOM**: discarded human blastocysts donated under New England IRB determination WO
  1-6450-1; de-identified before thawing; classed "Not Human Subjects Research"; human work
  at Boston IVF under private funding by Boston IVF and Igenomix (a PGT company; five
  authors list Igenomix or the Igenomix Foundation as affiliation) (§STAR Methods — Human
  embryo work). Mouse work under IACUC 806983. No statement on donors' consent wording.
- **LU**: written informed consent; approved by the ethics committee of West China Women's
  and Children's Hospital; Chinese women attending routine 11–14-week screening (§Patients;
  Ethical approval).
- **MAG**: a review; no ethics statement. The volumes it reports come from women having
  amniocentesis (dye dilution) or caesarean section; the 17 hydration subjects received an
  extra IV litre before caesarean (Lesson 5). Magann received UpToDate royalties
  (Disclosure).

## 10. Still unanswered

- **Amniotic fluid volume in mL by gestational week** (P5/P50/P95): Brace & Wolf 1989,
  Magann et al. 1997, Ounpraseuth et al. 2017 — none held; MAG's Figure 1 not seen.
- **Fluid turnover**: fetal swallowing (mL/day), fetal urine production, lung fluid,
  intramembranous absorption by week — no source read.
- **Cord length percentiles as numbers** (LIN S1 Table, DOCX) and in-utero cord length by
  ultrasound; cord diameter, coiling index. Georgiadis 2014 not held.
- **CRL and crown–heel length by week** in a modern standard; nothing before GA 14 in KIS
  (Intergrowth-21st CRL/dating papers not held).
- **Hadlock 1985 formula 3** text, and its error at 14–20 wk; KIS S1 File (CSV of all
  charts) and S2–S4 Tables (country-specific percentiles).
- **Wilcox et al. 1988** (*NEJM*) and Jarvis's own "Estimating limits" paper (F1000Res
  5:2083) — the numerical basis of the 10–40 % / 40–60 % ranges.
- **Human blastocyst in 3D**: cell numbers, diameter in µm, hatching timing, site of zona
  breach and cell loss at hatching, from a live human series — DOM gives none.
- **Movement rates in hourly windows across 7–20 wk** with stated week convention (de Vries,
  Visser & Prechtl 1982/1985 — cited by LU and PIO10, not held). LU's 2017 correction notice
  not read.

## 11. Cautions

- **EFW is a formula, not a weight.** KIS Tables 11, 14, 15 are Hadlock-3 outputs from HC,
  AC, FL; birthweight (Table 4) is the only weighing. At GA 14 EFW 90 g is an extrapolation
  of a formula, not a measured mass.
- **Week labels**: KIS, LIN, LU and MAG all count weeks from the last menstrual period (KIS
  and LIN say so; LU and MAG do not define). Subtract ≈ 2 weeks for the atlas's
  post-fertilisation axis. KIS does not say whether "week 20" is 20+0 or 20+0–20+6.
- **LIN values are read off a figure** (± 2 cm) and describe babies **born** at that week;
  the curve below 22 wk is not explained.
- **Knots and entanglement are counted at birth**; the cord can wind and unwind during
  labour (LIN pdf p. 16). Do not depict 20 % of fetuses as carrying a cord round the neck
  throughout pregnancy.
- **JAR's ranges are modelled**: 10–40 % pre-implantation rests on assumed fertilisation and
  implantation efficiencies (≤ 90 %) and an assumed π_SOC (0.80). The opposing referee
  (Orzack & Zuckerman) reads IVF aneuploidy (60.8 %) as support for high loss; JAR doubts
  IVF data. The ≈ 50 % total is the defensible middle; any single precise figure is not.
- **DOM's human data are N = 2–7 thawed IVF embryos per measurement**, imaged with dyes and
  laser light, without an unmanipulated human control; the dye-safety and in-vivo
  comparisons are mouse. DOM's ± values are undefined (SD or SEM). Mouse findings (hatching,
  in-utero budding) are not human facts.
- **LU**: 10-minute windows, one observer, two planes, n = 50 at 11–14 wk; a published
  correction exists and was not read.
- **MAG** is a review of the authors' own work; it gives almost no numbers and no volumes by
  week.
- The growth tables were transcribed by script and checked against two rendered pages; the
  other six tables were checked only for row count, week range and monotonic percentiles,
  not cell by cell against images.

## Addendum, 2026-11-29: Linde 2018, S1 Table read as numbers

Added by the main session. The supplementary table was fetched from the
publisher (doi:10.1371/journal.pone.0194814.s001; kept beside the paper as
`supp_10.1371_journal.pone.0194814.s001.docx`) and read as text. It
replaces the values read off Fig 3 in the section on Linde above
(those were good to about ± 2 cm). Title as printed: "Gestational age
(weeks), parity (0. 1+) and gender specific empirical umbilical cord
length (cm) percentiles". Warrant `measured` by the source (empirical
percentiles, Norwegian birth registry, cords measured after birth);
register `morphological`. Gestational weeks as in the paper (dating by
ultrasound in most; see above). Each row describes babies **born** in
that week, not a cord followed through pregnancy.

Weeks 17–27: one set of values for all four groups (not split by sex or
parity). Weeks 28–42: split by sex and parity.

| week | median | 5th | 10th | 90th | 95th |
| --- | --- | --- | --- | --- | --- |
| 17 | 23.6 | 9.3 | 11.7 | 41.1 | 48.4 |
| 20 | 28.4 | 13.5 | 16.2 | 45.7 | 52.9 |
| 24 | 34.8 | 19.2 | 22.2 | 51.9 | 58.9 |
| 27 | 39.7 | 23.4 | 26.7 | 56.7 | 63.6 |

| week | first baby, girl: median (5th–95th) | first baby, boy | later baby, girl | later baby, boy |
| --- | --- | --- | --- | --- |
| 28 | 40.5 (24.0–63.9) | 41.3 (25.0–65.1) | 41.3 (24.7–65.2) | 42.1 (25.6–65.1) |
| 32 | 46.3 (29.3–69.8) | 47.6 (30.7–71.7) | 47.7 (30.5–71.8) | 49.0 (31.7–71.7) |
| 36 | 51.9 (34.5–76.2) | 53.4 (36.2–78.5) | 53.8 (36.0–78.5) | 55.5 (37.5–78.5) |
| 38 | 54.7 (37.1–79.4) | 56.3 (38.9–81.9) | 56.8 (38.7–81.8) | 58.8 (40.4–81.9) |
| 40 | 57.5 (39.7–82.7) | 59.3 (41.7–85.4) | 59.9 (41.4–85.2) | 62.1 (43.2–85.4) |
| 42 | 60.3 (42.3–86.0) | 62.2 (44.4–88.9) | 62.9 (44.2–88.6) | 65.3 (46.1–88.9) |

Reading: about 1.6 cm per week from week 17 to 27 and about 1.4–1.7 cm
per week after (my arithmetic from the medians). At 40 weeks the median
is 57.5–62.1 cm depending on sex and parity, and nine in ten cords are
between about 40 and 85 cm. The values for weeks 17–21 lie below the
start of the paper's stated population (22 weeks); how they were
obtained is not said in the table, and their regular steps suggest
extrapolation — `inferred` by me; do not treat weeks 17–21 as measured.
The 95th percentile is identical for boys of first and later births in
every week (65.1 … 88.9), which is unexplained and may be a copying
error in the source.

Also fetched, not read: Linde S2 Table; Kiserud S1 File (document) and
two supplementary figures (`supp_10.1371_journal.pmed.1002220.*`).
