<!-- SPDX-License-Identifier: CC0-1.0 -->

# Primary papers for fetal behaviour, sound, memory, growth, fluid and cord — de Vries, Visser & Prechtl 1982/1985/1988; de Vries & Fong 2006; Lüchinger 2008; Einspieler 2021; Hepper 1996; Gerhardt & Abrams 2000; DiPietro 2006; Papageorghiou 2014 (INTERGROWTH-21st); Brace & Wolf 1989; Georgiadis 2014

Registers: `behavioural` (movement patterns, rates, learning), `physiological` (sound
levels, heart rate, fluid volume), `morphological` (biometry, cord length).
Warrants per datum: `measured` (in the paper named), `cited` (the paper repeats another
study's number; "cited from X"), `inferred` (my reading, arithmetic or conversion, or the
authors' interpretation beyond their data), `modelled` (output of a formula, regression or
fitted curve). **Week numbers are as each paper states them**; the convention is given per
paper. The atlas counts post-fertilisation (PF) weeks; PF ≈ GA − 2 weeks is `inferred`
(none of these papers states the offset). Where I convert, the column says "PF (my
conversion)".

Sections: 1 sources · 2 de Vries, Visser & Prechtl 1982/1985/1988 (the primary movement
list) · 3 de Vries & Fong 2006, Lüchinger 2008, Einspieler 2021 · 4 Hepper 1996 (memory) ·
5 Gerhardt & Abrams 2000 (sound) · 6 DiPietro 2006 (synchrony) · 7 Papageorghiou 2014
(INTERGROWTH-21st) · 8 Brace & Wolf 1989 (amniotic fluid volume) · 9 Georgiadis 2014 (cord
length) · 10 corrections to earlier notes · 11 subjects, consent, ethics · 12 still
unanswered · 13 cautions.

Locators: "pdf p." = page of the PDF file (1 + form feeds in the `pdftotext -layout`
extraction). Journal page numbers are given beside them where the two differ (the de Vries
scans: 1982 pdf p. = journal p. − 300; 1985 pdf p. = journal p. − 98; 1988 pdf p. =
journal p. − 84). Old scans were checked against rendered page images where the text layer
fails (figures and tables named per section).

## 1. Sources read

| id | citation (DOI as printed) | file | how much read |
| --- | --- | --- | --- |
| DV82 | J. I. P. de Vries, G. H. A. Visser, H. F. R. Prechtl, "The emergence of fetal behaviour. I. Qualitative aspects", *Early Human Development* 7 (1982) 301–322. No DOI printed | `devries1982.pdf` (22 pdf pp., scan with OCR layer) | **read in full** (all text, figure captions, references). Fig. 9 (first occurrence per fetus) read from a 300-dpi render of pdf p. 11 (journal p. 311), dot positions converted to weeks + days by pixel measurement (± about 1 day). Figs. 12–15 (position, posture) seen only at text level; the text describes them |
| DV85 | J. I. P. de Vries, G. H. A. Visser, H. F. R. Prechtl, "The emergence of fetal behaviour. II. Quantitative aspects", *Early Human Development* 12 (1985) 99–120. No DOI printed | `devries1985.pdf` (22 pdf pp., scan) | **read in full**. Tables I–V checked against rendered page images (pdf pp. 4, 5, 9, 13 and the text layer for Table V); Figs. 2, 3, 5, 6, 8, 10–12, 14–18 looked at as images (100–220 dpi); weekly medians read from Fig. 3 (startles) only, other figure values taken from the authors' text. Figs. 7, 9, 13, 19 (interval histograms) looked at, not read for values; Figs. 1, 4, 20 (actogram, startle intervals, sucking) not looked at as images (text layer only) |
| DV88 | J. I. P. de Vries, G. H. A. Visser, H. F. R. Prechtl, "The emergence of fetal behaviour. III. Individual differences and consistencies", *Early Human Development* 16 (1988) 85–103. No DOI printed | `devries1988.pdf` (19 pdf pp., scan) | **read in full** (text, Tables I–III, captions). Figs. 1–14 (individual curves, quartile plots) not read for values; one number checked on a rendered image (pdf p. 9) |
| DVF06 | J. I. P. de Vries, B. F. Fong, "Normal fetal motility: an overview", *Ultrasound Obstet Gynecol* 27 (2006) 701–711, DOI: 10.1002/uog.2740 | `devries2006.pdf` (11 pdf pp.) | **main text read in full** (Abstract to Discussion, Tables 1–2); Fig. 2 read from a 200-dpi render; reference list (126 refs) skimmed |
| LUC08 | A. B. Lüchinger, M. Hadders-Algra, C. M. van Kan, J. I. P. de Vries, "Fetal onset of general movements", *Pediatric Research* 63(2) (2008) 191–195. DOI not printed in the PDF (file name 10.1203/pdr.0b013e31815ed03e) | `10.1203@pdr.0b013e31815ed03e.pdf` (5 pdf pp.) | **read in full** incl. Tables 1–3; Fig. 1 read from a 170-dpi render; Figs. 2–3 (scatter plots) not read for values |
| EIN21 | C. Einspieler, D. Prayer, P. B. Marschik, "Fetal movements: the origin of human behaviour", *Developmental Medicine & Child Neurology* (2021), DOI: 10.1111/dmcn.14918 (volume/pages not printed in the PDF) | `einspieler2021.pdf` (7 pdf pp.) | **read in full** incl. Tables 1–2; Fig. 1 read from a 130-dpi render; videos S1–S8 not held; references skimmed |
| HEP96 | P. G. Hepper, "Fetal memory: does it exist? What does it do?", *Acta Paediatrica* Suppl 416 (1996) 16–20. No DOI printed | `hepper1996.pdf` (5 pdf pp.); library text `fetal/hepper-1996-fetal-memory` (added 2026-12-21, `pdftotext` without `-layout`: same pdf pages) | **read in full** (text layer of a scan, legible) |
| GER00 | K. J. Gerhardt, R. M. Abrams, "Fetal exposures to sound and vibroacoustic stimulation", *Journal of Perinatology* 20 (2000) S20–S29. No DOI printed | `gerhardt2000.pdf` (10 pdf pp.) | **read in full**; Figs. 1–5 (plots) not read for values — all numbers from the text |
| DIP06 | J. A. DiPietro, L. E. Caulfield, R. A. Irizarry, P. Chen, M. Merialdi, N. Zavaleta, "Prenatal development of intrafetal and maternal–fetal synchrony", *Behavioral Neuroscience* 120(3) (2006) 687–701, DOI: 10.1037/0735-7044.120.3.687 | `dipietro2006.pdf` (15 pdf pp.) | **text read in full**; Figs. 1–8 (cross-correlation plots) not read for values — numbers from the text; reference list skimmed |
| IG14 | A. T. Papageorghiou, E. O. Ohuma, D. G. Altman, et al. (INTERGROWTH-21st), "International standards for fetal growth based on serial ultrasound measurements: the Fetal Growth Longitudinal Study of the INTERGROWTH-21st Project", *Lancet* 384 (2014) 869–879. DOI not printed in the text layer read | `papageorghiou2014.pdf` (11 pdf pp.) | **read in full** (text, Table 1, Table 2 checked on a 200-dpi render, figure captions); Figs. 2–3 not read for values; the **online appendix with the centile tables is not in the PDF and not held**; references skimmed |
| BW89 | R. A. Brace, E. J. Wolf, "Normal amniotic fluid volume changes throughout pregnancy", *Am J Obstet Gynecol* 161(2) (1989) 382–388. No DOI printed | `brace1989.pdf` (7 pdf pp.; includes the end and start of neighbouring articles) | **read in full**; Figs. 4–6 and methods paragraph checked on 110–220-dpi renders; Figs. 1–3, 7 seen in the text layer only |
| GEO14 | L. Georgiadis, L. Keski-Nisula, M. Harju, S. Räisänen, S. Georgiadis, M.-L. Hannila, S. Heinonen, "Umbilical cord length in singleton gestations: a Finnish population-based retrospective register study", *Placenta* 35 (2014) 275–280, doi:10.1016/j.placenta.2014.02.001 | `georgiadis2014.pdf` (6 pdf pp.) | **read in full**; Table 1 checked against a 200-dpi render; Fig. 1 (5th/95th centiles) not read for values; Tables 2–3 from the text layer (minus signs lost there) |

All files in `<sources>/prenatal/anatomie/`. Text extracted with
`pdftotext -layout`; arithmetic on equations with `python3 -I` scripts in $TMPDIR.

## 2. de Vries, Visser & Prechtl 1982, 1985, 1988 — the primary movement list (DV82, DV85, DV88)

Register `behavioural`. Groningen, the Netherlands. This is the source that PIO10 (note 14),
EV25 (note 06) and Lu 2016 (note 23) all cite for the movement categories and first-seen
dates.

### 2a. Age convention and design (exact)

| item | value | locator | warrant |
| --- | --- | --- | --- |
| age convention | **postmenstrual**: "The duration of gestation was calculated from the first day of the last menstrual period and checked by repeated measurements of crown-rump length. In two cases fetal age was adjusted according to this growth parameter." Summary: "first movements were observed at 7.5 weeks postmenstrual age" | DV82 §Subjects and Method, pdf p. 3 (j. 303); Summary pdf p. 1 | stated |
| CRL check | all individual growth curves within ± 2 SD of the Robinson curve (Robinson & Fleming 1975, cited) | DV82 pdf p. 3 | stated |
| scatter vs dating | onset ranges "may be also due to the scatter of conception in relation to the first day of the last menstrual period. When we plotted the onset of patterns in relation to crown-rump length, the ranges gave an identical picture" | DV82 pdf p. 12 (j. 312) | stated |
| week labels | Fig. 9: "Ages at observations are given in full weeks and days" (so 7+4 is 7 weeks 4 days after LMP). In DV85/DV88 tables, "Week 8" is the weekly session; whether it means 8+0 exactly is not stated | DV82 Fig. 9 caption, pdf p. 11; DV85 Tables I–V | stated / gap |
| women (DV82) | 11 healthy nulliparae, volunteers, selected at first outpatient visit at 7 or 8 weeks; "clean history", uneventful course | DV82 pdf p. 3 | `measured` |
| women (DV85, DV88) | 12 healthy nulliparae = the 11 of DV82 + 1 who had not reached 20 weeks when DV82 was finished. Later complications: pyelitis at 33 wk (1), mild toxaemia after 36 wk (2); all born after 37 wk, appropriately grown; 1 caesarean (cephalo-pelvic disproportion), 1 ventouse; neurological exam normal at 4–6 days, 6 weeks, 1.5 years. 6 male, 6 female (DV88) | DV85 pdf p. 2 (j. 100); DV88 pdf p. 2 (j. 86) | `measured` |
| sessions | 60 min each, recorded on video. DV82 Methods: "weekly from 8 to 15 weeks and then at 16 or 17 and 18 or 19 weeks"; DV82 Summary: "weekly from 7 to 15 weeks and at 16/17 and 18/19 weeks"; DV85/DV88: weekly 7–15 wk and at 17 and 19 wk. DV88 adds GMs at 21, 23, 25 wk (60 min) and 29, 33, 37 wk (60–120 min) | DV82 pdf pp. 1, 3; DV85 pdf p. 2; DV88 pdf p. 2 | stated (the start week differs between DV82's summary and its methods) |
| n at 7 weeks | DV82: JDMs at "7 weeks and a few days in two out of five observations"; DV85 text: "At 7 weeks, JDMs were observed in 2 of the 6 fetuses examined"; DV85 Tables I–II footnote: "Number of observations at 7 weeks is two" | DV82 pdf p. 11; DV85 pdf pp. 4–5 | `measured`; **three different denominators for week 7** |
| time of day | 16.00–18.00 h, woman semi-recumbent on a bed | DV82 pdf p. 3 | stated |
| equipment | linear-array real-time scanner, Searle Model 2300, 3.5 MHz probe, display field 11.4 cm, transducer held by a mechanical holder; mid- or para-sagittal section; spatial-peak temporal-average intensity 0.2 mW/cm²; 0.7 J/cm² per hour | DV82 pdf p. 3 | stated |
| scoring | off-line from video, Hewlett-Packard 7754A event recorder with hand-held push buttons; head, trunk and limbs scored in three separate playbacks, positions in a fourth. Classification built in a pilot of 21 one-hour recordings of 9 fetuses aged 7–20 wk; inter-observer agreement "above 90%" | DV82 pdf pp. 3–4 | stated |
| why stop at 20 weeks | after 20 wk "only parts of the body can be seen" with the equipment then available | DV82 pdf pp. 2–3 | stated |
| other times of day (DV85) | 10 further nulliparae scanned at 08.00, 13.00 and 22.00 h, 1 h at 13 wk and 2 h at 20 wk: GM % "no significant differences" (e.g. 13 wk: 14.5 / 12.5 / 16.0 %) | DV85 pdf p. 18 (j. 116) | `measured` (cited forward to de Vries et al. 1987) |

Conversion used below (`inferred`): PF = GA − 14 days. Because DV82 dated by LMP and
corrected two fetuses by CRL, the true fertilisation age of each fetus is unknown to ± a
few days; the authors' own CRL check is the only control.

### 2b. Master table — the 16 patterns, definitions and first appearance (DV82)

Definitions are condensed from DV82 §Classification of movement patterns, pdf pp. 4–11
(j. 304–311). "First seen" = the earliest and latest first-occurrence dot per pattern in
DV82 **Fig. 9** (pdf p. 11), one dot per fetus, read by pixel measurement from a 300-dpi
render (± about 1 day; my reading, `inferred` from a `measured` figure). n = 11 fetuses
(DV82). The authors: scatter within 2 weeks for patterns that occur 10–30 times per hour,
much wider for rare ones (yawn, stretch), partly because sessions were a week apart
(Concluding remarks (2), pdf p. 21; pdf p. 11). Convention for all rows: GA from LMP,
checked by CRL.

| # | pattern | definition (short, DV82) | first seen, GA w+d, earliest–latest across fetuses | PF (my conversion) | source |
| --- | --- | --- | --- | --- | --- |
| 1 | just discernible movement (JDM) | "slow and small shifting of the fetal contours", 0.5–2 s, usually single; fetus "about 2 cm" | 7+4 – 8+5 (text: "7 weeks and a few days in two out of five observations, the rest follows at 8 weeks"); not seen after 9 wk (DV82) / only at 7 and 8 wk, never in 2 consecutive weeks (DV85) | 5+4 – 6+5 | DV82 pp. 4, 11; Fig. 9; DV85 p. 5 |
| 2 | startle | quick generalised movement "always initiated in the limbs", sometimes spreading to neck and trunk; ≈ 1 s; single or in rapid series | 8+1 – 9+3 | 6+1 – 7+3 | DV82 p. 4; Fig. 9 |
| 3 | general movement (GM) | whole body moves, "no distinctive patterning or sequencing"; slow and small at 8–9 wk, "forceful" at 10–12, after 12 wk variable, 1–4 min, wax and wane, "always graceful" | 8+3 – 9+4 | 6+3 – 7+4 | DV82 pp. 4–5; Fig. 9 |
| 4 | hiccup | "jerky contraction of the diaphragm", < 1 s, often in regular series; starts in the diaphragm (startle starts in the limbs) | 8+5 – 10+2 | 6+5 – 8+2 | DV82 p. 5; Fig. 9 |
| 5 | breathing | paradoxical: diaphragm down, thorax in, abdomen out; each < 1 s; episodic; a large one "may resemble a sigh" | 10+2 – 11+4 (DV85: one fetus already at 9 wk, 6 movements) | 8+2 – 9+4 | DV82 pp. 5–7; Fig. 9; DV85 p. 7 |
| 6 | isolated arm movement | movement of one arm without other parts; any direction; fingers extend with the arm "at least after 12 weeks"; includes twitch (single fast jerk) and clonus (3–4 per s) | 9+2 – 10+4 | 7+2 – 8+4 | DV82 p. 7; Fig. 9 |
| 7 | isolated leg movement | as 6; "Slow leg movements are rarely seen" | 9+2 – 12+2 | 7+2 – 10+2 | DV82 p. 7; Fig. 9 |
| 8 | isolated retroflexion of the head | usually slow, sometimes fast and jerky; held 1 s to > 1 min | 9+3 – 12+2 | 7+3 – 10+2 | DV82 p. 7; Fig. 9 |
| 9 | isolated rotation of the head | slow; midline to one side and back; mostly > 1 s; "never rhythmical"; often with hand–face contact | 9+3 – 12+2 | 7+3 – 10+2 | DV82 pp. 7–9; Fig. 9 |
| 10 | isolated anteflexion of the head | only slow, small, ≈ 1 s; rhythmical together with hand–face contact "when sucking can be observed" | 10+4 – 14+3 | 8+4 – 12+3 | DV82 p. 9; Fig. 9 |
| 11 | jaw movements (jaw opening) | slow or quick, < 1 to 5 s; single wide opening more common to 15 wk, repeated openings more after 15 wk; tongue movements incidental | 10+4 – 12+3 | 8+4 – 10+3 | DV82 p. 9; Fig. 9 |
| 12 | sucking and swallowing | "Rhythmical bursts of regular jaw opening and closing at a rate of about one per second may be followed by swallowing"; swallowing = tongue and/or larynx displacement | 12+4 – 14+4 | 10+4 – 12+4 | DV82 p. 9; Fig. 9 |
| 13 | hand–face contact | hand "slowly touches the face", fingers extend and flex; > 1 s; fingers in mouth "only very rarely" seen | 10+0 – 12+2 | 8+0 – 10+2 | DV82 p. 9; Fig. 9 |
| 14 | stretch | slow: forceful back extension, head retroflexion, arms rotated outward and raised; several seconds; single | 10+2 – 15+2 | 8+2 – 13+2 | DV82 p. 9; Fig. 9 |
| 15 | yawn | "prolonged wide opening of the jaws followed by quick closure", often head retroflexion, sometimes arms raised; non-repetitive | 11+3 – 19+4 | 9+3 – 17+4 | DV82 p. 9; Fig. 9 |
| 16 | rotation of the fetus | around sagittal or transverse axis; backward somersault by a complex GM with alternating, stepping-like leg movements; long-axis turn by legs with hip rotation, or head then trunk; complete change of position "in as little as 2 s" | not in Fig. 9; positional changes counted from 10 wk (Fig. 15) | — | DV82 pp. 9–11, 17 |
| — | twitch / clonus (sub-types of 6, 7, 8) | clonus "only occurs after 14 weeks and is rare even then" (DV82). DV85 Table IV totals over 12 fetuses: arm twitches 1 (10 wk), 2 (11), 19 (12), 22 (13), 29 (14), 61 (15), 53 (17), 63 (19); arm cloni first at 13 wk (1); leg twitches 1 at 11 wk, then 5, 3, 1, 11, 22, 12; leg cloni 1 at 13 and 1 at 17 wk; head-retroflexion twitches from 12 wk (9), cloni from 17 wk | twitches from 10 wk, cloni from 13 wk (DV85 Table IV) | 8 / 11 | DV82 p. 7; DV85 Table IV, pdf p. 13 (j. 111), checked on image |
| — | eye movements | "observed incidentally from 18 to 20 weeks"; not studied | 18–20 wk | 16–18 | DV82 p. 11 |

DV82 also states (Summary; Concluding remarks): all 16 patterns seen by 15 weeks; "no major
changes between 8 and 20 weeks in the appearance of the different movements"; every pattern
except JDM is also seen after birth. Note: DV85's text says leg twitches were seen "from 12
weeks onwards", its Table IV has one at 11 weeks.

Sequence in DV82 Fig. 9 (rank order of first appearance): JDM → startle → GM → hiccup →
isolated arm → isolated leg → head retroflexion → head rotation → hand–face contact →
breathing → jaw opening → stretch → head anteflexion → yawn → sucking + swallowing. "all
fetuses follow a specific sequence or developmental profile" (DV82 p. 11).

### 2c. Rates by week (DV85, n = 12 fetuses, 60-min sessions, 16.00–18.00 h; `measured`)

Values are from DV85's text and tables. Where a figure is the only source I say so.

| pattern | how expressed | course by week (GA) | locator |
| --- | --- | --- | --- |
| JDM | incidence | 7 wk: 2 fetuses, 18 and 29 s per hour; 8 wk: all fetuses moved, JDMs in 8, median incidence 28 (range 0–77) | DV85 p. 5 (j. 103) |
| GM | % of recording time | median 2 % at 8 wk → 12.5 % at 10 wk; plateau 11.5–15.5 % (individual range 6–24 %) from 10 to 19 wk; never below 6 % from 10 wk. Bursts (GMs < 10 s apart) median 1–2 min from 9 wk; longest burst 4 min 13 s (15 wk). DV88: 9 % (range 5–16) at 21 wk, 7 % (3–12) at 29 wk, 4 % (3–10) at 37 wk | DV85 p. 5, Fig. 2, Discussion p. 18; DV88 p. 9 (j. 93), checked on image |
| startle | per hour | decrease "gradually from 9 weeks onwards" but present in every session to 20 wk; stabilises around median 14/h from 14 to 19 wk. Medians read off Fig. 3 (my reading, ± 2/h): 8 wk ≈ 2, 9 ≈ 42, 10 ≈ 30, 11 ≈ 32, 12 ≈ 21, 13 ≈ 16, 14 ≈ 14, 15 ≈ 27, 17 ≈ 14, 19 ≈ 12; individual values up to ≈ 120/h (12 wk). No preferred interval | DV85 pp. 6–8, Fig. 3 (pdf p. 6), Discussion p. 18 |
| startle–GM relation | counts | in 6 fetuses, 8–19 wk: 807 startles within 10 s before a GM onset, 864 within 10 s after a GM, 539 during GMs: "no special relationship between the occurrence of startles and general movements" | DV85 pp. 17–18 (j. 115–116) |
| hiccup | per hour; % time | one fetus at 8 wk (burst range 0–21 s); present in all fetuses 10–17 wk and in all but one at 19 wk; median "about 100 occurrences per hour" 11–17 wk, slight decrease after 13 wk; up to 20 % of time; preferred interval 1–3 s at all ages (= 15–60/min, DV85 Discussion); longest burst median 12–101 s by week (Table III), longest episode 6 min 16 s (17 wk) | DV85 p. 10 (j. 108), Table III (p. 9), Fig. 9–10, Discussion p. 20 |
| breathing | per hour; % time | 9 wk: one fetus, 6 movements; from 13 wk in all 12, 15–194/h; 19 wk range 56–586, median 208/h; % time median 2 % (10 wk) → 6 % (19 wk); longest burst median ≈ 30 s (26–50 s, 11–19 wk), longest 4 min 28 s (17 wk); interval 2–3 s at 10–11 wk → < 1 s after 15 wk; never below 15/h from 13 wk | DV85 pp. 7–9, Table III, Fig. 5–7; Discussion p. 18 |
| isolated arm movement | per hour | rises gradually 8–19 wk, then plateau; occur in bursts with intervals < 1 s; never below 10/h from 13 wk; ranked 4th in incidence at every week 8–19 (DV88 Table I) | DV85 pp. 10–13, Fig. 11, 13; DV88 p. 10 |
| isolated leg movement | per hour | "practically no increase", decrease after 15 wk; not always present before 20 wk — "not due to inadequate visualisation" | DV85 p. 13, Fig. 12 |
| hand–face contact | per hour | "rather common and clearly visible from 12 weeks onwards"; increase, plateau, then decrease (trend group 3) | DV85 p. 14, Fig. 14; Discussion |
| head retroflexion | per hour | most frequent head movement; declines after 12 wk; never below 5/h from 13 wk; twitches from 12 wk, cloni at 17 and 19 wk | DV85 p. 14, Fig. 15 |
| head rotation | per hour | "increases steadily through 19 weeks"; rotation twitches only at 19 wk; no cloni | DV85 p. 14, Fig. 16 |
| head anteflexion | per hour | very low, no trend, seen in all 12 fetuses | DV85 p. 14, Fig. 17 |
| jaw opening | per hour | rapid increase 11–13 wk; ≈ 30/h for 2 weeks; then to median 68/h (19 wk); at 11 wk isolated events, later repeated with 0–2 s intervals | DV85 p. 16 (j. 114), Fig. 18–19 |
| sucking + swallowing | per hour | "increased very slowly"; "At no age did all fetuses make these movements"; when present, at a regular interval | DV85 p. 16, Fig. 20; Discussion p. 20 |
| stretch, yawn | total number in 12 fetuses per week (Table V) | stretches: 0, 0, 4, 4, 1, 3, 9, 2, 1, 0 at 8, 9, 10, 11, 12, 13, 14, 15, 17, 19 wk; yawns: 0, 0, 0, 2, 1, 3, 5, 4, 1, 2 at the same weeks. One fetus never stretched, another never yawned | DV85 Table V, pdf p. 18 |

**Quiescence (DV85 Tables I–II, pdf pp. 4–5, checked on images).** Longest period with no
movement at all, median (range) in s: 8 wk 260 (108–780), 9 wk 226 (125–298), 10 wk 292
(225–447), 11 wk 298 (159–544), 12 wk 380 (167–715), 13 wk 206 (127–399), 14 wk 144
(68–368), 15 wk 121 (62–446), 17 wk 144 (48–328), 19 wk 127 (77–306); 7 wk range 417–1468
(two observations). Longest pause between GMs: median ≈ 5 min; single longest 15 min 39 s at
8 wk. Authors' rule: up to 19 weeks quiescence "should last no longer than about 13 min"
(DV85 Discussion, pdf p. 20, with Jorgenson 1984 and van Dongen & Goudie 1980, `cited`).
As printed, Table II week 9 gives median 250 s with range 284–334 s — the median lies
outside its range; a print error, not resolvable here.

Longest GM burst, median (range) s (Table II): 8 wk 12 (1–42), 9 wk 61 (24–97), 10 wk 96
(55–139), 11 wk 111 (78–192), 12 wk 76 (57–174), 13 wk 90 (53–120), 14 wk 106 (69–167), 15
wk 106 (85–253), 17 wk 68 (48–139), 19 wk 78 (44–142).

Five developmental trend groups (DV85 Discussion, pdf p. 18): (1) persistent increase —
breathing, head rotation, jaw opening, sucking and swallowing, arm twitch, arm clonus, leg
twitch; (2) increase to a plateau — GM, isolated arm; (3) increase, plateau, decrease —
hiccup, hand–face contact, head retroflexion, retroflexion twitch; (4) decrease soon after
onset — startle; (5) no visible trend — isolated leg, head anteflexion, yawn, stretch, leg
clonus.

Authors' interpretive claims (`inferred` by them): the fall of startles and hiccups toward
20 weeks "gives the false impression that the fetus moves in a more coordinated fashion";
"It is, however, not the movements which change but just their incidence" (DV85 p. 18; DV88
p. 17). Fetal movements in the intact fetus "are generated endogenously" (DV85
Introduction, p. 2).

### 2d. Temporal organisation and position (DV82)

- Periodicity: at 8 wk GMs scattered irregularly; in following weeks grouped in bursts of
  several minutes; after 14 wk bursts replaced by "much longer epochs of fluctuating
  activity". Periods without GMs or other gross movements usually ≈ 5 min, up to 14 min
  (DV82 p. 12, Fig. 10–11). `measured`.
- Posture: supine exceeds all other postures 11–15 wk, equal to lateral at 16–17 wk, falls
  "remarkably" at 18–19 wk; lateral the reverse (DV82 pp. 16–17, Fig. 14). Horizontal
  orientation preferred at 8–9 wk, minimum at 13 wk; upright rises to 14 wk. "No
  intra-individual preference position, stable over time" (pp. 16–17).
- Orientation in the uterus: transverse decreases and longitudinal increases 12–20 wk;
  diagonal more frequent 11–17 wk (p. 13).
- Positional changes per hour rise from 10 wk, peak at 13–15 wk, decline after; the authors
  relate the decline to space in the uterus, not to less motor activity (DV82 p. 17, Fig.
  15; individual values up to ≈ 20 per hour read from the figure). `measured`; the cause is
  `inferred` by them.
- Early fetuses lie "on the bottom of the amniotic sac until the age of 10–11 weeks"
  (Concluding remarks (4), p. 21).
- Gravity: "The reduced effect of the force of gravity in utero makes many movements more
  fluent and elegant than after birth" (p. 20). `inferred` by them.

### 2e. Comparison with exteriorised fetuses and neural substrate (DV82 Discussion, `cited`)

Ages in this paragraph are DV82's (postmenstrual), comparing their spontaneous movements
with responses elicited in aborted fetuses by Hooker and Humphrey (`cited`): first
responses (contralateral neck flexion to perioral touch) at 7.5 wk = their JDM age; trunk
and arms involved at 8.5 wk = GM onset; limb movement to hand/foot stimulation 10.5–11 wk,
about 1 week later than spontaneous isolated limb movements; elicited head retroflexion 9.5
wk = spontaneous; jaw opening elicited 8.5–9 wk vs spontaneous 10.5–11 wk; swallowing (Hooker)
12.5 wk "coincides exactly". The authors read this as evidence "against the opinion that
reflexes occur ontogenetically earlier than the homologous spontaneous movements" (pp.
19–20). Substrate (`cited` from Okado): synapse formation in the cervical cord from 8 wk;
lateral motor column synapses 1.4 → 10 per 200 µm² from 8 to 9 wk, matching the onset of
arm movements and hiccups; diaphragm formed by 8 wk, complete by 10 wk (p. 20). The
authors warn against reading movements after a tap on the abdomen as "elicited": the
spontaneous base rate is too high (p. 19).

### 2f. Individual differences (DV88, n = 12; `measured`)

- Total activity (sum of all movement durations, non-GM movements counted as 1 s each):
  plateau after 11 wk, median 21–30 % of recording time; never below 14 % after 11 wk; the
  most active fetus usually about twice the least active (DV88 p. 4, Fig. 1). Group range
  12–19 wk 17–42 %; an individual fetus's range was on median 55 % of the group range
  (25–91 %).
- Two fetuses lay outside a homogeneous population by sum of ranks 12–19 wk: fetus 4
  consistently high (summed rank ≥ 63, P = 0.002), fetus 12 consistently low (≤ 9, P =
  0.003). For GMs alone: P = 0.009 and 0.006 (pp. 5–6). Both were neurologically normal at
  birth and at 1.5 years (p. 17).
- Their difference "almost disappeared during the second trimester but reoccured near term"
  (p. 6, Figs. 4–5); over 21–37 wk neither kept its extreme rank (p. 8).
- First vs second half: fetuses 4 and 7 consistently active, 2 and 6 moderate, 8, 9 and 10
  inactive; no consistency for the other five. Correlation of GM duration 12–19 wk with
  21–37 wk: r = 0.54, 0.05 < P < 0.10, not significant (p. 8, Fig. 8).
- Week-to-week rank stability (GMs): 3 fetuses stable, 6 moderately stable, 3 large
  fluctuations (p. 8).
- Other patterns: no consistent individual differences; fetus 4 had more startles, fetus 12
  more head retroflexions; most fetuses had runs of several weeks within one quartile (p. 9).
- Rank order of patterns by incidence is "strictly age dependent" and the same in all
  fetuses; GM highest at every week; hiccups and startles fall, breathing, jaw opening,
  sucking/swallowing and head rotation rise; isolated arm movements 4th at every week (Table
  I, pdf p. 12; text p. 10). Confirmed in 7 more fetuses at 13 wk and 10 at 20–22 wk (p. 17,
  `cited` forward).
- Sex: "no differences between female and male fetuses in any of the movement patterns" (6
  vs 6; p. 14).
- Authors on causes (`inferred`/`cited`): differences might be endogenous or maternal;
  cited reports of fetal hyperkinesia with extreme maternal fear (Sontag & Wallace 1934;
  Ianniruberto & Tajani 1981) and a positive correlation of maternal state anxiety with GM
  incidence in the third trimester (van den Bergh et al. 1985, abstract) (p. 17). On
  continuity after birth: "There are women who report that a 'quiet' fetus is also a quite
  [sic] infant but there are, to date, no scientific data to support this" (p. 16).
- Diurnal rhythm: the authors cite fetal diurnal variation in movement, absent in the first
  weeks after birth, and its abolition by maternal triamcinolone (Arduini 1986) as pointing
  to maternal circadian influence (p. 16, `cited`).

### 2g. Row-by-row comparison with note 14 (PIO10) and Lu 2016 (note 23 §6)

All three count GA from LMP (DV82 and PIO10 state it; LU does not define it). PIO10
attributes "8–9 weeks" GM onset to de Vries et al.

| pattern | DV82/DV85 (this note) | note 14 (PIO10) | LU (11–14 wk, 10 min, n = 50) | verdict |
| --- | --- | --- | --- | --- |
| first movement | JDM 7+4 – 8+5; GM 8+3 – 9+4 | GMs 7–8 wk, "about 1 week earlier" than de Vries's 8–9 | — | **agreement on the date pairs**; PIO10's "7–8" matches DV82's JDMs (which DV82 does not call GMs). The disagreement is about naming, not dating (`inferred`) |
| GM course | 2 % (8 wk) → 12.5 % (10 wk), plateau 11.5–15.5 % to 19 wk; 9 % (21), 7 % (29), 4 % (37) | peak 10–11, decline to 15, then steady | rises 11–14 wk (r = 0.36) | **disagreement**: DV85 has a plateau from 10 wk, not a peak and decline. LU's rise sits within DV85's week-to-week fluctuation (`inferred`) |
| startle onset and course | onset 8+1 – 9+3; median peak ≈ 42/h at 9 wk, ≈ 14/h from 14 wk | most conspicuous at 8–9 wk; rise 10–13, peak 13 | 84 %, median 5 per 10 min (≈ 30/h if uniform, `inferred`) | onset agrees; **peak week disagrees** (DV85 9 wk vs PIO10 13 wk); LU's level fits DV85's 11–12 wk medians (21–32/h) |
| startle → GM coupling | "no special relationship" (807 before, 864 after, 539 during; 6 fetuses) | up to 13 wk each GM preceded within 1–2 s by a startle; startles as pacemakers | not tested | **direct disagreement**. DV85 counted a 10-s window; PIO10's 1–2 s claim is not tested by DV85's numbers as printed (`inferred`) |
| hiccup | onset 8+5 – 10+2; present in all fetuses 10–17 wk; median ≈ 100/h 11–17 wk; 1–3 s interval | starts 9 wk, conspicuous to 12, peak 11; up to 60/min | 22 % of fetuses, max 2 per 10 min | DV85 and PIO10 agree on onset and early abundance (DV85 keeps it high to 17 wk); **LU disagrees strongly** with both (low incidence) |
| breathing | onset 10+2 – 11+4 (one at 9 wk); all fetuses from 13 wk; interval 2–3 s → < 1 s after 15 wk | sporadic from 10, rise 11–12; breath interval ≈ 2 s to 13 wk, ≈ 0.8 s later | 36 % | agreement DV/PIO10 on onset and on interval shortening |
| isolated limb / localized movements | arm 9+2 – 10+4; leg 9+2 – 12+2; GM ranked first at every week 8–19 (DV88 Table I) | localized ≈ 10 wk, rare to 12, outnumber GMs from 13–14 | arm 68 %, leg 20 %; GM ≫ isolated arm | DV onset about 1 week earlier than PIO10. DV88 and LU both keep GMs on top; PIO10's crossover is not seen. Note DV88 ranks GM by % time against others by count per hour, so "rank" mixes units (`inferred` caution) |
| twitch, clonus | arm twitch from 10 wk, sharp rise at 12 and 15 wk; clonus from 13–14 wk, rare | twitches 10–12 infrequent, sharp rise 13–15; ankle clonus 16–18 | — | agreement on twitches; clonus seen ≈ 3 weeks earlier by DV |
| hand–face contact | onset 10+0 – 12+2; "common and clearly visible from 12 weeks" | frequent from ≈ 12 wk | — | agreement |
| head retroflexion, rotation, anteflexion | onset 9+3, 9+3, 10+4 (earliest) | not in note 14's table | retroflexion 10 %, anteflexion 14 % | LU fills these from DV85's categories |
| jaw opening | onset 10+4 – 12+3; ≈ 30/h at 13–15 wk, 68/h at 19 | mouth opening in swallowing sequences from 11–12 | 18 % | broadly compatible |
| sucking + swallowing | onset 12+4 – 14+4; not all fetuses at any age to 19 wk | first 11–12 wk; PIO10 cites de Vries for 11; not every fetus before 15–16 | — | **PIO10's "de Vries 11 weeks" is not in DV82**: earliest dot 12+4 (Hooker 12.5 wk, cited by DV82). Agreement that not all fetuses swallow early |
| yawn | onset 11+3 – 19+4; Table V: 2 yawns at 11 wk, 1 at 12, 3 at 13 (12 fetuses) | not before 15 wk | none listed | **disagreement**: DV saw yawns from 11+3; PIO10 not before 15 |
| stretch | onset 10+2 – 15+2 | spine stretches "important from the start" | 40 % | agreement |
| rotation / position change | changes peak 13–15 wk, decline after (space) | complete turning round to ≈ 20 wk, rarer after | — | broad agreement on decline; peak week differs (DV 13–15 vs PIO10 ≈ 16–20 by her figures) |
| eye movements | incidental 18–20 wk | occasionally 16–18 | — | PIO10 ≈ 2 weeks earlier; DV did not look for them |
| rest / quiescence | longest total rest median 2–6 min, max ≈ 13 min to 19 wk | rest–activity cycles "a few minutes and seconds" | — | agreement |

EV25's list (note 06, "First appearance of foetal behaviour (deVries 1982; DiPietro 2008)")
reads as DV82's earliest dots written as ordinal weeks: "barely noticeable movement 7th
week" (DV82 7+4), "startled twitching 8th" (8+1), "hiccups 9th" (8+5), "isolated arm and leg
movements 9th" (9+2), "breathing 10th" (10+2), "hand–face contact 10th" (10+0), "yawning
11th" (11+3), "sucking and swallowing 12th" (12+4). An ordinal "7th week" strictly means
6+0–6+6; DV82's 7+4 lies in the 8th week. EV25's ordinal wording therefore shifts every
date about one week early, on top of the 2-week LMP/PF question (`inferred`). EV25 gives
"finger movement 12th", "burrowing movements 14th", "eye movements 16th" — none of these is
a DV82 category or date.

## 3. The earliest movements revisited — de Vries & Fong 2006 (DVF06), Lüchinger et al. 2008 (LUC08), Einspieler et al. 2021 (EIN21)

Register `behavioural`.

### 3a. de Vries & Fong 2006 — review of 109 papers (DVF06)

Design: PubMed/Medline search from 1970, human studies with real-time sonography; 109
articles, 9,862 fetuses; classified by aim (emergence 28, development 44, continuity 5,
relationship 32) and method (Abstract; Table 1, pdf p. 3). Only 17 studies at ≤ 20 weeks;
91 at > 20 weeks (Table 1). Age convention: "Gestational age (weeks)" in Fig. 2, not
defined in the text; the authors' own primary data are postmenstrual (DV82).

What it adds or revises:

| item | DVF06 | locator | warrant |
| --- | --- | --- | --- |
| first movement renamed | "sideways bending of the head and/or rump which emerges at 7 weeks and disappears a week later ... performed identically with small amplitude and low speed every 2 min" | Discussion, Neuromuscular development, pdf p. 7 | `cited` (DV82, van Dongen & Goudie 1980, Ianniruberto & Tajani 1981) re-described; "every 2 min" has no locator to a data source in the text |
| earliest emergence, three groups | movement "at one or two poles of the fetus (head or rump) as small slow displacements ... between 7 and 8 weeks and disappearing thereafter" | Results, Emergence, pdf p. 3 | `cited` |
| **Fig. 2 (emergence bars, "data from de Vries et al. 1982" + de Elejalde 1985 for eyes)** | bars start (read from a 200-dpi render; whole weeks): sideways bending 7–8; GM 8; startle 8; hiccup 9; isolated arm 9; isolated leg 9; **suck and swallow 9**; breathing 10; stretch 10; hand–face contact 10; jaw opening 10; head retroflexion 10; head rotation 10; head anteflexion 10; yawning 11; eye movement 14 | Fig. 2, pdf p. 4 | `cited`, my reading of bar starts. **Disagrees with DV82 Fig. 9 for suck and swallow (DV82 earliest 12+4) and puts head retroflexion/rotation at 10 where DV82 has 9+3.** The bars appear to round to the earliest whole week; no rounding rule stated |
| what is generated where | sideways bending "probably initiated via circuits of nerve activity at the spinal level, as supported by investigations on the earliest forms of motility in chick embryos"; the patterns that follow at 8–14 wk "hypothesized to originate supraspinally" | pdf p. 7 | `inferred` (by analogy from mouse, chick; stated as probable/hypothesis) |
| startle vs hiccup | startles begin in the extremities, hiccups in the diaphragm; other parts move passively | pdf p. 4 | `cited` (DV82) |
| quality | all SMPs "performed strikingly similarly throughout gestation"; exceptions startles, hiccups, twitches, cloni | pdf p. 4 | `cited` |
| rank order | GM first at every age; second: startles 8–9 wk, hiccups 10–13 wk, breathing 14–19 wk (16.00–18.00 h) | Development, pdf p. 5 | `cited` (DV88) |
| GM incidence later | Roodenburg: 24 % (5–47 %) at 20 wk vs de Vries 1987: 10 % (5–21 %); difference from smoothing (1 s vs 5 s interburst); unsmoothed: 16 % at 24–26 wk falling to 8–10 % near term (Ten Hof) | pdf p. 5 | `cited` |
| breathing interval | 2–3 s at 12 wk, 0–1 s at 19 wk, 1–1.3 s after 30 wk | pdf p. 5 | `cited` (DV85; Trudinger 1980) |
| rest | longest inactivity before 20 wk 13 min; near term 45 min; state 1F median 20 min, longest 45 min, 1 % exceed 45 min, up to 75 min | Abstract; pdf p. 5 | `cited` |
| behavioural states | first reported at 38 wk (Nijhuis 1982), then 36 wk; coincidence of state variables develops gradually from 28 wk to term (Arduini 1986); four states recur "Every 90 min" | pdf pp. 4–5 | `cited` |
| diurnal rhythm | breathing and GMs from "as early as 20 weeks" (de Vries 1987); GM diurnal rhythm "inverse to maternal adrenal hormonal activity" | pdf pp. 4, 7 | `cited` |
| maternal meals | more fetal breathing in the 2nd hour after a meal, from 30 wk, later seen from 20 wk | pdf p. 4 | `cited` |
| eyelid opening | "appear from 26 weeks" (de Elejalde 1985); eye movements from 14 wk (same source) | pdf p. 4 | `cited` |
| what the mother feels | when trunk and limbs moved, the mother felt 82 %; limbs only 56 %; movements > 3 s felt 83.9 %, 1–3 s 64.9 %, < 1 s 51.1 % | Relationship, pdf p. 6 | `cited` (refs 104, 108) |
| movement and heart rate | FHR accelerations with trunk ± limb movements 71 %, arm/leg 18 %, breathing or contractions 7 %, unseen 4 % | pdf p. 6 | `cited` (ref. 105) |
| laterality | more right thumb-sucking from 15 wk, more right arm movements from 10 wk (Hepper 1991, 1998); the thumb-sucking study examined one burst in about 15 min | pdf pp. 4, 7 | `cited`, with the authors' caution |
| sex | de Vries: none; another group: more mouth movements in females (Hepper 1997) — "Conflicting reports" | pdf p. 5 | `cited` |
| continuity after birth | GM rates at 38 and 40 wk continue to 2 and 4 weeks postpartum; state prevalences the same before and after birth, transitions shorter after | pdf p. 5 | `cited` |
| clinical proposal | routine check of GMs; observation 15 min < 20 wk, 30 min at 20–30 wk, 60 min > 30 wk; "normal" > 3 SMPs and > 3 GMs with varying speed, amplitude, body parts | Table 2, pdf p. 8 | proposal |

### 3b. Lüchinger et al. 2008 — transvaginal onset of GMs, IVF pregnancies (LUC08)

| item | value | locator | warrant |
| --- | --- | --- | --- |
| age convention | postmenstrual age (PMA), "wk + d"; IVF pregnancies with early scans "confirming the exact known gestational ages" | Methods, Subjects, pdf p. 2 | stated. For IVF, PMA is conventionally fertilisation/transfer date + 2 weeks; the paper does not say how PMA was computed (`inferred`) |
| n | 18 women, IVF, healthy (2 euthyroid on hormone supplementation); 73 observations of 15 min (37 before 10+0, 36 after); 1,095 min recorded; 343 s (0.5 %) lost to maternal movement | pdf p. 2 | `measured` |
| schedule | planned 6 × 15 min between 7+0 and 12+6; groups seen twice weekly at 7–9 or 10–13 wk, or weekly 7–13 wk | pdf p. 2 | stated |
| equipment | Aloka Pro Sound SSD 4000, transvaginal multifrequency 3.8–7.5 MHz; frontal/coronal plane at 7–9 wk, mid-parasagittal at 9–13 wk; one sonographer; two scorers; agreement on SB and GM rates Spearman ρ 1.00 and 0.97 (7 recordings) | pdf p. 2 | stated |
| first movement | "observed at 7 wk and 2 d", small sideways bending (SB) of head, rump or both, lasting about 1 s | Results, pdf p. 3; Abstract | `measured` |
| SB variants (Table 1) | SB head ≈ 1 s; SB rump up to ≈ 3 s; SB head + rump up to 5 s ("exceptional values of > 20 s"); SB with arm activity up to ½ min; SB with leg activity a few seconds; SB with arms and legs ≈ 30 s; all single-direction; no or little variation | Table 1, pdf p. 2 | `measured` (definitions) |
| new patterns | slow extension of the spine and twitch of the spine (8–13 wk); the authors say abrupt spine extensions had earlier been classified as startles | Table 1; Discussion, pdf pp. 2–4 | `measured`; reclassification `inferred` by them |
| GM onset | GMs with variation 9–10 wk; "GMs emerge 1 wk later (9 wk)" than in DV82; from 9+3 most GMs show substantial variation in speed, amplitude, body parts and direction (Table 3: e.g. 9+3–9+6, 7/7 fetuses, 38 GMs, speed + 66 %); rotations > and < 90° from 9 wk | Results, pdf p. 3; Table 3, pdf p. 4 | `measured` |
| SB → GM transition | SB incidence falls (p = 0.01), GM incidence rises (p = 0.006) between 8 and 10 wk; SB and GM coexist in 15 recordings, 9–12 wk; SB "rare beyond the age of 10 wk" (Table 2: 110 SB at 8+3–8+6 in 6/6 fetuses; 3 at 10+0–10+2) | pdf p. 3; Table 2 | `measured` |
| earlier than DV82 | isolated arm and leg movements 1 wk earlier; abrupt (twitch) arm and leg movements 2 wk earlier | pdf p. 3 | `measured` (comparison) |
| GM onset style | GMs at early ages "often started abruptly with startle, hiccup, or twitching activity at the spine", activity then fluent | pdf p. 3 | `measured` |
| abrupt patterns, rate | hiccups most frequent 8–11 wk; 11–13 wk hiccup and spine-twitch ranges overlap; startles "at a consistently low incidence" | pdf p. 3, Fig. 3 | `measured` (figure not read for values) |
| Fig. 1 (onset bars, this study vs DV82) | read from a 170-dpi render (± ≈ 0.1 wk), black = LUC08 start: SB head 7.1; SB rump, legs, arms 7.6; SB arms + legs 8.1; slow spine 8.1; isolated arm 8.1; breathing 8.1; isolated leg 8.6; twitch arm 8.6; hiccup 8.6; GM 9.1; startle 9.1; twitch spine 9.1; head retroflexion 9.6; twitch leg 9.6; rotation > 90° 9.6; hand–face 10.1; jaw opening 10.1; rotation < 90° 10.1; head rotation 10.6; finger movements 10.6; stretch 11.1; head anteflexion 11.6; yawn 12.1; sucking/swallowing 12.6 | Fig. 1, pdf p. 3 | `measured`; values my reading of bars |
| generator | earliest motility "generated by central pattern networks in the spinal cord and brainstem"; variable GMs "strongly suggest a supraspinal influence"; coincidence with the cortical subplate at 9–10 wk; "motor behavior brought about by spinal activity only and that which is the result of supraspinal modulation ... may coexist at 9–10 wk" | Abstract; Discussion, pdf p. 4 | `inferred` (authors' interpretation; citations to animal work and Hadders-Algra 2007) |

Breathing at 8.1 weeks in LUC08's bars is two weeks earlier than DV82 (10+2) and is not
discussed in LUC08's text; LUC08's startle bar starts at 9.1, a week later than DV82 (8+1),
consistent with the authors' re-labelling of abrupt spine extensions (`inferred`).

### 3c. Einspieler, Prayer & Marschik 2021 — invited review (EIN21)

No new data ("no new data were created or analyzed", Data availability, pdf p. 6).
Convention stated: "gestational age refers to postmenstrual age" (pdf p. 1).

| item | EIN21 | locator | warrant |
| --- | --- | --- | --- |
| first movements | heart motion at 5–6 wk (van Dongen & Goudie, CRL 5–12 mm); two weeks later "cyclically performed sideways bending of the head and/or rump", limbs "a few days later"; "The embryo starts moving by 7.5 week's gestation" | Abstract; pdf p. 1 | `cited` |
| startles and GMs | "By 8 to 10 weeks' gestation, movements involve the entire body"; startle and GM onset "almost simultaneous"; startles "often induce a general movement" (refs DV82, Einspieler 2012, LUC08) | pdf p. 2 | `cited`. **Contradicted by DV85**, which counted and found "no special relationship" (§2c); LUC08 says early GMs "often started abruptly" with startle, hiccup or spine twitch — the closer support |
| GM variation | from 9.5 wk GMs vary in speed, amplitude, direction, sequence (transvaginal) | pdf p. 2 | `cited` (LUC08) |
| isolated limbs | "only a few days after startles and general movements"; legs less frequent than arms but "emerge at the same time (10–11wks' gestation)" — so no cranio-caudal order | pdf p. 2 | `cited`; 10–11 wk is later than DV82 (9+2) and LUC08 (8.1–8.6) |
| hand | from 12 wk arm extension with finger extension, hand regularly touches head and face; isolated finger movements ≈ 13 wk; cloni and twitches after 14 wk, rare | pdf p. 2 | `cited` |
| hiccup / breathing | diaphragm complete by 10 wk; hiccup sometimes after 8–9 wk; breathing 2–4 wk after hiccup onset; hiccup decreases in the last 10 weeks | pdf p. 2–3 | `cited` |
| stretch, yawn | "at 12 weeks, two other complex motor patterns set in": stretch and yawn; yawn = 9–13 s slow jaw opening, open 2–8 s, quick closure | pdf p. 3 | `cited` (DV82, Einspieler 2012) — DV82's earliest yawn is 11+3, earliest stretch 10+2 |
| sucking/swallowing | "From 14 weeks onwards ... rhythmic bursts of regular jaw opening and closing followed by swallowing"; third-trimester swallowing "500ml per day" | pdf pp. 3–4 | `cited` (no primary source for 500 mL beyond ref. 8, Einspieler 2012 book) |
| Fig. 1 (first occurrence) | labels placed in week cells labelled 5–14: heart motion in "5"; SB in "7"; startles, GMs, hiccup in "9"; isolated limb in "9/10"; isolated head in "10"; jaw opening, hand–face, breathing in "11"; finger opening/closing, stretch, yawn in "12"; index finger, tongue protrusion in "13"; sucking and swallowing in "14" | Fig. 1, pdf p. 2 | `cited`; my reading. Whether a cell labelled "9" means 8+0–8+6 or 9+0–9+6 is not stated |
| eyes | eye-movement types from 15–17 wk; clusters of rapid eye movements from ≈ 30 wk; blinking by opening and closing lids at 23–26 wk | pdf p. 4 | `cited` |
| posture | "There is nothing like a typical fetal posture"; variable, especially in the first half; hands behind head, legs crossed "as though 'relaxing in a hammock'" | pdf p. 4 | `cited` (Einspieler 2012) |
| rhythm | "By 20 weeks' gestation, fetal activity shows a diurnal variation with peaks in the late evening"; state-variable coincidences from ≈ 30 wk, distinct states near term | pdf p. 4 | `cited` |
| states (Table 2) | 1F 24–30 % of time; 2F ≈ 65 %, increasing with age; 3F ≈ 3 %; 4F 9–16 % | Table 2, pdf p. 5 | `cited` (Nijhuis 1982; Brändle 2015; Einspieler 2012) |
| maternal factors (Table 1) | severe maternal stress (accidents, earthquakes, death of a close relation, rape...): "Hyperactive with disordered, vigorous movements for 2–8 hours, followed by reduced motility for up to 72 hours"; nicotine, alcohol, methadone, barbiturates, benzodiazepines decrease movement; SSRIs dose-related increase | Table 1, pdf p. 2 | `cited` (ref. 8, 16); no n or effect size given |
| functions claimed | sucking/swallowing regulates amniotic fluid; breathing movements needed for lung growth and pneumocyte differentiation; eye movements for retinal cell diversity (animal work) | Abstract; pp. 3–4 | `cited`; lung and retina evidence partly animal |
| cord | third-trimester fetus "manipulates and even squeezes the umbilical cord" (dynamic MRI, 27 wk); grasp may cause FHR decelerations of 15–60 bpm; fetus occasionally sucks the cord without bradycardia | pdf pp. 2, 4; Fig. 2a | `cited` |
| link to later development | twins: GMs and breathing "unrelated within pairs"; synchronous state changes linked to "high levels of self-regulation and effortful control during childhood and adolescence" (van den Bergh & Mulder 2012); poor-repertoire GMs in fetuses of type-1 diabetic mothers related to lower Bayley indices at 10 months (Kainer 1997); maternal trauma changed fetal movement but "no neurological sequelae at 12 months" | pdf pp. 3–5 | `cited`; the authors' own verdict: "prenatal GMA has not brought the expected breakthrough, yet"; tools "lack the refinement (and we lack the knowledge)" (pdf p. 5) |
| index finger | isolated index-finger extension in utero (BMJ 2013 case, dynamic MRI 27 wk) described as an "antecedent" of pointing | p. 2; Fig. 2b | `cited`; the "antecedent" reading is `inferred` |

### 3d. Spinal vs supraspinal: what the warrant is

| claim | source | warrant |
| --- | --- | --- |
| earliest sideways bending is spinal | DVF06 ("probably"), LUC08 ("assumed"), from chick and mouse embryo work and Wintrebert 1920 (dogfish, myogenic) | `inferred` by analogy; no human recording of spinal activity |
| GMs with variation are supraspinally modulated from 9–10 wk | LUC08 (coincidence with subplate formation), EIN21 (Prechtl's assumption) | `inferred` from timing coincidence and from postnatal GM pathology |
| spontaneous before reflex | DV82: elicited (Hooker, Humphrey) and spontaneous patterns first appear at the same ages; "no evidence ... that the spontaneous movement patterns precede the corresponding reflex patterns" | comparison of two `cited`/`measured` age series |
| motor before sensory | EIN21, from Preyer 1885 and Hamburger 1963/1966 (chick) | `cited`, animal |
| swallowing generator in brainstem (nucleus tractus solitarius, medullary reticular formation) | EIN21 p. 3–4 | `cited` |

### 3e. Rest–activity and daily rhythm (all sources)

- 8–19 wk: longest total rest median 2–6 min, maximum ≈ 13 min (DV85 Table I); rest phases
  ≈ 5 min, up to 14 min (DV82). `measured`.
- Same differentiation and GM % at 08.00, 13.00, 22.00 h at 13 and 20 wk (DV85 p. 18,
  n = 10). `measured`. Diurnal variation of GMs and breathing from 20 wk (de Vries 1987,
  `cited` by DVF06); "peaks in the late evening" (EIN21, `cited`).
- Near term: longest inactivity 45 min; four states cycle ≈ every 90 min; 1F median 20 min
  (DVF06, `cited`).
- Maternal circadian influence: triamcinolone abolishes the fetal diurnal rhythm (DV88,
  DVF06, `cited` Arduini 1986).

## 4. Hepper 1996 — "Fetal memory: does it exist? What does it do?" (HEP96)

Register `behavioural`. A 5-page review (Acta Paediatrica Supplement 416) that mixes his own
Belfast studies with cited ones. **It gives almost no n, effect sizes or statistics; the
experimental details below are as far as HEP96 states them.** Age convention: "weeks of
gestation" / "gestational age", not defined anywhere in the paper. "Own" = Hepper is an
author of the study; the reference list is the basis for that attribution.

| study | own / cited | design as stated | n | GA | what is reported | memory duration | locator |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Ray 1932 | cited | vibration (CS) paired with loud noise (UCS) | 1, "reporting no data" | not given | Hepper: suggests the fetus was conditioned; quotes Ray's "no ill effects from her prenatal education" | — | p. 1 (ref. 17) |
| Spelt 1948 | cited | vibration (CS) + loud noise (UCS) | "most fetuses"; n not given | "last 2 months of gestation" | after 15–20 pairings most fetuses responded to the vibration alone | not given | p. 1 (ref. 18) |
| Feijoo 1975, 1981 | cited | maternal relaxation (UCS) paired with music (CS), 24 pairings; followed after birth | not given | "last weeks of pregnancy" | fetuses moved when the music was played; newborns stopped crying, opened eyes, fewer clonic movements | to newborn period (unspecified) | p. 1 (refs 19–20) |
| Hepper, Spelt replication | own ("Recently I have replicated", "pers. obs.") | pure tone (CS), vibro-acoustic stimulus (UCS) | 19; 10/19 conditioned | 32–39 wk | ≈ 50 % conditioned after 10–20 trials; unrelated to GA or sex. Earliest successful conditioning "at 32 weeks of gestation" | not tested | p. 2 (unpublished as cited) |
| Hepper & Shahidullah 1992 (habituation) | own (ref. 24) | movement response to repeated 250 Hz tone; then novel 500 Hz tone; then 250 Hz again | not given in HEP96 | 36 wk | habituation to 250 Hz; recovery to 500 Hz, then habituation; on return of 250 Hz, response then faster habituation than first time | within session | p. 2 |
| heart-rate habituation (Goldkrand & Litvack 1991; Leader et al. 1984) | cited | vibro-acoustic / vibrotactile stimuli | not given | not given | habituation of heart-rate response | — | p. 2 (refs 25–26) |
| Leader et al. 1982 | cited (ref. 27) | habituation to a repeated stimulus | not given | earliest at 22–23 wk | earliest habituation "seems to occur earlier in females than males" | — | p. 2 |
| "Neighbours" theme tune, exp. 1 | own (refs 29–30: Hepper 1988 *Lancet*; 1991 *Irish J Psychol*) | newborns of mothers who watched the TV soap vs mothers who did not; tune vs unfamiliar tunes | not given | test at 2–4 days after birth | exposed newborns became alert, stopped moving, heart rate fell (orienting) to the tune only; unexposed showed no reaction; no postnatal exposure | ≥ 2–4 days | p. 2 |
| "Neighbours", exp. 2 | own | ultrasound observation of movement response to the tune | not given | 30 and 37 wk | exposed fetuses: "significant increase in movements at 37 weeks of gestation but not at 30 weeks"; unexposed: no response at either age → recognition begins "between 30 and 37 weeks" | — | p. 2 |
| "Neighbours", exp. 3 | own | exposed individuals tested at 21 days | not given | 21 days after birth | no response → "any recognition or memory is lost by 21 days of age in the absence of any postnatal exposure" | < 21 days | p. 2 |
| other confirmations | cited (Wilkin 1993; Damstra-Wijmenga 1988) | familiar auditory stimuli | not given | not given | "confirmed the ability of the fetus to learn familiar auditory stimuli" | — | p. 2 |
| mother's voice | cited (DeCasper & Fifer 1980; Fifer & Moon 1989; Hepper, Scott & Shahidullah 1993 (own); DeCasper & Spence 1986) | — | — | — | the fetus learns its mother's speech characteristics; the newborn prefers her voice | — | p. 3 |
| speech discrimination | cited (Lecanuet 1987, 1993; Shahidullah & Hepper 1994 (own)) | heart-rate response | — | — | fetus discriminates speech sounds, male vs female voice, frequencies | — | p. 3 |
| taste / smell | cited (Schaal & Orgeur 1992; Hepper 1995 (own); Hepper 1988 garlic (animal)) | — | — | — | fetus can learn tastes experienced only prenatally and prefers them | — | p. 3 |

His cautions, verbatim:

> attempting to determine the first appearance of particular fetal abilities is problematical
— HEP96 p. 2 (absence of conditioning ≠ absence of memory; "descriptions of the earliest
occurrence of behaviours must be treated cautiously").

> Similar behavioural demonstrations of memory need not necessarily indicate similar memory processes or underlying neural mediation
— HEP96 p. 3.

> fetal memory does not exist to enable the fetus to learn about TV theme tunes!
— HEP96 p. 3.

- Prenatal exposure to the tune was "relatively uncontrolled", so the exposure needed "is
  yet to be determined" (p. 2).
- Many habituation studies have "poor experimental paradigms" (p. 2).
- Habituation cannot be shown before ≈ 22 weeks with sound only because the fetus "is
  unable to respond to auditory stimuli before this time" (p. 2, citing Hepper & Shahidullah
  1994 for the onset of hearing). Earlier habituation via taste/smell is possible but
  untested.
- Functions (practice; recognition of and attachment to the mother; breastfeeding;
  language) are offered as "speculations" with "little direct evidence" (p. 3). The newborn
  probably recognises "a familiar auditory stimulus", not "its mother" (p. 3).
- Unpublished: "preliminary observations at my lab" that mothers with the largest diet
  change around birth have most difficulty breastfeeding (p. 3) — no data.

Numbers he cites in passing (`cited`): fetal breathing begins at "10–11 weeks of gestation"
and swallowing "at 12 weeks of gestation" (both from DV85, p. 3). Note DV82/DV85 put the
earliest swallowing at 12+4 weeks postmenstrual, in agreement.

Longest demonstrated retention in HEP96: the "Neighbours" tune, from the last prenatal
exposure to 2–4 days after birth, not present at 21 days. Shortest onset: habituation 22–23
weeks (cited), conditioning 32 weeks (own), tune recognition between 30 and 37 weeks (own).

## 5. Gerhardt & Abrams 2000 — "Fetal exposures to sound and vibroacoustic stimulation" (GER00)

Register `physiological`. A review of the Gainesville (Florida) group's sheep work plus
human studies; *Journal of Perinatology* 20 (2000) S20–S29 (supplement). Weeks are
"weeks' gestation" for humans (convention not defined); sheep ages are "days' gestational
age (dGA, term is 145 days)" (pdf p. 7). Units are dB SPL where stated; **no weighting (A, C,
Z) and no bandwidth for "spectral levels" are given anywhere** — so the dB values below are
not directly comparable with each other or with Querleu's.

**Despite its title, GER00 contains no section on vibroacoustic stimulation (VAS)**: VAS
appears only in references (Gagnon 1992, Nyman 1991, Peters 1995) and in one sentence
linking movement responses to sound "and/or vibroacoustic stimuli" (pdf p. 5). The VAS
chapter is said to be "the chapter by Abrams and Gerhardt in this journal" (pdf p. 1) —
not held.

### 5a. Sound inside the uterus — every number with species and method

| quantity | value | species | method / placement | locator | warrant |
| --- | --- | --- | --- | --- | --- |
| internal noise, low frequencies | "predominately of low frequency (< 0.1 kHz) and reach 90 dB SPL" | **sheep** | hydrophone chronically implanted on the fetal head in the intact uterus (Gerhardt, Abrams & Oliver 1990) | pdf p. 2 (ref. 3) | `cited` (own group) |
| internal noise, higher frequencies | spectral levels "as low as 40 dB for higher frequencies" | not stated in the sentence; ref. 13 = Gagnon et al. 1992, **human, in labour** | — | pdf p. 2 | `cited` |
| internal noise at the human fetal neck | "60 dB for 0.1 kHz and less than 40 dB for 0.2 kHz and above" | **human** | hydrophone "in a pocket of fluid by the human fetal neck" (Gagnon et al.; the reference list places this in labour, during VAS) | pdf p. 2 | `cited` |
| summary | "for both humans and sheep, the noise floor tends to be dominated by low-frequency energy less than 0.1 kHz and can reach levels as high as 90 dB" | human + sheep | — | pdf p. 2 | `inferred` by the authors (the 90 dB is the sheep figure) |
| sources of the noise floor | maternal respiratory, cardiovascular, intestinal activity, body movements | both | — | pdf p. 2 | `cited` |
| human vs sheep transfer | intrauterine levels in humans (hydrophone "inside the cervix or inside the uterine body after amniotomy", loudspeaker near the abdomen, compared with a microphone outside) "are very similar" to sheep | human, sheep | human: transcervical / after amniotomy; sheep: implanted on fetal head | pdf p. 1 (refs 2, 4, 10 human; 3, 11, 12 sheep) | `cited` |

### 5b. Attenuation of outside sound

| frequency | attenuation into the uterus (sound pressure at the fetal head vs outside) | species | locator |
| --- | --- | --- | --- |
| < 0.2 kHz | "very little reduction in sound pressure (< 5 dB)"; "Some enhancement" reported — "sound pressures can be greater inside the abdomen than they are outside"; model: "enhancement of sound pressure of about 5 dB" | human (Querleu 1981, ref. 14) and sheep (refs 3, 11, 12) | pdf pp. 2, 4 |
| up to 4.0 kHz | "attenuated by approximately 20 dB" | human and sheep (general finding) | pdf p. 2 |
| 0.125–2.0 kHz | abdomen "a low-pass filter with high-frequency energy rejected at a rate of approximately 6 dB/octave" | sheep (ref. 3) | pdf p. 2 |
| 0.25–4.0 kHz (model) | "sound pressure levels drop at a rate of 6 dB/octave" | model from sheep data | pdf p. 4, Fig. 2 |

Fetal **sound isolation** = reduction from outside air to the fetal **inner ear**, measured as
the cochlear microphonic (CM) recorded from an electrode on the round window of the sheep
fetus in utero, then from the same lamb after caesarean delivery in the same sound field
(Gerhardt et al. 1992):

| frequency | reduction at the inner ear | species | locator |
| --- | --- | --- | --- |
| < 0.5 kHz | "reduced by only 10 to 15 dB" | sheep | pdf p. 3, Fig. 1 |
| > 0.5 kHz | "40 to 50 dB reduction" (Abstract: "attenuated by 40 to 50 dB") | sheep | pdf pp. 1, 3 |
| 0.125 and 0.25 kHz (model, 90-dB airborne signal) | reduced by 10–20 dB | sheep | pdf p. 4 |
| 0.5–2.0 kHz (model) | reduced by 40–45 dB, "probably because of limited function of the ossicular chain" | sheep (mechanism `inferred`) | pdf p. 4 |

Model figure (Fig. 2, pdf p. 4): a 90-dB broadband noise around the mother "would result in
fetal stimulation at levels in excess of the internal noise floor from 0.125 to 2.0 kHz"
(`modelled`, sheep-based).

### 5c. Route: bone conduction

- Two hypotheses: fluid-filled canal and middle ear (impedance match, Querleu 1989), or bone
  conduction (pdf p. 3). Sheep test (Gerhardt et al. 1996): CM in utero with the whole fetal
  head under a ¼-inch neoprene hood vs uncovered — "sounds reach the inner ear through a bone
  conduction route rather than through the outer and middle ear" (pdf p. 3). `cited` (own
  group), **sheep**.
- Consequence (authors' inference): both cochleae are equally stimulated, so the fetus
  "probably" cannot localise sound; "only one auditory image will likely be formed" (pdf p.
  3). `inferred`.
- "With regard to hearing, the fetus is really more like an aquatic mammal than a terrestrial
  one" (pdf p. 7).

### 5d. Voices

- Speech: "The fetus in utero will detect speech, but probably only the low-frequency
  components (below 0.5 kHz) and only when the airborne signal exceeds about 60 dB"; below
  that it "could be masked by internal noises" (pdf p. 4). `modelled`/`inferred` from sheep
  data. Abstract: vowels easily detected, consonants "largely unavailable".
- Intelligibility (Griffiths et al. 1994, **sheep**): >100 untrained listeners judged
  vowel–consonant–vowel syllables recorded at the ewe's flank and inside the uterus, male and
  female talkers, 65, 75 and 85 dB. Intelligibility rose with level at both sites; in utero
  the female talker was significantly less intelligible than the male; voicing transmitted
  better than place or manner of articulation (pdf pp. 4–5, Fig. 3; values only in the
  figure, not read).
- **The mother's own voice: GER00 gives no level and no measurement of how it reaches the
  uterus** (internal transmission through her body is not discussed). It says only that it
  is "a prominent stimulus" present during auditory development (pdf p. 5) and cites
  newborns' preference for the mother's voice (DeCasper & Fifer 1980) and for the language
  spoken in pregnancy (Moon 1993; Mehler 1988) (pdf p. 5). The "+5 dB, 60–75 dB" maternal
  voice figure that note 21 found in Parga (cited from Richards 1992) is **not** repeated in
  GER00 although Richards 1992 is its ref. 4.
- Fathers: 2-day-olds did not prefer the father's voice after 4–10 h of contact (DeCasper &
  Prescott 1984, `cited`, pdf pp. 5–6).

### 5e. Onset and development of hearing (humans; all `cited`)

| statement | source as cited | n | locator |
| --- | --- | --- | --- |
| "Human fetal auditory responsiveness begins about the 24th week of gestation" | Crade & Lovett 1988; Birnholz & Benacerraf 1983 | — | pdf p. 2 |
| one fetus responded to a 0.5-kHz tone at 19 wk; by 27 wk 96 % responded to 0.25 and 0.5 kHz, none to 1.0 or 3.0 kHz; responses to 1.0 kHz at 29 wk and 3.0 kHz at 31 wk; 100 % at 33–35 wk for 1.0 and 3.0 kHz (movement on ultrasound) | Hepper & Shahidullah 1994 | 450 fetuses | pdf p. 2 |
| auropalpebral (blink) responses to an electronic artificial larynx on the abdomen "from 16 to 32 weeks' gestational age"; reflexive eye movements increased after 26 wk; 8 non-responders at 28–36 wk, 2 later found deaf | Birnholz & Benacerraf 1983 | 236 | pdf p. 5 |
| "The fetal auditory system is functional by the start of the third trimester" | Birnholz & Benacerraf 1983 | — | pdf p. 5 |
| habituation / dishabituation to 0.25 vs 0.5 kHz: 35-wk fetuses discriminate, 27-wk "not as likely" | Shahidullah & Hepper 1994 | 48 | pdf p. 5 |
| syllables "baba"/"bibi" at 110 dB through an earphone on the abdomen: all habituated; 35-wk fetuses needed fewer stimuli; 17 of 18 at 35 wk dishabituated | Shahidullah & Hepper 1994 | 36 | pdf p. 5 |
| music: fetal movements "livelier" with music; heart-rate response depends on loudness, suddenness, frequencies, fetal state; music to the mother through earphones did not elicit fetal movement; twins responded differently by music type (one report, not replicated); benefits of prenatal music "has not been confirmed with any certainty" | Lind 1980; Olds 1985; Woodward 1992 | — | pdf p. 6 |

Note the internal tension (`inferred`): "begins about the 24th week" sits beside one fetus
at 19 weeks (Hepper) and blink responses "from 16" weeks (Birnholz), which GER00 does not
reconcile. Sheep ABR: thresholds fall ≈ 3.2 dB/day from 111 to 123 dGA, then ≈ 0.15 dB/day
to 136 dGA (Pierson 1995, sheep, pdf p. 7, Fig. 4).

### 5f. Noise and hearing damage

- Human (`cited`, both criticised for lacking controls): Lalande 1986 — 131 children aged
  4–7; mothers exposed to 65–95 dB(A) 8 h/day in pregnancy; risk of hearing loss ×3,
  worse over 85 dB(A). Daniel & Laciak 1982 — hearing loss in 35 of 75 children aged 10–14
  whose mothers worked in weaving with noise up to 100 dB (pdf p. 6).
- Sheep (own group, `cited`): exposures of 120 dB SPL for 16 h (repeated in some). At 113
  dGA no immediate ABR change but later thresholds (130–136 dGA) poorer than controls; at
  ≈ 130 dGA immediate threshold shift recovering in 24–72 h. Four 16-h broadband exposures
  at 111–114 dGA, cochleae examined 3 weeks later (8 exposed vs 8 controls): inner and outer
  hair-cell damage in apical and middle turns, mainly 5–20 % of the distance from the apex
  — the low-frequency region, unlike adult noise damage (pdf pp. 7–8, Fig. 5). Authors:
  pregnant women are "highly unlikely" to meet such exposures; results "may be specific to
  fetal sheep and should not be applied to humans" (pdf pp. 7–8).

### 5g. Does GER00 give a figure independent of Querleu? (against note 21 §7)

- **Yes, partly.** GER00 contains numbers from groups other than Querleu's (Lille): its own
  sheep hydrophone work (internal noise up to 90 dB SPL below 0.1 kHz; 6 dB/octave
  low-pass; CM isolation 10–15 dB below 0.5 kHz and 40–50 dB above), Richards et al. 1992
  (human; cited as "very similar" but without numbers) and Gagnon et al. 1992 (human:
  60 dB at 0.1 kHz, < 40 dB at ≥ 0.2 kHz by the fetal neck).
- **But**: (1) the 90 dB figure is sheep; (2) the only human level in GER00 (Gagnon, 60 dB at
  0.1 kHz) is **lower** than the "70–90 dB" that Parga cites from Querleu, and it is a
  spectrum/band level of unstated bandwidth, measured in labour; (3) GER00 cites Querleu
  1981 for the low-frequency *enhancement* and Querleu 1988/1989 elsewhere, so the human
  attenuation picture is still partly Querleu's; (4) no weighting is stated for any level.
- So the corpus now has two independent lineages for the shape of the womb's sound — Lille
  (Querleu) and Gainesville (Gerhardt/Abrams/Richards) — agreeing on low-pass filtering
  (little loss below ≈ 0.2–0.25 kHz, ≈ 20 dB by 4 kHz) and on low-frequency dominance of the
  internal noise. They do **not** agree on a single overall level: "70–90 dB" (Querleu via
  Parga) vs 60 dB at 0.1 kHz (Gagnon via GER00) vs up to 90 dB (sheep). `inferred`.

## 6. DiPietro et al. 2006 — intrafetal and maternal–fetal synchrony, Lima (DIP06)

Register `physiological`. *Behavioral Neuroscience* 120(3) (2006) 687–701 (pdf p. = journal
p. − 686).

### 6a. Design

| item | value | locator | warrant |
| --- | --- | --- | --- |
| population | women in a randomised trial of prenatal zinc supplementation, Hospital Materno Infantil San José, Villa El Salvador (impoverished district of Lima, Peru); uncomplicated singleton pregnancies, ≥ 6 months at sea level; non-smokers | Method, Participants, pdf p. 2 | stated |
| dating | enrolled at 10–16 wk (mean 13.4, SD 2.0); "gestational age at enrollment determined by last menstrual period confirmed by ultrasonography" | pdf p. 2 | stated (GA from LMP) |
| n | 242 began testing (121 zinc, 121 control); 47 excluded (preterm 9, malformation 10, fetal death/non-viable 4, neonatal condition 1, dropped out 23) → **195**; zinc vs control no difference in any cross-correlation, so pooled | pdf pp. 2–3, 5 | `measured` |
| mothers, infants | mean age 23.5 (SD 4.9); 58 % primiparous; 50 % female offspring; birth at 39.8 (SD 1.0) wk; birthweight 3,281 (SD 403) g; Apgar 8.4 and 9.1 (subset of 134) | Results, pdf p. 5 | `measured` |
| schedule | 20, 24, 28, 32, 36, 38 wk; 50 min each; semi-recumbent, left-lateral; meal 1.5 h before | Design, pdf p. 3 | stated |
| fetal measures | Toitu MT320 actocardiograph (single wide-array Doppler): FHR and fetal movement (actograph voltage scaled 0–100, arbitrary units; small and large movements not separated); resampled at 5 Hz; artefact-free data 91.1 % (20 wk) to 98.8 % (38 wk) | pdf p. 3 | stated |
| maternal measures | ECG → second-by-second heart rate; skin conductance from index and middle finger (0.5 V rms, 30 Hz) | pdf p. 3 | stated |
| analysis | sample cross-correlation at lags 0 to ± 100 s on 3,000-s series; per pair the peak lag and peak magnitude; weighted least squares with knotted splines over gestation; covariates fetal sex, parity, maternal age | Data analysis, pdf p. 3 | stated |
| comparison | earlier Baltimore sample, n = 137 (DiPietro 2001, 2004) | pdf p. 2 | `cited` (own group) |

### 6b. Results (n = 195; `measured`)

| coupling | peak cross-correlation | lag | change with GA | locator |
| --- | --- | --- | --- | --- |
| fetal movement → fetal heart rate (positive lag = movement first) | 0.098 at 20 wk → 0.267 at 38 wk (Z = 28.77, p < .0001); slope 20–28 wk differs from 28–38 wk (Z = −2.64, p < .01); no further significant change 32 → 36 wk | peak lag 5 s from 24 wk to term (5–6 s in both populations) | rises, asymptote ≈ 28 wk ("approaching an asymptote at 5 s at 28 weeks", Abstract) | Results, pdf p. 5; Fig. 2–3 |
| maternal heart rate ↔ fetal heart rate | no systematic association within ± 100 s at any GA | — | — | pdf p. 5; Fig. 4 |
| maternal skin conductance ↔ fetal heart rate | none | — | — | pdf p. 5; Fig. 6 |
| fetal movement → maternal heart rate | 0.037 (20 wk) to 0.045 (36 wk); trend n.s. (Z = 1.82) | 2 s, fetal movement leads | none; present from 20 wk | pdf p. 5; Fig. 5, 8 |
| fetal movement → maternal skin conductance | 0.044 (20 wk) to 0.057 (32 wk); no linear trend (Z = 1.78) | 3 s, fetal movement leads | none; present from 20 wk | pdf p. 5; Fig. 7, 8 |
| covariates | fetal sex, parity, maternal age unrelated to FM–FHR coupling; older mothers had lower maternal HR–fetal movement correlation (Z = −2.55, p < .01) | — | — | pdf p. 5 |

Baltimore comparison (`cited`): before 28 wk the FM–FHR function was "weak and diffuse" with
a lag of 16 s; peak coupling with a 5-s lag at ≈ 32 wk, maintained to term (pdf p. 2).

### 6c. The authors' readings and limits

- FM–FHR coupling as a marker of neural development, "predominantly a function of
  parasympathetic control"; replication across "geography, ethnicity, and socioeconomic
  prosperity" taken as evidence of a species-typical process (pdf pp. 5, 12). `inferred`.
- Direction: "the instigator of the synchronous associations was fetal behavior"; maternal
  responses occur "in the absence of perception" since women feel only the largest
  movements. Proposed mechanism (adrenergic feedback from perturbation of the uterine wall)
  "remains speculative" (pdf p. 13). `inferred`.
- "The fetus moves approximately once per minute during the second half of gestation"
  (pdf p. 13). `cited` (DiPietro 1998; Manning 1979; Nasello-Paterson 1988; Roberts 1980;
  Roodenburg 1991).
- Further speculation: fetal-induced maternal sympathetic surges might contribute to
  cognitive decrements in pregnancy and "entrain maternal arousal patterns to the behavior of
  the fetus" (pdf p. 13). `inferred`, no data in this paper.
- Limits stated: peak correlations "relatively low"; actograph mixes small movements and
  noise; true associations "likely to be stronger than detected"; frequency-domain analysis
  failed (pdf p. 13). Stationarity assumed though "unlikely to be true" (pdf p. 2).
- Effect size for the atlas (`inferred`): a peak r of 0.04–0.06 means fetal movement explains
  well under 1 % of the second-by-second variance in maternal heart rate or skin
  conductance (r² ≈ 0.002–0.003); FM–FHR at 38 wk (r = 0.27) ≈ 7 %. Detectable in 195
  pairs; not something a mother or an observer would notice.
- No maternal–fetal heart-rate synchrony: "maternal heart rate per se does not influence FHR,
  or vice versa, during unperturbed, baseline conditions" (pdf p. 12). This bears on any
  depiction of mother's and fetus's hearts "beating together".

## 7. Papageorghiou et al. 2014 — INTERGROWTH-21st Fetal Growth Longitudinal Study (IG14)

Register `morphological`. *Lancet* 384 (2014) 869–879 (pdf p. = journal p. − 868).

### 7a. Age convention and dating

| item | value | locator | warrant |
| --- | --- | --- | --- |
| GA | from LMP, "provided that the LMP date was certain; the woman had a regular 24–32 day menstrual cycle; she had not been using hormonal contraception or breastfeeding in the preceding 2 months; and any discrepancy between the gestational ages based on LMP and crown–rump length (CRL), measured by ultrasound between 9 weeks and 0 days and 13 weeks and 6 days after the LMP, was 7 days or less" (Robinson & Fleming formula, loaded into all machines) | Methods, Procedures, pdf p. 2 | stated |
| week labels | equations in "exact gestational age (in weeks)"; empirical centiles grouped by **completed week** ("38 weeks of gestation is equal to 38 weeks and 0 days to 38 weeks and 6 days"); appendix tables "expressed in completed weeks of gestation" | Statistical analysis, pdf p. 4; Table 2, pdf p. 8 | stated |
| PF conversion | PF ≈ GA − 2 wk (`inferred`; not in the paper) | — | `inferred` |

### 7b. Population

| item | value | locator | warrant |
| --- | --- | --- | --- |
| sites | 8 urban areas in 8 countries: Pelotas (Brazil), Turin (Italy), Muscat (Oman), Oxford (UK), Seattle (USA), Shunyi County (Beijing, China), Central Nagpur (India), Parklands (Nairobi, Kenya); altitude ≤ 1,600 m; low pollution; April 2009 – March 2014 | Methods, pdf p. 2 | stated |
| inclusion | no relevant obstetric, gynaecological or medical history; antenatal care begun < 14+0 wk; "optimal health, nutrition, education, and socioeconomic status"; height ≥ 153 cm; BMI ≥ 18.5 and < 30; haemoglobin ≥ 110 g/L; special diets considered. "This resulted in a group of educated, affluent, clinically healthy women" | pdf p. 2 | stated |
| n | 13,108 screened; 4,607 (35 %) eligible and enrolled; 36 excluded (29 severe disorders, 6 smoking, 1 drugs); 71 lost or withdrew; 78 miscarriages, terminations, stillbirths; 4,422 live births; **4,321 without congenital malformation = analysis population**. Commonest ineligibility: height (1,022 of 8,501), BMI ≥ 30 (1,009), age < 18 or > 35 (915). Site share 311 (7 %, USA) to 640 (14 %, UK) | Results; Fig. 1, pdf pp. 4–5 | `measured` |
| recruitment limit | about six women per week per site (one study machine per site) | Discussion, pdf p. 9 | stated |
| cohort (Table 1) | mother 28.4 (SD 3.9) y, 162.2 (5.8) cm, 61.3 (9.1) kg, BMI 23.3; 15.0 y education; 68 % nulliparous; pre-eclampsia < 1 %; preterm 5 %; caesarean 36 %; male 50 %; at ≥ 37 wk birthweight 3.3 (0.4) kg, length 49.4 (1.9) cm, head circumference 33.9 (1.3) cm | Table 1, pdf p. 5 | `measured` |
| scans | every 5 wk (± 1) after dating: windows 14–18, 19–23, 24–28, 29–33, 34–38, 39–42 wk; median 5 scans (range 1–7); 20,313 scans, 17,261 (85 %) in window | pdf pp. 2, 5 | `measured` |
| measures | HC, BPD, occipitofrontal diameter (OFD), AC, FL; each measured 3 times from 3 separate images; values hidden from the sonographer (blinding); Philips HD-9, curvilinear C5-2, C6-3, V7-3 | pdf pp. 2–3 | stated |
| how measured | BPD and OFD **outer to outer**; HC ellipse on outer border, and HC/AC also computed from the two diameters by an exact elliptic-integral formula; AC at portal sinus with stomach, outer border; FL outer to outer of the diaphysis, excluding trochanter and spurs | pdf p. 3 | stated |
| statistics | second-degree fractional polynomials in a 3-level multilevel model; SD modelled on log scale; no evidence of non-normality, so mean ± Z·SD | pdf p. 4 | stated |
| fit | mean observed − smoothed difference for P3 / P50 / P97: HC 2.25 / 0.02 / −2.69 mm; BPD 0.83 / −0.05 / −0.84; OFD 0.63 / 0.04 / −1.05; AC 2.99 / 0.25 / −4.22; FL 0.62 / 0.03 / −0.65 | Abstract; Results, pdf pp. 1, 8 | `measured` |

### 7c. What the PDF contains

- **Centile tables are not in the PDF**: "The actual values for these centiles according to
  gestational age are presented in the appendix" (pdf p. 8); the appendix (and the website
  tables) is not held. The PDF has Fig. 2 (P3, P50, P97 with empirical points) and Fig. 3
  (P3, P10, P50, P90, P97), plots only, and **Table 2 (equations)**, checked against a
  200-dpi render of pdf p. 8.
- Range: measurements from 14+0 to 42 wk (Abstract); plots 14–40 wk.
- No EFW, no humerus, no CRL in this paper (CRL standards are a separate IG publication,
  ref. 49, not held).

**Table 2 as printed** (mm; GA = exact gestational age in weeks; log = natural log):

| measure | mean | SD |
| --- | --- | --- |
| HC | −28.2849 + 1.69267·GA² − 0.397485·GA²·log(GA) | 1.98735 + 0.0136772·GA³ − 0.00726264·GA³·log(GA) + 0.000976253·GA³·log(GA)² |
| BPD | 5.60878 + 0.158369·GA² − 0.00256379·GA³ | exp(0.101242 + 0.00150557·GA³ − 0.000771535·GA³·log(GA) + 0.0000999638·GA³·log(GA)²) |
| OFD | −12.4097 + 0.626342·GA² − 0.148075·GA²·log(GA) | exp(−0.880034 + 0.0631165·GA² − 0.0317136·GA²·log(GA) + 0.00408302·GA²·log(GA)²) |
| AC | −81.3243 + 11.6772·GA − 0.000561865·GA³ | −4.36302 + 0.121445·GA² − 0.0130256·GA³ + 0.00282143·GA³·log(GA) |
| FL | −39.9616 + 4.32298·GA − 0.0380156·GA² | exp(0.605843 − 42.0014·GA⁻² + 0.00000917972·GA³) |

Centile = mean ± Z·SD, Z = 1.88 (P3/P97), 1.645 (P5/P95), 1.28 (P10/P90) (pdf p. 8).

**Values computed from Table 2** (`modelled`; my evaluation with `python3 -I` at exact GA
14.0, 20.0, 28.0, 34.0, 40.0; mm; P10–P90 in brackets):

| GA | HC | BPD (outer–outer) | OFD | AC | FL |
| --- | --- | --- | --- | --- | --- |
| 14 | 97.9 (90.7–105.0) | 29.6 (27.4–31.8) | 33.8 (31.3–36.2) | 80.6 (75.3–85.9) | 13.1 (11.2–15.1) |
| 20 | 172.5 (163.0–182.0) | 48.4 (45.5–51.4) | 60.7 (57.1–64.2) | 147.7 (138.0–157.5) | 31.3 (29.0–33.6) |
| 28 | 260.4 (248.9–271.8) | 73.5 (69.7–77.3) | 91.8 (87.1–96.5) | 233.3 (218.8–247.8) | 51.3 (48.6–54.0) |
| 34 | 308.1 (295.2–321.0) | 87.9 (83.7–92.2) | 108.0 (102.3–113.7) | 293.6 (274.3–313.0) | 63.1 (59.8–66.3) |
| 40 | 333.9 (317.4–350.5) | 94.9 (89.9–99.9) | 115.8 (107.8–123.7) | 349.8 (321.1–378.5) | 72.1 (68.0–76.2) |

These are checks of the equations, not the authors' tables; the appendix values may differ
slightly where tables use completed weeks.

### 7d. Against the WHO charts (note 23 §2e, Kiserud 2017 P50, `measured`/smoothed)

| GA | measure | WHO P50 (note 23) | IG14 mean (computed) | difference IG − WHO |
| --- | --- | --- | --- | --- |
| 14 | HC / BPD / AC / FL | 100 / 27 / 81 / 13 | 97.9 / 29.6 / 80.6 / 13.1 | −2 / +2.6 / 0 / 0 mm |
| 20 | HC / BPD / AC / FL | 173 / 47 / 150 / 32 | 172.5 / 48.4 / 147.7 / 31.3 | 0 / +1.4 / −2 / −1 |
| 28 | HC / BPD / AC / FL | 264 / 72 / 240 / 52 | 260.4 / 73.5 / 233.3 / 51.3 | −4 / +1.5 / −7 / −1 |
| 34 | HC / BPD / AC / FL | 309 / 85 / 298 / 65 | 308.1 / 87.9 / 293.6 / 63.1 | −1 / +3 / −4 / −2 |
| 40 | HC / BPD / AC / FL | 342 / 96 / 363 / 73 | 333.9 / 94.9 / 349.8 / 72.1 | −8 / −1 / −13 / −1 |

Reading (`inferred`):
- Medians agree within ≈ 1–4 % through 34 wk; at 40 wk IG is smaller by 8 mm HC (2 %) and 13
  mm AC (4 %). KIS's own Table 17 (note 23 §2i) reports IG AC P10/P90 at 36 wk 291/335 mm vs
  WHO 294/340, the same direction.
- **BPD is not the same quantity**: WHO is outer–inner, IG outer–outer (adds roughly one
  skull-bone thickness). IG's BPD is nonetheless only 1.4–3 mm above WHO from 14 to 34 wk and
  below it at 40 wk; do not mix the two series.
- **Week labels may differ by half a week**: IG equations are at exact weeks; WHO's "20" is
  not defined as 20+0 or 20+0–20+6 (note 23 §2a). If WHO's rows are completed weeks, part of
  the WHO − IG gap is a labelling offset.
- FL: both measure the ossified diaphysis; agree within 1–2 mm.

**Which basis for an illustration of typical size** (`inferred`): for head, abdomen and femur
the two are interchangeable at drawing precision (≤ 4 % apart). Use **WHO (KIS)** where weight
or humerus is needed (IG14 publishes neither) and where the illustration should represent a
broad low-risk population (10 countries, all pregnancy conditions kept). Use **IG14** where
head *shape* is needed — it is the only one of the two with OFD (head length), so BPD/OFD
gives the cephalic index (≈ 0.80–0.82 from the computed means) — and where a value at any
day is wanted (closed-form equations). IG14 describes an explicitly selected, educated,
affluent, well-nourished group ("prescriptive standard"); WHO describes a low-risk reference.
For a "typical" fetus rather than an "optimal" one, WHO is the closer fit; the numerical
difference is small either way.

## 8. Brace & Wolf 1989 — normal amniotic fluid volume, 8–43 weeks (BW89)

Register `physiological`. *Am J Obstet Gynecol* 161(2) (1989) 382–388. The PDF holds 7
pages: pdf p. 1 = journal p. 382 (the end of a preceding case report, then the start of
BW89), pdf p. 6 = journal p. 387; pdf p. 7 is the reference list end plus the start of the
next article. Read in full; Figs. 1–7 looked at as rendered images (110–220 dpi).

### 8a. Data and methods

| item | value | locator | warrant |
| --- | --- | --- | --- |
| design | pooled re-analysis: paired volume–age data from **12 previously published studies** (refs 3–14), taken from tables or digitised from figures ("photographic enlargement combined with linear measurement of X-Y coordinates") | Methods, pdf p. 2 | stated |
| methods of the pooled studies | "either at the time of hysterotomy by direct collection" (refs 3, 5, 6, 9, 11–14) "or in continuing pregnancies by means of indicator dilution techniques" (refs 4–8, 10, 13) — checked on a 220-dpi render; several studies used both | pdf p. 2 | stated (`cited` volumes) |
| exclusions | fetal anomalies, fetal death, spontaneous abortion, toxaemia, maternal or fetal disease; oligo- and polyhydramnios kept "if outcome was good" | pdf p. 2 | stated |
| n | 706 values collected; one zero volume at 43 wk excluded → **705 volumes, 8 to 43.2 wk** | Abstract; Results, pdf pp. 1–3 | `measured` (pooled) |
| age convention | "weeks' gestation" / "gestational age (weeks)" — **not defined**; the pooled studies' conventions are not reported. 1960s–70s obstetric usage implies LMP (`inferred`) | throughout | gap |
| statistics | volumes log10-transformed (variability larger late; skewed by a few high volumes); 4th-order polynomial; to avoid weighting by age the regression for the nomogram was fitted to **2-week means** (8–9.99, 10–11.99 …, plotted at the mean age, e.g. 8.2 and 38.6) | pdf pp. 2–3 | stated |
| variability | residual SD 0.2094 log units, constant from 8 to 43 wk; 95 % interval = mean ÷ 2.57 to mean × 2.57 ("39% to 257% of the mean") | pdf p. 5 | `measured`/`modelled` |
| what was not analysed | maternal age, gravidity, parity, ethnicity — "absent from the original reports" | Comment, pdf p. 6 | stated |

### 8b. The equations as printed (`modelled`; X = gestational age in weeks; volume in mL)

1. Linear scale, all points (Fig. 1 caption): Y = 525.6 − 117.2X + 8.003X² − 0.1237X³
   (R = 0.718). "From the regression equation, the peak was 931 ml and occurred at 33.8
   weeks" (pdf p. 3). My evaluation of this cubic gives its maximum at 33.8 wk, 931 mL —
   consistent.
2. Log scale, all points (text, pdf p. 5): log(AFV) = −1.5595 + 0.4676X − 0.02014X² +
   0.0004359X³ − 0.0000039X⁴ (R = 0.896).
3. **Nomogram 50th percentile**, fitted to 2-week means (Fig. 5 caption, pdf p. 4): log Y =
   −1.3916 + 0.4176X − 0.01622X² + 0.0003144X³ − 0.0000026X⁴ (R = 0.998). Coefficients of 2
   and 3 checked against rendered images of pdf pp. 4–5.

**BW89 prints no week-by-week table.** The nomograms (Fig. 5 log scale, Fig. 6 linear) show
the 1st, 5th, 25th, 50th, 75th, 95th, 99th percentiles and a shaded 95 % band; they were
"calculated by adding or subtracting various multiples of the overall SD of the residuals to
the mean volume calculated from the polynomial regression equation" (pdf p. 5). The table
below re-creates that construction from equation 3 and SD 0.2094.

### 8c. Amniotic fluid volume by week — computed from BW89's own nomogram equation

Warrant `modelled` (my evaluation with `python3 -I` of equation 3; 2.5th / 97.5th = 50th ÷ /
× 2.57 as the paper defines; mL, rounded). Column "eq. 2" = the all-points log equation for
comparison. Gestational weeks as in BW89 (convention not stated; PF ≈ − 2, `inferred`).

| wk | 2.5th | 50th (eq. 3) | 97.5th | eq. 2 | | wk | 2.5th | 50th (eq. 3) | 97.5th | eq. 2 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 8 | 4 | 12 | 30 | 13 | | 26 | 269 | 690 | 1,774 | 729 |
| 9 | 7 | 18 | 47 | 20 | | 27 | 286 | 734 | 1,887 | 778 |
| 10 | 11 | 28 | 73 | 32 | | 28 | 301 | 773 | 1,987 | 823 |
| 11 | 16 | 42 | 107 | 47 | | 29 | 314 | 807 | 2,073 | 863 |
| 12 | 23 | 59 | 152 | 67 | | 30 | 325 | 834 | 2,144 | 897 |
| 13 | 32 | 82 | 210 | 92 | | 31 | 332 | 855 | 2,196 | 924 |
| 14 | 43 | 109 | 281 | 122 | | 32 | 338 | 868 | 2,230 | 943 |
| 15 | 55 | 142 | 365 | 157 | | 33 | 340 | 873 | 2,243 | 952 |
| 16 | 70 | 180 | 462 | 198 | | 34 | 338 | 869 | 2,234 | 951 |
| 17 | 87 | 223 | 572 | 243 | | 35 | 334 | 857 | 2,203 | 937 |
| 18 | 105 | 270 | 693 | 292 | | 36 | 326 | 837 | 2,150 | 911 |
| 19 | 124 | 320 | 822 | 344 | | 37 | 314 | 807 | 2,074 | 872 |
| 20 | 145 | 373 | 958 | 398 | | 38 | 299 | 769 | 1,976 | 820 |
| 21 | 166 | 428 | 1,099 | 454 | | 39 | 281 | 723 | 1,858 | 756 |
| 22 | 188 | 483 | 1,241 | 510 | | 40 | 261 | 670 | 1,722 | 682 |
| 23 | 209 | 538 | 1,382 | 567 | | 41 | 238 | 611 | 1,570 | 601 |
| 24 | 230 | 591 | 1,519 | 623 | | 42 | 213 | 547 | 1,407 | 515 |
| 25 | 250 | 642 | 1,651 | 677 | | 43 | 187 | 481 | 1,237 | 429 |

Checks against the paper (`measured` statements vs this table):
- Fig. 6 (linear nomogram, pdf p. 5, image): 50th-percentile curve peaks just under 900 mL
  at ≈ 33 wk; shaded 95 % band top ≈ 2,200–2,250 mL — matches 873 and 2,243 (eq. 3 peak at
  33.1 wk). Fig. 5 (log): 50th line passes ≈ 100 mL near 14 wk and ≈ 400 mL near 20 wk —
  matches 109 and 373 within reading precision.
- Stated "at 30 weeks' gestation, the 95% confidence interval about the mean (817 ml) covers
  the range of 318 to 2100 ml" (Comment, pdf p. 6): 817 ÷ 2.57 = 318, × 2.57 = 2,100 —
  arithmetic consistent, **but 817 mL is not the value of either regression at 30 wk** (eq. 3
  gives 834, eq. 2 897). It equals the top of the stated range of 2-week means "630 to 817
  ml" (pdf p. 5), so it is evidently the observed 2-week mean, not the curve.
- Stated 22–39 wk: no significant change (ANOVA on 2-week means), average 777 mL, 95 %
  interval 302–1,997 mL; individual 2-week means 630–817 mL (Abstract; pdf p. 5).
- Stated rates (Fig. 7, pdf pp. 5–6): +10 mL/week at 8 wk, +25 at 13, maximum +60 at 21,
  0 at 33; relative change +45 %/week at 8 wk, +25 % at 15, +10 % at 24, 0 % at 33, −8 %/week
  at 40. Eq. 3 week-to-week differences (≈ +6 at 8→9, +23 at 13→14, +55 at 21→22) are of the
  same order; the paper does not say which equation Fig. 7 used.

### 8d. Peak and decline

- Three peaks are in the paper and they differ by method: linear-scale cubic **931 mL at
  33.8 wk**; log-scale nomogram (eq. 3) 873 mL at ≈ 33 wk (my evaluation); 2-week means
  plateau "statistical maximum at 22 weeks' gestation and remains at this level (630 to 817
  ml) through 39 weeks' gestation, declining thereafter" (Comment, pdf p. 6). The authors
  prefer the regression: peak "around 33 weeks" (pdf p. 6).
- They attribute the earlier "peak at 34 weeks" (Queenan 1972, `cited`) to averaging raw
  volumes, which a few hydramnios cases bias upward (pdf p. 6).
- Decline after term: −8 %/week at 40 wk; eq. 3 falls from 873 (33 wk) to 670 (40 wk) and
  547 (42 wk).
- Oligo/polyhydramnios defined statistically as below / above the 95 % band (each 2.5 %);
  e.g. at 30 wk < 318 or > 2,100 mL (pdf p. 6).

For the modeller (`inferred`): the uterine contents at mid-gestation are dominated by fluid
(≈ 370 mL fluid vs WHO EFW ≈ 330 g at 20 wk); by 40 wk the fetus (≈ 3.6 kg EFW) outweighs
the fluid (≈ 0.7 L) about five-fold. The normal range is wide: at any week a normal volume
can be 0.39 to 2.57 times the median.

## 9. Georgiadis et al. 2014 — umbilical cord length, Kuopio (Finland) (GEO14)

Register `morphological`. *Placenta* 35 (2014) 275–280, doi:10.1016/j.placenta.2014.02.001
(pdf p. = journal p. − 274). Read in full; Table 1 checked against a 200-dpi render of pdf
p. 2 (the text layer drops the minus signs of the L column and of Table 3's negative
coefficients; the image shows them).

### 9a. Design

| item | value | locator | warrant |
| --- | --- | --- | --- |
| population | Kuopio University Hospital birth register (only delivery hospital of the North Savo district; tertiary centre for Central and Eastern Finland), March 1989 – June 2011; **47,284 singleton births at 22–44 wk** (23,148 girls, 24,136 boys); structurally and chromosomally normal only; stillbirths excluded | §2.1, pdf p. 2; Table 1 | `measured` |
| GA | "based on the date of the last menstruation, unless there was a discordance of more than 7 days with the first trimester ultrasound or more than 14 days with the second trimester ultrasound"; LMP-based early in the period; by 2001 98 % dated by ultrasound | §2.2, pdf p. 2 | stated |
| measurement | after every delivery, by "trained nursing personnel either with a ruler or with a 20 cm long measuring instrument"; segments on the neonate and placenta and any cut-out parts measured "to the nearest centimeter and added together"; clamping after arterial pulsation stopped, except when the neonate needed instant care | §2.3, pdf p. 2 | stated |
| statistics | GAMLSS, Box-Cox normal (BCPE with T = 2), cubic splines; sex-specific; goodness of fit by fitted vs observed percentiles | §2.4, pdf pp. 2–3 | stated |
| percentiles printed | 10th, 50th, 90th in Table 1 (plus S, L); 5th and 95th only in Fig. 1 (plot, not read) | Table 1; Fig. 1, pdf pp. 2–3 | — |

### 9b. Table 1 as printed — cord length (cm), girls / boys (GEO14 Table 1, pdf p. 2; `measured`, GAMLSS-smoothed)

| GA wk | n (g/b) | P10 g / b | P50 g / b | P90 g / b |
| --- | --- | --- | --- | --- |
| 22 | 4/8 | 22.9 / 24.6 | 33.3 / 34.6 | 48.7 / 48.6 |
| 23 | 9/13 | 23.7 / 25.3 | 34.3 / 35.5 | 49.7 / 50.1 |
| 24 | 21/12 | 24.6 / 25.9 | 35.3 / 36.5 | 50.7 / 51.7 |
| 25 | 26/19 | 25.4 / 26.5 | 36.3 / 37.5 | 51.7 / 53.2 |
| 26 | 30/36 | 26.2 / 27.3 | 37.3 / 38.5 | 52.6 / 54.7 |
| 27 | 47/37 | 27.0 / 28.0 | 38.3 / 39.6 | 53.6 / 56.2 |
| 28 | 42/41 | 27.8 / 29.0 | 39.4 / 40.8 | 54.8 / 57.7 |
| 29 | 32/37 | 28.8 / 30.0 | 40.6 / 42.1 | 56.2 / 59.3 |
| 30 | 35/55 | 29.8 / 31.2 | 41.9 / 43.5 | 57.7 / 60.9 |
| 31 | 47/54 | 30.9 / 32.6 | 43.4 / 45.1 | 59.4 / 62.6 |
| 32 | 80/82 | 32.1 / 34.1 | 44.9 / 46.8 | 61.2 / 64.5 |
| 33 | 90/114 | 33.4 / 35.7 | 46.5 / 48.6 | 63.0 / 66.4 |
| 34 | 127/181 | 34.7 / 37.3 | 48.1 / 50.5 | 65.0 / 68.4 |
| 35 | 228/276 | 36.1 / 38.9 | 49.8 / 52.5 | 66.9 / 70.5 |
| 36 | 446/551 | 37.7 / 40.5 | 51.6 / 54.3 | 68.9 / 72.4 |
| 37 | 928/1113 | 39.3 / 41.9 | 53.3 / 55.9 | 70.7 / 74.1 |
| 38 | 2769/3110 | 40.8 / 43.1 | 54.8 / 57.3 | 72.2 / 75.5 |
| 39 | 5733/6028 | 42.3 / 44.5 | 56.3 / 58.8 | 73.7 / 77.0 |
| 40 | 6662/6814 | 43.8 / 45.7 | 57.7 / 60.1 | 75.3 / 78.5 |
| 41 | 4580/4364 | 44.9 / 46.4 | 58.9 / 60.9 | 76.8 / 79.6 |
| 42 | 1145/1162 | 45.7 / 46.5 | 59.7 / 61.2 | 77.8 / 80.1 |
| 43 | 61/57 | 46.4 / 46.5 | 60.5 / 61.2 | 78.6 / 80.5 |
| 44 | 6/2 | 46.8 / 46.4 | 60.9 / 61.2 | 79.1 / 80.7 |

S (coefficient of variation) 0.29 → 0.20 (girls), 0.26 → 0.21 (boys) from 22 to 44 wk.

- Term medians: boys 60.2 cm, girls 57.7 cm (§3, pdf p. 4). Table 2 means: boys 60.0 (SD
  13.3), girls 57.8 (12.7) cm, p < 0.001.
- Growth fastest at 31–39 wk: 1.5–1.9 cm/week (boys), 1.4–1.8 (girls); maximum median
  increments 1.92 cm at 35 wk (boys), 1.75 cm at 36 wk (girls); "only a small increase in
  length was observed after term" (pdf p. 4).
- P90 ≈ 1.7–2 × P10 throughout (pdf p. 4).
- Text error: "From the 23rd to the 43rd gestational week median length varied from 34.6 cm
  to 61.2 cm for boys and from 33.3 cm to 60.5 cm for girls" — 34.6 and 33.3 are the
  **22-week** values in Table 1.
- **n before 32 weeks is 4–55 per sex per week**; the early rows are smoothed curves through
  very few cords (`inferred` caution).
- Associations (multiple regression, n = 44,677): birth weight, placental weight (includes
  cord and membranes), GA, female sex (shorter), parity, maternal BMI, GDM (longer),
  maternal age, previous miscarriages (longer), placental abruption (shorter) (Table 3,
  pdf p. 5). Worked example: 40 wk, 4 kg, placenta 700 g, BMI 24, age 30 → ≈ 64 cm for a boy
  with three siblings, ≈ 60 cm for a first-born girl (pdf p. 4). `modelled`.
- Stretch ("tension") theory mentioned as background (`cited`, pdf p. 2); the parity, GDM
  and BMI associations are read by the authors as consistent with uterine size (pdf p. 5,
  `inferred`).

### 9c. Against Linde 2018 S1 Table (note 23, addendum)

LIN medians are split by sex × parity from 28 wk; GEO by sex only. Both GA-by-week at birth,
mostly ultrasound-dated.

| GA wk | LIN median (all, 17–27 wk; else girl-first … boy-later) | GEO median girl / boy | LIN P10 / P90 (17–27 wk) | GEO P10 / P90 g / b |
| --- | --- | --- | --- | --- |
| 24 | 34.8 | 35.3 / 36.5 | 22.2 / 51.9 | 24.6–25.9 / 50.7–51.7 |
| 27 | 39.7 | 38.3 / 39.6 | 26.7 / 56.7 | 27.0–28.0 / 53.6–56.2 |
| 28 | 40.5 … 42.1 | 39.4 / 40.8 | — | — |
| 32 | 46.3 … 49.0 | 44.9 / 46.8 | — | — |
| 36 | 51.9 … 55.5 | 51.6 / 54.3 | — | — |
| 38 | 54.7 … 58.8 | 54.8 / 57.3 | — | — |
| 40 | 57.5 … 62.1 | 57.7 / 60.1 | — | — |
| 42 | 60.3 … 65.3 | 59.7 / 61.2 | — | — |

Agreements (`inferred` comparison): medians within ≈ 1–2 cm from 24 to 40 wk; GEO's girls
match LIN's first-born girls almost exactly at 36–40 wk (51.6 vs 51.9; 54.8 vs 54.7; 57.7 vs
57.5); boys longer in both; LIN's statement that its ranges "do not differ significantly"
from GEO (note 23 §3b) holds for 24–40 wk.
Disagreements: (1) **post-term**: GEO's boys' median stops at 61.2 cm from 42 to 44 wk and
girls' slows to < 1 cm/week; LIN keeps rising ≈ 1.4 cm/week to 42 wk (later-born boys 65.3
cm). (2) **sex before 28 wk**: GEO's smoothed curves split by sex from 22 wk (on 4–55 cords
per week); LIN found no significant sex effect below 29 wk. (3) GEO ignores parity, which
LIN shows moves the median ≈ 1–2 cm. (4) GEO starts at 22 wk; LIN's 17–21 wk rows are
probably extrapolated (note 23 addendum); neither measures a cord in utero.

## 10. Corrections to earlier notes

Earlier notes are left unedited; where they differ, these statements hold.

**Note 06 ("Fetal capacities by week")**

1. EV25 row "First appearance of foetal behaviour (deVries 1982; DiPietro 2008)", marked
   "convention not stated (... the cited de Vries studies are not held)". DV82 is now read:
   the convention is **postmenstrual (LMP, checked by CRL)**, n = 11, 60-min weekly sessions
   (§2a). EV25's dates are DV82's *earliest* first-occurrence per pattern written as ordinal
   weeks ("7th week" for DV82's 7+4, which lies in the 8th week), so EV25 shifts each date
   ≈ 1 week early on top of the LMP/PF offset. "Finger movement 12th", "burrowing movements
   14th", "eye movements 16th" are not DV82 data (§2g). PF dates: §2b.
2. "Yawning: fetuses yawn from 12 weeks" (PIO22) — DV82 earliest yawn 11+3 GA, DV85 saw 2
   yawns at 11 wk in 12 fetuses; EIN21 says 12; PIO10 not before 15 (§2g).
3. "Generalized body and limb movements: 9–10 weeks" (HB-24, Einspieler 2012) — DV82: GMs
   8+3–9+4, isolated limbs 9+2–12+2; LUC08 (transvaginal, IVF-dated): GMs with variation
   from 9–10 wk, sideways bending from 7+2 (§3b). HB-24's 9–10 matches LUC08's definition of
   GM, not DV82's.
4. Hearing onset rows: GER00 (`cited`): auditory responsiveness "begins about the 24th week";
   Hepper & Shahidullah 1994 (450 fetuses): one response to 0.5 kHz at 19 wk, 96 % responding
   to 0.25/0.5 kHz at 27 wk, 1.0 kHz from 29 wk, 3.0 kHz from 31 wk, 100 % at 33–35 wk;
   Birnholz & Benacerraf 1983 (236): blink responses "from 16 to 32 weeks" (§5e). The
   "16 weeks (López-Teijón 2015)" and EV25 "16th week" figures remain single-source; the
   frequency-by-week sequence is the better-supported picture.
5. "Habituation, learning (Hepper 1996 ...)", week not given — HEP96 now read: habituation
   earliest 22–23 wk (`cited`, Leader 1982); conditioning in 10/19 fetuses at 32–39 wk (own,
   unpublished in HEP96); TV-tune recognition at 37 wk but not 30 wk; retained 2–4 days after
   birth, gone at 21 days (own). HEP96 gives no n for the tune studies (§4).
6. "Mother's voice also reaches the fetus through spine and pelvis bone conduction; pelvis
   resonates at 2500–3000 Hz" (HW) — GER00's bone conduction is the route from the
   **amniotic fluid into the fetal inner ear** (sheep, hooded-head test), not transmission
   through the mother's skeleton; nothing in GER00 supports a 2.5–3 kHz pelvic resonance;
   GER00 has energy above 0.5 kHz reduced 40–50 dB at the fetal cochlea (sheep) (§5c).
7. EV25 womb sound "mainly below 100 Hz and 60–90 dB, high frequencies above 200 Hz ...
   maximum of 40 dB" (note 21 item 7) — matches GER00's citation of Gagnon et al. (human, in
   labour, hydrophone by the fetal neck): 60 dB at 0.1 kHz, < 40 dB at ≥ 0.2 kHz; and GER00's
   sheep figure (up to 90 dB SPL below 0.1 kHz). So EV25's numbers have a source outside
   Querleu, but mixed species and no weighting (§5g).
8. "Response to maternal stress ... (DiPietro 2002)" — DIP06 (n = 195, Lima) adds the
   opposite direction at second-by-second scale: fetal movement **precedes** small rises in
   maternal heart rate (lag 2 s) and skin conductance (lag 3 s), peak r 0.04–0.06; no
   maternal–fetal heart-rate synchrony at all (§6).
9. "Startle ... brainstem-generated" (PIO) — the spinal/brainstem origin of the earliest
   movements is `inferred` from animal work and timing in DVF06 and LUC08; no human
   recording (§3d).
10. "Isolated arm and leg movements 9th" (EV25) vs EIN21 "10–11wks" — DV82 earliest 9+2,
    LUC08 8.1 (arm) / 8.6 (leg) (§2b, §3b).

**Note 07**

11. §2e: "INTERGROWTH-21st or the WHO fetal growth charts — these use **GA by ultrasound**".
    Wrong for IG14 as for WHO (note 23 item 1): IG14 uses **LMP-based GA**, admitted only if
    certain LMP, regular 24–32-day cycle, and CRL at 9+0–13+6 within 7 days (§7a). IG14 is now
    read; its fetal paper has no CRL, no EFW, no humerus.
12. §2e row 17–20 PF ("the mother can feel movements of the fetus" in month 5, SAD): EIN21
    quickening 14–22 wk GA (`cited`); DV82 "after 16–18 weeks of pregnancy" (`cited`).
    Mothers feel 82 % of movements involving trunk and limbs, 56 % of limb-only ones, 51 % of
    movements < 1 s (DVF06, `cited`).
13. `post.cord` "50–60 cm long at birth" (SAD) — GEO14 (Finland, n = 47,284): term median
    60.2 cm boys, 57.7 cm girls; at 40 wk P10–P90 43.8–75.3 (girls), 45.7–78.5 (boys). Agrees
    with LIN S1 (note 23 addendum). "50–60 cm" is the lower half of normal.

**Note 14**

14. "The de Vries et al. papers are not held in the library" — 1982, 1985, 1988 now read
    (§2). Note 14 cites "1982, 1984, 1988"; the 1984 item is a book chapter (LUC08 ref. 13);
    the quantitative paper is 1985.
15. Swallowing row: "cites de Vries et al. for 11" — DV82 Fig. 9: earliest sucking +
    swallowing 12+4, latest 14+4; DV82 itself matches Hooker's 12.5 wk. **De Vries never gave
    11.** DVF06's Fig. 2 bar for "Suck and swallow" starting at 9 wk contradicts DV82 too
    (§3a).
16. Yawning row: "de Vries et al. (and EV25) say 12 weeks" — DV82 earliest 11+3 (DV85: yawns
    at 11, 12, 13 wk). The disagreement with PIO10 (not before 15) is 3.5 weeks, not 3.
17. Startles row: PIO10's claim that up to 13 wk each GM is preceded by a startle within 1–2 s
    is **contradicted** by DV85 (6 fetuses, 8–19 wk: 807 startles in the 10 s before GM
    onsets, 864 in the 10 s after, 539 during: "no special relationship"). PIO10's startle
    peak at 13 wk vs DV85 median peak ≈ 42/h at 9 wk, ≈ 14/h from 14 wk (§2c, §2g).
18. General movements row: "peak 10–11, decline to 15, then steady" — DV85: rise 2 % → 12.5 %
    (8 → 10 wk), plateau 11.5–15.5 % of time 10–19 wk; DV88: 9 % at 21, 7 % at 29, 4 % at 37 wk.
    No decline before 20 wk in DV's data (§2c).
19. Localized movements "outnumber general movements from 13–14 (crossover 13)" — DV88 Table
    I ranks GM first at every week 8–19 (units differ: GM in % time vs counts; see §2g).
20. Heart-rate coupling row ("to 20–22 weeks movement is not accompanied by heart-rate
    acceleration") — DIP06: FM–FHR cross-correlation already present at 20 wk (peak r 0.098),
    rising to 0.267 at 38 wk; lag settles at 5 s from 24 wk; Baltimore sample: weak and diffuse
    with a 16-s lag before 28 wk (§6b). "Not accompanied" should read "weakly and loosely
    coupled".
21. Eye movements (PIO10 16–18 wk): DV82 incidental 18–20; DVF06 14 wk (de Elejalde 1985);
    EIN21 15–17 wk; eyelid opening 26 wk (DVF06) or blinking 23–26 wk (EIN21) — compatible
    with PIO10's 23–24 for lid opening.
22. Hiccups "agrees with de Vries et al. (9 weeks)" — DV82 earliest 8+5, latest 10+2; DV85:
    present in all fetuses 10–17 wk, median ≈ 100/h 11–17 wk, interval 1–3 s (15–60/min).
23. "Later corrections — hearing onset still open" — GER00 adds the frequency-by-week series
    (item 4); onset remains a range 16–24 wk depending on method and stimulus.

**Note 21 (§7 Parga; §10)**

24. §7b/§8 item 7: "the dB figures all trace to Querleu" — GER00 provides a second lineage
    (Gainesville): sheep internal noise up to 90 dB SPL < 0.1 kHz; human level by the fetal
    neck 60 dB at 0.1 kHz, < 40 dB ≥ 0.2 kHz (Gagnon, in labour); low-pass ≈ 6 dB/octave;
    < 5 dB loss or ≈ 5 dB gain below 0.2 kHz; ≈ 20 dB loss by 4 kHz (§5). The overall "70–90
    dB" remains Querleu's alone; GER00's only human level is lower.
25. Parga's "maternal voice amplified ≈ 5 dB, 60–75 dB" (cited Richards 1992): GER00 cites
    Richards 1992 but **does not repeat these numbers**; it gives no maternal-voice level.
26. §10: "Georgiadis et al. 2014 ... the sources to fetch" — read (§9). "Calibrated
    intrauterine sound levels (Querleu 1988, Richards 1992, Benzaquen 1990, Gerhardt & Abrams
    1996 — none held)": a later Gerhardt & Abrams review (2000) is now read; the primaries
    remain unread.

**Note 23**

27. §10 "Amniotic fluid volume in mL by gestational week ... Brace & Wolf 1989 ... none held"
    — **closed**: BW89 read; 50th percentile and 95 % band by week in §8c (`modelled` from
    BW89's own equation and SD; 705 pooled measurements). The MAG term figure (median 450 mL,
    17 women at elective caesarean, note 23 §7b) lies inside BW89's 95 % band at 38–40 wk
    (261–1,976 mL) and below its median (670–769 mL) (`inferred`).
28. §10 "Movement rates in hourly windows across 7–20 wk ... de Vries ... not held" — closed
    for 7–19 wk (§2c); still none 20–37 wk except GMs (DV88).
29. §6c / §8 item 7 (LU vs note 14 on GMs): DV85's plateau from 10 wk makes LU's "rise" from
    11 to 14 wk and PIO10's "decline" both deviations from the primary series; the strongest
    disagreement is LU's hiccup incidence (22 %) vs DV85 (all fetuses 10–17 wk, ≈ 100/h)
    (§2g).
30. §3b note: "Georgiadis 2014 ... not held" — read; agreement with LIN holds 24–40 wk, not
    post-term (§9c).
31. §2d: "Intergrowth-21st (Papageorghiou 2014, cited) is the prescriptive alternative; it
    published no EFW" — confirmed for IG14; its centile tables are in an appendix not held
    (§7c).

## 11. Subjects, consent and ethics as the papers state them

| paper | subjects | consent / ethics as stated | locator |
| --- | --- | --- | --- |
| DV82 | 11 healthy nulliparae, "volunteered after a detailed explanation of the aim of the investigation"; 1 h ultrasound per week justified by the 1976 AIUM bio-effects statement (0.2 mW/cm², 0.7 J/cm²) | no ethics committee named; Princess Beatrix Foundation grant 80-1743 | pdf pp. 3, 21 |
| DV85 / DV88 | 12 healthy nulliparae (the 11 + 1); infants followed to 1.5 years; 10 further women for time-of-day scans | "volunteered"; no ethics statement | DV85 pdf p. 2; DV88 pdf p. 2 |
| DVF06 | review; 9,862 fetuses in 109 papers | not applicable | — |
| LUC08 | 18 IVF pregnancies | "providing written informed consent"; "approved by the medical ethical committee of the VU University Medical Centre" | pdf p. 2 |
| EIN21 | review; videos from earlier recordings | no ethics statement for the videos; funding FWF, Leibniz, Laerdal, Volkswagen; "no interests that might be perceived as posing a conflict" | pdf p. 6 |
| HEP96 | own and cited studies; no subject details | no ethics statement | — |
| GER00 | review; human studies cited; sheep experiments (anaesthesia, caesarean exteriorisation, implanted electrodes and hydrophones, 120-dB 16-h noise, cochleae harvested) | no ethics statement in the review; NIH HD 20084 and U.S. Army support | pdf pp. 1, 7–8 |
| DIP06 | 195 women in a zinc-supplementation RCT, impoverished district of Lima | consent and ethics approval not stated in the text read (`gap`); funding Nestlé Research Foundation, NICHD | pdf pp. 1–2 |
| IG14 | 4,607 enrolled (4,321 analysed), 8 countries | Oxfordshire REC "C" 08/H0606/139 and local committees; "Participants provided written consent"; Gates Foundation; Philips provided machines; two authors with Intelligent Ultrasound / Philips links | pdf pp. 2, 10 |
| BW89 | 705 volumes from 12 published studies, many measured at hysterotomy (i.e. surgical termination or caesarean; the paper does not say which) or by dye injection into the amniotic sac | none (secondary analysis); NIH HD23724 | pdf pp. 1–2 |
| GEO14 | 47,284 births, register | approval from the Ethics Committee of Kuopio University Hospital; "Only anonymous data was used and therefore, the informed consent of the registered individuals was not needed" | §2.1, pdf p. 2 |

The early amniotic-fluid volumes in BW89 (8–20 wk) can only come from hysterotomy or
amniocentesis-type dye studies; hysterotomy before viability means surgical termination
(`inferred`; BW89 does not discuss the provenance).

## 12. Still unanswered

- **IG14 centile tables** (appendix / website) — not held; values above are computed from
  Table 2. IG CRL standard (Papageorghiou 2014 *UOG*, IG ref. 49) not held.
- **De Vries 1987** (diurnal and other variations at 20–22 wk, *Early Hum Dev* 15:333) and
  **de Vries 1984** (Prechtl chapter) — not held; the diurnal claims rest on them.
- **Movement rates 20–37 wk for patterns other than GMs** with stated convention.
- **Startle–GM coupling at 1–2 s** (PIO10's claim) has not been tested at that window in any
  paper read.
- **LUC08's breathing at 8.1 wk** is not discussed by its authors; unconfirmed.
- **Human intrauterine sound levels with weighting and bandwidth**: Querleu 1988, Richards
  1992, Gagnon 1992, Benzaquen 1990 — none held. The mother's own voice level in utero: no
  measured figure in any paper read.
- **Vibroacoustic stimulation**: Abrams & Gerhardt's chapter in the same supplement (2000)
  not held; GER00 does not cover it.
- **Hepper's "Neighbours" n and statistics** (Hepper 1988 *Lancet*; 1991 *Irish J Psychol*),
  Hepper & Shahidullah 1994 (hearing development, 450 fetuses) as primaries — not held.
- **Amniotic fluid**: week convention of BW89's 12 source studies; fluid turnover
  (swallowing mL/day — EIN21's 500 mL/day is from a book, not traced; fetal urine);
  Magann 1997 and Ounpraseuth 2017 volume curves still not held.
- **Cord length in utero** (ultrasound) and post-term: LIN and GEO disagree after 41 wk.
- **DIP06 ethics statement** — not found in the pages read.

## 13. Cautions

- **Week conventions**: DV82–88, LUC08, EIN21, IG14, GEO14 count from LMP (stated); HEP96,
  GER00 (human), BW89, DVF06 do not define weeks. Sheep ages in GER00 are days of a 145-day
  gestation and cannot be mapped to human weeks.
- **Ordinal vs completed weeks**: "the 9th week" (EV25-style) = 8+0–8+6; "9 weeks" in DV82
  = 9+0 plus days; DVF06 and EIN21 draw whole-week bars or cells without saying which. This
  alone can shift a date by one week.
- **Figure readings**: DV82 Fig. 9 dots (± ≈ 1 day), DV85 Fig. 3 startle medians (± 2/h),
  DVF06 Fig. 2 bars (whole weeks), LUC08 Fig. 1 bars (± 0.1 wk), EIN21 Fig. 1 cells — all
  my readings of plots, marked `inferred`.
- **Small n**: DV82 11, DV85/88 12, LUC08 18 (73 × 15 min), HEP96 conditioning 19. DV's
  first-seen dates are the earliest in 11 fetuses seen weekly; a population onset may be
  earlier (resolution 1 week; LUC08 found SB a few days before DV82's JDMs).
- **Equipment**: DV used 3.5 MHz transabdominal linear array (1980s); LUC08 transvaginal
  3.8–7.5 MHz. Newer equipment moves first-seen dates earlier and splits categories (startle
  vs spine twitch).
- **Sound numbers**: no weighting anywhere in GER00; "spectral level" bandwidth unstated; the
  90 dB figure is sheep; human hydrophone data come from labour (after amniotomy or
  transcervical). Do not quote a single "womb loudness".
- **BW89 table is computed**: the paper prints equations and nomograms, not a table. The 95 %
  band is symmetric on the log scale (÷/× 2.57), so on a linear scale the upper limit is far
  above the median. The pooled data are 1960s–1970s, partly from terminations, partly
  digitised from other papers' figures.
- **IG14 values computed from equations** at exact weeks; the official tables (completed
  weeks) may differ by a few mm. IG BPD (outer–outer) ≠ WHO BPD (outer–inner).
- **GEO14 early weeks** rest on 4–55 cords per sex per week; LIN 17–21 wk rows are probably
  extrapolated. Both are cords of babies born at that week.
- **DIP06 effect sizes are tiny** (maternal–fetal r ≈ 0.04–0.06); significance comes from
  3,000-point series × 195 pairs. Not a perceptible "dialogue".
- **Interpretive claims** (supraspinal modulation at 9–10 wk; yawning for arousal and
  communication; index finger as antecedent of pointing; memory functions; maternal
  entrainment by fetal movement) are the authors' inferences and are marked as such.
