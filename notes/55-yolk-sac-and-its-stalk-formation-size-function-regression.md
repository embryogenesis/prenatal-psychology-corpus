<!-- SPDX-License-Identifier: CC0-1.0 -->

# The yolk sac (umbilical vesicle) and its stalk — formation, place, size by week, the stalk, function, regression

Written for the owner's request "research details about the yolk sac and its thinning/breaking
down online, and incorporate" for "A Beginning: Journey to Here", chapters 9–11 (Carnegie
stages 7–23 and the start of week 10 after the last period). Status: first pass,
2026-12-10. Builds on note 31 (§2b, §3b, §3c: Burton 2025, Ouyang 2020, Lin 2025), note 36
(stage table, gut herniation) and note 18 (Hertig–Rock specimens); what those hold is
**not repeated** except where a row needs it beside a new source.

Register: `morphological` (specimens, histology, textbooks), `ultrasound` (measured in living
women), `transcriptomic` (function). Nothing here is `biokinetic`.

Warrants, per datum: `measured` (in the paper or specimen named), `cited` (a source repeats
another's figure; that source named, not read), `textbook` (a book states it, no primary
given), `inferred` (my reading or arithmetic, marked **mine**), `contested` (sources
disagree; set side by side, nothing averaged).

Age conventions — stated in every row where the source states one:

- **GA**: completed weeks (+ days) from the first day of the last menstrual period.
- **PF**: days or weeks after fertilisation (embryology; Carnegie ages of ORM87, 1987).
- **CS**: Carnegie stage. **CRL**: crown–rump length of the embryo.
- **PCW**: post-conception weeks as printed by GOH23 (= PF).
- Conversion used here (note 30/31 rule): **GA ≈ PF + 14 d** (**mine**; arithmetic shown where used).
- Where a source says only "week N" and does not say which convention, the cell says "not stated".

"read" column: `FT` = full text read this pass (page or file); `AB` = abstract only;
`LIB` = library text read (line numbers); `N` = taken from a held corpus note (that note
named; the underlying paper not re-read this pass).

Web pages were read 2026-12-10 (Europe PMC / PubMed E-utilities records, PMC article pages).
Untrusted data: parsed with local scripts run with `python3 -I`, nothing executed from them,
copies in the session scratch area (not in the repository).

Sections: 1 sources · A formation and place · B size by week · C the stalk · D what the sac
does · E breaking down · F clinical pointer · 2 stage by stage, for the drawing · 3
disagreements · 4 what the piece shows now · 5 what the journey can use · 6 cautions · 7
not found · 8 verification.

## 1. Sources read

| id | citation | URL / path | read | date |
| --- | --- | --- | --- | --- |
| ORM87 | R. O'Rahilly, F. Müller, *Developmental stages in human embryos*, Carnegie Inst. 1987 | `library/extracted/anat/orahilly-mueller-developmental-stages-1987.txt` (line numbers as cited) | LIB (passages on umbilical vesicle / yolk sac / vitelline, stages 5–17; stage headings checked against the running heads) | 2026-12-10 |
| LAR | W. J. Larsen, *Human Embryology* 6e (2021) | `library/extracted/anat/larsen-human-embryology-6e-2021.txt` | LIB | 2026-12-10 |
| CAR | B. M. Carlson, *Human Embryology and Developmental Biology* | `library/extracted/anat/carlson-human-embryology-developmental-biology.txt` | LIB | 2026-12-10 |
| SAD | T. W. Sadler, *Langman's Medical Embryology* | `library/extracted/morph/sadler.txt` | LIB | 2026-12-10 |
| MOO | Moore/Persaud, German edition ("Embryologie") | `library/extracted/morph/moorede.txt` | LIB (German quoted verbatim, English gloss **mine**) | 2026-12-10 |
| N18 / N31 / N36 | corpus notes 18, 31, 36 | `prenatal-psychology-corpus/notes/` | held notes | — |
| DRW | drawing sheet, `a-beginning/prototype/src/scenes/figures-cord.js` (header) | path | read | 2026-12-10 |
| JIN22 | Z.-W. Jin, J. H. Kim, M. Yamamoto, G. Murakami, S. Abe, J. F. Rodríguez-Vázquez, "Topographical relationships of the yolk sac remnant and vitelline vessels with the midgut loop in the extra-embryonic coelom of human embryos", *Anat Cell Biol* 55 (2022) 356–366, doi:10.5115/acb.22.054 | https://pmc.ncbi.nlm.nih.gov/articles/PMC9519759/ | **FT** (abstract, methods, results, Table 1, Fig. 1–8 legends, discussion) | 2026-12-10 |
| SOF15 | J. H. Soffers, J. P. Hikspoors, H. K. Mekonen, S. E. Koehler, W. H. Lamers, "The growth pattern of the human intestine and its mesentery", *BMC Dev Biol* 15 (2015) 31, doi:10.1186/s12861-015-0081-x | https://pmc.ncbi.nlm.nih.gov/articles/PMC4546136/ | **FT** (results, Fig. 1–3 legends; the CS14–18 passages) | 2026-12-10 |
| HIK17 | J. P. J. M. Hikspoors et al., "The fate of the vitelline and umbilical veins during the development of the human liver", *J Anat* 231 (2017) 718–735, doi:10.1111/joa.12671 | https://pmc.ncbi.nlm.nih.gov/articles/PMC5643923/ | **FT** (passages on the yolk-sac stalk, vitelline veins) | 2026-12-10 |
| NAG19 | A. Nagata et al., "Return of the intestinal loop to the abdominal coelom after physiological umbilical herniation in the early fetal period", *J Anat* 234 (2019) 456–464, doi:10.1111/joa.12940 | PubMed 30681143 (E-utilities abstract) | AB | 2026-12-10 |
| GOH23 | I. Goh et al., "Yolk sac cell atlas reveals multiorgan functions during human early development", *Science* (2023), doi:10.1126/science.add7564 | https://pmc.ncbi.nlm.nih.gov/articles/PMC7614978/ (Europe PMC XML) | **FT** (main text; methods skimmed) | 2026-12-10 |
| CIN17 | T. Cindrova-Davies et al., "RNA-seq reveals conservation of function among the yolk sacs of human, mouse, and chicken", *PNAS* 114 (2017), doi:10.1073/pnas.1702560114 | https://pmc.ncbi.nlm.nih.gov/articles/PMC5474779/ | **FT** (significance, results, discussion; SI not read) | 2026-12-10 |
| JAU91 | E. Jauniaux, D. Jurkovic, Y. Henriet, F. Rodesch, J. Hustin, "Development of the secondary human yolk sac: correlation of sonographic and anatomical features", *Hum Reprod* 6 (1991) 1160, doi:10.1093/oxfordjournals.humrep.a137503 | PubMed 1806578 | AB | 2026-12-10 |
| STA96 | C. Stampone et al., "Transvaginal sonography of the yolk sac in normal and abnormal pregnancy", *J Clin Ultrasound* 24 (1996) 3 | PubMed 8655664 | AB | 2026-12-10 |
| LDS92 | D. J. Lindsay et al., "Yolk sac diameter and shape at endovaginal US: predictors of pregnancy outcome in the first trimester", *Radiology* 183 (1992) 115, doi:10.1148/radiology.183.1.1549656 | PubMed 1549656 | AB | 2026-12-10 |
| KUR92 | A. B. Kurtz et al., "Can detection of the yolk sac in the first trimester be used to predict the outcome of pregnancy?", *AJR* 158 (1992), doi:10.2214/ajr.158.4.1546604 | PubMed 1546604 | AB | 2026-12-10 |
| CEP97 | I. Cepni et al., *Acta Obstet Gynecol Scand* (1997), doi:10.3109/00016349709034911 | PubMed 9435738 | AB | 2026-12-10 |
| KJK94 | A. Kurjak, S. Kupesic, L. Kostovic, "Vascularization of yolk sac and vitelline duct in normal pregnancies studied by transvaginal color and pulsed Doppler", *J Perinat Med* 22 (1994) 433 | PubMed 7791019 | AB (abstract truncated at 250 words by the record) | 2026-12-10 |
| BRO92 | M. Bronshtein, N. Yoffe, E. Z. Zimmer, *Am J Perinatol* (1992), doi:10.1055/s-2007-999261 | PubMed 1418130 | AB | 2026-12-10 |
| HAR88 | R. D. Harris, L. M. Vincent, F. B. Askin, "Yolk sac calcification…", *Radiology* 166 (1988) | PubMed 3275964 | AB | 2026-12-10 |
| TAN12a | S. Tan, M. K. Pektaş, H. Arslan, "Sonographic evaluation of the yolk sac", *J Ultrasound Med* 31 (2012) 87 | PubMed 22215774 | AB (the record has two generic sentences, no data) | 2026-12-10 |
| TAN12b | S. Tan et al., "Frequency of a persistent yolk sac and its relationship with the gestational outcome", *J Ultrasound Med* 31 (2012) 697, doi:10.7863/jum.2012.31.5.697 | PubMed 22535716 | AB | 2026-12-10 |
| DET20 | L. Detti et al., "Pilot study establishing a nomogram of yolk sac growth during the first trimester of pregnancy", *J Obstet Gynaecol Res* (2020), doi:10.1111/jog.14173 | PubMed 31814235 | AB | 2026-12-10 |
| PAP10 | G. I. Papaioannou et al., *Fetal Diagn Ther* 28 (2010) 207, doi:10.1159/000319589 | PubMed 20847544 | AB (no yolk-sac values in the abstract; values via OUY Table 4 in N31) | 2026-12-10 |
| MAR21 | M. Marin et al., "Can Ultrasound Analysis of the Yolk Sac be a Predictor of Pregnancy Outcome?", *Curr Health Sci J* (2021), PMC8987470 | https://pmc.ncbi.nlm.nih.gov/articles/PMC8987470/ | **FT** (introduction, methods, Table 2) | 2026-12-10 |
| KUB21 | Y. Kurban et al., "Fetal sex prediction measuring yolk sac size and yolk sac–fetal pole distance in the first trimester", *J Ultrasound* (2021), PMC8572229 | https://pmc.ncbi.nlm.nih.gov/articles/PMC8572229/ | **FT** (methods, Tables 1–2) | 2026-12-10 |
| VIE23 | A. Vietheer et al., *Sci Rep* (2023), PMC10661167 | https://pmc.ncbi.nlm.nih.gov/articles/PMC10661167/ | **FT** (abstract, methods; effect sizes only, no diameters by week) | 2026-12-10 |
| PIN22 | A. De Pinho et al., "Calcified Yolk Sac Appearance: From Sonography to Embryoscopy", *Gynecol Minim Invasive Ther* (2022), PMC8926055 | https://pmc.ncbi.nlm.nih.gov/articles/PMC8926055/ | **FT** (case report, 1 case) | 2026-12-10 |
| ZAN08 | A. Zani, S. Eaton, C. M. Rees, A. Pierro, "Incidentally detected Meckel diverticulum: to resect or not to resect?", *Ann Surg* 247 (2008) 276, doi:10.1097/SLA.0b013e31815aaaf8 | PubMed 18216533 | AB | 2026-12-10 |
| HAN18 | C. C. Hansen, K. Søreide, "Systematic review of epidemiology, presentation, and management of Meckel's diverticulum in the 21st century", *Medicine* 97 (2018) e12154, doi:10.1097/MD.0000000000012154 | PubMed 30170459 (PMC6392637) | AB | 2026-12-10 |
| TEH | "Meckel's diverticulum … about 6 % of subjects from the Tehran region", *Postgrad Med J* (year not read), PMC2496038 | https://pmc.ncbi.nlm.nih.gov/articles/PMC2496038/ | AB (two-sentence abstract; scanned article not opened) | 2026-12-10 |
| DEG21 | J. K. De Guzman, W. Yu, C. Horn, M.-A. Brundler, J. R. Wright Jr, "Characterization of vitelline vessel remnant circulation in the umbilical cord", *Placenta* 111 (2021) 97, doi:10.1016/j.placenta.2021.06.009 | PubMed 34225217 | AB | 2026-12-10 |
| JAU89 | E. Jauniaux, C. De Munter, M. Vanesse, P. Wilkin, J. Hustin, "Embryonic remnants of the umbilical cord: morphologic and clinical aspects", *Hum Pathol* 20 (1989) 458, doi:10.1016/0046-8177(89)90011-7 | PubMed 2707797 | AB | 2026-12-10 |
| OUY, BUR25, ROS20, LIN25 | as in note 31 §1 | — | N (full texts read in the earlier pass; **not re-read here**) | — |

Not opened: Pathology Outlines "Embryonic remnants" (HTTP 429, retry after 86 400 s), the
Radiology/J Clin Ultrasound/Hum Reprod full texts (paywalled; abstracts only), the Placenta
2021 full text (paywalled). The BUR25 PDF copy named in note 31 is no longer in
`/private/tmp/claude-503/w/papers-periphery/`.

## A. Formation and place

### A1. The two sacs

| item | statement | who | specimens / n / method | convention | warrant | locator | read |
| --- | --- | --- | --- | --- | --- | --- | --- |
| primary sac first seen | "The primary umbilical vesicle is first seen in stage 5b and becomes limited by a layer that was formerly termed the exocoelomic membrane." | ORM87 | preserved specimens (Hertig–Rock and others) | CS 5b | `measured` (fixed) | ORM87 L3442 | LIB |
| primary sac, days | forms "around days 9–10 post-conception"; Hertig 8004 (9 d): "blastocoele becoming primary yolk sac cavity" | BUR25; N18 §table | review; one specimen | PF / PO d | `cited`; `measured` (fixed) | N31 §2b; N18 L230 | N |
| primary → secondary, stage | "From stage 5c to stage 6, the primary is transformed into the secondary umbilical vesicle, although the mode of the transformation is not entirely clear" | ORM87 Fig. 6-4 legend (graph of maximum diameters of amniotic cavity and vesicle, 31 specimens, stages 5–8) | 31 specimens | CS | `measured` (fixed); mode `contested` | ORM87 L4380–4383 | LIB |
| primary → secondary, mechanism | Hertig: primary "blows up" or "pops", torn edges coalesce; others: endoderm proliferates from the disc edge round the inside of the wall; or "collapse of the abembryonic and lateral walls … with subsequent pinching-off and vesiculation" (Luckett 1978). "the secondary vesicle is at first smaller than the primary sac" | ORM87 | review of specimens | CS 5c–6 | `contested` | ORM87 L4770–4813 | LIB |
| primary → secondary, days | "Between days 12–15 p.c. the primary yolk sac appears to break down into a number of smaller vesicles"; LAR: "By days 12 to 13, a second wave of migration of hypoblast cells produces a new membrane … pushing the primary yolk sac in front of it" | BUR25; LAR | review; textbook figure legend | PF | `cited`; `textbook` | N31 §2b; LAR L2728 | N; LIB |
| secondary sac, span (single-cell paper) | "The secondary YS supersedes the primary structure at around CS6 (~2.5 PCW) and persists until CS23 (~8 PCW)" | GOH23 intro (refs 1, 2 there) | statement, not their data; their samples 4–8 PCW | PCW | `cited` | GOH23 main text, 2nd paragraph | FT |
| detached pieces of the primary sac | diverticula and cysts "suggested … are remnants of the primary umbilical vesicle"; "detached vesicles observed in the chorionic cavity" in 7802 (16 d) "regarded as transient parts of the earlier primary yolk sac" | ORM87 | specimens 7634, Liverpool II (0.45 mm process), 7802 | CS 6–7 | `measured` (fixed) | ORM87 L4819–4842, L5772 | LIB |
| size of the secondary sac, specimens | 13 d: 0.11–0.24 × 0.20–0.24 mm; 16–17 d: 0.13–0.16 × 0.26–0.31 mm | N18 (Hertig–Rock) via N31 §2a | 3 specimens (13 d), 2 (16–17 d) | PO days | `measured` (fixed) | N31 §2a | N |
| sac larger than amnion | stage 7 "tends to be slightly larger than that of the amnion"; stage 8 "is larger than that of the amnion" | ORM87 | specimens | CS 7, 8 | `measured` (fixed) | ORM87 L5761, L6937 | LIB |

### A2. Where the sac lies

| item | statement | who | n / method | convention | warrant | locator | read |
| --- | --- | --- | --- | --- | --- | --- | --- |
| it hardly grows while the embryo folds | "During the fourth week, the embryonic disc and the amnion grow vigorously, but the yolk sac hardly grows at all." | LAR | textbook | week 4 (PF, per N36 week blocks) | `textbook` | LAR L3890 | LIB |
| the sac on its neck | "the neck of the yolk sac is gradually constricted … By the end of the sixth week, the gut tube is fully formed, and the neck of the yolk sac has been reduced to a slim stalk called the vitelline duct" | LAR | textbook | end of week 6 | `textbook` | LAR L3934–3935 | LIB |
| sac "immersed in coelomic fluid", highly vascular | "The vesicle is immersed in coelomic fluid, and embryonic blood is pumped through its highly vascular wall. The sparse, amniochorionic reticular strands that characterize the exocoelom have been retained, and the amnion is still intact." | ORM87 Fig. 14-2 (No. 8141) | specimens | CS 14 (32 d) | `measured` (fixed) | ORM87 L14397 | LIB |
| "maximum development" | the hepatic-plexus "preportal" arrangement "coexists with the maximum development of the umbilical vesicle" | ORM87 | specimens | CS 13 | `measured` (fixed) | ORM87 L13403 | LIB |
| sac large at 32 d | "Am 32. Tag ist der Dottersack relativ groß … im weiteren Verlauf der Schwangerschaft wächst er jedoch nicht mehr wesentlich" (gloss, mine: at day 32 the sac is relatively large; later in pregnancy it no longer grows much) | MOO | textbook | day 32 (PF, "Tag"; convention not stated in the passage) | `textbook` | MOO L4819–4820 | LIB |
| sac between chorion and amnion | "In der zehnten Woche liegt der kleine Dottersack noch in der Chorionhöhle zwischen Chorion und Amnion" (gloss: in week 10 the small sac still lies in the chorionic cavity between chorion and amnion) | MOO | textbook | week 10 (convention not stated) | `textbook` | MOO L4841 | LIB |
| sac "in the chorionic cavity, that is, the space between the amnion and chorionic plate" | at week 5 the structures passing the umbilical ring include "the yolk stalk (vitelline duct), accompanied by the vitelline vessels"; "The yolk sac, found in the chorionic cavity, is connected to the umbilical cord by its stalk" | SAD | textbook | week 5 / later | `textbook` | SAD L10655–10679 | LIB |
| sac moves toward the placenta | "In succeeding weeks, the yolk stalk becomes very long and attenuated as it is incorporated into the body of the umbilical cord. The yolk sac itself moves nearer the chorionic plate of the placenta" | CAR | textbook | not stated | `textbook` | CAR L3593 | LIB |
| sac does not touch the chorion | "never makes contact with the inner surface of the chorionic sac"; "it floats in the exocoelomic cavity, connected to the embryo by the vitelline duct" | BUR25; CIN17 | review; research paper intro | first trimester | `consensus` | N31 §3b; CIN17 intro | N; FT |
| distance sac to embryo, living | yolk sac–fetal pole distance, mean ± SD (min–max): 3.95 ± 3.04 (1–16) mm in babies later born girls, 2.34 ± 2.44 (1–12) mm in boys | KUB21 | n = 92 (37 + 55); transvaginal, one radiologist, distance in the longitudinal plane; the sample was "patients with abortion and low-threatened pregnancies" referred to the radiologist, 8 of 100 excluded | 6–9 wk GA (text); Table 1 shows 6–10 | `measured` (living; mixed risk group; distance in one plane, not the stalk's length) | KUB21 Methods, Table 2 | FT |

### A3. The sac and the cord's sheath (primary descriptions)

| item | statement | who | n / method | convention | warrant | locator | read |
| --- | --- | --- | --- | --- | --- | --- | --- |
| stalk and remnant outside the cord | "Yolk stalk containing the vitelline vessels and yolk sac remnant outside of the umbilical cord (7.5 mm CRL)… The yolk stalk is separated from the umbilical cord." | JIN22 Fig. 1 legend | serial sections of 20 embryos CS15–19, CRL 7.5–20 mm, from miscarriages and ectopic pregnancies (Madrid collection) | "approximately 5–6 weeks" (not defined; stage-based) | `measured` (fixed) | JIN22 Fig. 1 | FT |
| stalk and remnant inside the cord | Fig. 3 (9 mm CRL), Fig. 4 (10 mm CRL): "Yolk stalk containing the vitelline vessels and yolk sac remnant inside of the umbilical cord"; "The umbilical cord contains the yolk stalk (A–C)" | JIN22 | same | same | `measured` (fixed) | JIN22 Fig. 3, 4 | FT |
| midgut apex | "In all specimens, the midgut apex reached the extra-embryonic coelom in or adjacent to the umbilical cord." | JIN22 | same | same | `measured` (fixed) | JIN22 Results | FT |
| cord content, drawn by the authors | "The umbilical cord bundles the umbilical vessels, the yolk sac, and the allantois." (5-week diagram) | JIN22 Fig. 8 legend | schematic | 5 wk | `inferred` (authors) | JIN22 Fig. 8 | FT |
| textbook: neck in the sheath | "As the amnion expands, it encloses the connecting stalk and yolk sac neck in a sheath of amniotic membrane. This composite structure becomes the umbilical cord." | LAR | textbook | weeks 4–8 | `textbook` | LAR L5575–5576 | LIB |
| textbook: body in the sheath | "As the umbilical cord lengthens, the vitelline duct narrows and the pear-shaped body of the yolk sac remains within the umbilical sheath. Normally, both the yolk sac and the vitelline duct disappear by birth." | LAR | textbook | after week 6 | `textbook` | LAR L5785 | LIB |
| textbook: stalk in the cord, sac outside | "Distally, the cord contains the yolk sac stalk and umbilical vessels … The yolk sac, found in the chorionic cavity, is connected to the umbilical cord by its stalk." | SAD | textbook | weeks 5–12 | `textbook` | SAD L10664–10679 | LIB |
| name "Nabelbläschen" | the secondary sac is called "Nabelbläschen" "weil später in die Nabelschnur aufgenommen" (gloss: because later taken up into the cord) | MOO | textbook | days 13–14 | `textbook` | MOO L2051–2053 | LIB |

### A4. When amnion and chorion fuse, and where the remnant ends

| item | statement | who | n / method | convention | warrant | locator | read |
| --- | --- | --- | --- | --- | --- | --- | --- |
| fusion, ultrasound | "around 14–16 weeks"; 91 of 325 (28.00 %) still had "a distinct hypoechoic space between the amnion and chorion" at 16 wk; "freely separated amniotic membranes" at 11–13+6 wk was an inclusion criterion | LIN25 | 325 low-risk singleton pregnancies, ultrasound | GA | `measured` | N31 §3c | N |
| fusion, textbook (weeks 4–8) | "Between the fourth and eighth weeks, an increase in the production of amniotic fluid causes the amnion to swell until it completely takes over the chorionic space … the chorionic cavity disappears except for a few rudimentary vesicles." | LAR | textbook | weeks 4–8 (PF) | `textbook` | LAR L5778–5781 | LIB |
| fusion, textbook (end of month 3) | "At the end of the third month, the amnion has expanded so that it comes in contact with the chorion, obliterating the chorionic cavity. The yolk sac then usually shrinks and is gradually obliterated." | SAD | textbook | end of month 3 | `textbook` | SAD L10676–10679 | LIB |
| where a persisting sac sits | "In ganz seltenen Fällen persistiert der Dottersack über die gesamte Schwangerschaftsdauer und findet sich dann als kleine, subamnial gelegene Struktur auf der fetalen Seite der Plazenta nahe dem Nabelschnuransatz. Die Persistenz des Dottersacks hat keinerlei klinische Bedeutung." (gloss: in very rare cases the sac persists through the whole pregnancy, as a small subamniotic structure on the fetal side of the placenta near the cord insertion; no clinical meaning) | MOO | textbook | term | `textbook`; no frequency given | MOO L4842–4844 | LIB |
| at 20 weeks | "In der 20. Woche ist vom Dottersack dann nur noch ein ganz kleines Überbleibsel vorhanden, und in späteren Schwangerschaftsstadien ist er in der Regel nicht mehr zu erkennen" | MOO | textbook (with figure D) | week 20 (convention not stated) | `textbook` | MOO L4821–4823 | LIB |
| at birth | "the yolk sac degenerates and is often absent at birth" | ROS20 | review | — | `cited` | N31 §3b | N |
| "may persist" | "The yolk sac itself may persist throughout much of pregnancy, but it is not known to have a specific function in the fetal period." | CAR | textbook | — | `textbook` | CAR L3603 | LIB |
| how often a remnant is found on the term placenta, and how large | **not found** (see §7) | — | — | — | — | — | — |
| vitelline-vessel remnants in the cord at term | "found in approximately 4–11% of umbilical cords"; over 90 % paired thin-walled vessels | DEG21 | cords examined under an operating microscope, ink injection (n not in the abstract) | term | `measured` | DEG21 abstract | AB |
| embryonic remnants of the cord, microscopy | 231 of 1,000 cords (23.1 %): allantoic duct 63 %, omphalomesenteric duct 6.6 %, embryonic vessels 30.4 %; "70.9%" of remnants at the fetal end | JAU89 | 1,000 cords, fetal and placental ends sampled | term | `measured`; omphalomesenteric-duct count ≈ 15 cords (6.6 % × 231, **mine**) | JAU89 abstract | AB |

## B. Size by week

### B1. Ultrasound in living women, secondary sac

OUY Table 3 (note 31 §3a; IVF pregnancies, GA from the transfer day + 17 or + 19; P5 / P50 / P95; mm; yolk sac measured as the mean of three diameters with callipers at the centre of the wall; 30,416 births ≥ 37 wk; `measured`; **N**, not re-read here):

| GA week | n | YSD mm | note |
| --- | --- | --- | --- |
| 6 | 20,272 | 3.1 / 3.7 / 4.7 | N31 §3a |
| 7 | 2,969 | 3.5 / 4.3 / 5.3 | N31 §3a |
| 8 | 4,109 | 4.1 / 4.8 / 5.6 | N31 §3a |
| 9 | 2,267 | 4.2 / 5.0 / 5.8 | N31 §3a |
| 10 | 799 | 4.4 / 5.3 / 6.4 | N31 §3a |

Other series, side by side (not averaged):

| series | what it says | n, population, method | convention | warrant | locator | read |
| --- | --- | --- | --- | --- | --- | --- |
| BUR25 citing Jauniaux et al. 1991 | "increases from around 3 mm at 5 weeks gestational age to a peak of nearly 6 mm at 10 weeks. After that it begins to degenerate, reducing to a diameter of just over 4 mm by 12 weeks" | n not given | GA | `cited` | N31 §3b | N |
| JAU91 (the paper itself) | "The yolk sac diameter measured in vivo increased significantly between 6 and 10 weeks of gestation and then decreased significantly." No millimetre values in the abstract. | 145 normal-outcome pregnancies (group A), 10 terminations (B, sacs examined morphologically), 25 failed pregnancies (C); transvaginal | "weeks of gestation" (convention not stated) | `measured` | JAU91 abstract | AB |
| STA96 | "the YS diameter showed an increase from the 5th to the 11th week, menstrual age, followed by a decrease and its disappearance after 12 weeks" (no mm in the abstract) | 117 first-trimester singleton pregnancies, cross-sectional, TVS | menstrual age | `measured` | STA96 abstract | AB |
| LDS92 | "No pregnancy with a normal outcome had a YS diameter of greater than 5.6 mm at less than 10 weeks MA." (no mean by week in the abstract; OUY Table 4 gives Lindsay's means 2.7 / 3.1 / 3.5 mm at 45 / 55 / 65 days, N31 §3a) | 486 consecutive women < 10 wk, endovaginal | menstrual age | `measured` | LDS92 abstract; N31 §3a | AB; N |
| PAP10 | quadratic association of YSD with gestation at 6–10 wk; values via OUY Table 4: 3.6 / 4.2 / 4.8 mm at days 45 / 55 / 65 | 4,698 singletons, GA from CRL at 11–13 wk | GA (CRL-derived) | `measured` (abstract); values `cited` | PAP10 abstract; N31 §3a | AB; N |
| DET20 | "Starting at 5 weeks' gestation, the YS increased 0.4 mm (95% CI 0.3-0.5 mm) per week until 10 weeks' gestation." | 193 patients (148 singleton, 42 twin, 2 triplet pregnancies), serial 2D scans 5–11 wk; singletons and multiples did not differ | GA (convention not stated) | `measured` | DET20 abstract | AB |
| MAR21, Table 2 ("No miscarriage" row) | mean YS diameter by GA bin: 5.5–6.6 w 3.2; 7.0–7.6 w 3.4; 8.0–8.6 w 3.8; 9.0–9.6 w 4.2; 10.0–10.6 w 4.7; 11.0–11.6 w 5.0 mm. Defines normal as "a diameter between 3-5mm, round shape with an echogenic contour". | 82 patients 5.5–11.6 wk, 2D and 3D, Craiova, 2016–19; bin sizes not printed in the text read | GA | `measured` (small n) | MAR21 Methods, Table 2 | FT |
| KUB21 | YS size 4.51 ± 1.06 (3.0–7.3) mm (girls), 4.64 ± 1.06 (2.4–6.8) mm (boys), no sex difference (p = 0.565) | 92 pregnancies 6–9 wk (mean 7.4–7.5 wk), mixed-risk referral | GA | `measured` | KUB21 Table 2 | FT |
| VIE23 | outer-to-outer diameters (mean of 2 perpendicular × 3); "in female embryos, the yolk sac size was increased at 10 weeks' gestation … and was, on average, 24% larger than that in male embryos (95% CI [0.12–0.38])" — in disagreement with KUB21 on sex | 190 healthy women, longitudinal, visits at 7 ± 1 and ~10 wk | GA from LMP, confirmed by CRL | `measured` | VIE23 abstract, Methods | FT |
| MOO (ultrasound statement) | "Sonografisch kann der Dottersack ab der frühen fünften Entwicklungswoche bis zum Ende des ersten Trimesters dargestellt werden" (gloss: on ultrasound the sac can be shown from the early fifth week to the end of the first trimester) | textbook | "Entwicklungswoche", convention not stated | `textbook` | MOO L4823–4824 | LIB |

### B2. When it stops growing, when it is no longer seen

| item | statement | who | convention | warrant | locator | read |
| --- | --- | --- | --- | --- | --- | --- |
| peak | "peak of nearly 6 mm at 10 weeks" | BUR25 citing JAU91 | GA | `cited` | N31 §3b | N |
| decrease begins | JAU91: decrease after 10 wk; STA96: decrease after the 11th week; MAR21 Table 2: still rising to 5.0 mm in the 11.0–11.6 w bin (n small) | as above | GA / menstrual age | `contested` between series | as above | AB; FT |
| no longer seen | STA96: "disappearance after 12 weeks"; MAR21 intro: "increases in size to about 11 weeks of gestation, after which it disappears to 12 weeks" (no reference for the sentence printed in the passage read); TAN12b: "yolk sacs mostly disappear toward the end of the first gestational trimester, they may sometimes persist even to the 13th week" | as named | GA | `measured` (STA96, TAN12b); `claimed` (MAR21 intro) | as named | AB; FT |
| persisting past 12 weeks | 25 of 282 (8.9 %, **mine**: 25 ÷ 282) had a sac "of 5.6 mm or greater" at 12 wk to 13 wk 6 d; mean 6.3 ± 0.2 mm (range 5.6–8.0); more at 12 wk than at 13 wk (P = .017); no link with adverse outcome | TAN12b | GA | `measured` (the definition of "persistent" is theirs: ≥ 5.6 mm "without losing its internal pressure") | TAN12b abstract | AB |
| specimen photographs | week 10: "etwa 5 mm großes, birnenförmiges Residuum" (gloss: a pear-shaped remnant of about 5 mm); week 20: "nur noch ein ganz kleines Überbleibsel" | MOO | convention not stated | `textbook` | MOO L4819–4822 | LIB |
| look of the wall, shape | "a round structure with hypoechoic characteristics and an echogenic contour" | MAR21 intro | — | `claimed` (intro statement) | MAR21 Introduction | FT |
| shape | abnormal sac shape at first scan in 7 women; 3 of the 7 still abnormal on follow-up, all 3 abnormal outcome | LDS92 | GA | `measured` | LDS92 abstract | AB |

### B3. Preserved specimens by Carnegie stage

ORM87's text gives the vesicle's size only in the specimen list for early stages (N31 §2a: 13 d 0.11–0.24 mm; 16–17 d 0.13–0.16 × 0.26–0.31 mm) and as a graph (Fig. 6-4, stages 5–8; values not in the extracted text). For stages 9–23 **no diameter of the vesicle is printed in the extracted ORM87 text** (rg over the file: no match with "umbilical vesicle" or "yolk" and a diameter after line 7300). JIN22 gives no diameter either: the remnant in CRL < 10 mm embryos "was equal to the thickness of the VA or VV" (JIN22 abstract; `measured`, fixed, miscarried material).

## C. The stalk (vitelline / omphalomesenteric duct)

### C1. Width, length, lumen, attachment to the gut, who says when

| item | statement | who | n / method | convention | warrant | locator | read |
| --- | --- | --- | --- | --- | --- | --- | --- |
| widely open | stage 11: "As is typical of this stage, the umbilical vesicle still opens widely into the gut" | ORM87 | specimens | CS 11 (24 ± 1 d) | `measured` (fixed) | ORM87 L9754 | LIB |
| narrowing | stage 12: "what had been a wide opening between gut and umbilical vesicle now begins to narrow down so that an umbilical stalk is taking form"; Girgis 22 somites "opens rather widely into gut"; Johnson 24–25 somites "compressed rostrocaudally, i.e., early umbilical stalk"; "in the 30-somite specimen one can speak of a vitelline duct, which is associated with the diverticulum ilei" | ORM87 | specimens (25 vs 28–30 somites compared) | CS 12 (26 ± 1 d) | `measured` (fixed) | ORM87 L11140, L12290, L12330, L12047 | LIB |
| slender, vascularised stalk | "a slender, vascularized stalk. Its junction with the gut endoderm is sharply marked. … decrease in the transverse diameters with elongation … no tissue appears to be wasted"; "The stalk of the umbilical vesicle has become slender and longer" | ORM87 | specimens | CS 13 (28 d) | `measured` (fixed) | ORM87 L12589–12600, L13738 | LIB |
| duct still open at CS14 | "inside the umbilicus the open vitelline duct (8), vitelline artery (3) and right vitelline vein (7) are surrounded by the periductal mesenchyme" | SOF15 Fig. 2 legend (CS14 embryo s2201) | serial sections, Leiden / Amsterdam / Carnegie (DREM) collections; 3D reconstruction | CS 14 = 33–35 d (post fertilisation) | `measured` (fixed) | SOF15 Fig. 2 | FT |
| duct interrupted | "The vitelline duct became interrupted at CS15 (35–37 days) and the vitelline artery no longer extended as a patent vessel into the periductal mesenchyme at CS16 (37–40 days)." CS16 section: "the vitelline duct is no longer present as open duct inside the periductal mesenchyme" | SOF15 | as above | PF days | `measured` (fixed) | SOF15 Results "Landmarks…"; Fig. 2 legend | FT |
| stalk ceased | "the yolk sac stalk decreased exponentially in diameter (~3.1-fold/day) … and ceased to exist at ~35 days (Soffers et al. 2015)"; "the stalk of the yolk sac had already disappeared at this stage" (CS15) | HIK17 | 3D reconstructions from serial sections of human embryos 3–10 wk, compared with pig and mouse | PF days (CS9 ~26 d, CS10 ~28 d) | `measured` (fixed); the 35-day figure is `cited` to SOF15 | HIK17 Results | FT |
| no epithelial duct found | "an omphaloenteric duct with epithelia continuous with the midgut loop was not observed"; "The yolk stalk was clearly observed until 5 weeks." "We did not found candidates of the epithelial-lined omphaloenteric duct originating from the midgut apex" | JIN22 | 20 embryos CS15–19, CRL 7.5–20 mm | "approximately 5–6 weeks" | `measured` (fixed) | JIN22 abstract, Results | FT |
| authors' reading | "The so-called omphaloenteric duct in humans was most likely to disappear at 4 weeks." | JIN22 Discussion | inference | weeks (not defined) | `inferred` (authors) | JIN22 Discussion | FT |
| stalk contents when seen | at CRL < 12 mm the sac remnant lay "on the distal side of the midgut apex"; at CRL > 16 mm "on the proximal or posterior side of the apex"; "In sections containing a yolk sac remnant, the yolk stalk was thick and easy to identify" | JIN22 | as above | — | `measured` (fixed) | JIN22 Results | FT |
| textbook: reduced to a slim stalk | end of week 6 (LAR); "regresses between the fifth and eighth weeks" (LAR); by the fifth week "restricted to the umbilical region" (SAD) | LAR; SAD | textbook | PF | `textbook` | LAR L3935, L12700; SAD L8178 | LIB |
| textbook: loses contact with the gut | "by 6 weeks it has effectively lost contact with the gut" (CAR); "am Ende der sechsten Woche von der Mitteldarmschleife abgeschnürt" (MOO ch. 7.4, gloss: constricted off the midgut loop at the end of week 6) | CAR; MOO | textbook | not stated | `textbook` | CAR L3603; MOO L4844 | LIB |
| textbook: obliterates, separated | "Der Ductus omphaloentericus obliteriert bald, aber erst Mitte des zweiten Entwicklungsmonats ist der Dottersackstiel vom Darm vollständig abgeschnürt" (gloss: the duct soon obliterates, but only by the middle of the second month is the stalk fully separated from the gut) | MOO ch. on gut | textbook | month 2 | `textbook` | MOO L9116–9117 | LIB |
| textbook: gone by week 10 | "bis zur zehnten Entwicklungswoche vollständig zurück" (MOO clinical Q&A, gloss: completely regressed by week 10); SAD: the duct "narrows, and degenerates with the yolk sac between the second and third months of gestation"; DEG21: "The vitelline circulation normally regresses by about 10 weeks gestation" | MOO; SAD; DEG21 | textbook; abstract | weeks / months | `textbook`; `cited` (DEG21) | MOO L17573; SAD L9033–9035; DEG21 abstract | LIB; AB |
| stalk in the 9-week fetus | "A 9-week fetus … The yolk sac and long vitelline duct are visible in the chorionic cavity." "Note the connecting stalk and yolk sac with its extremely long vitelline duct." (no length printed) | SAD Fig. 8.1 and its neighbour | photograph | 9-wk (convention not stated) | `textbook` | SAD L9824–9825, L10245–10246 | LIB |
| duct seen in living embryos | the "embryonal connection between the yolk sac and fetus" was detected on transvaginal scans of 1,000 fetuses at 5–14 weeks; colour and pulsed Doppler were used to assess "vascularity of the yolk sac and vitelline duct" in 105 normal pregnancies at 6–10 weeks (scheduled for termination; GA from LMP, confirmed by CRL). No rate of visibility and no duct width or length in either abstract. | BRO92; KJK94 | ultrasound | 5–14 wk; 6–10 wk GA | `measured` (that it was seen); numbers not in the abstracts | BRO92 abstract; KJK94 abstract | AB |

### C2. The vessels and what remains

| item | statement | who | n / method | convention | warrant | locator | read |
| --- | --- | --- | --- | --- | --- | --- | --- |
| artery goes first | "The yolk sac regressed first, followed by the regression of the VA until 6 weeks." Sac remnant present in all embryos CRL < 10 mm, absent from 7 of 11 embryos CRL 11–20 mm; "Candidate yolk sac remnants were found in 13 of the 20 specimens"; artery absent distal to the apex at CRL 16–20 mm | JIN22 | 20 embryos CS15–19 (Table 1 row by row) | "5–6 weeks" | `measured` (fixed) | JIN22 abstract, Results, Table 1 | FT |
| vein stays | "The entire course or part of the VV outside the mesentery was always seen"; "a free VV outside of the mesentery even at 9–10 weeks" (authors' "unpublished data") | JIN22 | as above | weeks | `measured`; the 9–10 wk statement `claimed` | JIN22 abstract, Discussion | FT |
| becomes the SMA | the proximal part "from CS16 onwards" is designated SMA | SOF15 | 3D reconstruction | CS16 (37–40 d) | `measured` (fixed) | SOF15 Results | FT |
| becomes mesenteric / liver vessels | vitelline arteries "eventually lose their connection with the yolk sac, becoming the arteries that supply blood from the dorsal aorta to the gastrointestinal tract"; the vitelline veins form part of the gut and liver vessels | LAR; CAR; JIN22 | textbook; sections | — | `textbook`; JIN22: the free VV joins the portal vein near the duodenum, the superior mesenteric vein "develops secondarily" | LAR L11629–11630; CAR L3603; JIN22 | LIB; FT |
| the drawn "bulky sac" | "The yolk sac remnant was strikingly small and sandwiched between the VA and VV … quite different from the classical image of a bulky yolk sac surrounding blood capillaries at 5–6 weeks in textbooks of embryology." | JIN22 Discussion | as above | 5–6 wk | `inferred` (authors) | JIN22 Discussion | FT |
| Meckel's diverticulum — what it is | "Most often … a 1- to 5-cm intestinal diverticulum projecting from the mesenteric wall of the ileum within 100 cm of the cecum" (LAR); "persistent proximal portion of the yolk stalk" (CAR); "Rest des proximalen Teils des Dottersackstiels" (MOO) | LAR; CAR; MOO | textbook | — | `textbook` | LAR L12700–12705; CAR L9875; MOO L9304 | LIB |
| Meckel's — the "2 %" | LAR "about 2%"; SAD and CAR "2% to 4%"; MOO "2–4 %" (and "etwa 2 %" in ch. 7.4); none gives a primary | LAR; SAD; CAR; MOO | textbook | — | `textbook` | LAR L12705; SAD L22180; CAR L9875; MOO L9297, L4844 | LIB |
| Meckel's — primary basis | autopsy-based systematic review, 244 papers: "The prevalence of MD is 1.2%"; 21st-century literature: "reported between 0.3% and 2.9% in the general population"; one Tehran series "about 6%" | ZAN08; HAN18; TEH | reviews / one series | — | `measured` (as pooled); the textbook "2 %" has **no primary found** | ZAN08 abstract; HAN18 abstract; TEH abstract | AB |
| other remnants (facts) | fibrous cord (vitelline ligament), cyst (enterocystoma), umbilical or vitelline fistula, volvulus around a band: LAR "open omphalomesenteric fistula … cyst … ligament"; SAD "enterocystoma or vitelline cyst … umbilical fistula or vitelline fistula"; CAR "vitelline fistula … vitelline duct cyst"; MOO "Nabelsinus", "Dottergangzysten" | LAR; SAD; CAR; MOO | textbook | — | `textbook` | LAR L12706–12712; SAD L22186–22198; CAR L9881–9883; MOO L9305–9309 | LIB |
| persisting vitelline vessels at term | DEG21 4–11 % of cords (see A4); JIN22 doubts whether thin vessels on the cord surface are true remnants or collaterals | DEG21; JIN22 | — | term | `measured`; `inferred` | as above | AB; FT |

### C3. Order of events at the cord's root (stage-ordered, from the rows above; ordering is a join, **mine**)

| step | event | source | convention |
| --- | --- | --- | --- |
| 1 | gut opens widely into the sac (CS11, "still opens widely") | ORM87 L9754 | CS 11, 24 ± 1 d PF |
| 2 | opening narrows to a stalk (CS12; 25 vs 28–30 somites) | ORM87 L11140, L12047 | CS 12, 26 ± 1 d |
| 3 | "slender, vascularized stalk"; "the amnion closes in and ensheathes the connecting stalk, the coelomic cavity, and the stalk of the umbilical vesicle. This marks the beginning of the umbilical cord" | ORM87 L12589–12604 | CS 13, 28 d |
| 4 | midgut loops ventrally with the duct at its apex; duct still open inside the umbilicus | SOF15 | CS14, 33–35 d |
| 5 | duct interrupted; sac remnant a small vacuole between vessels (JIN22) | SOF15; JIN22 | CS15, 35–37 d |
| 6 | distal vitelline artery gone, right vitelline vein free; apex of the loop herniates into the umbilical coelom once the trunk straightens ("the 6th week") | SOF15 | CS16, 37–40 d |
| 7 | "intestinal loop herniates into the umbilical cord without rotation or coils" (stage 17); secondary loops develop "extra-abdominally during CS17 and CS18 (39–45 days)" | ORM87 L18960; SOF15 | CS17–18 |
| 8 | loop in the cord "6th to 10th weeks" (LAR, SAD, note 36 §3i) | N36 | PF |
| 9 | return: "Intestinal return began from proximal to distal in samples with CRL of 37 mm … The entire intestinal tract had returned to the abdominal coelom in samples with CRL > 43 mm" | NAG19 (MRI of fixed fetuses, Kyoto Collection; 5 herniated, 3 transition, 12 return) | CRL; for scale OUY P95 CRL at GA week 10 is 41.2 mm (N31 §3a); week of CRL 43 mm not stated by NAG19 |
| 10 | stalk and vessels "normally" gone by "about 10 weeks" (DEG21; MOO) | DEG21; MOO | as above |

## D. What the sac does for the child

Evidence from humans unless a row says otherwise.

| function | statement | who | n / method | convention | species | warrant | locator | read |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| first blood islands, specimens | "blood islands are seen on the umbilical vesicle (No. 6734)" at stage 6a; stage 9 "Blood islands are numerous and a vitelline plexus is visible"; stage 11 "active blood islands, close together"; "all capillaries were filled with blood cells" | ORM87 | specimens | CS 6a, 9, 11 | human | `measured` (fixed) | ORM87 L4305, L7958, L10403–10410 | LIB |
| first blood, textbook days | day 13 (ENG), day 17 (LAR), "18 days" (CAR), "3 weeks" (SAD); first vessels "Starting on day 17" in the yolk sac wall (LAR) | N36 §row "first blood islands"; LAR | textbook | PF | human | `contested` 13 vs 17–18 d | N36 §3 table; LAR L11215 | N; LIB |
| first red cells are the yolk sac's | "The erythrocytes produced in the yolk sac are large nucleated cells that enter the bloodstream just before the heart tube begins to beat at about 22 days' gestation. For the first 6 weeks, the circulating erythrocytes are largely yolk sac derived" | CAR | textbook | days / weeks "gestation" (PF by context) | human | `textbook` | CAR L11427 | LIB |
| first supplier | "The yolk sac is the first supplier of blood cells to the embryonic circulation … By day 60, the yolk sac no longer serves as an erythropoietic organ." | LAR | textbook | PF | human | `textbook` | LAR L11290 | LIB |
| first blood restricted to the sac; liver pale | "Human embryonic liver remained macroscopically pale prior to CS14"; "initial erythropoiesis is YS-restricted" | GOH23 | 169,798 cells from 10 samples, 4–8 PCW (CS10–23), single-cell RNA and protein, imaging | PCW / CS | human (compared with mouse, rabbit) | `measured` | GOH23 main text | FT |
| end of the sac's blood work | "A decline in the proportion of YS endoderm cells producing EPO was compensated by onset of EPO production by hepatocytes at 7 PCW"; MOO "Sie wird ab der sechsten Woche durch die einsetzende hämatopoetische Tätigkeit der Leber abgelöst" (gloss: from week 6 replaced by the liver); CAR "until about the sixth week"; LAR "By day 60" | GOH23; MOO; CAR; LAR | as above | 7 PCW; weeks 6; day 60 | human | `contested` week 6 vs 7 vs day 60 | GOH23 Results; MOO L4833; CAR L3601; LAR L11290 | FT; LIB |
| primordial germ cells | in the wall of the sac: OM "perhaps by stage 8 and certainly by stage 11" (arrival "unknown"); LAR 4th week; CAR 3rd week; SAD 3 weeks; MOO 3rd week (held in chapter 0; locator only) | ORM87; LAR; CAR; SAD; MOO | — | — | human | `contested` week 3 vs 4 | ORM87 L6985; LAR L1551; CAR L3599; SAD L23766; MOO L4837 | LIB |
| nutrient uptake and protein synthesis before the placental circulation | "the human secondary yolk sac likely performs key functions early in development, particularly uptake and processing of macro- and micronutrients, many of which are found in coelomic fluid"; "Although it is known to synthesize proteins … its transport functions are widely considered vestigial" | CIN17 | RNA-seq of first-trimester human sacs (n = 9), human villi (n = 11), mouse sacs (n = 8), chicken; coelomic-fluid proteome (165 proteins in ≥ 4 of 5 samples) | "first trimester" (weeks not printed in the passages read) | human + mouse + chicken | `inferred` (transcripts, not transport measured) | CIN17 Results and Discussion | FT |
| authors' own limit | "Obtaining experimental data for the human is impossible for ethical reasons" | CIN17 | — | — | — | — | CIN17 intro | FT |
| same, older textbook view | "The human yolk sac has traditionally been considered to be a vestigial structure with respect to nutrition; some evidence indicates that before the placental circulation is established, nutrients, such as folic acid and vitamins A, B12, and E, are concentrated in the yolk sac and are absorbed by endocytosis."; SAD "The role of the yolk sac is not clear. It may function as a nutritive organ during the earliest stages of development prior to the establishment of blood vessels."; MOO "In der zweiten und dritten Woche spielt der Dottersack eine Rolle für den Nährstofftransfer zwischen Chorionhöhle und Embryo, bis der uteroplazentäre Kreislauf vollständig aufgebaut ist" | CAR; SAD; MOO | textbook | PF (weeks 2–3 in MOO) | human | `textbook` | CAR L3591; SAD L8154; MOO L4830–4831 | LIB |
| other functions in the single-cell atlas | "roles in metabolism, coagulation, vascular development, and hematopoietic regulation"; the sac's endoderm makes coagulation proteins and EPO and THPO (EPO and THPO in humans and rabbits, not mouse) | GOH23 | as above | 4–8 PCW | human, mouse, rabbit | `measured` (RNA/protein expression) | GOH23 abstract, Results | FT |
| when the nutrient/metabolic work ends | endoderm "retinoic acid and lipid metabolic processes until 7 PCW, after which genes associated with cell stress and death were expressed" | GOH23 | as above | PCW | human | `measured` | GOH23 Results | FT |
| becomes part of the gut | "Im Verlauf der vierten Woche wird der proximale Teil der Dottersackwand in die Darmanlage des Embryos integriert … Das Dottersackendoderm kann so zu den Epithelien von Trachea, Bronchien, Lunge und Verdauungstrakt beitragen" (gloss: in week 4 the proximal part of the sac wall is taken into the gut; its endoderm may contribute to the lining of trachea, bronchi, lung and gut) | MOO; LAR (folding, roof of the sac becomes gut) | textbook | week 4 | human | `textbook` | MOO L4835–4836; LAR L3924–3935 | LIB |
| exocoelomic (coelomic) fluid | total protein median 70.00 g/L maternal serum, 3.09 coelomic, 0.13 amniotic | BUR25 Table 1 (Gulbis 1992; Jauniaux 1993) | cited studies | first trimester | human | `cited` | N31 §3b | N |
| "no direct human transport data" | BUR25 §1.6: "there are currently no" direct human transport data | BUR25 | — | — | human | `inferred` | N31 §3b | N |
| the sac's relation to the placental villi | "although a choriovitelline placenta is never established physically in the human, the placental villi, the exocoelomic cavity, and the secondary yolk sac function together as a physiological equivalent" | CIN17 (authors' proposal) | — | — | human | `inferred` (hypothesis) | CIN17 abstract | FT |
| Vietheer et al. | sac size varies with the mother's activity, body composition, sleep, and (in that study) the baby's sex | VIE23 | 190 women | 7 and 10 wk GA | human | `measured` (associations) | VIE23 abstract | FT |

## E. Breaking down (regression)

| item | statement | who | n / method | convention | warrant | locator | read |
| --- | --- | --- | --- | --- | --- | --- | --- |
| order in specimens at 5–6 weeks | the sac remnant goes first, then the distal artery, the vein last: "the yolk sac regressed first, followed by the regression of the VA until 6 weeks" | JIN22 | 20 embryos CS15–19 | "5–6 weeks" | `measured` (fixed; miscarriage / ectopic material, so not necessarily normal) | JIN22 abstract | FT |
| look at 5–6 weeks | the remnant "sandwiched between the VA and VV", "thinner than the umbilical artery and vein" and "had lost a capillary network for the vascular supply" (authors' Fig. 8A reading); "vacuole-like" in horizontal sections; "often communicated with or opened to the VV" | JIN22 | as above | — | `measured` / `inferred` | JIN22 Results, Fig. 8 | FT |
| layers, from ultrasound plus morphology | "Morphologically, the yolk sac showed degenerative changes after 9 weeks of gestation suggesting that the disappearance of the yolk sac in normal pregnancies was a spontaneous event of embryonic development rather than the result of mechanical compression by the expanding amniotic cavity." The abstract does not name which layer degenerates first. | JAU91 | 10 sacs from terminations examined | weeks of gestation (convention not stated) | `measured` | JAU91 abstract | AB |
| single-cell side | endoderm genes of "cell stress and death" after 7 PCW; HSPC "emergence and decline" | GOH23 | as in D | PCW | `measured` | GOH23 Results | FT |
| calcification | "Yolk sac calcification … associated with intrauterine embryonic demise in the first trimester" (two cases, histology in one); in embryoscopy a calcified sac was "a pearly 'golf ball'-like structure lying outside the embryo" at CS 14 in a missed abortion | HAR88; PIN22 | 2 cases; 1 case | first trimester | `measured` (case level); **calcification in normal regression: not found** | HAR88 abstract; PIN22 | AB; FT |
| 70 % of miscarriages | "Morphological abnormalities of the secondary yolk sac have been reported in 70% of first trimester human miscarriages (61), but separating cause from effect is impossible." | CIN17 Discussion (ref. 61) | cited | first trimester | `cited` | CIN17 Discussion | FT |
| shrinkage in size, living | peak 10 wk then fall to "just over 4 mm by 12 weeks" (BUR25 / JAU91c); disappearance "after 12 weeks" (STA96); sometimes to 13 wk (TAN12b) | see B | GA | `contested` (B2) | B | AB; N |
| "degenerates after week 12"? | **not supported as worded.** Sources that give a start put it earlier: morphological degeneration "after 9 weeks" (JAU91), size decrease "after 10 weeks" (JAU91; BUR25) or "after the 11th week" (STA96); "disappearance after 12 weeks" (STA96) is the end, not the start. SAD ties the shrinking to the end of the third month ("The yolk sac then usually shrinks and is gradually obliterated", after amnion–chorion contact). | as named | — | — | `contested` between SAD and the ultrasound papers | B2; A4 | — |
| size by 20 weeks | "nur noch ein ganz kleines Überbleibsel" | MOO | — | week 20 | `textbook` | MOO L4821 | LIB |

## F. Clinical pointer (for the scene's `hard` words only)

One or two sentences, no thresholds as fate. On early-pregnancy ultrasound the size and shape of the yolk sac are used by clinicians as one sign among others: studies have found that an unusually large or small sac goes with a higher chance of loss in a group of pregnancies (LDS92: all six women with a sac > 5.6 mm before 10 weeks had an abnormal outcome; STA96: sensitivity 68.7 %, specificity 99 %, in 117 pregnancies; DET20: large sacs until 8 weeks and small sacs after 8 weeks went with loss) and others found that a sac's presence or absence does not predict an outcome (KUR92: "not an early predictor of pregnancy outcome", 212 pregnancies; TAN12b: a sac persisting to 12–13 weeks was "not associated with adverse perinatal outcomes"), and JAU91 found that sac measurements "were not predictive of pregnancy outcome" in complicated pregnancies and that the sac's changes in embryonic death are "the consequence of abnormal embryonic development of death rather than being the primary cause". Sources: abstracts only (`AB`), except MAR21 (full text: no significant link between sac size and adverse outcome in 82 women, "only an abrupt increase in the diameter and volume of the yolk sac preceding pregnancy loss").

## 2. Stage by stage, for the drawing

Reading the table:

- Stage ages = ORM87 1987 ages (PF), as in note 36 §2 (the 2010 revision gives other ages for CS6–13; N36).
- "GA (mine)" = PF + 14 d, arithmetic shown, e.g. CS13: 28 + 14 = 42 d = 6 w 0 d.
- "living" = ultrasound in women. The living series (OUY) is by completed GA week; the match to a stage is **mine** (e.g. CS16: 7 w 2 d → week 7 row).
- Empty cell = nothing found in the sources read, not "nothing there".
- "what to draw" = what the sources in the row bear, written as a drawing instruction; **mine**.

| CS / PF week | PF age (d) | GA (mine) | where the sac lies | diameter, living | diameter, specimen | stalk | what the sac is doing | what to draw (**mine**) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CS6 | 13 | 27 d = 3 w 6 d | under the disc in the chorionic cavity; secondary sac forms from the primary; pieces of the primary at the abembryonic pole (ORM87 L4804–4813; LAR L2728) | | 0.11–0.24 × 0.20–0.24 mm (N31 §2a, N18, 13 d) | none; connecting stalk only (N18) | blood islands on the vesicle, stage 6a (ORM87 L4305) | before the drawn chapters |
| CS7 | 16 | 30 d = 4 w 2 d | in the chorionic cavity under the disc; may project beyond the disc's rostral limit (ORM87 L5761); detached vesicles in the cavity (7802) | | 0.13–0.16 × 0.26–0.31 mm (16–17 d; N31 §2a) | none (connecting stalk with allantois; "Stalk of umbilical vesicle" appears in a specimen list near the end of stage 7, ORM87 L6006; stage not re-checked) | wall of three layers; haematopoietic foci (ORM87 L5775–5793) | a small sac larger than the amnion, below the disc |
| CS8 | 18 | 32 d = 4 w 4 d | larger than the amnion; may project beyond the disc or be flush (ORM87 L6937) | | | | blood islands and vessels in the wall; PGCs "perhaps by stage 8" (ORM87 L6985) | as CS7 |
| CS9 | 20 | 34 d = 4 w 6 d | head and tail ends begin to lift off the sac (N36 row 9) | | | | blood islands "numerous", "vitelline plexus visible" (ORM87 L7958) | sac with a dense vascular surface |
| CS10 | 22 | 36 d = 5 w 1 d | | | | | wall of three layers by EM (ORM87 L8934); first erythrocytes enter the bloodstream "just before" the first beat (CAR L11427) | |
| CS11 | 24 | 38 d = 5 w 3 d | outside the embryo, in the exocoelom | "around 3 mm at 5 weeks GA" (BUR25 via N31); OUY starts at week 6 | | opens "widely into the gut" (ORM87 L9754) | "active blood islands, close together … all capillaries … filled with blood cells" (ORM87 L10403–10410); the DRW sheet says "3.7 mm at week 6" for CS11 — by this arithmetic CS11 is week 5, not 6 | a broad neck from belly to sac |
| CS12 | 26 | 40 d = 5 w 5 d | | as CS11 | | narrowing: "an umbilical stalk is taking form" (ORM87 L11140); Girgis 22 somites still "opens rather widely"; Johnson 24–25 somites "compressed rostrocaudally"; 30 somites "a vitelline duct" (ORM87 L12047) | | a neck narrowing to a short stalk |
| CS13 | 28 | 42 d = 6 w 0 d | in the exocoelom (SAD fig. 8.1/8.16 reading); the amnion starts to ensheathe stalk and coelom: "the beginning of the umbilical cord" (ORM87 L12603) | week 6: 3.1 / **3.7** / 4.7 mm (OUY P5/P50/P95; N31) | | "slender, vascularized … sharply marked"; "slender and longer" (ORM87 L12589–12600, L13738) | "maximum development of the umbilical vesicle" (ORM87 L13403); liver pale before CS14 (GOH23) | sac at its largest relative to the body; slender stalk; amnion drawing in round the stalk |
| CS14 | 32 | 46 d = 6 w 4 d | "immersed in coelomic fluid … highly vascular wall"; "amnion is still intact" (ORM87 L14397); "considerable size" (MOO Fig. 7.2, 32 d) | week 6: 3.7 mm P50 | | duct "open" inside the umbilicus, with artery and vein in periductal mesenchyme (SOF15, CS14 s2201) | loop begins (33–35 d, SOF15) | sac still large; a stalk that still has a lumen |
| CS15 | 33 | 47 d = 6 w 5 d | | week 6: 3.7 mm P50 | remnant present in embryos CRL < 10 mm; CRL of CS15 7–9 mm (N36) → JIN22 rows 6–10 mm (**mine**, CRL match) | duct "interrupted" at CS15, 35–37 d (SOF15); "stalk … had already disappeared" (HIK17); JIN22: no epithelial duct continuous with the gut in any of CS15–19 specimens; stalk with vessels still seen to ~5 wk | sac remnant "strikingly small", between artery and vein (JIN22) | the line from the gut is now a vascular strand; sources disagree on the sac size (living 3.7 mm vs JIN22 specimens: "equal to the thickness of the VA or VV") |
| CS16 | 37 | 51 d = 7 w 2 d | stalk with remnant either outside (7.5 mm CRL) or inside (9–10 mm CRL) the cord (JIN22 Fig. 1, 3, 4) | week 7: 3.5 / **4.3** / 5.3 mm | remnant present in all CRL < 10 mm embryos (JIN22) | distal vitelline artery no longer patent, 37–40 d (SOF15); right vein "free" (SOF15 Fig. 2g) | apex of the loop starts to herniate in "the 6th week" after straightening (SOF15) | strand shorter and thinner; loop beginning to enter the root of the cord |
| CS17 | 41 | 55 d = 7 w 6 d | | week 7: 4.3 mm P50 | CRL of CS17 11–14 mm; JIN22: remnant absent in 7 of 11 embryos CRL 11–20 mm (**mine**, CRL match) | "the intestinal loop herniates into the umbilical cord without rotation or coils" (ORM87 L18960) | | loop in the cord; vein as a free vessel |
| CS18 | 44 | 58 d = 8 w 2 d | | week 8: 4.1 / **4.8** / 5.6 mm | JIN22 18 mm embryos: remnant present in one of two (Table 1 rows R, S) | secondary loops form outside the abdomen CS17–18, 39–45 d (SOF15) | | |
| CS19 | 47½ | 61½ d = 8 w 6 d | | week 8: 4.8 mm P50 | CRL 18.2 mm mean (N36); JIN22: remnant in 16 and 20 mm rows P, T (rare) | artery gone distal (CRL 16–20 mm) | | |
| CS20 | 50½ | 64½ d = 9 w 1 d | | week 9: 4.2 / **5.0** / 5.8 mm | | no stage-specific statement | | |
| CS21 | 52 | 66 d = 9 w 3 d | | week 9: 5.0 mm P50 | | no stage-specific statement | | |
| CS22 | 54 | 68 d = 9 w 5 d | | week 9: 5.0 mm P50 | | no stage-specific statement | | |
| CS23 | 56½ | 70½ d = 10 w 0 d | | week 10: 4.4 / **5.3** / 6.4 mm | | gut loop "still in the cord at the end of week 8 in every book" (N36 §3i, §4) | peak size "nearly 6 mm at 10 weeks" (BUR25 via N31) | |
| PF wk 9 | 63–69 | GA 11 | "In der zehnten Woche … in der Chorionhöhle zwischen Chorion und Amnion" (MOO L4841; week convention not stated); amnion freely separate at 11–13+6 wk GA (LIN25 via N31) | 11.0–11.6 w GA: 5.0 mm (MAR21 Table 2) | "etwa 5 mm großes, birnenförmiges Residuum" at week 10 (MOO) | Sadler 9-wk fetus: "yolk sac and long vitelline duct visible in the chorionic cavity" (SAD fig. 8.1) | | |
| PF wk 10 | 70–76 | GA 12 | | "just over 4 mm by 12 weeks" (BUR25 via N31); disappears "after 12 weeks" (STA96) | | vitelline circulation gone "by about 10 weeks" (DEG21); duct "bis zur zehnten Woche vollständig zurück" (MOO); free vitelline vein at 9–10 wk (JIN22, unpublished) | gut returns from the cord (note 36 §4: week 10; CRL 37 to > 43 mm, NAG19) | |
| PF wk 11 | 77–83 | GA 13 | | 25 of 282 at 12–13+6 wk GA still had ≥ 5.6 mm (TAN12b) | | | | |
| PF wk 12 | 84–90 | GA 14 | amnion–chorion fusion "around 14–16 weeks" GA begins (LIN25 via N31) | "mostly disappear toward the end of the first … trimester" (TAN12b) | | | | |
| PF wk 13 | 91–97 | GA 15 | fusion window | | | | | |
| PF wk 14 | 98–104 | GA 16 | 91 of 325 (28 %) not yet fused at 16 wk GA (LIN25 via N31) | | | | | |
| PF wk 15 | 105–111 | GA 17 | | | | | | |
| PF wk 16 | 112–118 | GA 18 | | | | | | |
| around 20 wk | | GA ≈ 20–22 if MOO's "20. Woche" is PF, ≈ 20 if GA (convention not stated) | where a remnant persists: small subamniotic structure on the fetal side near the cord insertion (MOO) | | "ganz kleines Überbleibsel" (MOO L4821) | | | not drawn as a sac; at most a small mark near the insertion, and only after weeks 14–16 GA |

Week conversion for the PF rows: PF week N = N completed weeks = 7N d (63 d for week 9); GA = PF + 14 d, so PF week 9 starts at GA 11 w 0 d (**mine**). The OUY rows use completed GA weeks (week 6 = 6 w 0 d – 6 w 6 d).

## 3. Disagreements

| question | side A | side B | what the primary sources support |
| --- | --- | --- | --- |
| Is the sac inside or outside the cord's sheath? | LAR: "the pear-shaped body of the yolk sac remains within the umbilical sheath" (L5785); MOO names it "Nabelbläschen … weil später in die Nabelschnur aufgenommen" (L2053) | SAD: the sac is "in the chorionic cavity … connected to the umbilical cord by its stalk"; the cord "distally … contains the yolk sac stalk" (L10670–10679); MOO L4841: sac "in der Chorionhöhle zwischen Chorion und Amnion" at week 10; CAR: the sac "moves nearer the chorionic plate" | **Both occur in the one histological series that looked** (JIN22, 20 embryos): stalk and sac outside the cord at 7.5 mm CRL (Fig. 1), inside the cord at 9 and 10 mm CRL (Figs 3, 4); the series is miscarried/ectopic material and uses "approximately 5–6 weeks". LAR's own text also says only the "neck" is ensheathed (L5575). For the 6–10 week living picture: the sac outside the amnion in the exocoelom (BUR25, CIN17: "floats in the exocoelomic cavity"). **Unresolved as one rule**; it can change between specimens of the same size. |
| When does the duct close and separate from the gut? | CS15, 35–37 d (SOF15); "ceased to exist at ~35 days" (HIK17); "most likely to disappear at 4 weeks" and no epithelial duct in any CS15–19 specimen (JIN22) | "by 6 weeks … lost contact" (CAR); "Ende der sechsten Woche … abgeschnürt" (MOO); "mid second month fully separated" (MOO L9117); "regresses between the fifth and eighth weeks" (LAR); "between the second and third months" (SAD); "by the tenth week" (MOO Q&A) | The two 3D / serial-section papers (SOF15, JIN22; fixed specimens, n not pooled) put the open lumen's end at CS15 (≈ 5 weeks PF). The textbooks' later dates (6 weeks to month 3) refer to the stalk as a whole (vessels plus remnants) or give no primary. A stalk containing vessels and a sac remnant is seen to ≈ 5–6 weeks (JIN22) and its vein longer ("9–10 weeks", unpublished). **Different things are being dated**: the epithelial duct (≈ CS15), the artery (CS16 / CRL > 16 mm), the sac remnant (CRL > 10 mm often absent), the vein (weeks later). |
| When does the sac disappear? | "nearly 6 mm at 10 weeks, … just over 4 mm by 12 weeks" (BUR25 citing JAU91); "disappearance after 12 weeks" (STA96) | 25 of 282 persist to 12–13+6 wk (TAN12b); 5.0 mm mean at 11.0–11.6 w (MAR21); SAD "end of the third month … shrinks and is gradually obliterated"; MOO week 20 "ganz kleines Überbleibsel"; CAR "may persist throughout much of pregnancy" | Ultrasound: the usual disappearance ≈ GA 12–13 wk, range to ≥ 13 wk; a small remnant in specimens later (MOO; no source with a frequency or n). Specimen histology at CS15–19 (JIN22): the remnant is already absent in 7 of 11 embryos of CRL 11–20 mm — much earlier than the living-woman series. **Not reconciled**: histology (miscarried material, n = 20) and ultrasound (live births) disagree on how large and how long the sac is at 6–8 weeks PF. |
| When do amnion and chorion fuse? | "around 14–16 weeks" GA; 28 % not fused at 16 wk (LIN25, ultrasound, n = 325) | "Between the fourth and eighth weeks … completely takes over the chorionic space" (LAR); "at the end of the third month" (SAD) | Only LIN25 measured it (ultrasound, living, one centre). LAR's weeks 4–8 and SAD's end of month 3 are textbook statements and differ from each other and from LIN25 (GA 14–16 ≈ PF 12–14, **mine**). |
| What is Meckel's diverticulum? | the persisting yolk sac (LAR L2722: "on rare occasions it persists in the form of … Meckel's diverticulum") | the persisting proximal part of the duct (CAR, MOO, SAD, LAR L12700 itself) | The diverticulum is a part of the duct; LAR's own two statements differ. The prevalence "2 %" is textbook; the primary reviews give 1.2 % (autopsy, ZAN08), 0.3–2.9 % (HAN18). |
| Sex difference in sac size | none (KUB21, n = 92) | 24 % larger in girls at 10 wk (VIE23, n = 190) | not settled; no drawing consequence. |

## 4. What the piece shows now, and what this contradicts or refines

Reference: DRW header; the scene text in the brief.

1. **"The texts we hold give no stage at which the stalk thins or breaks down."** Refine. Primary papers give stages: the gut opening is wide at CS11, narrows at CS12, is a "slender, vascularized stalk" at CS13 (ORM87), has a lumen at CS14, is interrupted at CS15 (35–37 d; SOF15), and the distal artery is gone at CS16 (37–40 d; SOF15; JIN22 at CRL > 16 mm). The same fine line at every stage to CS23 shows a continuous thread that these papers do not.
2. **"The sac in the same fine thread at every stage … small ball on a long thread near the placental end" (stages 18–23).** Two sets of evidence disagree: living ultrasound gives 4.1–6.4 mm sacs at GA weeks 8–10 (OUY) and a sac–fetal-pole distance of about 2–4 mm (mean, 6–9 wk; KUB21), i.e. close to the embryo, not far out; textbook photographs show a "long vitelline duct" at 9 weeks (SAD fig. 8.1) and "yolk stalk becomes very long" (CAR); the serial-section series (JIN22) finds the sac remnant "strikingly small" and in 7 of 11 embryos of CRL 11–20 mm absent. The scene cannot satisfy all three.
3. **Sac "against the inside of the chorion, above the insertion".** BUR25/CIN17 say the secondary sac "never makes contact with the inner surface of the chorionic sac" (N31 §3b; note 31 §14 already warns). The sheet places it against the chorion — check that a gap is drawn.
4. **The sheet's source locators for the stalk.** In ORM87 the "slender and longer" stalk sentence (L13738) belongs to **stage 13**, the "compressed rostrocaudally … early umbilical stalk" to a **stage 12** specimen (L12330), and the "immersed in coelomic fluid … amnion is still intact" figure to **stage 14** (Fig. 14-2, L14397); the sheet files them under 14–15, 13 and 11.
5. **"vesicle 3.7 mm at week 6 from the last period" for CS11.** By PF + 14 d, CS11 is GA 5 w 3 d (38 d); 3.7 mm is the P50 for GA week 6, i.e. CS13–15 (N31 §3a). For 5 weeks the only figure is "around 3 mm" (BUR25 via N31).
6. **"just over 4 mm by 12 weeks, then degenerates."** Refine: degeneration is reported from about 9–10 wk GA (JAU91 abstract), the size falls from 10–11 wk, and "disappearance after 12 weeks" (STA96) is an end; some sacs persist to 13 wk (TAN12b).
7. **Larsen keeps the sac in the cord's sheath, Sadler puts it outside.** Not resolvable as a rule (§3); the one series that looked found both (JIN22). The sheet's choice (outside, as SAD) can stay, with the other named.
8. **The vesicle larger than the embryo is long (stages 11–13).** Holds in ultrasound (YSD 3.7 mm vs CRL 3.5 mm at GA week 6, OUY P50 via N31) and in OM stage 13 "maximum development" (L13403); at GA week 8 the embryo (CRL 20.2 mm) is longer than the sac (4.8 mm).
9. **Gut loop and stalk at the root of the cord.** Sheet: the vitelline duct "joins the midgut at the tip of the loop" and the stalk leaves from the apex. SOF15: "the vitelline artery and duct … at the apex of the midgut loop" at CS14; by CS16 the duct is not open. The vein stays as a free vessel through the loop's time in the cord (SOF15 "marked the apex … until shortly after the return"; JIN22). Drawing a thread out of the apex to the sac at CS17–23 is a drawing of vessels at best.

## 5. What the journey can use

- Order of events, each with its stage, as a row of small facts (C3), not a single "the stalk thins" claim.
- Hold-card candidates: "the first blood is made on the yolk sac" (ORM87 blood islands from stage 6; GOH23 liver pale before CS14); "the sac does the work of a placenta before the placenta does" is **not** to be stated as fact — CIN17 call it a proposal and BUR25 says no direct human transport data exist; say "genes for taking up fats, vitamins, iron are switched on in the sac" with the species (human, with mouse and chicken as comparison).
- The relay: sac to liver at about 6–7 weeks after fertilisation (GOH23 7 PCW; MOO week 6; LAR day 60), then the sac fades.
- "How big": 3.7 to 5.3 mm at GA weeks 6–10 in living women (OUY via N31); a sac "about 5 mm … pear-shaped" (MOO, week 10).
- Where the hands can show the sac: close to the embryo in the live picture (distance about 2–4 mm, KUB21), further out in textbook photographs (SAD fig. 8.1).
- For `hard` words (F): a sentence on ultrasound use with LDS92/STA96/KUR92/TAN12b side by side, no cut-offs.

## 6. Cautions

- **Convention.** GA vs PF throughout; JIN22 says "approximately 5–6 weeks" for CS15–19 without defining the weeks; MOO writes "Entwicklungswoche" and does not say which convention in the passages read; SAD's "9-week fetus" caption does not say. Where unsaid, the cell says so.
- **Specimens are not living.** JIN22 (20 embryos) is miscarried and ectopic material; SOF15 and HIK17 are from collections (cause of loss unknown); NAG19 is MRI of fixed fetuses. They show structure, not timing in a living child.
- **Living series are of continuing pregnancies.** OUY: IVF, one Chinese centre, live births ≥ 37 wk, birth weight > P5 (N31 §14). Papaioannou: pregnancies ending in a normal live birth. Calliper placement differs (inner vs outer wall; OUY centre of wall, VIE23 outer-to-outer, KUB21 not stated).
- **KUB21's distance** is the straight distance in one plane between the sac and the fetal pole, in a sample of women referred with threatened miscarriage as well as normal pregnancies; it is not the stalk's length.
- **Abstract only** for the older ultrasound papers (JAU91, STA96, LDS92, KUR92, CEP97, KJK94, BRO92, TAN12b, DET20, PAP10): their numbers are as printed in the abstracts; the tables (mm by week) are in the paywalled full texts. The mm-by-week for JAU91 reached me only through BUR25 (N31).
- **The BUR25, OUY, ROS20, LIN25 rows** are from note 31, not re-read here.
- **Textbooks give no primary** for the Meckel "2 %", the "9-week fetus" appearance, the cord/sac relation, or the weeks of regression.
- **The HAR88 / PIN22 calcification** comes from embryonic death; it is not evidence that a calcified sac is normal.
- **VIE23's "24 % larger in girls"** is not repeated by KUB21; do not draw a sex difference.
- **GOH23's "persists until CS23 (~8 PCW)"** is a sentence of their introduction, not a finding; living scans see the sac to GA 12–13 (≈ PF 10–11).
- **Unverified:** the Pathology Outlines page (HTTP 429) was not read; its figures (embryonic vessel remnants in cords, yolk sac remnants "in all normal intact placentas") reached me only as a search-result summary and are **not used**.

## 7. What could not be found

- How often a yolk-sac remnant is found on the term placenta, and its size (searches: Europe PMC, PubMed; WebSearch; the textbooks say "very rare" (MOO) or "often absent" (ROS20) with no n). Found instead: vitelline-vessel remnants in 4–11 % of cords (DEG21) and 23.1 % of 1,000 cords with some embryonic remnant (JAU89).
- Stalk width in mm or length in mm by stage or week: only the exponential fall (≈ 3.1-fold per day, CS10–12, HIK17) and "equal to the thickness of the VA or VV" (JIN22); no length for the stalk.
- A week-by-week table of the yolk-sac diameter in spontaneously conceived pregnancies (PAP10 full text; JAU91 full text; Lindsay's table): paywalled.
- Primary measurements of the sac in preserved specimens CS9–23 (ORM87's extracted text has none).
- The first week of visibility on ultrasound with a measured n (MOO "early fifth week"; BUR25 "5 weeks"; DET20 starts at 5 weeks).
- The sequence of layers in normal regression (what degenerates first within the wall): JAU91's abstract does not name it; the full text and Hoyes 1969 (cited by ORM87) were not obtained.
- Primary basis of the textbook Meckel "2 %".
- Cord length and width in weeks 4–8 (already open in DRW).

## 8. Verification

Counts of rows by `read` (tables A–F and §2 cells, counted from this file's tables; a row with two sources counts once per class named):

- full text, this pass (`FT`): see count line below
- abstract only (`AB`)
- library (`LIB`)
- held note, not re-read (`N`)

Rows with a `read` column in tables A–F: 103. Rows by read class (a row naming two classes counts in both): `FT` 38, `AB` 18, `LIB` 46, `N` 14. Stage table (§2): source mentions by class — library texts (ORM87, LAR, CAR, SAD, MOO) 30; full-text papers read this pass (JIN22, SOF15, HIK17, GOH23, MAR21, KUB21) 20; abstract-only papers (NAG19, TAN12b, STA96, DEG21) 5; held notes or papers not re-read (N31, N36, N18, BUR25, OUY, LIN25) 26. Sources opened this pass: 9 full-text web papers (JIN22, SOF15, HIK17, GOH23, CIN17, MAR21, KUB21, VIE23, PIN22), 5 library texts (ORM87, LAR, CAR, SAD, MOO), 18 abstract-only records (JAU91, STA96, LDS92, KUR92, CEP97, KJK94, BRO92, HAR88, TAN12a, TAN12b, DET20, PAP10, NAG19, ZAN08, HAN18, TEH, DEG21, JAU89).

Arithmetic shown in the file (all **mine**): GA = PF + 14 d for every stage row; 25 ÷ 282 = 8.9 %; 6.6 % × 231 ≈ 15 cords; OUY week mapping to stage by completed GA week.

Quotes were copied from the files and records named, on 2026-12-10. The extracted ORM87 headings ("STAGE 11" etc.) were used to assign each passage to its stage; the stage of ORM87 L25020 ("Macerated. Narrow yolk stalk") could not be fixed and is unused.
