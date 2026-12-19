<!-- SPDX-License-Identifier: CC0-1.0 -->

# Primary papers on the sperm's swim, guidance and fusion — Eisenbach lab reviews, CatSper, Juno, 3D flagellar beat datasets

Register: `physiological` for behaviour, speeds, guidance, signalling;
`morphological` for dimensions and beat shape. Warrants per datum:
`measured` (in this paper), `cited` (the paper repeats another source —
weaker; the original is named), `inferred` (the paper's or my reasoning),
`modelled` (a fitted or simulated quantity). Settings: **[HT]** human cells in
a dish (or chamber, capillary, microscope), **[HV]** woman in vivo,
**[A:species]** animal, with in vivo / in vitro said. Almost everything here
is **in a dish**: sperm in buffered salt medium at 37 °C between glass; only CHU17's
(mouse) waveforms are head-tethered. Nothing in these nine papers images a human sperm inside
a woman.

Sections: 1 sources · 2 per-paper extracts (2a BAH06 · 2b PCE15 · 2c EIS25 ·
2d CHU17 · 2e BIA14 · 2f GON21 · 2g HER24 · 2h MON25 · 2i HHE26) · 3 synthesis
tables for the opening scene · 4 answers to open questions (note 12 §5,
note 07 §5) · 5 corrections to notes 07 and 12 · 6 still unanswered · 7
cautions.

Locators: XML papers (Europe PMC JATS) — section heading as printed, plus
`Fig. N`, `Table N`, `Supplementary`; quotations are from the XML text.
BAH06 is an author manuscript PDF — `p. N` = PDF page = the printed
manuscript page number (they coincide; checked by form-feed count). No
quotation here exceeds ~30 words.

## 1. Sources read

| id | citation | file | read how |
| --- | --- | --- | --- |
| BAH06 | A. Bahat, M. Eisenbach, "Sperm thermotaxis", *Mol Cell Endocrinol* (2006); volume, pages and DOI are not printed in the file (author manuscript) — 252, 115–119, doi:10.1016/j.mce.2006.03.010 from memory, **unverified** | `Bahat_Eisenbach_2006_sperm_thermotaxis_Mol_Cell_Endocrinol.pdf` (author manuscript, 14 pdf pp.) | read in full (text pp. 1–7, references, figure legends; Fig. 1 schematic text labels only, Fig. 2 graph not seen) |
| PCE15 | S. Pérez-Cerezales, S. Boryshpolets, M. Eisenbach, "Behavioral mechanisms of mammalian sperm guidance", *Asian J Androl* 17(4), 628–632 (2015), doi:10.4103/1008-682X.154308 | `P_rez_Cerezales_Boryshpolets_Eisenbach_2015_behavioural_mechanisms_of.PMC4492055.xml` | read in full (text, Figs 1–3 legends, reference list); figures not seen |
| EIS25 | M. Eisenbach, "Sperm navigation in humans: a concerted action of multiple means", *Commun Biol* 8, 923 (2025), doi:10.1038/s42003-025-08358-4 | `Eisenbach_2025_sperm_navigation_in_humans_Commun_Biol.PMC12166083.xml` | read in full (text, Figs 1–4 legends); reference list consulted for the refs cited here; figures not seen |
| CHU17 | J.-J. Chung, K. Miki et al., "CatSperζ regulates the structural continuity of sperm Ca²⁺ signaling domains and is required for normal fertility", *eLife* 6, e23082 (2017), doi:10.7554/eLife.23082 | `Chung_Miki_et_al_2017_CatSper_eLife.PMC5362262.xml` | results, discussion, all figure/video legends in full; methods: animals, sperm preparation, motility, waveform, rheotaxis, mating/IVF, electrophysiology read; remaining technical methods (cloning, genomic search, STORM, immunoblots) not read; videos not seen |
| BIA14 | E. Bianchi, B. Doe, D. Goulding, G. J. Wright, "Juno is the egg Izumo receptor and is essential for mammalian fertilisation", *Nature* 508, 483–487 (2014), doi:10.1038/nature13203 | `Bianchi_et_al_2014_JUNO_Nature.PMC3998876.xml` (author manuscript) | read in full (text, Figs 1–4 legends, Methods); Extended Data legends not in the file |
| GON21 | A. Gong, S. Rode, G. Gompper, U. B. Kaupp, J. Elgeti, B. M. Friedrich, L. Alvarez, "Reconstruction of the three-dimensional beat pattern underlying swimming behaviors of sperm", *Eur Phys J E* 44, 87 (2021), doi:10.1140/epje/s10189-021-00076-z | `Gong_et_al_2021_3D_beat_reconstruction_Eur_Phys_J_E.PMC8249298.xml` | read in full (text, figure legends, methods, supplementary legends); equations dropped by the extraction; movies not seen |
| HER24 | H. O. Hernández, F. Montoya et al., "Feature-based 3D+t descriptors of hyperactivated human sperm beat patterns", *Heliyon* 10(5), e26645 (2024), doi:10.1016/j.heliyon.2024.e26645 | `Hern_ndez_et_al_2024_hyperactivated_3D_beat_descriptors_Heliyon.PMC10912238.xml` | read in full (text, Table 1, figure legends); Fig. 4 values not available (image) |
| MON25 | F. Montoya, A. Bribiesca-Sánchez, P. Hernández-Herrera et al., "3D+t Multifocal Imaging Dataset of Human Sperm", *Sci Data* 12, 814 (2025), doi:10.1038/s41597-025-05177-4 | `Montoya_et_al_2025_3D_t_multifocal_human_sperm_Sci_Data.PMC12086213.xml` | read in full (text, Table 1, figure legends); dataset not downloaded |
| HHE26 | P. Hernández-Herrera, H. O. Hernández et al., "3D+t human sperm flagellum centerline dataset", *Sci Data* 13, 505 (2026), doi:10.1038/s41597-026-06876-2 | `Hern_ndez_Herrera_et_al_2026_3D_t_flagellum_centreline_dataset_Sci_Dat.PMC13039792.xml` | read in full (text, Tables 1–2, figure legends); dataset not downloaded |

How the reading was done: all nine read by me, no sub-readers. XML converted
to plain text by a local JATS parser (body, figure and table legends,
reference lists; MathML equations are lost); the PDF by `pdftotext -layout`.
Every quotation from the nine papers was string-matched against those extractions
(line-break hyphenation in BAH06 aside). Supplementary files, videos and
datasets were not opened.

## 2. Per-paper extracts

### 2a. BAH06 — Bahat & Eisenbach 2006, "Sperm thermotaxis" (review)

A short review; every number in it comes from another paper. Nothing is
measured here.

| datum | value | species / setting | warrant | locator |
| --- | --- | --- | --- | --- |
| fraction of tract sperm that become capacitated | "~10% in humans" | human, in vitro | `cited` from Cohen-Dayag et al. 1995 | p. 2, §1 |
| distance reservoir → fertilisation site | "3–5 cm in humans" | human anatomy | `cited` from Harper 1982; Tur-Kaspa 1992 | p. 2, §1 |
| temperature difference isthmus → isthmic-ampullary junction | "~2°C" | rabbit in vivo | `cited` from David et al. 1972 | pp. 2–3, §2 |
| temperature difference isthmus → ampulla | "~0.7°C" | mated pig in vivo | `cited` from Hunter & Nichol 1986 | p. 3, §2 |
| smallest temperature difference sensed | "as small as 0.5°C and, perhaps, even lower" | rabbit and human sperm, in vitro | `cited` from Bahat et al. 2003 | p. 3, §2 |
| who responds | "only capacitated spermatozoa are thermotactically responsive" | rabbit, human, in vitro | `cited` from Bahat et al. 2003 | p. 3, §2 |
| direction | only positive thermotaxis (towards warmer) reported | mammalian sperm | `cited` | p. 6, §5 |
| how the gradient arises | temperature **drop at the reservoir**, built at ovulation (10.5–11.0 h post-mating), from 0.8 ± 0.2 °C before to 1.6 ± 0.1 °C after ovulation; lasts "at least 10 h after ovulation"; Fig. 2: mean ± SEM, 4–8 oviducts per point | rabbit in vivo | `cited` from Bahat et al. 2005 (same lab) | p. 4, §3; Fig. 2 legend p. 12 |
| gradient steepness | "at the order of 0.1°C/cm" | rabbit | `inferred` (authors, from ΔT and distance) | p. 7, §5 |
| rabbit capacitation window | ~8 h, from ~12 h to ~20 h post-mating | rabbit (induced ovulator) | `cited` from Giojalas et al. 2004 | p. 4, §3 |
| human gradient | "it is not known whether an ovulation-dependent temperature gradient exists there too"; Cicinelli et al. 2004: temperature from isthmus to uterus "decreases at ovulation" in humans | human | `cited`; existence `inferred` | p. 4, §3 |
| why thermotaxis, not chemotaxis, for the long stretch | peristalsis would mix a chemical gradient but not the temperature gradient; chemotaxis is short-range, near and inside the cumulus | — | `inferred` | p. 3, §2 |
| oviductal contractions move liquid isthmus → ampulla | "may assist the swimming spermatozoa" | hamster | `cited` from Battalia & Yanagimachi 1979 | p. 3, §2 |
| proposed mechanisms of the isthmic drop | (i) endothermic hydration of isthmic mucus glycoprotein; (ii) counter-current heat exchange with cool ovarian venous blood; (iii) in women, blood supply to the cornual region changing from ovarian to uterine artery at ovulation | — | `inferred` (hypotheses) | pp. 4–5, §3 |
| thermosensor | unknown; TRPC channels present on mouse sperm (TRPC1/3 flagellum, TRPC2/6 head) but not shown as thermosensors | mouse | `cited` | p. 5, §4 |

Fig. 1 (p. 13, text labels only): schematic "based on the human tract",
"not drawn to scale" — uterus → isthmic sperm reservoir → oviduct with "Range
of thermotaxis" → fertilisation site with "Range of chemotaxis" around the
cumulus and oocyte.

### 2b. PCE15 — Pérez-Cerezales, Boryshpolets & Eisenbach 2015, "Behavioral mechanisms of mammalian sperm guidance" (review)

Review, no new data. All three guidance mechanisms "were demonstrated in vitro
only" (§ Known sperm guidance mechanisms).

| datum | value | species / setting | warrant | locator |
| --- | --- | --- | --- | --- |
| ejaculated | "roughly 300 million spermatozoa on average" into the vagina | human | `cited` (ref. 2, Harper 1982) | § Introduction |
| reaching the tube | "only about one of every million actually enters the Fallopian tube" | human | `cited` (refs 1 Miki & Clapham 2013, 2 Harper 1982) | § Introduction |
| capacitated at any moment | "only up to 10% of the sperm population" | human, in vitro | `cited` (ref. 6, Cohen-Dayag 1995) | § Introduction |
| capacitated sperm in the egg-side tube | "roughly 10–20 cells only" | human | `inferred` (300 M × 10⁻⁶ × 10 %) | § Introduction |
| isthmic binding | sperm "apparently bind strongly to the oviductal epithelium in the isthmus" | general mammalian (stated for "these spermatozoa", i.e. human context) | `cited` (refs 1 Miki & Clapham, 3 Suarez & Pacey 2006) — contested in women, see §5 | § Introduction |
| guidance mechanisms and species | thermotaxis: rabbit, human; rheotaxis: mouse, human; chemotaxis: human, rabbit, mouse — all in vitro | — | `cited` | § Known sperm guidance mechanisms |
| stimuli found in vivo | temperature gradient at ovulation: rabbit, pig; post-coital oviductal flow: mouse; chemoattractants from oocyte and cumulus (human, in vitro) | — | `cited` | § Known… ; § Long- and short-range |
| human gradient and flow | "has not been investigated in humans for obvious reasons" | human | statement | § Long- and short-range |
| flow direction | "a constant flow of oviductal fluid all along the oviduct towards the uterus increases during estrus in rabbits and after coitus in mice" | rabbit, mouse | `cited` (refs 1, 17) | § Long- and short-range |
| chemotaxis range | "within the order of millimeters" | — | `inferred` (estimate, no source) | § Long- and short-range |
| which chemoattractant is stronger | oocyte's is "a more potent one" than cumulus's | human, in vitro | `cited` (Sun 2005; Armon 2014) | § Long- and short-range |
| swim pattern | straight runs with occasional hyperactivation episodes followed by an arbitrary new direction — a random walk biased by the stimulus, like *E. coli* | human capacitated sperm, in vitro | `cited`, interpretation | § Behavioral responses |
| chemotaxis in a spatial progesterone gradient | fewer hyperactivation events: cells "maintain their course of swimming once they find the right direction" | human, in vitro | `cited` (Armon & Eisenbach 2011) | § The chemotactic response |
| response to a sudden stimulus | photoreleased progesterone → "a delay and a turn" | human, in vitro | `cited` (ref. 26) | § The chemotactic response; Fig. 1 |
| response to a temperature drop | speed falls in all velocity parameters; linearity falls; side-to-side head displacement (hyperactivation) rises; inverse on warming; partial adaptation | human, in vitro, microscope heating stage 31 ↔ 37 °C | `cited` (Boryshpolets et al. 2015) | § The thermotactic response; Fig. 2 (trajectories at 31 °C and 37 °C) |
| rheotaxis responders | "about one half or more" of sperm, capacitated and non-capacitated | human, mouse, in vitro | `cited` (Miki & Clapham 2013) | § The rheotactic response |
| rheotaxis at oviduct-like viscosity | non-capacitated: more planar path (sticks to epithelium); capacitated: rotate about the long axis faster | human/mouse, in vitro | `cited` (ref. 1) | § The rheotactic response |
| upstream swimming shape | human: "spiral swimming against the shear flow"; conical beat envelope holds the sperm near the surface; mean "diagonal upstream motion" | human, in vitro | `cited` (Kantsler et al. 2014) | § The rheotactic response; Fig. 3e |
| CatSper and rheotaxis | CatSper "apparently essential for rheotaxis"; required for hyperactivation | mouse | `cited` (ref. 1) | § The rheotactic response |
| thermotaxis responders | "restricted to capacitated spermatozoa only (~10% of the sperm population)" | human, in vitro | `cited` (refs 9, 30) | § Are the thermotactic and rheotactic responses linked? |
| thermotaxis ≠ rheotaxis by convection | in the modified Zigmond chamber no convection in the passage where sperm were recorded, yet one preferred direction (up the gradient) | human, in vitro | `cited` | same section |
| thermotaxis ≠ chemotaxis | saturating chemoattractant does not affect thermotaxis; no pH-taxis at buffer ΔpH values | human, in vitro | `cited` (ref. 31) / `measured` (pH test: "We found", no numbers or n given) | § Are the thermotactic and chemotactic responses linked? |
| shared features | indirect guidance; straighter swimming when on course; only capacitated sperm respond under in-vivo-like conditions; hyperactivation in all three; all depend on intracellular Ca²⁺ | — | `inferred` (synthesis) | § Commonalities and differences |

Note on the human tube count: PCE15's "one in a million" of ~300 M gives
~300 in the tube, consistent in order with WIL93's median 251 in both tubes
(note 07); its "10–20 capacitated" is arithmetic, not a count.

### 2c. EIS25 — Eisenbach 2025, "Sperm navigation in humans: a concerted action of multiple means" (review)

Single-author review; no new data. It updates PCE15 on two points (rheotaxis
is passive and CatSper-independent; thermosensors are opsins). Human in-vivo
data: none — "temperature measurements within the human Fallopian tube are
unavailable" (§ Long-range navigation by thermotaxis); all passive-transport
data are from other mammals (§ Oviductal effects).

**Temperature and thermotaxis**

| datum | value | species / setting | warrant | locator |
| --- | --- | --- | --- | --- |
| isthmus vs isthmic–ampullary junction | ~2 °C (rabbit); isthmus vs ampulla ~0.7 °C (mated pig); increases further at ovulation (rabbit) | in vivo | `cited` (refs 13, 14, 16) | § Long-range navigation by thermotaxis |
| gradient steepness in the rabbit oviduct | "roughly 0.016 °C/mm" | rabbit in vivo | `cited` (ref. 16, Bahat 2005; derived from ΔT and distance) | § Temperature sensitivity |
| how it arises | temperature drop in the isthmus at ovulation, though body temperature rises; probably change of blood supply | rabbit; human blood-supply hypothesis from Cicinelli 2004 | `cited` / `inferred` | § Establishment of a temperature gradient |
| smallest gradient sensed | "as low as <0.014 °C/mm"; threshold "between 0.010 and 0.014 °C/mm" | human sperm, in vitro | `cited` (ref. 18 Bahat 2012; ref. 20 Yan 2021) | § Temperature sensitivity |
| ΔT over one body length | "its entire body length (46 µm)", "<0.0006 °C" | human | `inferred` (arithmetic) — note the **46 µm total length**, used as a given | § Temperature sensitivity |
| temperature range of response | 29–41 °C; 35–36.5 °C "apparently optimal, at least in a microfluidic device" | human, in vitro | `cited` (refs 18, 25) | § Temperature sensitivity |
| thermosensors | opsins (Opsin-2, -3, -4 and others) via two pathways (transducin/cyclic nucleotide; PLC/IP₃); retinal required; "tri-cis retinal" proposed | human and mouse sperm; mouse knockouts | `cited` (refs 19, 31, 45) | § Molecular mechanism of thermotaxis; Fig. 2 |
| Opsin-2 + Opsin-4 double knockout | "essentially unable to perform thermotaxis", other sperm functions normal; pups still obtained | mouse | `cited` (ref. 31) | same; § Why do several navigation means exist? |
| CatSper in thermotaxis | "similarly ruled out" | human | `cited` (ref. 19) | § Molecular mechanism of thermotaxis |

**Chemotaxis**

| datum | value | species / setting | warrant | locator |
| --- | --- | --- | --- | --- |
| range | "no more than several millimeters"; "a few millimeters" | — | estimate, no source | § Introduction; § Short-range navigation |
| egg fertilisable | "~24 h in humans" | human | `cited` (ref. 52, Harper 1982) | § Short-range navigation |
| follicular fluid carried with the egg | "only a tiny amount", observed in pigs; "Presumably, the same holds in humans" | pig | `cited` (ref. 51); human `inferred` | § Short-range navigation |
| who secretes attractants after ovulation | egg and cumulus cells; the oocyte's secretion more potent | human, in vitro | `cited` (ref. 53) | § Short-range navigation |
| progesterone | chemotactically active at "1–100 pM"; forms a gradient within the cumulus; removing it from cumulus-cell culture abolishes activity; active also when bound to corticosteroid-binding globulin; bell-shaped dose response | human, in vitro (also rabbit, cattle, horse, mouse) | `cited` (refs 55–58, 64) | § Sperm chemoattractants |
| other human attractants | CCL20 (oocyte and cumulus; receptor CCR6 all along the flagellum); DEFB119 (cumulus–oocyte complex); an unidentified hydrophobic oocyte factor | human, in vitro | `cited` (refs 65–68) | § Sperm chemoattractants; § Molecular mechanism of chemotaxis |
| fraction responding | "other chemoattractants only affect ~10% of motile cells", the capacitated ones; bourgeonal's "~90%" was later corrected by the same group to ~10 % | human, in vitro | `cited` (refs 69–71) | § Sperm chemoattractants |
| one sperm per egg initially | "approximately one sperm cell per egg across most of the eggs in the cumulus cell mass" | mouse, rat, pig in vivo | `cited` (Hunter, ref. 72) | § Sperm chemorepellents |
| chemorepulsion after entry | Zn²⁺, released "immediately after sperm penetration", repels human sperm and turns progesterone into a repellent; only capacitated sperm are repelled | Zn²⁺ release: mouse (ref. 73, Kim 2011); repulsion: human sperm in vitro (ref. 74) | `cited` | § Sperm chemorepellents; Fig. 1 zoom pane 2 |
| Zn²⁺ and IZUMO1 | Zn²⁺ shifts IZUMO1 "into its non-binding conformation" | molecular dynamics | `modelled` (`cited` from ref. 104, Pacak 2023) | § Where does navigation occur? |
| CatSper as progesterone receptor | "suggested"; a CatSper-associated protein not excluded; progesterone activates CatSper "in humans but not in mice"; no report of chemotaxis loss on CatSper block | human, mouse | `cited` (refs 76, 77) | § Molecular mechanism of chemotaxis |
| CatSper location | "CatSper on the midpiece" | — | `cited` (ref. 80, Kirichok 2006) — **contradicted by CHU17** (principal piece; see §2d, §5) | § Molecular mechanism of chemotaxis |
| chemotaxis × thermotaxis | independent (different sensors; saturating chemoattractant does not affect thermotaxis; microchip shows no interaction) | human, in vitro | `cited` (refs 17, 20) | § Molecular mechanism of chemotaxis |

**Behaviour, operational definition of hyperactivation**

| datum | value | species / setting | warrant | locator |
| --- | --- | --- | --- | --- |
| navigation strategy | trial and error: smooth runs, occasional hyperactivation events and turns; up-gradient suppresses turns, down-gradient increases them; speed rises up-gradient | human capacitated sperm, in vitro | `cited` (refs 40, 79, 86, 91) | § Behavioral mechanism; Fig. 3 |
| sensing mode | temporal, not spatial ("over successive temporal intervals rather than across spatial distances") | human, in vitro | `cited` (ref. 86) | § Behavioral mechanism |
| hyperactivation, operational | "curvilinear velocity exceeding 70 µm/s and a fractal dimension greater than 1.4" | human, in vitro (2D tracking) | `cited` (the lab's criterion) | Fig. 3 legend |

**Passive transport and rheotaxis (all non-human)**

| datum | value | species / setting | warrant | locator |
| --- | --- | --- | --- | --- |
| rapid phase | sperm reach the oviduct "within 15 min (in rabbits)"; many immotile, membranes disrupted; "Even dead cells" transported; then a much slower phase of live sperm | rabbit, pig, cow in vivo | `cited` (ref. 93, Overstreet & Katz) | § Oviductal effects on sperm navigation |
| reservoir | live sperm bind isthmic epithelium; released when capacitated (reduced affinity + hyperactivation) | general mammalian | `cited` (ref. 95, Suarez & Pacey 2006) | same |
| flow directions | muscular contractions give net upward (towards ovary) flow of isthmic fluid (mouse, Hino & Yanagimachi 2019); cilia move fluid towards the uterus; after coitus a ciliary + secretory flow towards the uterus (mouse, Miki & Clapham 2013) | mouse in vivo | `cited` (refs 8, 10, 97) | § Oviductal effects; § Long-range, passive navigation by rheotaxis |
| non-capacitated in the tube | attach to the lower isthmus epithelium and do not ascend; isthmus→ampulla transport carries live, "mostly acrosome-reacted", and dead sperm | mouse in vivo | `cited` (ref. 97) | § Oviductal effects |
| rheotaxis responders | "roughly half of them" | human, bull, mouse, in vitro | `cited` (refs 10, 98) | § Long-range, passive navigation by rheotaxis |
| rheotaxis mechanism | "CatSper is not required for rolling and rheotaxis", "passive processes driven by hydrodynamic forces" | human, in vitro | `cited` (refs 11 Zhang 2016, 12 Schiffer 2020) — **supersedes PCE15** | same |
| ligation experiments | rabbit: ligating the tube (no egg–cumulus) reduced sperm only at the isthmic–ampullary junction; mouse: ligation reduced sperm entering the oviduct, restored by DEFB19 overexpression; DEFB19-knockout females subfertile | rabbit, mouse in vivo | `cited` (refs 67, 100) | § Is the in vitro evidence… relevant in vivo? |
| human in-vivo support | follicular fluid's attraction correlates with that follicle's egg being fertilised; low DEFB119 in idiopathic infertility, DEFB119 mutations | human (IVF material, clinical) | `cited` (refs 67, 99) | same |

**Capacitation numbers**

| datum | value | species / setting | warrant | locator |
| --- | --- | --- | --- | --- |
| duration of capacitated state | "lasts for 1–4 h in vitro" | human | `cited` (ref. 75, Cohen-Dayag 1995) | § Who is navigated? |
| steady-state capacitated fraction | "approximately 10%" | human, in vitro | `cited` (ref. 75) | § Who is navigated? |
| rabbit peak | capacitated cells peak "approximately 16 h after mating" | rabbit | `cited` (ref. 112) | § Who is navigated? |
| acrosome must be intact for chemotaxis | author's view from mouse data | mouse | `inferred` | § Who is navigated? |
| post-capacitated sperm | appear removed by macrophages | — | `cited` (refs 94, 111) | § Who is navigated? |

Presumed in-vivo sequence (§ Where does navigation occur?; Fig. 4, labelled "A
theoretical model"): reservoir → thermotaxis (+ passive rheotaxis against the
downward flow) → at the fertilisation site chemotaxis in two steps (to the
cumulus, then to the egg inside it) → after entry Zn²⁺ repels the rest.
Warrant: `inferred`.

### 2d. CHU17 — Chung, Miki et al. 2017, CatSperζ (eLife; primary research)

J.-J. Chung, K. Miki, D. Kim, S.-H. Shim, H. F. Shi, J. Y. Hwang, X. Cai,
Y. Iseri, X. Zhuang, D. E. Clapham, "CatSperζ regulates the structural
continuity of sperm Ca²⁺ signaling domains and is required for normal
fertility", *eLife* 6:e23082 (2017), doi:10.7554/eLife.23082. Almost entirely
**mouse**; human data are only immunolocalisation (human CatSperε, ζ) on
swim-up sperm from fertile donors (§ Human sperm preparation).

**What CatSper is and does (as stated; background `cited`)**

- "Calcium influx through the flagellar Ca2+ ion channel, CatSper, triggers
  hyperactivation" (§ Introduction; `cited` Carlson 2003, Kirichok 2006, Ren 2001).
- Hyperactivation = "a large asymmetric lateral displacement of the
  flagellum"; transverse force exceeds propulsive force "due to the increase in
  mid-piece curvature (α angle)", giving "figure-of-eight swimming
  trajectories" vs "nearly straight paths" (§ Introduction; `cited` Ishijima
  2002, 2011). Transverse force aids passage through cumulus and zona (`cited`).
- CatSper-null sperm (CatSper1–4, δ): smaller α angles on capacitation,
  inefficient migration in vivo, fail to penetrate the zona (§ Introduction;
  `cited`; mouse).
- Complex now **9 subunits** (pore CatSper1–4; accessory β, γ, δ, ε, ζ) —
  "the most complex of known ion channels" (§ Discussion). ζ only in mammals
  (Figure 2—figure supplement 1A). `measured` (sequence/biochemistry).
- **Location**: four linear "racing stripes" running down the four quadrants
  **of the principal piece** (§ CatSper ε and ζ localize…); human CatSperε
  shows the same four-fold arrangement by 3D STORM (Fig. 1J). In human and
  mouse sperm ε and ζ "are localized to the principal piece of the tails"
  (§ CatSper ε and ζ: Two new accessory proteins; Fig. 1G–H). Channels sit at
  the ends of the fibrous-sheath ribs (`cited` Chung 2014; § Traffic into the
  linear domains). `measured` [human: immunofluorescence on swim-up donor
  sperm; mouse].

**Measured in this paper (mouse unless stated)**

| datum | value | setting | n | locator |
| --- | --- | --- | --- | --- |
| infertile ζ-null males | 20 % (5/25) completely infertile over six months | mouse in vivo mating | 25 males | § CatSperz-null male mice…; Fig. 2A |
| litter size | het 7.4 ± 0.5 vs null 4.4 ± 0.3 (mean ± SEM) | mouse in vivo | — | Fig. 2B |
| **sperm per egg at the fertilisation site** | **0.58 ± 0.15** (het) vs 0 (null), 8 h after a 1-h timed coitus; counted as sperm heads in z-stacks of COCs from the ampulla | **mouse in vivo** | not given in legend | Fig. 2C; § Materials and methods (timed coitus) |
| in-vivo fertilisation (2-cell eggs) | het 70 % at 20 h, 94.4 % at 27–30 h; null 21.3 %, 24.6 % | mouse in vivo | — | Fig. 2D; Fig. 2—fig. suppl. 2C |
| lateral head displacement (ALH) | het 15.5 ± 0.4 (basal) → 17.3 ± 0.4 (capacitated), no rise in null (units not printed; CASA ALH is µm) | mouse in vitro, CASA, 80 µm chamber | N = 4 | Fig. 2—fig. suppl. 2D |
| flagellar phenotype of ζ-null | rigid "from their midpiece to midway down the principal piece"; after 90 min capacitation beat "only at the very distal end"; stays bent anti-hook | mouse, **tethered** on fibronectin-coated glass, 37 °C, 200 fps | — | § CatSperz-null sperm cells have rigid proximal flagella; Fig. 2F; Videos 2–3 |
| same rigidity in humans | "also observed from hyperactivation-deficient CatSper2-null patients" | human | `cited` (Smith et al. 2013) | same section |
| CatSper current | null −426 ± 50 pA vs het −683 ± 77 pA at −100 mV (~60 %) | mouse, whole-cell patch clamp, 22–24 °C | — | Fig. 3C |
| other subunits in null sperm | 30–60 % lower | mouse | — | Fig. 4B |
| gap periodicity in null stripes | ~850 nm (autocorrelation), (800 nm)⁻¹ (Fourier); FS rib spacing ~800 nm (from SEMs) | mouse, 3D STORM/STED | n = 8 | § CatSperz is essential…; Fig. 5—fig. suppl. 1 |
| **rheotaxis** | het 88 ± 2 % of motile sperm rheotactic (median 96, IQR 78–100) vs null 24 ± 4 % (median 22.5); text: "85%" of het "maintaining their position or swimming upstream for more than 2 s of the 9 s" | mouse capacitated, in a capillary, 37 °C, **flow 12–65 µm/s** | het n = 32, null n = 24 movies | § CatSperz-null spermatozoa rheotax inefficiently; Fig. 6A–B |
| **rotation (roll) rate** | het 2.4 ± 0.2 (5 min) → 3.1 ± 0.2 (90 min capacitation); null 3.8 ± 0.2 → 3.4 ± 0.3; **units not printed** in the legend (calculated as in Miki & Clapham 2013) | mouse, free-swimming | — | Fig. 6D |
| swimming path in viscous medium | 0.3 % methyl cellulose (stated "cP = 6.7"): uncapacitated het swim in circles; capacitated het rotate about the long axis and swim straighter | mouse, bottom of dish, 37 °C | — | § CatSperz-null… rheotax inefficiently; Fig. 6C |
| IVF with cumulus-intact eggs | het epididymal 71 ± 6 %; null epididymal 0.7 ± 0.7 %; null **ejaculated** (flushed from mated uterus) 20 ± 6 % | mouse IVF, ~10⁵ sperm/mL, 2-cell counted at 24 h | — | Fig. 6E |
| IVF, cumulus-free zona-intact | het 80–88 %; null 0.8–7 % (2 mM glutathione barely helps) | mouse IVF | — | Fig. 6F |
| null sperm in cumulus | "could dissociate the cumulus cell layers and bind to the ZP" | mouse IVF | data not shown | § CatSperz-null sperm cells inefficiently penetrate the egg cumulus |

Model (`inferred`; Fig. 6—fig. suppl. 1B): CatSper Ca²⁺ entry potentiates
rotation; asymmetric, larger beat sweeps a **3D cone** that orients the sperm
into the flow; a rigid proximal tail gives "a propeller-driven rod" — rotates
faster but with less torque, too little lateral force "to push aside the
cumulus cells" (§ Results; § Discussion).

Beat-shape vocabulary: **pro-hook** bend (in the direction of the head's hook,
CatSper-dependent) vs **anti-hook** (§ Discussion; `cited` Chang & Suarez 2011;
Ishijima 2002). These are mouse terms — the mouse head is hooked; the human
head is not.

Recording conditions to keep in mind: tethered sperm 200 fps on glass
(waveforms); free swimming 100 fps / 50 fps in 1 mL HEPES-HTF at 37 °C under
mineral oil (§ Sperm motility analysis); capacitation 90 min in HTF with
25 mM HCO₃⁻ and BSA, 37 °C, 5 % CO₂ (§ Mouse sperm preparation).

Note: the rheotaxis papers disagree on CatSper — CHU17 (2017) and PCE15 treat
CatSper as needed for rolling/rheotaxis (mouse, after Miki & Clapham 2013);
EIS25 cites human work (Zhang 2016; Schiffer 2020) that rolling and rheotaxis
of **human** sperm do not need CatSper. Both can hold: mouse vs human.

### 2e. BIA14 — Bianchi, Doe, Goulding & Wright 2014, Juno (Nature; primary research)

E. Bianchi, B. Doe, D. Goulding, G. J. Wright, "Juno is the egg Izumo receptor
and is essential for mammalian fertilisation", *Nature* 508, 483–487 (2014),
doi:10.1038/nature13203 (Europe PMC author manuscript). Read: main text, four
figure legends, Methods. Extended Data figure legends are **not** in the XML
(Extended Data Fig. 9, the zona-free timing figure, known only from the text).

**What was shown, and in which species**

| finding | species / setting | warrant | locator |
| --- | --- | --- | --- |
| Juno (= Folr4, a GPI-anchored folate-receptor paralogue that does not bind folate) is the egg receptor for sperm Izumo1; anti-Juno antibody abolishes all Izumo1 probe binding — "Juno is the sole Izumo1 receptor on oocytes" | mouse eggs, mouse oocyte cDNA library expression cloning | `measured` | § Juno is the Izumo1 receptor on oocytes; Fig. 1 |
| direct, very weak binding: K_D ~12 µM by SPR at 37 °C; "highly transient" | mouse recombinant ectodomains | `measured` | § Izumo1-Juno interaction is conserved; Fig. 2a |
| binding site on Izumo1 is its N-terminal "Izumo domain" | mouse | `measured` (AVEXIS) | same |
| **conserved across mammals**: human, pig and opossum Izumo1–Juno orthologue pairs bind | **human proteins only as recombinant ectodomains in a plate assay** (AVEXIS), n = 3 | `measured` (binding in vitro); function in human eggs **not tested** | same; Fig. 2c |
| anti-Juno antibody blocks IVF, no fertilisation even at 0.1 µg/mL | mouse zona-free eggs, IVF | `measured` | § Juno is essential for fertilisation; Fig. 3a |
| Juno⁻/⁻ females: no litters over three months of continuous mating; mating, ovulation numbers and egg morphology normal; males fertile | mouse in vivo | `measured` | same; Fig. 3b |
| Juno⁻/⁻ eggs recovered at 0.5 dpc after natural mating: unfertilised, **more sperm in the perivitelline space** than wild type — sperm cross the zona but do not bind/fuse | mouse in vivo | `measured` | same; Fig. 3c |
| zona-free Juno⁻/⁻ eggs: no fused sperm at 2 h, no pronuclei at 6 h | mouse IVF | `measured` | Fig. 3d–e |
| Juno + Izumo1 on HEK293 cells do not make syncytia → "a necessary adhesion event", not a fusogen | HEK293 cells | `measured`; interpretation `inferred` | § Juno is essential…; § Discussion |
| possible clustering partner: tetraspanin Cd9 | — | `inferred` | § Discussion |

**How fast Juno disappears after fusion (mouse)**

| stage / time | Juno on the oolemma | setting | warrant | locator |
| --- | --- | --- | --- | --- |
| ovulated MII egg | "highly expressed on the oolemma" | mouse | `measured` | Fig. 1c; Fig. 4a |
| telophase II (zona-intact fertilised) | "only weakly detectable" | mouse IVF | `measured` | § Juno is rapidly shed; Fig. 4a |
| anaphase II, zona-free, "approximately 30 to 40 minutes after fertilisation" | "barely detectable" | mouse IVF | `measured` (Extended Data Fig. 9, not seen) | § Juno is rapidly shed |
| pronuclear stage | "undetectable" | mouse IVF | `measured` | Fig. 4a |
| summary | "undetectable on the oolemma approximately 40 minutes after fertilisation, in excellent agreement with the timing of the membrane block" | mouse | `measured` + `inferred` (link to block) | § Discussion |
| where it goes | not internalised; in **extracellular vesicles in the perivitelline space** "within one hour after fertilisation" (immunogold EM) — possibly from the microvilli | mouse | `measured`; origin `inferred` | § Juno is rapidly shed; Fig. 4b |
| ICSI or ethanol-activated eggs | **keep** surface Juno "until at least the pronuclear stage" | mouse | `measured` (three independent experiments) | Fig. 4c |
| vesicles as "decoy eggs" | could neutralise incoming acrosome-reacted sperm | — | `inferred` (speculation) | § Discussion |

**Block timings the paper states as background** (`cited`, no source number
given in-line beyond refs 2, 24, 36): zona hardening "relatively slow-acting
(>1 hour)"; frog/invertebrate electrical membrane block "a few seconds to
minutes"; "In mammals, the membrane block occurs over a longer timeframe
(30-45 minutes)" (§ Juno is rapidly shed after fertilisation).

Nothing here on zona-crossing time, fusion duration, or human eggs. IVF
details (Methods): mouse eggs freed of cumulus with hyaluronidase, 30–60 eggs
per 100 µL HTF drop with 1–2 × 10⁵ sperm, sperm capacitated 1 h in HTF.

### 2f. GON21 — Gong et al. 2021, 3D beat by holography (Eur Phys J E; primary research)

A. Gong, S. Rode, G. Gompper, U. B. Kaupp, J. Elgeti, B. M. Friedrich,
L. Alvarez, "Reconstruction of the three-dimensional beat pattern underlying
swimming behaviors of sperm", *Eur Phys J E* 44, 87 (2021),
doi:10.1140/epje/s10189-021-00076-z. Read in full (text, figure legends,
methods, supplementary legends). Data on GitHub (penstand/CurvatureAndTorsion).

**Setting** (§ Methods): human sperm from healthy donors, swim-up, in HTF with
3 mg/mL human serum albumin, **37 °C**; sea urchin (*Arbacia punctulata*) in
artificial seawater at 18 °C. Chamber depth 150 µm; digital in-line
holographic microscopy, 510 nm laser, 40× oil objective, **1000 frames/s**.
Free-swimming **near a boundary surface** (upper or lower chamber wall). Low
viscosity (watery medium; no viscosity agent). Capacitation not stated —
treat as non-capacitated.

| datum (human unless stated) | value | n | warrant | locator |
| --- | --- | --- | --- | --- |
| path shape | averaged path "straight on a time scale of a few seconds"; head wiggles in a plane that slowly rotates about the path — a **twisted ribbon** | 12 | `measured` | § Results; Fig. 2c |
| swimming speed along averaged path, v_ap | **49 ± 19 µm/s** (mean ± s.d.; 2 s tracks) | 12 | `measured` | § Results |
| max height change of head | Δz = 6.7 ± 3.2 µm | 12 | `measured` | § Results |
| yaw rate | 0.0 ± 0.2 rad/s (no circling) | 12 | `measured` | § Results |
| beat envelope | "appears like a twisted star fruit with four ridges"; out-of-plane Δz ≈ 7 µm (sea urchin ≈ 1 µm) | — | `measured` (description) | § Results; Fig. 2g; Suppl. Movie 2 |
| non-planarity ratio ⟨Γ⟩ = r₃/r₂ | 0.28 ± 0.10, oscillating 0.1–0.6 (sea urchin 0.09 ± 0.02, n = 11) | 17 | `measured` | § Results; Fig. 3a–b |
| **rolling** | continuous, one direction, not wobbling; **mean 7.8 ± 2.7 turns/s** | 14 | `measured` | § Results; Fig. 3d, 3f |
| **roll direction** | "all sperm rolled clockwise when viewed from the head towards the flagellum’s distal tip" — on upper and lower surfaces alike (8 + 10 cells) | 18 | `measured` | § Results; Fig. 1c legend |
| in-plane symmetry | projected beat "much more symmetric"; time-averaged curvature 7.9 ± 6.5 mm⁻¹ (sea urchin 31 ± 3.7 mm⁻¹, n = 6) | 8 | `measured` | § Results; Fig. 3h |
| torsion wave | travelling; "predominantly negative" (homochiral); phase-shifted ~¼ beat from curvature; peaks in the low-curvature (straight) stretch; same wavelength and speed as the curvature wave | 10 (cross-correlation) | `measured` | § Results; Fig. 4a–d; Methods |
| two-plane shape | flagellum ≈ **two almost flat segments twisted relative to each other**, joined at a "torsion point" in the straight region | — | `measured` (fit) | § Results; Fig. 4e–h |
| wavelength | "comparable to the length of the flagellum" in low-viscosity media, so one low-curvature region along the flagellum | — | `cited` (ref. 33) + `measured` | § Results |
| beat frequency | **not reported for human** (only sea urchin: 38.4 ± 3.7 Hz from head wiggle, n = 10; v_ap 191 ± 29 µm/s; circle radius 31.2 ± 3.7 µm) | — | — | § Results |
| near a wall | sperm accumulate at boundaries; human beat does not flatten against the wall; on curved surfaces ("the surface of an egg") a non-planar beat may keep the head close | — | `cited` / `inferred` | § Discussion |
| prediction for viscous media | higher amplitude, wavelength or "high media viscosity" expected to enhance buckling → larger out-of-plane component | — | `modelled` (`cited` refs 39, 43) | § Discussion |
| GAD 2020 | "Ref. [25] has been retracted due to potential issues with data analysis" | — | statement | § Methods, Note added in proof |

For the illustrator: human sperm near a surface in watery medium swim nearly
straight, the head rocking side to side at beat frequency while the whole cell
screws round ~8 times a second; the tail is not a flat whip but two flattish
halves twisted against each other at the straight stretch between bends.

### 2g. HER24 — Hernández et al. 2024, 3D descriptors of hyperactivated beats (Heliyon; primary research)

H. O. Hernández, F. Montoya, P. Hernández-Herrera, D. S. Díaz-Guerrero,
J. Olveres, H. Bloomfield-Gadêlha, A. Darszon, B. Escalante-Ramírez,
G. Corkidi, "Feature-based 3D+t descriptors of hyperactivated human sperm beat
patterns", *Heliyon* 10(5), e26645 (2024), doi:10.1016/j.heliyon.2024.e26645.
Read in full (text, Table 1, figure legends). Fig. 4 box plots (frequency,
amplitude, anisotropy per group) are images — **no numerical values for
hyperactivated beat frequency or amplitude are given in the text**.

**Setting** (§ Materials and methods): 18 semen samples from 8 young healthy
donors (WHO-normal), swim-up 1 h in Ham's F-10 at 37 °C, 5 % CO₂; then
non-capacitating medium (94 mM NaCl, 25 mM NaHCO₃, HEPES, pH 7.4) or
capacitating medium (+ 5 mg/mL BSA, + 2 mg/mL NaHCO₃). **37 °C**; free-swimming
(head not tethered in this paper's description; 3D tracking of the whole
cell). 60× water objective on a piezo oscillating at **90 Hz over 20 µm**
depth; camera 5000/8000 fps. Viscosity: watery medium, no agent.
Capacitation incubation time: not stated in the text.

| datum | value | n | warrant | locator |
| --- | --- | --- | --- | --- |
| dataset | 147 sperm: 60 non-capacitating, 87 capacitating | 147 | `measured` | § 3D waveform segmentation |
| hyperactivated fraction | "approximately 17%" of sperm in capacitating medium fall in the hyperactivated cluster; all non-capacitating sperm in the other | 87 | `measured` (unsupervised clustering, no ground truth) | § Discussion; Fig. 2 |
| expected fraction | "approximately 10-20%" of sperm incubated under capacitating conditions hyperactivate | — | `cited` (ref. 18) | § Abstract; § Introduction |
| hyperactivated vs not | lower beat frequency, higher mean amplitude, greater anisotropy (Wilcoxon p = 0.009, 0.01, 0.0476) | 147 | `measured` (values only in Fig. 4) | § Validating the classification; Fig. 4 |
| envelope shape of hyperactivated cluster | fitted cross-section ellipses with semi-major axis max(a) > 6.5 µm and eccentricity → 1 (flattened, elongated envelope); non-hyperactivated: more circular (isotropic) envelope | — | `measured` | § Results |
| definition (2D CASA, human, 60 fps) | VCL ≥ 150 µm/s, LIN ≤ 50 %, ALH ≥ 7 µm; varies with system and frame rate | — | `cited` (ref. 12) | § Introduction |
| fractal-dimension criterion | 2D head trajectories with fractal dimension "greater than 1.3" could be hyperactivated | — | `cited` (ref. 23) | § Discussion |
| hyperactivation description | "highly asymmetrical flagellar bends, also by an increase in amplitude and by a decrease in the frequency of beating" | — | `cited` | § Introduction |
| claim of novelty | "this study represents the first description of hyperactivation in 3D" | — | statement | § Introduction |

Two definitions of hyperactivation disagree on the threshold: EIS25 Fig. 3
uses VCL > 70 µm/s with fractal dimension > 1.4; HER24 quotes VCL ≥ 150 µm/s,
LIN ≤ 50 %, ALH ≥ 7 µm (60 fps) and fractal dimension > 1.3. Hyperactivation
is an operational category set by the lab's tracker, not a fixed number.

### 2h. MON25 — Montoya et al. 2025, 3D-SpermVid dataset (Sci Data; data descriptor)

F. Montoya, A. Bribiesca-Sánchez, P. Hernández-Herrera, D. S. Díaz-Guerrero,
A. L. Gonzalez-Cota, H. Bloomfield-Gadelha, A. Darszon, G. Corkidi, "3D+t
Multifocal Imaging Dataset of Human Sperm", *Sci Data* 12, 814 (2025),
doi:10.1038/s41597-025-05177-4. Read in full. This is the dataset note 07 §5
item 8 points to. It contains **raw video only — no measured speeds,
frequencies or roll rates** in the paper.

| datum | value | warrant | locator |
| --- | --- | --- | --- |
| content | 121 multifocal hyperstacks of **freely swimming** human sperm: 49 non-capacitating (NCC), 72 capacitating (CC); 272 GB; 12 Zenodo repositories (Table 1, dates 2017-06-01 to 2021-07-30) | `measured` (inventory) | § Data Records; Table 1 |
| donors | young healthy donors, WHO-normal semen; swim-up 1 h in HTF at 37 °C, 5 % CO₂ | statement | § Consent; § Sperm preparations |
| media | NCC: 94 mM NaCl, 4 mM KCl, 2 mM CaCl₂, 1 mM MgCl₂, 1 mM pyruvate, 5 mM glucose, 30 mM HEPES, 10 mM lactate, pH 7.4; CC: + 5 mg/mL BSA + 2 mg/mL NaHCO₃ (note: the NCC list here omits the 25 mM NaHCO₃ that HER24 lists for the same lab's NCC medium) | statement | § Sperm preparations |
| dilution, temperature | 500 µL at 10² cells/mL in the imaging chamber; 37 °C | statement | § Sperm preparations |
| optics | 60× water objective, NA 1.00, piezo 90 Hz, 20 µm amplitude; 5000–8000 fps, 640 × 480 px; 1 px = 0.184375 µm; 29–45 focal planes over 20 ± 2 µm (gap 0.69–0.45 µm); 90 volumes/s; 1–3.5 s per cell (90–315 time frames) | `measured` (instrument) | § Experimental setup; § Data Records |
| what the images show | "the flagellar beat is non-planar, with the flagellum frequently appearing in focal planes above or below the sperm head" | `measured` (qualitative) | Fig. 3 legend |
| capacitated fraction | CC cells "do not necessarily capacitate, though, only around 10–20% hyperactivate" | `cited` (refs 2, 5, 34) | § Data Records |
| earlier 3D work listed | Gong et al. "1,000 fps to observe 14 human sperm samples" | `cited` | § Background & Summary |

Use for the project: source footage for reference renders (non-planar beat,
head rocking, rolling), at 37 °C in watery medium near no wall in particular
within a 20 µm slab. Depth range is only 20 µm, so long excursions leave the
volume — recordings are short.

### 2i. HHE26 — Hernández-Herrera et al. 2026, 3D-SpermFlagella centreline dataset (Sci Data; data descriptor)

P. Hernández-Herrera, H. O. Hernández, A. Bribiesca-Sanchez, F. Montoya,
D. S. Díaz-Guerrero, A. Darszon, G. Corkidi, "3D+t human sperm flagellum
centerline dataset", *Sci Data* 13, 505 (2026), doi:10.1038/s41597-026-06876-2.
Read in full (text, Tables 1–2, figure legends). Centrelines traced from the
MON25 videos; data at Zenodo 10.5281/zenodo.15299846, videos
10.5281/zenodo.18394232. Like MON25, it reports **no kinematic results**.

| datum | value | warrant | locator |
| --- | --- | --- | --- |
| content | 135 free-swimming human sperm (49 NCC, 86 CC), 24,040 3D centreline traces | `measured` (inventory) | § Data Records; § Annotation dataset description |
| why 86 CC cells from 72 CC videos | some videos hold two cells (suffix `_cell-1`, `_cell-2`) | statement | § Dataset folder structure |
| time step | 1/90 s between traces (90 Hz volumetric) | `measured` (instrument) | § Annotation dataset description |
| tracking duration per cell | mean 178 stacks (≈ 2 s); NCC mean 199 (min 70, max 499), CC mean 166 (65–440); seconds = stacks / 90 | `measured` | Table 2 |
| centreline | starts at the **neck** (head–midpiece junction); head removed because its z-position "cannot be reliably determined"; smoothed (5th-degree splines), resampled at 0.1 µm | method | § Data curation; § Conversion of traces |
| medium | "All samples were imaged in aqueous medium" at 37 °C | statement | § Data overview; § Data acquisition |
| comparison datasets (Table 1) | Saggiorato et al.: 2D, **tethered** human sperm, 500 fps, 44 cells (6 hyperactive, 26 progesterone-treated); Gong et al.: 3D holography, 14 human cells, 34,386 traces (Zenodo 10.5281/zenodo.4709820); Guasto et al.: 47 human sperm in a multi-species 2D set | `cited` | § Background & Summary; Table 1 |

Caution for anyone re-analysing (`inferred`, not in the paper): a 90 Hz
volume rate puts the Nyquist limit at 45 Hz; a human beat of a few tens of Hz
is sampled only 2–5 times per cycle in these centrelines, so beat frequency
from them needs care. The head is absent, so head roll must be estimated from
the flagellum.

## 3. Synthesis for the opening scene

### 3a. The swimming human sperm — what these papers give

| quantity | value | species | setting | warrant | source |
| --- | --- | --- | --- | --- | --- |
| total length | "46 µm" ("its entire body length") | human | used as a given, no source | `cited` (unsourced) | EIS25 § Temperature sensitivity |
| head dimensions, midpiece, principal piece lengths | **not given** in any of the nine | — | — | — | — |
| CatSper location | four longitudinal stripes in the **principal piece** membrane (human CatSperε by 3D STORM) | human, mouse | fixed swim-up sperm | `measured` | CHU17 Fig. 1G, 1J |
| speed along averaged path | 49 ± 19 µm/s (n = 12) | human | free-swimming near a chamber wall, HTF + 3 mg/mL HSA, 37 °C, watery | `measured` | GON21 § Results |
| path | straight over seconds; head wiggle plane rotates (twisted ribbon); no circling (yaw 0.0 ± 0.2 rad/s) | human | same | `measured` | GON21 |
| beat frequency | **no human number in these nine papers** (sea urchin 38.4 ± 3.7 Hz at 18 °C) | — | — | — | GON21 |
| beat shape | non-planar; envelope "like a twisted star fruit with four ridges"; ≈ two flat segments twisted at the straight stretch; torsion waves travel with the bending wave, ¼ period behind; wavelength ≈ flagellum length; projected beat nearly symmetric (mean curvature 7.9 ± 6.5 mm⁻¹) | human | same as speed | `measured` | GON21 Figs. 2g, 3h, 4 |
| out-of-plane extent | Δz ≈ 7 µm of the beat; ⟨Γ⟩ = 0.28 ± 0.10 | human | same | `measured` | GON21 |
| head roll | continuous, one direction, **7.8 ± 2.7 turns/s** (n = 14) | human | same | `measured` | GON21 § Results |
| roll direction | clockwise viewed from the head towards the tail tip (all 18 cells, upper and lower wall) | human | same | `measured` | GON21 § Results |
| roll and CatSper | human rolling and rheotaxis "do not require" CatSper | human | in vitro | `cited` (Schiffer 2020, Zhang 2016) | EIS25 § Long-range, passive navigation by rheotaxis |
| roll and capacitation (mouse) | capacitated sperm roll faster (2.4 → 3.1, units not printed); at oviduct-like viscosity non-capacitated move in a flatter path | mouse | free-swimming; 0.3 % methyl cellulose ("cP = 6.7") | `measured` (CHU17) / `cited` (PCE15, EIS25 from Miki & Clapham) | CHU17 Fig. 6D; PCE15; EIS25 |
| hyperactivation, what it is | asymmetric, larger-amplitude, lower-frequency bends; figure-of-eight paths; large mid-piece curvature | human (3D: HER24), mouse (CHU17) | in a dish, 37 °C | `measured` (HER24 direction of change; p-values only) / `cited` (CHU17) | HER24 Fig. 4; CHU17 § Introduction |
| hyperactivation, 3D envelope | cross-section ellipses elongated (eccentricity → 1), semi-major axis > 6.5 µm | human | free-swimming, 37 °C, capacitating medium | `measured` | HER24 § Results |
| hyperactivated fraction | ~17 % of sperm in capacitating medium (n = 87); expected 10–20 % | human | in a dish | `measured` / `cited` | HER24 |
| hyperactivation thresholds (2D) | VCL ≥ 150 µm/s, LIN ≤ 50 %, ALH ≥ 7 µm at 60 fps (HER24, cited); VCL > 70 µm/s and fractal dimension > 1.4 (EIS25 Fig. 3) | human | CASA | `cited` | HER24 § Introduction; EIS25 Fig. 3 |
| hyperactivation as steering | each hyperactivation event is followed by a new, arbitrary direction; gradients change how often events occur | human | in a dish | `cited` | PCE15, EIS25 |
| temperature and speed | cooling 37 → 31 °C lowers all velocities, linearity, raises hyperactivation; warming the reverse | human | heating stage | `cited` (Boryshpolets 2015) | PCE15 Fig. 2 |

Nothing here is measured in cervical mucus, in tubal fluid, or inside a
tract. All human beat data are watery buffer at 37 °C, mostly near a glass
wall; GON21 and HER24 do not say how long after swim-up cells were filmed.

### 3b. Guidance — numbers and species

| cue | magnitude in the animal | species of the in-vivo measurement | human sperm response | who responds | source (all `cited` unless said) |
| --- | --- | --- | --- | --- | --- |
| temperature | isthmus cooler than fertilisation site: ~2 °C (rabbit, isthmus vs isthmic–ampullary junction); ~0.7 °C (mated pig, isthmus vs ampulla); rabbit difference rises from 0.8 ± 0.2 to 1.6 ± 0.1 °C at ovulation (10.5–11 h post-mating), lasts ≥ 10 h; ~0.1 °C/cm (BAH06) = ~0.016 °C/mm (EIS25) | rabbit, pig | in vitro: up the gradient only; threshold 0.010–0.014 °C/mm; works 29–41 °C | capacitated only, ~10 % | BAH06 pp. 2–4, 7; EIS25 § Thermotaxis |
| human tube temperature | "unavailable"; Cicinelli 2004: temperature isthmus → uterus decreases at ovulation | human | — | — | BAH06 p. 4; EIS25 |
| fluid flow | towards the uterus after coitus (cilia + secretion); muscular contractions push isthmic fluid towards the ovary; rheotaxis tested at 12–65 µm/s flow (mouse capillary) | mouse (flow), rabbit (oestrus secretion) | swim upstream in a spiral close to the wall | "roughly half", capacitated and not; capacitated favoured at oviduct-like viscosity | PCE15; EIS25; CHU17 Fig. 6A (88 ± 2 % of motile heterozygous mouse sperm rheotactic) |
| chemicals | progesterone at 1–100 pM (from cumulus; forms a gradient in the cumulus); CCL20 (oocyte + cumulus); DEFB119 (COC); oocyte factor more potent than cumulus | human cells in vitro; DEFB19 ligation/knockout in mouse in vivo | biased random walk, range "a few millimeters" | ~10 % of motile cells (capacitated) | EIS25 § Chemoattractants; PCE15 |
| repellent after entry | Zn²⁺ repels capacitated human sperm and turns progesterone into a repellent | zinc release: mouse; repulsion: human sperm in vitro | — | capacitated | EIS25 § Chemorepellents |

Presumed sequence (EIS25 Fig. 4, "theoretical model"): reservoir →
thermotaxis + rheotaxis along the tube → chemotaxis to cumulus, then to egg →
zinc repulsion of the rest. None of it has been observed in a woman.

### 3c. Numbers at each station

| station | number | species / setting | warrant | source |
| --- | --- | --- | --- | --- |
| ejaculate into vagina | "roughly 300 million … on average" | human | `cited` (Harper 1982) | PCE15 § Introduction |
| entering the Fallopian tube | "about one of every million" (→ ~300) | human | `cited` | PCE15 |
| capacitated at any moment | ~10 % ("up to 10%"); state lasts 1–4 h in vitro | human in vitro | `cited` (Cohen-Dayag 1995) | BAH06 p. 2; PCE15; EIS25 § Who is navigated? |
| capacitated sperm in the egg-side tube | "roughly 10–20 cells only" | human | `inferred` (arithmetic) | PCE15 |
| rapid-phase arrivals | in the oviduct within 15 min, many immotile or dead | rabbit in vivo | `cited` (Overstreet & Katz) | EIS25 § Oviductal effects |
| at the egg, mouse | 0.58 ± 0.15 sperm per COC 8 h after a 1-h timed coitus (heterozygous control males) | mouse in vivo | `measured` | CHU17 Fig. 2C |
| at the egg, mouse/rat/pig | "approximately one sperm cell per egg" | in vivo | `cited` (Hunter) | EIS25 § Chemorepellents |
| in the perivitelline space | more sperm in Juno⁻/⁻ than wild-type eggs (numbers in Fig. 3c only) | mouse in vivo | `measured` | BIA14 Fig. 3c |

### 3d. Fusion and the blocks

| event | time | species / setting | warrant | source |
| --- | --- | --- | --- | --- |
| Izumo1 (sperm) binds Juno (egg) — adhesion, not fusion itself | — | mouse eggs; human proteins bind in a plate assay | `measured` | BIA14 |
| Juno barely detectable | ~30–40 min after fertilisation (anaphase II, zona-free) | mouse IVF | `measured` | BIA14 § Juno is rapidly shed |
| Juno undetectable | pronuclear stage; "approximately 40 minutes" | mouse IVF | `measured` | BIA14 Fig. 4a; § Discussion |
| Juno in perivitelline vesicles | within 1 h | mouse IVF, immunogold EM | `measured` | BIA14 Fig. 4b |
| mammalian membrane block | 30–45 min | mammals | `cited` | BIA14 |
| zona hardening | ">1 hour" | mammals (mouse) | `cited` | BIA14 |
| Zn²⁺ release | "immediately after sperm penetration" | mouse | `cited` (Kim 2011) | EIS25 |
| zona crossing time, fusion duration | **not given** in any of the nine | — | — | — |

## 4. Answers to open questions

### 4a. Note 07 §5

| # | question | answer from these papers | status |
| --- | --- | --- | --- |
| 1 | egg rotation in vivo | nothing in the nine | open |
| 3 | cumulus size in women | nothing | open |
| 4 | how many sperm reach the human egg in vivo | no human count. Human tube: ~1 in 10⁶ of ~300 M (PCE15, `cited` from Harper 1982) ≈ 300, consistent with WIL93's median 251. Capacitated in the tube "roughly 10–20" (`inferred`). Mouse in vivo: 0.58 ± 0.15 sperm per COC at 8 h (CHU17 Fig. 2C, `measured`); mouse/rat/pig "approximately one sperm cell per egg" (EIS25, `cited`) | partly — animal only |
| 5 | human zona crossing and fusion times | not given | open |
| 6 | zona reaction "<10 s" in humans | not addressed; BIA14 states zona hardening ">1 hour" (mammals, `cited`) — a third, slower figure, which makes the YAN22 "<10 s" look even less likely | open; adds a conflicting `cited` value |
| 8 | flagellar beat, speed, head-roll rate | **roll: 7.8 ± 2.7 turns/s, clockwise viewed head → tail, n = 14** (GON21, `measured`, near a wall, 37 °C, HTF + HSA). **Speed: 49 ± 19 µm/s along the averaged path, n = 12** (GON21). Beat shape in 3D: GON21 (twisted two-plane flagellum, four-ridged envelope). Hyperactivated 3D beat: HER24 (lower frequency, higher amplitude, elongated envelope; no values in text). Beat frequency in Hz: **still not obtained** for human. The 3D-SpermVid dataset (MON25) contains video only; its centrelines (HHE26) are at 90 Hz | mostly answered |
| 12 | thermal gradient isthmus → ampulla in women | not measured in women ("unavailable", EIS25). Animal values now verified as cited: rabbit ~2 °C and 0.8 → 1.6 °C at ovulation; pig ~0.7 °C (BAH06, EIS25). Human hint: isthmus–uterus temperature falls at ovulation (Cicinelli 2004, via BAH06) | animal only |
| 2, 7, 9–11, 13–15 | film, calcium duration, hatching, semen medians, ejaculation, fetal size, labour, Carnegie | not addressed | open |

### 4b. Note 12 §5 (what the textbooks do not say)

| # | gap | answer from these papers |
| --- | --- | --- |
| 4 | tube fluid flow speed, cilia direction | direction only: cilia move fluid towards the uterus; post-coital flow towards the uterus (mouse); contractions give net flow towards the ovary (mouse, Hino & Yanagimachi 2019) — EIS25 § Oviductal effects. Speed in the tube: none; CHU17 tested rheotaxis at 12–65 µm/s in a capillary (not a tube measurement) |
| 6 | cumulus | chemotaxis gradient of progesterone within the cumulus (EIS25, `cited`); cumulus matrix "viscoelastic", resists stirring (BAH06 p. 3, `inferred`). No diameter |
| 9 | sperm midpiece/piece lengths, beat frequency and waveform, head roll, behaviour in the cumulus | waveform and roll answered (GON21, HER24, §3a). Total length "46 µm" (EIS25, unsourced). Piece lengths, beat Hz: not given. In the cumulus: mouse CatSperζ-null sperm "could dissociate the cumulus cell layers and bind to the ZP" but not fertilise (CHU17); transverse force of hyperactivated beats helps push cumulus aside (CHU17, `cited`) |
| 11 | fusion duration, fertilisation cone | not given; Juno–Izumo1 is adhesion, not the fusogen (BIA14) |
| 12 | human timing of zona reaction and membrane block | mouse Juno loss ~40 min (BIA14); mammalian membrane block 30–45 min, zona hardening >1 h (`cited`, BIA14). Human: none |
| other items (1–3, 5, 7, 8, 10, 13–15) | not addressed by these papers |

Also answered, from note 12 §3 row 16 (guidance): the "currently unknown
sperm chemotropic factor" (LAR) now has three named human candidates —
progesterone (1–100 pM), CCL20, DEFB119 — all shown in vitro (EIS25).

## 5. Corrections to earlier notes

| note / row | earlier statement | what these papers say | verdict |
| --- | --- | --- | --- |
| 07 master timeline 2a, `con.sperm-journey` "the sperm itself" (COR) | "the head rolls continuously **counter-clockwise seen from head to tail**" | GON21: "all sperm rolled clockwise when viewed from the head towards the flagellum’s distal tip" (n = 18, both walls; `measured`) | **direct contradiction in direction.** Either COR and GON21 disagree, or note 07 flipped COR's viewpoint (COR not re-read here). Clockwise head→tail = counter-clockwise tail→head. Re-check COR's exact sentence before using either |
| 07 same row | "Head-roll rate in Hz was not obtained" (§5 item 8) | 7.8 ± 2.7 turns/s, human, n = 14 (GON21) | **fill in** |
| 07 same row | speed "curvilinear ~50 µm/s, straight-line ~30 µm/s (CASA… not read)", `inferred` | GON21: v_ap 49 ± 19 µm/s in 3D, n = 12 (`measured`) | **confirmed in order of magnitude**; replace the unread CASA source with GON21 (note: v_ap is averaged-path speed, not VCL) |
| 07 same row | flagellar beat ~10–20 Hz (GAF via search) | none of the nine gives a human beat frequency | **still unverified**; keep `inferred` |
| 07 same row | flagellum ~55 µm, head ~5 µm (GAF) | EIS25 uses "46 µm" for the whole body, unsourced | **conflict, weak on both sides**; neither is measured here. Do not adopt 46 µm without a primary morphometry source |
| 07 `con.sperm-journey` guidance | thermotaxis "BAH [A + HT] `measured` in vitro, in-vivo gradient in women unmeasured"; BAH title only | BAH06/EIS25: rabbit ~2 °C, 0.8 → 1.6 °C at ovulation, pig ~0.7 °C; human sperm threshold 0.010–0.014 °C/mm; only capacitated (~10 %) respond; human gradient unmeasured | **confirmed and filled**; all `cited` from Bahat 2003/2005/2012, David 1972, Hunter & Nichol 1986, Yan 2021 |
| 07 same row | rheotaxis (MIK) presented as active | EIS25: human rolling and rheotaxis are "passive processes driven by hydrodynamic forces", CatSper not required (Zhang 2016; Schiffer 2020). PCE15 (2015) and CHU17 (2017, mouse) still treat CatSper as essential | **refine**: in human, rheotaxis is passive and CatSper-independent; the CatSper dependence is a mouse result |
| 07 same row | chemotaxis to progesterone "1–100 pmol/l (CHG)" | EIS25: 1–100 pM (Teves 2006), cumulus is the source; plus CCL20, DEFB119 | **confirmed**; add the two other attractants and the ~10 % responder fraction |
| 07 `con.sperm-journey` hyperactivation | Heliyon 2024 read as abstract; CatSper role | HER24 full text: ~17 % of 87 sperm in capacitating medium hyperactivated (unsupervised clusters, no ground truth); hyperactivated beat lower frequency, higher amplitude, more anisotropic in 3D; **no numerical values in the text** | **refine**: warrant stays `measured` but only for direction of change and fraction |
| 07 `con.sperm-journey` capacitation | COH: 2–14 % capacitated at a time, state lasts 50–240 min | BAH06, PCE15, EIS25 repeat ~10 % and 1–4 h (same source, Cohen-Dayag 1995) | **confirmed** (single underlying source) |
| 07 `con.fusion` BIA row | "BIA [A:mouse; interaction conserved in human] `measured`", read as abstract + summary | Full text: human conservation = recombinant human Izumo1 and Juno ectodomains bind in a plate assay (AVEXIS, n = 3); no human egg, no human fertilisation data; Juno–Izumo1 is an adhesion step, not the fusogen | **refine**: "conserved in human" = protein binding in vitro only |
| 07 `con.fusion` membrane block | JUNO undetectable ~40 min [A:mouse] | confirmed; add: barely detectable at ~30–40 min (anaphase II, zona-free), weak at telophase II, gone at pronuclear stage, shed in vesicles into the perivitelline space within 1 h; **ICSI and parthenogenetic eggs keep Juno** | **confirmed + extended** |
| 07 `con.fusion` zona reaction | mouse "less than 5 min" (YAN22) | BIA14 background: zona hardening "relatively slow-acting (>1 hour)" | **conflicting `cited` values** for the mouse zona block (<5 min vs >1 h); they may describe different end-points (ZP2 cleavage onset vs complete hardening). Record both |
| 07 myths "Hundreds of millions reach the egg" | "in vivo the oocyte is meant not to be swarmed" (YAN22) | mouse 0.58 ± 0.15 sperm per COC at 8 h (CHU17); ~1 per egg in mouse/rat/pig (EIS25, cited) | **strengthened** with an in-vivo animal count |
| 07 myths "The passive egg" | cumulus progesterone, FIT | add CCL20 from the oocyte; oocyte attractant more potent than cumulus; after entry Zn²⁺ repels sperm (EIS25, human sperm in vitro) | **extended** |
| 07 `con.fusion` zinc spark | zinc made visible by a probe; mouse spark at sperm entry | EIS25: zinc released "immediately after sperm penetration" (mouse, Kim 2011) repels capacitated human sperm in vitro (Guidobaldi 2017) | **extend**: the spark has a proposed function, chemorepulsion; still not light |
| 12 §3 row 14 / 07 isthmic reservoir | contested in women (WIL93) | PCE15 and EIS25 state human isthmic binding as fact, but EIS25 says passive-transport data are "from studies in other mammals" | **keep `contested`**; the reviews repeat the animal model for humans without human data |
| 12 §3 row 16 guidance | textbooks: thermotaxis + progesterone chemotaxis; LAR "currently unknown sperm chemotropic factor"; WIL 1966 "no specific attracting force" | three human chemoattractants named; thermotaxis shown with human sperm; all in vitro | **textbooks partly outdated**; "no attracting force" refuted in vitro |
| 12 §3 row 17 numbers reaching ampulla | 200–500 (textbooks) | PCE15 ~1 in a million of ~300 M | **consistent**; same Harper 1982 lineage |
| 12 §3 row 23 fast block | electrical fast block a sea-urchin import | BIA14: frogs/invertebrates seconds–minutes electrical; mammals 30–45 min, Juno shedding a candidate mechanism | **confirms** note 12's verdict |
| 12 §2.11 | "Beat frequency, waveform, head roll: no textbook gives" | waveform and roll now from GON21/HER24; frequency still missing | **partly filled** |
| 07 `con.fusion` membrane-block quote | JUNO "undetectable on the oolemma approximately 40 min after fertilization" | BIA14 § Discussion reads "approximately 40 minutes after fertilisation" | **quote refinement** (wording, not substance) |
| EIS25 itself (not a project note) | "CatSper on the midpiece" (citing Kirichok 2006) | CHU17: CatSper subunits localise to the **principal piece**, human and mouse (`measured`) | **EIS25 is wrong on location**; do not repeat it |

## 6. Still unanswered

1. **Human beat frequency in Hz**, free-swimming and hyperactivated, with
   medium and temperature — not in these nine. HER24 has it only as box plots
   (Fig. 4); the GON21 GitHub data and HHE26 centrelines could yield it
   (HHE26 sampled at 90 Hz — see the aliasing caution in §2i).
2. **Human sperm morphometry**: head length/width, midpiece and principal
   piece lengths, total length (EIS25's 46 µm is unsourced; note 07's 55 µm
   from GAF is via a search snippet).
3. **Swimming in viscous or mucus-like media, human**: none of the 3D papers
   used a viscosity agent; CHU17's 0.3 % methyl cellulose is mouse.
4. **Roll direction**: GON21 (clockwise head → tail) vs note 07's report of
   COR (counter-clockwise head → tail). Resolve by reading COR's sentence.
5. **Temperature in the human tube** at ovulation — never measured.
6. **Flow speed in the human tube** — never measured; mouse direction only.
7. **Human sperm numbers at the egg** in vivo — none.
8. **Zona crossing time and fusion duration**, any species — none of the
   nine gives one.
9. **Juno loss in human eggs** — not tested in BIA14 (mouse only).
10. **Capacitation time course in the human tract** — only the in-vitro
    ~10 %, 1–4 h steady state.
11. Whether **hyperactivation in a tube** looks like hyperactivation in a
    37 °C buffer drop; HER24 itself calls its clusters unverified ("future
    work will involve using fluorescent markers to establish a ground truth",
    § Discussion).

## 7. Cautions

- **Everything human here is in a dish.** Sperm in buffered salt medium
  (HTF, Ham's F-10 or a HEPES saline), 37 °C, watery viscosity, between glass,
  usually within micrometres of a wall (GON21 explicitly near a boundary;
  MON25/HHE26 in a 20 µm imaged slab). The tract has mucus, folds, flow and
  cilia; none is present in these measurements.
- **Mouse vs human.** CHU17 and BIA14 are mouse genetics. CatSper's
  dependence for rolling/rheotaxis is mouse; in human sperm rolling and
  rheotaxis are CatSper-independent (EIS25 citing Schiffer 2020). Progesterone
  opens CatSper in human but not mouse sperm (EIS25). Mouse "pro-hook /
  anti-hook" vocabulary assumes a hooked head the human sperm does not have.
- **Rabbit and pig for temperature.** The only in-vivo oviduct temperatures
  are rabbit (an induced ovulator, timing tied to mating) and mated pig.
- **Review chains.** BAH06, PCE15 and EIS25 are one lab's reviews; the human
  numbers (~10 % capacitated, 300 M ejaculated, 1 in 10⁶ in the tube,
  ~24 h fertilisable) each trace back to one or two old sources (Cohen-Dayag
  1995; Harper 1982). Repetition across the three is not independent support.
- **Navigation in vivo is inferred.** EIS25: "The navigation means,
  particularly the active ones, have only been demonstrated in vitro" and the
  evidence "remains circumstantial" (§ Is the in vitro evidence… relevant in
  vivo?). The only in-vivo tests are rabbit/mouse ligation and mouse knockouts.
- **Hyperactivation is operational.** Thresholds differ by lab (VCL > 70 vs
  ≥ 150 µm/s; fractal dimension > 1.3 vs > 1.4); HER24's 3D classes are
  unsupervised without ground truth.
- **Tethered vs free.** CHU17 waveforms are of head-tethered mouse sperm on
  fibronectin-coated glass (200 fps); GON21, HER24, MON25, HHE26 are
  free-swimming. Tethered waveforms are not swimming waveforms.
- **Units missing.** CHU17 Fig. 6D rotation rates and Fig. 2—fig. suppl. 2D
  ALH values carry no printed units.
- **For the opening scene** (`inferred`): show few sperm (tens to hundreds
  in the tube, of order one at the egg in animal counts), most of them not yet
  ready; the ready ones swim nearly straight, screwing round about eight
  times a second, and steer by occasional violent hyperactivated thrashes
  that throw them onto a new heading. Warmer and upstream are the only
  long-range directions on offer, and both are animal-derived hypotheses for
  a woman.

## Addendum, 2026-11-29: Corkidi et al. 2023 read (COR23)

G. Corkidi, F. Montoya, A. L. González-Cota, P. Hernández-Herrera, N. C.
Bruce, H. Bloomfield-Gadêlha, A. Darszon, "Human sperm rotate with a
conserved direction during free swimming in four dimensions", *J Cell Sci*
136 (2023) jcs261306, doi:10.1242/jcs.261306. File:
`~/incoming/ebooks/prenatal/anatomie/jcs261306.pdf` (11 pp.). Read by the
main session: abstract, Table 1, the Results section on direction, the
Discussion, and the Materials and Methods on samples and imaging (pdf
pp. 1, 7–9); the optics sections (pp. 2–6) were searched, not read.
Register `physiological`; all values `measured` in this paper unless said.

| datum | value | setting | locator |
| --- | --- | --- | --- |
| direction of head rotation | counter-clockwise "as seen from head to tail" in every rotating cell; clockwise: 0 | human, free-swimming, at least 8 µm from the chamber bottom; the recording temperature is not stated (37 °C is given only for swim-up and for the viscosity estimate; note 22) | Abstract; Table 1 (pdf p. 7) |
| n | 409 sperm, nine donors: 180 non-capacitating, 229 capacitating | | Table 1; Methods |
| low viscosity | 78 of 78 (non-capacitating) and 106 of 106 (capacitating) rotate counter-clockwise | watery medium | Table 1 |
| high viscosity, non-capacitating | 65 rotate counter-clockwise (64 %), 37 do not rotate (36 %) | methylcellulose medium, viscosity estimated 0.14 Pa·s at 37 °C, chosen "to emulate the female cervical mucus" | Table 1; Methods; Discussion (pdf p. 8) |
| high viscosity, capacitating | 101 rotate counter-clockwise (82 %), 22 do not rotate (18 %) | same | Table 1 |
| observation time | mean 3.4 s per cell; 23 min summed; "no directional change observed" | | Discussion (pdf p. 8) |
| method | multi-plane imaging, objective oscillating at 80 Hz over 20 µm; direction read from a contrast inversion across the head | | Methods (pdf p. 9) |

The paper's own argument (pdf p. 8): earlier reports of clockwise rotation
inferred the direction from a "flash of light" moving across the head in
2D microscopy; the flash moves opposite to the true rotation because of
spherical aberration, and "2D microscopy alone cannot distinguish the
rotation direction".

**Standing of the contradiction with GON21.** GON21 (holography, 3D
tracking of the tail, 18 cells): "all sperm rolled clockwise when viewed
from the head towards the flagellum's distal tip". COR23 (409 cells):
counter-clockwise from the same viewpoint. Same viewpoint, opposite
answer; both `measured`; COR23 does not cite GON21 (its reference list
has Muschol 2018, a holography paper from a third laboratory — Wennemuth,
Essen — which declined to assign a direction for human sperm; note 22), and
GON21 predates COR23. COR23's criticism is aimed at 2D methods and does
not obviously apply to GON21's 3D holography. Warrant for the direction:
`contested`. In favour of COR23: 23 times as many cells, four media, a
method built for this question. Against treating it as settled: one
laboratory, a novel optical argument, no independent replication held.
Note 07's row (counter-clockwise from head to tail, COR) reported its
source correctly.

A check within reach: the tail outlines in `models/sperm3d-2026-flagella-
centerlines` come from the COR23 laboratory, so they cannot arbitrate;
an independent 3D dataset would be needed.

New from COR23 for the opening scene: in thick fluid of the kind the
cervix holds, about a third of sperm that are not yet capacitated do not
roll at all, and capacitation brings rolling back in about half of
those (36 % down to 18 % not rotating). In a dish, `measured`; in the
body, not observed.

Consent (Methods, pdf p. 8–9): approved by the bioethics committee of the
Institute of Biotechnology, UNAM; donors informed and signed consent.

Read on: note 22 §4 tabulates every published report of the roll
direction with its own wording and viewpoint, adds the roll rate from
Schiffer 2020 (4.8 ± 1.5 Hz non-capacitated, n = 1,455; 7.0 ± 2.2 Hz
capacitated, n = 1,097), and lists what would resolve the contradiction.
It stays `contested`.
