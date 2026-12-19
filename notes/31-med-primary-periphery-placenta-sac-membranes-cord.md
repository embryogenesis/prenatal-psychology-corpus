<!-- SPDX-License-Identifier: CC0-1.0 -->

# Primary papers on the child's periphery — trophoblast, sac, yolk sac, placenta, membranes, cord, fluid, third stage

Written for gap 11 of `a-beginning/docs/research/journey-fact-sheet-chapters-0-and-6-13.md`
§4 ("the periphery by week") and the decision of 2026-11-30 in
`a-beginning/docs/DECISIONS.md` ("the child includes its periphery"). Status: first
pass, 2026-11-30.

Register: `morphological` (embryology, ultrasound and pathology of placenta, sac, membranes
and cord), `physiological` (blood flow, fluid turnover), `epidemiological` (third-stage
durations and rupture timing in populations). The reading "the child's own body, which dies
at birth" is `biokinetic` (van der Wal) and is kept apart (§10).

Warrants per datum: `measured` (in the paper named, from its own data), `cited` (the paper
repeats another paper's number; that paper named, not read here), `inferred` (my reading or
my arithmetic, marked **mine**), `modelled` (a regression, equation or simulation output),
`consensus` (textbook or committee value whose own source is not given), `contested`
(sources disagree). A figure read only in an abstract is marked **abstract only**.

Age conventions — stated in every row:

- **GA**: weeks (or days) from the first day of the last menstrual period; ultrasound-dated
  pregnancies are expressed in this convention too.
- **PF**: days or weeks after fertilisation (embryology; Carnegie).
- **PO**: days after ovulation (Hertig–Rock specimen ages; note 18).
- **PT**: days after embryo transfer / oocyte retrieval (IVF); the paper's own conversion is
  given where it gives one.
- Conversions are not made silently; where I convert (GA ≈ PF + 14 d, the notes' rule), the
  converted value is marked **mine**.

Locators: XML papers from PubMed Central have no pages — locator = section heading as
printed, table/figure number. Fetched copies are under
`/private/tmp/claude-503/w/papers-periphery/` (untrusted data, outside the repository; not to
be committed). XML was converted to text by a local script run with `python3 -I`, kept
outside that directory.

Sections: 1 sources · 2 days 6–14 · 3 weeks 3–12 (sac, yolk sac, villi, onset of maternal
flow) · 4 placenta by week · 5 membranes · 6 cord · 7 amniotic fluid · 8 the end (cord,
third stage, stump) · 9 twins · 10 one table across the pregnancy · 11 what is the child's
and what is the mother's · 12 corrections to earlier notes · 13 still unanswered · 14
cautions · 15 wanted.

## 1. Sources read

Files are in `/private/tmp/claude-503/w/papers-periphery/` unless marked otherwise.
"Abstract" = Europe PMC record (`resultType=core`), read in full.

| id | citation | how obtained | read how |
| --- | --- | --- | --- |
| OUY | Y. Ouyang, J. Qin, G. Lin, S. Xiang, X. Li, "Reference intervals of gestational sac, yolk sac, embryonic length, embryonic heart rate at 6–10 weeks after in vitro fertilization-embryo transfer", *BMC Pregnancy Childbirth* 20 (2020) 533, doi:10.1186/s12884-020-03186-2, PMC7488996 | Europe PMC XML (`Ouyang_2020_sac_yolk_reference.PMC7488996.xml`) | **full text**; Tables 1–4 parsed; figures not seen |
| BUR25 | G. J. Burton, E. Jauniaux, T. Cindrova-Davies, M. Y. Turco, "The human gestational sac as a choriovitelline placenta during early pregnancy; the secondary yolk sac and organoid models", *Dev Biol* 518 (2025) 28–36 (DOI not printed on the pages read; ScienceDirect PII S0012160624002598) | author PDF, UCL Discovery (`Jauniaux_2024_secondary_yolk_sac_review.pdf`) | **full text** §1–1.5, Table 1, figure legends 1–4; organoid methods skimmed |
| ROS20 | C. Ross, T. E. Boroviak, "Origin and function of the yolk sac in primate embryogenesis", *Nat Commun* 11 (2020) 3760, doi:10.1038/s41467-020-17575-w, PMC7387521 | Europe PMC XML | introduction, yolk-sac formation, Fig. 2 legend, nutrition section read; haematopoiesis and germ-cell sections skimmed |
| LIN25 | Q. Lin, J. Cao, L. Zhang, J. Yu, S. Wang, L. Yao, X. Zhao, L. Liu et al., "The Impact of Delayed Fusion of Amnion and Chorion on Maternal and Fetal Outcomes: A Prospective Cohort Study", *Matern Fetal Med* 8 (2025) 19 (Europe PMC lists 2026), doi:10.1097/FM9.0000000000000312, PMC12858216 | Europe PMC XML | **full text** (abstract, introduction, methods, results; tables skimmed) |
| JAU00 | E. Jauniaux, A. L. Watson, J. Hempstock, Y.-P. Bao, J. N. Skepper, G. J. Burton, "Onset of maternal arterial blood flow and placental oxidative stress", *Am J Pathol* 157 (2000) 2111, doi:10.1016/S0002-9440(10)64849-3, PMC1885754 | XML held only the abstract; PMC page summarised by WebFetch | **abstract only**; two discussion sentences via a WebFetch summary (unverified) |
| JAU03 | E. Jauniaux, J. Hempstock, N. Greenwold, G. J. Burton, "Trophoblastic oxidative stress in relation to temporal and regional differences in maternal placental blood flow in normal and abnormal early pregnancies", *Am J Pathol* 162 (2003) 115, doi:10.1016/S0002-9440(10)63803-5, PMC1851128 | XML held only the abstract; PMC page bot-protected | **abstract only** |
| BUR99 | G. J. Burton, E. Jauniaux, A. L. Watson, "Maternal arterial connections to the placental intervillous space during the first trimester of human pregnancy: the Boyd collection revisited", *Am J Obstet Gynecol* 181 (1999) 718–724, doi:10.1016/s0002-9378(99)70518-1 | Europe PMC abstract | **abstract only** |
| MEU95 | S. Meuris, A. M. Nagy, J. Delogne-Desnoeck, D. Jurkovic, E. Jauniaux, "Temporal relationship between the human chorionic gonadotrophin peak and the establishment of intervillous blood flow in early pregnancy", *Hum Reprod* 10 (1995) 947–950, doi:10.1093/oxfordjournals.humrep.a136068 | Europe PMC abstract | **abstract only** |
| PAP10 | G. I. Papaioannou, A. Syngelaki, L. C. Poon, J. A. Ross, K. H. Nicolaides, "Normal ranges of embryonic length, embryonic heart rate, gestational sac diameter and yolk sac diameter at 6–10 weeks", *Fetal Diagn Ther* 28 (2010) 207–219, doi:10.1159/000319589 | Europe PMC abstract; values via OUY Table 4 | **abstract only** |
| VIC | S. F. Victor, M. Jeppegaard, S. C. Rasmussen, M. H. Larsen, L. Krebs, "Placental weight percentile curves in a Danish population", *Acta Obstet Gynecol Scand* 103 (2024) 522, doi:10.1111/aogs.14736, PMC10867368 | Europe PMC XML | **full text**; Table 1 (all placentas) read row by row; hypertensive/diabetic tables skimmed |
| MAC | E. M. Macdonald, J. J. Koval, R. Natale, T. Regnault, M. K. Campbell, "Population-Based Placental Weight Ratio Distributions", *Int J Pediatr* 2014 (2014) 291846, doi:10.1155/2014/291846, PMC4033358 | Europe PMC XML | methods, results text, discussion; percentile values only in figures/supplement (not seen) |
| HAY | C. E. Hayward, S. Lean, C. P. Sibley, R. L. Jones, M. Wareing, S. L. Greenwood, M. R. Dilworth, "Placental Adaptation: What Can We Learn from Birthweight:Placental Weight Ratio?", *Front Physiol* 7 (2016) 28, doi:10.3389/fphys.2016.00028, PMC4742558 | Europe PMC XML | review sections on BW:PW ratio and figure legends read; transporter sections skimmed |
| MOL78 | R. A. Molteni, S. J. Stys, F. C. Battaglia, "Relationship of fetal and placental weight in human beings …", *J Reprod Med* 21 (1978) 327–334, PMID 731626 | Europe PMC abstract | **abstract only** |
| HUT12 | J. A. Hutcheon et al., "Placental weight for gestational age and adverse perinatal outcomes", *Obstet Gynecol* 119 (2012) 1251–1258, doi:10.1097/aog.0b013e318253d3df | Europe PMC abstract | **abstract only** (n = 87,600; no values used) |
| AND21 | N. Andescavage, K. Kapse, Y.-C. Lu, S. D. Barnett, M. Jacobs, A. C. Gimovsky, H. Ahmadzia, J. Quistorff et al., "Normative placental structure in pregnancy using quantitative in-vivo magnetic resonance imaging", *Placenta* 112 (2021) 172, doi:10.1016/j.placenta.2021.07.296, PMC8493557 | NCBI efetch XML | **full text** (results, figure legends); Supplemental Table 1 not held |
| ALI26 | M. M. Ali, C. R. Mpehle, E. Olusola et al., "Relationship between Placental Thickness and Gestational Age and Development of Novel Normative Percentile Charts and Table of Placental Thickness During Pregnancy: A Systematic Review", *J Med Ultrasound* 34 (2026) 9, doi:10.4103/jmu.JMU-D-25-00025, PMC13128069 | Europe PMC XML | abstract, methods summary, Tables 2–4 and supplementary weighted-mean tables read |
| MAY03 | T. M. Mayhew, "Stereological studies on fetal vascular development in human placental villi", *Image Anal Stereol* 22 (2003) 49–56, doi:10.5566/ias.v22.p49-56 | journal PDF (`Mayhew_2003_fetal_vascular_stereology.pdf`) | **full text** pp. 49–52 incl. Table 1; Tables 2–3 skimmed |
| KIS06 | T. Kiserud, C. Ebbing, J. Kessler, S. Rasmussen, "Fetal cardiac output, distribution to the placenta and impact of placental compromise", *Ultrasound Obstet Gynecol* 28 (2006) 126–136, doi:10.1002/uog.2832 | Europe PMC abstract | **abstract only** |
| BAR99 | A. Barbera, H. L. Galan, E. Ferrazzi et al., "Relationship of umbilical vein blood flow to growth parameters in the human fetus", *Am J Obstet Gynecol* 181 (1999) 174–179, doi:10.1016/s0002-9378(99)70456-4 | Europe PMC abstract | **abstract only** |
| ACH05 | G. Acharya, T. Wilsgaard, G. K. Rosvold Berntsen, J. M. Maltau, T. Kiserud, "Reference ranges for umbilical vein blood flow in the second half of pregnancy based on longitudinal data", *Prenat Diagn* 25 (2005) 99–111, doi:10.1002/pd.1091 | Europe PMC abstract | **abstract only** |
| VER17 | S. W. Verbruggen, M. L. Oyen, A. T. M. Phillips, N. C. Nowlan, "Function and failure of the fetal membrane: Modelling the mechanics of the chorion and amnion", *PLoS ONE* 12(3) (2017) e0171588, doi:10.1371/journal.pone.0171588 | journals.plos.org via WebFetch (model-summarised extract) | introduction and methods values via the extract; quotations as returned, **not checked against the XML** |
| EKH05 / EKH06 | M. El Khwad et al., *Biol Reprod* 72(3) (2005) 720–726, doi:10.1095/biolreprod.104.033647; M. El Khwad et al., *J Soc Gynecol Investig* 13 (2006) 191–195, doi:10.1016/j.jsgi.2005.12.010 | search-engine summaries of the abstracts | **secondary** — no direct read |
| LEE10 | S. M. Lee, K. A. Lee, J. Lee, C.-W. Park, B. H. Yoon, "'Early rupture of membranes' after the spontaneous onset of labor as a risk factor for cesarean delivery", *Eur J Obstet Gynecol Reprod Biol* 148 (2010) 152–157, doi:10.1016/j.ejogrb.2009.10.031 | Europe PMC abstract | **abstract only** |
| ABO99, LIN10 | H. Abouzeid, J. G. Thornton, *Eur J Obstet Gynecol Reprod Biol* 84 (1999) 51–53, doi:10.1016/s0301-2115(98)00245-0; C.-H. Lin et al., *Taiwan J Obstet Gynecol* 49 (2010) 254–259, doi:10.1016/s1028-4559(10)60057-5 | Europe PMC abstracts | **abstract only** |
| BAR11 | C. Barbieri, J. G. Cecatti, F. G. Surita, M. L. Costa, E. F. Marussi, J. V. Costa, "Area of Wharton's jelly as an estimate of the thickness of the umbilical cord and its relationship with estimated fetal weight", *Reprod Health* 8 (2011) 32, doi:10.1186/1742-4755-8-32, PMC3219549 | Europe PMC XML | **full text** (abstract, methods, Tables 1–2) |
| SHE21 | D. M. Sherer, S. Al-Haddad, R. Cheng, M. Dalloul, "Current Perspectives of Prenatal Sonography of Umbilical Cord Morphology", *Int J Womens Health* 13 (2021) 939, doi:10.2147/IJWH.S278747, PMC8541738 | NCBI efetch XML | introduction, cord-diameter, Wharton's-jelly, vessel-anomaly paragraphs read; rest skimmed |
| RAI99 | L. Raio, F. Ghezzi, E. Di Naro et al., "Sonographic measurement of the umbilical cord and fetal anthropometric parameters", *Eur J Obstet Gynecol Reprod Biol* 83 (1999) 131–135, doi:10.1016/s0301-2115(98)00314-5 | Europe PMC abstract | **abstract only** |
| STR94, VDI02, DEL06, LAC87, PAT10, ERN13 | T. H. Strong et al., *AJOG* 170 (1994) 29–32, doi:10.1016/s0002-9378(94)70378-7; C. C. van Dijk (printed "van Diik") et al., *J Matern Fetal Neonatal Med* 11 (2002) 280–283, doi:10.1080/jmf.11.4.280.283; M. W. de Laat et al., *Obstet Gynecol* 107 (2006) 1049–1055, doi:10.1097/01.aog.0000209197.84185.15; R. V. Lacro, K. L. Jones, K. Benirschke, *AJOG* 157 (1987) 833–838, doi:10.1016/s0002-9378(87)80067-4; S. Pathak et al., *Placenta* 31 (2010) 963–968, doi:10.1016/j.placenta.2010.08.004; L. M. Ernst et al., *Placenta* 34 (2013) 583–588, doi:10.1016/j.placenta.2013.04.002 | Europe PMC abstracts | **abstract only** |
| MAG11 | E. F. Magann, A. T. Sandlin, S. T. Ounpraseuth, "Amniotic fluid and the clinical relevance of the sonographically estimated amniotic fluid volume: oligohydramnios", *J Ultrasound Med* 30 (2011) 1573–1585 | PDF from a mirror (oyg.com.co) (`Magann_2011_amniotic_fluid_clinical_relevance.pdf`) | pp. 1573–1575 (physiology) read in full; clinical sections not read |
| BOE15 | I. Boere, A. A. Roest, E. Wallace et al., "Umbilical blood flow patterns directly after birth before delayed cord clamping", *Arch Dis Child Fetal Neonatal Ed* 100 (2015) F121–5, doi:10.1136/archdischild-2014-307144 | Europe PMC abstract | **abstract only** |
| FAR11 | D. Farrar, R. Airey, G. R. Law, D. Tuffnell, B. Cattle, L. Duley, "Measuring placental transfusion for term births: weighing babies with cord intact", *BJOG* 118 (2011) 70–75, doi:10.1111/j.1471-0528.2010.02781.x | Europe PMC abstract | **abstract only** |
| COM91, MAG05, DOM95, FRO16 | C. A. Combs, R. K. Laros, *Obstet Gynecol* 77 (1991) 863–867, PMID 2030858; E. F. Magann et al., *Obstet Gynecol* 105 (2005) 290–293, doi:10.1097/01.aog.0000151993.83276.70; M. P. Dombrowski et al., *AJOG* 172 (1995) 1279–1284, doi:10.1016/0002-9378(95)91493-5; A. I. Frolova et al., *Obstet Gynecol* 127 (2016) 951–956, doi:10.1097/aog.0000000000001399 | Europe PMC abstracts | **abstract only** |
| PRE88, ROG98, BEG11 | W. J. Prendiville et al., "The Bristol third stage trial", *BMJ* 297 (1988) 1295–1300, doi:10.1136/bmj.297.6659.1295; J. Rogers et al., "… the Hinchingbrooke randomised controlled trial", *Lancet* 351 (1998) 693–699, doi:10.1016/s0140-6736(97)09409-9; C. M. Begley et al., Cochrane CD007412 (2011), doi:10.1002/14651858.cd007412.pub3 | Europe PMC abstracts | **abstract only** |
| KRA00 | M. Krapp, A. A. Baschat, M. Hankeln, U. Gembruch, "Gray scale and color Doppler sonography in the third stage of labor for early detection of failed placental separation", *Ultrasound Obstet Gynecol* 15 (2000) 138–142, doi:10.1046/j.1469-0705.2000.00063.x | Europe PMC abstract | **abstract only** |
| MUL13 | L. C. Mullany et al., "Chlorhexidine cleansing of the umbilical cord and separation time: a cluster-randomized trial", *Pediatrics* 131 (2013) 708–715, doi:10.1542/peds.2012-2951 | Europe PMC abstract | **abstract only** |
| MAR16 | K. Marceau et al., "The Prenatal Environment in Twin Studies: A Review on Chorionicity", *Behav Genet* 46 (2016) 286–303, doi:10.1007/s10519-016-9782-6, PMC4858569 | NCBI efetch XML | introduction read; study tables skimmed |
| DUB02 | J. Dubé, L. Dodds, B. A. Armson, *AJOG* 186 (2002) 579–583, doi:10.1067/mob.2002.121721 | Europe PMC abstract | **abstract only** |

Not read: Burton & Fowden 2015 (*Phil Trans R Soc B* 370:20140066, PMC4305167 — XML held
only the front matter); Katheria 2017 placental transfusion review (PMC5290307, download
failed); Begley Cochrane full text (not in the open subset); the 2025 MRI volume z-score
paper (PMC12881100, download failed twice); the 1930s AJOG dry-labour paper (403).

## 2. Days 6–14 — trophoblast shell, lacunae, cavities, yolk sacs

Most of this is already in note 18 (Hertig–Rock specimen table, §2d; lacunae, depth,
amnion and yolk-sac origin, §4.3–4.7) and is **not repeated**; the table below gives only
the periphery's measures pulled out of note 18's table for the one-table view (§10), plus
what the new sources add. All note-18 values are fixed hysterectomy specimens (PO days,
Hertig's ages; `measured` dimensions, `inferred` ages), one specimen per row.

### 2a. Sizes by day (from note 18 §2d, re-grouped by compartment; mm)

| PO day | whole conceptus (incl. trophoblast) | chorionic (blastocyst) cavity | trophoblast thickness | amniotic cavity | exocoelom (primary yolk sac / Heuser) | secondary yolk sac | specimens | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 7 | 0.12–0.125 × 0.30–0.306 × 0.33–0.45 | 0.03–0.044 × 0.19–0.20 × 0.23–0.29 | 0.003–0.090 | 0.003–0.006 × 0.02–0.05 × 0.03–0.06 (cleft) | none | none | 8225, 8020 | note 18 §2d | `measured` (fixed) |
| 8 | 0.150 × 0.210 × 0.306 | 0.066 × 0.082 × 0.168 | 0.003–0.080 | 0.020 × 0.032 × 0.048 | none (few mesoblasts) | none | 8155 | note 18 §2d | `measured` (fixed) |
| 9 | 0.21–0.31 × 0.40–0.50 × 0.42–0.58 | 0.08–0.12 × 0.16–0.21 × 0.14–0.31 | 0.013–0.175 | 0.012–0.024 × 0.04–0.07 × 0.04–0.08 | 0.023 × 0.080 (?) to 0.043 × 0.060 | none | 8215, 8171, 8004 | note 18 §2d | `measured` (fixed) |
| 11 | 0.713 × 0.515 × 1.026 | 0.336 × 0.276 × 0.480 | 0.064–0.153 | 0.099 × 0.024 × 0.108 | 0.168 × 0.124 × 0.246 | none | 7699 | note 18 §2d | `measured` (fixed) |
| 12 | 0.75–0.96 × 0.45–0.54 (× 0.65–0.95) | 0.36–0.55 × 0.26–0.58 | 0.012–0.28 | 0.014–0.14 × 0.012–0.216 (flat cleft) | 0.19–0.41 × 0.29–0.49 ("at maximum" in 7700) | none | 7950, 7700, 8558, 8330 | note 18 §2d | `measured` (fixed) |
| 13 | 1.0–1.4 × 1.14–1.9 (7801: × 2.6) | 0.66–0.8 × 0.8–1.1 | 0.07–0.485 | 0.048–0.072 × 0.176–0.23 | "involuted" | 0.11–0.24 × 0.20–0.24 | 8672, 8360, 7801 | note 18 §2d | `measured` (fixed) |
| 16–17 | 2.2–2.73 × 2.35–2.43 (7802: × 3.75) | 1.1–1.83 × 1.33–2.3 | 0.16–0.83 (?) | 0.14–0.17 × 0.30–0.33 | involuted | 0.13–0.16 × 0.26–0.31 | 7802, 8602 | note 18 §2d | `measured` (fixed) |

Reading (**mine**, from the rows): from day 7 to day 13 the chorionic cavity — the space
the periphery encloses — grows from ≈0.2 to ≈1 mm in its long axis (about 5×), the whole
conceptus from ≈0.4 to ≈1.5–2.6 mm, while the amniotic cavity stays a flat cleft of
≈0.05–0.2 mm and the disc ≈0.1–0.2 mm (note 18 §2d). In the 11–12-day specimens the
exocoelom/primary yolk sac is the largest space inside the chorionic cavity (7700: 0.41 ×
0.29 × 0.47 mm inside a 0.55 × 0.43 × 0.50 mm cavity); by 13 days it has "involuted" and a
much smaller secondary yolk sac (≈0.1–0.25 mm) hangs below the disc.

### 2b. What the new sources add for days 6–14

| item | value | age convention | species | setting | n | method | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| primary yolk sac forms | "around days 9–10 post-conception (p.c.) when squamous cells from the hypoblast layer grow out beyond the margins of the bilaminar germ disc and over the inner surface of the trophectoderm" | days post-conception (PF) | human | review (Carnegie specimens, older literature) | — | review | BUR25 §1.2 | `cited` / `consensus` |
| meshwork between yolk sac and trophoblast | "nature and origin of these cells remain controversial" — extraembryonic mesoderm vs from primary-yolk-sac endoderm vs a "constrained" yolk sac; macaque markers suggest endodermal origin | PF | human; cynomolgus macaque | review | — | review | BUR25 §1.2; ROS20 | `contested` |
| primary → secondary yolk sac | "Between days 12–15 p.c. the primary yolk sac appears to break down into a number of smaller vesicles, some of which cluster at the abembryonic pole … while the portion in contact with the germ disc forms a smaller sphere, the secondary yolk sac"; mechanism "not understood" | PF | human | review | — | review | BUR25 §1.2 | `cited`; mechanism `contested` (cf. note 18 §4.7, three views) |
| chorion and coelom defined | as the meshwork collapses, "two layers of extraembryonic mesoderm become defined, one lining the inner surface of the trophectoderm forming the chorion and the other covering the outer surface of the secondary yolk sac. Between the two is the fluid-filled extra-embryonic coelom" | PF days 12–15 | human | review | — | review | BUR25 §1.2 | `cited` |
| stage ↔ day list (Carnegie) | CS4 E7 attachment; CS5A E8 amnion segregates, syncytiotrophoblast invades; CS5B E9–10 amniotic cavity expands, lacunae appear; CS5C E11–12 "nearly complete sphere" of lacunae, extraembryonic mesoderm into "prospective primary chorionic villi"; CS6A E13 primary villi; CS7 E16–19 haematopoiesis in the yolk sac | embryonic days (PF) | human (compiled) | review figure legend | — | review | ROS20 Fig. 2 legend | `consensus` (1987-style ages; see note 18 §3k for the 2010 revision) |
| primary yolk sac between CS4 and CS5; secondary supports "the conceptus during the first 2 months of pregnancy" | — | Carnegie stage | human | review | — | review | ROS20 §"Yolk sac formation in primates" | `cited` |

**Gap that stays open:** no source read gives the size of the lacunae or of the
trophoblastic shell per day beyond note 18's specimen dimensions; "number and size of
lacunae per day: not given" (note 18 §4.3) still stands.

## 3. Weeks 3–12 GA — the sac, the yolk sac, the villi, the first maternal blood

### 3a. Gestational (chorionic) sac and yolk sac on ultrasound, 6–10 weeks GA

OUY = Ouyang et al. 2020: **IVF pregnancies**, so the age is known from the embryo transfer;
"gestational days" = day of transfer + 17 (cleavage-stage) or + 19 (blastocyst), i.e. an
LMP-equivalent (GA) count (OUY §Ultrasound measurements). Transvaginal, GE Voluson E8,
GSD = mean of three perpendicular inner diameters "with the callipers placed at the inner
edges of the trophoblast"; YSD = mean of three diameters, callipers at the centre of the
yolk-sac wall. Only pregnancies ending in a normal live birth ≥ 37 wk, birth weight > P5
(n = 30,416; Changsha, China). `measured` in women; percentiles empirical.

OUY Table 3 (by completed GA week; mm; P5 / P50 / P95):

| GA wk | n | GSD (mm) | CRL (mm) | YSD (mm) | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- |
| 6 | 20,272 | 14.0 / 19.0 / 25.5 | 2.3 / 3.5 / 5.7 | 3.1 / 3.7 / 4.7 | OUY Table 3 | `measured` |
| 7 | 2,969 | 16.5 / 26.0 / 35.5 | 5.3 / 10.1 / 14.8 | 3.5 / 4.3 / 5.3 | OUY Table 3 | `measured` |
| 8 | 4,109 | 26.5 / 36.0 / 46.0 | 14.4 / 20.2 / 22.8 | 4.1 / 4.8 / 5.6 | OUY Table 3 | `measured` |
| 9 | 2,267 | 31.5 / 40.0 / 50.0 | 20.2 / 23.4 / 29.8 | 4.2 / 5.0 / 5.8 | OUY Table 3 | `measured` |
| 10 | 799 | 37.0 / 46.5 / 57.5 | 29.0 / 34.5 / 41.2 | 4.4 / 5.3 / 6.4 | OUY Table 3 | `measured` |

By gestational day (OUY Table 2, P50): GSD 16.0 mm at day 42 → 30.5 at day 56 → 43.5 at
day 70 → 49.0 at day 76; YSD 3.6 → 4.6 → 5.1 → 5.5 mm. Linear fit GSD = −29.180 + 1.070 ×
GD (R² 0.796), i.e. ≈ 1.07 mm per day; YSD fit R² only 0.500 (OUY §Results). `measured`;
fits `modelled`.

Other series, as tabulated by OUY (Table 4; `cited`, not read): at gestational days 45 / 55
/ 65, GSD 17.4 / 27.3 / 37.3 mm and YSD 3.6 / 4.2 / 4.8 mm (Papaioannou 2010, n = 4,698,
mostly spontaneous, GA from CRL at 11–13 wk); GSD 14 / 26 / 38 mm (Grisolia 1993, n = 248);
YSD 2.7 / 3.1 / 3.5 mm (Lindsay 1992, n = 327). OUY notes that YSD differs by calliper
placement (inner vs outer wall; §Discussion). The Papaioannou abstract (read) confirms
"significant quadratic associations between CRL, GSD, YSD and gestation" at 6–10 weeks, no
values (**abstract only**).

The sac is measured to the inner edge of the trophoblast — i.e. it is the **chorionic
cavity**, the cavity of the child's own outer shell, not the uterus. Its growth from ≈19 to
≈47 mm (P50) between 6 and 10 weeks GA is a linear growth of ≈7.5 mm per week (OUY's
GW model, slope 7.492), while the embryo (CRL) goes from ≈3.5 to ≈34.5 mm (**mine**,
reading the table: in week 6 the sac is ≈5× the embryo's length; by week 10 ≈1.35×).

### 3b. Yolk sac: peak and fading

| item | value | age convention | species | setting | n | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- |
| yolk-sac diameter course | "increases from around 3 mm at 5 weeks gestational age to a peak of nearly 6 mm at 10 weeks. After that it begins to degenerate, reducing to a diameter of just over 4 mm by 12 weeks" | GA | human | women, ultrasound | not given | BUR25 §1.2 (citing Jauniaux et al. 1991c) | `cited` |
| enlarged yolk sac | in embryonic demise the yolk sac "may continue to function for several days and becomes abnormally larger (>6 mm)"; one missed miscarriage at 9 wk with a 9 mm sac; normal at 9 wk: 4 mm (Fig. 2) | GA | human | ultrasound | 2 images | BUR25 §1.2, Fig. 2 | `cited` / illustrative |
| after the first trimester | "the yolk sac degenerates and is often absent at birth" | — | human | review | — | ROS20 §Introduction | `cited` |
| no contact with the chorion | the secondary yolk sac "never makes contact with the inner surface of the chorionic sac"; it floats in the coelom on "a relatively long vitelline duct" | — | human | review | — | BUR25 Abstract; ROS20 | `consensus` |
| function (a reading of the authors) | "the early placental villi, coelomic cavity and yolk sac combine to function physiologically as a choriovitelline placenta during the first weeks of pregnancy" | first trimester | human | review, proposal | — | BUR25 Abstract, §1.5 | `inferred` (authors' hypothesis; "there are currently no" direct human transport data, §1.6) |
| coelomic vs amniotic fluid (first trimester) | total protein median 70.00 g/L maternal serum, 3.09 coelomic, 0.13 amniotic; hCG mean 67,553 / 189,866 / 1,000 IU/L; AFP 5.9 / 18,696 / 22,890 kIU/L | first trimester (weeks not given in the table) | human | samples at termination (cited studies) | not given | BUR25 Table 1 (Gulbis 1992; Jauniaux 1993) | `cited` |

### 3c. Amnion versus chorionic cavity; fusion

| item | value | age convention | species | setting | n | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- |
| normal timing of fusion | "As gestation advances, particularly around 14–16 weeks, the amniotic cavity enlarges and eventually fuses with the chorion, obliterating the coelomic cavity and forming the fetal membranes" | GA (LMP adjusted by CRL) | human | introduction, two references | — | LIN25 §Introduction | `cited` / `consensus` |
| still separate at 16 wk | 91 of 325 (28.00 %) had "a distinct hypoechoic space between the amnion and chorion" at 16 wk; all fused (single line) on the scan at 37–42 wk | GA | human | women, ultrasound (Voluson E10), low-risk singletons, Tianjin | 325 | LIN25 §Results | `measured` |
| inclusion | "freely separated amniotic membranes" seen at 11–13+6 wk was an inclusion criterion — i.e. separate amnion at 11–13 wk is the normal finding | GA | human | women | 331 enrolled | LIN25 §Ultrasound evaluation | `measured` (as inclusion) |
| delayed fusion and outcome | preterm birth 8.79 % (8/91) vs 2.56 % (6/234), P = 0.028; adjusted birth weight −172.05 g; membranes histologically alike after birth | GA | human | cohort | 325 | LIN25 Abstract | `measured` (association, small numbers) |
| separation after fusion | "usually detected between 20 and 30 weeks", associated with preterm delivery and rupture | GA | human | introduction | — | LIN25 §Introduction | `cited` |

### 3d. Villi all round, then the disc: chorion frondosum and laeve; the first maternal blood

| item | value | age convention | species | setting | n | method | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| villi over the whole surface | stage 7 (16 d, 7802): "branching villi over whole surface"; 13 d: villi first at the abembryonic pole (8672) | PO days | human | fixed | 1 each | histology | note 18 §2d | `measured` (fixed) |
| maternal arterial connections | "Before the eighth week of pregnancy, maternal arterial connections with the intervillous space are restricted to tortuous networks of intercellular spaces. Only after this period can direct channels be observed. Initially, these are of small caliber, but they become sizable and clearly delineated after 11 to 12 weeks" | gestation, 43–130 days (GA, by inference from obstetric usage; not stated in the abstract) | human | 12 hysterectomy specimens (Boyd collection) | 12 | histology | BUR99 Abstract | `measured` (fixed); **abstract only** |
| "unlikely to be substantial until at least 12 weeks" | — | GA | human | as above | 12 | — | BUR99 Abstract | `inferred` (authors) |
| intervillous oxygen | PO₂ "rises steeply from <20 mmHg at 8 weeks of gestation to >50 mmHg at 12 weeks" | GA (convention not stated in what was read) | human | women at surgical termination, multiparameter probe | 30 (26 in the regression) | probe in the placenta under ultrasound | JAU00 Abstract; §Results (via a WebFetch summary of the PMC page) | `measured`; **abstract only** for the numbers (full-text page summary, not read directly) |
| plugs | "The loosening of some of the arterial plugs at around 10 weeks allows maternal blood to enter the intervillous space"; "direct connections … cannot be observed before the ninth week" | GA | human | discussion | — | — | JAU00 §Discussion (WebFetch summary of PMC page; quotation not verified against the XML, which held only the abstract) | `cited`; quotation unverified |
| intervillous flow on Doppler, normal pregnancies | detected in 9 of 25 at 8–9 wk; 18 of 20 at 12–13 wk (P = 0.001) | GA | human | women, colour Doppler | 65 normal–abnormal pairs | Doppler | JAU03 Abstract | `measured`; **abstract only** |
| where flow starts | "Early flow was restricted to the peripheral regions of most normal placentas"; in missed miscarriage central or throughout | GA 8–13 wk | human | women | 65 pairs | Doppler | JAU03 Abstract | `measured`; **abstract only** |
| chorion laeve | high oxygen at the periphery "may similarly induce local regression of the villi, leading to formation of the chorion laeve" | first trimester | human | — | — | authors' interpretation | JAU03 Abstract | `inferred` (authors' hypothesis) |
| continuous intervillous flow | "detected in all cases with a gestational age > or = 11.7 weeks (n = 18) but never before this time"; hCG peak fitted at 11.24 wk | GA | human | women, colour Doppler | 44 | Doppler | MEU95 Abstract | `measured`; **abstract only** |
| first-trimester nutrition | secretions of the uterine glands reach the intervillous space through openings in the cytotrophoblastic shell, plus maternal plasma "percolating through the aggregates of endovascular trophoblast occluding the spiral arteries"; "Towards the end of the first trimester maternal blood enters the intervillous space freely" | first trimester | human | review figure legend | — | — | BUR25 Fig. 4 legend | `cited` / `consensus` |

**Contested.** Hertig's 9–12-day specimens already show lacunae joined to maternal
sinusoids with "an ooze", mostly plasma, and a red ring at 11–12 d (note 18 §4.3); the
plug story says the arterial inflow of whole blood starts only at ≈10–12 wk GA and first
at the edges. The two are compatible (venous/capillary seepage early, arterial inflow
late; "no direct arterial openings … in presomite embryos", note 18 §4.3), but where the
fact sheet's band says "from about day 9–12 the mother's blood seeps into the embryo's
lacunae", the picture should not show free-flowing blood in the intervillous space before
≈10–12 wk GA (**mine**, joining note 18 and BUR99/JAU00/JAU03/MEU95). Doppler studies before
2000 disagreed (JAU00 §Discussion: "conflicting results", WebFetch summary) — `contested`
historically; the morphological and oxygen data agree with each other.

**Not found with a date:** when the chorion laeve is complete (the frondosum/laeve
division as a measured week) — only the mechanism hypothesis above. The textbook phrase
(villi regress over the side facing the uterine cavity during the third month) was not
checked against a primary source here.

**Connecting stalk to cord.** Not searched to a primary source in this pass; note 18 §2d
records the allantois in 7802 (16 d) and the stalk as the attachment of the disc to the
chorion. The fusion of the stalk with the vitelline duct and the amnion's sheath into the
cord is textbook (`consensus`, unchecked).

## 4. The placenta by week

### 4a. Weight at birth, by completed GA week (delivered placentas)

VIC = Victor et al. 2024 (Denmark, Medical Birth Register 2007–2018). Weighed by the
midwife "on a digital scale, wet from delivery, and without trimming the umbilical cord or
the membranes, and with no form of fixation" (VIC §Material and methods). Live singleton
births 22+0 to 42+6 wk; stillbirths, retained placentas, multiples excluded; n = 611,418.
GA is the registered gestational age (method of dating not stated in what was read;
Danish practice is ultrasound dating — `inferred`). **The preterm rows are placentas of
babies born early, not of the ongoing pregnancies at that week** — a growth curve of
normal placentas in utero cannot be read off them (`inferred`).

VIC Table 1 (g):

| GA wk | P5 | P10 | P50 | P90 | P95 | N | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 22 | 140 | 160 | 220 | 360 | 409.5 | 122 | `measured` |
| 24 | 128 | 166 | 260 | 408 | 480 | 157 | `measured` |
| 26 | 150 | 180 | 300 | 420 | 520 | 283 | `measured` |
| 28 | 180 | 200 | 350 | 530 | 621 | 479 | `measured` |
| 30 | 243.5 | 280 | 410 | 590 | 670 | 808 | `measured` |
| 32 | 280 | 310 | 450 | 600 | 670 | 1,373 | `measured` |
| 34 | 340 | 380 | 520 | 710 | 780 | 3,987 | `measured` |
| 36 | 400 | 430 | 590 | 790 | 870 | 11,506 | `measured` |
| 37 | 410 | 450 | 620 | 830 | 910 | 28,190 | `measured` |
| 38 | 450 | 490 | 650 | 850 | 920 | 82,685 | `measured` |
| 39 | 460 | 500 | 650 | 850 | 920 | 137,204 | `measured` |
| 40 | 480 | 510 | 670 | 860 | 930 | 178,068 | `measured` |
| 41 | 500 | 530 | 690 | 890 | 950 | 133,626 | `measured` |
| 42 | 500 | 540 | 700 | 900 | 970 | 22,301 | `measured` |

(Odd weeks 23–35 are in VIC Table 1 and were read; e.g. 29 wk P50 370, 33 wk 490, 35 wk
550 g.) VIC reports rounding to the nearest 10 g in part of the data (§Discussion).

Other weight standards, by abstract or secondary report only:

| source | value | convention | n | locator | warrant |
| --- | --- | --- | --- | --- | --- |
| Almog 2011 (Montreal; trimmed placentas) | median term placental weight 679 g (male), 668 g (female) | term | not given in HAY | HAY §BW:PW ratio | `cited` |
| Molteni 1978 | mean placental weight and F/P ratio "continued to increase through 42 weeks" in AGA and LGA; SGA placentas flat after 36 wk | GA 23–43 | 2,000 | MOL78 Abstract | `measured`; **abstract only** |
| Hayward collation (Manchester, trimmed, AGA term) | P10 / P50 / P90 = 408 / 520 / 642 g | term | 210 | HAY Fig. 4 legend | `measured` (collated) |

**Trimmed versus untrimmed.** Danish (VIC) and Ontario (MAC) placentas include cord and
membranes; Almog and Hayward's are trimmed. The difference is roughly 100–150 g at term on
these numbers (VIC P50 670 g at 40 wk vs HAY P50 520 g; **mine**, populations differ too).
Textbook "500–600 g" (note 07) sits between.

### 4b. Placental-to-fetal weight ratio

| item | value | convention | n | locator | warrant |
| --- | --- | --- | --- | --- | --- |
| direction of change | PWR (placenta ÷ birth weight) decreases "with increasing gestational age", and its dispersion narrows | GA 22–42 completed weeks | 41,441 (London, Ontario, 2001–2011; untrimmed, cord and membranes, cord-blood segment included) | MAC Abstract, §Methods | `measured` (curves in figures, not read for values) |
| median at 40 wk | 0.1938 (male), 0.1981 (female) | GA | as above | MAC §Discussion | `measured` |
| "BW:PW ratio doubles from week 24 of pregnancy to term"; at term "birthweight is 5–7 times greater than placental weight" | GA | cohorts (Almog 2011; Wallace 2013, n > 89,000, untrimmed, 24–43 wk) | HAY §2 | `cited` |
| AGA term, trimmed | BW:PW P10 / P50 / P90 = 5.2 / 6.6 / 7.5 | term | 210 | HAY Fig. 4 legend | `measured` (collated) |

My arithmetic (**mine**, `inferred`): VIC P50 placenta ÷ WHO estimated-fetal-weight P50
(note 23 §2e, Kiserud) — 24 wk 260/665 ≈ 0.39; 28 wk 350/1,189 ≈ 0.29; 32 wk 450/1,901 ≈
0.24; 36 wk 590/2,745 ≈ 0.21; 40 wk 670/3,617 ≈ 0.19. This mixes a Danish birth register
of early-born babies' placentas with a WHO ultrasound formula weight of fetuses still in
the womb; it agrees with MAC at 40 wk and with HAY's "doubles from week 24" (0.39 → 0.19),
but is an order-of-size line only.

### 4c. Size in the living woman: volume, thickness, extent

| item | value | GA convention | setting | n | method | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- |
| volume | "mean placental volume at 16 weeks is approximately 200 cm3 and increases to a mean of 1000 cm3 by term" | GA (weeks' gestation) | women, Washington DC, healthy singletons with verified normal outcome | 169 women, 261–269 scans | MRI (T2-weighted, manual segmentation); centile curves by quantile regression (Fig. 3; Supplemental Table 1 not held) | AND21 §Results | `measured`; curve values only from the text |
| elongation (greatest extent) | mean 110 mm at 16 wk → 200 mm at term | GA | as above | 261 | MRI | AND21 §Results | `measured` |
| thickness (MRI) | mean 42 mm → 58 mm over 16–40 wk | GA | as above | 261 | MRI | AND21 §Results | `measured` |
| thickness (ultrasound), global P50 | 12 wk 13.2 mm; 16 wk 18.1; 20 wk 20.9; 24 wk 25.0; 28 wk 29.0; 32 wk 33.1; 36 wk 36.0; 40 wk 39.9 mm | GA | pooled women, 20 studies (mostly African and South Asian) | 7,955 participants | 2D ultrasound, weighted mean ± SD → normal percentiles | ALI26 Table 4 | `modelled` from pooled `measured`; P50 ≈ GA in mm up to ≈36 wk (**mine**, reading) |
| thickness (ultrasound), spread at 40 wk | P5 36.2, P95 43.6 mm (global) | GA | as above | per-week n for the global table not read (African subset at 40 wk: 57 women, 5 studies) | — | ALI26 Table 4; Suppl. Table 4a | `modelled` |

**Contested — thickness.** MRI 42–58 mm (AND21) vs ultrasound 18–40 mm over the same weeks
(ALI26), textbook "~3 cm" at term (note 07). AND21's thickness is a whole-organ
segmentation metric (the definition was not read in detail); ultrasound measures the
thickness at the cord insertion or the thickest point. The two are not interchangeable
(`inferred`). Neither series gives a delivered-placenta diameter; textbook 15–25 cm
(note 07) remains `consensus`. AND21's 200 mm "elongation" at term is in the upper part of
that range.

**Not obtained:** a whole-pregnancy volume chart from the first trimester (Pediatric
Radiology 2018, PMID 30027370, abstract seen only through a search-engine summary — not
used); the 2025 MRI z-score chart PMC12881100 (download failed twice; values seen only in a
search-engine summary — not used).

### 4d. Inside: villous surface, villous and capillary length by week

MAY03 = Mayhew 2003: stereology on placentas collected at 12–41 weeks of gestation (GA as
"weeks of gestation"; convention not stated), corrected for shrinkage with maternal red
cells; peripheral villi only (§Materials and methods, §Results). Group means (CV %),
Table 1 (`measured` on fixed tissue):

| GA group | n | villous volume (cm³) | villous surface (m²) | villous length (km) | capillary volume (cm³) | capillary surface (m²) | capillary length (km) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 12–16 | 11 | 31.8 (30 %) | 0.86 (29 %) | 3.96 (35 %) | 2.25 (54 %) | 0.44 (63 %) | 12.8 (64 %) |
| 17–21 | 8 | 37.2 (32 %) | 1.09 (30 %) | 5.30 (33 %) | 3.73 (48 %) | 0.79 (36 %) | 23.0 (52 %) |
| 22–26 | 11 | 106 (39 %) | 4.17 (43 %) | 25.8 (50 %) | 13.4 (47 %) | 2.93 (50 %) | 76.2 (56 %) |
| 27–31 | 17 | 127 (24 %) | 5.52 (26 %) | 38.6 (30 %) | 20.6 (40 %) | 4.31 (44 %) | 114 (44 %) |
| 32–36 | 23 | 186 (21 %) | 8.68 (20 %) | 64.2 (26 %) | 38.1 (30 %) | 8.21 (24 %) | 228 (23 %) |
| 37–41 | 20 | 226 (22 %) | 11.3 (21 %) | 82.7 (20 %) | 49.2 (38 %) | 11.1 (41 %) | 325 (36 %) |

Capillary volume density in peripheral villi 7.0 % at 12–16 wk → 21.4 % at term (MAY03
§Villous capillarization). "Villous growth and fetal angiogenesis involve increases in
overall length rather than calibre" (MAY03 Abstract, via the journal page).

- "12–14 m²" at term is the round review figure (Burton & Fowden 2015, via a search-engine
  excerpt; not read — `cited`); MAY03's measured term mean is 11.3 m² for peripheral villi.
- A capillary length of "550 km" was **not found** in any source read; MAY03 gives 325 km
  (CV 36 %). Any "550 km" in project material is unsourced.

### 4e. Blood flow to the placenta from the child's side

| item | value | GA convention | setting | n | method | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- |
| combined cardiac output | "on average 400 mL/min/kg" | GA 18–41 wk | women, low-risk, Bergen | 212 | Doppler/diameter at both ventricular outlets | KIS06 Abstract | `measured`; **abstract only** |
| share to the placenta | "on average 32%, while after 32 weeks it was 21%"; "one third … in most of the second half of pregnancy, and one fifth near term" | GA | as above | 212 | intra-abdominal umbilical vein flow ÷ CCO | KIS06 Abstract | `measured`; **abstract only** |
| umbilical vein flow | "increased exponentially from 97.3 mL/min at midgestation to 529.1 mL/min at 38 weeks"; per kg fetal weight "did not change significantly" | GA 20 wk – term | women, Milan | 70 (cross-sectional) | triplex ultrasound, validated in 7 ewes | BAR99 Abstract | `measured`; **abstract only** |
| umbilical vein flow, longitudinal | absolute flow rises "continuous[ly] … until term", flow per kg falls | GA 19–42 wk | women, Tromsø | 130 women, 511 observation sets | serial Doppler, 4-weekly | ACH05 Abstract | `measured`; **abstract only**, values not in abstract |

**Contested:** per-kilogram umbilical flow constant (BAR99, cross-sectional) vs falling
(ACH05, longitudinal; KIS06's falling placental fraction points the same way).

## 5. Membranes

| item | value | convention | species | setting | n | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- |
| layers | "a thick, cellular chorion covering an interior thin, amnion comprised of a dense layer of collagen fibrils" | term | human | modelling paper, introduction | — | VER17 §Introduction (refs 9, 10 there) | `cited` |
| thickness, layers | "the average thickness of the chorion (188 μm) is greater than that of the amnion (44 μm)" | term | human | cited mechanical studies | not given | VER17 §2.1 (refs 10, 41) | `cited` |
| thickness, whole membrane | 600 µm assumed (from Buerzle 2013); bilayer model total 232 µm | term | human | model input | — | VER17 §2.1 | `cited` / `modelled` (two values in one paper: method-dependent) |
| chorion in preterm prelabour rupture | reduced to 114.9 µm "replicating recent clinically observed thickness values in cases of PPROM" (Fortner 2014) | preterm | human | model input | — | VER17 §2.4 | `cited` |
| stiffness | amnion Young's modulus 21 MPa, chorion 2.3 MPa — the thin amnion carries the load | term | human | cited | — | VER17 §2.1 | `cited` |
| weak zone over the cervix | in prelabour term membranes (repeat caesareans), a 10-cm zone centred on the cervical mark had mean rupture strength 55 % of the rest, with MMP-9 up, TIMP-3 down, PARP cleavage | term, before labour | human | delivered membranes | not in what was read | EKH05 (Biol Reprod 72:720; abstract via a search-engine summary) | `measured`; **abstract only (secondary)** |
| weak zone and the tear line | after spontaneous rupture the comparable zone lies on the tear line; strength 60 % of the rest (P < .001) | term, vaginal births | human | delivered membranes | not read | EKH06 (J Soc Gynecol Investig 13:191; search-engine summary) | `measured`; **abstract only (secondary)** |
| weak zone size | "a zone of 119.4 cm2 as previously reported" (used as the zone's diameter in the model) | term | human | model input | — | VER17 §2.5 | `cited` |
| amnion–chorion fusion | ≈14–16 wk; 28 % still separate at 16 wk; all fused at 37–42 wk | GA | human | ultrasound | 325 | §3c above (LIN25) | `measured` / `cited` |
| rupture before term | "approximately 3% of pregnancies are affected by rupture earlier than 37 weeks"; PPROM "the cause of one third of all premature births" | GA | human | cited | — | VER17 §Introduction (refs 3, 4) | `cited` |

**Area of the membranes at term:** not found in any source read. **Mine (`inferred`,
geometry only):** a sac lining a uterine cavity of 15–20 cm internal diameter would be of
the order of 700–1,250 cm² as a sphere (4πr², r = 7.5–10 cm), minus the placental disc
(≈ π × 10² ≈ 300 cm² for a 20 cm disc) — an order of size, not a measurement.

**What the membranes do late in pregnancy.** In what was read: they carry the fluid's
pressure, the amnion being the strong layer (VER17); they are the intramembranous route by
which fluid returns to the fetal blood across the placental surface (§7); and before
labour a zone over the cervix remodels and weakens (EKH05) — the authors' reading is that
it is where rupture begins (`inferred`, authors).

**When they rupture, relative to labour**

| item | value | convention | setting | n | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- |
| "early ROM" in spontaneous labour, nulliparas | rupture at < 4 cm in 24.4 % (109 of 447); ≥ 4 cm in 338 | term, after spontaneous onset | Korea, single centre | 447 | LEE10 Abstract | `measured`; **abstract only** |
| historical series, 1,001 uncomplicated term births | intact until full dilatation 40 %; ruptured spontaneously before regular pains ("dry labors") 31 %; intact only to 4–7 cm 29 % (11 % spontaneous, 18 % artificial) | term | AJOG 1930s (S0002-9378(36)90119-9); full citation **not obtained** (403) | 1,001 | search-engine excerpt of the abstract | `cited`; **secondary**; pre-amniotomy era — not a modern share |
| birth "en caul" (in the intact sac) | **no incidence found**; the only papers read are preterm caesareans done en caul on purpose (24 infants, 24–32 wk; 23 neonates ≤ 32 wk) | — | case series | 24; 23 | ABO99, LIN10 Abstracts | `measured` (practice reports, not frequencies) |
| intact membranes in the MRI births | 1 of 7 (note 21 §1, note 24); intact at mid-pelvis in the open-MRI birth (note 28 §2c) | second stage | MRI | 7; 1 | notes 21, 24, 28 | `measured` |

"About 1 in 80,000 births en caul" circulates; **no source read gives it** — do not use.

## 6. The cord

Length by week is held (note 23 §3 Linde; note 27 §9 Georgiadis) and not repeated.

### 6a. Wharton's jelly by week (cross-section on ultrasound)

BAR11 = Barbieri et al. 2011: 2,189 low-risk pregnancies, Campinas (Brazil), GA by
ultrasound ("GA-US"), 13–40 completed weeks; WJ area = cord cross-section minus vein minus
both arteries; third-degree polynomial percentiles. `measured`; percentiles `modelled`.

| GA wk | P10 (mm²) | P50 (mm²) | P90 (mm²) | n | locator |
| --- | --- | --- | --- | --- | --- |
| 13 | 8.81 | 16.30 | 30.15 | 18 | BAR11 Table 2 |
| 16 | 18.34 | 33.84 | 62.43 | 60 | BAR11 Table 2 |
| 20 | 36.23 | 66.83 | 123.25 | 110 | BAR11 Table 2 |
| 24 | 54.46 | 100.44 | 185.23 | 60 | BAR11 Table 2 |
| 28 | 66.68 | 122.97 | 226.77 | 92 | BAR11 Table 2 |
| 32 | 71.20 | 131.30 | 242.15 | 101 | BAR11 Table 2 |
| 36 | 70.97 | 130.88 | 241.36 | 102 | BAR11 Table 2 |
| 40 | 70.58 | 130.37 | 240.83 | 59 | BAR11 Table 2 |

"The area of WJ increased according to gestational age (R2 = 0.64), stabilizing from the
32nd week onwards"; correlated with estimated fetal weight up to 26 weeks (R = 0.782),
not after (BAR11 Abstract). Equation: log10(WJ) = −1.4307 + 0.2986 GA − 0.008 GA² + 0.00008
GA³ (BAR11 Table 2 footnote). Ghezzi 2001 (659 fetuses, 15–42 wk): WJ area "increases with
advancing gestational age and correlates with fetal size up to 32 weeks" (SHE21, `cited`).

**Cord diameter.** RAI99 (n = 557, abstract) gives y = −10.0563 + 1.4265x + 0.0194x² for
diameter (mm) by GA; **as printed this gives 26 mm at 20 wk and 78 mm at 40 wk, which is
impossible** (my evaluation); with a minus sign on the quadratic term it would give ≈ 10.7
mm at 20 wk and ≈ 16 mm at 40 wk (**mine, a conjecture about a misprint — not usable**).
The abstract's area equation is likewise implausible as printed. First trimester: cord
diameter "increased gradually between 8 and 15 weeks" (r = 0.78 with GA; Ghezzi 2001, in
SHE21, `cited`). A cord diameter value by week from a read source: **not obtained**. If one
treats the WJ-area P50 as roughly the whole cross-section (vessels add ≈ 50–60 mm² at term
if vein ≈ 8 mm and arteries ≈ 4 mm — figures seen only in a search-engine summary, not
read), a circle of ≈ 180–190 mm² has a diameter of ≈ 15 mm (**mine**, order of size).

### 6b. Vessels; origin

| item | value | convention | locator | warrant |
| --- | --- | --- | --- | --- |
| allantoic vessels | two arteries and one vein "penetrate the placenta and connect with the villous vessels during the third post-conception week"; the second umbilical vein atrophies "during the second month" | PF | SHE21 §Introduction (ref 1: Benirschke textbook) | `cited` / `consensus` |
| Wharton's jelly | "derived from extraembryonic mesoblast"; "subamniotic connective tissue" | — | SHE21 §Introduction | `cited` |
| single umbilical artery | 0.63–1 % of newborns; 3.3 % of euploid fetuses at 11–14 wk (21/634) | birth; GA | SHE21 (Rembouskos) | `cited` |
| cord lengthening | "with gradual backward prolapse of the embryo into the amniotic sac"; "Gradual lengthening … during the first trimester is accompanied by coiling" | first trimester | SHE21 §Introduction | `cited` |

Vessel diameters by week (Weissman 1994, Raio): **not read** — wanted.

### 6c. Coiling — index and direction

| item | value | setting | n | locator | warrant |
| --- | --- | --- | --- | --- | --- |
| coiling index (UCI = complete coils ÷ length in cm) | mean 0.21 ± 0.07 coils/cm; P10 0.1, P90 0.3 | consecutive live births, delivered cords | 100 | STR94 Abstract | `measured`; **abstract only** |
| UCI, uncomplicated pregnancies only | mean 0.17 coils/cm ("SD 0.009" as printed — implausibly small, probably SE or misprint); right-skewed; no correlation with GA at delivery, sex or birth weight | delivered cords | 122 | VDI02 Abstract | `measured`; **abstract only** |
| UCI, unselected term | 0.20 (SD 0.09) coils/cm; constant 37–42 wk | delivered, Cambridge | 861 | PAT10 Abstract | `measured`; **abstract only** |
| direction | left twist outnumbers right 7 : 1; 5 % no twist | singleton placentas | 2,801 | LAC87 Abstract | `measured`; **abstract only** |
| direction | left 79 % vs right 16.4 % | unselected term | 861 | PAT10 Abstract | `measured`; **abstract only** |
| handedness | twist direction "independent of the handedness of the child as well as the mother" | 45 children at 3–4 y | 45 | LAC87 Abstract | `measured`; **abstract only** |
| absent twist | more frequent with single artery, fetal death and twins — authors read reduced fetal movement as impeding twisting | — | — | LAC87 Abstract | `inferred` (authors) |
| under-/overcoiling | below P10: fetal death OR 3.35, spontaneous preterm OR 2.16 …; above P90: asphyxia OR 4.16 …; undercoiling with dextral, overcoiling with sinistral coiling | 885 | DEL06 Abstract | `measured` (associations); **abstract only** |
| hypercoiled patterns | > 3 coils/10 cm: rope 52 %, undulating 26 %, segmented 19 %, linked 3 % | 318 hypercoiled cords | ERN13 Abstract | `measured`; **abstract only** |

"Left" in LAC87 and PAT10 is the pathologists' convention for the helix (the abstracts do
not define it); "sinistral" (DEL06) is the same term in another vocabulary. For drawing:
a cord at term carries ≈ 0.2 coils per cm, i.e. ≈ 11–12 turns over a 57–60 cm cord
(**mine**, 0.2 × 57.5–60), most of them left-handed.

## 7. Amniotic fluid — who makes it, and how fast it turns over

Volumes by week: Brace & Wolf 1989 is held and computed in note 27 §8 (**not re-derived**).
Measured at term: note 23 §7 (median 450 mL at elective caesarean, n = 17).

MAG11 = Magann, Sandlin, Ounpraseuth 2011 (*J Ultrasound Med*, state-of-the-art review;
PDF from a mirror). Every number below is `cited` by MAG11 from its references; **species
marked**; GA in weeks' gestation.

| stage / route | value | species | locator (MAG11 page) | warrant |
| --- | --- | --- | --- | --- |
| first trimester, source | "substantial amounts of amniotic fluid are present before the establishment of fetal urine production"; likely active solute transport across the amnion with water following; "may also arise as a transudate of plasma across fetal nonkeratinized skin or from the mother across the uterine deciduas and/or the placental surface" | human (reasoning) | p. 1574 | `cited`; "Little is known" (MAG11) |
| first trimester, coelom vs amnion | coelomic fluid richer than amniotic fluid in protein, hCG, ferritin; transfer through the amnion "limited" | human | BUR25 Table 1, §1.4 | `cited` |
| skin closes | fetal skin "keratinizes at 22 to 25 weeks' gestation", stopping water movement across skin | human | p. 1574 | `cited` |
| urine begins | "first enters the amniotic space at 8 to 11 weeks' gestation and constantly increases" | human | p. 1574 | `cited` |
| urine per kg | ≈ 110 mL/kg per 24 h at 25 wk; ≈ 190 mL/kg per 24 h at 39 wk | human (bladder ultrasound) | p. 1574 | `cited` |
| urine at term | "The best estimate … at term is 700 to 900 mL per day" | human (bladder ultrasound) | p. 1574 | `cited` |
| swallowing begins | "around 8 to 11 weeks' gestation" (with urine) | human | p. 1574 | `cited` (cf. note 27: swallowing first seen 12+4 wk GA, de Vries) |
| swallowing near term | "an estimated average of 210 to 760 mL per day" | human | p. 1574 | `cited`; "few human studies" |
| lung fluid | outflow ≈ 200–400 mL/day; ≈ 50 % enters the amniotic fluid, the rest swallowed as it leaves the trachea → net 100–200 mL/day; human amount "has not been quantified" | **sheep** (near term) | p. 1575 | `cited` (`seen in sheep`) |
| intramembranous absorption | ≈ 200–500 mL/day, across fetal vessels on the placental surface | **sheep** (near term) | p. 1575 | `cited` (`seen in sheep`) |
| balance | urine + lung fluid − swallowing leaves "approximately 400 mL in excess", removed by the intramembranous route | human/sheep mixed | p. 1575 | `cited` / `modelled` |
| transmembranous (to the mother through the uterine wall) | "only 10 mL per day in late gestation" | **sheep** | p. 1575 | `cited` |
| composition | 98–99 % water; osmolality falls to 250–260 mOsm at term (dilute fetal urine) | human | p. 1574 | `cited` |

My arithmetic (**mine**, `inferred`): at term ≈ 700–900 mL urine/day into ≈ 500–900 mL of
fluid (note 27 §8; note 23 §7) means the volume is passed through the child's own body
roughly once a day — a turnover of the order of a day, not a week.

## 8. The end — cord, third stage, the placenta born, the stump

### 8a. The cord after birth

| item | value | time convention | setting | n | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- |
| venous flow in the cord (delayed clamping) | no flow in 10 %; flow stopped at median 4:34 min (IQR 3:03–7:31) in 57 %; continued until clamping at 5:13 (2:56–9:15) in 33 % | min:s after birth | term vaginal births, Doppler mid-cord, Leiden | 30 | BOE15 Abstract | `measured`; **abstract only** |
| arterial flow | none in 17 %; stopped at 4:22 (2:29–7:17) in 40 % "while cord pulsations were still palpable"; continued to clamping 5:16 (3:32–10:10) in 43 % | min:s | as above | 30 | BOE15 Abstract | `measured`; **abstract only** |
| pattern | venous flow "intermittent, increasing markedly during large breaths or stopping and reversing during crying, but then became continuous"; arterial flow towards placenta or bidirectional; "Umbilical flow is unrelated to cessation of pulsations" | — | as above | 30 | BOE15 Abstract | `measured`; **abstract only** |
| placental transfusion, weighed | mean 116 g (95 % CI 72–160) B-spline / 87 g (64–110) inspection ≈ 110 mL / 83 mL; "usually complete by 2 minutes, but sometimes continued for up to 5 minutes"; ≈ 24–32 mL/kg, 30–40 % of total potential blood volume | from birth | term births, Bradford, babies weighed with cord intact | 26 | FAR11 Abstract | `measured`; **abstract only** |
| clamping in the Leboyer trial | median 180 s vs 45 s; residual placental blood 68 vs 53.5 mL | s | RCT | 54 | note 28 §7 | held |
| expectant management | "no cord clamping until pulsation ceased" (protocol) | — | Hinchingbrooke RCT | 1,512 | ROG98 Abstract | protocol |

**Correction to note 07 §2f's summary** ("arterial flow ~20–25 s, venous up to ~3 min"):
the one Doppler series read (BOE15) found arterial and venous flow lasting a median of
≈ 4½–5 min where present, and flow unrelated to palpable pulsation; FAR11 found transfer
"usually complete by 2 minutes". The older figure is `contested`.

### 8b. Third stage: how long

| setting | value | n | locator | warrant |
| --- | --- | --- | --- | --- |
| consecutive singleton vaginal births, 11 years (US; management not stated in abstract) | median 6 min, IQR 4–10, geometric mean 6.8; ≥ 30 min in 3.3 %; complications rose after 30 min | 12,979 | COM91 Abstract | `measured`; **abstract only** |
| active management routine (US, ≥ 37 wk) | mean 5.46 (SD 5.4) min, median 4; P90 9, P95 13, P99 28 min; PPH risk up from 20–24 min | 7,121 | FRO16 Abstract | `measured`; **abstract only** |
| active management, oxytocin at the anterior shoulder | PPH risk OR 2.1 at 10 min, 4.3 at 20, 6.2 at 30; best cut-off 18 min | 6,588 | MAG05 Abstract | `measured`; **abstract only** |
| by GA (actuarial) | 90 % delivered spontaneously by 180 min at 20 wk, 21 min at 30 wk, 14 min at 40 wk; retained placenta 2.0 % overall | 45,852 (≥ 20 wk) | DOM95 Abstract | `measured` / `modelled` (life table); **abstract only** |
| **physiological vs active, RCT** | median 15 min (physiological) v 5 min (active); PPH 17.9 % v 5.9 % | 1,695 (849 / 846) | PRE88 Abstract (Bristol) | `measured`; **abstract only**; "just under half" of the physiological arm achieved physiological management |
| physiological vs active, RCT | PPH 16.5 % expectant v 6.8 % active; duration not in abstract | 1,512 | ROG98 Abstract (Hinchingbrooke) | `measured`; **abstract only** |
| Cochrane | 7 trials, 8,247 women; active management reduces PPH > 1,000 mL (RR 0.34); "mean length of third stage" is an outcome but its pooled value was **not read** | 8,247 | BEG11 Abstract | `measured` (meta-analysis); **abstract only** |

### 8c. How the placenta separates

| item | value | n | locator | warrant |
| --- | --- | --- | --- | --- |
| three sonographic phases | "(1) latent = interval between delivery of the fetus and beginning placental separation; (2) detachment = mono- or multiphasic shearing off of the placenta and (3) expulsion = interval between completed separation and vaginal delivery" | 62 | KRA00 Abstract | `measured` (qualitative); **abstract only** |
| maternal flow at the site | in 57 normal separations blood flow between placenta and myometrium "ceased immediately after delivery of the fetus during the latent period"; persisting flow in 4 accreta | 62 | KRA00 Abstract | `measured`; **abstract only** |
| image of a placenta leaving | two MRI frames (one birth) | 1 | note 28 §2c | held |

Phase durations (Herman 1993, the original dynamic-ultrasound study) — **not read**,
wanted.

### 8d. The placenta and membranes as born

At birth the delivered placenta is the VIC/MAC weight of its week (§4a; term P50 ≈ 650–
700 g untrimmed with cord and membranes; trimmed ≈ 520 g in one AGA series, HAY), with
11 m² of villous surface and ≈ 300 km of capillary (MAY03, fixed tissue). Its "collapsed"
state matters for any picture: note 21 §11 warns, of fixed and perfused term tissue, that
"The in-vivo placenta, full of maternal blood, is not what was measured". MRI volume
near term ≈ 1,000 cm³ (AND21) includes blood-filled intervillous space; a 650 g delivered
placenta at density ≈ 1 has ≈ 650 cm³ (**mine**) — the living organ is roughly half as
large again.

### 8e. The stump

| item | value | setting | n | locator | warrant |
| --- | --- | --- | --- | --- | --- |
| separation, dry cord care | mean 4.78 days | Bangladesh, community, mothers' report | 380 (of 29,760 randomised) | MUL13 Abstract | `measured`; **abstract only** |
| with 4 % chlorhexidine | single cleansing 6.90 d; multiple 7.49 d ("∼50%" longer); no link with omphalitis | as above | as above | MUL13 Abstract | `measured`; **abstract only** |
| other trials (dry care 5–8 d means) | seen only in search-engine summaries | — | — | — | not used |

The stump's drying and falling off is the last visible part of the periphery on the
child's body. The biology of separation (drying, demarcation, inflammatory cells) was not
searched to a source.

## 9. Twins — how the periphery is shared

| item | value | locator | warrant |
| --- | --- | --- | --- |
| MZ pairs | "about two-thirds (70–74 %) are monochorionic … and one-third (35–30 %) are dichorionic" [sic: 30–26 % would close to 100]; "1–2 % of MZ twin pairs are monoamniotic" | MAR16 §Introduction (citing Hall 2003) | `cited` |
| all twin pairs, Caucasian populations | ≈ 17 % MZ monochorionic, ≈ 9 % MZ dichorionic, ≈ 74 % DZ dichorionic; "varies widely" | MAR16 §Introduction (citing Petterson 1998) | `cited` |
| what is shared | monochorionic twins "share a single placenta"; dichorionic twins have separate chorions, with "the same or different placentas" (fused discs) | MAR16 Fig. 1 legend | `consensus` |
| by stage of splitting | split at 2 cells → dichorionic diamniotic; inner cell mass → monochorionic diamniotic; disc → monoamniotic (≈ 4 % of MZ); conjoined ≈ 1 in 400 MZ | note 18 §4 item 10 (ORM87) | held |
| population, Nova Scotia | 1,008 twin pregnancies, chorionicity by histology; monochorionic: higher perinatal mortality (RR 2.5) | DUB02 Abstract | `measured`; **abstract only** |
| contact through the membranes | note 14 §4 | held |

"(35–30 %)" is printed so in MAR16; with 70–74 % monochorionic the complement is 26–30 %
(**mine**). The ≈ 4 % (ORM87) vs 1–2 % (Hall) monoamniotic share is `contested`.

## 10. One table across the pregnancy

Rows by stage. **GA** throughout except the first three rows (PO days, fixed specimens;
GA ≈ PO + 14 d, **mine**). Each cell carries its source; "—" = nothing in any note. The
fetal column repeats earlier notes for comparison only. Preterm placental weights are of
babies born at that week (§4a caution).

| stage | sac / cavities | yolk sac | placenta | cord | fluid | centre (embryo / fetus) |
| --- | --- | --- | --- | --- | --- | --- |
| PO 7–8 (≈ GA 3w0–3w1, mine) | conceptus 0.3–0.45 mm; chorionic cavity ≈ 0.2–0.3 mm; amnion a cleft ≤ 0.05 mm (note 18 §2d; fixed) | none | trophoblast 3–90 µm thick, no lacunae / first lacunae (note 18) | — | — | disc ≈ 0.1 mm (note 18) |
| PO 9–12 (≈ GA 3w2–3w5, mine) | conceptus 0.4 → 0.96 mm; chorionic cavity to 0.55 mm; exocoelom (primary yolk sac) the largest space, to 0.41 × 0.29 × 0.47 mm (note 18; fixed) | primary yolk sac forms "around days 9–10 p.c." (BUR25) | lacunae join maternal sinusoids, plasma "ooze"; red ring ≈ 1 mm at 11–12 d (note 18) | — | — | disc 0.1–0.2 mm |
| PO 13–17 (≈ GA 3w6–4w3, mine) | conceptus 1.0–2.7 mm (× 3.75 in 7802); chorionic cavity 0.8–1.8 mm; villi over the whole surface by 16 d (note 18) | secondary yolk sac 0.1–0.3 mm (note 18); forms "days 12–15 p.c." (BUR25) | primary villi (CS6) | connecting stalk; allantois at 16 d (note 18) | — | disc 0.2–0.4 mm; streak |
| GA 5 wk | — | ≈ 3 mm (BUR25, cited) | — | — | — | — |
| GA 6 wk | sac (GSD) P50 19 mm (14–25.5) (OUY) | 3.7 mm (OUY) | maternal arterial channels not yet open (BUR99) | second umbilical vein atrophies "during the second month" (SHE21; placing it at GA 6 wk is mine) | — | CRL P50 3.5 mm (OUY) |
| GA 8 wk | GSD 36 mm (26.5–46) (OUY) | 4.8 mm (OUY) | intervillous PO₂ < 20 mmHg (JAU00); Doppler flow in 9/25 (JAU03), peripheral | diameter rising 8–15 wk (Ghezzi, cited) | 12 mL (BW89 computed, note 27 §8) | CRL 20 mm (OUY) |
| GA 10 wk | GSD 46.5 mm (37–57.5) (OUY) | 5.3 mm (OUY); peak "nearly 6 mm" (BUR25) | plugs loosening "around 10 weeks" (JAU00, unverified quote) | — | 28 mL (note 27) | CRL 34.5 mm (OUY) |
| GA 12 wk | coelom still present; amnion free (LIN25) | "just over 4 mm", degenerating (BUR25) | PO₂ > 50 mmHg; continuous flow in all ≥ 11.7 wk (MEU95); channels "sizable" after 11–12 wk (BUR99); thickness P50 13 mm (ALI26) | — | 59 mL | Sadler's bin "9–12 wk PF: 5–8 cm" (note 07) — no GA-12 CRL in the notes read |
| GA 14–16 wk | amnion fuses with chorion, coelom closes (LIN25); 28 % not yet at 16 wk | gone or remnant (ROS20: "often absent at birth") | volume ≈ 200 cm³ at 16 wk (AND21, MRI); greatest extent ≈ 110 mm; thickness 18 mm (US) / 42 mm (MRI); villous surface 0.86 m², capillaries 12.8 km (12–16 wk, MAY03) | WJ area 34 mm² at 16 wk (BAR11) | 109–180 mL (note 27) | EFW 90 g at 14 wk (note 23) |
| GA 20 wk | membranes = amnion + chorion (+ decidua), fused | — | thickness 21 mm (US); villous surface ≈ 1.1 m², capillaries 23 km (17–21 wk); umbilical vein flow ≈ 97 mL/min at "midgestation" (BAR99); ≈ ⅓ of fetal output to placenta (KIS06) | WJ 67 mm² (BAR11); length P50 ≈ 33–35 cm at 22 wk (note 27, smoothed, few n) | 373 mL; skin still permeable until 22–25 wk (MAG11) | EFW 330 g |
| GA 24 wk | — | — | born-at-24-wk placenta P50 260 g (VIC); thickness 25 mm; surface 4.2 m², capillaries 76 km (22–26 wk) | WJ 100 mm²; length ≈ 35–37 cm | 591 mL; urine ≈ 110 mL/kg/day at 25 wk (MAG11) | EFW 665 g |
| GA 28 wk | — | — | P50 350 g (VIC); thickness 29 mm; surface 5.5 m², capillaries 114 km (27–31 wk) | WJ 123 mm²; length ≈ 39–41 cm | 773 mL | EFW 1,189 g |
| GA 32 wk | — | — | P50 450 g; thickness 33 mm; share of cardiac output falls to ≈ ⅕ after 32 wk (KIS06) | WJ plateau ≈ 131 mm² from 32 wk; length ≈ 45–47 cm | 868 mL (peak ≈ 33 wk) | EFW 1,901 g |
| GA 36 wk | — | — | P50 590 g; thickness 36 mm; surface 8.7 m², capillaries 228 km (32–36 wk) | length ≈ 52–54 cm | 837 mL | EFW 2,745 g |
| GA 40 wk (term) | sac lines the uterus; membranes amnion ≈ 44 µm + chorion ≈ 188 µm (VER17, cited); weak zone over the cervix (EKH05) | — | untrimmed P50 670 g (P5–P95 480–930) (VIC); MRI volume ≈ 1,000 cm³, extent ≈ 200 mm, thickness 58 mm (AND21) / US 40 mm (ALI26); surface 11.3 m², capillaries 325 km (37–41 wk); umbilical vein ≈ 529 mL/min at 38 wk (BAR99); placenta ÷ birth weight ≈ 0.19–0.20 (MAC) | length P50 57.5–62 cm (note 23); ≈ 0.2 coils/cm, mostly left (STR94, PAT10, LAC87); WJ ≈ 130 mm² | 670 mL (BW89) / 450 mL measured (note 23); urine 700–900 mL/day; swallowing 210–760 mL/day (MAG11) | EFW 3,617 g; birth weight 3.3–3.5 kg |
| birth → minutes | membranes rupture: before labour in a minority (31 % "dry labor" in one historical series; ≈ 24 % before 4 cm in nulliparas in labour, LEE10) | — | maternal flow at the site stops in the latent phase (KRA00); born median 4–6 min (active / unselected) or 15 min (physiological, PRE88) | flow in cord vessels to median ≈ 4½–5 min where present (BOE15); transfer ≈ 80–110 mL, mostly in 2 min (FAR11) | — | first breath, cry (note 28) |
| days 5–8 after birth | — | — | — | stump falls off: mean 4.8 d dry care, ≈ 7 d with chlorhexidine (MUL13) | — | — |

Reading for the zoom ladder (**mine**, `inferred` from the table): the outer shell leads the
centre in size until about 10 weeks GA (GSD 46.5 vs CRL 34.5 mm); thereafter the fetus
outgrows the sac's inner cavity, while the placenta grows to a disc ≈ 20 cm across and
≈ 1 litre in the living woman. The villous surface grows ≈ 13-fold and the capillary length
≈ 25-fold from 12–16 weeks to term (MAY03 group means), against ≈ 40-fold for fetal weight
from 14 to 40 weeks (90 → 3,617 g, note 23): the inner surface of the periphery grows
nearly as fast as the centre's mass.

## 11. What is the child's and what is the mother's

Standing as in `a-beginning/docs/DECISIONS.md` (2026-11-30): the **origin** of each tissue
is biology; **"the child's own body, which dies at birth"** is van der Wal's reading,
adopted by the project. Van der Wal's words, held in note 03 (`emb.bilaminar`): "Bevor wir
geboren werden, haben wir sozusagen zwei Körper: einen zentralen Leib und einen peripheren
Leib." (W10, p. 20) and of the peripheral body: "Er ist ein intrinsischer Teil des
ungeborenen menschlichen Körpers" (W13, p. 8) — `biokinetic`, `claimed`.

| tissue | origin | the child's or the mother's | standing | source |
| --- | --- | --- | --- | --- |
| trophoblast (cyto-, syncytio-, extravillous; the shell; the lacunar walls) | trophectoderm of the blastocyst | the child's (from the fertilised egg) | `consensus` | notes 13, 18; BUR25 |
| lacunae → intervillous space | spaces opened inside the child's syncytium; filled later with the mother's blood | the space is bounded by the child's tissue; the blood in it is the mother's | `consensus`; filling dates `measured` (§3d) | note 18 §4.3; BUR99, JAU00 |
| endovascular trophoblast "plugs" in the spiral arteries | the child's cells inside the mother's vessels | mixed site: child's cells, mother's vessel wall | `consensus` (mechanism of plug dissolution `contested`) | BUR25 Fig. 4; JAU00 |
| villous stroma, chorionic plate, fetal capillaries | extraembryonic mesoderm | the child's | `consensus`; mesoderm's own origin `contested` (§2b) | BUR25; ROS20; note 18 §4.7 |
| amnion | epiblast (culture evidence) vs cytotrophoblast (Hertig) — both from the conceptus | the child's | origin route `contested`; belonging `consensus` | note 18 §4.6 |
| yolk sac (primary, secondary), vitelline duct | hypoblast (+ meshwork of debated origin) | the child's | `consensus`; meshwork `contested` | BUR25; ROS20 |
| exocoelomic (coelomic) fluid | filtered/secreted through the child's villi from maternal plasma and gland secretions | fluid inside the child's shell, of maternal provenance | `cited` | BUR25 §1.4 |
| amniotic fluid | early: transudate/secretion (amnion, skin, possibly decidua/placental surface); from 8–11 wk the child's urine; lung fluid; resorbed via the child's swallowing and placental surface | inside the child's sac, made mostly by the child in the second half | `cited` (MAG11), partly sheep | §7 |
| cord: vessels, Wharton's jelly, amniotic sheath | allantoic vessels; extraembryonic mesoblast; amnion | the child's | `consensus` | SHE21 |
| decidua (basalis, capsularis, parietalis) | the mother's endometrium | the mother's | `consensus` | notes 13, 18 |
| maternal blood in the intervillous space | the mother's | the mother's | `consensus` | — |
| the born placenta | villous tree and chorionic plate (child's) + basal plate with attached decidua (mother's) | mixed at its maternal surface | `consensus` (unchecked against a primary source here) | note 07; fact sheet §2 |
| the born membranes | amnion + chorion laeve (child's) + adherent decidua parietalis (mother's) | mixed on the outside | `consensus` (unchecked here) | — |

Two things the picture must not do (from the sources, `inferred`): draw the mother's blood
flowing freely between villi before ≈ 10–12 weeks GA, or draw the yolk sac touching the
chorion — it "never makes contact" (BUR25).

## 12. Corrections to earlier notes and to the fact sheet

1. **Fact sheet "The band" and chapter 7** ("From about day 9–12 the mother's blood seeps
   into the embryo's lacunae; through the spiral arteries … it comes to bathe the villi"):
   holds for seepage; add that arterial inflow is plugged until ≈ 10–12 weeks GA, starts at
   the periphery of the disc, and the intervillous PO₂ rises from < 20 to > 50 mmHg between
   8 and 12 weeks (BUR99, JAU00, JAU03, MEU95; abstracts). Before that the villi live on
   gland secretions and plasma (BUR25 Fig. 4).
2. **Note 07 §2f and fact sheet chapter 13** ("placental transfusion … arterial flow ~20–25
   s, venous up to ~3 min", `cited, unchecked`): the one Doppler series read (BOE15, n =
   30) found flow in both vessels to a median of ≈ 4½–5 min where present, unrelated to
   palpable pulsation; weighing (FAR11, n = 26) found transfer usually complete by 2 min,
   sometimes to 5. Mark the old figure `contested`.
3. **Note 07 §2f / fact sheet chapter 12** ("placenta delivered ~15 min in 90 % (Moore);
   ~30 min after the child (Sadler)"): measured medians are 4–6 min with active or
   unselected management (FRO16, COM91) and 15 min with physiological management (PRE88);
   90 % by 14 min at 40 weeks (DOM95, actuarial). Moore's figure is consistent with DOM95;
   Sadler's "30 min" is the conventional limit for a retained placenta (COM91), not a
   typical time.
4. **Note 07 §2f / fact sheet §2 (placenta at term "500–600 g", "~3 cm thick")**:
   untrimmed with cord and membranes, Danish P50 650–700 g at 38–42 weeks (VIC, n =
   611,418); trimmed AGA P50 520 g (HAY, n = 210). Ultrasound thickness P50 ≈ 40 mm at 40
   wk (ALI26); MRI thickness ≈ 58 mm (AND21). "~3 cm" is low for the living organ; "500–600
   g" is a trimmed range. State which.
5. **Fact sheet §2 zoom table** ("chorion ≈ 10 mm → ≈ 25 mm (fixed)" at stage 8 to 4 weeks
   PF, 1987 ages): living sacs measured to the inner trophoblast edge are P50 19 mm at 6 wk
   GA (≈ 4 wk PF, **mine**) and 46.5 mm at 10 wk GA (OUY). The fixed "25 mm" presumably
   includes the villi (outer diameter) — the two are different boundaries (`inferred`).
6. **Note 23 §7d ("turnover … absent")**: partly closed by MAG11 (§7 here), with the
   caution that lung-fluid and intramembranous figures are from sheep.
7. **Note 23 §10 ("cord diameter, coiling index … Georgiadis 2014 not held")**: coiling
   index and direction now have abstract-level values (§6c); Georgiadis was read in note
   27 §9. Cord diameter by week remains open (§6a).
8. **Fact sheet §4 gap 11**: substantially closed for weight, thickness, volume (from 16
   wk), villous surface, sac and yolk-sac size to 12 wk, fusion timing; open for the
   frondosum/laeve date, a whole-pregnancy volume chart from the first trimester, cord
   diameter and membrane area.
9. **Any "550 km" of capillaries** in project material is unsourced; MAY03 measured 325 km
   (CV 36 %) at 37–41 weeks. No occurrence found in `a-beginning/docs` or note 07 at the
   time of writing.

## 13. Still unanswered

- Lacunae: number and size per day (note 18 §4.3) — unchanged.
- The trophoblastic shell's thickness and the cytotrophoblastic plug dimensions by week.
- The date at which the chorion laeve is complete (only a mechanism, JAU03).
- The amniotic cavity's size by week in weeks 6–14 (amnion vs coelom volumes); the
  coelom's volume. Jauniaux's 3D-ultrasound volume work (not found open) would give it.
- Placental volume and diameter in the living woman between 6 and 16 weeks (Pediatric
  Radiology 2018 and first-trimester 3D-ultrasound papers: not read).
- Delivered-placenta diameter by week (pathology series; not read).
- Cord diameter and vessel diameters by week from a source read in full.
- Membrane area at term (only my geometry); thickness of amnion and chorion by week.
- Share of births with spontaneous rupture before labour, in labour, and en caul in a
  modern unselected population — only a 1930s series (secondary) and one nulliparous
  cohort (abstract).
- Duration of each sonographic phase of placental separation (Herman 1993, not read).
- Fetal urine and swallowing by week in humans beyond two points (MAG11 cites 25 and 39
  wk); human lung-fluid and intramembranous flow are unmeasured.
- Umbilical venous flow by week as a table (ACH05 values not in its abstract).
- The biology of stump separation.

## 14. Cautions

- **Born-early placentas are not growth.** VIC's preterm rows describe placentas of babies
  born at that week — a population enriched for pathology. A "placenta growing" curve built
  from them under-represents normal mid-pregnancy placentas (`inferred`). The in-vivo MRI
  data (AND21) are the better growth source from 16 wk.
- **Trimmed vs untrimmed; fresh vs fixed.** Weight standards differ by 100–150 g on that
  alone (§4a). MAY03's stereology is fixed tissue corrected for shrinkage.
- **IVF dating (OUY).** Sac and yolk-sac values are from IVF pregnancies in one Chinese
  centre; GA is from transfer day + 17/19. Spontaneous-conception series give larger CRL at
  the same day (OUY §Discussion).
- **Thickness has two meanings** (MRI whole-organ vs ultrasound at a point) — §4c.
- **Sheep in the fluid table.** Lung-fluid, intramembranous and transmembranous rates are
  ovine (§7). Say so where used.
- **Abstract-only figures.** Many rows in §§3d, 4e, 5, 6c, 8 come from abstracts; their
  methods (dating, exclusions, management) were not checked. JAU00's two discussion
  sentences reached me through a WebFetch summary of a PMC page and were not verified
  against the text.
- **Misprints.** RAI99's cord-diameter equation (impossible as printed); VDI02's SD 0.009;
  MAR16's "(35–30 %)"; Lin 2025 appears as 2026 in Europe PMC (online-first) and as 2025
  vol. 8 in the XML.
- **"Third stage" management** differs within "expectant" arms (PRE88: "just under half"
  achieved physiological management); the 15 min median is for an intention-to-treat arm.
- **van der Wal's reading** ("intrinsic part of the unborn human body") is `biokinetic`;
  the drawings may show the periphery as part of the child because the tissues come from
  the fertilised egg (`consensus`), but must not draw continuity where there is none —
  e.g. the yolk sac does not touch the chorion; the decidua on the born placenta and
  membranes is the mother's.

## 15. Wanted (not obtainable freely here)

| item | why | DOI / id |
| --- | --- | --- |
| Burton, Jauniaux & Watson 1999, maternal arterial connections (Boyd collection) | specimen-by-specimen dates of the plugs and channels | 10.1016/s0002-9378(99)70518-1 |
| Jauniaux et al. 2000, onset of maternal arterial flow — full text | PO₂ values by week; plug discussion | 10.1016/S0002-9440(10)64849-3 (PMC1885754, page bot-protected) |
| Jauniaux et al. 2003, regional flow, chorion laeve — full text | peripheral-first flow by week; laeve timing | 10.1016/S0002-9440(10)63803-5 (PMC1851128) |
| Jauniaux et al. 1991 (yolk sac diameter by week, "1991c" in BUR25) | primary yolk-sac curve to 12 wk | not identified (cited by BUR25) |
| Papaioannou et al. 2010, GSD/YSD 6–10 wk | spontaneous-conception reference | 10.1159/000319589 |
| Kiserud et al. 2006, cardiac output to placenta | values by week | 10.1002/uog.2832 |
| Acharya et al. 2005, umbilical vein flow, longitudinal | weekly table | 10.1002/pd.1091 |
| Barbera et al. 1999, umbilical vein flow | equations | 10.1016/s0002-9378(99)70456-4 |
| Raio et al. 1999, cord diameter and area nomogram | correct equation / table | 10.1016/s0301-2115(98)00314-5 |
| Ghezzi et al. 2001, Wharton's jelly nomogram (659 fetuses) | second WJ series | PMID 11529990 |
| Strong et al. 1994; de Laat et al. 2006; van Dijk et al. 2002 — coiling | full distributions | 10.1016/s0002-9378(94)70378-7; 10.1097/01.aog.0000209197.84185.15; 10.1080/jmf.11.4.280.283 |
| Lacro, Jones & Benirschke 1987, cord twist | direction definition | 10.1016/s0002-9378(87)80067-4 |
| El Khwad et al. 2005, weak zone | strength and thickness of the zone | 10.1095/biolreprod.104.033647 |
| Prendiville et al. 1988 (Bristol) full text | third-stage durations, distributions | 10.1136/bmj.297.6659.1295 (PMC1834913 — not fetched in this pass) |
| Begley et al., Cochrane, active vs expectant third stage (2019 update) | pooled mean third-stage length | 10.1002/14651858.CD007412.pub5 |
| Herman et al. 1993, dynamic ultrasound of the third stage | phase durations | not identified here |
| Boere et al. 2015, umbilical flow after birth — full text | flow volumes | 10.1136/archdischild-2014-307144 |
| Farrar et al. 2011, weighing with cord intact — full text | transfer curve | 10.1111/j.1471-0528.2010.02781.x |
| Combs & Laros 1991; Frolova et al. 2016; Dombrowski et al. 1995 | third-stage distributions | PMID 2030858; 10.1097/aog.0000000000001399; 10.1016/0002-9378(95)91493-5 |
| MRI placental volume z-scores 2025 | weekly volume table | PMC12881100 (download failed twice) |
| Pediatric Radiology 2018, placental volume first trimester to term (MRI) | early volumes | PMID 30027370 |
| Hall 2003, twinning (cited by MAR16) | chorionicity shares at source | not identified here |
| 1930s AJOG series on dry labour (1,001 births) | rupture timing | journal id S0002-9378(36)90119-9 (403) |

