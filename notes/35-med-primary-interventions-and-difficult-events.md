<!-- SPDX-License-Identifier: CC0-1.0 -->

# Interventions and difficult events around pregnancy, birth and the first hour — what is physically done, how often, and what is measured in the baby and the mother at the time

## What the journey needs from this note

The piece **names** interventions and difficult events in words at their
stage; nothing of them is drawn. Per item it needs one or two plain
sentences on what it physically is, one sourced rate, and at most one
measured fact about the baby at the time. That is §14 ("One table: how
often"), §15 (the baby at the time), §16 (what the piece can say) and
§17 (what it must not say). Sections 2–3 (induction, pain relief) were
written in full before the scope was cut on 2026-12-03; sections 4–13
are in the reduced form only. Three rules carry over to every sentence:

1. A rate is always "in [country], [year]" — rates of induction,
   epidural, episiotomy, caesarean differ two- to tenfold between
   comparable countries (rows 1.1, 2.1, 3.4, 5.1).
2. A measured response in the baby (a hormone, a heart rate, a
   behaviour) is stated as measured; it is never translated into what
   the baby felt or what it meant later.
3. Benefit and harm are both named where the source gives both, in
   absolute numbers.

Registers: `obstetric` (what is done, how often), `physiological`
(what is measured in the baby and mother at the time), `epidemiological`
(rates, outcomes). No `psychological` claims in this note — the
lineage's readings belong to the other half of the project. Warrants
per datum: `measured` (in a full text read here), `cited` (from an
abstract only — marked "abstract" — or a paper repeating another study,
named), `inferred` (interpretation; my arithmetic marked "mine"),
`modelled`, `consensus` (guideline), `contested`. **Age conventions**:
GA = completed weeks from the last menstrual period; "wk, n.d." = the
source does not define its convention. Every row giving a week states
which.

Written 2026-12-03 for `a-beginning/docs/MEDICAL-RESEARCH-PLAN.md` §6
("Interventions, described neutrally") and the decisions of 2026-12-03
in `a-beginning/docs/DECISIONS.md` (warn once, then "not shy";
`SAFETY-AND-ETHICS.md` §4). Not repeated here: labour curves and the
epidural/oxytocin shares of Zhang 2010 (note 24 §2), Righard & Alade,
Widström, the Leboyer trial and its clamping times (note 28 §§4–7),
induction trials at 41 weeks (note 30 §8b), third stage and cord flow
(note 31 §8), first breath (note 32 §9), fetal needling abstracts
(note 34 §10 — extended in §10 here).

Locators: JATS XML from Europe PMC / NCBI (section heading as printed,
`Table N`, Cochrane "Summary of findings N" = SoF N); the US vital
statistics report by PDF page. Full texts are kept outside the
repository (`/private/tmp/claude-503/w/papers-interventions/`). Parts of
Q8–Q12 were read by two sub-readers; every figure from a saved full
text that is used here was re-found in the saved file (§1, last
paragraph).

## 1. Sources read

All obtained 2026-12-03. "Full" = JATS XML read in the sections cited;
"abstract-level" = the PMC copy of a Cochrane review contains only the
abstract and plain-language summary, so its figures are `cited`.

| id | citation | obtained how | read how |
| --- | --- | --- | --- |
| SEI20 | A. E. Seijmonsbergen-Schermers et al., "Variations in use of childbirth interventions in 13 high-income countries: a multinational cross-sectional study", *PLoS Med* 17, e1003103 (2020), doi:10.1371/journal.pmed.1003103 | Europe PMC XML, PMC7244098 | full (Abstract, Table 3) |
| NVSR25 | M. J. K. Osterman, B. E. Hamilton, J. A. Martin, A. K. Driscoll, C. P. Valenzuela, "Births: final data for 2023", *Natl Vital Stat Rep* 74(1) (2025) | CDC PDF (via WebFetch, saved) | text pp. 1, 6, 7; table p. 70 |
| DEV23 | M. D. de Vaan et al., "Mechanical methods for induction of labour", *Cochrane* (2023), doi:10.1002/14651858.CD001233.pub4 | NCBI XML, PMC10061553 | full (Abstract, SoF 1–3, Background) |
| FIN20 | E. M. Finucane et al., "Membrane sweeping for induction of labour", *Cochrane* (2020), doi:10.1002/14651858.CD000451.pub3 | NCBI XML, PMC7044809 | abstract-level |
| RAT26 | S. Rattanakanokchai et al., "Methods of induction of labour: a network meta-analysis", *Cochrane* (2026), doi:10.1002/14651858.CD015234.pub2 | Europe PMC record | abstract |
| SMY13 | R. M. Smyth, C. Markham, T. Dowswell, "Amniotomy for shortening spontaneous labour", *Cochrane* (2013), doi:10.1002/14651858.CD006167.pub4 | XML, PMC11299146 | abstract-level |
| SIM08 | K. R. Simpson, D. C. James, "Effects of oxytocin-induced uterine hyperstimulation during labor on fetal oxygen status and fetal heart rate patterns", *Am J Obstet Gynecol* (2008), doi:10.1016/j.ajog.2007.12.015 | Europe PMC record | abstract |
| ANI18 | M. Anim-Somuah, R. M. Smyth, A. M. Cyna, A. Cuthbert, "Epidural versus non-epidural or no analgesia for pain management in labour", *Cochrane* (2018), doi:10.1002/14651858.CD000331.pub4 | Europe PMC record; XML PMC6494646 abstract-level | abstract |
| SMI18 | L. A. Smith, E. Burns, A. Cuthbert, "Parenteral opioids for maternal pain management in labour", *Cochrane* (2018), doi:10.1002/14651858.CD007396.pub3 | XML, PMC6513033 | abstract-level |
| SAN26 | N. M. Santiago-Aponte et al., "Prospective observational study quantifying maternal-fetal fentanyl transmission in epidural analgesia infusion using umbilical cord blood and neonatal meconium", *J Perinatol* (2026), doi:10.1038/s41372-025-02416-9 | XML, PMC13121003 | Abstract, Results |
| RAN01 | A.-B. Ransjö-Arvidson et al., "Maternal analgesia during labor disturbs newborn behavior: effects on breastfeeding, temperature, and crying", *Birth* 28 (2001), doi:10.1046/j.1523-536x.2001.00005.x | Europe PMC record | abstract |
| BRI19 | K. Brimdyr et al., "The effect of labor medications on normal newborn behavior in the first hour after birth: a prospective cohort study", *Early Hum Dev* (2019), doi:10.1016/j.earlhumdev.2019.03.019 | Europe PMC record | abstract |
| TAK21 | Y. Takahashi, K. Uvnäs-Moberg, E. Nissen et al., "Epidural analgesia with or without oxytocin, but not oxytocin alone, administered during birth disturbs infant pre-feeding and sucking behaviors and maternal oxytocin levels in connection with a breastfeed two days later", *Front Neurosci* 15 (2021), doi:10.3389/fnins.2021.673184 | XML, PMC8276259 | Abstract |
| BRO20 | K. Broughton, A. G. Clark, A. P. Ray, "Nitrous oxide for labor analgesia: what we know to date", *Ochsner J* (2020), doi:10.31486/toj.19.0102 | XML, PMC7755562 | History; Maternal and fetal safety |
| LIK14 | F. E. Likis et al., "Nitrous oxide for the management of labor pain: a systematic review", *Anesth Analg* (2014), doi:10.1213/ane.0b013e3182a7f73c | Europe PMC record | abstract |
| IRE82 | L. Irestedt, H. Lagercrantz, P. Hjemdahl et al., "Fetal and maternal plasma catecholamine levels at elective cesarean section under general or epidural anesthesia versus vaginal delivery", *Am J Obstet Gynecol* (1982), doi:10.1016/0002-9378(82)90783-9 | Europe PMC record | abstract |
| HAG84 | K. Hägnevik et al., "Catecholamine surge and metabolic adaptation in the newborn after vaginal delivery and caesarean section", *Acta Paediatr Scand* (1984), doi:10.1111/j.1651-2227.1984.tb09982.x | Europe PMC record | abstract |
| McC21 | A. R. McCallum et al., "The effect of COVID-19 on general anaesthesia rates for caesarean section", *Int J Obstet Anesth* (2021), doi:10.1016/j.ijoa.2021.103188 | XML, PMC8144898 | Results |
| ALF17 | Z. Alfirevic, D. Devane, G. M. Gyte, A. Cuthbert, "Continuous cardiotocography (CTG) as a form of electronic fetal monitoring (EFM) for fetal assessment during labour", *Cochrane* (2017), doi:10.1002/14651858.CD006066.pub3 | XML, PMC6464257 | abstract-level |
| JIA17 | H. Jiang, X. Qian, G. Carroli, P. Garner, "Selective versus routine use of episiotomy for vaginal birth", *Cochrane* (2017), doi:10.1002/14651858.CD000081.pub3 | XML, PMC5449575 | full (Abstract, Description of the intervention) |
| HOF17 | G. J. Hofmeyr, J. P. Vogel, A. Cuthbert, M. Singata, "Fundal pressure during the second stage of labour", *Cochrane* (2017), doi:10.1002/14651858.CD006067.pub3 | XML, PMC6464399 | abstract-level |
| FAR21 | E. Farrington et al., "The prevalence of uterine fundal pressure during the second stage of labour for women giving birth in health facilities: a systematic review and meta-analysis", *Reprod Health* 18 (2021), doi:10.1186/s12978-021-01148-1 | XML, PMC8132352 | Abstract |
| PIE26 | S. Pietilä et al., "Twenty-year trends in fetal scalp-blood sampling and birth outcomes: a single-center retrospective cohort study of 40 309 women in labor", *Acta Obstet Gynecol Scand* (2026), doi:10.1111/aogs.70110 | XML, PMC12856703 | Abstract, Introduction, Table 1 |
| BET21 | A. P. Betran, J. Ye, A.-B. Moller, J. P. Souza, J. Zhang, "Trends and projections of caesarean section rates: global and regional estimates", *BMJ Glob Health* 6, e005671 (2021), doi:10.1136/bmjgh-2021-005671 | XML, PMC8208001 | Abstract |
| TIT09 | A. T. Tita et al., "Timing of elective repeat cesarean delivery at term and neonatal outcomes", *N Engl J Med* 360 (2009), doi:10.1056/NEJMoa0803267 | NCBI XML (author manuscript), PMC2811696 | Methods, Table 2 |
| HAN08 | A. K. Hansen, K. Wisborg, N. Uldbjerg, T. B. Henriksen, "Risk of respiratory morbidity in term infants delivered by elective caesarean section: cohort study", *BMJ* 336 (2008), doi:10.1136/bmj.39405.539282.BE | XML PMC2190264 (front matter only); BMJ page 403 | abstract |
| PEE17 | M. Peesay, "Nuchal cord and its implications", *Matern Health Neonatol Perinatol* 3:28 (2017), doi:10.1186/s40748-017-0068-7 | XML, PMC5719938 | Introduction |
| HOF15 | G. J. Hofmeyr, R. Kulier, H. M. West, "External cephalic version for breech presentation at term", *Cochrane* (2015), doi:10.1002/14651858.CD000083.pub3 | XML, PMC6505738 | abstract-level |
| McD13 | S. J. McDonald, P. Middleton, T. Dowswell, P. S. Morris, "Effect of timing of umbilical cord clamping of term infants on maternal and neonatal outcomes", *Cochrane* (2013), doi:10.1002/14651858.CD004074.pub3 | XML, PMC6544813 | abstract-level |
| SHA12 | P. S. Shah et al., "Breastfeeding or breast milk for procedural pain in neonates", *Cochrane* (2012), doi:10.1002/14651858.CD004950.pub3 | XML, PMC10108374 | abstract-level |
| STE16 | B. Stevens et al., "Sucrose for analgesia in newborn infants undergoing painful procedures", *Cochrane* (2016), doi:10.1002/14651858.CD001069.pub5 | XML, PMC6457867 | abstract-level |
| JOH17 | C. Johnston et al., "Skin-to-skin care for procedural pain in neonates", *Cochrane* (2017), doi:10.1002/14651858.CD008435.pub3 | XML, PMC6464258 (sub-reader) | abstract-level |
| CHA19 | S. Chawanpaiboon et al., "Global, regional, and national estimates of levels of preterm birth in 2014", *Lancet Glob Health* (2019), doi:10.1016/S2214-109X(18)30451-0 | XML, PMC6293055 (sub-reader) | Results, Table 2/4 |
| OHU23 | E. O. Ohuma et al., "National, regional, and global estimates of preterm birth in 2020, with trends from 2010", *Lancet* (2023), doi:10.1016/S0140-6736(23)00878-4 | Europe PMC record (sub-reader) | abstract |
| CAR08 | R. Carbajal et al., "Epidemiology and treatment of painful procedures in neonates in intensive care units", *JAMA* 300 (2008), doi:10.1001/jama.300.1.60 | Europe PMC record (sub-reader) | abstract |
| CON16 | A. Conde-Agudelo, J. L. Díaz-Rossello, "Kangaroo mother care to reduce morbidity and mortality in low birthweight infants", *Cochrane* (2016), doi:10.1002/14651858.CD002771.pub4 | XML, PMC6464509 (sub-reader) | abstract-level |
| IKMC21 | WHO Immediate KMC Study Group, "Immediate 'kangaroo mother care' and survival of infants with low birth weight", *N Engl J Med* (2021), doi:10.1056/NEJMoa2026486 | XML (author manuscript), PMC8108485 (sub-reader) | abstract |
| EPI15 | P. Y. Ancel, F. Goffinet et al., "Survival and morbidity of preterm children born at 22 through 34 weeks' gestation in France in 2011 (EPIPAGE-2)", *JAMA Pediatr* (2015), doi:10.1001/jamapediatrics.2014.3351 | Europe PMC record (sub-reader) | abstract |
| SAL19 | L. J. Salomon et al., "Risk of miscarriage following amniocentesis or chorionic villus sampling: systematic review and updated meta-analysis", *Ultrasound Obstet Gynecol* (2019), doi:10.1002/uog.20353 | Europe PMC record (sub-reader) | abstract |
| HAS09 | R. Hasan et al., "Association between first-trimester vaginal bleeding and miscarriage", *Obstet Gynecol* (2009), doi:10.1097/AOG.0b013e3181b79796 | NCBI XML (author manuscript), PMC2828396 (sub-reader) | Results |
| KHA25 | A. Khalil et al., "ISUOG Practice Guidelines (updated): role of ultrasound in twin pregnancy", *Ultrasound Obstet Gynecol* (2025), doi:10.1002/uog.29166 | XML, PMC11788470 (sub-reader) | sections searched |
| MAG17 | M. C. Magnus et al., "Vanishing twin syndrome among ART singletons and pregnancy outcomes", *Hum Reprod* (2017), doi:10.1093/humrep/dex277 | XML, PMC5850786 (sub-reader) | Introduction, Methods, Results |
| PIN05 | A. Pinborg, Ø. Lidegaard, N. la Cour Freiesleben, A. N. Andersen, "Consequences of vanishing twins in IVF/ICSI pregnancies", *Hum Reprod* (2005), doi:10.1093/humrep/dei142 | Europe PMC record (sub-reader) | abstract |
| DIC02 | R. P. Dickey et al., "Spontaneous reduction of multiple pregnancy: incidence and effect on outcome", *Am J Obstet Gynecol* (2002), doi:10.1067/mob.2002.118915 | Europe PMC record (sub-reader) | abstract |
| MAR16 | V. Márton, J. Zádori, Z. Kozinszky, A. Keresztúri, "Prevalences and pregnancy outcome of vanishing twin pregnancies achieved by IVF versus natural conception", *Fertil Steril* (2016), doi:10.1016/j.fertnstert.2016.07.1098 | Europe PMC record (sub-reader) | abstract |
| BEA20 | J. Bearak et al., "Unintended pregnancy and abortion by income, region, and the legal status of abortion: estimates from a comprehensive model for 1990–2019", *Lancet Glob Health* 8 (2020) e1152, doi:10.1016/S2214-109X(20)30315-6 | Europe PMC record (sub-reader); Lancet 403 | abstract |
| BEA22 | J. M. Bearak et al., "Country-specific estimates of unintended pregnancy and abortion incidence", *BMJ Glob Health* (2022) | XML, PMC8943721 (sub-reader) | Abstract, Results |
| UPA24 | U. D. Upadhyay et al., "Effectiveness and safety of telehealth medication abortion in the USA", *Nat Med* (2024) | XML, PMC11031403 (sub-reader) | Results, Table 3 |
| BER13 | N. Bernard et al., "Continuation of pregnancy after first-trimester exposure to mifepristone: an observational prospective study", *BJOG* (2013), doi:10.1111/1471-0528.12147 | Europe PMC record (sub-reader) | abstract |
| JIA17, HUI24, TAY23 | for Q12: JIA17 (above, Description of the intervention); H. Huistra, "'The husband, for whom she endures all this': Dutch men in childbirth, 1900–1940", *Soc Hist Med* (2024), doi:10.1093/shm/hkad088 (XML PMC11212312, Introduction); E. Taylor, "Hanna Rion and The Weekly Dispatch's twilight sleep crusade", *Med Humanit* (2023), doi:10.1136/medhum-2022-012595 (XML PMC10804001, Introduction) | sub-reader | sections |

Sub-reader figures re-checked by me in the saved texts before use:
SEI20 (all), HAS09 "1204 (27%)", MAG17 "638 (3%)", UPA24 "0.94% had a
confirmed or suspected continuing pregnancy", IKMC21 "Neonatal death
occurred in 191", CHA19 "10·6% (UI 9·0–12·0)", HUI24 "almost 60 per
cent of UK births and 90 per cent of US births", KHA25 "one in five of
all twin pregnancies". Figures from abstracts were not re-fetched; they
carry `cited`.

## 2. Q1 — Induction of labour and augmentation

**What is physically done.** Induction starts labour artificially;
augmentation speeds up a labour that has begun. The methods, from the
gentlest to the most direct:

- **Membrane sweep** — "a clinician inserts one or two fingers into the
  cervix and using a continuous circular sweeping motion detaches the
  inferior pole of the membranes from the lower uterine segment"; done
  without admission (FIN20, Abstract, Background). It is not counted as
  formal induction.
- **Prostaglandins** — dinoprostone (PGE2) as vaginal gel, tablet or a
  slow-release insert, or misoprostol (PGE1) tablets by mouth or in the
  vagina; they soften and open the cervix (DEV23, Description of the
  intervention). Doses in the 2026 network meta-analysis: misoprostol
  "≤ 50 μg" per dose (RAT26, abstract).
- **Balloon catheter** — a Foley urinary catheter or a purpose-made
  single or double balloon (Atad, Cook) "is introduced through the
  cervical canal to reach the extra-amniotic space. The balloon is then
  inflated to keep the catheter in place. Traction is applied to the
  catheter in some cases" (DEV23, How the intervention might work). Fill
  volumes were not given in the text read.
- **Amniotomy (artificial rupture of the membranes, ARM/AROM)** — the
  membranes in front of the head are opened through the cervix; used for
  induction and in established labour (SMY13; §4 below).
- **Oxytocin** — synthetic oxytocin by intravenous drip, alone, after
  amniotomy, or after a balloon (RAT26). The main hazard measured in the
  baby is contractions coming too often (tachysystole/"hyperstimulation"),
  which lowers fetal oxygen saturation (SIM08, row 1.12).

Duration: in the balloon-versus-prostaglandin trials, roughly half of
women had not given birth vaginally within 24 hours of the start (row
1.6). The time from start to birth is otherwise not tabulated in the
sources read.

| # | finding | value | age convention | population / country / year | n | design | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1.1 | induction rate, **nulliparous** women, singleton ≥ 37 wk | Sweden 13.8 %, Norway 19.7 %, Finland 23.0 %, Hesse (DE) 23.7 %, England 27.2 %, USA 27.8 %, Belgium 29.7 %, Denmark 31.9 %, Malta 33.0 %, Netherlands 33.3 %, Ireland 35.9 % | ≥ 37 wk (per national definition) | 13 high-income countries/regions, births 2013 | 4,729,307 births in total | cross-sectional registry comparison | SEI20 Table 3 | `measured` |
| 1.2 | range across the 13 countries | induction 14–36 % (nulliparous), 8–28 % (multiparous); augmentation after spontaneous onset 22–71 % / 7–38 % | ≥ 37 wk | as 1.1 | as 1.1 | as 1.1 | SEI20 Abstract | `measured` |
| 1.3 | augmentation after spontaneous onset, nulliparous | Finland 70.9 %, Norway 54.2 %, Netherlands 38.3 %, USA 35.3 %, Denmark 30.0 %, Ireland 26.2 %, Iceland 21.7 % | ≥ 37 wk | as 1.1 | as 1.1 | as 1.1 | SEI20 Table 3 | `measured` |
| 1.4 | induction and augmentation, **all births**, USA 2023 | induction 331.6 per 1000 live births (33.2 %); augmentation 208.9 per 1000 | all GA | USA, birth certificates 2023 | 3,596,017 | national vital statistics | NVSR25 PDF p. 70 (table of labour and delivery characteristics by age) | `measured` |
| 1.5 | England, all deliveries, onset of labour | induced 25 % (2013–14) → 33 % (2023–24); spontaneous 62 % → 42 %; caesarean before labour 13 % → 25 % | all GA | NHS Maternity Statistics, England | — | national statistics | NHS Digital "Deliveries over time" 2023–24 — **page returned 403; figures from a search-engine summary only** | `cited` (not read) |
| 1.6 | balloon vs vaginal PGE2: no vaginal birth within 24 h | 528 vs 533 per 1000 (RR 1.01) | > 24 wk, third trimester | 7 RCTs (Australia, China, Europe, Iran, India, Nigeria, USA, …) | 1685 | Cochrane review | DEV23 Summary of findings 1 | `measured` (review) |
| 1.7 | balloon vs vaginal PGE2: contractions too frequent **with fetal heart-rate changes** | 31 vs 11 per 1000 (RR 0.35, 0.18–0.67) | as 1.6 | 6 RCTs | 1966 | Cochrane review | DEV23 SoF 1 | `measured` (review) |
| 1.8 | balloon vs vaginal PGE2: caesarean | 238 vs 238 per 1000 (RR 1.00) | as 1.6 | 28 RCTs | 6619 | Cochrane review | DEV23 SoF 1 | `measured` (review) |
| 1.9 | balloon vs vaginal PGE2: serious neonatal morbidity or perinatal death | RR 0.48 (0.25–0.93) | as 1.6 | 8 RCTs | 2757 | Cochrane review | DEV23 Abstract | `measured` (review) |
| 1.10 | balloon vs low-dose oral misoprostol | no vaginal birth in 24 h 476 vs 609 per 1000; caesarean 222 vs 259 per 1000; hyperstimulation with FHR changes 29 vs 24 per 1000 (uncertain) | as 1.6 | 2–7 RCTs per outcome | 782–3178 | Cochrane review | DEV23 SoF 3 | `measured` (review) |
| 1.11 | membrane sweep vs none/sham | spontaneous labour aRR 1.21 (1.08–1.34; 17 trials, 3170); formal induction aRR 0.73 (0.56–0.94; 16 trials, 3224); caesarean aRR 0.94 (NS); neonatal death or serious morbidity aRR 0.83 (NS); **no trial reported hyperstimulation, uterine rupture or neonatal encephalopathy** | term | 40 trials | 6548 | Cochrane review | FIN20 Abstract (the PMC copy holds the abstract and plain-language summary only) | `cited` (abstract) |
| 1.12 | oxytocin-induced **tachysystole** and the fetus | fetal oxygen saturation (pulse oximetry) fell from 52.1 % to 41.5 % (−20 %) with 5 contractions per 10 min and from 52.0 % to 36.7 % (−29 %) with ≥ 6 per 10 min, over 30-min periods, with more non-reassuring heart-rate features | in labour | USA, retrospective | 56 women | observational | SIM08 abstract | `cited` (abstract) |
| 1.13 | amniotomy vs keeping membranes, spontaneous labour | first stage −20 min (95 % CI −96 to +55, NS); caesarean RR 1.27 (0.99–1.63); Apgar < 7 at 5 min RR 0.53 (0.28–1.00) | term | 15 trials | 5583 | Cochrane review | SMY13 Abstract | `cited` (abstract) |
| 1.14 | methods compared in the 2026 network analysis | 13 methods, 106 RCTs, 30,348 women; 84.9 % of trials inpatient | ≥ 37 wk | international | 30,348 | Cochrane NMA | RAT26 abstract | `cited` (abstract) |
| 1.15 | induction vs waiting at 41 weeks (perinatal deaths, caesarean) | see note 30 §8b (SWEPIS, INDEX, ALK, Cochrane MID) — not repeated | — | — | — | — | note 30 §8b | held |

Reading (mine, `inferred`): in 2013 the share of first-time mothers
induced differed 2.6-fold between Sweden and Ireland (1.1); the share
of spontaneous labours sped up with oxytocin differed more than
three-fold (1.3). The variation is in practice, not in women.

## 3. Q2 — Pain relief and anaesthesia

**What is physically done.**

- **Epidural**: a fine plastic catheter is placed in the epidural space
  of the lower back and a local anaesthetic, often with an opioid such as
  fentanyl, is run in continuously or in boluses; "a central nerve block
  technique achieved by injection of a local anaesthetic close to the
  nerves that transmit pain" (ANI18, Background). **Combined
  spinal-epidural** adds a single injection into the spinal fluid at the
  start. **Spinal** alone is the usual anaesthesia for caesarean
  (catheter, combined and spinal technique: general description, not
  taken from a source read here — `consensus` at best).
- **What reaches the baby**: the opioid crosses the placenta. In a 2026
  US cohort, fentanyl above 0.05 ng/g was found in the **first stool
  (meconium) of 86.8 %** of babies whose mothers had an epidural (SAN26).
  Epidural side effects on the mother that act on the baby indirectly:
  low blood pressure and fever (ANI18).
- **Opioid injections** (pethidine/meperidine, diamorphine, others),
  intramuscular or intravenous, from a midwife (SMI18).
- **Nitrous oxide** ("gas and air", Entonox): a fixed 50 % N₂O / 50 %
  oxygen mixture breathed through a mouthpiece or mask during
  contractions, self-administered; analgesic effect within about a minute
  (BRO20).
- **General anaesthesia**: the mother is put to sleep, mostly for
  emergency caesarean; the drugs cross to the baby (the lower newborn
  catecholamine levels after general anaesthesia, row 2.14, are one
  measured trace of this; transfer kinetics not read). In one
  Glasgow series of the most urgent caesareans (category 1) before
  COVID-19, 40.3 % were under general anaesthesia (McC21).

| # | finding | value | age convention | population / country / year | n | design | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2.1 | epidural rate, nulliparous, singleton ≥ 37 wk | England 19.4 %, Netherlands 29.9 %, Hesse 37.7 %, Denmark 40.0 %, Sweden 44.6 %, Norway 50.8 %, Iceland 58.5 %, Ireland 64.2 %, USA 78.8 %, Belgium 82.3 %, Finland 83.4 % | ≥ 37 wk | 13 countries, 2013 | as 1.1 | registry comparison | SEI20 Table 3 | `measured` |
| 2.2 | any pharmacological pain relief, range | 50–93 % nulliparous, 25–86 % multiparous; epidural 19–83 % / 10–64 % | ≥ 37 wk | as 2.1 | as 2.1 | as 2.1 | SEI20 Abstract | `measured` |
| 2.3 | nitrous oxide, nulliparous | Sweden 74.3 %, Malta 72.9 %, Finland 66.2 %, Iceland 52.7 %, Norway 40.6 %, Denmark 22.0 % | ≥ 37 wk | as 2.1 | as 2.1 | as 2.1 | SEI20 Table 3 | `measured` |
| 2.4 | epidural or spinal during labour, all births | 780.0 per 1000 live births (78.0 %) | all GA | USA 2023 | 3,596,017 | vital statistics | NVSR25 p. 70 | `measured` |
| 2.5 | epidural vs non-epidural (mostly opioids): assisted vaginal birth | RR 1.44 (1.29–1.60; 30 trials, 9948); in trials after 2005 RR 1.19 (0.97–1.46, NS) | term labour | 40 trials | > 11,000 | Cochrane review | ANI18 Abstract | `cited` (abstract; PMC copy is abstract-level) |
| 2.6 | epidural: caesarean; NICU; Apgar < 7 at 5 min | caesarean RR 1.07 (0.96–1.18); NICU RR 1.03 (0.95–1.12); Apgar < 7 RR 0.73 (0.52–1.02) | term | as 2.5 | 4488–10,350 | Cochrane | ANI18 Abstract | `cited` (abstract) |
| 2.7 | epidural: side effects in the mother | "more hypotension, motor blockade, fever, and urinary retention"; longer first and second stage; more oxytocin; less respiratory depression and nausea than opioids; "Babies … less likely to have received naloxone" | term | as 2.5 | — | Cochrane | ANI18 Abstract | `cited` (abstract) |
| 2.8 | fentanyl in the newborn after epidural | median epidural 6.8 h (IQR 4.0–11.5), median 152.3 µg fentanyl; fentanyl > 0.05 ng/g in meconium in 231/266 (86.8 %); detection correlated with epidural duration (rho 0.70) | ≥ 37 wk | USA, single centre | 298 dyads | prospective cohort | SAN26 Abstract; Results | `measured` |
| 2.9 | first-hour behaviour after labour analgesia | 28 newborns skin-to-skin, video coded blind: fewer hand-to-mouth movements, less touching of the nipple, licking and sucking in babies exposed to pethidine, bupivacaine or pudendal mepivacaine; "Nearly one-half of the infants, all in groups 2 or 3, did not breastfeed within the first 2.5 hour"; higher temperature, more crying | term | Sweden | 28 (10 no analgesia / 6 pudendal / 12 pethidine, bupivacaine or several) | observational, not randomised | RAN01 abstract | `cited` (abstract) |
| 2.10 | first-hour behaviour by fentanyl and synthetic oxytocin exposure | "strong inverse correlation" between exposure and time spent in Widström's nine stages, including suckling | term | USA, low-income convenience sample, self-selected analgesia | 63 | prospective cohort | BRI19 abstract | `cited` (abstract) |
| 2.11 | rooting on day 2 | rooting shorter after epidural; lowest maternal oxytocin levels during a breastfeed after epidural plus oxytocin infusion; "Oxytocin infusion alone was without effect" | 2 d after birth | Sweden | 41 | observational | TAK21 Abstract | `measured` |
| 2.12 | parenteral opioids | pethidine 50–100 mg IM vs placebo: pain relief "good" or "fair" within 1 h RR 1.75 (1 trial, 116); maternal nausea, vomiting, drowsiness; "There was no clear evidence of adverse effects of opioids on the newborn" — limited data | 37–42 wk | 61 trials | > 8000 | Cochrane review | SMI18 Abstract | `cited` (abstract) |
| 2.13 | nitrous oxide | less effective than epidural; maternal nausea up to 46 %, vomiting 14 %, dizziness 23 % (as cited); Apgar scores and cord gases not different (29 studies, Likis) | labour | review of reviews | — | narrative review citing LIK14 | BRO20 §Maternal and fetal safety; LIK14 abstract | `cited` |
| 2.14 | catecholamines in the newborn by mode of birth and anaesthesia | umbilical noradrenaline/adrenaline: vaginal 31.8/5.1 nmol/L; elective caesarean under epidural 9.5/4.0; under general anaesthesia 3.2/1.0 (means); Apgar and blood gases similar | term | Sweden | 10 vaginal, 20 + 20 caesarean | observational | IRE82 abstract | `cited` (abstract) |
| 2.15 | general anaesthesia for category-1 caesarean | 48/119 (40.3 %) before COVID-19 vs 0/18 during; decision-to-delivery median 25 min (IQR 16–31) vs 27.5 | — | Glasgow, one tertiary unit (~5500 births/yr, caesarean rate 39 %), 2019–2020 | 137 | before–after | McC21 Results | `measured` (single centre; not a national rate) |

What is **not** in the table: the cord-to-maternal concentration ratio of
pethidine and its metabolite norpethidine in the newborn, and the size
of epidural-related fever in absolute terms — no open full text was
found in this pass (see Wanted).

## 4. Q3 — Monitoring and procedures during labour (reduced form)

Continuous CTG records the baby's heart rate and the contractions
throughout labour, instead of listening at intervals. Fetal scalp blood
sampling takes a drop of blood from a small cut in the baby's scalp
through the opened cervix, to measure acidity. An episiotomy is a cut
with scissors or scalpel through the vaginal wall and perineum to widen
the opening, then sewn (JIA17). Fundal pressure means a birth attendant
pushing on the top of the uterus during the second stage (FAR21).

| # | finding | value | age convention | population / country / year | n | design | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3.1 | continuous CTG vs listening at intervals | neonatal seizures halved (RR 0.50, 0.31–0.80; 9 trials, 32,386); perinatal death RR 0.86 (NS); cerebral palsy RR 1.75 (NS); caesarean RR 1.63 (1.29–2.07); instrumental birth RR 1.15 | labour, wk n.d. | 13 trials | > 37,000 | Cochrane | ALF17 Abstract | `cited` (abstract-level) |
| 3.2 | fetal scalp blood sampling: what is taken | "15–50 μL" in a capillary tube for pH; 0.7–5.0 μL for lactate; needs cervix ≥ 2–3 cm and ruptured membranes; decision to pH result median 18 min | labour | review in introduction | — | — | PIE26 Introduction | `cited` (PIE26 citing refs 6–12) |
| 3.3 | how often scalp blood sampling is done | 11.7 % (2002–06) → 3.9 % (2017–21) of labours; 1.5 samples per sampled birth | ≥ 33 wk | Kuopio, Finland, one hospital | 40,309 | registry cohort | PIE26 Abstract; Table 1 | `measured` (single centre) |
| 3.4 | episiotomy rate, nulliparous vaginal births | Sweden 6.1 %, Denmark 6.9 %, Iceland 23.9 %, Norway 35.0 %, Hesse 35.3 %, Finland 46.1 %, Netherlands 46.4 %, Ireland 47.2 %, Belgium 67.5 %; range 6–68 % (nulliparous), 2–30 % (multiparous) | ≥ 37 wk | 13 countries, 2013 | as 1.1 | registry comparison | SEI20 Table 3; Abstract | `measured` |
| 3.5 | selective vs routine episiotomy | severe perineal/vaginal trauma RR 0.70 (0.52–0.94; 8 RCTs, 5375); Apgar < 7 at 5 min: no events either arm (3908) | term | 12 trials | 6177 | Cochrane | JIA17 Abstract | `measured` |
| 3.6 | fundal pressure, how often | pooled 23.2 % (19.4–27.0) of facility births; range 0.6–69.2 % between studies; highest in lower-middle-income countries | second stage | 76 studies, 22 countries, since 2000 | 898,544 | systematic review | FAR21 Abstract | `measured` (abstract of a full text read) |
| 3.7 | fundal pressure, manual, effects | no clear change in vaginal birth, second-stage length, low cord pH (RR 1.07) or Apgar; cervical tears RR 4.90 (1 trial, 295) | second stage | 5 trials | 3057 | Cochrane | HOF17 Abstract | `cited` (abstract-level) |

Scalp electrode (its injury rate) and amniotomy rates beyond row 1.13
and SEI20's 25–48 % (Finland 47.5 %, Denmark 25.4 %, Iceland and
Ireland 37.5 %, nulliparous, Table 3) were not read further.

## 5. Q4 — Instrumental birth (reduced form)

A vacuum cup or forceps is applied to the baby's head and the baby is
drawn out with the contractions. Only rates were read.

| # | finding | value | age convention | population / country / year | n | design | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 4.1 | instrumental vaginal birth, nulliparous | Chile 2.7 %, USA 6.0 %, Malta 7.8 %, Hesse 10.7 %, Sweden 12.0 %, Iceland 15.3 %, Denmark 16.0 %, Netherlands 16.2 %, Finland 17.0 %, Belgium 17.4 %, Norway 18.9 %, England 20.1 %, Ireland 30.0 %; range 3–30 % (nulliparous), 1–7 % (multiparous) | ≥ 37 wk | 13 countries, 2013 | as 1.1 | registry comparison | SEI20 Table 3; Abstract | `measured` |
| 4.2 | vacuum vs forceps, nulliparous | England 8.9 % vacuum / 11.2 % forceps; Finland 16.2 % / 0.0 %; Ireland 21.2 % / 8.5 %; USA 4.9 % / 1.1 % | ≥ 37 wk | as 4.1 | as 4.1 | as 4.1 | SEI20 Table 3 | `measured` |

Marks and injuries on the baby (chignon, cephalhaematoma, intracranial
bleeding), traction forces, indications: not read (§19).

## 6. Q5 — Caesarean section (reduced form)

The baby is born through an incision in the abdominal wall and uterus,
before labour (planned) or during labour (unplanned or emergency). Born
without passing the birth canal, the baby has much lower stress-hormone
(catecholamine) levels at birth (row 5.5), and more breathing
difficulty the earlier a planned caesarean is done (row 5.4).

| # | finding | value | age convention | population / country / year | n | design | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 5.1 | caesarean, world | 21.1 % of births; regional averages 5 % (sub-Saharan Africa) to 42.8 % (Latin America and Caribbean) | all GA | 154 countries, latest data 2010–2018 | 94.5 % of world live births | national data compiled | BET21 Abstract | `measured` |
| 5.2 | caesarean, nulliparous, prelabour / during labour | Iceland 15.8 % (2.8 / 13.0) … Sweden 18.1 % (6.1 / 12.0), England 24.0 % (6.7 / 17.3), USA 29.5 % (13.1 / 15.8), Hesse 34.3 % (11.2 / 22.9), Chile 48.4 % | ≥ 37 wk | 13 countries, 2013 | as 1.1 | registry comparison | SEI20 Table 3 | `measured` |
| 5.3 | caesarean, USA | 32.3 % in 2023 (peak 32.9 % in 2009; 20.7 % in 1996); low-risk first births 26.6 % | all GA | USA 2023 | 3,596,017 | vital statistics | NVSR25 p. 6 | `measured` |
| 5.4 | breathing problems after **planned repeat** caesarean, by week | respiratory distress syndrome or transient tachypnoea: 37 wk 8.2 % (68/833), 38 wk 5.5 % (213/3904), 39 wk 3.4 % (221/6510), 40 wk 3.0 %; NICU admission 12.8 % / 8.1 % / 5.9 % / 4.8 % | completed weeks; LMP if consistent with earliest ultrasound, otherwise ultrasound | USA, 19 centres, 1999–2002 | 13,258 elective repeat caesareans | cohort | TIT09 Methods; Table 2 | `measured` |
| 5.5 | catecholamines in the baby at birth | umbilical noradrenaline: vaginal 31.8, planned caesarean under epidural 9.5, under general anaesthesia 3.2 nmol/L (means) | term | Sweden | 50 | observational | IRE82 abstract (also row 2.14) | `cited` (abstract) |
| 5.6 | same group: metabolism | lower glucose at birth after caesarean, "asymptomatic hypoglycaemia" in several at 30 min; differences "unexpectedly small" | term | Sweden | n.d. | observational | HAG84 abstract | `cited` (abstract) |
| 5.7 | elective caesarean vs intended vaginal: respiratory morbidity odds | OR 3.9 at 37 wk, 3.0 at 38, 1.9 at 39 | 37–41 wk, convention n.d. in abstract | Aarhus, Denmark, 1998–2006 | 34,458 (2687 elective CS) | cohort | HAN08 abstract | `cited` (abstract; absolute rates not seen) |
| 5.8 | most urgent caesarean: decision to birth | median 25 min (IQR 16–31) | — | Glasgow, one unit | 119 | before–after | McC21 Results | `measured` (single centre) |

Operation steps and duration, skin-to-skin in theatre: not read (§19).

## 7. Q6 — Positions and complications (reduced form)

| # | finding | value | age convention | population | n | design | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 6.1 | cord round the neck (360°) | "about 10–29 % of fetuses", rising with gestational age; "Most are not associated with perinatal morbidity" | wk n.d. | review | — | narrative review | PEE17 Introduction | `cited` |
| 6.2 | external cephalic version (turning a breech baby from outside) vs none | non-cephalic at birth RR 0.42 (0.29–0.61); caesarean RR 0.57 (0.40–0.82); no clear difference in Apgar < 7, cord pH, neonatal admission, perinatal death (RR 0.39, NS) | term | 8 trials | 1308 | Cochrane | HOF15 Abstract | `cited` (abstract-level) |

Breech frequency and the Term Breech Trial, shoulder dystocia,
precipitate and very long labour, meconium: not read (§19).

## 8. Q7 — At birth (reduced form)

| # | finding | value | age convention | population | n | design | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 7.1 | late vs early cord clamping, term | birthweight +101 g; haemoglobin at 24–48 h higher (early: −1.49 g/dL); iron deficiency at 3–6 months RR 2.65 with early clamping; phototherapy for jaundice less with early clamping (RR 0.62; late-clamping rate 4.36 %); no difference in neonatal death, Apgar, maternal haemorrhage | term | 15 trials | 3911 pairs | Cochrane | McD13 Abstract | `cited` (abstract-level) |
| 7.2 | breastfeeding during heel prick or venepuncture | smaller heart-rate rise, less crying, lower pain scores (PIPP) vs positioning, holding, placebo, pacifier or sucrose | term | 20 studies | — | Cochrane | SHA12 Abstract | `cited` (abstract-level) |
| 7.3 | sucrose 24 % before heel lance | PIPP at 30 s −1.70 (−2.13 to −1.26), high-quality evidence | term and preterm | 74 studies | 7049 | Cochrane | STE16 Abstract | `cited` (abstract-level) |
| 7.4 | skin-to-skin during a painful procedure | heart rate −10.78 bpm (−13.63 to −7.93; 5 studies, 161); PIPP at 30 s −3.21 | term and preterm | 25 studies | 2001 | Cochrane | JOH17 Abstract | `cited` (abstract-level) |

Suctioning guidance, resuscitation steps, Apgar, vitamin K, eye
prophylaxis, washing, separation, cortisol and facial-coding responses
to these: not read (§19).

## 9. Q8 — Prematurity and the incubator (reduced form)

| # | finding | value | age convention | population / year | n | design | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 8.1 | preterm birth (< 37 wk), world | 10.6 % (UI 9.0–12.0) of 139.95 million live births, 2014; 84.7 % of them at 32–< 37 wk | completed wk | world, 2014 | 107 countries' data | model | CHA19 Results; Table 4 | `modelled` |
| 8.2 | same, 2020 | 13.4 million, 9.9 % of births | completed wk | world, 2020 | 103 countries | model | OHU23 abstract | `cited` (abstract) |
| 8.3 | USA | 10.41 % in 2023 | completed wk, obstetric estimate | USA 2023 | 3,596,017 | vital statistics | NVSR25 p. 7 | `measured` |
| 8.4 | survival to discharge by week | < 24 wk 0.7 %; 24 wk 31.2 %; 25 wk 59.1 %; 26 wk 75.3 %; 27–31 wk 93.6 %; 32–34 wk 98.9 % | completed wk | France 2011 | 6696 births 22–34 wk | population cohort | EPI15 abstract | `cited` (abstract) |
| 8.5 | painful or stressful procedures in neonatal intensive care | median 16 per day (10 painful); 79.2 % of painful procedures without specific analgesia | mean GA 33.0 wk | Paris region, 2005–06, first 14 days | 430 neonates | prospective observation | CAR08 abstract | `cited` (abstract) |
| 8.6 | kangaroo mother care vs conventional | mortality at discharge RR 0.60 (0.39–0.92); sepsis RR 0.35; hypothermia RR 0.28 | low birthweight < 2500 g | 21 RCTs, mostly low-resource | 3042 | Cochrane | CON16 Abstract | `cited` (abstract-level) |
| 8.7 | immediate kangaroo care from birth | neonatal death 191 (12.0 %) vs 249 (15.7 %), RR 0.75 (0.64–0.89); skin-to-skin median 16.9 vs 1.5 h/day | birthweight 1.0–< 1.8 kg | Ghana, India, Malawi, Nigeria, Tanzania | 3211 | RCT, stopped early | IKMC21 Abstract | `measured` (crude 191/1609 = 11.9 %, mine; printed 12.0 % unreconciled) |

## 10. Q9 — Prenatal procedures and events (reduced form)

Amniocentesis draws amniotic fluid through a needle passed through the
abdominal wall under ultrasound (one series: 20- or 22-gauge, about
1 mL per week of gestation, mean 17.8 wk — Köse 2016, PMC5558352,
Materials and Methods, `measured`). CVS takes placental tissue in
weeks 11–14 (RCOG page, `consensus`, summariser only).

| # | finding | value | age convention | population | n | design | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 9.1 | miscarriage attributable to amniocentesis | 0.30 % (0.11–0.49); 0.12 % (NS) where cases and controls had similar risk; crude loss 0.91 % vs 0.58 % | before 24 wk, n.d. | 12 controlled studies | 63,723 procedures | meta-analysis | SAL19 abstract | `cited` (abstract) |
| 9.2 | attributable to CVS | 0.20 % (−0.13 to 0.52) | before 24 wk, n.d. | 7 studies | 13,011 | meta-analysis | SAL19 abstract | `cited` (abstract) |
| 9.3 | first-trimester bleeding or spotting | 1204/4510 (27 %); miscarriage in 24 % of the heavy-bleeding group (n = 23) vs 517/4510 overall (11.5 %, mine) | GA from LMP | Right From the Start, USA, community cohort, 2000–08 | 4510 | prospective cohort | HAS09 Results | `measured` |
| 9.4 | fetal response to needling | see note 34 §10 rows 9.1–9.2 (noradrenaline, β-endorphin, cortisol rise with needling through the fetal body; fentanyl reduced the β-endorphin rise) — still abstracts only | 18–37 wk, n.d. | London | 16–41 | clinical studies | note 34 | `cited` |

Fetal reduction: no randomised trials exist (Cochrane, Dodd 2015,
abstract); rates of use not obtained at population level.

## 11. Q10 — Vanishing twin and twin loss (reduced form)

| # | finding | value | age convention | population | n | design | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 10.1 | twin pregnancies that lose one or more sacs/embryos before week 12 | 36 % (32–40) | before 12 wk, n.d. | US infertility clinic | 709 multiple pregnancies | prospective ultrasound | DIC02 abstract | `cited` (abstract) |
| 10.2 | vanishing twin, share of twin pregnancies, IVF vs natural | 12.6 % vs 18.2 % | n.d. | one hospital (Hungary), 22 years | 306 cases | retrospective | MAR16 abstract | `cited` (abstract) |
| 10.3 | guideline | "around one in five of all twin pregnancies", more common after ART | n.d. | ISUOG | — | guideline | KHA25 | `consensus` |
| 10.4 | IVF/ICSI singleton births that began as twins (scan at week 8) | 10.4 % | wk 8 scan | Denmark | 642 survivors | registry cohort | PIN05 abstract | `cited` (abstract) |
| 10.5 | ART singleton births with a recorded vanishing twin | 638/20,410 (3 %); 12 % uncertain (no early-scan data) | scan wk 6–8 | Norway, 1984–2013 | 20,410 | registry cohort | MAG17 Results | `measured` (lower bound) |

Test of the project's figures (mine, `inferred`): "up to 30 %" fits the
share of **early twin pregnancies** that lose one conceptus (one in five
to about one in three, 10.1–10.3) — not a share of all pregnancies or
all conceptions. "8–10 %" fits only the share of **IVF singleton
births** that began as twins (3–10 %, 10.4–10.5); no primary figure for
naturally conceived singletons was found.

## 12. Q11 — Unintended pregnancy and failed medical abortion (reduced form)

| # | finding | value | population / year | n | design | locator | warrant |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 11.1 | unintended pregnancies per year, world | 121.0 million (UI 112.8–131.5); 61 % of them end in induced abortion | 2015–19 | — | model | BEA20 abstract | `modelled`, `cited` (abstract) |
| 11.2 | spread between countries | 11 per 1000 women 15–49 (Montenegro) to 145 (Uganda) | 150 countries, 2015–19 | — | model | BEA22 Abstract | `modelled` |
| 11.3 | continuing pregnancy after medication abortion (mifepristone + misoprostol, telehealth) | 0.94 % confirmed or suspected (crude 41/4454 = 0.92 %); complete without intervention 97.7 % | USA, 2021–22 | 6034 | prospective cohort | UPA24 Results; Table 3 | `measured` |
| 11.4 | pregnancies continuing after first-trimester mifepristone | 90.4 % live births; major malformations 4.2 % (1.2–10.4), authors' expected 2–3 % | France, teratology referrals | 105 | observational, self-selected | BER13 abstract | `cited` (abstract) |

The 48 % "share of pregnancies unintended" seen only in a search
snippet is not used.

## 13. Q12 — Historical practice (reduced form, dates only)

| # | practice | where, when | source | warrant |
| --- | --- | --- | --- | --- |
| 12.1 | twilight sleep (scopolamine + morphine) | "first trialled during labour in 1902"; popular in America 1914, Britain 1915 | TAY23 Introduction | `cited` (historian) |
| 12.2 | routine episiotomy | USA 60.9 % (1979) → 24.5 % (2004); Finland, first births 71.5 % (1997–99) → 54.9 % (2006–07) | JIA17 Description of the intervention, citing Frankman 2009, Räisänen 2011 | `cited` |
| 12.3 | hospital birth (and with it separation routines) | early 1950s hospital births: Netherlands just over 20 %, UK almost 60 %, USA 90 %; Dutch fathers regularly at home births 1900–40, "usually not present" in Anglo-Saxon countries | HUI24 Summary; Introduction | `cited` (historian) |

Nurseries, upside-down holding and slapping, feeding by the clock,
fathers in US delivery rooms: dates only from abstracts or web
summaries (sub-reader draft); not used (§19).

## 14. One table: how often

| intervention / event | rate | where, when | row |
| --- | --- | --- | --- |
| induction of labour | 33.2 % of births | USA 2023 | 1.4 |
| induction, first births | 13.8 % (Sweden) – 35.9 % (Ireland) | 13 countries 2013 | 1.1 |
| oxytocin to speed spontaneous labour, first births | 21.7 % (Iceland) – 70.9 % (Finland) | 2013 | 1.3 |
| epidural or spinal in labour | 78.0 % of births | USA 2023 | 2.4 |
| epidural, first births | 19.4 % (England) – 83.4 % (Finland) | 2013 | 2.1 |
| nitrous oxide, first births | 22.0 % (Denmark) – 74.3 % (Sweden) | 2013 | 2.3 |
| general anaesthesia, most urgent caesareans | 40.3 % | Glasgow, one unit, 2019–20 | 2.15 |
| scalp blood sampling | 3.9 % of labours | Kuopio, Finland, 2017–21 | 3.3 |
| episiotomy, first vaginal births | 6.1 % (Sweden) – 67.5 % (Belgium) | 2013 | 3.4 |
| fundal pressure | 23.2 % pooled (0.6–69.2 %) | 22 countries, since 2000 | 3.6 |
| instrumental birth, first births | 2.7 % (Chile) – 30.0 % (Ireland) | 2013 | 4.1 |
| caesarean | 21.1 % | world, 2010–18 | 5.1 |
| caesarean | 32.3 % | USA 2023 | 5.3 |
| cord round the neck | 10–29 % | review | 6.1 |
| preterm birth | 10.6 % (2014), 9.9 % (2020) | world | 8.1–8.2 |
| first-trimester bleeding | 27 % | USA community cohort 2000–08 | 9.3 |
| loss attributable to amniocentesis | 0.30 % | meta-analysis | 9.1 |
| vanishing twin | about 1 in 5 twin pregnancies | guideline | 10.3 |
| IVF singletons that began as twins | 3 % (Norway) – 10.4 % (Denmark) | registries | 10.4–10.5 |
| continuing pregnancy after medication abortion | 0.94 % | USA telehealth 2021–22 | 11.3 |

## 15. What is measured in the baby at the time

| event | measured in the baby | row | warrant |
| --- | --- | --- | --- |
| contractions too frequent on oxytocin | oxygen saturation 52 % → 37–41 % | 1.12 | `cited` |
| epidural with fentanyl | fentanyl in first stool in 86.8 % | 2.8 | `measured` |
| labour analgesia | less hand-to-mouth, licking, sucking in the first 2.5 h; warmer, cried more | 2.9 | `cited` |
| vaginal birth vs caesarean | noradrenaline at birth 31.8 vs 9.5 / 3.2 nmol/L | 2.14, 5.5 | `cited` |
| planned caesarean at 37 vs 39 wk | breathing problems 8.2 % vs 3.4 % | 5.4 | `measured` |
| continuous CTG | neonatal seizures halved | 3.1 | `cited` |
| late cord clamping | +101 g, higher haemoglobin, more phototherapy | 7.1 | `cited` |
| heel prick with skin-to-skin | heart rate 10.8 bpm lower | 7.4 | `cited` |
| neonatal intensive care | median 16 painful or stressful procedures a day | 8.5 | `cited` |
| needling through the fetal body | noradrenaline and β-endorphin rise | 9.4 | `cited` |

## 16. What the piece can say

- **Induction.** "Labour can be started by medicine, by a small balloon
  in the cervix, by opening the waters, or by an oxytocin drip. In the
  United States in 2023 a third of births began this way; in Europe the
  share among first births ranged from one in seven to one in three." (1.1, 1.4)
- **Oxytocin drip.** "A drip of oxytocin makes contractions stronger
  and closer together. When they come very close, less oxygen reaches
  the baby; staff watch the heartbeat for this." (1.12, 3.1)
- **Epidural.** "A fine tube in the back numbs the pain of
  contractions. Some of the medicine reaches the baby, and traces are
  found after birth. In some countries most first-time mothers have
  one, in others one in five." (2.1, 2.8)
- **Gas and air, injections.** "Breathed gas and opioid injections ease
  pain less than an epidural; babies born after opioids are sometimes
  sleepier at the breast in the first hours." (2.9, 2.13)
- **Monitoring.** "A belt or a clip records the baby's heartbeat. Watching
  it continuously halves a rare complication, newborn seizures, and
  leads to more caesareans." (3.1)
- **Episiotomy, fundal pressure.** "Sometimes the opening is widened
  with a cut, or someone presses on the top of the belly. How often
  depends heavily on where the birth happens." (3.4, 3.6)
- **Instrumental birth.** "A suction cup or forceps on the head helps
  the baby out; between 3 and 30 in 100 first babies are born this way,
  depending on the country." (4.1)
- **Caesarean.** "About one baby in five worldwide is born through an
  opening in the mother's belly. Born this way, babies have fewer stress
  hormones at birth, and those born a week or two early have more
  trouble starting to breathe." (5.1, 5.4, 5.5)
- **Cord.** "The cord is often round the neck — in one baby in ten to
  one in four — and usually it causes no harm." (6.1)
- **Cord clamping.** "Waiting a few minutes before clamping lets more
  blood pass to the baby." (7.1)
- **Early care.** "A heel prick hurts less, by measured heart rate and
  facial expression, when the baby is at the breast or skin to skin." (7.2, 7.4)
- **Prematurity.** "About one baby in ten is born before 37 weeks;
  survival rises steeply from week to week. Skin-to-skin care on the
  parent's chest saves lives." (8.1, 8.4, 8.7)
- **Bleeding, tests.** "One woman in four bleeds a little in the first
  months, and most of these pregnancies continue. A needle test of the
  fluid adds a small risk of miscarriage, about three in a thousand." (9.1, 9.3)
- **Vanishing twin.** "About one twin pregnancy in five begins with two
  and continues with one." (10.3)
- **Unintended pregnancy.** "Each year around 121 million pregnancies
  worldwide are unintended." (11.1)

## 17. What it must not say

- **No verdict on an individual birth.** Every row is a rate or an
  average effect; none says what happened, or should have happened, in
  any one labour. Rates vary up to tenfold between comparable countries
  (rows 1.1, 2.1, 3.4, 4.1), so "too many" or "necessary" is not
  something a sentence in the piece can settle.
- **No blanket "harmless" or "harmful".** Each intervention carries
  measured benefit and measured cost: continuous CTG halves seizures
  and raises caesareans (3.1); late clamping raises haemoglobin and
  jaundice treatment (7.1); epidurals relieve pain and leave fentanyl in
  the baby, with no clear difference in Apgar or NICU admission (2.6, 2.8).
- **No long-term or psychological claims.** None of the sources read
  measures lasting developmental or emotional effects of these events;
  the CTG review states that long-term outcomes remain unknown (ALF17,
  Authors' conclusions). Behaviour in the first hours (2.9–2.11) is
  observational, small, and not evidence of imprint.
- **No felt pain or meaning read off a hormone.** Catecholamine or
  β-endorphin rises (5.5, 9.4) are stress responses; they are evidence
  neither of suffering nor of its absence (note 34 §10).
- **No "up to 30 % of conceptions" for vanishing twins** (§11).

## 18. Corrections to earlier notes

- `a-beginning/docs/CORRECTIONS.md`, `older.vanishing-twin`, and
  `SAFETY-AND-ETHICS.md` (twin-loss row, "a measured frequency is not
  yet held"): now held — about one in five twin pregnancies (KHA25),
  36 % before week 12 in an infertility clinic (DIC02); "8–10 %" applies
  only to IVF singleton births (§11). Not edited here.
- Note 28 §4 (Righard & Alade on pethidine): RAN01, BRI19 and TAK21 add
  three further small observational studies in the same direction (2.9–2.11).
- Note 34 §10, row 9.5 ("external cephalic version, amniocentesis — not
  read"): ECV and amniocentesis outcomes now in 6.2 and 9.1 (abstracts).

## 19. Still unanswered

- Q1: misoprostol and oxytocin dose schedules; balloon fill volume; time from start of induction to birth.
- Q2: pethidine/norpethidine levels in the newborn; absolute size of epidural fever; national general-anaesthesia rates.
- Q3: scalp-electrode injury rate; Kristeller outcomes beyond HOF17.
- Q4: marks and injuries on the baby (chignon, cephalhaematoma, intracranial bleeding, Towner 1999), traction forces, indications.
- Q5: operation steps and time to birth; skin-to-skin in theatre; Hansen's absolute rates.
- Q6: breech frequency and Term Breech Trial; shoulder dystocia; precipitate and long labour; meconium.
- Q7: suctioning, resuscitation, Apgar, vitamin K, eye prophylaxis, washing, separation; cortisol and facial-coding responses.
- Q8: incubator settings and NICU equipment in a read source.
- Q9: CVS needle and duration; population rates of prenatal procedures; fetal-reduction rates.
- Q10: natural-conception share of singletons that began as twins.
- Q11: global share of pregnancies unintended (Lancet full text).
- Q12: when nurseries, slapping/upside-down holding, clock feeding and excluded fathers declined — no read source.

## 20. Cautions

- Nine Cochrane reviews were available only at abstract level; their
  figures are `cited` and may differ in detail from the full reviews.
- SEI20 is 2013 data and "induction", "augmentation" and "pain relief"
  were registered differently between countries (Table 3 footnotes);
  some cells are missing. Rates have risen since (England 25 → 33 %
  induction, row 1.5, unread page).
- Single-centre rows (2.15, 3.3, 5.8) are not national rates.
- The first-hour behaviour studies (2.9–2.10) are non-randomised; women
  chose their analgesia.

## 21. Wanted (not obtainable freely)

- 10.1136/bmj.39405.539282.BE — Hansen 2008 (absolute respiratory rates by week)
- 10.1056/NEJM199912023412301 — Towner 1999 (injury by mode of delivery)
- 10.1016/S0140-6736(00)02840-3 — Hannah 2000, Term Breech Trial
- 10.1016/j.ajog.2007.12.015 — Simpson & James 2008
- 10.1046/j.1523-536x.2001.00005.x — Ransjö-Arvidson 2001
- 10.1016/j.earlhumdev.2019.03.019 — Brimdyr 2019
- 10.1016/0002-9378(82)90783-9 — Irestedt 1982
- 10.1161/CIR.0000000000000895 — Wyckoff 2020, ILCOR neonatal life support
- 10.1016/j.resuscitation.2021.02.014 — Madar 2021, ERC newborn resuscitation
- 10.1002/uog.20353 — Salomon 2019
- 10.1067/mob.2002.118915 — Dickey 2002; 10.1093/humrep/dei142 — Pinborg 2005
- 10.1016/S2214-109X(20)30315-6 — Bearak 2020
- 10.1001/jama.300.1.60 — Carbajal 2008; 10.1001/jamapediatrics.2014.3351 — EPIPAGE-2
- 10.1016/S0140-6736(94)91279-3, 10.1203/00006450-199904010-00007, 10.1097/00000542-200110000-00008 — fetal needling studies
- 10.1161/01.CIR.99.14.1927 — AHA/ILCOR 2000 (abandonment of slapping/upside-down holding)
- NHS Maternity Statistics 2023–24 page (403); NICE NG207 (403)
