<!-- SPDX-License-Identifier: CC0-1.0 -->

# Conception in the laboratory — stimulation, egg retrieval, sperm preparation, conventional IVF, ICSI, culture, vitrification, transfer, registry numbers

Register: `morphological` for procedures, dimensions and timings;
`empirical-psych` is not used — this note holds no findings about the person.
Warrants per datum: `measured` (in the paper read), `cited` (the source
repeats another source — named — or the figure was read in an abstract only,
marked "abstract"), `inferred` (mine is marked "mine" / "my arithmetic"),
`modelled`, `consensus` (a guideline, good-practice paper or consensus panel;
mostly expert opinion with little trial evidence behind it — the papers say
so themselves), `contested`. Settings: **[HT]** human cells or embryos in a
dish, **[HV]** in a woman's body, **[A:species]** animal, **[R]** registry
count, **[P]** clinical practice description (how laboratories do it — a
practice, not an observation of the cells).

Written 2026-11-30 for `a-beginning/docs/research/first-chapter-storyboard-options.md`
§5a ("Conceived by IVF or ICSI") and its closing list ("The laboratory path's
first beats"), which found that the laboratory path could not be drawn before
S5 and that "ICSI skips the crossing and the touch" was an unchecked reading.
Beat numbers are those of `a-beginning/docs/research/first-chapter-scene-sheet.md`.
Not repeated here: the dish timings of fertilisation, pronuclei and cleavage
(note 20 §2–3, Istanbul 2025 Table 1; note 29 §3–5, Mio 2012/2024, Payne 1997,
Tesarik 1994) — this note refers to them by row.

**Practice varies between laboratories.** Most procedural values below are
what guidelines recommend or what one named laboratory does. A drawing that
uses them shows *one usual way*, not *the* way.

Locators: JATS XML from Europe PMC or NCBI — section heading as printed plus
`Table N` / `Fig. N`. Web pages: page title and heading. Full texts are kept
outside the repository (`/private/tmp/claude-503/w/papers-lab-path/`).

## 1. Sources read

"Full" = JATS XML read section by section (body, tables, figure legends;
supplements not opened). "Sections" = the sections named in the locators
were read in full, others only searched. "Abstract" = Europe PMC record only;
every figure from an abstract is marked `cited`. Web pages were read through
a fetch tool that returns a model's extraction of the page; numbers from
them were taken only where quoted, and are marked `cited`. All obtained
2026-11-30.

| id | citation | obtained how | read how |
| --- | --- | --- | --- |
| ESH26 | ESHRE Good Practice in the IVF Lab Working Group, "ESHRE recommendations on Good Practice in the IVF laboratory", *Hum Reprod* 41 (2026) 1245–1269, doi:10.1093/humrep/deag096 | Europe PMC XML, PMC13429877 | sections: General andrology; Oocyte retrieval; Insemination (IVF, ICSI); Scoring for fertilization; Embryo culture; Embryo transfer; Cryopreservation; equipment and handling lists |
| OS25 | ESHRE Guideline Group on Ovarian Stimulation, "ESHRE guideline: ovarian stimulation for IVF/ICSI: an update in 2025", *Hum Reprod* (2026), doi:10.1093/humrep/deag018 | NCBI efetch XML, PMC13061131 | searched (monitoring, trigger, OHSS recommendations); not read in full |
| OPU19 | ESHRE Working Group on Ultrasound in ART, A. D'Angelo et al., "Recommendations for good practice in ultrasound: oocyte pick up", *Hum Reprod Open* 2019, hoz025, doi:10.1093/hropen/hoz025 | NCBI efetch XML, PMC6903452 | sections: Needle; Suction pump; Ovarian stimulation; Sedation; Technique; Flushing; Oocyte recovery; End of procedure; Complications |
| VIE17 | ESHRE Special Interest Group of Embryology and Alpha Scientists in Reproductive Medicine, "The Vienna consensus: report of an expert meeting on the development of ART laboratory performance indicators", *Hum Reprod Open* 2017, hox011, doi:10.1093/hropen/hox011 | Europe PMC XML, PMC6276649 | workshop report sections on stimulation, oocytes, sperm, fertilisation, blastocyst; Tables II–IV |
| KOC25 | O. M. Kocur, P. Xie, S. Cheung, L. Ng, A. De Jesus, Z. Rosenwaks, G. D. Palermo et al., "The intricate 'ART' of ICSI", *J Assist Reprod Genet* (2025), doi:10.1007/s10815-024-03322-3 | NCBI efetch XML, PMC11871271 | full (ICSI equipment, procedure, immobilisation, injection; preface; sperm factor) |
| PAL17 | G. D. Palermo, C. L. O'Neill, S. Chow, S. Cheung, A. Parrella et al., "Intracytoplasmic sperm injection: state of the art in humans", *Reproduction* 154 (2017) F93–, doi:10.1530/REP-17-0374 | Europe PMC XML, PMC5719728 | sections: Background; 25 years of ICSI (Tables 1–3); PLCz; searched elsewhere |
| INO17 | T. Inoue, Y. Yamashita, Y. Tsujimoto, S. Yamamoto et al., "The association of follicular fluid volume with human oolemma stretchability during intracytoplasmic sperm injection", *Clin Exp Reprod Med* 44 (2017) 126–, doi:10.5653/cerm.2017.44.3.126 | Europe PMC XML, PMC5636924 | methods |
| FUR19 | K. Furuhashi, Y. Saeki, N. Enatsu, T. Iwasaki, K. Ito et al., "Piezo-assisted ICSI improves fertilization and blastocyst development rates compared with conventional ICSI in women aged more than 35 years", *Reprod Med Biol* (2019), doi:10.1002/rmb2.12290 | Europe PMC XML, PMC6780025 | methods |
| HAT26 | S. Hatakeyama, K. Nakagawa, S. Ohgi, R. Sugiyama, "Protocol for assisted sperm fusion insemination of human oocytes using zona pellucida-bound sperm", *STAR Protoc* (2026), doi:10.1016/j.xpro.2026.104781 | Europe PMC XML, PMC13482211 | sperm preparation steps; ASFI steps; expected outcomes (used for sperm preparation and as a contrast to ICSI) |
| HEN03 | R. R. Henkel, W.-B. Schill, "Sperm preparation for ART", *Reprod Biol Endocrinol* 1 (2003) 108, doi:10.1186/1477-7827-1-108 | NCBI efetch XML, PMC293422 | sections: Swim-up; Density gradient; Improvement of sperm concentration; Reduction of visco-elasticity |
| TL20 | ESHRE Working group on Time-lapse technology (S. Apter et al.), "Good practice recommendations for the use of time-lapse technology", *Hum Reprod Open* 2020, hoaa008, doi:10.1093/hropen/hoaa008 | NCBI efetch XML, PMC7081060 | searched (introduction, light, dishes, Table IV, evidence) |
| SCI24 | R. Sciorio, L. Tramontano, G. Campos, P. F. Greco et al., "Vitrification of human blastocysts for couples undergoing assisted reproduction: an updated review", *Front Cell Dev Biol* 12 (2024) 1398049, doi:10.3389/fcell.2024.1398049 | NCBI efetch XML, PMC11140474 | sections: History; Efficiency; Vitrification protocols; Ultra-fast warming; Shrinkage; neonatal outcomes (storage) |
| RIE17 | L. Rienzi, C. Gracia, R. Maggiulli, A. R. LaBarbera et al., "Oocyte, embryo and blastocyst cryopreservation in ART: systematic review and meta-analysis comparing slow-freezing versus vitrification…", *Hum Reprod Update* (2017), doi:10.1093/humupd/dmw038 | NCBI efetch XML, PMC5850862 | introduction only (protocol composition) |
| DAN22 | A. D'Angelo, C. Panayotidis, A. Alteri, S. Mcheik, Z. Veleva, "Evidence and consensus on technical aspects of embryo transfer", *Hum Reprod Open* 2022(4), hoac038, doi:10.1093/hropen/hoac038 | NCBI efetch XML, PMC9522404 | sections: Operating room; Full bladder; The ET procedure (loading, technique, pressure, duration, end) |
| EIM19 | European IVF Monitoring Consortium (EIM) for ESHRE, "ART in Europe, 2019: results generated from European registries by ESHRE", *Hum Reprod* (2023), doi:10.1093/humrep/dead197 | Europe PMC XML, PMC10694409 | Results sections and Tables 2–4; abstract |
| EIM23 | ESHRE press release, "More than 1.15 million fertility treatment cycles reported across Europe …", 6 July 2026 (EIM data 2023, provisional; presented at ESHRE 2026) | focusonreproduction.eu web page | read (via fetch tool) |
| HFEA23 | Human Fertilisation and Embryology Authority, "Fertility treatment 2023: trends and figures" | hfea.gov.uk web page | read (via fetch tool); figures and dataset not opened |
| SART22 | Society for Assisted Reproductive Technology, National Summary Report, reporting year 2022 | sartcorsonline.com web page | read (via fetch tool), own-egg and donor tables |
| VIT | Vitrolife, "Holding pipettes" product page | vitrolife.com web page | dimensions table |
| SUN11 | S. K. Sunkara, V. Rittenberg, N. Raine-Fenning et al., "Association between the number of eggs and live birth in IVF treatment: an analysis of 400 135 treatment cycles", *Hum Reprod* 26 (2011), doi:10.1093/humrep/der106 | Europe PMC record | abstract |
| TOU02 | H. Tournaye, G. Verheyen, C. Albano et al., "Intracytoplasmic sperm injection versus in vitro fertilization: a randomized controlled trial and a meta-analysis of the literature", *Fertil Steril* (2002), doi:10.1016/s0015-0282(02)03377-0 | Europe PMC record | abstract |
| NEM25 | L. Nemerovsky, Y. Ghetler et al., "Short insemination during conventional in vitro fertilization increases embryo quality", *Andrology* (2025), doi:10.1111/andr.13781 | Europe PMC record | abstract |
| TES94 | J. Tesarik, M. Sousa, J. Testart, "Human oocyte activation after intracytoplasmic sperm injection", *Hum Reprod* 9 (1994) 511–518, doi:10.1093/oxfordjournals.humrep.a138537 | Europe PMC record | abstract (as in note 29) |
| GHE98 | Y. Ghetler, T. Raz, I. Ben Nun, R. Shalgi, "Cortical granules reaction after intracytoplasmic sperm injection", *Mol Hum Reprod* 4 (1998) 289–, doi:10.1093/molehr/4.3.289 | Europe PMC record | abstract |
| SUT96 | P. Sutovsky, L. Hewitson, C. R. Simerly et al. (G. Schatten), "Intracytoplasmic sperm injection for Rhesus monkey fertilization results in unusual chromatin, cytoskeletal, and membrane events…", *Hum Reprod* (1996), doi:10.1093/oxfordjournals.humrep.a019473 | Europe PMC record | abstract |
| PAL92 | G. Palermo, H. Joris, P. Devroey, A. C. Van Steirteghem, "Pregnancies after intracytoplasmic injection of single spermatozoon into an oocyte", *Lancet* (1992), doi:10.1016/0140-6736(92)92425-f | Europe PMC record | abstract |
| COB15 | A. Cobo, N. Garrido, A. Pellicer, J. Remohí, "Six years' experience in ovum donation using vitrified oocytes …", *Fertil Steril* (2015), doi:10.1016/j.fertnstert.2015.08.020 | Europe PMC record | abstract |
| CON07 | E. Confino, J. Zhang, F. Risquez, "Air bubble migration is a random event post embryo transfer", *J Assist Reprod Genet* (2007), doi:10.1007/s10815-007-9120-2 | Europe PMC record (PMC3454967 not open-access XML) | abstract |
| WOO97 | R. Woolcott, J. Stanger, "Potentially important variables identified by transvaginal ultrasound-guided embryo transfer", *Hum Reprod* 12 (1997) 963–, doi:10.1093/humrep/12.5.963 | Europe PMC record | abstract |
| ZHU14 | L. Zhu, L. Xiao, H. S. Che, Y. P. Li, J. T. Liao, "Uterine peristalsis exerts control over fluid migration after mock embryo transfer", *Hum Reprod* (2014), doi:10.1093/humrep/det429 | Europe PMC record | abstract |
| LES98 | P. Lesny, S. R. Killick, R. L. Tetlow et al., "Embryo transfer — can we learn anything new from the observation of junctional zone contractions?", *Hum Reprod* 13 (1998) 1540–, doi:10.1093/humrep/13.6.1540 | Europe PMC record | abstract |
| BER92 | P. A. Bergh, D. Navot, "The impact of embryonic development and endometrial maturity on the timing of implantation", *Fertil Steril* (1992), doi:10.1016/s0015-0282(16)55259-5 | Europe PMC record | abstract |
| HSU00 | M. I. Hsu, G. Barroso, J. Mayer et al., "Is the timing of implantation affected by zona pellucida micromanipulation?", *J Assist Reprod Genet* (2000), doi:10.1023/a:1009497929994 | Europe PMC record | abstract |
| ADA25 | G. D. Adamson, P. Creighton, J. de Mouzon, F. Zegers-Hochschild, S. Dyer, G. M. Chambers, "How many infants have been born with the help of assisted reproductive technology?", *Fertil Steril* (2025), doi:10.1016/j.fertnstert.2025.02.009 | Europe PMC record | abstract |

Not obtained although attempted: "Short conventional IVF, big impact"
(RBMO 2025, publisher page 403); an HFEA report PDF copy on a press-release
server (compressed, unreadable by the fetch tool — not used). A Europe PMC
search for a morphometric measurement of collected COCs (diameter or area)
returned 496 records whose first 15 titles held none; not pursued further.
Previously read and only referred to: notes 07, 19, 20, 29 (dish timings,
Istanbul 2025, Mio 2012/2024, Payne 1997).

## 2. Question 1 — what stimulation does to the ovary before retrieval

**Verdict.** Answered as practice. Several leading follicles are let grow to
**16–22 mm** before the final-maturation trigger (ESHRE 2025 guideline,
good-practice point); retrieval follows the trigger at **about 36 h**
(range used 34–38 h). Where one follicle ripens in a natural cycle (scene
sheet beat 5: 18–19 mm late follicle; textbook 20–25 mm), stimulation ripens
a cohort: ≥ 19 follicles ≥ 11 mm marks the high-risk end (OHSS). How many
follicles a typical woman carries at trigger is not given as a figure in the
sources read; the number of eggs retrieved is given in §3.

| value | unit | setting | n | method | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- |
| trigger when "several of the leading follicles" are 16–22 | mm | [P] stimulated IVF/ICSI | — | guideline development group | OS25 § Monitoring, "Is the outcome of ovarian stimulation dependent on the criteria for final oocyte maturation?" (GPP, "[reworded]") | `consensus` |
| association of follicle size at trigger with outcome "has not been sufficiently studied"; size chosen "case-by-case" | — | [P] | — | conditional recommendation, ⊕⊕◯◯ | same | `consensus` |
| example protocol: hCG 5 000 IU when ≥ 2 follicles reached 18–20 mm; retrieval 36 h later | mm; h | [P] one Japanese clinic, GnRH antagonist | — | methods | INO17 § Methods 2 | `measured` (as a protocol) |
| ≥ 19 follicles of ≥ 11 mm (GnRH agonist cycles) = increased OHSS risk; preventative measures recommended | follicles | [P] | — | strong recommendation, ⊕◯◯◯ | OS25 § Monitoring, "Which criteria for cycle cancellation …" | `consensus` |
| trigger → retrieval "Most authors recommend a 36-h interval"; 34–38 h applied | h | [P] | — | review of practice | OPU19 § OPU preparation, "Ovarian stimulation" | `consensus` |
| trigger → retrieval "typically in the range of 34–38 h"; > 36 h vs < 36 h: more mature eggs, no difference in fertilisation, implantation or pregnancy | h | [P] meta-analysis of 5 RCTs, 895 women (Wang 2011) | 895 | — | VIE17 § "Effects of ovarian stimulation on embryology parameters" | `cited` |
| a well-expanded COC "is expected from each follicle >14 mm in diameter" | mm | [P] | — | expert report | VIE17 same section | `consensus` |
| follicles < 10 mm "can be left un-punctured" | mm | [P] | — | — | OPU19 § OPU procedure, "Technique" | `consensus` |

For a drawing (mine, `inferred`): the stimulated ovary at trigger holds a
cluster of fluid-filled follicles, the leading several around 1.6–2.2 cm,
many smaller; the body's version (scene sheet beat 5) holds one of about
2 cm. The number "how many" must be chosen per person (§3: 80–95 % of
measured follicles yield an egg).

## 3. Question 2 — egg retrieval (oocyte pick-up, OPU)

**Verdict.** The procedure is described well as practice; little of it is
measured. A transvaginal ultrasound probe carries a needle guide; a single-
lumen **17- or 18-gauge** needle passes through the vaginal wall into the
nearest follicle "in one movement", and a pump draws the follicular fluid at
a constant **100–200 mmHg** (100–220 mmHg in the technique paragraph); the
follicle is seen to collapse on the screen; as many follicles as possible are
reached through one puncture of the ovary's surface. The fluid runs through
translucent tubing into **pre-warmed tubes held at 37 °C**; in the laboratory
it is poured out and searched for cumulus–oocyte complexes under a
stereomicroscope at 8–60×. A typical retrieval in the UK yielded a median
**9 eggs (IQR 6–13)** (400 135 cycles, 1991–2008, abstract). **How long the
procedure lasts, and how large a COC is as collected, are not given in any
source read** — the cloud's size remains open (§12).

| value | unit | setting | n | method | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- |
| needle: single-lumen 17 or 18 gauge "most commonly used"; thinner needles cause less discomfort; double-lumen needles used for flushing | G | [P] | — | WG review of 190 papers, 108 used | OPU19 § Equipment and consumables, "Needle" | `consensus` |
| 17 G ≈ 1.47 mm outer diameter; 18 G ≈ 1.27 mm | mm | standard needle-gauge table | — | — | — (not in OPU19) | `inferred` (mine, from the gauge standard; not from a source read) |
| suction "a variety of pressures between 100 and 200 mmHg are used"; "no conclusion on the optimal aspiration pressure"; 140 mmHg not associated with oocyte damage in a single study (Kumaran 2015) | mmHg | [P] | — | — | OPU19 § "Suction pump and pressure" | `consensus`; single study `cited` |
| pump "calibrated to 100–220 mmHg … kept constant during the procedure" | mmHg | [P] | — | — | OPU19 § OPU procedure, "Technique" | `consensus` (the two ranges in one document differ at the top: 200 vs 220) |
| sequence: probe against the vaginal fornix so no bowel lies between; needle through the guide, through the vaginal wall "until just below the ovary, then puncture the nearest follicle in one movement"; suction on just before entering; "Collapse of the follicle should be visualized"; needle withdrawn without suction; optional "curetting" (rotating the needle in the emptied follicle) | — | [P] | — | — | OPU19 § "Technique" | `consensus` |
| flushing (rinsing each follicle 3–4 times through a double-lumen needle) — studies "failed to show any benefit" | — | [P] | — | — | OPU19 § "Flushing" | `consensus` / `cited` (Georgiou 2018) |
| collection: "preheated test tubes held in a heating block calibrated at 37°C" | °C | [P] | — | — | OPU19 § "Oocyte recovery" | `consensus` |
| oocytes kept "close to 37°C"; flushing medium, tubes and dishes pre-warmed; medium buffered for air (HEPES/MOPS) or a gassed chamber or oil overlay | °C | [P] | — | — | ESH26 § "Oocyte retrieval and processing"; § Handling of biological material | `consensus` |
| aspirates searched under a stereomicroscope on a heated stage "usually at 8–60× magnification"; light exposure minimised | × | [P] | — | — | ESH26 § "Oocyte retrieval and processing" | `consensus` |
| sedation: conscious sedation usual; general anaesthesia or paracervical block (10 ml 1 % lidocaine at 2 or 4 points) also used; room "darkened lights, music", 21–23 °C described for "verbal anaesthesia" | — | [P] | — | — | OPU19 § "Sedation", Table II | `consensus` |
| oocyte retrieval rate (eggs ÷ follicles measured) expected 80–95 % | % | [P] stimulated cycles | — | — | ESH26 § "Oocyte retrieval and processing"; VIE17 Table II | `consensus` |
| eggs per retrieval: median 9 (IQR 6–13); live-birth rate rose with egg number to ~15, plateau 15–20 | eggs | [R] HFEA, UK 1991–2008 | 400 135 cycles | registry analysis | SUN11 abstract | `cited` (abstract) |
| eggs per retrieval, one ICSI centre: 10.3 ± 6 (ejaculated sperm cycles), 12.0 ± 7 (epididymal), 12.5 ± 7 (testicular) | eggs | [R] Weill Cornell, 1993–2017 | 31 723 / 1 140 / 1 713 cycles | centre data | PAL17 Table 2 | `measured` |
| mature (MII) share at ICSI: benchmark 75–90 % of COCs; ≈ 15–20 % of retrieved eggs immature | % | [P] | — | survey + panel | VIE17 Table II; note 20 §3c (IST) | `consensus` / `cited` |
| OPUs that yield no egg: "usually 1–2%"; 5–20 % of adequately sized dominant follicles yield none | % | [P] | — | — | OPU19 § "End of procedure" | `cited` |
| blood loss: median 72 ml (IQR 8–162) | ml | [HV] 150 consecutive OPUs (Ragni 2009) | 150 | prospective | OPU19 § "Complications and risks" | `cited` |
| complications: 0.17 % of 776 556 cycles (bleeding 0.11 %, infection 0.013 %) | % | [R] EIM | 776 556 | registry | OPU19 § "Complications and risks" | `cited` |
| what the laboratory hopes to see: "well-expanded cumulus-oocyte complexes (COCs)"; "oocyte grade" = share of COCs with expanded cumulus, no objective criteria; cumulus expansion does not always match nuclear maturity | — | [P] | — | expert report | VIE17 § "Effects of ovarian stimulation…", § "Oocytes" | `consensus` |
| maturity cannot be judged at collection in conventional IVF — the cumulus hides it; it is seen only when the cumulus is removed (for ICSI, or at the fertilisation check) | — | [P] | — | — | VIE17 § "Oocytes" | `consensus` |
| duration of the procedure | — | — | — | — | not in OPU19, ESH26 or VIE17 | no source read |
| size of a COC as collected (diameter of the cloud) | — | — | — | — | not in any source read | no source read (§14) |

For a drawing (mine, `inferred`): the needle (≈ 1.3–1.5 mm across) is about
ten times wider than the egg with its zona (135–180 µm, scene sheet beat 5);
the cloud travels with fluid through the needle and tubing into a warm tube;
in the dish, under a low-power microscope, it is found as a gelatinous
cluster — size not sourced.

## 4. Question 3 — sperm on the laboratory path

**Verdict.** Answered as practice, with one laboratory's full protocol as the
drawable example. The sample is produced by masturbation into a sterile
plastic container, preferably in a room near the laboratory, delivered
within 60 min and kept between 20 and 37 °C; preparation should start
within about 30 min. Semen liquefies by itself in **5–20 min** (review).
Two classic separations: **swim-up** (motile sperm swim up out of semen or
a pellet into an overlaid medium, 30–60 min at 37 °C) and **density-
gradient centrifugation** (semen layered on, e.g., 40 % over 80 % gradient,
spun **300 × g for 20 min**, washed 300 × g for 5 min — one protocol; the
review gives 15–30 min). What comes out should be ≥ 90 % progressively
motile (Vienna competence value). For ICSI one sperm is chosen by eye in
viscous PVP (×100 in one centre), its tail crushed against the dish floor
just behind the midpiece, and it is drawn into the injection pipette (§6).
Where no sperm is in the ejaculate, sperm are taken from the epididymis
(needle aspiration, PESA; microsurgical, MESA) or from testicular tissue
(TESE, micro-TESE).

| value | unit | setting | n | method | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- |
| collection into sterile, sperm-toxicity-tested plastic containers; no spermicidal condoms, creams or lubricants; room near the laboratory preferred | — | [P] | — | — | ESH26 § "General andrology procedures" | `consensus` |
| delivered "within 60 min, avoiding extreme temperatures (<20°C and >37°C)"; preparation to start "within 30 min if possible" | min; °C | [P] | — | — | same | `consensus` |
| abstinence: short (≤ 2 days) may give better sperm; frozen back-up sample if collection on the day may be difficult | days | [P] | — | — | same; OPU19 § "Sperm collection" | `consensus` |
| liquefaction "within 5–20 minutes after ejaculation" (PSA, a prostate protease, dissolves the coagulum) | min | [HV] semen | — | review | HEN03 § "Reduction of visco-elasticity of the ejaculate" | `cited` |
| one protocol: semen "liquefied for at least 30 min" before preparation | min | [P] one Japanese clinic | — | protocol | HAT26 § "Preparation of motile sperm", step 1 | `consensus` (as a protocol) |
| aims of preparation: remove seminal plasma, prostaglandins, debris; concentrate progressively motile sperm; select against abnormal forms | — | [P] | — | — | ESH26 § "General andrology procedures" | `consensus` |
| swim-up and discontinuous density-gradient centrifugation "historically the most frequently used and widely accepted" | — | [P] | — | — | same | `consensus` |
| swim-up from a washed pellet: "Typically, the incubation time is 60 minutes"; > 90 % motile in the product, low yield | min; % | [P] | — | review | HEN03 § "Swim-up procedure", Table 1 | `cited` |
| direct swim-up from liquefied semen: 250 µl semen under 500–600 µl medium per tube (Mortimer), 30–60 min at 37 °C, upper 75–80 % of the medium collected | µl; min; °C | [P] | — | review | HEN03 § "Swim-up procedure" | `cited` |
| density gradient: semen on top of the denser medium, "centrifuged for 15–30 minutes"; "highly motile spermatozoa … penetrate the boundary quicker" and gather in the soft pellet | min | [P] | — | review | HEN03 § "Density gradient centrifugation" | `cited` |
| one protocol, step by step: 1.5 ml 80 % under 1.5 ml 40 % gradient; diluted semen layered on; 300 × g 20 min; pellet washed in 2.5 ml, 300 × g 5 min; pellet 0.1–0.15 ml overlaid with 0.2 ml medium; swim-up 20 min at 37 °C, 6 % CO₂; upper 0.1 ml collected; total ≈ 60 min | ml; × g; min | [P] one Japanese clinic | — | protocol | HAT26 § "Preparation of motile sperm", steps 1–11 | `consensus` (as a protocol) |
| same speeds in a second Japanese clinic: Percoll 90 %/45 %, 300 g 20 min, wash 300 g 5 min | × g; min | [P] | — | methods | FUR19 § "Sperm preparation" | `measured` (as a protocol) |
| progressive motility after preparation: competence 90 %, benchmark ≥ 95 % | % | [P] | — | survey + panel | VIE17 Table III | `consensus` |
| sperm recovery ("yield") after preparation: no competence value can be given; gradient recovers more than swim-up | — | [P] | — | — | VIE17 § "Sperm KPIs" | `consensus` |
| numbers in the ejaculate before preparation, one centre (severe oligozoospermia subgroup): 0.2 ± 0.2 × 10⁶/ml, motility 17.8 ± 21.8 % | 10⁶/ml | [R] Weill Cornell | 1 969 cycles | centre data | PAL17 Table 1 | `measured` |
| ICSI sperm handling: placed in ~4 µl PVP (viscous; slows sperm, lets the operator look at each one); "Morphologically normal, motile sperm should be selected" | µl | [P] | — | — | KOC25 § "Dish preparation"; ESH26 § "ICSI procedure" | `consensus` / one centre |
| surgical retrieval: from the epididymis by aspiration (MESA microsurgical, PESA percutaneous) for obstruction; from the testis (TESE, micro-TESE) where sperm production is scant | — | [P] | — | review | PAL17 § "Surgically retrieved spermatozoa" | `cited` |
| testicular sperm in one centre: density 0.3 ± 2.6 × 10⁶/ml, motility 2.9 ± 7 % (fresh) | 10⁶/ml; % | [R] Weill Cornell | 1 158 cycles | centre data | PAL17 Table 3 | `measured` |
| sperm numbers before/after preparation for an ordinary sample (WHO reference values; typical yields) | — | — | — | — | WHO manual 2021 not read | not read (§16) |

For a drawing (mine, `inferred`): the sperm's way on this path is
container → tube → layered liquid in a centrifuge tube → spun → a soft pellet
→ swimming up into clear medium → a drop. The swim-up is the one step in
which the sperm themselves choose the direction (they move upward out of
the pellet); in the gradient the motile ones pass the boundary faster.

## 5. Question 4 — conventional IVF insemination

**Verdict.** The cumulus–oocyte complexes are inseminated **with the cumulus
on**: prepared sperm are added at **0.1–0.5 × 10⁶ progressively motile
sperm per ml** of the drop, and egg and sperm stay together **usually
overnight** (16–20 h); a short co-incubation of **2–4 h** (3 h in one
sibling-oocyte study) is an accepted variant. The cumulus is stripped only
at the fertilisation check 16–17 h later (or after the short co-incubation);
the Mio laboratory's filmed crossings (note 29 §3) stripped it 1 h after
insemination, which is a research protocol, not the routine. Drop volume
and sperm per egg are not fixed by the guideline; the numbers in the
sources read are a concentration (ESHRE), 0.2 vs 0.8 × 10⁶/ml (one RCT,
abstract), "the same amount" in sibling halves (one study, abstract), and
~50 × 10³ per oocyte in the Mio films (note 29 §3). **Whether the egg turns
in routine human IVF — the "dance" — is described in no source read**: in
routine IVF the egg sits in its cloud in the drop overnight, unobserved
(static culture) or filmed by a time-lapse incubator after the cumulus is
gone; the filmed rotation is a mouse dish with the cumulus removed (scene
sheet beat 7, ISH).

| value | unit | setting | n | method | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- |
| "Co-incubation of cumulus oocyte complexes and sperm is usually performed overnight, although a short co-incubation (2–4 h) can be considered following internal validation" | h | [P] | — | — | ESH26 § "Conventional IVF" | `consensus` |
| insemination concentration "Traditionally … between 0.1 and 0.5×10⁶/ml" progressively motile sperm; time of insemination and concentration recorded | 10⁶/ml | [P] | — | — | same | `consensus` |
| insemination time chosen by hours since trigger and/or retrieval, keeping in mind the check 16–17 h later | h | [P] | — | — | ESH26 § "Insemination of oocytes" | `consensus` |
| fertilisation check: for conventional IVF "cumulus cells should be removed" at 16–17 h; zygotes moved to new drops or dishes | h | [P] | — | — | ESH26 § "Scoring for fertilization" | `consensus` |
| standard 0.2 vs high 0.8 × 10⁶/ml; fertilisation 37.4 % (standard IVF) vs 64.3 % (ICSI, sibling eggs); 59.6 % (high-concentration IVF) vs 67.6 % (ICSI) | 10⁶/ml; % | [HT] moderate male infertility, RCT on sibling oocytes | 73 couples | RCT + meta-analysis of 8 RCTs | TOU02 abstract | `cited` (abstract) |
| short (3 h) vs long (16–20 h) insemination on sibling oocytes, same sperm amount; then washed, 5 days in a time-lapse incubator; fertilisation rate and pregnancy per transfer did not differ; more > 2PN after long insemination in some subgroups | h | [HT] | 72 cycles; 421 / 434 oocytes | sibling-oocyte study | NEM25 abstract | `cited` (abstract) |
| ~50 × 10³ sperm per oocyte in a 5 µl drop, cumulus removed 1 h after insemination, 37.0 ± 0.3 °C (research films) | sperm/oocyte; µl | [HT] | — | — | note 29 §3 (MIO12) | `measured` (there) |
| normal fertilisation (2PN + 2PB per COC inseminated): competence ≥ 60 %, benchmark ≥ 75 %; literature ≈ 67 % (53–81 %) | % | [P] | — | survey + panel | VIE17 Table IV; § "Fertilization after (routine) IVF insemination" | `consensus` |
| polyspermy (> 2PN): < 6 %; literature 4–7 %; causes include immature or overmature eggs and "an extremely high concentration of motile spermatozoa" | % | [P] | — | — | VIE17 Table III; same § | `consensus` / `cited` |
| total fertilisation failure in IVF: competence < 5 % of cycles | % | [P] | — | — | VIE17 Table IV | `consensus` |
| pronuclei appear 1.5–2.0 h later after IVF than after ICSI (Nagy 1998; Montag 2001) | h | [HT] | — | — | VIE17 § "Fertilization after (routine) IVF insemination" | `cited` (note 20 §3a: ≈ 1 h; note the different figures) |
| sperm-driven rotation of the egg in routine human IVF | — | — | — | — | not in any source read | no source read |
| when immature/degenerate eggs are co-incubated with sperm, "dozens of sperm" may be seen on the zona (side observation in a protocol) | — | [HT] one clinic | — | protocol troubleshooting | HAT26 § "Performing ASFI", step 19a | `consensus` (as an observation in a protocol; eggs not routine inseminated COCs) |

Arithmetic (mine, `inferred`): at 0.1–0.5 × 10⁶/ml a drop of, say,
100 µl would hold 10 000–50 000 motile sperm — the drop volume here is an
example, **not** a sourced value; the Mio films put ~50 000 into a 5 µl drop, i.e. about
10 × 10⁶/ml (my arithmetic) — twenty times the guideline's upper value, a
research set-up. Against this, scene sheet beat 6 gives "tens, not
thousands" near the egg in a body (no human count at the egg).

## 6. Question 5 — ICSI step by step, and what it means for natural fertilisation

**Verdict.** Answered as practice from a guideline (ESH26), one
centre's detailed method (KOC25, the Palermo group) and two methods
sections (INO17, FUR19). Sequence: the cumulus is removed with
hyaluronidase and gentle pipetting ("denuded"); only mature (MII) eggs are
injected; one motile, normal-looking sperm is chosen in viscous PVP; its
tail is crushed against the dish floor just behind the midpiece; it is drawn
into a glass injection pipette of **≈ 5 µm inner diameter**
(4.7 µm ID / 6.0 µm OD in one method); the egg is held by suction on a
**holding pipette ≈ 120 µm wide**, with the polar body at 12 or 6 o'clock;
the injection pipette pierces the zona at 3 o'clock, pushes a funnel into
the membrane until it breaks (often only after **ooplasm is sucked into the
pipette**), and the sperm — whole, tail included (my reading of the
descriptions, `inferred`) — is expelled into the ooplasm past the centre; the pipette is withdrawn and the funnel should
close. The duration per egg is not given in any source read.

### 6a. The procedure

| value | unit | setting | n | method | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- |
| cumulus removed with hyaluronidase, "concentration and exposure … kept to a minimum"; pipettes of appropriate lumen; "vigorous pipetting should be avoided"; eggs washed afterwards; no fixed time for denudation | — | [P] | — | — | ESH26 § "ICSI procedure" | `consensus` |
| one clinic: 0.05 % hyaluronidase in modified HTF, by pipetting; MII eggs then cultured ≥ 1 h before ICSI | % | [P] | — | methods | INO17 § Methods 3 | `measured` (as a protocol) |
| only mature oocytes injected; MII share at ICSI benchmark 75–90 % of COCs; maturity can be timed "40 ± 1 h post ovulation triggering" | % ; h | [P] | — | — | ESH26; VIE17 Table II, § "Oocytes" | `consensus` |
| work at ×100 on an inverted microscope, anti-vibration table, heated stage held at 34–35 °C (just below 36 °C) in that laboratory; dim light | °C; × | [P] one centre | — | description | KOC25 § "ICSI equipment" | `consensus` (one centre's practice) |
| dish: 60-mm dish; 8 µl central drop (≈ 4 µl PVP with the sperm) ringed by 8 drops of 8 µl, one egg per drop; 4 ml paraffin oil over all | µl; mm | [P] one centre | — | description | KOC25 § "Dish preparation" | same |
| media buffered with HEPES for air; ICSI "performed out of the incubator" | — | [P] | — | — | KOC25 § "Injection medium"; ESH26 § Handling | `consensus` |
| sperm choice: "Morphologically normal, motile sperm should be selected"; PVP's viscosity slows the sperm so each can be examined | — | [P] | — | — | ESH26 § "ICSI procedure"; KOC25 § "Dish preparation" | `consensus` |
| immobilisation: "Tail membrane breakage should be posterior to the midpiece and performed immediately before the injection of each individual oocyte" | — | [P] | — | — | ESH26 § "ICSI procedure" | `consensus` |
| how: "rolling the sperm tail over the bottom of the ICSI dish, typically posterior to the mid-piece, to induce a permanent kink"; said to permeabilise plasma and outer acrosomal membranes, "inducing an instantaneous acrosome reaction", releasing PLCζ | — | [P] | — | description; mechanism cited (refs 82, 83, 13, 86 of KOC25) | KOC25 § "Sperm immobilization" | practice `consensus`; mechanism `cited` (not read) |
| holding pipette: borosilicate, bent ≈ 30° at 1 mm from the tip | ° | [P] | — | — | KOC25 § "ICSI equipment" | `consensus` |
| holding pipette dimensions (one manufacturer's catalogue): outer 120 ± 10 µm, inner 20–30 µm (also 85–105 / 15–25 and 150 ± 10 / 20–30 µm versions) | µm | product specification | — | — | Vitrolife web page "Holding pipettes" | `cited` (manufacturer data) |
| injection pipette, one method: inner 4.7 µm, outer 6.0 µm (Cook) | µm | [P] | — | methods | INO17 § Methods 3 | `measured` (as a protocol) |
| piezo-ICSI pipette, flat tip: outer 6 µm, inner 5.1 µm | µm | [P] | — | methods | FUR19 § "Piezo-ICSI" | `measured` (as a protocol) |
| polar body position: "away from the injection site" (ESH26); "towards the top" so the spindle beneath it is not hit (KOC25); "at twelve or 6 o'clock", needle at 3 o'clock (FUR19) | — | [P] | — | — | ESH26; KOC25 § "Injection details"; FUR19 § "Conventional ICSI" | `consensus` |
| injection: tip focused on the membrane "at the 3 o'clock position"; pipette pushed through the zona, then an "invagination is created into the oolemma"; breach near the centre "indicated by a sudden quivering and a flow of cytoplasmic organelles and spermatozoon moving upwards into the pipette"; sperm "slowly ejected" past the centre toward 9 o'clock, followed by "small suction of the cytoplasm"; excess medium aspirated on withdrawal; the breach should keep "a funnel shape with a sealed vertex" | — | [P] one centre | — | description | KOC25 § "Injection details" | `consensus` (one centre) |
| conventional ICSI: "a single spermatozoon was injected after the first aspirating some ooplasm to break the oolemma" | — | [P] | — | methods | FUR19 § "Conventional ICSI"; FUR19 § Introduction | `measured` (as a protocol) |
| guideline: "Oolemma rupture should be assured prior to sperm injection"; volume of PVP/medium deposited "minimized"; eggs washed after | — | [P] | — | — | ESH26 § "ICSI procedure" | `consensus` |
| if the membrane will not break: sweeping, re-entry, up-and-down motion; "the longer it takes … the harder and more resistant it becomes, turning gummy" | — | [P] one centre | — | description | KOC25 § "Injection details" | `consensus` (one centre) |
| oolemma "stretchability" scored as penetration with aspiration (high) or without (low) | — | [HT] | — | methods | INO17 § Methods 3 | `measured` (method) |
| the whole sperm is injected ("A single sperm is injected"; "the spermatozoon is … ejected forward into the ooplasm"); no step removes the tail | — | [P] | — | — | KOC25 Fig. 1 legend, § "Injection details" | `consensus` (inferred from the description: no source states "tail included" in so many words) |
| first ICSI: an accidental breach of the oolemma during subzonal injection; Palermo et al. 1992 | — | history | — | — | PAL17 § Background; KOC25 § Preface | `cited` |
| ICSI damage rate (eggs damaged or degenerated / injected): competence ≤ 10 %, benchmark ≤ 5 % | % | [P] | — | — | VIE17 Table IV | `consensus` |
| ICSI normal fertilisation (2PN + 2PB / MII injected): competence ≥ 65 %, benchmark ≥ 80 %; literature ≈ 70 % | % | [P] | — | — | VIE17 Table IV; § "Fertilization after insemination by ICSI" | `consensus` / `cited` |
| one centre, 1993–2017: 262 659 MII injected; 75.7 % normal fertilisation, 2.5 % 1PN, 3.8 % 3PN, 14.4 % none | % | [R] Weill Cornell | 31 723 cycles | centre data | PAL17 § "Ejaculated spermatozoa" | `measured` |
| complete fertilisation failure with ICSI: 1–5 % of cycles | % | [P] | — | literature | VIE17 § "Fertilization after insemination by ICSI" | `cited` |
| duration of ICSI per egg | min | — | — | — | not in ESH26, KOC25, INO17, FUR19; ESH26 asks only that the start and end be recorded and the time minimised | no source read |

### 6b. What ICSI means for the events of natural fertilisation

"Skipped" means: the event belongs to the sperm's own passage and the
method places the sperm beyond it. The evidence for each "skipped" row is
the description of the procedure itself (above); for each "occurs" row it is
a measurement in injected human eggs, named.

| natural event (scene sheet beat) | after ICSI | evidence | locator | warrant |
| --- | --- | --- | --- | --- |
| passage through the cumulus (7) | **skipped** — the cumulus is removed by hyaluronidase and pipetting before injection | procedure | ESH26 § "ICSI procedure"; INO17 | `consensus` (definitional) |
| capacitation and acrosome reaction in the female tract or the cloud (6–7) | **replaced** — the tail is crushed; this is said to permeabilise the membranes and give an "instantaneous acrosome reaction"; in rhesus monkey ICSI the acrosome and sperm membrane were reported to persist around the head inside the egg (abstract, not obtained) | one centre's description; animal study | KOC25 § "Sperm immobilization"; SUT96 (wanted) | `cited`; rhesus: [A:rhesus] `cited` (title/record only) |
| binding to the zona and crossing it (7–8) | **skipped** for the sperm — the glass pipette pierces the zona at 3 o'clock; the sperm rides inside it | procedure | KOC25 § "Injection details"; FUR19 | `consensus` (definitional) |
| the space under the zona, the touch of the sperm's head at the microvilli, Izumo–Juno adhesion (9) | **skipped** — the sperm is not set against the membrane; the pipette pushes the membrane inward and breaks it | procedure | KOC25; ESH26 "Oolemma rupture should be assured" | `consensus` (definitional) |
| membrane fusion (joining) (10) | **skipped** — the membrane is ruptured, not fused; the sperm is deposited in the ooplasm with its own membrane. (Contrast: a non-routine Japanese method, ASFI, presses a zona-bound sperm against the membrane for ≥ 10 s and gets entry "without membrane rupture") | procedure; HAT26 as the contrast | KOC25; HAT26 § "Expected outcomes" | `consensus` (definitional); ASFI clinical figures `cited` |
| the egg is touched — by glass | **occurs, differently** — the egg is held by suction on the holding pipette and its membrane is pushed into a funnel by the injection pipette; ooplasm may be sucked up and returned | procedure | KOC25; FUR19 | `consensus` |
| the arrest of a following sperm within 10 s (12; Mio's observation, n = 3) | **does not occur** — there is no second sperm at the zona | single-sperm procedure | — | `inferred` (mine) |
| first calcium rise | the needle itself gives a short (< 2 min) rise that does not activate the egg; also after injecting medium alone | measured in injected human eggs | TES94 abstract (note 29 §5) | `cited` (abstract) |
| calcium oscillations (11) | **occur, after a lag of 4–12 h** — sperm-dependent; either oscillating (as in normal fertilisation) or non-oscillating | same | TES94 abstract | `cited` (abstract) |
| egg activation via the sperm's PLCζ | **occurs** — "Regardless of the insemination method, PLCζ … is released into the ooplasm, triggering the resumption of oocyte meiosis and oocyte activation" | review statement | KOC25 § "Sperm cytosolic factor" | `cited` |
| cortical granule release (12) | **occurs when the egg is activated**: none in unactivated injected eggs, moderate in partly activated, strong in fully activated (1PN / 3PN eggs studied — not normal 2PN zygotes) | human eggs after ICSI, lectin staining, confocal | GHE98 abstract | `cited` (abstract; abnormal or failed eggs only) |
| membrane block (Juno shedding) | in mice, ICSI eggs keep Juno | mouse | note 19 §5 | [A:mouse] `cited` (there) |
| second polar body (13) | **occurs**: median 3.4–3.5 h after injection | time-lapse, ICSI | note 07 §2b (BAY); note 20 §2b (GOM) | `measured` (there) |
| pronuclei (13) | **occur**: median 7.1–8.3 h after injection; ≈ 1–2 h earlier than after IVF | time-lapse | note 20 §2b, §3a; VIE17 | `measured` / `cited` |
| first division (14) | **occurs**: median 25.8–27.0 h after injection | time-lapse | note 20 §2b; note 07 §2b | `measured` (there) |
| timing of implantation (hCG first detectable) | no difference between ICSI, zona manipulations and controls | 68 singleton IVF pregnancies | HSU00 abstract | `cited` (abstract) |

**On the storyboard's statement "ICSI skips the crossing and the touch"
(`first-chapter-storyboard-options.md` §5a, closing list).** For the
**sperm**, it holds: on the routine ICSI path the sperm does not pass the
cloud, does not bind or cross the zona, does not meet the membrane from
outside and does not fuse with it — the procedure as described in ESH26,
KOC25 and FUR19 places it inside the ooplasm (`consensus`, from procedure
descriptions; no source states it as a sentence, so the wording is mine,
`inferred`). It is **incomplete** in three ways: (1) the cloud is removed
*before*, by enzyme and pipette — so beat 7 is replaced by "the cloud taken
away", not merely skipped; (2) the egg *is* crossed and touched — by glass:
held by suction, its zona pierced, its membrane pushed into a funnel and
broken, ooplasm drawn up and returned; (3) the "closing" against other sperm
(beat 12) has no other sperm to close against, while the cortical reaction
itself still follows activation (GHE98, abstract). What still happens in the
egg — activation, calcium waves (later, after 4–12 h; abstract), second polar
body, pronuclei, first division — is measured in injected human eggs.

## 7. Question 6 — culture

**Verdict.** The zygote and embryo live in a **drop of culture medium under
oil** in a plastic dish (or one well of a time-lapse dish), at **37 °C**,
**low oxygen (≈ 5 %)**, CO₂ around 6 % in the protocols read (the guideline
gives no CO₂ or pH figure and says the ideal levels "have been arbitrarily
set"). In **static culture** the dish is taken out for brief microscope
checks at fixed hours — fertilisation 16–17 h, day 2 (44 h), day 3 (68 h),
day 4 (92 h), day 5 (116 h) (note 20 §3b, Istanbul) — about five times in
five days (my count). In a **time-lapse incubator** it is not taken out;
a camera photographs it every **5–15 min** (adjustable to 60) in 3–17 focal
planes under red, amber or orange LED light. Medium: single-step or
sequential — "insufficient evidence" for either. Transfer is mostly at the
**blastocyst stage**: in Europe 2019, 52.8 % of fresh and 79.1 % of frozen
transfers.

| value | unit | setting | n | method | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- |
| "Owing to our current inability to assess the in vivo reproductive tract environment in real time, the ideal levels of these variables have been arbitrarily set" (temperature, pH, osmolality) | — | [P] | — | — | ESH26 § "Embryo culture" (Ng 2018) | `consensus` / `cited` |
| oxygen "∼5%" | % O₂ | [P] | — | — | ESH26 § "Different approaches …" | `consensus` |
| one dataset: "at 37 °C with 5% O2 and 6% CO2", sequential medium | °C; % | [HT] Nantes, ICSI embryos | 704 | data paper | note 20 §2a (GOM) | `measured` (as conditions) |
| sperm swim-up in one protocol: 37 °C, 6 % CO₂ | °C; % | [P] | — | protocol | HAT26 step 10 | `consensus` (protocol) |
| no CO₂ or pH target in the guideline; temperature, gas and pH monitored "ideally continuously, or at least daily" | — | [P] | — | — | ESH26 § "Embryo culture"; note 20 §4 | `consensus` |
| oil overlay "reduces but does not eliminate evaporation" and drift of osmolality, temperature, pH; depends on drop size, dish, oil | — | [P] | — | — | ESH26 § "Different approaches …" | `consensus` |
| single-embryo culture "advisable" for traceability; group culture possible if drop size and number validated | — | [P] | — | — | same | `consensus` |
| media: sequential vs single-step — "insufficient evidence" for either | — | [P] | — | — | same | `consensus` |
| static checks at 17 ± 1 h (fertilisation; 16–17 h in 2025), 44 ± 1, 68 ± 1, 92 ± 2, 116 ± 2 h | h | [P] | — | consensus 2011, kept 2025 | note 20 §3b (IST); VIE17 | `consensus` |
| static assessment "usually requires physical removal of the embryos from the incubator, exposing them to fluctuations in temperature, pH and oxygen levels" | — | [P] | — | — | TL20 § Introduction | `consensus` |
| TL incubators "associated with lower disturbance of culture conditions"; bench-top incubators recover faster than big-box ones | — | [P] | — | — | ESH26 § Results (equipment list) | `consensus` |
| TL systems A–G: images every 5–15 min (one adjustable 15–60, one 5–60), 3–17 focal planes, illumination red (630–635 nm), amber (590 nm) or orange (591 nm) LED; light per embryo < 32 s to ≈ 203 s per day | min; nm; s | [P] 7 commercial systems | 7 | manufacturer data | TL20 Table IV | `cited` (manufacturer data) |
| "an embryo may be subjected to light exposure up to 1500 times" in a TL incubator; total light dose lower than with conventional checks (Li 2014) | — | [P] | — | — | TL20 § "Exposure frequency and duration" | `cited` |
| TL dishes: multiple microwells under one drop, or single wells with separate drops, under mineral oil | — | [P] | — | — | TL20 § "Embryo density" | `consensus` |
| no RCT evidence of a clinical benefit of TL; its two components — "an undisturbed incubation environment and embryo selection through imaging software" — not separated in most studies | — | [P] | — | — | TL20 § "Evidence of a clinical benefit of TLT" | `consensus` |
| ICSI dish: one egg per 8 µl drop under 4 ml oil (injection, not culture) | µl | [P] one centre | — | — | KOC25 § "Dish preparation" | `consensus` (one centre) |
| after injection, all eggs into a TL incubator (one centre) | — | [P] | — | — | KOC25 § "ICSI equipment" | `consensus` (one centre) |
| blastocyst transfer share: fresh IVF+ICSI 52.8 % (stage unknown in 18.4 % of fresh cycles), FET 79.1 % | % | [R] EIM, Europe 2019 | — | registry | EIM19 § "Numbers of embryos transferred and multiple births" | `measured` (registry) |
| fresh blastocyst vs cleavage-stage transfer: LBR 29 % (cleavage) vs 32–42 % (blastocyst) (Cochrane 2016, low-quality evidence) | % | [P] 13 RCTs, 1 630 women | — | meta-analysis | VIE17 § "Fresh cleavage or fresh blastocyst transfer?" | `cited` |
| PGT biopsy: at blastocyst stage, ≈ 5–10 trophectoderm cells removed after laser opening of the zona | cells | [P] | — | — | note 20 §4 (ESH) | `consensus` |

For a drawing (mine, `inferred`): the world of days 1–5 on this path is a
small dome of liquid under a layer of oil, in a dark warm box; in a
time-lapse box a red or amber light flashes every few minutes. The culture
drop's size is not given in the guideline; the only drop volumes met are
the 8 µl ICSI drops (KOC25) and the 5 µl insemination drop of the Mio films
(note 29 §3).

## 8. Question 7 — freezing (vitrification)

**Verdict.** Embryos (and eggs) are now frozen by **vitrification**: the
embryo is held **10–15 min** in an equilibration solution of two
cryoprotectants (ethylene glycol and DMSO), moved briefly into a stronger
solution with sucrose, placed in **≤ 1 µl** on a thin carrier and plunged
into **liquid nitrogen at −196 °C**, cooling at **> 10 000 °C per minute**,
so that the water becomes a glass rather than ice. Expanded blastocysts are
often first collapsed by a laser pulse, needle or repeated pipetting through
the trophectoderm. Warming at 37 °C passes through falling sucrose steps in
10–15 min, or one 1-min step. Blastocyst survival on warming: Vienna
competence ≥ 90 %, benchmark ≥ 99 %; 99.5 % in one series of 3 439 FETs
(cited). Storage time (≤ 1.8 to ≥ 34.8 months) showed no association with
outcome in 58 001 blastocyst transfers (cited). Frozen transfers: 45 % of
UK transfers 2023; almost 43 % of European ART cycles 2023 (provisional);
"between 30% and 40%" of ART children worldwide (review, cited).

| value | unit | setting | n | method | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- |
| vitrification "the more effective method and is recommended" for oocytes, pronuclear and cleavage embryos, blastocysts; slow freezing still the method of choice for ejaculated sperm | — | [P] | — | — | ESH26 § "Cryopreservation" | `consensus` |
| every protocol: "a short exposure to small volumes of highly concentrated solution containing CPAs and a very high rate of cooling/warming (>10,000°C/min)" | °C/min | [P] | — | review | SCI24 § "Vitrification protocols" | `cited` |
| most-used protocol (Kuwayama 2005): carrier "≤1 μL" (Cryotop); 15 % (2.7 M) EG + 15 % (2.1 M) DMSO + 0.5 M sucrose or trehalose; beforehand "10–15 min in the equilibration medium (EG: 1.35 M + DMSO: 1.05 M)" | µl; M; min | [P] | — | review | SCI24 § "Vitrification protocols"; RIE17 § Introduction (same composition, "≤1 µl") | `cited` |
| vitrification plunges the blastocyst "into LN2 at −196°C after a significantly shorter exposure to CPAs (150 min versus 5–15 min)" than slow freezing | °C; min | [P] | — | review | SCI24 § "Efficiency of vitrification protocols" | `cited` |
| warming: multi-step through decreasing osmolality, "time-demanding (10–15 min)"; ultra-fast: plunging into the thawing solution "for 1 min at 37°C before transfer into culture media" | min; °C | [P] | — | review | SCI24 § "Ultra-fast warming method" | `cited` |
| one-step vs multi-step warming, 3 439 FETs: "the same survival rates for the two arms (99.5%)" (Liebermann 2023) | % | [HT] | 3 439 | retrospective | SCI24 § "Ultra-fast warming method" | `cited` |
| artificial shrinkage: needle, repeated micropipetting or laser pulse through the trophectoderm — "immediate collapse of the blastocoelic cavity just before vitrification" | — | [P] | — | review | SCI24 § "Blastocyst shrinkage before vitrification …" | `cited` |
| blastocyst cryosurvival (intact ÷ warmed): competence ≥ 90 %, benchmark ≥ 99 % | % | [P] | — | panel | VIE17 Table IV | `consensus` |
| storage time ≤ 1.8 to ≥ 34.81 months: "no association was found between storage time and clinical outcome" (Cobo 2024) | months | [HT] | 58 001 day-5 blastocyst transfers | retrospective | SCI24 § "Vitrification: neonatal outcomes, safety …" | `cited` |
| stored below −140 °C ("Temperatures should never rise above −140°C"); some EU countries set a legal maximum storage period | °C | [P] | — | — | ESH26 § "Cryopreservation" | `consensus` |
| vitrified donor eggs: survival 90.4 % per warming | % | [HT] one Spanish centre 2007–2013 | 3 610 warmings | retrospective | COB15 abstract | `cited` (abstract) |
| "between 30% and 40%, of children born following ART cycles worldwide result from cryopreservation practices" (Roy 2014; Kupka 2016) | % | [R] | — | review | SCI24 § "Vitrification: neonatal outcomes …" | `cited` |
| FET 45 % of all embryo transfers, UK 2023; FET birth rate 33 % per embryo transferred | % | [R] HFEA, preliminary | 35 202 FET cycles | registry web page | HFEA23 | `cited` |
| FET "almost 43% of treatment cycles", Europe 2023; 401 483 FET cycles | % | [R] EIM, provisional | 1 156 316 cycles | press release | EIM23 | `cited` |
| FET ÷ (FET + ICSI + IVF) = 36.3 %, Europe 2019 | % | [R] EIM | — | registry | EIM19 § "Number of treatment cycles per technique …" | `measured` (registry) |
| share of *births* from frozen transfers in a named registry | — | — | — | — | not in EIM19 main text or the HFEA23 page | no source read |

## 9. Question 8 — transfer

**Verdict.** A thin, soft plastic **catheter** carries the embryo in
**10–20 µl** of medium (guideline; 10–30 µl in the transfer paper), often
bracketed by small air bubbles that show on ultrasound; it is passed through
the cervix under abdominal ultrasound with a full bladder, and the drop is
released in the **upper middle part of the cavity**, the catheter tip
**1.5–2 cm from the fundus** (cited study); afterwards the catheter is
checked for a retained embryo. Transfers lasting **more than 120 s** did
worse (cited). Bed rest brings nothing. **What the embryo does after
release has not been observed**: only the marker air bubble or a contrast
drop is tracked; these move, split and disperse with uterine contractions,
while in "easy" mock transfers the drop stayed high in the cavity for
30–45 min. The first hCG signal came at an embryo age of **7.1 ± 0.28 days
(6.6–7.4)** in a 1992 study (abstract).

| value | unit | setting | n | method | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- |
| "The use of a small volume of medium (10–20 µl) is recommended"; 35–45 µl with "controversial results" | µl | [P] | — | — | ESH26 § "Embryo transfer" | `consensus` |
| "small volume of medium (10–30 µl) is highly recommended"; > 60 µl "may increase the chance of dislocation" into cervix or tubes; < 10 µl with air bubbles worse | µl | [P] | — | review + WG | DAN22 § "Catheter loading" | `consensus` / `cited` |
| loading: air–fluid (medium–air–embryo–air–medium) or fluid-only, neither shown better; "The embryo is within the surface of this bubble and follows the flow of the liquid used as propulsion, usually to the top part of the uterine cavity (floating)" | — | [P] | — | — | DAN22 § "Catheter loading", Fig. 7 | `consensus` |
| catheter: soft (single-step) or rigid outer sheath then soft inner (double-step); soft catheters gave higher pregnancy rates (meta-analysis) | — | [P] | — | — | DAN22 § "Operating room …"; § "The ET procedure" | `consensus` / `cited` |
| transabdominal ultrasound guidance "the gold standard"; full bladder ("urge to urinate") to straighten the cervico-uterine angle | — | [P] | — | — | DAN22 § Introduction; § "A full urinary bladder" | `consensus` |
| ET room "in close proximity to the laboratory"; "preferred temperature of the ET room is 22–23°C" | °C | [P] | — | — | DAN22 § "Operating room, equipment and consumables" | `consensus` |
| place: "The middle upper area gives better results"; inner catheter tip "1.5–2 cm from the fundal endometrium" (Cenksoy 2014); bubble < 10 mm from the fundal surface associated with higher pregnancy rates | cm; mm | [HV] | — | cited studies | DAN22 § "ET technique and procedure" | `cited` |
| duration: "more than 120 s having a negative effect" (Matorras 2004); best results when loading → release was < 44 s (Cetin 2010) | s | [HV] | — | cited studies | DAN22 § "Duration of the ET procedure" | `cited` |
| after: catheter checked; retained embryo re-transferred at once; bed rest "should not be recommended" | — | [P] | — | Cochrane + 2 reviews | DAN22 § "End of procedure and post-procedure care"; ESH26 | `consensus` |
| single embryo transfer: Europe 2019 55.4 % of fresh transfers; UK 2023 88 % of IVF cycles | % | [R] | — | registry | EIM19 Table 4; HFEA23 | `measured` (registry) / `cited` |
| air bubble markers after ET: move, split, disperse — "a rather random movement of the bubbles and possibly the embryos"; no gravity effect on standing; embryos injected 10–20 mm from the fundus | — | [HV] | 88 transfers | abdominal US at 0 and 30 min and on standing | CON07 abstract | `cited` (abstract) |
| active motion of the transfer air bubble in 28.1 % of transfers; endometrial movement from sub-endometrial contraction in 36.4 % | % | [HV] | 121 | transvaginal US-guided ET | WOO97 abstract | `cited` (abstract) |
| mock ET with 20 µl contrast, natural cycle 3 days after ovulation: after 30 min it stayed in place (94), leaked into the cervix (5) or moved into tubes or cornua (11); peristaltic wave frequency 2.24 ± 0.74 before vs 3.06 ± 0.99 after (unit not given in the abstract) | — | [HV] | 112 | US at 0, 15, 30 min | ZHU14 abstract | `cited` (abstract) |
| mock ET with 30 µl contrast: "easy" transfer — stayed in the upper cavity, not dispersed after 45 min; touching the fundus twice relocated it in 6 of 7 (towards cervix 4, into tubes 2) | µl; min | [HV] oocyte donors | 14 | US, digitised, ×5 replay | LES98 abstract | `cited` (abstract) |
| first hCG signal at embryo age 7.1 ± 0.28 days (6.6–7.4), independent of endometrial stage (cycle days 15–19 at transfer) | days | [HV] | 33 pregnancies | serial serum hCG | BER92 abstract | `cited` (abstract) |
| timing of implantation (hCG = 10 mIU/ml) not different after ICSI, assisted hatching, biopsy or no manipulation | — | [HV] | 68 singletons | serial hCG, regression | HSU00 abstract | `cited` (abstract) |
| the embryo's own movement in the cavity after transfer | — | — | — | — | not observed in any source read; only markers | no source |

Arithmetic (mine, `inferred`): if BER92's embryo age is counted from
insemination (the abstract does not define it), the first hCG signal falls
about 2 days after a day-5 transfer and about 4 days after a day-3 transfer.

## 10. Question 9 — numbers that frame the path

**Verdict.** Per egg: **ICSI fertilises about 70 %** of mature eggs
injected (literature; one centre 75.7 % of 262 659); **conventional IVF
about 67 %** of eggs inseminated (literature, 53–81 %). Per fertilised egg:
Vienna competence ≥ 40 %, benchmark ≥ 60 % reach the blastocyst by day 5;
Istanbul 2024 data 47–52 % at full blastocyst by 108 h. Per transfer: USA
2022 (SART), live birth after the first transfer from a retrieval 52.7 %
(< 35), 49.0 % (35–37), 43.9 % (38–40), 34.6 % (41–42), 17.8 % (> 42); UK
2023, per embryo transferred (fresh), 35 % at 18–34 and 5 % at 43–44;
Europe, delivery per transfer 23–28 % (2019 and 2023). Born this way:
**about 10 to 13 million worldwide, 1978–2018** (ICMART estimate,
abstract); 3.27 million in Europe 1997–2023 (provisional); **about 1 in 32**
UK births in 2023; 3.0 % of national births in reporting European countries
2019.

| value | unit | setting | n | method | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- |
| ICSI normal fertilisation: literature average 70 %; CARE (UK) 68.7 % of > 20 000 MII; KPI competence ≥ 65 %, benchmark ≥ 80 % | % of MII injected | [P] | > 20 000 | — | VIE17 § "Fertilization after insemination by ICSI"; Table IV | `cited` / `consensus` |
| ICSI, one centre 1993–2017: 75.7 % normal, 2.5 % 1PN, 3.8 % 3PN, 14.4 % none | % | [R] Weill Cornell | 262 659 MII | centre data | PAL17 § "Ejaculated spermatozoa" | `measured` |
| IVF normal fertilisation ≈ 67 % (53–81 %) of inseminated COCs; total (≥ 2PN) median 76 % (69–87 %) | % | [P] | — | literature | VIE17 § "Fertilization after (routine) IVF insemination" | `cited` |
| blastocyst development (day-5 blastocysts ÷ 2PN): competence ≥ 40 %, benchmark ≥ 60 %; good blastocysts ≥ 30 / ≥ 40 % | % | [P] | — | panel | VIE17 Tables III–IV | `consensus` |
| at full blastocyst by 108 hpi: 47 % (ICSI) / 52 % (IVF) | % | [HT] Care Fertility 2013–2022 | 140 872 2PN | time-lapse | note 20 §3 (IST Table 1) | `cited` |
| "only 5% of oocytes collected eventually result in a live birth" (Lemmen 2016) | % | [R] | — | — | VIE17 § "Oocytes" | `cited` |
| live birth per first embryo transfer (own eggs), USA 2022: < 35: 52.7; 35–37: 49.0; 38–40: 43.9; 41–42: 34.6; > 42: 17.8 | % | [R] SART | 41 784 / 22 963 / 17 439 / 6 096 / 2 864 transfers | registry | SART22 "Live births per intended egg retrieval (first embryo transfer)" | `cited` (registry web page; first transfer may be fresh or frozen) |
| live birth per intended retrieval, all transfers: 53.5 / 39.8 / 25.6 / 13.0 / 4.5 % | % | [R] SART 2022 | 55 968 … 13 136 cycle starts | registry | SART22, same page | `cited` |
| cumulative per new patient: 68.4 / 57.8 / 42.9 / 23.8 / 8.0 % | % | [R] SART 2022 | 41 969 … 5 156 patients | registry | SART22 | `cited` |
| UK 2023, fresh own eggs, per embryo transferred: 35 % (18–34), 5 % (43–44), 25 % overall; frozen 33 % overall | % | [R] HFEA, preliminary | — | registry | HFEA23 | `cited` (other age bands only in figures not read) |
| Europe 2019, delivery per transfer: IVF 25.3 %, ICSI 24.1 %, FET 25.6 %; per aspiration IVF 16.0 %, ICSI 14.5 % | % | [R] EIM | 146 534 IVF, 375 920 ICSI aspirations | registry | EIM19 § "Pregnancies and deliveries after treatment", Table 3 | `measured` (registry) |
| Europe 2023: delivery per transfer IVF 24.4 %, ICSI 23.5 %, FET 27.6 % | % | [R] EIM, provisional | — | press release | EIM23 | `cited` |
| ICSI share of fresh cycles, Europe 2019: 72.7 % | % | [R] EIM | 588 762 fresh | registry | EIM19 § "Number of treatment cycles …" | `measured` (registry) |
| pregnancy loss after IVF + ICSI 19.9 %, after FET 21.5 % (where documented) | % | [R] EIM 2019 | — | registry | EIM19 § "Numbers of embryos transferred …" | `measured` (registry) |
| infants born after ART worldwide 1978–2018: lower 9 829 668, upper 13 019 331 | infants | [R] ICMART | — | statistical estimate | ADA25 abstract | `cited` (abstract; `modelled`) |
| "13–17 million" by 2024 (Chambers, quoted in the press) | infants | — | — | preliminary | seen only in web-search results | not read — do not use |
| Europe 1997–2019: > 2 479 254 infants; 2019: 203 665 infants; ART infants 3.0 % of national births | infants; % | [R] EIM | — | registry | EIM19 Table 2; § Discussion; Table 3 | `measured` (registry) |
| Europe 1997–2023: "over 3.27 million ART infants"; 2023: 247 021 children | infants | [R] EIM, provisional | — | press release | EIM23 | `cited` |
| UK 2023: "About 20,700 babies were born as a result of IVF"; "around 1 in 32 UK births" | babies | [R] HFEA, preliminary | — | registry | HFEA23 | `cited` |
| German IVF-Register (D·I·R) | — | — | — | — | not read | not read (§16) |

## 11. Question 10 — donor eggs, donor sperm, surrogacy: what differs physically

| path | what differs along the path | what is the same | locator | warrant |
| --- | --- | --- | --- | --- |
| donor eggs | stimulation and retrieval (§2–3) happen in the donor's body; the eggs are either used fresh or vitrified and warmed (90.4 % survived per warming, one centre); the person who will carry the pregnancy has her uterus prepared and receives the embryo (§9). In Europe 2019: 34 406 aspirations of donated eggs, 22 932 fresh transfers, 16 122 replacements of frozen donor eggs | fertilisation (IVF or ICSI), culture, transfer | EIM19 § "Pregnancies and deliveries"; COB15 abstract; OS25 has a section on stimulation for donation (not read) | registry `measured`; vitrified eggs `cited` (abstract); the rest `inferred` (mine) |
| donor sperm | no collection on the day: a frozen donor sample (sperm are slow-frozen, ESH26) is thawed and prepared (§4); with insemination (IUI-D) there is no laboratory fertilisation at all — 51 651 IUI-D cycles in Europe 2019, ~820 UK births after donor insemination 2023 | the egg's path, fertilisation, culture, transfer | ESH26 § "Cryopreservation"; EIM19 abstract; HFEA23 | `consensus` / registry `cited`; sequence `inferred` (mine) |
| donor embryos | an embryo created for another couple, vitrified, warmed and transferred (§8–9); SART 2022: 2 525 thaws of donated embryos, 43.0 % live births | warming, transfer | SART22 | `cited` (registry page) |
| surrogacy (gestational carrier) | the embryo is transferred into the carrier's uterus, not the intended mother's; eggs and sperm may come from the intended parents or donors. UK 2023: 233 surrogates (< 1 % of patients) | everything up to transfer | HFEA23 | `cited`; sequence `inferred` (mine) |

## 12. The laboratory path beat by beat, beside the body's path

Beats and the body's version are those of `first-chapter-scene-sheet.md`.
Cells: **same** / **different** / **does not occur** / **not known**, each
with the row reference in this note (§N) or in the notes it points to.
"Before beat 3" collects the steps the body's path has no beat for.

| beat (body's version) | conventional IVF | ICSI |
| --- | --- | --- |
| before 3 — the egg ripens with its follicle; ovulation | **different**: several follicles ripen under stimulation to 16–22 mm; a trigger, then the follicles are emptied by needle ≈ 36 h later, before they would open by themselves; the eggs arrive in warm tubes in their clouds (§2; §3) | **different**: as for IVF (§2; §3) |
| before 3 — semen in the vagina, the gel | **different**: semen collected into a container, liquefies by itself (5–20 min), washed by gradient and/or swim-up (§4) | **different**: as for IVF; or sperm from epididymis or testis (§4) |
| 3 — being carried by the uterus's waves | **does not occur**: the sperm are carried by pipettes and a centrifuge; in swim-up they swim up out of the pellet (§4) | **does not occur** (§4) |
| 4 — ripening (capacitation, hyperactivation, hours in the tube) | **different**: capacitation happens in the culture medium during preparation and co-incubation; its time course in the dish is not given in the sources read (§4; §5) | **different**: no capacitation is waited for; the tail is crushed, which is said to permeabilise the membranes and give an "instantaneous acrosome reaction" (cited; §6a) |
| 5 — the egg in its cloud, carried by the tube | **different**: no tube; the cloud sits still in a drop under oil at 37 °C; its size at collection is not sourced (§3; §5; §7) | **different**: the cloud is stripped off by hyaluronidase and pipetting before injection; the bare egg lies in its own 8 µl drop (§6a) |
| 6 — arrival of a few | **different**: tens of thousands of motile sperm are put into the drop at once (0.1–0.5 × 10⁶/ml; ~50 000 per egg in the Mio films) (§5) | **does not occur**: one sperm is chosen by eye, crushed and drawn into the pipette (§6a) |
| 7 — through the cloud to the zona | **same in kind, different in number**: the cumulus is left on; many sperm enter it; how this looks in routine IVF is not described in the sources read; egg rotation ("the dance") not described for routine human IVF (§5) | **does not occur**: the cloud is already gone (§6b) |
| 8 — through the zona | **same in kind**: sperm cross the zona; the only human timings are from research films with the cumulus removed at 1 h (note 29 §3) (§5) | **does not occur** for the sperm; the zona is pierced by the glass pipette at 3 o'clock (§6a, §6b) |
| 9 — the space under the zona; the touch | **same in kind**; no human timing (note 29 §4) | **does not occur** for the sperm; instead the pipette pushes the membrane into a funnel until it breaks, often with ooplasm sucked into the pipette (§6a, §6b) |
| 10 — joining (fusion), head in, tail | **same in kind**; the 37 min head entry and ~20 min tail are dish values from cIVF (note 29 §4) | **does not occur** as fusion: the whole sperm is deposited in the ooplasm through the breach; the funnel should close behind the pipette (§6a, §6b); the sperm's own membrane and acrosome stay around it for a time (rhesus, cited title/abstract record) |
| 11 — the first pulse (calcium) | **same in kind**; human sperm-induced waves every 10–35 min (abstract; note 29 §5) | **different**: the needle gives a short rise that does not start the egg; sperm-driven changes begin after 4–12 h (abstract; §6b) |
| 12 — the closing | **same in kind**: a following sperm stops within 10 s of the first one's attachment (n = 3; note 29 §4); cortical reaction | **different**: no following sperm to stop (mine); the cortical reaction follows activation (abstract, abnormal eggs only; §6b); in mice the receptor Juno is kept (note 19 §5) |
| 13 — two pronuclei | **same**; cumulus removed at the 16–17 h check (§5); pronuclei ≈ 1–2 h later than after ICSI (§5; note 20 §3a) | **same**: second polar body median 3.4–3.5 h, pronuclei 7.1–8.3 h after injection (note 20 §2b; §6b) |
| 14 — the first division, in the tube | **different place, same event**: in the drop, ≈ 27 h after insemination (note 20 §3); static checks or time-lapse photographs (§7) | **different place, same event**: ≈ 26 h after injection (note 20 §3) (§7) |
| after 14 (later chapters) — days 2–5 in the tube, entry into the uterus | **different**: days 2–5 in the drop; transfer by catheter in 10–20 µl, mostly as a blastocyst; or vitrified, stored, warmed first (§7; §8; §9) | **different**: as for IVF (§7–§9) |

## 13. Corrections to earlier notes and documents

| where | what was said | what the sources read show | locator |
| --- | --- | --- | --- |
| `first-chapter-storyboard-options.md` §5a row "6–9, conventional IVF" | "the cloud stripped an hour later (sheet beat 7)" as part of the IVF path | stripping at 1 h is the Mio research protocol; in routine IVF the cloud stays on overnight (or 2–4 h in short co-incubation) and is stripped at the 16–17 h check | §5 (ESH26 "Conventional IVF", "Scoring for fertilization") |
| same row | "about 50 000 sperm put to one egg (sheet beat 7)" as the IVF figure | the guideline gives a concentration, 0.1–0.5 × 10⁶/ml; the Mio films used ~50 000 in a 5 µl drop (≈ 10 × 10⁶/ml, mine) — a research set-up | §5 |
| same document, closing list and row "6–10, ICSI" | "That ICSI skips the crossing and the touch is my reading" | holds for the sperm; but the cloud is removed beforehand, the egg is pierced and its membrane broken by glass, and ooplasm is aspirated — "skipped" should read "replaced by the pipette" for beats 8–10 | §6b |
| same row "11" | "the waves that the sperm starts begin after a lag of 4–12 hours" | unchanged; still one abstract (TES94); no further human ICSI calcium timing read | §6b |
| scene sheet §0, note 20 §3a | IVF runs "about 1–1.5 h later" than ICSI | VIE17 cites 1.5–2.0 h for pronuclear formation (Nagy 1998; Montag 2001); Istanbul 2024 data ≈ 1 h for t2. The gap depends on the event | §5 |
| scene sheet beat 5 | cloud size: 0.3–0.5 mm (patent) or 3 mm (model) | still unsourced; no measurement of a collected COC was found | §3; Still unanswered |

## 14. Still unanswered

1. **The size of a cumulus–oocyte complex as collected** (diameter, mm) —
   not in OPU19, ESH26, VIE17, IST; a targeted search returned no
   morphometric paper. The cloud remains invented at every scale.
2. **Duration of egg retrieval** (minutes per woman, per follicle) — not in
   OPU19.
3. **Duration of ICSI per egg** — ESH26 asks only that start and end be
   recorded. (A non-routine fusion method takes "∼8 min per oocyte", HAT26.)
4. **What routine IVF looks like in the drop** in the first hours — sperm in
   the cumulus, binding, any turning of the egg. No description found; the
   routine dish is not watched during co-incubation.
5. **Sperm numbers before and after preparation** for an ordinary sample;
   the WHO manual (2021) was not read.
6. **Culture drop volume and CO₂/pH targets** from a guideline — ESH26
   gives none.
7. **Share of births from frozen transfers** in a named registry year —
   only a review's "30–40 %" was read.
8. **The embryo's movement after transfer** — only air bubbles and contrast
   are tracked; no direct observation.
9. **Calcium oscillations after ICSI in normally fertilised (2PN) human eggs
   with full timing** — still only the TES94 abstract.
10. **Whether the cortical reaction after ICSI matches the natural one in
    normal zygotes** — GHE98 studied unfertilised, 1PN and 3PN eggs only.
11. **Age-banded UK and German figures** — HFEA figures 4–5 and the D·I·R
    yearbook not read.

## 15. Cautions

- **Neutral wording.** This note describes procedures and counts; it makes
  no judgement on IVF or ICSI and says nothing about effects on the person
  conceived. Words such as "skipped", "does not occur" and "replaced" in §6b
  and §12 refer to which cell-level events take place in the dish, not to
  any lack or loss for the person.
- **Claims about effects on the person found in the sources read** (listed
  as claims, not facts): none in the papers read for this note. The
  storyboard notes that `../VISION.md` (finding 4) cites lineage passages
  that call ICSI violent; these were not re-read here and remain claims of
  the `psychological` / `biokinetic` registers, standing `claimed`, kept out
  of the laboratory path by `SAFETY-AND-ETHICS.md` §4.
- **Health-outcome literature** (e.g. perinatal outcomes after vitrification
  or ICSI, mentioned in SCI24 and PAL17) was not read and is not
  summarised; nothing in this note may be used to say anything about the
  health or experience of people conceived this way.
- **Practice is local.** Most procedural values are guideline ranges or one
  centre's practice (KOC25 is the Palermo group's own method; INO17, FUR19
  and HAT26 are Japanese clinics). Pipette sizes, drop volumes, heating
  temperatures and timings vary between laboratories.
- **Registry figures differ in denominator**: per aspiration, per transfer,
  per embryo transferred, per intended retrieval, cumulative per patient —
  they cannot be set side by side as "the success rate". Provisional
  figures (EIM 2023, HFEA 2020–2023) may change.
- **The SART "first transfer"** may be fresh or frozen; it is not a
  fresh-transfer figure.
- **Abstract-only figures** (SUN11, TOU02, NEM25, TES94, GHE98, CON07,
  WOO97, ZHU14, LES98, BER92, HSU00, COB15, ADA25, SUT96) are marked `cited`
  and were not checked against the full text.
- The description that the whole sperm, tail included, is injected is
  inferred from the procedure descriptions; no source read says it in
  those words.

## 16. Wanted (not obtainable freely, or not attempted)

| item | why | DOI |
| --- | --- | --- |
| Palermo, Joris, Devroey, Van Steirteghem 1992, *Lancet* — first ICSI pregnancies | original description (abstract read: 47 MII injected, 38 intact, 31 fertilised) | 10.1016/0140-6736(92)92425-f |
| Tesarik, Sousa, Testart 1994 — calcium after ICSI | timing of oscillations; only abstract | 10.1093/oxfordjournals.humrep.a138537 |
| Ghetler et al. 1998 — cortical reaction after ICSI | methods, n, normal zygotes? | 10.1093/molehr/4.3.289 |
| Sutovsky et al. 1996 — rhesus ICSI, membrane and acrosome persistence | what the injected sperm looks like inside the egg | 10.1093/oxfordjournals.humrep.a019473 |
| Tournaye et al. 2002 — IVF vs ICSI RCT | insemination drop volume and sperm per oocyte | 10.1016/s0015-0282(02)03377-0 |
| Nemerovsky et al. 2025 — short vs long insemination | sperm numbers per drop | 10.1111/andr.13781 |
| "Short conventional IVF, big impact" (RBMO 2025) — review of protocols (403 on fetch) | co-incubation variants, cumulus handling | not obtained (RBMO S1472-6483(25)00421-3) |
| Sunkara et al. 2011 — eggs per retrieval | full distribution | 10.1093/humrep/der106 |
| Bergh & Navot 1992 — hCG timing | definition of "embryonic age" | 10.1016/s0015-0282(16)55259-5 |
| Confino et al. 2007; Woolcott & Stanger 1997; Zhu et al. 2014; Lesny et al. 1998; Saravelos et al. 2016 — markers after transfer | the only "after transfer" movement data | 10.1007/s10815-007-9120-2; 10.1093/humrep/12.5.963; 10.1093/humrep/det429; 10.1093/humrep/13.6.1540; 10.1093/humrep/dev343 |
| Adamson et al. 2025 — ICMART births estimate | method behind 9.8–13.0 million | 10.1016/j.fertnstert.2025.02.009 |
| EIM, "ART in Europe, 2020" (Hum Reprod 2025) | later registry year, full | 10.1093/humrep/deaf179 |
| Alpha consensus on cryopreservation KPIs 2012 | cryosurvival benchmarks | 10.1016/j.rbmo.2012.05.006 |
| WHO laboratory manual for semen, 6th ed. 2021 | sperm numbers before/after preparation (free from WHO; large; not attempted) | — |
| German IVF-Register (D·I·R) yearbook | German figures (free from deutsches-ivf-register.de; not attempted) | — |
| HFEA 2023 dataset (figures 4–5) | all UK age bands | — |

