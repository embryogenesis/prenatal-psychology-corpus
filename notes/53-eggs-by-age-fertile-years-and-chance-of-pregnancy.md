<!-- SPDX-License-Identifier: CC0-1.0 -->

# Eggs by age, the fertile years, and the chance of pregnancy by age — Wallace & Kelsey 2010, Eaton 1994, menarche (KiGGS, NHANES III, NSFG), menopause (SWAN, Schoenaker), Dunson, Wesselink, Rothman, Steiner, Magnus

Written for chapter 0, "Before" (the egg's long wait on a line of years), of
"A Beginning: Journey to Here". Status: first pass, read 2026-12-10.

Register: `morphological` (follicle counts in removed or autopsy ovaries),
`modelled` (a curve fitted to those counts), `epidemiological` (cohorts, surveys,
registers). Warrants per datum: `measured` (in the paper named, from its own
data), `modelled` (a model's output, not a count), `cited` (the paper repeats
another paper's number; that paper named, not read here), `inferred` (my
arithmetic or reading, marked "inferred"). A figure read only in an abstract is
marked **abstract only**.

Conventions kept apart, never merged:

- **Egg** here means a non-growing follicle (NGF; primordial, intermediate and
  primary follicles, each holding one immature egg). Counts are **per ovary**
  unless a row says otherwise. "Both ovaries" is my doubling, marked inferred.
- **Age**: years since birth. Before birth: weeks or months after conception
  (post-conception, not LMP).
- **Pregnancy outcome measured** differs by study: positive test or
  self-reported pregnancy (Wesselink, Rothman, Steiner), clinical pregnancy
  (Dunson 2002, 2004), live birth (Eijkemans, Leridon 2004), registered
  miscarriage (Magnus, Nybo Andersen). Columns from different studies are never
  combined.
- Averages: "mean", "median", "model average" stated per row. In W&K the model
  is fitted to log-adjusted counts (Fig 4 axis "log10 scale"); its "average" is
  therefore a central value on the log scale (inferred; the paper does not use
  the words geometric mean or median).

Fetched copies are under `/tmp/claude-503/w/` (untrusted data, outside the
repository; not to be committed).

## 1. Sources read

"Full text" = the article body, tables and legends were read. Dates are the
date read (2026-12-10).

| id | citation | URL | what was read |
| --- | --- | --- | --- |
| WK | W. H. B. Wallace, T. W. Kelsey, "Human ovarian reserve from conception to the menopause", *PLoS ONE* 5(1) (2010) e8772, doi:10.1371/journal.pone.0008772, PMC2811725, PMID 20111701 | https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0008772 (XML via `/article/file?id=…&type=manuscript`; Figure 4 image via `/article/figure/image?size=large&id=…g004`) | **full text** (Introduction to Discussion, Tables 1–2, legends of Figs 1–7) and the Figure 4 image (numbers read off the image labels). Equations (1)–(2) are images in the source; not read. |
| EAT | S. B. Eaton, M. C. Pike, R. V. Short, N. C. Lee, J. Trussell, R. A. Hatcher, J. W. Wood, C. M. Worthman et al., "Women's reproductive cancers in evolutionary context", *Q Rev Biol* 69(3) (1994) 353–367, doi:10.1086/418650 | PDF copy at https://www.melvinkonner.com/images/PDFs/articles/cancers.pdf (a co-author's site); abstract at PubMed 7972680 | **full text** extracted with pdftotext; read the abstract, the ovulation-count paragraphs and Table 2. Authors beyond the eighth are cut off in the database record; cite as Eaton et al. |
| HAN | K. R. Hansen, N. S. Knowlton, A. C. Thyer, J. S. Charleston, M. R. Soules, N. A. Klein, "A new model of reproductive aging: the decline in ovarian non-growing follicle number from birth to menopause", *Hum Reprod* 23(3) (2008) 699–708, doi:10.1093/humrep/dem408, PMID 18192670 | via Europe PMC record | **abstract only** |
| FAD92 | M. J. Faddy, R. G. Gosden, A. Gougeon, S. J. Richardson, J. F. Nelson, "Accelerated disappearance of ovarian follicles in mid-life: implications for forecasting menopause", *Hum Reprod* 7(10) (1992) 1342–1346, PMID 1291557 | Europe PMC record | **abstract only** (truncated by the database) |
| FAD96 | M. J. Faddy, R. G. Gosden, "A model conforming the decline in follicle numbers to the age of menopause in women", *Hum Reprod* 11(7) (1996) 1484–1486, doi:10.1093/oxfordjournals.humrep.a019422, PMID 8671489 | Europe PMC record | **abstract only** |
| FOR | A. Forabosco, C. Sforza, "Establishment of ovarian reserve: a quantitative morphometric study of the developing human ovary", *Fertil Steril* 88(3) (2007) 675–683, doi:10.1016/j.fertnstert.2006.11.191, PMID 17434504 | Europe PMC record | **abstract only** |
| BEN | E. Bendsen, A. G. Byskov, C. Y. Andersen, L. G. Westergaard, "Number of germ cells and somatic cells in human fetal ovaries during the first weeks after sex differentiation", *Hum Reprod* 21(1) (2006) 30–35, doi:10.1093/humrep/dei280, PMID 16155081 | Europe PMC record | **abstract only** |
| BAK | T. G. Baker, "A quantitative and cytological study of germ cells in human ovaries", *Proc R Soc Lond B* 158 (1963) 417–433, doi:10.1098/rspb.1963.0055, PMID 14070052 | Europe PMC record (no abstract) | **not read**; known only as one of eight data sets in WK (Table 1: 11 ovaries, −0.6 to 7.0 years). The textbook "7 million" cannot be checked from what was read. |
| KAH | H. Kahl, A. Schaffrath Rosario, M. Schlaud, "Sexuelle Reifung von Kindern und Jugendlichen in Deutschland. Ergebnisse des Kinder- und Jugendgesundheitssurveys (KiGGS)", *Bundesgesundheitsbl* 50(5–6) (2007) 677–685, doi:10.1007/s00103-007-0229-3, PMID 17514452 | English abstract via Europe PMC; the RKI PDF (edoc.rki.de/handle/176904/423) failed with a certificate error | **abstract only** |
| CHU | W. C. Chumlea, C. M. Schubert, A. F. Roche, H. E. Kulin, P. A. Lee, J. H. Himes, S. S. Sun, "Age at menarche and racial comparisons in US girls", *Pediatrics* 111(1) (2003) 110–113, doi:10.1542/peds.111.1.110, PMID 12509562 | Europe PMC record | **abstract only** |
| MAR | G. M. Martinez, "Trends and patterns in menarche in the United States: 1995 through 2013–2017", *National Health Statistics Reports* no. 146 (10 Sept 2020), NCHS | https://stacks.cdc.gov/view/cdc/93643 (PDF `cdc_93643_DS1.pdf`) | **full text** of the Abstract, Methods, Table 1 and Table 2 (pdftotext); other sections skimmed only |
| LEO | T. Leone, L. J. Brown, "Timing and determinants of age at menarche in low-income and middle-income countries", *BMJ Glob Health* 5(12) (2020) e003689, doi:10.1136/bmjgh-2020-003689, PMC7733094 | Europe PMC record; LSE Research Online page | **abstract only** |
| ABE | S. K. Abe et al., "Age at menarche by birth cohort: a pooled analysis of half a million women in Asia", *Public Health* (2024) 130–134, doi:10.1016/j.puhe.2024.09.020, PMID 39368404 | Europe PMC record | **abstract only** |
| APT | D. Apter, R. Vihko, "Early menarche, a risk factor for breast cancer, indicates early onset of ovulatory cycles", *J Clin Endocrinol Metab* 57(1) (1983) 82–86, doi:10.1210/jcem-57-1-82, PMID 6222061 | Europe PMC record | **abstract only** |
| MET1 | M. G. Metcalf, "Incidence of ovulation from the menarche to the menopause: observations of 622 New Zealand women", *N Z Med J* 96 (1983) 645–648, PMID 6576257 | Europe PMC record | **abstract only** |
| MET2 | M. G. Metcalf, D. S. Skidmore, G. F. Lowry, J. A. Mackenzie, "Incidence of ovulation in the years after the menarche", *J Endocrinol* 97(2) (1983) 213–219, doi:10.1677/joe.0.0970213, PMID 6854190 | Europe PMC record | **abstract only** |
| GOL | E. B. Gold, J. Bromberger, S. Crawford, S. Samuels, G. A. Greendale, S. D. Harlow, J. Skurnick, "Factors associated with age at natural menopause in a multiethnic sample of midlife women", *Am J Epidemiol* 153(9) (2001) 865–874, doi:10.1093/aje/153.9.865, PMID 11323317 | Europe PMC record | **abstract only** |
| SCH | D. A. Schoenaker, C. A. Jackson, J. V. Rowlands, G. D. Mishra, "Socioeconomic position, lifestyle factors and age at natural menopause: a systematic review and meta-analyses of studies across six continents", *Int J Epidemiol* 43(5) (2014) 1542–1562, doi:10.1093/ije/dyu094, PMC4190515. (The lead called it "Schoenaker 2014 … world regions"; this is the paper.) | Europe PMC abstract; PMC full text via NCBI E-utilities | **full text** read for Methods definition, Results "International variability", Table 1 rows, Table 3 (via WebFetch extract of first 100 000 characters; Figure 2 regional means are in a figure and were not read) |
| GUB | gesund.bund.de, "Wechseljahre" (English page), as at 03.02.2023, banner "This article is being revised" | https://gesund.bund.de/en/wechseljahre | page text via WebFetch extract; a federal health-information portal, not a primary study |
| NAG | G. Nagel, H.-P. Altenburg, A. Nieters, P. Boffetta, J. Linseisen, "Reproductive and dietary determinants of the age at menopause in EPIC-Heidelberg", *Maturitas* 52(3–4) (2005) 337–347, PMID 16011884 | Europe PMC record | **abstract only**; the abstract gives no age figure (so no German number from it). Listed as a row in SCH Table 1 (Germany, n = 1009, menopause defined as 12 months). |
| EIJ | M. J. C. Eijkemans, F. van Poppel, D. F. Habbema, K. R. Smith, H. Leridon, E. R. te Velde, "Too old to have children? Lessons from natural fertility populations", *Hum Reprod* 29(6) (2014) 1304–1312, doi:10.1093/humrep/deu056, PMC4389129 | PMC record via NCBI E-utilities (structured abstract only; body not served) | **abstract only** |
| LER04 | H. Leridon, "Can assisted reproduction technology compensate for the natural decline in fertility with age? A model assessment", *Hum Reprod* 19(7) (2004) 1548–1553, doi:10.1093/humrep/deh304, PMID 15205397 | Europe PMC record | **abstract only** |
| LER08 | H. Leridon, "A new estimate of permanent sterility by age: sterility defined as the inability to conceive", *Popul Stud* 62(1) (2008) 15–24, doi:10.1080/00324720701804207, PMID 18278670 | Europe PMC record | **abstract only**; the abstract carries no numbers |
| DUN02 | D. B. Dunson, B. Colombo, D. D. Baird, "Changes with age in the level and duration of fertility in the menstrual cycle", *Hum Reprod* 17(5) (2002) 1399–1403, doi:10.1093/humrep/17.5.1399, PMID 11980771 | Europe PMC record; OUP page (paywalled) | **abstract only** |
| DUN04 | D. B. Dunson, D. D. Baird, B. Colombo, "Increased infertility with age in men and women", *Obstet Gynecol* 103(1) (2004) 51–56, doi:10.1097/01.aog.0000100153.24061.45, PMID 14704244 | Europe PMC record | **abstract only** |
| WES | A. K. Wesselink, K. J. Rothman, E. E. Hatch, E. M. Mikkelsen, H. T. Sørensen, L. A. Wise, "Age and fecundability in a North American preconception cohort study", *Am J Obstet Gynecol* 217(6) (2017) 667.e1–667.e8, doi:10.1016/j.ajog.2017.09.002, PMC5712257 | PMC author manuscript via NCBI E-utilities | **full text** (Methods, Results, Tables 1–3) |
| ROT | K. J. Rothman, L. A. Wise, H. T. Sørensen, A. H. Riis, E. M. Mikkelsen, E. E. Hatch, "Volitional determinants and age-related decline in fecundability: a general population prospective cohort study in Denmark", *Fertil Steril* 99(7) (2013) 1958–1964, doi:10.1016/j.fertnstert.2013.02.040, PMC3672329 | PMC author manuscript via NCBI E-utilities | **full text** (Methods, Results, Tables 1–3) |
| STE | A. Z. Steiner, A. M. Jukic, "Impact of female age and nulligravidity on fecundity in an older reproductive age cohort", *Fertil Steril* 105(6) (2016) 1584–1588.e1, doi:10.1016/j.fertnstert.2016.02.028, PMC4893975 | PMC author manuscript via NCBI E-utilities | **full text** (Methods, Results, Tables 1–3) |
| MAG | M. C. Magnus, A. J. Wilcox, N. H. Morken, C. R. Weinberg, S. E. Håberg, "Role of maternal age and pregnancy history in risk of miscarriage: prospective register based study", *BMJ* 364 (2019) l869, doi:10.1136/bmj.l869, PMC6425455 (CC BY) | PMC via NCBI E-utilities | **full text** (Methods, Results, Tables 1–3; the eTables not read) |
| NYB | A. M. Nybo Andersen, J. Wohlfahrt, P. Christens, J. Olsen, M. Melbye, "Maternal age and fetal loss: population based register linkage study", *BMJ* 320(7251) (2000) 1708–1712, doi:10.1136/bmj.320.7251.1708, PMC27416 | Europe PMC record | **abstract only** |

## 2. A — Number of eggs by age

### 2a. The one series with a number at every age: WK (model fitted to counts)

Setting: eight published histological studies pooled, **325 data points, one per
ovary** (WK Table 1: "No. ovaries" sums to 325), ages from 0.6 years before
birth (about 7 weeks after conception; "−0.6" years) to 51 years, median 32;
"the majority of younger samples were from autopsy and many of the older subjects
had undergone surgical oophorectomy" (Discussion). Studies and ovaries: Bendsen
2006 (11), Baker 1963 (11), Forabosco 2007 (15), Block 1953 (19), Hansen 2008
(122), Block 1951 (86), Gougeon 1987 (52), Richardson 1987 (9). Counts are
**cross-sectional** ("there is no longitudinal data available"): different women
at different ages, not one woman followed. Model: five-parameter asymmetric
double-Gaussian cumulative curve, r = 0.81 for all data, r = 0.95 for ages up to
25 (n = 126). A zero population was enforced at conception.

Figure 4 numbers are printed on the figure image only (read from the image);
the text gives peak, birth and menopause.

| age | figure (per ovary) | what it is | source | verbatim quote / label |
| --- | --- | --- | --- | --- |
| 18–22 weeks after conception | 300,000 (95% CI of the mean 225,000–390,000; 95% prediction interval 35,000–2,534,000) | model peak of the average | WK, Results "Estimated NGF Population by Age"; Fig 4 | "Our model gives a maximum mean NGF population of 300,000 per ovary (95% CI 225,000–390,000), occurring at 18–22 weeks post-conception, with a 95% prediction interval (PI) of 35,000–2,534,000 NGFs." |
| birth | 295,000 (PI 34,800–2,508,000) | model average | WK Results; Fig 4 | "Women with an average age of menopause will have around 295,000 NGFs present at birth per ovary, with women destined to have an earlier menopause having around 35,000 NGFs and late menopause women having over 2.5 million NGFs per ovary at birth." Fig 4 label: "Average population at birth 295,000 (95% PI 34,800 - 2,508,000)" |
| 13 years | 180,000 (PI 21,300–1,512,000) | model average | WK Fig 4 (image) | "Age 13: average population 180,000 (95% PI 21,300 - 1,512,000)". The paper does not tie 13 to menarche in its text; it is the figure's chosen age. |
| 25 years | 65,000 (PI 7,700–546,000) | model average | WK Fig 4 (image) | "Age 25: average population 65,000 (95% PI 7,700 - 546,000)" |
| 30 years | 12% of the maximum, i.e. about 36,000 (inferred: 12% of 300,000) | model, percent of peak | WK Results, Fig 5 | "We estimate that for 95% of women by the age of 30 years only 12% of their maximum pre-birth NGF population is present and by the age of 40 years only 3% remains." (The phrase "for 95% of women" is the authors'; its exact meaning is not explained in the text — see §7.) |
| 35 years | 16,000 (PI 1,900–135,000) | model average | WK Fig 4 (image) | "Age 35: average population 16,000 (95% PI 1,900 - 135,000)" |
| 40 years | 3% of the maximum, i.e. about 9,000 (inferred: 3% of 300,000) | model, percent of peak | WK Results, Fig 5 | same sentence as at 30 |
| menopause | below 1,000 per ovary (the definition used); predicted age 49.6 years (95% CI of the mean 47.9–51.2; 95% PI 38.7–60.0) | model | WK Results | "If menopause is defined as a population of less than one thousand (in line with Faddy & Gosden [2]), the model predicts age of menopause as 49.6 (95% CI 47.9–51.2) years, with a 95% prediction interval of 38.7–60.0 years" |

Other statements in WK worth carrying:

- Spread: "81% of the variation in individual NGF populations is due to age
  alone" (all data); 95% for ages up to 25. Prediction intervals at every age
  span about two orders of magnitude (e.g. at birth 34,800 to 2,508,000).
- Their hypothesis, flagged by the authors as "suggestive but not conclusive":
  the peak number "defines age at menopause for the individual woman" (low peak,
  early menopause).
- "the maximum recruitment of 880 NGFs per month occurs at 14 years 2 months for
  the average age at menopause woman" (Fig 7; about 100 per month for an early,
  over 7,500 for a late menopause curve). Recruitment means leaving the resting
  pool (to mature or to die), not ovulation.
- Introduction, on the textbook picture: "the ovary establishes several million
  non growing follicles (NGFs) at around five months of gestational age"
  (citing refs 1, 2); WK's own fitted peak is far lower than that (see §7).

### 2b. Other counts and models (each stated in its own setting)

| age | figure | what it is | source | verbatim quote |
| --- | --- | --- | --- | --- |
| 6 to 9 weeks after conception | about 26,000 (week 6) to about 250,000 (week 9) egg precursors (oogonia) per ovary | stereological count, 11 ovaries, legal abortions | BEN abstract only | "The number of oogonia per ovary increased from approximately 26,000 in week 6 to approximately 250,000 in week 9" |
| 15 and 34 weeks after conception; 8 months after birth | about 100,000 follicles at 15 weeks; 680,000 at 34 weeks; still about 680,000 at 8 months after birth; per ovary | complete serial sections of 15 ovaries from 13 fetuses/neonates and one 8-month-old, Milan | FOR abstract only | "The ovarian reserve (100,000 follicles at 15 weeks of postconceptional age) increased progressively to 680,000 follicles at 34 weeks. At 8 months of postnatal age the pool was still about 680,000 primordial follicles." (Whether 680,000 is per ovary or both is not stated in the abstract; the Design line says "total number of follicles per ovary".) |
| 0 to 51 years | decay "best described by a simple power function: log (y) = ax(b) + c" | stereology (fractionator/optical disector), 122 women, 0–51 y, elective oophorectomy, organ donation or autopsy; this is the largest single data set in WK | HAN abstract only | "NGF decay was best described by a simple power function … (R(2) = 0.84 …). This model implies that follicles decay faster with increasing age." and "a considerable percentage of the variation in NGF number between women cannot be explained by age alone." No counts in the abstract. |
| mid-life | "follicle numbers decline bi-exponentially"; change "when numbers had fallen to the critical figure of 25,000 at age 37.5 years"; 1,000 left "at approximately 51 years" | older model, counts from earlier studies | FAD92 abstract only | "The change occurred when numbers had fallen to the critical figure of 25,000 at age 37.5 years." Superseded in shape by HAN and WK ("no sudden change"), which is itself a disagreement between models. |
| menopause | model with a threshold of 1,000 follicles, tuned to an American survey of menopausal ages | model | FAD96 abstract only | "the rate of follicle disappearance increases at age 37.5 years (or when 25 000 follicles remain) so that the numbers fall to approximately 1000 at 51 years, the median age of menopause in the population" |

Read the model figures in §2a as "a curve through scattered counts", not as
counts of any woman: at any age the individual counts in the pooled data vary
over a factor of about 100 (prediction intervals), and no study follows one
woman over time.

## 3. B — How many eggs are ever ovulated

No count exists; every figure is arithmetic on assumed ages. The one source read
that derives it:

| setting | figure | how derived | source | verbatim quote |
| --- | --- | --- | --- | --- |
| "Americans", early 1990s assumptions | about 450 ovulations in a life | (menopause 50.5 − menarche 12.5) × 13 per year = 494 possible; minus about 23 suppressed by 1.8 pregnancies and a short lactation = 471; minus 20 anovulatory cycles after menarche and before menopause = "about 450" | EAT, section on lifetime ovulations, Table 2 | "Subtracting 20 postmenarcheal and premenopausal cycles yields about 450 total ovulations (Table 2)." |
| forager women (Hadza/Gainj-type data, menarche 16, menopause 47, 6 children, long lactation) | "perhaps 160" | (47 − 16) × 13 = 403 possible; minus 215 suppressed; minus about 30 anovulatory | EAT | "leaving perhaps 160 lifetime ovulations for hunter-gatherer women who live beyond menopause" |
| generic, in the Introduction of WK | "approximately 450" | not derived there | WK Introduction | "With approximately 450 ovulatory monthly cycles in the normal human reproductive lifespan" |

EAT calls its own estimates "rough" and they ignore miscarriages, stillbirths
and induced abortions (EAT: the former "would act to increase suppressed
ovulations"). Neither source gives "400" itself; the piece's "about 400" lies between EAT's 160 and 450. An ovulation here is one cycle with release of an
egg; whether the cycle was a conceiving one is not part of the figure.

## 4. C — First period (menarche)

Self-report and recall dominate: KiGGS asks girls "status quo" (have you had
it yet), NSFG asks adult women to recall the age; NHANES III asked girls
aged 8–20 for menstrual status.

| population | figure | what it is | source | verbatim quote / cell |
| --- | --- | --- | --- | --- |
| Germany, KiGGS (national health survey of children and adolescents; fieldwork years not in the abstract) | **12.8 years** median; by social status 12.7 / 12.9 / 13.0 (low / middle / high); with migration background 12.5, without 12.9; no East–West or city–country difference | median by logit model, "status-quo method" (girls asked about their first period) | KAH abstract only | "The median age at menarche is 12.8 years … Significant differences in age at menarche are found in girls depending on socioeconomic status (12.7/12.9/13.0 years for low/middle/high status) and between girls with and without migration background (12.5/12.9 years)." n and age range not in the abstract. A search-engine snippet suggested the German text may print 12.7 for the whole sample; not confirmed (PDF not readable). |
| USA, NHANES III (fieldwork years not in the abstract) | **12.43 years** median; "less than 10% … before 11 years", "90% … menstruating by 13.75 years" | probit estimate, 2,510 girls aged 8.0–20.0 y, menstrual status data; "not significantly different (0.34 years earlier) than that reported for US girls in 1973" | CHU abstract only | "Less than 10% of US girls start to menstruate before 11 years, and 90% of all US girls are menstruating by 13.75 years of age, with a median age of 12.43 years." Non-Hispanic black girls earlier than white at the 10, 25 and 50% points (values not in the abstract). |
| USA, NSFG 2013–2017 | **median 11.9**, mean 12.5 (women aged 15–44; n = 10,590) | Kaplan–Meier median of the recalled age (interview question "How old were you when you had your first menstrual period?") | MAR Abstract, Table 1 | "The median age at menarche decreased from 1995 (12.1) to 2013–2017 (11.9)." Table 1, 2013–2017: 10,590 women; mean 12.5 (SE 0.03); median 11.9 (SE 0.04). The report: "In 2013–2017, one-half of women reached menarche by age 11 years and 10 months." |
| USA, NSFG 2013–2017, cumulative share with first period by age | 8: 0.01; 9: 0.04; 10: 0.10; 11: 0.26; 12: 0.53; 13: 0.77; 14: 0.90; 15: 0.96 | Table 2, "Total" row (header says "Percent", values are proportions) | MAR Table 2 | "Total … 0.01 (0.001) 0.04 (0.003) 0.10 (0.004) 0.26 (0.008) 0.53 (0.009) 0.77 (0.008) 0.90 (0.005) 0.96 (0.003)" |
| USA, NSFG earlier periods | median 12.1 (1995), 12.0 (2002), 12.0 (2006–2010) | same method | MAR Table 1 | cells as printed |
| 27 low- and middle-income countries (16 World Fertility Surveys, 28 DHS) | mean 14.66 (1932 birth cohort) to 12.86 years (2002 birth cohort) | cohort trend of recalled mean age | LEO abstract only | "We see a trend which is declining rapidly (from 14.66 to 12.86 years for the 1932 and 2002 cohorts, respectively)" |
| six Asian countries, 548,830 women in 22 cohorts, births 1873–1995 | mean 14.0 years (SD 1.4); "ranged from 12.6 to 15.5 years" (range of the country-by-cohort means, per the abstract) | recalled age, pooled | ABE abstract only | "The mean age of menarche was 14.0 years with a standard deviation (SD) of 1.4 years, ranged from 12.6 to 15.5 years." |

Notes:

- Thelarche (breast development) is a different event: Eckert-Lind et al. 2020
  (JAMA Pediatr 174:e195881, meta-analysis of 30 studies) found thelarche age
  "decreased 0.24 years … per decade from 1977 to 2013" — abstract seen in the
  database, not used in the tables because it is not menarche.
- The usual range from the two US sources: about 10% before 11 years (CHU) /
  by age 10 (MAR), about 90% by 13.75 (CHU) / by 14 (MAR). That is a 10th–90th
  range, not 5th–95th; no source read gives 5th–95th.
- First cycles often have no ovulation. MET1 (622 NZ women, weekly urine
  pregnanediol, cycles classed ovulatory by a stated threshold): "The incidence
  of ovulatory cycles increased from 48% in girls aged 10-14 yr to 72% by 20-24
  yr, reached a plateau of 98% in women aged 30-39 yr, then declined with the
  approach of the menopause to 66% in women over the age of 50 yr." (abstract
  only). MET2 (209 women aged 11–24 living with parents, 3 months of weekly
  urine): "Unfailing ovulation occurred in 22.9, 25.0, 44.8, 42.9, 63.2, 71.8 and
  82.6% of those who were less than 1, 1- less than 2, 2- less than 3, 3- less
  than 4, 4- less than 5, 5-8 and 9-12 years from menarche." (abstract only;
  "unfailing" means every sampled cycle in the 3 months was ovulatory). APT
  (200 Finnish schoolgirls, serum progesterone): "The times from menarche until
  50% of the cycles were ovulatory were about 1, 3, and 4.5 yr when the ages at
  menarche were less than 12.0, 12.0-12.9, and more than or equal to 13.0 yr,
  respectively." (abstract only). (MET2's "unfailing" meaning every sampled cycle was ovulatory is my reading of the abstract: inferred.) Three studies from the early 1980s, different
  methods; they agree that regular ovulation is reached some years after the
  first period, and that the interval is shorter after an earlier first period.

## 5. D — Age at natural menopause, and when natural fertility ends

| population | figure | what it is | source | verbatim quote |
| --- | --- | --- | --- | --- |
| USA, SWAN 1995–1997, seven centres, five ethnic groups, women aged 40–55, n = 14,620 | **median 51.4 years** | Cox model, adjusted for smoking, education and other factors; ages self-reported; cross-sectional | GOL abstract only | "Overall, median age at natural menopause was 51.4 years, after adjustment for smoking, education, marital status, history of heart disease, parity, race/ethnicity, employment, and prior use of oral contraceptives." |
| 24 countries, 46 studies (36 in the pooled mean) | **mean 48.8 years** (95% CI 48.3–49.2); mean ages across studies "ranging from 46 to 52 years" | random-effects meta-analysis of means; heterogeneity I² = 99.6% | SCH abstract and Results | "The meta-analysis of ANM included 36 studies, which gave an overall summary mean ANM of 48.78 (95% CI: 48.33, 49.22). However, there was substantial heterogeneity between studies (I2 = 99.6%), with mean age ranging from 46 to 52 years" |
| by region (differences from Europe, Table 3, years) | Australia +0.73 (−0.68 to 2.14); USA −1.46 (−2.45 to −0.47); Asia −1.80 (−2.72 to −0.87); Africa −2.23 (−3.45 to −0.99); Middle East −3.18 (−4.10 to −2.25); Latin America −3.30 (−4.51 to −2.08) | meta-regression coefficients, reference = Europe; regional means themselves are in Figure 2, not read | SCH Table 3 | "ANM was generally lower among African, Latin American, Asian and Middle Eastern countries, and was highest in Europe and Australia, followed by the USA." |
| definition | "permanent cessation of menstruation resulting from the loss of ovarian follicular activity" (WHO); "Most studies defined ANM according to the WHO definition (n = 30)"; the Table 1 rows (including Germany, Nagel, n = 1009) list "12 months" as the definition | 12 months without a period is the operational rule in those studies | SCH Methods, Results, Table 1 | as quoted |
| Germany | "The average age at which women have their last period is 51." (federal health portal, English page "as at 03.02.2023", revision banner) | portal statement; mean or median not stated; no study cited next to the sentence in the extract | GUB | as quoted. **No German primary figure found.** NAG (EPIC-Heidelberg, 1,009 women with natural menopause) is in the SCH meta-analysis but its mean is only in a figure. Premature menopause: "before the age of 40" (GUB). |
| model | 49.6 years (95% CI 47.9–51.2; 95% PI 38.7–60.0) | threshold of 1,000 follicles per ovary in a fitted curve; not an observed age | WK | quoted in §2a |
| natural-fertility populations: age at last birth | "median age at last birth (ALB) for females is ∼40–41 years"; end-of-fertility curve: "<3% of women had their last birth at age 20 years … 4.5% at age 25 years, 7% at age 30 years, 12% at age 35 years and 20% at age 38 years. Thereafter, it rises rapidly to about 50% at age 41, almost 90% at age 45 years and approaching 100% at age 50 years." | six historical natural-fertility populations, 58,051 women; the curve is built from the three populations with the lowest hazards of end of fertility, so it is a lower-bound envelope, not an average of the six | EIJ abstract only | "The curve denoting the end of fertility indicates that <3% of women had their last birth at age 20 years meaning that almost 98% were able to have at least one child thereafter." Age at last birth is a live birth in a population that did not limit births; it includes couples who stopped for other reasons (the authors' own selection tries to limit this; details not read). |
| model of sterility, live birth | "75% of women starting to try to conceive at age 30 years will have a conception ending in a live birth within 1 year, 66% at age 35 years and 44% at age 40 years. Within 4 years … 91, 84 and 64%." | Monte Carlo simulation from assumed monthly probabilities, miscarriage risk and age-specific sterility; a model, not observation | LER04 abstract only | as quoted. LER08 (abstract only, no numbers): "Using this new estimate, sterility increases with age much more slowly than with most previous estimates." |

Reading the two kinds of mark: menopause is an event seen as 12 months without a
period; the Eijkemans curve is about the last birth. Their medians (about 41 in
EIJ, 51.4 in GOL) come from different populations and eras, so the gap between
them is not a measurement; that the last birth tends to come some years before
the last period is my reading (inferred).

## 6. E — Chance of pregnancy by the woman's age

### 6a. Per cycle and within a year of trying

All four cohorts follow women who were trying, with no known infertility, for
up to 12 cycles, started within 3 cycles of trying. They are volunteers who
planned a pregnancy and signed up (web or natural-family-planning centres),
so they are not "all women".

| study | who, where, when, n | outcome | age | figure | source | verbatim / table cell |
| --- | --- | --- | --- | --- | --- | --- |
| WES (PRESTO) | 2,962 couples, USA and Canada, web-recruited pregnancy planners, enrolled June 2013–July 2017; trying ≤ 3 cycles at entry; no history of infertility; follow-up up to 12 cycles; mean female age 29.9 | self-reported pregnancy from questionnaires; cycles estimated from last-period dates; life-table, "unadjusted cumulative pregnancy proportion" | 21–24 | 6 cycles 56.8% (49.9–63.6); 12 cycles 70.8% (62.9–78.6); n = 242 | WES Table 2 | "21–24 | 138 | 242 | 931 | 56.8 (49.9, 63.6) | 70.8 (62.9, 78.6)" |
|  |  |  | 25–27 | 59.0% (54.6–63.5); 79.3% (74.7–83.9) | WES Table 2 | "25–27 | 356 | 558 | 2184 | 59.0 … 79.3" |
|  |  |  | 28–30 | 62.0% (58.6–65.3); 77.9% (74.4–81.5) | WES Table 2 | "28–30 | 606 | 946 | 3659 | 62.0 … 77.9" |
|  |  |  | 31–33 | 60.7%; 76.6% (72.7–80.5) | WES Table 2 | as printed |
|  |  |  | 34–36 | 55.9% (50.0–61.7); 74.8% (68.8–80.8) | WES Table 2 | as printed |
|  |  |  | 37–39 | 46.3% (37.3–55.3); 67.4% (57.7–77.0); n = 141 | WES Table 2 | as printed |
|  |  |  | 40–45 | 27.6% (12.1–43.1); 55.5% (30.7–80.2); n = 38 | WES Table 2 | "40–45 | 13 | 38 | 201 | 27.6 (12.1, 43.1) | 55.5 (30.7, 80.2)" |
| WES, per-cycle ratio | same | fecundability ratio (per-cycle probability relative to age 21–24), adjusted for education, smoking, alcohol, BMI, activity, partner traits, intercourse frequency, partner age | 25–27 / 28–30 / 31–33 / 34–36 / 37–39 / 40–45 | 0.91 / 0.88 / 0.87 / 0.82 / 0.60 / 0.40 (unadjusted 1.06 / 1.08 / 1.06 / 1.02 / 0.75 / 0.48) | WES Results | "Women aged 40–45 years were 60% less likely to conceive in any given cycle than women aged 21–24 years." The curve is an "inverted-J" unadjusted and "more linear" adjusted. Viable pregnancy as outcome: FR 0.61 at 37–39 and 0.38 at 40–45. |
| ROT (Snart Gravid) | 2,820 Danish women, general population, internet-recruited planners, from June 2007; aged 18–40; trying < 3 cycles at entry; no infertility; up to 12 cycles | cumulative probability of conception in 12 cycles, life-table, "accounts for censoring events" | 20–24 | 78% (314/466) | ROT Table 2 | "20–24 | 314/466 | 78%" |
|  |  |  | 25–29 | 83% (996/1355) | ROT Table 2 | as printed |
|  |  |  | 30–34 | 87% (625/791) | ROT Table 2 | as printed |
|  |  |  | 35–40 | 72% (140/208) | ROT Table 2 | as printed. Total 83% (2075/2820). Adjusted fecundability ratio at 35–40: 0.77 (0.62–0.97) against 20–24. |
| STE (Time to Conceive) | 960 women aged 30–44, USA (recruitment April 2008–August 2015 for the analysis), trying ≤ 3 months, no infertility, PCOS or endometriosis; 17% withdrew, censored or lost | pregnancy = positive home pregnancy test (so includes very early losses); Kaplan–Meier / discrete Cox | 30–31 | first cycle 19.7%; average per cycle 19.5% (17.3–22.2); 6 cycles 77%; 12 cycles 87% | STE Table 2 | "30–31 | 353 | 1261 | 19.7% (15.9–25.9) | 19.5% (17.3–22.2) | 77% (72–81) | 87% (82–91)" |
|  |  |  | 34–35 | average per cycle 16.2% (13.4–19.7); 6 cycles 71%; 12 cycles 82% | STE Table 2 | as printed |
|  |  |  | 38–39 | 13.2% (9.3–18.8); 62%; 71% | STE Table 2 | as printed |
|  |  |  | 40–41 | 8.6% (5.2–14.0); 47%; 54% | STE Table 2 | as printed |
|  |  |  | 42–44 | 6.6% (2.7–15.8); 29%; 48% (24–80), n = 76 cycles | STE Table 2 | as printed. Whole cohort: "Average fecundability in the cohort was 17.5%. Sixty-five percent of the cohort conceived in the first 6 cycles of attempt and 78% by 12 cycles of attempt." |
| DUN04 | 782 couples, 7 European natural-family-planning centres; women aged 18–40; daily intercourse records | clinical pregnancy; "infertility" defined as not conceiving within 12 months; sterility = unable without assisted reproduction; derived from estimated fecundability distributions | 19–26 / 27–34 / 35–39 | not pregnant after 12 cycles: 8% / 13–14% / 18%; sterility about 1% at every age | DUN04 abstract only | "The percentage infertility was estimated at 8% for women aged 19-26 years, 13-14% for women aged 27-34 years and 18% for women aged 35-39 years." |
| DUN02 | same 782 couples, 5,860 cycles; day of ovulation from basal body temperature | day-specific probability of clinical pregnancy; fertile window 6 days | 19–26 vs 35–39 | "probabilities of pregnancy twice as high for women aged 19-26 years compared with women aged 35-39 years"; "no evidence for a shorter fertile window" | DUN02 abstract only | as quoted; no absolute per-cycle figure in the abstract |

### 6b. The father's age (same studies)

| study | figure | source | quote |
| --- | --- | --- | --- |
| WES | male age: adjusted FR 1.11 / 1.14 / 1.05 / 1.04 / 1.13 / 1.02 for 25–27 … ≥ 40 against 21–24; none significant; 12-cycle cumulative 70.0% (21–24), 78.2% (28–30), 68.9% (≥ 40) | WES Table 2 | "after adjustment for female age and other covariates, there was no substantial association between male age and fecundability." |
| ROT | male age 35–39: 0.95 (adjusted, per abstract) against younger men | ROT abstract | "Male age showed a similar but smaller decrease, declining to 0.95 for men aged 35-39 years." |
| DUN04 | "Starting in the late 30s, male age was an important factor, with the percentage failing to conceive within 12 cycles increasing from an estimated 18-28% between ages 35 and 40 years" (abstract is cut by the database in the middle of this sentence; the denominator group is not stated there) | DUN04 abstract only | as quoted |
| DUN02 | "Controlling for age of the woman, fertility was significantly reduced for men aged >35 years." | DUN02 abstract only | as quoted |

The four studies do not agree on the father's age: DUN02/DUN04 (clinical
pregnancy, natural-family-planning couples) find an effect after the late 30s;
WES and ROT (self-reported pregnancy, internet cohorts) find none after
adjustment, or a small one. Set side by side, not reconciled.

### 6c. Pregnancies that end in miscarriage, by the woman's age

| study | who | outcome | age | figure | source | cell |
| --- | --- | --- | --- | --- | --- | --- |
| MAG | all pregnancies registered in Norway 2009–2013, **421,201 pregnancies** (299,178 live births, 1,317 stillbirths, 43,803 miscarriages, 76,903 induced abortions); registers of births, hospital contacts and induced abortions | miscarriage = fetal loss before 20 weeks (birth register after 12 weeks; hospital-contact diagnoses for earlier losses); "risk … including induced abortions" assumes induced abortions would have carried the same risk | < 20 | 15.8% (2,698 of 17,066) | MAG Table 1 | "<20 | 17 066 | 5792 (33.9) | 28 (0.2) | 10 083 (59.1) | 1163 (16.7) | 2698 (15.8)" |
|  |  |  | 20–24 | 11.3% | MAG Table 1 | "20-24 | 70 829 | … | 5473 (11.2) | 7987 (11.3)" |
|  |  |  | 25–29 | 9.8% (lowest group; lowest single age 27: 9.5%) | MAG Table 1, Results | "The risk of miscarriage was lowest among women aged 25-29 (9.8%), with the absolute lowest risk at age 27 (9.5%), and the highest risk at age 45 and over (53.6%)." |
|  |  |  | 30–34 | 10.8% | MAG Table 1 | "30-34 | 123 266 | … | 11 921 (10.8) | 13 362 (10.8)" |
|  |  |  | 35–39 | 16.7% | MAG Table 1 | "35-39 | 68 502 | … | 9819 (16.7) | 11 414 (16.7)" |
|  |  |  | 40–44 | 32.2% (33.2% excluding induced abortions from the denominator) | MAG Table 1 | "40-44 | 18 076 | … | 4673 (33.2) | 5820 (32.2)" |
|  |  |  | 45 and over | 53.6% (n = 1,315 pregnancies) | MAG Table 1 | ">45 | 1315 | … | 572 (56.9) | 705 (53.6)" |
|  |  |  | all | 12.8% | MAG Results | "After correcting for induced abortions, the overall risk of miscarriage was 12.8%." |
| NYB | 634,272 women, 1,221,546 pregnancy outcomes, Denmark 1978–1992, hospital register | "fetal loss" = spontaneous abortion leading to hospital admission, ectopic pregnancy, stillbirth; relative to pregnancies "intended to be carried to term" | 20–24; ≥ 45 | spontaneous abortion 8.9% (20–24) to 74.7% (≥ 45); "At age 42 years, more than half of such pregnancies resulted in fetal loss"; overall 13.5% | NYB abstract only | "The risk of a spontaneous abortion was 8.9% in women aged 20-24 years and 74.7% in those aged 45 years or more." |

MAG's introduction says most studies report "12% to 15% loss among recognised
pregnancies by 20 weeks". Losses before a pregnancy is recognised are not in any
of these figures. MAG note: the observed rate "is sensitive to how early women
recognise their pregnancies". MAG Table 2: after a previous miscarriage the
risk was 21.1% (previous live birth 12.2%, no previous pregnancy 11.6%), all
ages; recurrence odds ratios 1.54, 2.21, 3.97 after one, two, three or more.

NYB (1978–1992, hospital-admitted losses only) and MAG (2009–2013, includes
hospital contacts for early losses) differ by 30 years and by case definition;
the older study's 74.7% at 45+ is above MAG's 53.6%. Not averaged.

## 7. For the line of years (chapter 0)

One source for the whole series: **WK** (model fitted to 325 ovary counts;
**per ovary**; "average" = central value of a log-scale fit; 95% prediction
intervals attached). Doubling for both ovaries is my arithmetic (inferred;
WK never states "per woman"). Age 20 is not given by WK (no figure and no
percentage; interpolating would be mine), so the series has no 20.

| point on the line | lay reading, both ovaries (inferred: 2 × per ovary, rounded) | exact value in WK (per ovary) | wide range between women (95% PI, per ovary) | WK locator |
| --- | --- | --- | --- | --- |
| about 20 weeks after conception, the peak | about 600,000 | 300,000 | 35,000 – 2,534,000 | Results; Fig 4 |
| birth | about 600,000 | 295,000 | 34,800 – 2,508,000 | Results; Fig 4 |
| age 13 | about 360,000 | 180,000 | 21,300 – 1,512,000 | Fig 4 |
| age 25 | about 130,000 | 65,000 | 7,700 – 546,000 | Fig 4 |
| age 30 | about 70,000 | 12% of the peak ≈ 36,000 (inferred) | not given | Results, Fig 5 |
| age 35 | about 30,000 | 16,000 | 1,900 – 135,000 | Fig 4 |
| age 40 | about 20,000 | 3% of the peak ≈ 9,000 (inferred) | not given | Results, Fig 5 |
| menopause | fewer than 2,000 in both (below 1,000 per ovary is the definition) | < 1,000 per ovary at 49.6 years | menopause age 38.7 – 60.0 | Results; Fig 4 |

Two marks on the same line:

| mark | median or mean | range | source |
| --- | --- | --- | --- |
| first period | Germany median 12.8 years (KiGGS, abstract only); USA median 12.43 (NHANES III, abstract only) or 11.9 (NSFG 2013–2017, recalled by women 15–44) | USA, 10% by about age 10–11 and 90% by 13.75–14 (CHU, MAR) | KAH, CHU, MAR |
| last period (menopause) | USA median 51.4 (SWAN); pooled mean 48.8 across 24 countries, study means 46–52; Germany "51" (portal, no study) | model PI 38.7–60.0 (WK); premature before 40 (GUB) | GOL, SCH, GUB, WK |

Eggs ovulated, if the line wants a third mark: "about 450" in a modern Western
life (EAT, rough arithmetic with American assumptions), "perhaps 160" in a
forager life.

For the first-cycles mark: ovulation in about half of cycles at 10–14 years,
72% at 20–24, 98% at 30–39 (MET1, abstract only; NZ, weekly urine).

How the series reads to a lay adult without a conflict: "before birth the
ovaries hold the most eggs ever — about six hundred thousand, give or take a
factor of ten from woman to woman; by the first periods perhaps a third fewer;
by thirty a small fraction; by menopause almost none." Every step is the same
curve. Do not draw the curve as a line through one woman's life; it is a line
through different women's ovaries.

## 8. For a small table: "chance of pregnancy by the woman's age"

Constraint: at most 6 rows, at most 3 columns, each column from one study.
Age bins differ between studies; a table that puts two studies side by side has
to print each study's own bin. Proposal A keeps the bins aligned by choosing a
within-a-year study (ROT) whose bins match MAG; it has no 40+ row for that
column. Proposal B uses the study that reaches 40–45 (WES), with unaligned bins.

**Proposal A** (preferred if the table stops at 40):

| woman's age | pregnant within a year of trying | pregnancies that end in miscarriage |
| --- | --- | --- |
| 20–24 | 78% | 11.3% |
| 25–29 | 83% | 9.8% |
| 30–34 | 87% | 10.8% |
| 35–39 (ROT: 35–40) | 72% | 16.7% |
| 40–44 | — (not in ROT; ROT stops at 40) | 32.2% |

Caption: "Within a year of trying: Danish women planning a pregnancy, who joined a
web study from 2007 (ROT, n = 2,820; life-table estimate). Miscarriage: all pregnancies registered in Norway 2009–2013, share
ending in miscarriage before 20 weeks (MAG, n = 421,201; induced abortions
accounted for)."

**Proposal B** (reaches the 40s; bins as printed by each study):

| woman's age | pregnant within a year of trying (WES bins) | pregnancies that end in miscarriage (MAG bins) |
| --- | --- | --- |
| 21–24 (MAG 20–24) | 70.8% | 11.3% |
| 28–30 (MAG 25–29 / 30–34, 9.8% / 10.8%) | 77.9% | 9.8–10.8% |
| 34–36 (MAG 35–39) | 74.8% | 16.7% |
| 37–39 (MAG 35–39) | 67.4% | 16.7% |
| 40–45 (MAG 40–44) | 55.5% (30.7–80.2; n = 38 women) | 32.2% |

Caption: "Within a year of trying: North American women planning a pregnancy who
joined a web study 2013–2017 (WES, n = 2,962; self-reported pregnancy; life-table
estimate). Miscarriage: Norway register 2009–2013 (MAG)."

Third column, "within one cycle", is not offered. No single study read gives an
absolute per-cycle figure from the early 20s to the 40s: STE gives per-cycle
averages only for 30–44 (19.5% at 30–31, 16.2% at 34–35, 13.2% at 38–39, 8.6% at
40–41, 6.6% at 42–44; positive home test; 960 women), WES and ROT give ratios
and cumulative shares, DUN02 gives a ratio (about 2 : 1 between 19–26 and 35–39,
abstract only). If a third column is wanted, STE alone can fill rows from 30 on.

## 9. Cautions

- **Counts are not followed over time.** WK pools 325 ovaries from different
  women (autopsy at young ages, surgery at older ages; the authors say this may
  matter). The 95% prediction intervals are about two orders of magnitude wide.
  The curve is a model; menopause in the model is a threshold (1,000 per ovary),
  not an observation.
- **WK is not the textbook picture.** WK's fitted peak is 300,000 per ovary
  (about 600,000 in both, inferred); the textbook "about 7 million" is not
  supported by anything read here (BAK, the likely origin, was not read; FOR
  counts 680,000 follicles at 34 weeks). The differences may be one of
  definition (all germ cells including those that have not formed follicles, as
  against non-growing follicles) — that is a hypothesis; none of the
  abstracts read says so.
- **"For 95% of women"** in WK's 12%-at-30 and 3%-at-40 sentence is not
  explained in the text; Figure 5 is a curve for women "whose ovarian reserve
  declines in line with our model" (the figure legend). Treat 12% and 3% as the
  model's percent of each woman's own peak, not of a common count (this is a
  reading of the legend; the legend also says high and low peaks go with late and
  early menopause, which is the authors' hypothesis).
- **Other models disagree in shape.** FAD92 has a break at 25,000 follicles and
  37.5 years; HAN and WK find no break ("no sudden change", HAN). Side by side:
  WK 16,000 per ovary at 35; FAD92 25,000 at 37.5 (the abstract does not say
  per ovary or per woman). Not reconciled.
- **Selected populations.** WES, ROT, STE and the Dunson studies are women who
  plan pregnancies and join a study (web advertisements; natural-family-planning
  centres), with no known infertility, mostly well educated. They are not "all women", and older women in
  them are few (WES 40–45: 38 women; STE 42–44: 76 cycles; ROT 35–40: 208).
- **Outcomes differ.** Self-reported pregnancy (WES, ROT), positive home test
  including early loss (STE), clinical pregnancy (Dunson), live birth (EIJ,
  LER04). Miscarriage figures are for recognised pregnancies in registers
  (MAG, NYB), not for all conceptions.
- **Historical populations.** EIJ uses historical natural-fertility populations
  (the authors argue the pattern is similar today); EAT's forager numbers are
  from a few societies and assumed ages.
- **Self-report.** Menarche in KiGGS is status-quo (girls answer now); NSFG
  recalls up to 44 years back, in whole years, which is why a median can read
  "11 years and 10 months" (inference: ages are reported in completed years).
  Menopause in SWAN and most SCH studies is self-reported.
- **NSFG median (11.9) vs NHANES III median (12.43) vs KiGGS (12.8)** are three
  surveys, three methods, three countries or decades; they do not show a trend
  between each other. MAR itself reports a median fall from 12.1 to 11.9 over
  1995–2017 with a flat mean.
- Wording: no source above says "decline" as a judgment; the figures are
  falls in a count or a probability. Keep to "falls from … to …".

## 10. Not found or not verified

- **Baker 1963** (the origin of the textbook 7 million): not read, no abstract.
  The textbook figure is unverified.
- **Hansen 2008** counts (stereology of 122 women): only the abstract; no number
  at any age from it. Full text is not open in the databases tried.
- **Dunson 2002** day-specific probabilities by age group: full text is
  paywalled; only the ratio of 2 : 1 is verified. **Dunson 2004**'s "18-28%"
  sentence is cut in the database abstract.
- **A German primary figure for menopause**: none found. The 51 is a portal
  statement without a study next to it; EPIC-Heidelberg (NAG) is a German cohort
  whose mean is in SCH's Figure 2, not read.
- **KiGGS** full text (n, age range of the sample, fieldwork years): not read
  (the RKI PDF failed a certificate check).
- **Eijkemans 2014** body (percentiles per population, definitions): not served;
  the abstract only. Leridon 2008 numbers: abstract carries none.
- **SCH Figure 2** (regional means) not read; regional differences are from
  Table 3 coefficients only.
- **Wesselink 2017 per-cycle absolute probabilities**: the paper gives ratios and
  cumulative shares, not absolute per-cycle values.
- **Rothman 2013 and Wesselink 2017 vs Steiner 2016** use different outcomes and
  age bins; STE comments on the 12-cycle shares
  (STE cites 88% at 31–34 and 73% at 35–44 from a German cohort by Gnoth et al., not read; STE: "Thus there is relative consistency across cohorts").
- **Fieldwork years for KiGGS and NHANES III** are not in the abstracts read; not stated here.
- Eaton et al.: full author list not seen.

## 11. Disagreements with the textbook figures now in the piece

| textbook figure in the piece | what the primary source read says |
| --- | --- |
| peak about 7 million before birth | WK model peak 300,000 per ovary (about 600,000 in both, inferred), 95% PI 35,000–2,534,000 per ovary; FOR 680,000 at 34 weeks (abstract, per ovary as the Design line states). The 7 million is not found in any source read; BAK unread. |
| 600,000–2 million at birth | WK 295,000 per ovary, about 590,000 in both (PI 34,800–2,508,000 per ovary, about 70,000 to 5 million in both): the textbook lower edge matches the average; the textbook upper edge sits inside the model's wide range. |
| 40,000–400,000 at puberty | WK at 13: 180,000 per ovary, about 360,000 in both (PI per ovary 21,300–1,512,000). The average lies inside the textbook range; the prediction interval runs past both ends. |
| about 400 released | EAT: about 450 (American 1990s assumptions) or perhaps 160 (foragers); rough arithmetic, not a count. |
| about 12 (first period) | KiGGS Germany median 12.8; NHANES III 12.43; NSFG 2013–2017 11.9 (recalled). "About 12" is within the span but Germany is nearer 13. |
| about 50 (menopause) | WK model 49.6; SWAN median 51.4; meta-analysis mean 48.8 (study means 46–52); German portal 51. Consistent. |
| no count after puberty; no probabilities | now in §2a and §6 |

## 12. Verification

Figures and sources by how they were read (2026-12-10):

- **30 sources listed.** Full text read (8): WK (with the Figure 4 image),
  EAT, MAR (Abstract, Methods, Tables 1–2), SCH (Methods, Results, Tables),
  WES, ROT, STE, MAG.
- **Web page (1):** GUB (extract of the page text).
- **Abstract only (20):** HAN, FAD92, FAD96, FOR, BEN, KAH, CHU, LEO, ABE, APT,
  MET1, MET2, GOL, EIJ, LER04, LER08, DUN02, DUN04, NYB, NAG (NAG yields no number).
- **Not read (1):** BAK.
- Numbers not read on any page and therefore excluded or marked: the 7 million;
  KiGGS and NHANES III fieldwork years; a German menopause median from a study.
- Cross-checks done: WK's Table 1 sums to 325 ovaries; the 12% at 30 and 16,000
  at 35 and the 3% at 40 are mutually plausible with the 65,000 at 25 and the
  300,000 peak (36,000 and 9,000 are my percentages); ROT's 87% and 72% are
  repeated in STE; Magnus Table 1's age-specific figures reproduce the abstract's
  "10%" and "53%".
- Arithmetic is marked "inferred" wherever it is mine (doubling for both
  ovaries, 12% and 3% of 300,000).
- Fetched copies, the Europe PMC and NCBI E-utilities downloads, and the
  Figure 4 image are in `/tmp/claude-503/w/`; the helper scripts in
  `/tmp/claude-503/s/`. No code was run from any fetched file; web text was
  treated as data.
