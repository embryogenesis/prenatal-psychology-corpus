<!-- SPDX-License-Identifier: CC0-1.0 -->

# Primary papers for days 1–14 in the dish — Istanbul consensus 2025, ESHRE IVF-lab practice 2026, Gomez 2022, Kromp 2023, Shahbazi 2016, Molè 2025

Register throughout: `morphological`. Warrants per datum: `measured` (in
the paper named), `consensus` (expert agreement, Istanbul 2025 / ESHRE
good practice), `cited` (the paper repeats another paper's number; source
named), `inferred` (my reading or arithmetic). **Every number in this note
comes from embryos in a dish** — IVF or ICSI embryos in culture medium, or
surplus IVF embryos cultured past implantation stage on plastic or gels.
Nothing here is an in-vivo observation unless stated. Times are hours
after insemination (conventional IVF) or after sperm injection (ICSI)
unless stated; days are counted with day 0 = day of insemination/ICSI,
the IVF-lab convention. Note 18 counts days post-ovulation / post-
fertilisation, which is roughly the same origin (`inferred`), but the
in-vitro and in-vivo series are different embryos under different
conditions.

Sections: 1 sources · 2 Gomez 2022 time-lapse dataset (own statistics) ·
3 Istanbul 2025 · 4 ESHRE good practice 2026 · 5 Kromp 2023 · 6 Shahbazi
2016 · 7 Molè 2025 · 8 hour-by-hour synthesis table · 9 dish versus body ·
10 corrections to notes 07, 13, 18 · 11 answers to note 13 §6 · 12 still
unanswered · 13 cautions.

Locators: XML papers (Europe PMC JATS) have no pages — locator =
section heading as printed, plus table/figure number. Molè 2025 (PDF):
`MOL pdf p. N` = PDF page (1 + form feeds in the `pdftotext -layout`
extraction).

## 1. Sources read

| id | citation | file | read how |
| --- | --- | --- | --- |
| GOM | T. Gomez, M. Feyeux, J. Boulant, N. Normand, L. David, P. Paul-Gilloteaux, T. Fréour, H. Mouchère, "A time-lapse embryo dataset for morphokinetic parameter prediction", *Data in Brief* 42 (2022) 108258, doi:10.1016/j.dib.2022.108258, PMC9120221 | `Gomez_et_al_2022_time_lapse_embryo_dataset_Data_Brief.PMC9120221.xml` | read in full (short data paper: abstract, specifications, data description, methods, ethics) |
| GOMd | the GOM dataset itself (Zenodo record 7912264 in the local metadata file; the paper cites doi:10.5281/zenodo.6390798), licence CC BY-NC-SA 4.0 | `models/_local/gomez-2022-timelapse-annotations/` (annotations, time-elapsed, grades CSV) | all 704 annotation files and 704 time-elapsed files parsed with `python3 -I` (script in `$TMPDIR`); statistics only, table not copied. **No SOURCE.md exists** in that folder or in its sibling `gomez-2022-timelapse/`; provenance taken from the paper and `zenodo-7912264.json` |
| IST | Working Group on the update of the ESHRE/ALPHA Istanbul Consensus (G. Coticchio et al.), "The Istanbul consensus update: a revised ESHRE/ALPHA consensus on oocyte and embryo static and dynamic morphological assessment", *Hum Reprod* 40(6) (2025) 989–1035, doi:10.1093/humrep/deaf021, PMC12127515 | `Istanbul_consensus_update_2025_ESHRE_ALPHA_Hum_Reprod_Table_1_timings.PMC12127515.xml` | all running text, consensus points and text tables 2–6, 8–9 read in full; **Tables 1, 7, 10, 11 and Fig. 1 are images absent from the XML — not read**; supplementary data and reference list not read |
| ESH | ESHRE IVF Labs Working Group, "ESHRE recommendations on Good Practice in the IVF laboratory", *Hum Reprod* 41 (2026) 1245–1269, doi:10.1093/humrep/deag096, PMC13429877 | `ESHRE_good_practice_in_the_IVF_lab_2026_Hum_Reprod.PMC13429877.xml` | sections from "Handling of biological material" to "Cryopreservation", Discussion, Table 1 read in full; management sections searched for temperature / gas / pH / light only |
| KRO | F. Kromp, R. Wagner et al., "An annotated human blastocyst dataset to benchmark deep learning architectures for in vitro fertilization", *Sci Data* 10 (2023) 271, doi:10.1038/s41597-023-02182-3, PMC10175281 | `Kromp_et_al_2023_human_blastocyst_dataset_Sci_Data.PMC10175281.xml` | read in full (images and CSVs on Figshare not opened) |
| SHA | M. N. Shahbazi, A. Jedrusik, S. Vuoristo et al. (M. Zernicka-Goetz), "Self-organisation of the human embryo in the absence of maternal tissues", *Nat Cell Biol* 18 (2016) 700 ff., doi:10.1038/ncb3347, PMC5049689 (author manuscript) | `Shahbazi_et_al_2016_human_embryo_self_organisation_to_day_13_Nat_Cell.PMC5049689.xml` | main text, figure legends, Methods read in full; Supplementary Tables 1–2 and videos not available — not read |
| MOL | M. A. Molè, S. Elderkin, I. Zorzan et al. (F. Domínguez, P. J. Rugg-Gunn), "Modeling human embryo implantation in vitro", *Cell* 189 (2026; online 2025) 87–105, doi:10.1016/j.cell.2025.10.027 | `Mol_et_al_2025_modelling_human_implantation_in_vitro_Cell.pdf` (48 pdf pp.; text layer clean) | pdf pp. 2–12 and 16 (results to post-implantation development; discussion; limitations), STAR Methods pp. 24–30 (ethics, embryo culture, staging), legends Figs. 1–5, S2–S4; Figs. 3 and 5 viewed as rendered pages. Not read: pp. 13–15 (scRNA-seq, ligand–receptor, AXL), rest of methods, references |

## 2. Gomez et al. 2022 — 704 time-lapse videos, and the statistics computed here

### 2a. What the dataset is (GOM, all `measured` facts about the data)

- **Who / when / where**: 716 infertile couples, ICSI cycles 2011–2019,
  Nantes University Hospital; "only ICSI cycles were included … as we
  considered that conventional IVF would lead to different developmental
  timings as compared to ICSI" (Experimental Design, Materials and
  Methods). No assisted hatching.
- **Selection**: videos with < 6 annotated phases excluded, then a random
  10 % taken → 704 videos. 499 embryos "considered to be morphologically
  viable and subsequently chosen for transfer"; the other 205 discarded
  for poor development (abnormal morphology, abnormal pronucleus number,
  necrosis, fragmentation, delay) or image problems (same section). The
  dataset does not say which video is which.
- **Culture** (same section): from fertilisation (day 1) to blastocyst
  (day 5 or 6) "at 37 °C with 5% O2 and 6% CO2", sequential medium G1
  plus (day 0–3) then G2 plus (Vitrolife).
- **Imaging**: EmbryoScope (Vitrolife), image every 10–20 min, 635 nm LED,
  Hoffman modulation contrast; 7 focal planes; 500 × 500 px greyscale
  JPEG (Data Description; Specifications Table). Measured in the files:
  median frame interval 0.30 h (5th–95th pct 0.20–0.30 h).
- **Events**: 16, definitions of Ciray et al. 2014 (`cited`): tPB2 (second
  polar body), tPNa / tPNf (pronuclei appear / fade), t2 … t8, t9+,
  tM (morula), tSB (start of blastulation), tB (full blastocyst), tEB
  (expanded blastocyst), tHB (hatching blastocyst) (Data Description).
  Annotations are "timings in hours post-fertilization" — for ICSI this is
  hours after injection (`inferred`; the paper does not define t0
  further). One embryologist per video; prospective from 2014, earlier
  ones "retrospectively checked".

### 2b. Statistics computed from the 704 annotation files (`measured` by GOM annotators; statistics `inferred` here)

Method: for each video, event onset = elapsed hours at the event's start
frame; median and 5th–95th percentile (linear interpolation) across
videos that annotate the event. 704 files, 0 non-monotonic sequences, 6
frame indices without a time value (dropped). Recording ends at a median
of 119.9 h (range 46.1–167.3), so late events are censored: embryos
transferred or frozen on day 5 never show tEB/tHB. **tHB is annotated in
only 5 videos — useless as a hatching time.** Population: 499 transfer-
grade + 205 discarded embryos, mixed; so these are not reference values
for good embryos.

| event | n | median h | 5th–95th pct h | what it is |
| --- | --- | --- | --- | --- |
| tPB2 | 604 | 3.4 | 2.1–5.8 | second polar body extruded |
| tPNa | 644 | 7.1 | 5.0–11.1 | pronuclei appear |
| tPNf | 693 | 24.6 | 20.4–31.8 | pronuclei fade (envelope breakdown) |
| t2 | 689 | 27.0 | 22.7–34.9 | 2 cells |
| t3 | 459 | 38.0 | 29.6–47.5 | 3 cells |
| t4 | 649 | 39.3 | 33.5–49.8 | 4 cells |
| t5 | 521 | 50.1 | 37.8–62.8 | 5 cells |
| t6 | 547 | 53.0 | 44.2–67.0 | 6 cells |
| t7 | 514 | 55.0 | 46.3–75.2 | 7 cells |
| t8 | 601 | 56.8 | 47.6–80.1 | 8 cells |
| t9+ | 596 | 71.6 | 54.3–87.5 | 9 or more cells |
| tM | 560 | 93.8 | 80.6–110.3 | morula (compaction complete) |
| tSB | 519 | 101.7 | 87.9–119.1 | cavity starts |
| tB | 468 | 110.3 | 94.3–130.0 | full blastocyst |
| tEB | 386 | 113.3 | 96.1–135.3 | expanded blastocyst |
| tHB | 5 | 138.2 | 129.8–142.1 | hatching (n too small) |

Intervals within the same embryo (median, 5th–95th pct, h): tPNa→tPNf
17.0 (12.9–23.3), n = 640 — the pronuclei are visible ≈17 h; tPNf→t2
2.5 (1.7–3.5), n = 679; t2→t3 11.5 (2.1–14.1), n = 449; t3→t4 1.0
(0.4–12.0), n = 424 — the 3-cell stage is short, the second and third
blastomeres divide almost together; t4→t5 12.0 (1.0–16.3), n = 471;
t2→t4 12.3 (10.0–17.0), n = 641; t4→t8 16.5 (12.5–37.2), n = 563; t8→tM
35.5 (15.7–50.4), n = 494; tM→tSB 7.0 (2.0–16.3), n = 519; tSB→tB 8.0
(3.0–17.4), n = 465; tB→tEB 1.5 (0.5–13.1), n = 380.

Grades file: TE and ICM grades A/B/C (scheme not stated in GOM) for 196
and 160 videos respectively; the rest "NA". Not analysed further.

Reading for the piece (`inferred`): the rhythm is one division about
every 12 h, but not in steps of doubling — 2, then a short-lived 3, then
4; 5 to 8 spread over ≈7 h; then a long quiet day (t8 → morula ≈35 h)
in which the cell edges disappear; then the cavity opens within ≈7 h of
compaction and fills within ≈8 h more.

## 3. Istanbul consensus update 2025 (IST)

**Table 1 was read afterwards from its image** (2026-11-29, by the main
session). In the JATS XML, Table 1 is a single embedded image
(`deaf021ilf1.jpg`); it was fetched with the article's supplementary
archive from the Europe PMC interface and is kept beside the papers in
`Istanbul_2025_images/`. Table 7 (morula ranking, `deaf021ilf2.jpg`) was
looked at as well; Tables 10–11 and Figure 1 are in the same folder and
were not read.

Table 1, 2024 columns (`measured` by the source on 140 872 zygotes, here
`cited`; hours post-insemination; medians rounded to the hour; all
assessment times after the fertilisation check ± 1 h):

| observation | 2011 timing (hpi) | median time to reach the stage, ICSI / IVF (h) | best time to look, ICSI / IVF (hpi) | share expected at that stage, ICSI / IVF |
| --- | --- | --- | --- | --- |
| fertilisation check (pronuclei) | 17 ± 1 | n/a | 16–17 / 16–17 | 98 % with visible pronuclei (Barrie 2021b) |
| pronuclei fade (tPNf) | 23 ± 1 | 23 / 24 | 25 / 26 | 53 % / 53 % |
| two cells (t2) | 26 ± 1 (ICSI), 28 ± 1 (IVF) | 26 / 27 | 31 / 32 | 77 % / 79 % |
| four cells (t4), day 2 | 44 ± 1 | 38 / 39 | 43 / 45 | 64 % / 67 % |
| eight cells (t8), day 3 | 68 ± 1 | 57 / 58 | 63 / 65 | 49 % / 51 % |
| morula (tM), day 4 | 92 ± 2 | 89 / 91 | 93 / 95 | 47 % / 44 % |
| full blastocyst (tB), day 5 | 116 ± 2 | 108 / 107 | 108 / 108 | 47 % / 52 % |
| expanded blastocyst (tEB), day 5 | 116 ± 2 | 113 / 113 | 111 / 112 | 34 % / 34 % |

The table has **no hatching row** and nothing for days 6–7. Against the
Gomez medians of §2 (704 embryos, ICSI): two cells 27.0 h, four cells
39.3 h, eight cells 56.8 h, full blastocyst 110.3 h and expanded 113.3 h
agree with Table 1 to within about 2 h; the morula is later in Gomez
(93.8 h against 89 h), which may be a difference in what the annotators
call a morula. Pronuclear fading agrees less well (24.6 h against 23 h).

What Table 1 is (footnote, `measured` by the source, reported here as
`cited`): "Morphokinetic timings are obtained from manually annotated
embryos in vitro (n = 140 872 2PNs—56 066 IVF and 84 806 ICSI)
(Unpublished Care Fertility multicentre data 2013–2022), fresh oocytes
only"; nomenclature Ciray 2014; "Hpi, hours post-insemination"; no
guidance for days 6–7 (insufficient data). Caption: "Time lapse data
generated reference timings related to specific embryo developmental
stage assessments" (§1 "Expected timeline of embryo development").

### 3a. Reference time point (IST §1, consensus point)

"This should be set relative to the time of insemination, and uniformly
reported as hours post-insemination" (§1 consensus points) — for ICSI
the injection is the insemination (`inferred` from the usage "26 ± 1 h
post-insemination" for ICSI, §1). Pronuclei appear ≈1 h later after IVF
than after ICSI (Nagy 1998, `cited`, §1), because the sperm must first
cross cumulus, zona and oolemma. IVF vs ICSI (all `cited`, §1): t2 later
in IVF (Dal Canto 2012b; Kirkegaard 2016; De Munck 2022, 373 sibling
embryos — only t2 differs); t2 0.98 h earlier in ICSI, tSB and tB 1.157
and 1.510 h *later* in ICSI (Barrie 2021a, 2376 embryos); Bodri 2015:
IVF 1.5 ± 1.1 h behind beyond the 2-cell stage.

Things that slow development in the dish (§1, `cited`): lower
temperature and alkaline pH drift (Swain 2015; Wale & Gardner 2016); 20 %
oxygen vs 5 % — "significantly slower development" (Kirkegaard 2013).

### 3b. Timings in the text (hpi; static observation windows are `consensus`, TLT values `cited`)

| stage | value | warrant / source | locator |
| --- | --- | --- | --- |
| fertilisation check (2011) | 17 ± 1 hpi: two polar bodies, two pronuclei | consensus 2011, `cited` | §3 "Timing of zygote assessment" |
| PN visible — best window | 16.0–16.5 hpi: > 98 % of 2PN zygotes show PN; later the share falls by early PN breakdown; 54 746 ICSI + 26 302 cIVF embryos, 30-min bins 15–20 hpi | `cited` (Barrie 2021b) | same |
| PN check (2025) | 16–17 hpi, both IVF and ICSI; checking syngamy statically "not recommended" | `consensus` | §3 consensus points |
| PN juxtaposition | 8–9 hpi | `cited` (Barberet 2019) | §3 "Pronuclei (PN)" |
| cytoplasmic halo | forms 2–4 h after PN appearance, gone ≈1 h before PN breakdown; visible in 82–98 % of zygotes | `cited` (Coticchio 2018; Ezoe 2020; Ebner 2003) | §3 "Cytoplasmic halo" |
| first cleavage, "early" | before 25–27 hpi | `cited` | §4 "Timing of first cleavage"; Table 4 |
| 2-cell check (2011) | ICSI 26 ± 1 hpi, IVF 28 ± 1 hpi | consensus 2011 | §1 |
| day 2 | 44 ± 1 hpi; expected 4 cells | consensus 2011; 2025 keeps "4 cells on Days 2" | §4 "Timing of cleavage-stage …", consensus points |
| day 3 | 68 ± 1 hpi; expected 8 cells | same | same |
| compaction | "usually starts at the 8- to 16-cell stage"; ≈90 % start at 8 cells or later (Iwata 2014); compaction on day 2 "atypical" | `consensus` / `cited` | §4 "Initiation of compaction" |
| day 4 | 92 ± 2 hpi; morula expected | consensus 2011 | §5 "Timing of morula assessment" |
| tM, "optimal range" | 81.3–96.0 hpi (strong predictor of blastocyst formation) | `cited` (Motato 2016) | §5 "Other morphological features" |
| day 5 | 116 ± 2 hpi | consensus 2011 | §6 "Timing of blastocyst scoring" |
| "formation and expansion of a blastocoel cavity in embryos leading to a live birth" — the update's wording; **Coticchio 2023 itself (note 26) prints these as mean time to the expanded blastocyst for all 9 609 frozen blastocysts, ± standard error, not for live-birth embryos**; full-blastocyst times there are 91.9 / 103.4 / 118.0 / 133.9 h | day 4 98.4 ± 0.4 hpi; day 5 112.4 ± 0.1; day 6 131.6 ± 0.1; day 7 151.2 ± 0.5 | `cited` (Coticchio 2023), mislabelled in the update | same |
| day-7 blastocysts | "may represent 5–10% of all useable blastocysts" | `cited` (Hammond 2018) | §6 "Day of blastocyst formation" |
| within-cohort spread | "a one-day delay or speed-up can be observed" among embryos of one patient | `cited` (Shebl 2021) | §5 "Timing of morula assessment" |

### 3c. Morphology by stage (IST)

**Oocyte** (§2): optimal = spherical, uniform zona, "uniform translucent
cytoplasm free of inclusion", size-appropriate polar body (2011,
`consensus`). Size thresholds, "without consideration of the ZP
thickness": small < 100 µm and large ≥ 125 µm diameter have very low
developmental potential (Bassil 2021, `cited`); giant > 180 µm excluded,
probably tetraploid (§2 "Oocyte size"; Table 2). **No normal zona
thickness and no normal oocyte diameter are given anywhere in the text.**
Zona variants: thick, dark, irregular surface, denser; inner-layer
birefringence (polarised light). Dysmorphisms with sizes: vacuoles
(fluid-filled, translucent; "Very large vacuoles (>25 μm)"),
refractile bodies (lipid + dense granules, yellow lipofuscin
autofluorescence; "large RF (>5µm)" in Table 2 — the running text says
"larger than 5 mm", an evident typo), sER clusters, central granularity,
darker ooplasm, ovoid shape. ≈15–20 % of retrieved oocytes are immature
(MI or GV) after stimulation (§2 "Immaturity", `cited`).

**Zygote** (§3): optimal = "spherical oocyte with two polar bodies, and two
centrally located, juxtaposed pronuclei that are even sized, with
distinct membranes", nucleolar precursor bodies clustered at the contact
region (2011). Moderate shrinkage of the fertilised oocyte "also as a
result of PBII extrusion" (Liu 2014, `cited`, §3 "Zygote size"); zygote
diameter < 113 µm associated with lower blastocyst formation (Table 3).
PN grow until shortly before breakdown; the male PN is "normally larger"
(Barberet 2019; Ezoe 2022b; Orevich 2022, `cited`). A large single PN is
defined as ≥ 31 µm diameter or ≥ 710 µm² projected area (§3 "Nulli-…",
`cited`). Halo = a cortical zone of reduced granularity, probably
mitochondria and organelles drawn toward the pronuclei (Squirrell 2003,
`cited`). NPB clustering can be lost by "active NPB dispersal in the few
hours preceding PNBD" (Cavazza 2021).

**Cleavage** (§4): optimal day-2 embryo = 4 equal mononucleated
blastomeres "in a three-dimensional tetrahedral arrangement" with < 10 %
fragmentation; day 3 = 8 such cells (2011, `consensus`, §4 "Number of
cells …"). Fragment = "a membrane-bound extracellular cytoplasmic mass,
often not including chromosomes" (§4 "Fragmentation"); degrees: < 10 %,
≤ 25 %, > 25 % of embryo volume ("for a 4-cell embryo, 25% fragmentation
would equate to one blastomere in volume"). Most blastomeres < 45 µm
(day 2) and < 40 µm (day 3) lack nuclei (Johansson 2003, `cited`) — i.e.
these are fragments, not cells. Fragments appear and are re-absorbed
during cleavage (Hardarson 2001, `cited`, §4 opening). Unequal cell
size = 25 % difference in mean diameter between smallest and largest
cells; only at 2, 4 and 8 cells should all cells be equal. Multinucleation
at the 2-cell stage in 29–43 % of embryos (TLT), falling by the 4-cell
stage (§4 "Multinucleation", `cited`). Abnormal cleavage (direct,
reverse, chaotic): 11.4 % per cleaved embryo (Barrie 2017b, `cited`).
Ovoid oocytes can give a planar 4-cell arrangement and delayed blastocyst
(Ebner 2008c).

**Morula** (§5): in TLT, morula = "end of the compaction process"
(Ciray 2014). Compaction spans from the moment "any two blastomeres …
start to compact" to just before blastocoel formation (§4 "Initiation
of compaction"). Fully vs partly compacted morula; partly compacted =
loss of mass by fragmentation or blastomere elimination — *exclusion*
(cells left out from the start) or *extrusion* (pushed out after full
compaction) (§5 "Other morphological features", `cited` Lagalla 2020,
Coticchio 2021). Failure to compact is linked to "lower surface tension"
— weak contractility (Firmin 2024, `cited`). Vacuoles can form around
compaction. Once most blastomeres are in the compacting mass, cell number
cannot be counted.

**Blastocyst** (§6, Table 9, `consensus` grading = Gardner): expansion
stages 1 early (blastocoel < half the embryo volume), 2 (≥ half), 3 full
(fills the embryo), 4 expanded ("blastocoel larger than that of the early
embryo, with a clearly thinning zona"), 5 hatching ("trophectoderm
starting to herniate though the zona"), 6 hatched ("completely escaped
from the zona"). ICM A "Prominent, easily discernible, with many cells
that are compacted and tightly adhered together" … C "Very few cells";
TE A "Many cells forming a cohesive epithelium" … C "Few and larger
cells". **Collapse**: "Approximately one in four blastocysts show
spontaneous collapse and re-expansion and even fewer have more than one
collapse" (Marcos 2015, `cited`; §6 "Spontaneous collapse"); collapsing
blastocysts more often aneuploid. **Cytoplasmic strings** connecting TE
and ICM appear in 55–85 % of expanded, transferred blastocysts (§6
"Cytoplasmic strings", `cited`). Two ICMs: rare, few case reports;
"splitting of the ICM is unlikely to occur until after embryo transfer"
(§6 "Other morphological features", `consensus` reading). No blastocyst
diameters, no cell counts and no hatching duration in IST.

## 4. ESHRE good practice in the IVF laboratory 2026 (ESH)

Read: sections "Handling of biological material" through
"Cryopreservation", "Discussion" and Table 1 in full; laboratory
management sections (staffing, quality, safety, traceability, consumables,
contingency) only searched for temperature, gas, pH and light. All items
are `consensus` (good-practice recommendations); the paper gives almost
no target numbers.

- **The dish conditions are a convention, not a copy of the body**:
  "Owing to our current inability to assess the in vivo reproductive
  tract environment in real time, the ideal levels of these variables
  have been arbitrarily set" (Ng 2018, `cited`; "Embryo culture" opening
  paragraph). The variables are temperature, pH, osmolality.
- **Temperature**: oocytes kept "close to 37°C" during retrieval ("Oocyte
  retrieval and processing"); semen delivered within 60 min "avoiding
  extreme temperatures (<20°C and >37°C)"; "even slight changes (±1°C)"
  change sperm motility measurements ("General andrology procedures").
  No incubator set-point is prescribed.
- **Oxygen**: "low oxygen concentration (∼5%) should be used" against
  oxidative stress ("Different approaches or culture systems …"). CO₂ and
  O₂ in incubators "regularly checked"; **no CO₂ value or pH value is
  given**.
- **Buffers**: MOPS/HEPES "preferably not used" for culture, only for
  longer manipulations in air (denudation, ICSI) ("Handling of biological
  material").
- **Light**: "Reduce blue light exposure as much as possible"; aspirates
  searched under a stereomicroscope at 8–60× ("Oocyte retrieval …").
- **Oil overlay** reduces but does not abolish evaporation, osmolality,
  temperature and pH drift; depends on drop size, dish, atmosphere, oil
  viscosity ("Different approaches …").
- **Media**: sequential vs single-step — "insufficient evidence" for either
  (same section). Single-embryo culture advised for traceability; group
  culture possible.
- **Insemination**: conventional IVF with 0.1–0.5 × 10⁶ progressively
  motile sperm/ml; co-incubation "usually performed overnight", 2–4 h
  possible ("Conventional IVF"). ICSI: cumulus removed with hyaluronidase,
  tail membrane broken "posterior to the midpiece", polar body away from
  the injection site, oolemma rupture assured ("ICSI procedure").
- **Fertilisation check**: PN and both polar bodies at 16–17 h after
  insemination, under ≥ 200× with Hoffman or equivalent optics
  ("Scoring for fertilization", following IST).
- **Biopsy**: blastocyst stage standard; ≈5–10 TE cells removed; removal
  of ≈10 cells associated with lower implantation than 2–6 cells (Guzman
  2019, `cited`); zona opened by laser ("Embryonic stage of biopsy";
  "Method of zona opening").
- **Transfer**: 10–20 µl of medium recommended ("Embryo transfer").
- Bacterial contamination of culture < 1 % ("Different approaches …").

Nothing in ESH on embryo size, hatching timing or appearance.

## 5. Kromp et al. 2023 — 2 344 blastocyst images (KRO)

Read in full (short data descriptor). All `measured` facts about the data
set; no morphometry.

- **Material**: 2 344 blastocysts from 837 patients, one Austrian centre
  (ethics: Johannes Kepler University Linz, 1238/2021), 4-year period;
  IVF or ICSI; sequential medium (OS Cleav / OS Blast, Cooper Surgical);
  culture "through day 5" planned for all; transfer on day 4 (if a
  blastocyst was already there) or day 5 (Methods, "Embryo development").
  Only blastocysts **selected for transfer or freezing** were photographed
  — a doubly selected population. Images: Olympus IX50 at 400×, one
  static image each ("Blastocyst imaging"). 752 (32.1 %) went to fresh
  transfer, with clinical outcomes.
- **Gardner definitions as used here** ("Gardner criteria"): grade 1
  "beginning blastocoel formation"; grade 2 cavity "≤half of the size of
  the embryo" (IST Table 9 says ≥ half for stage 2 — the two papers
  phrase the 1/2 boundary oppositely); 3 cavity fills the embryo; 4
  "Once the blastocyst starts to increase in size - a phase that is
  characterized by the thinning of the zona pellucida"; 5 hatching begins;
  6 hatched. "at the early blastocyst stage (grades 1 and 2) ICM and TE
  are not yet clearly identifiable". **"no grade 6 blastocysts were seen
  in this study"** — by day 5 in this clinic no embryo had fully hatched
  (same section).
- Low grades are rare in this selected set: ICM grade C 23 images, TE
  grade C 72 ("Consortium annotation").
- Observer agreement: experts vs consensus accuracy 0.78 ± 0.12
  (expansion), 0.74 ± 0.06 (ICM), 0.70 ± 0.14 (TE) (Table 2) — the
  grades used throughout IVF are judgements with ≈25 % disagreement.
- Clinical columns (Table 1, value ranges in the data): female age 20–45
  y; endometrial thickness "at ovulation induction" 4–20 mm; COCs 2–26;
  MII oocytes 1–22; day 4 or 5. Range only; no distribution given in the
  paper.

Use for the piece: a source of real blastocyst photographs at 400×
(Figshare, licence not checked here); no numbers on size or time.

## 6. Shahbazi et al. 2016 — human embryos cultured to day 13 without maternal tissue (SHA)

Read in full: main text, figure legends, Methods, statistics. **Not
read**: Supplementary Tables 1–2 (per-day cell counts, polarisation
counts) and Supplementary Videos — not in the XML. Days are "days of
development" = days post-fertilisation (Methods: "embryo day 7-8 post
fertilization"). All `measured` unless marked.

### 6a. Material and culture (Methods; Results first section)

- **Embryos**: supernumerary, cryopreserved IVF embryos donated with
  informed consent under three HFEA licences (Cambridge R0193-1-a, King's
  College / Guy's R0075, Crick R0162) ("Ethics Statement"). Thawed at
  day 5–6 (blastocysts) or day 1–3 (cleavage, then cultured to
  blastocyst). Embryos "showing abnormalities (fragmented blastomeres or
  developmentally arrested) were discarded" — a third selection after the
  clinic's own two.
- **Zona removed** with acidic Tyrode's solution before plating
  ("Human embryo thawing and zona pellucida removal") — **hatching does
  not happen in this system; it is replaced by a chemical step**.
- **Substrate**: 8-well IbiTreat µ-plates (Ibidi) — optical-grade
  treated plastic, no cells, no matrix stated.
- **Medium**: first 48 h IVC1 = Advanced DMEM/F12 + 20 % heat-inactivated
  fetal bovine serum + glutamine, penicillin/streptomycin, ITS-X
  (insulin, transferrin, selenite, ethanolamine), 8 nM β-oestradiol,
  200 ng/ml progesterone, 25 µM N-acetyl-cysteine; then IVC2 with 30 %
  KnockOut Serum Replacement (or 20 % human cord serum) instead of FBS;
  medium refreshed daily ("Human embryo in vitro culture …"). The only
  "maternal" signals are the two steroid hormones added to the medium.
- **Gas / temperature**: 37 °C, **21 % O₂** / 5 % CO₂ (or 5 % O₂ / 5 %
  CO₂ when indicated). Imaging every 30 min, z-range 120 µm in 5 µm steps
  ("Human embryo time-lapse imaging").
- **Stop**: day 13, "because the internationally recognized ethical
  limit for human embryo culture is up to day 14 or to the first signs of
  development of the primitive streak" (Results, first section).

### 6b. Oxygen: the dish needs the opposite of the IVF standard (Results; Fig. 2)

After 4 days in culture, 49 % of 59 embryos (about 29; the count is my
arithmetic, the paper prints the percentage and N) at 21 % O₂ kept an
OCT4-positive epiblast; **0 of 20 at 5 % O₂** did, and showed fragmented
nuclei (Fig. 2c legend; "Statistics and reproducibility"). The authors'
reading (`inferred` by them): "preservation of the epiblast in vitro
beyond day 7 might benefit from higher O2 concentrations possibly
because of the increase in embryo size". So days 7–13 in this system
ran at atmospheric oxygen, which IVF practice avoids before day 5–6
(ESH §4; IST §1).

### 6c. Sequence, day by day (Results; Fig. 4f model)

| day (post-fert.) | event in the dish | n / count | locator |
| --- | --- | --- | --- |
| 5–6 | thawed blastocysts; OCT4+ inside cells present; epiblast and hypoblast **not yet segregated** in unattached blastocysts | — | Fig. 2a–b; Results "Development of the embryonic …" |
| 5–7 | "a series of contractions and expansions reflecting collapse and subsequent enlargement of the blastocyst cavity … as observed in IVF clinics" | time-lapse; Supp. Video 1 | Results, first section |
| end of 7 | "the blastocyst cavity completely collapsed and embryos attached to the dish"; growth begins and continues to day 12–13 | Fig. 1: 5 embryos, 3 developed correctly | Results, first section; Fig. 1 legend |
| 7–8 | clear separation: ≈20 OCT4+ epiblast cells surrounded by ≈50 GATA6+ hypoblast cells; epiblast unpolarised | Supp. Table 2 (not read) | Results "Development of the embryonic …" |
| from 8 | CK7+ **multinucleated** cells at the outer surface with "characteristic lacunae" (= syncytiotrophoblast) vs single-nucleus cells next to the epiblast–hypoblast (= cytotrophoblast) | 3D segmentation | same; Fig. 3d–e |
| 8–9 | hypoblast moves to one side of the epiblast "as occurs in human embryos developing in vivo" (cited: Carnegie series) | — | same |
| 8–9 | epiblast cells radially arranged around "a small central lumen" = **pro-amniotic cavity**; apico-basally polarised in 31 % of embryos; **no apoptosis or debris** in the lumen | 9 of 29 epiblast-bearing embryos formed the cavity (Fig. 4 legend) | Results "Human epiblast polarisation …"; Fig. 4a |
| 10–11 | two kinds of OCT4+ cells: columnar next to the hypoblast (epiblast disc) and "squamous and flat" on the opposite side (prospective amniotic epithelium), close to cells with nuclei ≈2.5× epiblast nuclear volume (trophoblast) | 3D reconstruction | Results "Human bi-laminar disc formation"; Fig. 4c |
| 11 | second cavity below the epiblast, lined by GATA6+ cells = **prospective (primary) yolk sac** | Supp. Video 8–9 | Results "Human prospective yolk sac formation"; Fig. 4d–e |
| 11 | epiblast mean 328 cells; hypoblast up to 79 | Supp. Table 2 (not read) | Results "Development of the embryonic …" |
| 12–13 | growth continues; culture stopped | Fig. 1 | Results, first section |

The model figure (Fig. 4f legend) groups this as: segregation of epiblast
and hypoblast "day 7"; polarisation and pro-amniotic cavity "day 8-10";
cyto- / syncytiotrophoblast "day 8-10"; amniotic epithelium, yolk sac
and bilaminar disc "day 10-11".

Sizes: **no diameters, disc dimensions or cavity volumes are given in the
text** — only scale bars (100 µm in Fig. 1, 50 µm in Figs. 2–4). Fig. 5b
quantifies lumen size in stem-cell organoids, not embryos.

### 6d. What the culture lacks (from the paper's own description; `inferred` where marked)

- No uterus, no endometrial cells, no maternal blood or vessels: the
  title's "absence of maternal tissues".
- No zona and no hatching (removed chemically).
- No three-dimensional substrate: the embryo attaches to flat treated
  plastic and spreads (`inferred` from "attached to the dish"; no
  invasion is possible). The trophoblast therefore cannot invade
  anything; the syncytium forms on the outside of a flattened embryo
  (`inferred`).
- Atmospheric oxygen, bovine serum or serum replacement, two steroid
  hormones, daily medium change; no hCG measurement reported.
- Stopped at day 13 by the 14-day rule.
- Very small numbers: Fig. 1, 5 embryos (3 correct); Figs. 3–4, 59
  embryos, 29 with an epiblast, 9 with an organised epiblast
  ("Statistics and reproducibility"). "Although this system may not be
  able to fully recapitulate all the complex aspects of human
  embryogenesis in vivo" (Discussion).

### 6e. Against note 18 (Hertig / Carnegie)

- **Amnion origin**: SHA shows a lumen opening *inside* the epiblast by
  polarisation (hollowing), then flat OCT4+ cells on the far side — i.e.
  the prospective amniotic epithelium comes from the epiblast, not by
  delamination from cytotrophoblast. This supports account (c) (Enders
  1986 rhesus, rearrangement within the epiblast) and Luckett's cavity
  inside the ICM, and is against Hertig & Rock's trophoblast-derived
  amnioblasts (note 18 §4.6) — **for embryos in a dish without a uterus**.
  SHA: "the formation of the pro-amniotic cavity in the human embryo is
  not triggered by apoptosis" (Discussion). Caveat: the identification
  of amnion cells is by shape and OCT4 only, at day 10–11.
- **Timing**: in vivo (note 18) 7-day specimens (8225, 8020) already have
  a bilaminar disc and an amniotic cleft; in SHA the epiblast is an
  unpolarised cluster at day 7–8, the cavity appears at day 8–9 and the
  bilaminar disc / amnion at day 10–11. **The dish runs ≈1–3 days behind
  the Hertig ages** for amnion and disc (`inferred`; note that Hertig
  ages are themselves estimated ± 1 day, note 18 §2b).
- **Yolk sac**: SHA's cavity at day 11 lined by hypoblast (GATA6+) cells
  supports the hypoblast origin of the primary yolk-sac lining (Luckett),
  against Hertig's trophoblast-derived exocoelomic membrane (note 18 §4.7)
  — again in a system with no maternal tissue. Hertig sees the primary
  umbilical vesicle at 9 d; SHA's at 11 d.
- **Syncytium**: in vivo the syncytium is at the implantation pole at 7 d
  (note 18); SHA finds multinucleated cells at the *periphery* from day 8
  with lacunae — lacunae form here without any maternal vessels to engulf
  (`inferred`: so lacuna formation itself does not require maternal
  capillaries; note 18 §4.3 has Böving's "derived from engulfed maternal
  vessels").
- **Cell numbers**: HRA's 8663 (4½ d) had 8 embryonic cells; SHA's
  ≈20 epiblast + ≈50 hypoblast at day 7–8 and 328 epiblast at day 11
  have no Hertig counterpart (HRA does not count cells after 4½ d).

## 7. Molè et al. 2025 — human embryos implanting into an engineered endometrium to day 14 (MOL)

Read: Summary, Introduction, Results on endometrium model, blastoids,
embryo implantation, culture comparison and post-implantation
development (pdf pp. 2–12), Discussion and "Limitations of the study"
(pdf p. 16); STAR Methods sections "Ethics statements", "In vitro
implantation of human embryos", "Embryo culture models lacking
endometrial cells", "Bright-field imaging and staging" (pdf pp. 24–30);
legends of Figs. 1–5, S2–S4. Figures 3 and 5 looked at as rendered pages
(pdf pp. 8, 11) to read bar heights. **Not read**: single-cell
transcriptomics and ligand–receptor / AXL-inhibitor results (pdf pp.
13–15), most STAR Methods (cell lines, sequencing, statistics),
reference list. Days = "d.p.f." (days post-fertilisation). All `measured`
unless marked.

### 7a. Material and system

- **Embryos**: 248 supernumerary IVF blastocysts, vitrified at 5 d.p.f.,
  donated with informed consent at Cambridge IVF, CRGH London, King's
  Fertility London, IVIRMA Valencia, Stanford RENEW Biobank; HFEA licence
  RO209-1-a and Spanish and Californian approvals (pdf pp. 24–25 / e4–e5;
  p. 28 / e8). Thawed, recovered 2–5 h; "only the recovered blastocysts
  that fully expanded were taken forwards" (p. 28 / e8). Degenerated
  embryos excluded ("Exclusion criteria", same page).
- **The scaffold (CREST)**: stromal cells from endometrial biopsies of
  "healthy, fertile donors" in a dextran hydrogel with an MMP-cleavable
  crosslinker plus collagen I, III, VI and fibronectin; endometrial
  epithelial organoid fragments grown on top into a SOX17+ surface
  epithelium within 4 days; transwell insert (pdf p. 3 / 88). Thickness
  "∼180 μm" and volume "∼6 mm3", stiffness close to in-vivo endometrium
  (pdf p. 5 / 90). Hormones: 4 days oestradiol, then 8 days oestradiol +
  progesterone + cAMP to imitate the mid-secretory phase; stromal cells
  turn cuboidal and secrete prolactin and IGFBP1; ciliated cells on ≈50 %
  of the surface epithelium in the proliferative phase, fewer in the
  secretory; pinopodes; glandular openings deepen into tubes; glycodelin
  secreted "directly into the surrounding tissues" (pdf p. 5 / 90).
- **Medium** for the embryo (HEM-1 from 5 to 9 d.p.f., HEM-2 9–12,
  HEM-3 from 12): Advanced DMEM/F12 with B27, N2, glutamine, N-acetyl-
  cysteine, nicotinamide, charcoal-stripped FBS 2 → 5 → 10 %, human serum
  albumin 5 → 10 %, hyaluronan 0.5 mg/ml ("a slightly viscous
  environment that encourages embryo contact"), oestradiol 10 nM,
  progesterone 1 µM, prolactin, **hCG 1 µg/ml and hPL added**, IGF-1,
  EGF; half the medium changed daily (pdf p. 28 / e8). 37 °C, **20 % O₂**,
  5 % CO₂ (same page).
- **Zona**: embryos were left to hatch in the scaffold; "For some
  embryos, the zona pellucida was removed" with acidic Tyrode's (pdf p.
  28 / e8). Which ones is not stated in the parts read.
- **Stop**: 14 d.p.f. in UK and Spain, 12 d.p.f. in the US ("stopped by
  12 days or before the appearance of the primitive streak", pdf p. 25 /
  e5). Embryos were then fixed or dissociated for sequencing.

### 7b. Stages and timing in the dish (Fig. 3; pdf pp. 7–8 / 92–93; staging definitions pdf p. 30 / e10)

| d.p.f. | stage (MOL's definition) | what is seen |
| --- | --- | --- |
| 5 | 1 hatching | "still hatching from zona pellucida and floating" |
| 5–6 | — | "blastocysts hatched from the zona pellucida and expanded their blastocoel cavity" (p. 7); Fig. 3B at 6 d.p.f. labels an "Empty zona" beside the hatched blastocyst — **the empty zona stays behind as a shell** |
| ≈6–7 | 2 apposition | "initial loose contact … orienting the inner cell mass towards the surface epithelium" (p. 30); main text: "orienting the polar trophectoderm toward the scaffold" (p. 7); "Significant expansion of the blastocoel" vs stage 1 |
| ≈7 | 3 adhesion | firmly attached, no movement on gentle agitation; "the blastocoel cavity remains intact, and the structure is largely spherical" |
| ≈8 | 4 implantation | "deflation of the blastocoel and acquisition of a dome-shaped morphology" (p. 7); trophoblast proliferates and spreads into the stroma, spherical form lost (p. 30) |
| 10 | invasion | "embryos had penetrated the epithelial layer and were no longer visible on the surface" (p. 7); Fig. 3B "Loss of borders" |

Day of implantation (Fig. 3D, % of embryos that implanted; bar heights
read from the rendered figure, ± ≈1 %, `measured` / reading `inferred`):
6 d.p.f. ≈1–2 %, 7 ≈22 %, 8 ≈46 %, 9 ≈26 %, 10 ≈4 %. Denominator chain
(Fig. 3E): 117 thawed → 31 (26 %) degenerated on thawing → 86
transferred → 68 apposition and adhesion → **52 implanted and survived
to the end (60 % of transferred)**, 34 arrested. Text: "Implantation was
achieved in 60% of transferred embryos (n = 52/86)" (p. 7).

Hormones secreted by the embryo (Fig. 3F, S3J; means of three
experiments; per-day n from 2 to 19 embryos): hCG at 6 d.p.f. "similar
to previous reports", rising after implantation; PAPP-A and PlGF "sharp
increase at 10 d.p.f."; hPL stable 7–11, rising 12–14 (p. 7 / 92).
Caveat (`inferred`): hCG and hPL are also *added* to HEM, so the measured
rise is above a supplemented baseline.

### 7c. Post-implantation morphology (pdf pp. 10–12 / 95–97; Fig. 5)

- **10 d.p.f.** (2/2 embryos): epiblast rosette (OCT4+); hypoblast cells
  columnar and tightly packed under the epiblast; **yolk-sac cavity
  bounded by flat, dispersed SOX17+ cells** (Fig. 5A; S4D).
- **12 d.p.f.**: epiblast expanded; Fig. 5B "twinning with initial
  formation of amniotic cavity (1/2 embryos)" — one of two embryos had two
  epiblast clusters. From 12 d.p.f.: trophoblast in direct contact with
  stroma; at the invasion front mononuclear CK7+ cytotrophoblast among
  multinucleated SDC1+, hCG+ syncytiotrophoblast "arranged in plate-like
  assemblies"; **fluid-filled lacunae** in the syncytium, "equivalent to
  those seen in vivo from CS5b onward", dividing it into trabeculae;
  HLA-G+ extravillous trophoblast "migrating into the endometrial
  stroma"; CK7+/TP63+/E-cadherin+ **cytotrophoblast columns** through the
  trabeculae to the margin ("first seen in CS5c embryos" in vivo, cited)
  and their lateral spread as the beginning of a **cytotrophoblastic
  shell** (pdf p. 12 / 97; Fig. 5F–L).
- **14 d.p.f.** (2/2): bilaminar disc of epiblast and hypoblast flanked
  by amniotic and yolk-sac cavities; putative amnion cells TFAP2C+ OCT4+
  SOX2− next to the amniotic cavity; putative extraembryonic mesoderm
  (vimentin+, "not specific") over the hypoblast and lining the outside of
  the yolk sac (Fig. 5C; S4E–I).
- Authors' staging: "hallmarks of in utero embryos at CS5c-CS6a"
  (Discussion, pdf p. 16 / 101).
- **Epiblast cell number** (Fig. 5D, OCT4+ nuclei, mean ± SEM read from
  the plot, broken y-axis): 10 d.p.f. ≈19 (n = 2, ≈12 and ≈26); 12 d.p.f.
  ≈24 (n = 8, ≈5 to ≈90); 14 d.p.f. ≈118 (n = 6, ≈7 to ≈245). Spread is
  wide.
- **Epiblast area** (Fig. 5E, axis printed "Area (x10³ µm²)"): 12 d.p.f.
  ≈0.2 (n ≈ 9), 14 d.p.f. ≈1.2 (n ≈ 8, up to ≈3.3); Carnegie comparison
  bars CS5b ≈0.3, CS5c ≈0.65, CS6 ≈0.75 (one specimen each). Text: "similar
  to in utero embryos at Carnegie stages (CS) 5b, 5c, and 6" (p. 12 / 97).
  Caution (`inferred`): read literally, 10³ µm² gives an epiblast of
  ≈30–35 µm across at CS6, far below note 18's disc widths of 0.2 mm for
  CS6 — so either the unit label or the measured quantity (a single
  optical section?) differs; **do not use these areas for scale until
  checked**.
- No blastocyst or implantation-site diameters are given in the text;
  scale bars 50 µm (Fig. 3B) and 100–200 µm (Fig. 5).

### 7d. The culture comparison — what the uterus adds (pdf p. 10 / 95; Fig. 4)

Embryos at 12–14 d.p.f., three systems: "2D" (glass coated with 1 %
Geltrex: embryos "spread superficially but not invade"); "3D" hydrogel
with the same matrix proteins but no endometrial cells; CREST.

| measure | 2D | 3D no cells | CREST |
| --- | --- | --- | --- |
| attached and continued development | 52 % (15/29) | 43 % (9/21) | 80 % (24/30) |
| organised epiblast at 12 d.p.f. | 20 % (1/5) | n.g. in text | 80 % (8/10) |
| at 14 d.p.f., lineage marker expression | 56 % (5/9) | 20 % (1/5) | 50 % (7/14) |
| organisation at 14 d.p.f. | "flat expanses of predominantly OCT4-positive cells", none organised | organised epiblast, "minimal hypoblast and trophoblast development and little outgrowth" | epiblast 75 % (6/8), hypoblast 56 % (5/9), trophoblast 86 % (12/14) organised |

Reading (`inferred`, and the authors' own: "the necessary role of
endometrial cells for promoting trophoblast differentiation", p. 16):
flat culture (Shahbazi-type) lets the embryo attach and the epiblast
survive but not take shape; a 3D matrix lets the epiblast organise; the
trophoblast's columns, shell, lacunae and invasion need endometrial
cells.

### 7e. What CREST still lacks (pdf p. 16 / 101 "Limitations of the study"; `inferred` additions marked)

- "Our model does not attempt to recreate the full complexity of the
  endometrium" — no immune cells, no vascular cells (limitation 1); so
  **no maternal blood vessels, no maternal blood, no spiral arteries to
  open** (`inferred`): lacunae stay fluid-filled, never blood-filled.
- Stroma only ≈180 µm thick; "a thicker stromal compartment might …
  facilitate the modeling of deeper embryo invasion" (limitation 2).
- No myometrium, no uterine cavity, no uterine fluid or peristalsis, no
  opposite wall (`inferred`); the embryo is placed on the scaffold by
  pipette — it does not arrive from a tube.
- Hormones fixed by protocol, not by a corpus luteum; hCG and hPL are in
  the medium from the start (pdf p. 28 / e8).
- 20 % oxygen (pdf p. 28 / e8), not the low-oxygen environment of the
  early uterus (no in-vivo value is given in MOL).
- Stopped at 14 d.p.f. (UK, Spain) or 12 (US) by law and consent terms.

## 8. Hour by hour, fertilisation to day 14 — synthesis (all in a dish)

Reference: h = hours after insemination / ICSI (GOM: ICSI only; IST:
both, "hpi"). d = days post-fertilisation (SHA, MOL; day 5 ≈ 120 h,
`inferred`). BAY column repeated from note 07 for comparison (340
euploid ICSI embryos, `cited` there).

| event | GOM median (5th–95th) h, n | IST | BAY (note 07) | later papers |
| --- | --- | --- | --- | --- |
| 2nd polar body | 3.4 (2.1–5.8), 604 | — | 3.5 | — |
| pronuclei appear | 7.1 (5.0–11.1), 644 | ≈1 h later after IVF than ICSI (`cited`); juxtaposed 8–9 h | 8.3 | — |
| halo | — | forms 2–4 h after PN appear, gone ≈1 h before PN breakdown | — | — |
| PN most visible | — | 16.0–16.5 h (> 98 %); check at 16–17 h (`consensus`) | — | — |
| PN fade | 24.6 (20.4–31.8), 693 | — | 23.3 | — |
| 2 cells | 27.0 (22.7–34.9), 689 | "early" < 25–27 h; ICSI ≈1 h earlier than IVF | 25.8 | — |
| 3 → 4 cells | 38.0 / 39.3; 3-cell lasts ≈1.0 h | 4 cells at 44 ± 1 h (`consensus` 2011) | 36.9 / 38.3 | — |
| 5 → 8 cells | 50.1 → 56.8 | 8 cells at 68 ± 1 h | 49.9 → 58.7 | — |
| ≥ 9 cells | 71.6 (54.3–87.5), 596 | compaction starts at 8–16 cells | — | — |
| morula (compaction complete) | 93.8 (80.6–110.3), 560 | 92 ± 2 h; "optimal" 81.3–96.0 h (`cited`) | 88.9 | — |
| cavity starts | 101.7 (87.9–119.1), 519 | — | 99.0 | — |
| full blastocyst | 110.3 (94.3–130.0), 468 | expanded blastocyst, all frozen blastocysts by day of formation: d4 98.4, d5 112.4, d6 131.6, d7 151.2 h (`cited`; see note 26); scoring 116 ± 2 h | 109.9 | — |
| expanded | 113.3 (96.1–135.3), 386 | stage 4, "clearly thinning zona" | — | — |
| collapse / re-expansion | — | ≈1 in 4 blastocysts (`cited`) | — | SHA: repeated contractions and expansions days 5–7 |
| hatching | 138.2 (129.8–142.1), **n = 5 only** | stage 5 herniation, 6 hatched | — | KRO: no fully hatched blastocyst by day 5 (n = 2 344 photographed); MOL: hatching at 5 d, hatched and empty zona left by 6 d |
| apposition / adhesion | — | — | — | MOL ≈6–7 d / ≈7 d |
| implantation (into stroma) | — | — | — | MOL ≈8 d (range 6–10, peak 8: ≈46 %); SHA attachment to plastic end of day 7 |
| epi/hypo segregated | — | — | — | SHA day 7–8 (not in free day 5–6 blastocysts); ≈20 epi + ≈50 hypo |
| syncytium, lacunae | — | — | — | SHA multinucleated + lacunae from day 8; MOL lacunae, columns, EVT from 12 d |
| pro-amniotic cavity | — | — | — | SHA day 8–9 (lumen in epiblast); MOL amniotic cavity starting 12 d |
| yolk-sac cavity | — | — | — | MOL 10 d; SHA 11 d |
| bilaminar disc + amnion | — | — | — | SHA day 10–11; MOL 14 d (CS5c–6a by the authors) |
| epiblast count | — | — | — | SHA 328 (day 11); MOL ≈19 (10 d), ≈24 (12 d), ≈118 (14 d) |
| culture stopped | — | — | — | SHA day 13; MOL 14 d (UK, Spain) / 12 d (US) |

GOM sits ≈1–5 h later than BAY from PN fading onward (24.6 vs 23.3; 93.8
vs 88.9) — consistent with GOM including the 205 discarded embryos and
BAY only euploid ones (`inferred`). The 5th–95th spread widens from ≈4 h
at the polar body to ≈30–40 h at the blastocyst.

## 9. Dish versus body

What these papers say or show about in-vivo difference, with the evidence:

1. **Culture conditions are not calibrated to the body.** ESH: ideal
   temperature, pH and osmolality "have been arbitrarily set" because the
   tract cannot be measured in real time (`consensus`, `cited` Ng 2018).
   IST: oxygen at 20 % vs 5 % slows development (Kirkegaard 2013); lower
   temperature and alkaline drift slow it; media and culture systems
   "have a significant impact on embryo morphokinetics" (§1). Every hour
   in §8 is therefore a property of embryo + incubator, not of embryo +
   tube.
2. **The insemination method shifts the clock** by ≈1 h (PN, t2) (IST §1).
   In the body the start is unobserved; IVF hours cannot be converted to
   hours after coitus or ovulation from these papers (`inferred`).
3. **Hatching**: dish data say day 5–6 (MOL; KRO: none complete by day
   5). In vivo, note 18: 8663 had lost its zona at 4½ d in the uterus;
   ORM87 cites in-vitro emergence at 6–7 d. **None of these six papers has
   in-vivo hatching evidence.** Whether the zona is hatched from or
   dissolved in the uterus stays open.
4. **Implantation day**: dish adhesion ≈7 d, implantation peak 8 d (MOL);
   SHA attaches to plastic at the end of day 7. Hertig's in-vivo estimate
   of attachment is 5½–6 d and his 7-day specimens are already
   superficially implanted (note 18 §5). On the Hertig ages the dish is
   ≈1–2 days late (`inferred`); Wilcox's hCG appearance at 8–10 days
   after ovulation (note 07, `cited`) fits the dish timing about as well.
   Ages on both sides are ± 1 day.
5. **Post-implantation pace**: SHA's bilaminar disc / amnion at day 10–11
   and MOL's CS5c–6a hallmarks at day 14 vs Hertig's CS5c at 11–12 d and
   CS6 at 13 d (1987 ages) → the dish runs ≈1–3 days behind the 1987
   chronology; against the 2010 ages (CS6 = 16–18? d, note 18 §3k) it
   runs *ahead* (`inferred`). MOL's direct comparisons (epiblast area vs
   CS5b/5c/6; lacunae "equivalent to those seen in vivo from CS5b
   onward") are the only quantitative dish–body links here, and the area
   units need checking (§7c).
6. **Oxygen**: SHA needed 21 % O₂ after day 7 for the epiblast to survive
   (0/20 at 5 %); MOL ran at 20 %. The in-vivo oxygen around an implanting
   embryo is not given in either paper.
7. **Lacunae without blood**: both SHA (on plastic) and MOL (in
   endometrium without vessels) produce lacunae; in vivo they fill with
   maternal blood at ≈11–12 d (note 18). The dish shows that the spaces
   are made by the trophoblast; the blood is the body's addition.
8. **Selection**: every dish embryo here passed one to three filters
   (clinic grading; transfer/freezing decision; research exclusion of
   fragmented or arrested embryos; survival of thawing). In MOL 26 % of
   thawed embryos degenerated before transfer (Fig. 3E).

## 10. Corrections to earlier notes

| note, place | earlier statement | correction from these papers |
| --- | --- | --- |
| 07 §1 IST row; 07 §2c `imp.hatching` | Istanbul 2025 timing table "is an image and was not read"; tHB "not read" | the table is now read (§3): medians for pronuclear fading to expanded blastocyst, **no hatching row**. Hatching timing in the dish now: MOL 5 d hatching, hatched by 6 d; KRO none hatched by day 5; GOM tHB n = 5 (median 138 h) — no usable time-lapse reference for hatching in these sources |
| 07 §2a `pre.ovulation` | normal MII ooplasm ≈103–119 µm, zona ≈15–18 µm via IST (`inferred`) | IST gives only thresholds: < 100 µm and ≥ 125 µm low potential, > 180 µm giant (Bassil 2021; §2 "Oocyte size"). **IST gives no zona thickness and no normal range.** 103–119 µm and 15–18 µm rest on OOC's other, secondary sources (Pelletier 2004 via summary) or on ORM87 (zona 16–18 µm, note 18), not on IST |
| 07 §2b `con.pronuclei` | "PN ~20–30 µm (1PN cutoff "≥31 µm" diameter, IST 2025)" | ≥ 31 µm (or ≥ 710 µm²) is the cut-off for a *single large* pronucleus that may be diploid (IST §3 "Nulli- …"), not a normal size; normal PN diameter is **not** given in IST. Keep 20–30 µm only as `inferred` |
| 07 §2b `tube.cleavage` | "zygote <113 µm (IST)" | < 113 µm is a risk threshold from one study (Kljajic 2023, IST Table 3), not the normal zygote size |
| 07 §2b–c timings (BAY) | BAY medians | confirmed in order and magnitude by GOM (704 ICSI embryos, mixed quality), GOM 1–5 h later from PN fading on (§8). Not a correction; a second source |
| 13 §2 day 5 | epiblast and hypoblast precursors "segregating into two layers by 5.5–6 d" (SAD) | in cultured human embryos the segregation was **not** seen in free day 5–6 blastocysts and was clear at day 7–8, after attachment (SHA, "Development of the embryonic …"). Contradicted for the dish; in vivo untested here |
| 13 §2 day 6; 07 `imp.implantation` "by the sixth day" | attachment day 6 | dish: apposition ≈6–7, adhesion ≈7, implantation into stroma peak 8 d (MOL Fig. 3). Day 6 is the early tail (≈1–2 %) |
| 13 §2 day 4.5–5 | zona gone "end of the fourth day" (SAD), hatching day 5 (LAR) | dish: hatching on day 5, complete by day 6, empty zona left behind (MOL Fig. 3B); KRO found no completely hatched blastocyst by day 5 |
| 13 §3, 18 §4.6 | amnion origin disputed (Hertig: from cytotrophoblast) | dish evidence for origin **within the epiblast**: lumen by polarisation at day 8–9 without apoptosis, flat OCT4+ cells opposite the disc at day 10–11 (SHA); TFAP2C+ OCT4+ SOX2− cells at the amniotic cavity at 14 d (MOL, "putative"). Supports Luckett / Enders against Hertig & Rock — for embryos without a uterus (SHA) or in a model uterus (MOL) |
| 13 §3, 18 §4.7 | primary yolk-sac lining from cytotrophoblast (Hertig) vs hypoblast (Luckett) | dish: yolk-sac cavity lined by hypoblast (GATA6+ SHA day 11; flat SOX17+ MOL 10 d). Supports hypoblast origin |
| 18 §4.3 | lacunae "derived from engulfed maternal vessels" (Böving 1981) | lacunae form in syncytium with no maternal vessels at all (SHA from day 8 on plastic; MOL from 12 d in avascular endometrium). Engulfment may still happen in vivo, but it is not required for lacunae to form |
| 18 §4.2 | fate of the empty zona "not in the primary sources read" | in the dish the zona is left behind empty after hatching (MOL Fig. 3B, 6 d.p.f.) |
| 18 §4.10 / 13 §6.13 twinning | splitting stage → chorionicity | IST: two ICMs in vitro are rare (few case reports), "splitting of the ICM is unlikely to occur until after embryo transfer" (§6); MOL: one of two 12-d embryos showed two epiblasts (Fig. 5B). n = 1 |

## 11. Note 13 §6 — what these papers answer

1. **Sizes in µm** — *mostly not answered.* No blastocyst, morula or
   hatching diameter and no blastocoel volume in any of the six papers.
   Available: oocyte thresholds (< 100, ≥ 125, > 180 µm), zygote < 113
   µm risk threshold, single large PN ≥ 31 µm, "fragments" < 45 µm
   (day 2) / < 40 µm (day 3), vacuoles > 25 µm (IST §§2–4); endometrial
   scaffold 180 µm thick (MOL). Scale bars only in SHA/MOL figures.
   GOM images (500 × 500 px) could be measured if the pixel size were
   known — not stated in GOM.
2. **Hatching** — *partly, dish only.* Day 5 hatching, hatched by day 6,
   empty zona left behind (MOL); none complete by day 5 in KRO;
   herniation of trophectoderm through the zona defines stage 5 (IST
   Table 9). Where the hole opens and how long it takes: not given
   (GOM's tHB n = 5 is too small; tEB → tHB median 21.1 h, 5 embryos).
3. **Tract hour by hour** — not addressed (all dish).
4. **Tubal/uterine fluid** — not addressed; ESH explicitly says the tract
   environment cannot be measured in real time.
5. **Lacunae** — lacunae arise inside the syncytium without maternal
   vessels (SHA, MOL); MOL adds trabeculae, cytotrophoblast columns and
   the beginning of a shell at 12–14 d. No counts or sizes.
6. **Amnion** — answered for cultured embryos: hollowing of the epiblast
   by polarisation (SHA), not apoptosis and not trophoblast delamination.
7. **Yolk sac / extraembryonic mesoderm** — yolk sac lined by hypoblast
   (SHA, MOL); putative extraembryonic mesoderm over the hypoblast and
   outside the yolk sac at 14 d (MOL, vimentin, "not specific").
8. **Orientation** — in the dish the embryo meets the epithelium with
   the ICM / polar trophectoderm first (MOL stage 2). Depth in mm: not
   given; by 10 d embryos are below the epithelial surface (MOL).
9. **Endometrial thickness** — only KRO's data range 4–20 mm "at
   ovulation induction" in IVF patients; not a norm.
10. **First streak / blood** — not reached (cultures stop before the
    streak).
11. — 12. Specimen basis / loss rates — not addressed for in vivo. Dish
    attrition only: MOL 117 thawed → 52 implanted to the end; SHA 59 →
    29 with epiblast → 9 organised.
13. **Twinning** — IST and MOL observations above (§10); no day
    thresholds.
14. **Hormones** — dish only: embryos secrete hCG at 6 d, rising after
    implantation; PAPP-A and PlGF rise sharply at 10 d; hPL rises 12–14
    d (MOL Fig. 3F) — in a medium already supplemented with hCG and hPL.
15. **Appearance** — oocyte: spherical, "uniform translucent cytoplasm",
    darker ooplasm a variant, refractile bodies with yellow
    autofluorescence, halo of reduced granularity around the pronuclei
    (IST §§2–3); blastocyst grades A–C describe cohesive vs loose
    epithelium (IST Table 9); after implantation in the dish: dome
    shape, then "loss of borders" as the embryo sinks out of view (MOL
    Fig. 3B). Image sources: GOM (Hoffman contrast, 635 nm), KRO (400×
    bright field). No colour information — all monochrome or
    fluorescence.
16. **Heartbeat** — not addressed.

## 12. Still unanswered

- A time-lapse reference for **hatching**: Istanbul 2025 Table 1 (now
  read, §3) stops at the expanded blastocyst.
- Human blastocyst diameter by expansion stage, zona thickness during
  expansion, blastocoel volume, hatching-hole position and duration —
  none of these six papers; candidates: time-lapse morphometry papers,
  the locally held light-sheet / confocal blastocyst datasets
  (`models/_local/sbiad2325-…`, `sbiad1398-…`).
- Cell counts per lineage on days 5–7 (only note 07's HAR abstract and
  SHA's supplementary Table 2, not read).
- Any in-vivo hour-by-hour data for days 1–6; any in-vivo hatching.
- Molè Fig. 5E units (10³ µm²?) and what area was measured.
- SHA supplementary Tables 1–2 (per-day epiblast and hypoblast counts).

## 13. Cautions

- **Selected population.** IVF/ICSI embryos come from people treated
  for infertility after ovarian stimulation. GOM: ICSI only, 499
  transfer-grade + 205 discarded; KRO: only embryos chosen for transfer
  or freezing; IST Table 1: fresh oocytes only, one company's clinics.
- **Surplus and donated embryos.** SHA and MOL used frozen supernumerary
  embryos donated after treatment, thawed, then filtered again
  (fragmented, arrested, degenerated embryos excluded). These are the
  embryos not chosen for a pregnancy.
- **In a dish.** Every time and morphology here is under laboratory
  temperature, gas, light and medium; SHA and MOL at 20–21 % O₂ with
  bovine serum and added steroid (and in MOL hCG/hPL) hormones; SHA on
  plastic with the zona removed by acid. Hertig's in-vivo series (note
  18) and these dish series are different embryos; neither is "the"
  timeline.
- **Small n after day 7**: SHA 3–59 embryos per figure, 9 with an
  organised epiblast; MOL 2/2 or 1/2 embryos per stage in Fig. 5.
- **Stopping rule.** Days 13–14 are where the cultures end by law and
  consent, not where development ends; nothing here shows the streak.
- Bar heights from MOL Figs. 3D and 5D–E were read off rendered pages
  (± a few %); treat as approximate.
