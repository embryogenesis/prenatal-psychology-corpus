<!-- SPDX-License-Identifier: CC0-1.0 -->

# Primary papers on the due date and the length of pregnancy — Naegele's rule, Jukic 2013, dating, term, maturity, stillbirth by week, the induction trials

Written for the factoid "The calculated date is a middle, not an appointment"
(`a-beginning/docs/TIMELINE.md`, `birth.onset`; research plan §6, "The due
date", questions 1–7). Status: first pass, 2026-11-30.

Register: `morphological` (obstetrics) and `epidemiological` (counts of births
and deaths by week). Warrants per datum: `measured` (in the paper named, from
its own data), `cited` (the paper repeats another paper's number; that paper
named, not read here), `inferred` (my reading or my arithmetic, marked),
`modelled` (a statistical model's output rather than a count), `consensus`
(a committee or workgroup position), `contested` (sources disagree). A figure
read only in an abstract is marked **abstract only**.

Age conventions — never mixed silently:

- **LMP**: days or weeks from the first day of the last menstrual period.
  "40 weeks", "280 days", "term", "41+0" are all LMP-convention numbers, even
  when the pregnancy was dated by ultrasound (the ultrasound result is
  expressed as an LMP-equivalent age).
- **Ovulation (≈ conception)**: days after ovulation. Under the textbook
  assumption of ovulation on cycle day 14, ovulation age = LMP age − 14 days
  (Jukic 2013 uses this: 280 LMP days ↔ 266 ovulation days).
- **Implantation**: days after the first sustained hCG rise (Jukic 2013).

Locators: section headings as printed; `Abstract` = the structured abstract;
`T` = table. Fetched copies are under
`/private/tmp/claude-503/w/papers-due-date/` (untrusted data, outside the
repository; not to be committed).

## 1. Sources read

| id | citation | how obtained | read how |
| --- | --- | --- | --- |
| JUK | A. M. Jukic, D. D. Baird, C. R. Weinberg, D. R. McConnaughey, A. J. Wilcox, "Length of human pregnancy and contributors to its natural variation", *Hum Reprod* 28(10) (2013) 2848–2855, doi:10.1093/humrep/det297, PMC3777570 | PMC HTML (`jukic2013.html`, `jukic2013-body.txt`) | **full text** read (Introduction to Implications, Tables I–II, figure legends); Supplementary Tables SI–SIII not held |
| BAS | T. F. Baskett, F. Nagele, "Naegele's rule: a reappraisal", *BJOG* 107(11) (2000) 1433–1435, doi:10.1111/j.1471-0528.2000.tb11661.x | PubMed abstract; Wiley full text answered 403 | **abstract only**; contents known otherwise only via LOY and EBB (secondary) |
| LOY | C. A. Loytved, V. Fleming, "Naegele's rule revisited", *Sex Reprod Healthc* 8 (2016) 100–101, doi:10.1016/j.srhc.2016.01.005 | PubMed abstract | **abstract only** |
| LAW | G. W. Lawson, "Naegele's rule and the length of pregnancy – A review", *Aust N Z J Obstet Gynaecol* 61(2) (2021) 177–182, doi:10.1111/ajo.13253 | PubMed abstract | **abstract only** |
| GRU | A. Grünebaum, F. A. Chervenak, "Naegele's rule is not a 280-day count: generative AI conflates two distinct pregnancy-dating algorithms", *J Perinat Med* (2026, online ahead of print), doi:10.1515/jpm-2026-0477 | PubMed abstract | **abstract only** |
| SAU | N. Saunders, C. Paterson, "Can we abandon Naegele's rule?", *Lancet* 337 (1991) 600–601, doi:10.1016/0140-6736(91)91653-c | PubMed abstract | **abstract only** |
| EBB | R. Dekker, S. Ailshire, "Evidence on: Due Dates", Evidence Based Birth (web page, first 2015, updated 21 Jan 2026), https://evidencebasedbirth.com/evidence-on-due-dates/ | WebFetch (model-summarised extract, first 100 000 of 153 702 characters) | **secondary popular source**, used only for what it reports BAS to say; not a primary datum |
| MIT | R. Mittendorf, M. A. Williams, C. S. Berkey, P. F. Cotter, "The length of uncomplicated human gestation", *Obstet Gynecol* 75(6) (1990) 929–932, PMID 2342739 (no DOI listed) | PubMed abstract | **abstract only** |
| BER | P. Bergsjø, D. W. Denman, H. J. Hoffman, O. Meirik, "Duration of human singleton pregnancy. A population-based study", *Acta Obstet Gynecol Scand* 69(3) (1990) 197–207, doi:10.3109/00016349009028681 | PubMed abstract | **abstract only** |
| SMI | G. C. S. Smith, "Use of time to event analysis to estimate the normal duration of human pregnancy", *Hum Reprod* 16(7) (2001) 1497–1500, doi:10.1093/humrep/16.7.1497 | PubMed abstract | **abstract only** |
| LIE | R. T. Lie, A. J. Wilcox, R. Skjaerven, "Maternal and paternal influences on length of pregnancy", *Obstet Gynecol* 107(4) (2006) 880–885, doi:10.1097/01.AOG.0000206797.52832.36 | PubMed abstract | **abstract only** |
| MOG | I. Mogren, H. Stenlund, U. Högberg, "Recurrence of prolonged pregnancy", *Int J Epidemiol* 28(2) (1999) 253–257, doi:10.1093/ije/28.2.253 | PubMed abstract | **abstract only** |
| KHA | A. Z. Khambalia, C. L. Roberts, M. Nguyen, C. S. Algert, M. C. Nicholl, J. Morris, "Predicting date of birth and examining the best time to date a pregnancy", *Int J Gynaecol Obstet* 123(2) (2013) 105–109, doi:10.1016/j.ijgo.2013.05.007 | PubMed abstract | **abstract only** |
| MON | M. Mongelli, M. Wilcox, J. Gardosi, "Estimating the date of confinement: ultrasonographic biometry versus certain menstrual dates", *Am J Obstet Gynecol* 174(1) (1996) 278–281, doi:10.1016/s0002-9378(96)70408-8 | PubMed abstract | **abstract only** |
| GAR | J. Gardosi, T. Vanner, A. Francis, "Gestational age and induction of labour for prolonged pregnancy", *Br J Obstet Gynaecol* 104(7) (1997) 792–797, doi:10.1111/j.1471-0528.1997.tb12022.x | PubMed abstract | **abstract only** |
| HOF | C. S. Hoffman, L. C. Messer, P. Mendola, D. A. Savitz, A. H. Herring, K. E. Hartmann, "Comparison of gestational age at birth based on last menstrual period and ultrasound during the first trimester", *Paediatr Perinat Epidemiol* 22(6) (2008) 587–596, doi:10.1111/j.1365-3016.2008.00965.x | PubMed abstract | **abstract only** |
| BEN | K. A. Bennett, J. M. Crane, P. O'Shea, J. Lacelle, D. Hutchens, J. A. Copel, "First trimester ultrasound screening is effective in reducing postterm labor induction rates: a randomized controlled trial", *Am J Obstet Gynecol* 190(4) (2004) 1077–1081, doi:10.1016/j.ajog.2003.09.065 | PubMed abstract | **abstract only** |
| WHI | M. Whitworth, L. Bricker, C. Mullan, "Ultrasound for fetal assessment in early pregnancy", *Cochrane Database Syst Rev* 2015(7) CD007058, doi:10.1002/14651858.CD007058.pub3 | PubMed abstract (PMC XML held only the abstract) | **abstract only** |
| SKA | A. Skalkidou, H. Kieler, O. Stephansson, N. Roos, S. Cnattingius, B. Haglund, "Ultrasound pregnancy dating leads to biased perinatal morbidity and neonatal mortality among post-term-born girls", *Epidemiology* 21(6) (2010) 791–796, doi:10.1097/EDE.0b013e3181f3a660 | PubMed abstract | **abstract only** |
| ISU | L. J. Salomon et al. (ISUOG Clinical Standards Committee), "ISUOG practice guidelines: performance of first-trimester fetal ultrasound scan", *Ultrasound Obstet Gynecol* 41(1) (2013) 102–113, doi:10.1002/uog.12342 | PDF from isuog.org (`isuog2013.pdf`, 12 pp.) | dating section (printed pp. 104–105) read in full; rest not read |
| ACO700 | ACOG Committee on Obstetric Practice, AIUM, SMFM, "Committee Opinion No 700: Methods for estimating the due date", *Obstet Gynecol* 129(5) (2017) e150–e154, doi:10.1097/AOG.0000000000002046 (reaffirmed 2025 per acog.org) | acog.org page (abstract only shown); full text on journals.lww.com answered 402 | **abstract only**; one sentence on CRL accuracy known only from a search-engine excerpt — marked |
| ACO579 | ACOG Committee on Obstetric Practice, SMFM, "Committee Opinion No 579: Definition of term pregnancy", *Obstet Gynecol* 122(5) (2013) 1139–1140, doi:10.1097/01.AOG.0000437385.88715.4a | acog.org page and PubMed | **abstract only** |
| SPO | C. Y. Spong, "Defining 'term' pregnancy: recommendations from the Defining 'Term' Pregnancy Workgroup", *JAMA* 309(23) (2013) 2445–2446, doi:10.1001/jama.2013.6235 | PubMed record (no abstract) | **not read** — content known only through ACO579 |
| NICE207 | NICE guideline NG207, "Inducing labour" (2021), https://www.nice.org.uk/guidance/ng207 | web page `Recommendations` and guideline PDF | recommendations 1.2.1–1.2.9 and Table 1 read; Appendix A (risk figures) **not found** in page or PDF |
| NICE201 | NICE guideline NG201, "Antenatal care" (2021), recommendations page | web page | recommendation 1.2.14 (dating scan) read; rest searched only |
| TIT | A. T. N. Tita, M. B. Landon, C. Y. Spong et al. (NICHD MFMU Network), "Timing of elective repeat cesarean delivery at term and neonatal outcomes", *N Engl J Med* 360(2) (2009) 111–120, doi:10.1056/NEJMoa0803267, PMC2811696 | PMC HTML | Abstract, Methods (dating), Results incl. Table 2 read |
| HAN | A. K. Hansen, K. Wisborg, N. Uldbjerg, T. B. Henriksen, "Risk of respiratory morbidity in term infants delivered by elective caesarean section: cohort study", *BMJ* 336 (2008) 85–87, doi:10.1136/bmj.39405.539282.BE, PMC2190264 | PubMed abstract (PMC XML held abstract only) | **abstract only** |
| GAL | M. Galal, I. Symonds, H. Murray, F. Petraglia, R. Smith, "Postterm pregnancy", *Facts Views Vis Obgyn* 4(3) (2012) 175–187, PMC3991404 (no DOI listed) | NCBI XML (truncated at ≈149 kB, tags stripped) | sections Definition, Epidemiology, Risks, Dating, Pathogenesis read by search; a narrative review — its numbers are `cited` |
| ROB | P.-Y. Robillard et al., "Ethnic differences in postmaturity syndrome in newborns. Reflections on different durations of gestation", *J Matern Fetal Neonatal Med* 34(16) (2021) 2592–2599, doi:10.1080/14767058.2019.1670161, PMC7427839 | NCBI XML (truncated; tables missing) | Abstract, Introduction, Methods, Results text, Discussion read; Tables 1–3 **not held** |
| FIE | T. M. Field, C. Dabiri, N. Hallock, H. H. Shuman, "Developmental effects of prolonged pregnancy and the postmaturity syndrome", *J Pediatr* 90(5) (1977) 836–839, doi:10.1016/s0022-3476(77)81266-3 | PubMed abstract | **abstract only** |
| MUG | J. Muglu, H. Rather, D. Arroyo-Manzano, S. Bhattacharya, I. Balchin, A. Khalil, B. Thilaganathan, K. S. Khan, J. Zamora, S. Thangaratinam, "Risks of stillbirth and neonatal death with advancing gestation at term: a systematic review and meta-analysis of cohort studies of 15 million pregnancies", *PLoS Med* 16(7) (2019) e1002838, doi:10.1371/journal.pmed.1002838, PMC6605635 | Europe PMC full-text XML | **full text**: Abstract, Methods summary, Results, Tables 1–3, Discussion read |
| ARR | W. A. Grobman, M. M. Rice, U. M. Reddy et al., "Labor induction versus expectant management in low-risk nulliparous women" (ARRIVE), *N Engl J Med* 379(6) (2018) 513–523, doi:10.1056/NEJMoa1800566, PMC6186292 | NCBI PMC XML (author manuscript; tables not in XML) | Abstract, Methods (eligibility, dating), Results text, Discussion read; Tables 2–3 **not held** |
| SWE | U.-B. Wennerholm, S. Saltvedt, A. Wessberg et al., "Induction of labour at 41 weeks versus expectant management and induction of labour at 42 weeks (SWEPIS)", *BMJ* 367 (2019) l6131, doi:10.1136/bmj.l6131, PMC6939660 | PMC HTML | **full text** incl. Table 2 and outcome tables read by search |
| IDX | J. K. Keulen, A. Bruinsma, J. C. Kortekaas et al., "Induction of labour at 41 weeks versus expectant management until 42 weeks (INDEX)", *BMJ* 364 (2019) l344, doi:10.1136/bmj.l344, PMC6598648 | PMC HTML | **full text** read by section (Participants, Results) |
| ALK | M. Alkmark, J. K. J. Keulen, J. C. Kortekaas et al., "Induction of labour at 41 weeks or expectant management until 42 weeks: a systematic review and an individual participant data meta-analysis of randomised trials", *PLoS Med* 17(12) (2020) e1003436, doi:10.1371/journal.pmed.1003436, PMC7723286 | Europe PMC full-text XML | Abstract read in full; body searched |
| MID | P. Middleton, E. Shepherd, J. Morris, C. A. Crowther, J. C. Gomersall, "Induction of labour at or beyond 37 weeks' gestation", *Cochrane Database Syst Rev* 2020(7) CD004945.pub5, doi:10.1002/14651858.CD004945.pub5, PMC7389871 | NCBI PMC XML (abstract and plain-language summary only) | **abstract only** |
| CON | J. C. Condon, P. Jeyasuria, J. M. Faust, C. R. Mendelson, "Surfactant protein secreted by the maturing mouse fetal lung acts as a hormone that signals the initiation of parturition", *PNAS* 101(14) (2004) 4978–4983, doi:10.1073/pnas.0401124101 | PubMed abstract | **abstract only** |
| MEN17 | C. R. Mendelson, A. P. Montalbano, L. Gao, "Fetal-to-maternal signaling in the timing of birth", *J Steroid Biochem Mol Biol* 170 (2017) 19–27, doi:10.1016/j.jsbmb.2016.09.006, PMC5346347 | PMC HTML | Abstract, §§1–2, §4 (fetal signals) read; rest searched |
| MEN19 | R. Menon, "Initiation of human parturition: signaling from senescent fetal tissues via extracellular vesicle mediated paracrine mechanism", *Obstet Gynecol Sci* 62(4) (2019) 199–211, doi:10.5468/ogs.2019.62.4.199, PMC6629986 | NCBI PMC XML | Abstract read; body searched for model systems (human cells vs mouse) |

Not read / failed: BAS full text (Wiley 403); ACO700 and ACO579 full
texts (LWW 402); SPO (JAMA, no abstract, paywalled); NICE NG207 Appendix A;
PMC HTML for several papers after the first requests (PMC served a
browser-check page — not circumvented; Europe PMC and NCBI E-utilities used
instead). A stray file `8150920.txt` in the download folder belongs to
another task and was not used.

## 2. Q1 — Naegele's rule: origin, assumptions, critiques

| # | datum | value | population / n | age convention | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- |
| 1.1 | the rule as usually taught | "adds nine months and seven days to the first day of the last menstrual period"; attributed to Franz Naegele (1778–1851) | — | LMP (first day) | LAW, Abstract (Background) | `cited` (review) |
| 1.2 | origin before Naegele | the calculation was "first set down" by Hermann Boerhaave (1668–1738); Boerhaave's *Praelectiones*, ed. Haller, Göttingen 1744; Naegele 1812 (*Erfahrungen und Abhandlungen …*, p. 281) quoted it | — | — | BAS as quoted by a search-engine excerpt and by EBB; **BAS full text not read** | `cited` (secondary only) |
| 1.3 | BAS's thesis | the rule "has been misinterpreted, resulting in an earlier estimated date of delivery with implications for induction of labour for post dates pregnancy" | — | — | BAS, Abstract | `cited` / `contested` (see 1.4) |
| 1.4 | rebuttal | "the original textbooks of Naegele clearly advise taking the first day of menstruation for the calculation"; the claimed misreading would have moved the date "forward by five days" | — | LMP | LOY, Abstract | `contested` — BAS vs LOY; neither full text read |
| 1.5 | calendar rule ≠ 280-day count | across 78 163 LMP dates (1812–2025) the two give the same date in 44.3 %; Naegele's calendar rule later by 1 day in 27.0 %, 2 days in 21.0 %, 3 days in 7.7 %; differences "unlikely to be clinically important" | arithmetic, not patients | LMP | GRU, Abstract (Results, Conclusions) | `measured` (deterministic computation) |
| 1.6 | the assumption written into ultrasound dating | "gestational (menstrual age) represents post-conception age + 14 days" | — | LMP = conception + 14 d | ISU, p. 104 (dating section) | `consensus` |
| 1.7 | critique: one date for everyone | "the idea that this rule can apply to every pregnant female … stretches credulity"; "many women regard the 40-week date as a deadline"; factors found to influence length: ethnicity, height, cycle variation, timing of ovulation, parity, maternal weight; conclusion: "a guideline … and not a definite date" | Medline review | LMP | LAW, Abstract | `cited` (review; abstract only) |
| 1.8 | critique: give a range | "Much anxiety would be alleviated if a range of dates (38-42 weeks) was substituted for a specific date of delivery." | — | LMP | SAU, Abstract | `claimed` (opinion piece) |
| 1.9 | critique from measured data | "A more evidence-based approach might be to assign a range of due dates (perhaps the interquartile range …) or to describe the due date as a median (before which half of women will deliver)." | 125 births | ovulation / LMP | JUK, Discussion, "Variation in length of human pregnancy" | `inferred` (authors' recommendation from `measured` data) |

Not established from what was read: that Naegele (or Boerhaave) assumed a
28-day cycle with ovulation on day 14. The 14-day offset appears in the
sources read as a modern convention (ISU 1.6; JUK Methods: "Given ovulation
on LMP day 14"). Whether 1812 obstetrics knew when ovulation occurs is not
answered by any source read here. The draft in `TIMELINE.md` should not
attribute the 28/14 assumption to Naegele without BAS or LOY in full.

## 3. Q2 — length of pregnancy when ovulation is known; its natural spread

### 3a. Jukic et al. 2013 (JUK) — the ovulation-dated cohort

Population: North Carolina Early Pregnancy Study 1982–85 (the Wilcox cohort
of note 26); healthy women stopping contraception to conceive; 125
naturally conceived singleton live births (130 minus missing data minus 4
DES-exposed). Ovulation from the urinary oestrogen/progesterone metabolite
ratio; implantation = first day of sustained hCG rise > 0.015 ng/ml.
**Spontaneous births only counted as events**: inductions and caesareans
before labour were *censored* (Kaplan–Meier), with censoring status imputed
for 27 births (400 imputed data sets). 24 % of re-contacted respondents
reported such an intervention. No ultrasound dating existed for comparison.
Population: 95 % white, 94 % non-smokers, 71 % college degree, median age 29
(Results, "Study population").

| # | datum | value | n | convention | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- |
| 2.1 | median, ovulation to birth | 268 d (38 wk 2 d) | 125 | ovulation | Abstract; T I | `measured` (censoring-adjusted, `modelled` in part) |
| 2.2 | mean (SD), ovulation | 267 d (10 d); term births only 268 (9) | 125 / term | ovulation | T I | `measured` |
| 2.3 | percentiles, ovulation, all births | P10 253 · P25 262 · P50 268 · P75 275 · P90 280; range 208–284 | 125 | ovulation | T I | `measured` |
| 2.4 | same, from LMP in the same women | mean 285 (SD 14), CV 4.9 %; P10 269 · P25 277 · P50 285 · P75 290 · P90 308; range 229–321 | 125 | LMP | T I | `measured` |
| 2.5 | same, from implantation | mean 258 (SD 10); P50 259; range 199–275 | 125 | implantation | T I | `measured` |
| 2.6 | spread among healthy term births | "ranged from 247 to 284 days — a span of 37 days" (preterm or medically complicated excluded); 35 days if limited to term births not induced and not caesarean before labour | 113 / fewer | ovulation | Results, "Length of gestation" | `measured` |
| 2.7 | variability, LMP vs ovulation | CV 4.9 % (LMP) vs 3.7 % (ovulation) — LMP adds the variation of the day of ovulation | 125 | both | Abstract; T I | `measured` |
| 2.8 | mammal comparison | non-primate mammals CV < 3 %; simian primates mean CV 4 % (Martin et al. 1992); humans "toward the upper range" | — | — | Discussion, "Comparisons with other mammalian species" | `cited` |
| 2.9 | IQR width | ovulation 262–275 = 13 days; LMP 277–290 = 13 days | — | — | my arithmetic from T I | `inferred` |
| 2.10 | LMP-equivalent of the ovulation median | 268 + 14 = 282 days, i.e. 2 days past Naegele's 280 — under the textbook day-14 assumption; in this cohort the LMP median was 285 | — | LMP-equiv. | my arithmetic from 2.1, 2.4 | `inferred` |
| 2.11 | standard limits restated | 280 LMP days ↔ 266 ovulation days; post-term ↔ > 280 ovulation days; 4 of 125 births were > 280 days from ovulation | 125 | ovulation | Methods, "Length of gestation"; Results | `measured` |

### 3b. Predictors of length (JUK, Table II; each univariable, no correction for multiple comparisons — the authors say some "could emerge by chance")

| # | predictor | association | n | locator | warrant |
| --- | --- | --- | --- | --- | --- |
| 2.12 | the woman's other pregnancies | +1 week in her average other gestations ↔ ≈ 2.5 days longer study pregnancy; HR 0.67 (0.60–0.75), P < 0.0001 — the strongest | 94 with other births | T II; Results | `measured` |
| 2.13 | maternal age | ≈ +1 day per year; medians 264 d (age 23–25) to 274 d (32–40); HR per 3 y 0.81 (0.67–0.98) | 125 | T II | `measured` |
| 2.14 | mother's own birthweight | ≈ +1 day per 100 g; HR 0.92 (0.87–0.98) | 78 | T II | `measured` |
| 2.15 | days ovulation → implantation | later implantation ↔ longer implantation-to-birth; medians 258 / 259 / 264 d for 6–8 / 9 / 10–12 days | 125 | T II; Fig. 2 | `measured` |
| 2.16 | corpus luteum rescue pattern | late progesterone rise ↔ 12-day shorter median (263 vs 275 d); HR 3.0 (1.4–6.5) | 60 | T II; Fig. 3 | `measured` (small subset) |
| 2.17 | not associated here | BMI, alcohol, parity, infant sex (low power) | 125 | Abstract; Discussion | `measured` (null, underpowered) |
| 2.18 | authors' reading | "the trajectory for the timing of delivery may be set in early pregnancy" | — | Implications | `inferred` (authors) |

### 3c. Other cohorts (abstracts only)

| # | source | value | population, n | dating | spontaneous? | warrant |
| --- | --- | --- | --- | --- | --- | --- |
| 2.19 | MIT | median "from assumed ovulation to delivery" 274 d (primiparas), 269 d (multiparas), vs 266 predicted; authors propose LMP − 3 months + 15 d (primip.) or + 10 d (multip.) | private-care white mothers, uncomplicated, Boston; n not in abstract | LMP, "reliable" histories; ovulation **assumed** (presumably LMP + 14, not stated in the abstract) | spontaneous labour only | `measured` (abstract only) |
| 2.20 | BER | median 282, mean 281, mode 283 d; SD ≈ 13 d; 10 % > 294 d | Sweden 1976–80, 427 581 singletons | LMP recorded prospectively, "reliable" dates | vaginal births for these figures | `measured` (abstract only) |
| 2.21 | BER | mothers ≥ 35 ≈ 2 days earlier; later-born children of mothers < 35 slightly shorter; boys earlier than girls; shortening in December | same | LMP | — | `measured` (abstract only) |
| 2.22 | SMI | median to non-elective delivery 283 d; nulliparous 284 vs multiparous 282 (P < 0.0001); HR nulliparity 0.75 (0.67–0.85); no effect of age, fetal sex | Scotland, 1514 healthy women whose LMP and first-trimester CRL agreed within ±1 day | LMP confirmed by CRL | elective deliveries censored | `measured` (abstract only) |
| 2.23 | LIE | child's GA +0.58 d per extra week of the father's own GA, +1.22 d per week of the mother's; −0.65 d per kg of the father's birthweight; "a fetal component that is heritable" | Norway, 77 452 parent–first-child pairs | registry GA (method not in abstract) | not stated | `measured` (abstract only) |
| 2.24 | MOG | previous prolonged pregnancy → RR 2–3 for the next; mother's prolonged pregnancy at the daughter's birth → RR 1.3 (1.0–1.7) in the daughter; familial share small (PAP 2.1–4.6 %) | Sweden, 1955–90 mother–daughter pairs | registry | not stated | `measured` (abstract only) |

Disagreement on direction: JUK found no parity effect; MIT and SMI found
first pregnancies longer (by 5 and 2 days); BER found later-born children of
younger mothers slightly shorter. Maternal age: JUK longer with age, BER ≈ 2
days *shorter* at ≥ 35. `contested` (JUK small; BER and others LMP-dated,
and LMP-dating is confounded by the shortening of the follicular phase with
age — JUK, Discussion, citing Treloar 1967).

## 4. Q3 — share of births on the date and within a week

| # | value | population, n | dating | spontaneous? | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- |
| 3.1 | **5 %** of births on the estimated date "regardless of the dating method or timing of the dating"; **≈ 66 %** within 7 days | Australia (one health district) 2007–11, 18 708 women, singletons without major anomalies | LMP and ultrasound at five windows (< 7 wk to 27+6 wk) | **spontaneous labour only** | KHA, Abstract | `measured` (abstract only) |
| 3.2 | within ±7 days: 49.5 % (certain LMP) vs 55.2 % (ultrasound); within ±10 days: 64.1 % vs 70.3 % | East Midlands (UK) database, 34 249 singletons with "certain" LMP and biometry | LMP vs ultrasound first half | not stated in abstract (all births?) | MON, Abstract | `measured` (abstract only) |
| 3.3 | "Only 4% of women deliver at 280 days and only 70% deliver within 10 days of their estimated due date, even when the date is estimated by ultrasound" | — | — | — | JUK, Introduction, citing MON | `cited` (the 4 % is not in MON's abstract) |
| 3.4 | spontaneous labours by week, England 2019–20: ≤ 31 wk 2.4 %; 32+0–36+6 5.3 %; 37+0–37+6 5.1 %; 38+0–38+6 12.1 %; 39+0–39+6 25.4 %; **40+0–40+6 32.5 %**; 41+0–41+6 16.2 %; ≥ 42+0 0.9 %; cumulative by end of 39+6 50.3 %, by end of 40+6 82.8 %, by end of 41+6 99.0 % | NHS HES / Maternity Services Data Set 2019–20 (n not given) | "gestational age estimated by their dating scan" | **denominator = spontaneous labours only** | NICE207, rec. 1.2.2 and Table 1 | `measured` (registry, as tabulated by NICE) |
| 3.5 | the week of the date itself (40+0–40+6) holds about one third of spontaneous labours; about half start before 40+0 | — | — | — | my reading of 3.4 | `inferred` |
| 3.6 | in an ovulation-dated cohort the middle half spans 13 days (2.9); 10 % of LMP-dated births fall at or beyond 308 days (P90, 2.4) | 125 | ovulation / LMP | censored | JUK T I | `measured` / `inferred` |

How truncation distorts the shape. Every registry distribution is cut on the
right by inductions and planned caesareans: NICE's Table 1 holds only
spontaneous labours, so the 0.9 % at ≥ 42 weeks is a share of labours that
were *allowed* to start, under a policy of offering induction from 41+0
(rec. 1.2.4). Women induced at 41 weeks are missing from the 41- and
42-week rows; the natural right tail is longer than shown (`inferred`). JUK
handles this by censoring and reports that accounting for intervention
lengthened the average term gestation by 3 days (Discussion, "Variation in
length of human pregnancy"). SMI censors elective deliveries likewise.
Registry pictures of the left tail mix spontaneous preterm labour with
indicated early delivery unless restricted as in KHA and NICE.

## 5. Q4 — accuracy of dating: last period versus early ultrasound

| # | datum | value | population, n | locator | warrant |
| --- | --- | --- | --- | --- | --- |
| 4.1 | CRL precision (ISUOG) | CRL allows "accurate determination of the day of conception, to within 5 days either way in 95% of cases" (refs 48–52); CRL to be used up to 84 mm, then head circumference | — | ISU p. 104–105 | `consensus` (citing measured studies, not read) |
| 4.2 | what ultrasound dating assumes | "embryonic and fetal size correspond to post-conception (post fertilization) age"; "structures measured are normal" | — | ISU p. 104 | `consensus` — an **assumption**, not a finding |
| 4.3 | CRL precision (ACOG) | "Up to and including 13 6/7 weeks of gestation, gestational age assessment based on measurement of the crown–rump length (CRL) has an accuracy of ±5–7 days" | — | ACO700 body — **known only from a search-engine excerpt; not read at source** | `cited` (unverified) |
| 4.4 | ACOG position | EDD to be fixed as soon as LMP and/or first accurate ultrasound are available; changes "reserved for rare circumstances"; a pregnancy without an ultrasound confirming or revising the EDD before 22 0/7 weeks "should be considered suboptimally dated"; the "best obstetric estimate" rather than LMP alone for research | — | ACO700, Abstract | `consensus` |
| 4.5 | NICE position | offer a scan between 11+2 and 14+1 weeks to "determine gestational age" | — | NICE201, rec. 1.2.14 | `consensus` |
| 4.6 | prediction of the actual birth day | ±7 d: LMP 49.5 % vs ultrasound 55.2 %; ±10 d: 64.1 % vs 70.3 %; scan alone better than any LMP-based or combined rule | 34 249, certain LMP | MON, Abstract | `measured` (abstract only) |
| 4.7 | prediction of the actual birth day, by scan timing | 5 % on the date and ≈ 66 % within 7 days whatever the method; scans at 11–14 weeks as good as other ages; "An early dating scan (≤10weeks) is unnecessary if LMP is reliable" | 18 708, spontaneous labour | KHA, Abstract | `measured` (abstract only) — partly **contradicts** MON's ranking |
| 4.8 | LMP vs first-trimester ultrasound, mean difference | LMP GA 0.8 d longer (SD 8.0, median 0); larger disagreement in young, Black and Hispanic women, non-optimal weight, low-birthweight infants | 1867 singletons, North Carolina cohort | HOF, Abstract | `measured` (abstract only) |
| 4.9 | who is called post-term | LMP 4.0 % vs ultrasound 0.7 % | 1867 | HOF, Abstract | `measured` (abstract only) |
| 4.10 | pregnancies "considered postterm" | ultrasound dating gave a 70 % reduction compared with certain LMP | 34 249 | MON, Abstract | `measured` (abstract only) |
| 4.11 | misdating among post-term inductions | median GA of induced labours 286 d by LMP, 280 d by scan; 71.5 % of inductions done post-term (> 294 d) by LMP were not post-term by scan; LMP "systematically overestimated gestational age at term" | Nottingham, 24 675 pregnancies 1988–95 (routine mid-trimester scan) | GAR, Abstract | `measured` (abstract only) |
| 4.12 | RCT: first- vs second-trimester scan | 41.3 % (of 104) re-dated by CRL vs 10.9 % (of 92) by biometry; inductions for post-term 5 vs 12 (RR 0.37, 0.14–0.96) | 218 randomised | BEN, Abstract | `measured` (abstract only; small) |
| 4.13 | Cochrane: routine early scan | fewer inductions for "post term" (RR 0.59, 0.42–0.83; 8 trials, 25 516) — **low-quality** evidence; no effect on perinatal death (RR 0.89, 0.70–1.12) | 11 trials, 37 505 | WHI, Abstract | `measured` (meta-analysis; abstract only) |
| 4.14 | ultrasound's own bias | after ultrasound dating (Sweden 1995–2007) the male:female ratio rose with GA to 1.60 at 43 weeks (≈ 1.0 under LMP dating 1973–78); post-term girls then had higher stillbirth risk than post-term boys (OR 1.60, 1.11–2.30); "One-third of stillbirths among post-term girls today might be due to incorrect calculation of gestational age" | Swedish Medical Birth Register, 39–43 wk | SKA, Abstract | `measured` + `inferred` (authors' estimate; abstract only) |
| 4.15 | the growth-standard view | WHO fetal growth study preferred a confirmed LMP: CRL dating "translates natural variation of size into variation of gestational age" | — | note 23, row cited there (Kiserud et al. 2017, §Adjustments) | `consensus` (argument) |
| 4.16 | the ovulation-dated benchmark | CV of length 3.7 % from ovulation vs 4.9 % from LMP — the LMP's extra error is the variation of ovulation day | 125 | JUK, T I | `measured` |

Reading (mine, `inferred`): the committees agree that early ultrasound
predicts the day of birth somewhat better than a remembered period (MON:
+6 percentage points within a week) and sharply reduces the number of
pregnancies labelled post-term (MON, GAR, HOF, BEN, WHI). They concede, in
their own texts, that ultrasound dating assumes all embryos of one age are
one size (ISU 4.2); SKA and note 23 show the cost of that assumption. Even
the best method leaves only ≈ 5 % of births on the date and roughly one
half to two thirds within a week (KHA, MON). No source read gives a formal
prediction interval (e.g. 95 % limits in days) for the birth day under each
method; the closest are the within-±7/±10-day shares. That remains open.

## 6. Q5 — definition of term and its subdivisions

| # | datum | value | locator | warrant |
| --- | --- | --- | --- | --- |
| 5.1 | old definition | "the period from 3 weeks before until 2 weeks after the estimated date of delivery was considered 'term,' with the expectation that neonatal outcomes from deliveries in this interval were uniform and good" (i.e. 37+0 to 41+6, LMP convention — `inferred` from 280 d ± 21/14 d) | ACO579, Abstract | `consensus` |
| 5.2 | reason for change | "research has shown that neonatal outcomes, especially respiratory morbidity, vary depending on the timing of delivery within this 5-week gestational age range" | ACO579, Abstract | `consensus` (citing measured data such as TIT) |
| 5.3 | new labels (work group convened late 2012; SPO) | early term 37 0/7–38 6/7; full term 39 0/7–40 6/7; late term 41 0/7–41 6/7; postterm ≥ 42 0/7 | ACO579, Abstract | `consensus` |
| 5.4 | WHO post-term | "pregnancies that extend beyond 293 days (41 weeks and 6 days, from the first day of the last menstrual period-LMP)" | ROB, Introduction (citing WHO, ref. 3) | `cited` |
| 5.5 | historical post-term | in the 1950s "post-maturity was defined as pregnancies lasting longer than 300 days or more" | ROB, Introduction (citing Clifford 1954) | `cited` |
| 5.6 | standard limits from ovulation | preterm < 245 d, post-term > 280 d from ovulation (LMP equivalents 259 and 294 under the day-14 assumption) | JUK, Methods | `consensus` restated |

The labels are calendar labels attached to a dated pregnancy, not
measurements of the child: every one is counted from the LMP (or its
ultrasound equivalent). Spong 2013 itself was not read.

## 7. Q6 — maturity versus calendar age; who starts labour

### 7a. Newborn outcomes by week

| # | datum | 37 | 38 | 39 | 40 | 41 | ≥ 42 | population | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 6.1 | any adverse outcome or death, % | 15.3 | 11.0 | 8.0 | 7.3 | 11.3 | 19.5 | US MFMU, 13 258 **elective repeat caesareans** before labour, 1999–2002; n per week 834 / 3909 / 6512 / 1385 / 505 / 113 | TIT T 2 | `measured` |
| 6.2 | RDS or transient tachypnoea, % | 8.2 | 5.5 | 3.4 | 3.0 | 5.2 | 8.0 | same | TIT T 2 | `measured` |
| 6.3 | NICU admission, % | 12.8 | 8.1 | 5.9 | 4.8 | 7.9 | 14.2 | same | TIT T 2 | `measured` |
| 6.4 | ventilation in first 24 h, % | 1.9 | 0.9 | 0.4 | 0.4 | 0.4 | 0 | same | TIT T 2 | `measured` |

Dating in TIT: LMP if certain and consistent with the earliest ultrasound,
otherwise ultrasound (Methods). Births were **not spontaneous** (planned
surgery without labour); the U-shape is a U-shape of elective timing, and
the ≥ 41-week caesareans are a selected group (`inferred`).

| # | datum | value | population, n | dating | spontaneous? | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 6.5 | respiratory morbidity, elective caesarean vs intended vaginal | OR 3.9 (2.4–6.5) at 37 wk; 3.0 (2.1–4.3) at 38; 1.9 (1.2–3.0) at 39; serious morbidity OR 5.0 (1.6–16.0) at 37 | Aarhus 1998–2006, 34 458 liveborn, 37–41 wk; 2687 elective CS | not stated in abstract | comparison group = vaginal or emergency CS | HAN, Abstract | `measured` (abstract only) |
| 6.6 | neonatal death by week of birth (term) | delivering at 38 rather than 37: RR 0.41 (0.26–0.57), risk difference −0.52 per 1000; no change 38→41; 41→42: RR 1.87 (1.07–2.86), +0.28 per 1000 | 5 cohort studies, 2348 neonatal deaths | mixed LMP / US | all births | MUG T 2 | `measured` (meta-analysis) |
| 6.7 | post-maturity signs (Clifford 1954: desquamation, dry skin, wrinkled fingers, cracked skin) at 41 wk (287 d) | 12.1 % of European-origin babies, 22.8 % Réunionese, 44 % Comorian; meconium 22.4 / 27.1 / 39.8 % | Réunion 2001–18, 67 463 singletons (5756 European, 58 503 Réunionese, 4061 Comorian) | WHO LMP convention; ultrasound recorded (≈ 4 scans per pregnancy); dating rule for analysis not found in held text | not restricted | ROB, Abstract; Results | `measured` (tables not held) |
| 6.8 | mean gestation by origin | 276 d European, 273 Réunionese, 272 Comorian; "severe clinical post-maturity signs" from ≈ 40+4–6 in Black newborns, a week later in white | same | same | same | ROB, Abstract | `measured` / `inferred` (authors) |
| 6.9 | share of post-term fetuses with "dysmaturity syndrome" | "About 20%"; thin wrinkled peeling skin, malnourished body, long hair and nails, oligohydramnios, meconium — described as features of chronic growth restriction from placental insufficiency | — | — | — | GAL, Risks (citing Vorherr 1975; Mannino 1988) | `cited` (old sources, not read) |
| 6.10 | terms | "Postmaturity, postmaturity syndrome and dysmaturity are not synonymous terms to postterm pregnancy" | — | — | — | GAL, Definition | `consensus` (review) |
| 6.11 | misdated "post-term" | 71.5 % of LMP-post-term inductions not post-term by scan (GAR 4.11); post-term 4.0 % by LMP vs 0.7 % by ultrasound (HOF 4.9) | — | — | — | GAR, HOF | `measured` (abstracts) |
| 6.12 | infants after prolonged pregnancy, development | 40 "postterm, postmature" infants vs 40 controls: lower Brazelton scores at birth, lower Denver scores at 4 months, lower Bayley mental scores at 8 months | n = 80 | not stated | — | Field et al., *J Pediatr* 90 (1977) 836–839, doi:10.1016/s0022-3476(77)81266-3, Abstract | `measured` (abstract only; small, old, selected on post-maturity signs) |

What is measured is a **group gradient**, not an individual's ripeness:
early-term babies breathe less well on average after planned surgery
(6.1–6.5) and die slightly more often in the neonatal period than at 38
weeks (6.6); signs of over-long gestation become commoner week by week and
start earlier in some populations (6.7–6.8). No source read gives a test of
an individual newborn's maturity that is independent of the calendar.

### 7b. Who starts labour

| # | topic | claim | species / evidence | locator | warrant |
| --- | --- | --- | --- | --- | --- |
| 6.13 | fetal lung SP-A | surfactant protein A from the maturing fetal lung appears in amniotic fluid at 17 d post-coitum, rising to term (19 d); activates amniotic-fluid macrophages that migrate to the uterus (IL-1β, NF-κB); intra-amniotic SP-A caused preterm delivery in 6–24 h, an SP-A antibody delayed labour > 24 h | **mouse** | CON, Abstract | `measured` (animal) |
| 6.14 | lung-maturity signal | the fetus signals "when its lungs have achieved sufficient maturity" via SP-A and PAF; SRC-1/SRC-2 coactivators | mostly **mouse** (the authors' "own studies") | MEN17, Abstract | `inferred` (review, from animal data) |
| 6.15 | human-side evidence quoted for the lung pathway | surfactant from human amniotic fluid stimulated prostaglandin synthesis in human amnion discs (Lopez-Bernal); PAF raised in amniotic fluid of women in preterm labour | **human tissue in vitro**; human clinical samples | MEN17, §4 | `cited` |
| 6.16 | placental CRH | "uniquely produced by the human placenta near term, has been implicated as a fetal signal for labor"; human placenta lacks CYP17, unlike sheep | **human** (hypothesis); contrast with sheep | MEN17, §4.2 | `cited` / `contested` (hypothesis) |
| 6.17 | sheep fetal cortisol | maturing fetal HPA axis raises cortisol late in gestation | **sheep** | MEN17, §4.1 | `cited` (animal) |
| 6.18 | fetal-membrane senescence | oxidative stress and senescence of amnion/chorion proposed to trigger human parturition; exosomes carry the signal fetal → maternal | **human amnion cells in vitro + mouse in vivo** (human amnion exosomes injected into CD-1 mice) | MEN19, Abstract; body | `inferred` ("core hypothesis") |
| 6.19 | heritable fetal component of timing | father's own gestational age predicts the child's (+0.58 d per week); faster fetal growth (father's birthweight) → earlier birth | **human registry**, indirect | LIE, Abstract | `measured` (abstract only) |
| 6.20 | early-pregnancy events predict length | implantation timing and corpus luteum rescue pattern | **human**, n = 125 / 60 | JUK, T II | `measured` (small) |

Standing (mine): that the fetus takes part in timing its birth is supported
in humans only indirectly (6.19–6.20, 6.15). The specific mechanism "the
lung tells the mother it is ready" is demonstrated in mice (6.13) and
remains a hypothesis for humans. The senescence model rests on human cells
in culture and mouse experiments. No source read claims the trigger of
human labour is known.

## 8. Q7 — counter-evidence: risk by week and the induction trials

### 8a. Stillbirth by week at term (MUG, Table 2; 13 cohort studies, 15 124 027 pregnancies, 17 830 stillbirths; all high-income; dating LMP, ultrasound or both per study, T 1)

"Risk difference" in MUG T 2 is defined as "the change in the risk of
delivering 1 week later as compared to delivering at that age"; the
abstract calls the same numbers "prospective risk of stillbirth".

| week (LMP convention) | added stillbirths per 1000 if the pregnancy continues one more week (95 % CI) | RR | one extra stillbirth per … pregnancies continued (NNH) |
| --- | --- | --- | --- |
| 37+0–6 | 0.11 (0.07–0.15) | 1.29 | 9058 |
| 38+0–6 | 0.16 (0.11–0.21) | 1.32 | 6242 |
| 39+0–6 | 0.42 (0.35–0.50) | 1.64 | 2367 |
| 40+0–6 | 0.69 (0.57–0.81) | 1.64 | 1449 |
| 41+0–6 | 1.66 (1.29–2.06) | 1.94 | 604 |
| 42+0–6 | 3.18 (1.84–4.35) | 1.93 | 315 |

Warrant `measured` (meta-analysis of registries). In the five studies with a
strict low-risk definition (singleton, no malformation, no maternal
illness) the increments were smaller: 0.33 per 1000 for 40→41 and 0.80 for
41→42 (MUG T 3). Black women 1.5–2× the risk of White women at all term
weeks (MUG Results). Authors' limits: varying definitions of low risk, wide
time span, registry data, confounding (Abstract). Total stillbirth risk at
term across studies 1.1–3.2 per 1000 (Results).

My arithmetic (`inferred`): 0.69 per 1000 = 0.069 % ≈ 1 in 1450 for the week
40→41; 1.66 per 1000 ≈ 1 in 600 for 41→42. Read the other way, 99.93 % and
99.83 % of those pregnancies do not end in a stillbirth in that week.

### 8b. Randomised trials and reviews

| # | trial | design, n | dating | spontaneous labour in the waiting arm | outcome, induction vs waiting (absolute) | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 7.1 | ARRIVE (ARR) | US, 41 hospitals 2014–17; low-risk **nulliparous**; induction 39+0–39+4 (n 3062) vs expectant (n 3044; deliver by 42+2); 27 % of eligible women consented | LMP certain and consistent with US < 21+0, or US < 14+0 | not in held text | composite perinatal death or severe complications 4.3 % vs 5.4 % (RR 0.80, 0.64–1.00; P = 0.049, threshold 0.046 → **not significant**); caesarean 18.6 % vs 22.2 % (RR 0.84); hypertensive disorders 9.1 % vs 14.1 %; median GA at birth 39.3 vs 40.0 wk; birthweight 3300 vs 3380 g | Abstract; Results | `measured` |
| 7.2 | SWEPIS (SWE) | Sweden, 14 hospitals 2016–18; induction at 41 (n 1381) vs expectant + induction at 42 (n 1379); **stopped early** | US in first/early second trimester (or oocyte retrieval date) | **66.7 %** (920/1379); 33.1 % induced | composite 2.4 % vs 2.2 % (RR 1.06, NS); perinatal deaths **0 vs 6** (5 stillbirths, 1 neonatal; 0.0 % vs 0.4 %, P = 0.03), all six at 41+2–41+6 and all in nulliparous women; Stockholm centres (routine 41-wk scan) 0/557 deaths in the waiting arm vs 6/822 elsewhere; caesarean and maternal morbidity no difference | Abstract; Results | `measured` |
| 7.3 | INDEX (IDX) | Netherlands, 123 midwifery practices + 45 hospitals 2012–16; induction at 41+0–41+1 (n 900) vs expectant until 42 (n 901); 4273 of 6088 invited declined | US before 16 weeks | **73.7 %** (664/901); 26.3 % induced | adverse perinatal outcome 1.7 % vs 3.1 % (RD −1.4 %, −2.9 to 0.0; non-inferiority of waiting **not shown**); Apgar < 7 at 5 min 1.2 % vs 2.6 %; fetal deaths 1 vs 2; no neonatal deaths; NICU 0.3 % vs 0.9 %; caesarean 10.8 % in both; median GA at birth 41+0 vs 41+2 | Abstract; Results | `measured` |
| 7.4 | IPD meta-analysis (ALK) | SWEPIS + INDEX individual data, n 4561 (3 eligible RCTs, 5161) | as in the trials | — | severe adverse perinatal outcome 0.4 % (10/2281) vs 1.0 % (23/2280), RR 0.43, NNT 175; perinatal deaths 1 vs 8 (NNT 326); nulliparous 0.3 % vs 1.6 % (NNT 79); **multiparous 0.6 % vs 0.3 %, no benefit shown**; caesarean 10.5 % vs 10.7 %; authors warn early stopping of SWEPIS may overstate the mortality effect | Abstract | `measured` |
| 7.5 | Cochrane (MID) | 34 RCTs, > 21 000 women; induction "usually after 41 completed weeks (> 287 days)" vs waiting | per trial | — | perinatal deaths 4 vs 25 (RR 0.31, 0.15–0.64; 22 trials, 18 795 infants; NNT 544); stillbirths 2 vs 16; "absolute rates are small (0.4 versus 3 deaths per 1000)"; caesarean RR 0.90; NICU RR 0.88; no subgroup differences by timing (< 40 / 40–41 / ≥ 41), parity or cervix; neurodevelopment and postnatal depression not reported by any trial | Abstract | `measured` (abstract only) |
| 7.6 | NICE 2021 | — | dating scan | — | "Give women with uncomplicated pregnancies every opportunity to go into spontaneous labour"; explain that risks after 41+0 "may increase over time" (caesarean, NICU, stillbirth and neonatal death); "induction of labour from 41+0 weeks may reduce these risks" weighed against "the impact of induction on their birth experience"; monitoring from 42 "cannot predict reliably any changes after monitoring ends" | NICE207, recs 1.2.1–1.2.7 | `consensus` |

Reading (mine, `inferred`): in the waiting arms of the two 41-week trials
two thirds to three quarters of women went into labour by themselves before
42 weeks (SWE, IDX) — evidence for the spread the factoid wants to show.
The same arms carry the excess deaths: 6 in 1379 (SWE), 2 fetal deaths in
901 (IDX); pooled, 8 vs 1 perinatal deaths in ≈ 2280 per arm (ALK). The
absolute differences are a few per thousand; the relative differences are
large. The benefit concentrates in first pregnancies (ALK; SWE).

## 9. Does the owner's thesis hold?

Thesis (research plan §6): the calculated date is a middle value of a
spread; babies born before or after it may be on their own time and are not
thereby under- or over-developed.

- **"A middle value of a spread" — holds.** Measured directly in the only
  ovulation-dated cohort (JUK 2.1–2.6): a 37-day span among healthy term
  births, middle half 13 days wide; registries agree that only ≈ 4–5 % of
  births fall on the date (KHA 3.1; JUK citing MON 3.3). Even the authors of
  JUK propose calling the due date a median (1.9).
- **"The date may be off" — holds, and is larger than the draft says.**
  LMP dating labels several times more pregnancies post-term than early
  ultrasound (HOF 4.9; MON 4.10; GAR 4.11). But ultrasound dating has its
  own systematic error: it assumes equal size at equal age (ISU 4.2; SKA
  4.14; note 23).
- **"Pregnancies differ in length" — holds**, with human evidence that part
  of the difference is set early and is heritable (JUK 2.12–2.16; LIE 2.23;
  MOG 2.24). Direction of most single predictors is `contested` (§3c).
- **"Not thereby under- or over-developed" — holds only as "not
  necessarily"; it is qualified by group data.** Within the 37–42-week span
  outcomes are not uniform: early-term babies born by planned caesarean have
  roughly twice the breathing problems of 39-week babies (TIT 6.1–6.2; HAN
  6.5); neonatal death is higher at 37 than 38 weeks (MUG 6.6); signs of
  over-long gestation and stillbirth risk rise week by week from 39 weeks
  (ROB 6.7; MUG 8a). The change of the definition of "term" in 2013 was made
  precisely because outcomes vary inside the old span (ACO579 5.2).
- **"On its own time" — not testable from these sources.** No source
  measures an individual child's readiness independent of the calendar.
  The reading is the lineage's and the owner's and must stay marked as such
  (research plan §6, register note).

## 10. What the factoid can say

Each sentence is tied to rows above. English first, German second.

1. The due date is a calculation: 280 days from the first day of the last
   period. Only about one baby in twenty is born on that day. (1.1, 3.1, 3.3)
   — *Der errechnete Termin ist eine Rechnung: 280 Tage ab dem ersten Tag der
   letzten Regel. Nur etwa eines von zwanzig Kindern kommt genau an diesem
   Tag.*
2. Even when the day of conception is known almost exactly, healthy
   pregnancies that end at term differ in length by about five weeks;
   half of them fall within a band of about two weeks. (2.6, 2.9)
   — *Selbst wenn der Tag der Empfängnis fast genau bekannt ist,
   unterscheiden sich gesunde, termingerechte Schwangerschaften um etwa
   fünf Wochen; die Hälfte liegt in einem Band von etwa zwei Wochen.*
3. The date itself can be off by days: a woman's cycle and the day she
   ovulates vary, and every method of dating, including ultrasound, has a
   margin of error. Many pregnancies once called "overdue" were simply dated
   too early. (2.7, 4.1, 4.11, 4.9)
   — *Auch der Termin selbst kann um Tage danebenliegen: Zyklus und
   Eisprung schwanken, und jede Methode der Datierung, auch der Ultraschall,
   hat eine Fehlerspanne. Viele Schwangerschaften, die früher als
   „übertragen" galten, waren schlicht zu früh datiert.*
4. Pregnancy length partly runs in a woman and in families: a woman's
   pregnancies tend to last alike, and the hints point to the first two
   weeks after conception. (2.12, 2.15–2.16, 2.23)
   — *Die Dauer der Schwangerschaft liegt zum Teil in der Frau und in der
   Familie: Die Schwangerschaften einer Frau dauern oft ähnlich lang, und
   Hinweise führen bis in die ersten zwei Wochen nach der Empfängnis.*
5. That is why doctors speak of "term" as a span of weeks, not a day; most
   labours that start by themselves begin between 39 and 41 weeks. (5.3, 3.4)
   — *Darum sprechen Ärztinnen und Ärzte von „Termin" als einer Spanne von
   Wochen, nicht von einem Tag; die meisten Geburten, die von selbst
   beginnen, setzen zwischen der 39. und der 41. Woche ein.*
6. Within that span the risks are not the same: on average, babies born
   some weeks before the date have more trouble breathing at first, and
   after 39 weeks the small risk of losing the baby before birth grows a
   little with every week — which is why care changes as the weeks pass.
   (6.1–6.6, 8a, 7.6)
   — *Innerhalb dieser Spanne sind die Risiken nicht gleich: Im Mittel
   haben Kinder, die einige Wochen vor dem Termin geboren werden, anfangs
   mehr Mühe mit dem Atmen, und nach der 39. Woche wächst das kleine Risiko,
   das Kind vor der Geburt zu verlieren, mit jeder Woche ein wenig — darum
   ändert sich die Begleitung, wenn die Wochen vergehen.*

Arithmetic behind sentence 5 (mine, `inferred`): NICE Table 1 shares
25.4 + 32.5 + 16.2 = 74.1 % of spontaneous labours between 39+0 and 41+6.
Sentence 2: 37 days ≈ 5.3 weeks.

Sentence 6 is the counterweight required by `TIMELINE.md` ("What the
factoid must not say") and by `SAFETY-AND-ETHICS.md` §4. It states the
spread and the gradient and passes no verdict on any decision.

## 11. What the factoid must not say

| do not say | why — evidence |
| --- | --- |
| that the calendar does not matter, or that a late baby is simply "taking its time" | stillbirth risk per extra week rises from ≈ 1 in 9000 (37→38) to ≈ 1 in 600 (41→42) and ≈ 1 in 300 (42→43) (MUG 8a); induction at 41 weeks reduced perinatal deaths in randomised trials (SWE 7.2, ALK 7.4, MID 7.5) |
| that "early" or "late" babies are never less mature or more at risk | breathing problems and NICU admissions are about twice as common at 37 as at 39 weeks after planned caesarean (TIT 6.1–6.3; HAN 6.5); neonatal death higher at 37 than 38 (MUG 6.6); post-maturity signs in 12–44 % at 41 weeks depending on population (ROB 6.7) |
| that Naegele assumed a 28-day cycle and ovulation on day 14 | not in any source read; the 14-day offset is a modern convention (ISU 1.6, JUK); the history of the rule (Boerhaave; first or last day of the period) is `contested` (BAS vs LOY, 1.2–1.4) |
| that ultrasound tells the true age | ultrasound assumes size equals age (ISU 4.2); it shifts girls and small fetuses (SKA 4.14; note 23) |
| "only 4 % are born on the date" as a measured figure | the 4 % is JUK's citation of MON and does not appear in MON's abstract; KHA's measured figure is 5 % (3.1, 3.3) |
| that a particular induction or caesarean was unnecessary, or necessary | the trials report group averages; the piece passes no verdict on any individual birth (`SAFETY-AND-ETHICS.md` §4) |
| that the baby's lungs "send the signal" to start labour, as fact | shown in mice (CON 6.13); a hypothesis in humans (6.14–6.18) |
| that induction is harmless or that waiting is harmless | ARRIVE: fewer caesareans with induction at 39 (7.1); 41-week trials: no difference in caesareans, fewer deaths with induction (7.2–7.4); NICE asks that the woman weigh "the impact of induction on their birth experience" (7.6); neurodevelopment and postnatal depression not reported by any trial (7.5) |

## 12. Still unanswered

- A formal prediction interval (days) for the actual birth day by LMP and by
  CRL dating — no source read gives one; only within-±7/±10-day shares.
- Spontaneous-onset distribution by **day** in a large ultrasound-dated
  registry (NICE gives weeks; KHA's histogram not read).
- Neonatal respiratory morbidity at 37–38 weeks after **spontaneous** labour
  (TIT and HAN are planned caesareans without labour, which confounds
  calendar age with absence of labour).
- Frequency of Clifford post-maturity signs by week in an ultrasound-dated,
  mostly European population (ROB tables not held; GAL's "about 20 %" rests
  on 1975/1988 sources not read).
- Naegele's own wording (1812, p. 281) and Boerhaave's (1744) — primary
  texts not consulted; BAS and LOY full texts not read.
- ARRIVE perinatal death counts per arm (Table 2 not in the held XML).
- NICE NG207 Appendix A (absolute risks by week as given to women).
- Ultrasound-era misdating rate among "post-term" pregnancies (GAR and HOF
  compare LMP with scan; no study read checks scan dating against
  ovulation).

## 13. Cautions

- **One ovulation-dated cohort.** The central "natural spread" figure rests
  on 125 births from 1982–85, white, well educated, self-selected (JUK
  Strengths and weaknesses). Censoring was imputed for 27 births. No
  replication was found in this pass.
- **Conventions differ.** JUK's 268 days is from ovulation; BER's 282, SMI's
  283 and JUK's own 285 are from LMP. Adding 14 days is an assumption, not a
  measurement (ISU 1.6). Do not show 268 and 280 side by side without the
  convention.
- **Truncated distributions.** Every registry distribution is cut by
  induction policy (§4). The 0.9 % at ≥ 42 weeks in NICE Table 1 is a policy
  artefact as much as biology.
- **MUG numbers are increments per extra week**, not cumulative risks; the
  abstract's wording "prospective risk … at 37 weeks" is easily misread.
- **SWEPIS stopped early** for a secondary outcome; ALK warns this may
  overstate the mortality effect. INDEX could not show waiting to be
  non-inferior but found low absolute risks with both strategies.
- **Population differences** (ROB; MUG Black vs White women; NICE207
  rec. 1.2.5 MBRRACE figures) mean one gradient does not fit all; the piece
  should not suggest a universal "own time".
- **Abstract-only figures** (KHA, MON, GAR, HOF, BER, SMI, MIT, LIE, MOG,
  BEN, WHI, SKA, HAN, MID, ACO700, ACO579) are marked as such; check the
  full text before a figure goes on screen.
- **ACO700's "±5–7 days"** sentence was not read at source.
- **Register.** "On its own time" is the lineage's and the owner's reading;
  the medical sources speak of distributions and risks, not of a child's
  time. Keep the two registers visibly apart (`embryogenesis-register-discipline`).
- Correction for `TIMELINE.md` draft: bullet 1 attributes the 28-day /
  day-14 assumption to Naegele's rule; the sources read support "280 days
  from the first day of the last period" and the modern 14-day convention,
  not the attribution (§2).

## 14. Wanted (not obtainable freely)

| item | DOI / identifier | why |
| --- | --- | --- |
| Baskett & Nagele 2000, *BJOG* | 10.1111/j.1471-0528.2000.tb11661.x | history of the rule, Boerhaave, first vs last day |
| Loytved & Fleming 2016, *Sex Reprod Healthc* | 10.1016/j.srhc.2016.01.005 | rebuttal from Naegele's own texts |
| Lawson 2021, *ANZJOG* | 10.1111/ajo.13253 | review of factors |
| ACOG Committee Opinion 700 (2017) full text | 10.1097/AOG.0000000000002046 | CRL accuracy sentence; Table 1 redating thresholds; ART dating |
| ACOG Committee Opinion 579 (2013) full text | 10.1097/01.AOG.0000437385.88715.4a | reasons in full |
| Spong 2013, *JAMA* | 10.1001/jama.2013.6235 | workgroup reasoning |
| Mongelli, Wilcox, Gardosi 1996, *AJOG* | 10.1016/s0002-9378(96)70408-8 | source of the "4 % on the day" figure |
| Khambalia et al. 2013, *IJGO* | 10.1016/j.ijgo.2013.05.007 | day-by-day distribution, spontaneous labour |
| Gardosi, Vanner, Francis 1997, *BJOG* | 10.1111/j.1471-0528.1997.tb12022.x | misdating of post-term |
| Hoffman et al. 2008, *Paediatr Perinat Epidemiol* | 10.1111/j.1365-3016.2008.00965.x | LMP vs CRL distributions |
| Smith 2001, *Hum Reprod* | 10.1093/humrep/16.7.1497 | CRL-concordant time-to-event curve |
| Bergsjø et al. 1990, *Acta Obstet Gynecol Scand* | 10.3109/00016349009028681 | large LMP registry distribution |
| Mittendorf et al. 1990, *Obstet Gynecol* | PMID 2342739 (no DOI listed) | n and how "assumed ovulation" was set |
| Skalkidou et al. 2010, *Epidemiology* | 10.1097/EDE.0b013e3181f3a660 | ultrasound sex bias |
| Lie, Wilcox, Skjaerven 2006, *Obstet Gynecol* | 10.1097/01.AOG.0000206797.52832.36 | heritability of timing |
| Mogren et al. 1999, *Int J Epidemiol* | 10.1093/ije/28.2.253 | recurrence |
| Bennett et al. 2004, *AJOG* | 10.1016/j.ajog.2003.09.065 | RCT, dating and post-term induction |
| Condon et al. 2004, *PNAS* (PMC387359 exists; NCBI fetch failed in this pass — retry) | 10.1073/pnas.0401124101 | mouse SP-A experiment in full |
| Clifford 1954 (post-maturity signs) | not identified — cited by ROB ref. 1 | original description |
| Robillard et al. 2021, Tables 1–3 (PMC7427839; retry) | 10.1080/14767058.2019.1670161 | post-maturity signs by week |
