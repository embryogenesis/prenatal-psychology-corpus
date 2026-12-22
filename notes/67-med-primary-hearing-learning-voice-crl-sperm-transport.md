<!-- SPDX-License-Identifier: CC0-1.0 -->

# Primary papers: fetal hearing, fetal learning, the mother's voice, crown–rump length, sperm transport

Read 2026-12-21. Seven short papers that earlier notes knew only second-hand
(abstracts, a review's summary, a textbook sentence). All seven are in
`../../library/extracted/` with search copies in `../../library/flat/`.
Every quotation below was confirmed against the flat file with
`flatgrep.py` before it was written. **Locators:** `pdf p. N` = 1 + form
feeds before the passage; the printed page follows in brackets.
Printed page = pdf p. + 94 (HEP91), + 80 with an F prefix (HS94), + 190 (QUE88,
pp. 1–16; pages 9–12 of the file carry unnumbered figures), + 213 (KH11),
+ 132 (DS86), + 654 (SET73); PAP14b prints its own page numbers = pdf p.

Registers used: `empirical-psych` (behavioural and acoustic measurements),
`morphological` (size, dating, anatomy of transport). Warrants: `measured`,
`inferred` (my arithmetic or reading, marked), `contested`.

## Sources read

| id | author, title, year | file | size | read how |
| --- | --- | --- | --- | --- |
| HEP91 | P. G. Hepper, "An Examination of Fetal Learning Before and After Birth", *The Irish Journal of Psychology* 12(2) (1991) 95–107. No DOI printed. (Not the "Handedness in the human fetus" paper that note 54 also calls HEP91.) | `fetal/hepper-1991-fetal-learning` | 33 kB, 12 pdf pp. | full, incl. Table 1 |
| HS94 | P. G. Hepper, B. S. Shahidullah, "Development of fetal hearing", *Archives of Disease in Childhood: Fetal and Neonatal Edition* 71 (1994) F81–F87, doi:10.1136/fn.71.2.F81 (printed on the download page) | `fetal/hepper-shahidullah-1994-fetal-hearing` | 40 kB, 8 pdf pp. | full; Figs 1–4 are garbled in extraction (counts per week not recoverable) |
| QUE88 | D. Querleu, X. Renard, F. Versyp, L. Paris-Delrue, G. Crèpin, "Fetal hearing", *European Journal of Obstetrics & Gynecology and Reproductive Biology* 29 (1988) 191–212. No DOI printed (header "EJO 00625"); the DOI in note 32 was not checked here | `fetal/querleu-1988-fetal-hearing` | 62 kB, 22 pdf pp. | full; spectrum figures are noise in extraction |
| PAP14b | A. T. Papageorghiou, S. H. Kennedy, L. J. Salomon, E. O. Ohuma, … J. Villar, for INTERGROWTH-21st, "International standards for early fetal size and pregnancy dating based on ultrasound measurement of crown–rump length in the first trimester of pregnancy", *Ultrasound in Obstetrics & Gynecology* 2014, doi:10.1002/uog.13448 (online first; volume and pages not printed in the file) | `fetal/papageorghiou-2014-crown-rump-length` | 43 kB, 8 pdf pp. | full; Table 3 (centile chart) is a column dump and was not used |
| KH11 | B. S. Kisilevsky, S. M. J. Hains, "Onset and maturation of fetal heart rate response to the mother's voice over late gestation", *Developmental Science* 14(2) (2011) 214–223, doi:10.1111/j.1467-7687.2010.00970.x | `fetal/kisilevsky-hains-2011-mothers-voice` | 50 kB, 10 pdf pp. | full; Figs 1–4 not recoverable |
| DS86 | A. J. DeCasper, M. J. Spence, "Prenatal maternal speech influences newborns' perception of speech sounds", *Infant Behavior and Development* 9 (1986) 133–150. No DOI printed | `fetal/decasper-spence-1986-prenatal-speech` | 48 kB, 18 pdf pp. | full; Table 1 is a column dump |
| SET73 | D. S. Fordney Settlage, M. Motoshima, D. R. Tredway, "Sperm transport from the external cervical os to the fallopian tubes in women: a time and quantitation study", *Fertility and Sterility* 24(9) (September 1973) 655–661. No DOI printed (note 07 gives doi:10.1016/s0015-0282(16)39908-3; not checked here) | `anat/settlage-1973-sperm-transport` | 20 kB, 7 pdf pp. | full; two-column layout interleaves some sentences with Tables 4–5 (see Not read) |

## Not read / failed

- **Figures.** HS94 Fig. 1 (percentage responding per week), Figs 2–4 (thresholds), KH11 Figs 1–4 and QUE88
  Figs 1–9 are not recoverable from the text layer. Per-week response counts for HS94 are therefore known only at
  the points the text names (19 wk; 27 wk; 29, 31, 33, 35 wk).
- **SET73 Table 3** (sperm per tube segment) is scrambled: the columns for isthmus, ampulla and fimbria lose their
  row order. What I could rebuild from the **Total** column and row sums is marked `inferred` below. The sentence
  "one of every 14 million deposited sperm is in the oviduct" (pdf p. 4, printed 658) is interleaved with Table 5
  in the extraction, so it is paraphrased, not quoted. Several other sentences of the discussion are interleaved
  the same way (p. 5, printed 659).
- **QUE88 Table I** (weighted levels in dB A) reads cleanly only with the running text; values below are taken from
  the text and checked against the table's numbers (28, 52; 36, 40, 38).
- Nothing in these seven is an image-only scan.

## Summary of the lineage (≤ 400 words)

Three laboratories, one thread: what the unborn child can hear, and what it keeps.

**Lille (Querleu 1988)** is the review that the hearing literature draws its sound-level numbers from. Read in full
it is more careful than its citations. Its own recording of the womb's background, with a modern microphone and
A-weighting, gave **28 dB(A)**; the 85–90 dB figures of the 1960s–70s, it says, belong to frequencies under 32 Hz
that the ear does not use. Outside voices stand 8–12 dB above that background, the mother's own voice 24 dB. About
30 % of French phonemes were recovered by adult listeners from recordings made inside; the melody of a lullaby
survived intact. Every human level is from labour.

**Belfast (Hepper 1991; Hepper & Shahidullah 1994)** is two things. The 1994 series (450 fetuses, 50 at each of nine
ages) gives the order in which hearing opens: 500 Hz first (one fetus at 19 weeks), low tones in nearly all by
27 weeks, 1000 Hz in all by 33, 3000 Hz in all by 35; thresholds fall 20–30 dB. The 1991 tune study (small groups
of 10 and 15) is the first measurement of the same learned stimulus before and after birth: fetuses at 36–37 weeks
moved *more* to a soap-opera theme their mothers had watched, newborns moved *less* and slowed their heart rate; not
at 29–30 weeks; gone at 21 days (8 infants).

**Greensboro and Kingston (DeCasper & Spence 1986; Kisilevsky & Hains 2011)** are the voice. In DS86, 16 newborns
whose mothers had read one story aloud for the last six weeks sucked to hear that story rather than another; 12
controls did not; whose voice read it made no difference. In KH11, 143 fetuses heard their mother's recorded reading:
a heart-rate response appears at 32–34 weeks (6 of 13), in 83 % of term fetuses; there was no stranger's voice, so
the study shows response to a voice, not recognition of hers.

**Two outliers** come from a different part of the corpus. PAP14b gives a measured first-trimester length-for-age
standard (naturally conceived, healthy, affluent women; 9–13+6 weeks). SET73 is the earliest timed human data on
sperm in the tubes: 8 women, artificial insemination at the cervix, tubes removed at 0–45 min.

## Moments

### `fet.hearing` — the first responses to sound (HS94, QUE88)

- **What it says happens.** HS94: movement of head, arms or upper body, seen on ultrasound, to pure tones from a
  loudspeaker placed on the belly over the fetal head, stepped from 60 to 120 dB(A) in 5-dB steps, 2–5 s each, 7.5 s
  apart. 450 fetuses from uncomplicated singleton pregnancies, 50 at each of 19, 21, 23, 25, 27, 29, 31, 33, 35
  weeks (each fetus tested once, all five tones in random order; later all normal at 8–12 months by a health
  visitor's screening). `empirical-psych`, `measured`.
- Order of opening: 500 Hz first, then 250 and 100 Hz, then 1000 and 3000 Hz. 96 % responded to 250 and 500 Hz at
  27 weeks; none to 1000 or 3000 Hz. 1000 Hz first responses at 29 weeks, 3000 Hz at 31; 100 % at 33 and 35 weeks
  respectively (pdf p. 2; Abstract, pdf p. 1). The intensity needed fell 20–30 dB between first response and
  35 weeks (Abstract).
- **Level caution.** The intensity is measured 1 cm from the speaker, outside the body. HS94 corrects it with
  attenuation values it attributes to Querleu (2, 14, 20, 24 dB(A) at 100/250, 500, 1000, 3000 Hz; pdf p. 3,
  printed F83). QUE88 gives 2, 14, 20 and 26 dB at 250, 500, 1000 and 2000 Hz only (pdf p. 7, printed 197): HS94's
  100 Hz and 3000 Hz values are not in QUE88. With the correction applied, HS94 says the 1000 and 3000 Hz tones
  have *lower* in-body thresholds than 100 and 250 Hz, and that attenuation alone does not explain the late onset
  of high tones (the gap between 500 and 1000 Hz is 2–3 times what attenuation predicts at 29–33 weeks, pdf p. 4).
- **What it can mean.** HS94's interpretation: the fetus is most responsive in the range of the human voice
  (fundamental ≈ 225 Hz female, 128 Hz male), which might help language and recognition of the mother
  (`inferred`; authors' reading). It also warns that low-frequency noise is the most penetrating and therefore the
  most dangerous to the developing ear (`inferred`).
- QUE88: "consistent responses" from 28 weeks; "rare responses at 25 weeks"; 5 of 9 fetuses of "six months" reacted
  in Tanaka & Arayama's study (cited, pdf p. 17, printed 207). The review's own question list includes: at what
  age do systems begin to function (p. 20, printed 209–210).

> The first response was observed at 19 weeks of gestational age by a single fetus who responded to the 500 Hz tone.

— HS94, pdf p. 2 (printed F82); `empirical-psych`, `measured`

> At this age none responded to the 1000 Hz or 3000 Hz tone.

— HS94, pdf p. 2 (printed F82); `empirical-psych`, `measured` (the age is 27 weeks, "96% responding … to the 500 Hz and 250 Hz tones" in the sentence before)

> the externally measured sound levels do not necessarily correspond to intensity levels inside

— HS94, pdf p. 3 (printed F83); `empirical-psych`, `measured` (the authors' own limit on their levels)

> the findings obtained here cannot be used to assess absolute thresholds

— HS94, pdf p. 5 (printed F85); `empirical-psych`, `measured` (a movement is a behavioural response, not a threshold of hearing)

> Consistent responses to acoustic stimuli have been observed from 28 weeks onwards.

— QUE88, pdf p. 1 (printed 191); `empirical-psych`, `measured` (summary of cited work)

**The two laboratories disagree on the age of onset, and the papers say why.** KH11, introducing its own work,
writes "The onset of hearing of airborne sounds has been established at about 29 weeks GA" (pdf p. 1, printed 214),
using 110 dB SPL pulsed, high-pass-filtered white noise and heart-rate and movement criteria, with uterine
attenuation taken as 35–40 dB (sheep and labour studies). HS94 used pure tones from 60 dB(A) with a movement
criterion and attenuation of 2–24 dB. A single fetus at 19 weeks and "about 29 weeks" are different stimuli,
different criteria, different attenuations; not a contradiction of one fact. Quote:

> The onset of hearing of airborne sounds has been established at about 29 weeks GA

— KH11, pdf p. 1 (printed 214); `empirical-psych`, `measured` (a statement of earlier work by the same authors, Kisilevsky, Pang & Hains 2000, not held)

**Visual / tempo cues.** The fetus responds with a movement of head, arms or upper body within 2–5 s of the tone, or
in the 2–5 s after it; HS94 tested only after 120 s of inactivity (pdf p. 2). In the heart-rate literature QUE88
cites: latency ≈ 3 s, acceleration in 94 % of cases, about +20 beats a minute near term (pdf p. 17, printed 207).

### `fet.senses` — the sounds that arrive (QUE88)

- **What it says happens.** The most careful part of QUE88, and the part that earlier notes have not had. All
  human levels were taken in labour, through the cervix, after the membranes had broken, with a hydrophone and
  later a microphone near the fetal head. The review's own 1985 measurement (Versyp's thesis) with a B&K
  prepolarised microphone and A-weighting gives a basal noise of **28 dB(A)** "away from the placenta" (pdf p. 6,
  printed 196; Table I). The 85 and 90 dB figures from Walker et al. (1971, cited: "basal noise at 85 dB, with a
  peak at 95 dB, appearing 300 ms after the R wave", pdf p. 5, printed 195) and Bench (1968, 72 dB) are explained
  as lying below 32 Hz. `empirical-psych`, `measured` (one author's measurement; Walker's figures `cited`).
- Voices: with outside voices delivered by loudspeaker at a mean 60 dB(A), they emerged above the basal noise by
  8–12 dB, the mother's own voice by 24 dB (Table I as read: 36–40 dB(A) for the loudspeaker voices, 52 dB(A) for
  her own speech; basal 28). The Table reads the same in the text. `empirical-psych`, `measured`.
- Attenuation (their 1981 measurement, white noise): 2 dB at 250 Hz, 14 at 500, 20 at 1000, 26 at 2000. Sounds of
  3800 to 18000 Hz from a triangle reached the cavity 20–40 dB lower (pdf p. 7–8, printed 197–198). The review's
  summary sentence "rarely over 30 dB" relies on a sheep recording (Armitage et al. 1980) and the human 1981 data
  together (p. 4, printed 194).
- **Intelligibility.** Six adult listeners, naive to the lists, wrote down what they heard on recordings made
  inside; 30 % of 3,120 French phonemes were recognised (28–36 % by voice type; 22 % of consonants; vowels by
  their formants; pdf p. 13–14, printed 203–204). The authors keep the inference small: it is the adults'
  perception of the transmission.
- **What it can mean.** Intonation (100–1000 Hz) survives and is "perfectly well reproduced in utero" for a French
  lullaby, "La Pendule" (pdf p. 14–15, printed 204–205); the neonate discriminates by prosody. The mother's voice
  carries because its vibration travels through her body (p. 9, printed 199). `inferred` for the last sentence, which
  is the review's reading.

> Only 30% of the phonetic information is available to the fetus, but intonation is almost perfectly transmitted to the amniotic sac.

— QUE88, pdf p. 1 (printed 191); `empirical-psych`, `measured` (an adult-listener test, not a measure of fetal perception)

> The higher intensities (85, 90 dB), published earlier, actually correspond to lower frequencies (within 32 Hz) to which the auditory system is not responsive.

— QUE88, pdf p. 6 (printed 196); `empirical-psych`, `measured`

> show a sound-pressure level of 28 dB only

— QUE88, pdf p. 6 (printed 196); `empirical-psych`, `measured` (the sentence: "the last measurements of the uterine basal noise, appearing in dB A (A weighted curve), show a sound-pressure level of 28 dB only (for a one-second time-span), away from the placenta")

> emerge above the basal noise, by + 8 to 12 dB for exterior voices, and by +24 dB for the mother’s voice

— QUE88, pdf p. 9 (printed 199); `empirical-psych`, `measured`

> the data in the human, all gathered after rupture of the membranes, could overestimate the importance of the background noise

— QUE88, pdf p. 16 (printed 206); `empirical-psych`, `measured` (the authors' own caveat, drawn from the sheep recordings of Vince et al. 1985)

> the reality of fetal perception of the same phonemes should not be inferred therefrom

— QUE88, pdf p. 13 (printed 203); `empirical-psych`, `measured`

> whatever the voice quality (male or female), the hearing conditions of outside voices are comparable

— QUE88, pdf p. 12 (printed 202); `empirical-psych`, `measured`

The last quotation matters for DS86 below: DeCasper & Spence's premise that "nonmaternal speech, for example male
speech, is less audible" (pdf p. 1, printed 133) is the opposite of what QUE88, two years later, measured.

### `fet.hearing` / `fet.senses` — learning a sound: the tune (HEP91)

- **Design.** Newborns, Experiment 1a: 30 healthy newborns tested 2–4 days after birth, 15 whose mothers watched
  the Australian soap *Neighbours* "at least once per day and often twice" through pregnancy (estimated ≥ 360
  hearings) and 15 whose mothers did not; all bottle-fed (pdf p. 3). A 3-min recording of the theme tune from a radio
  cassette recorder 3 ft behind the head; a 30 s baseline, then the last 30 s of the tune scored for movements,
  state (1–5) and heart rate (pdf p. 4–5). `empirical-psych`, `measured`.
- **Result.** Learning group: heart rate 138.9 → 124.8 beats a minute, movements 5.2 → 2.9, state 3.7 → 2.9 (toward
  "alert"); control group no change (Table 1, pdf p. 6, printed 100; heart rate t = 6.80, df 14, p < .0001).
  Experiment 1b (n = 10 per group, all exposed mothers): no change to the tune of a different soap (*Coronation
  Street*) nor to the *Neighbours* tune played backwards. Experiment 1c: 8 infants at 21 days with no postnatal
  exposure showed no change. The interpretations are Hepper's: the learning is specific to the tune, and "had
  disappeared by 3 weeks after birth" (pdf p. 8, printed 102).
- **Fetuses.** Experiment 2a: 20 fetuses at 36–37 weeks (10 exposed, 10 control), a 3-min tune from headphones
  pressed against the mother's abdomen, 85 dB measured at 1 cm; arm and leg movements counted for 1 min on
  ultrasound. Exposed fetuses moved more (mean 7.2 → 11.4 in the final minute; controls 7.3 → 7.7; t = 5.34, df 9,
  p < .001). 2b: backwards tune, 10 fetuses, no change. 2c: 10 exposed fetuses at 29–30 weeks, no change (9.0 → 8.5).
  There is **no control group at 29–30 weeks**. `empirical-psych`, `measured`.
- **What it can mean.** "fetuses increased their movements … whilst newborns decreased": Hepper reads the fetal
  rise as activation by something familiar, the newborn fall as orienting; "The reasons for this difference are
  unknown." He proposes a relaxation route for the mechanism (`inferred`, the author's): mothers reported relaxing
  while watching, which relaxes the abdominal muscles and gives the fetus more room to move.
- **The seam to the lineage.** Hepper sets the experiment against the claim of "certain psychotherapeutic
  traditions" that memories from the womb or from birth cause problems in adulthood: such claims rest on
  "inadequate or absent controls, especially regarding postnatal experience", and the persistence of fetal learning
  "has yet to be experimentally assessed" (pdf p. 2–3, printed 96–97). His own persistence test is one tune, 8
  infants, no same-child comparison (the 21-day infants were never tested at 2–4 days; the comparison is with
  other infants in Experiment 1a), and no later follow-up: three weeks is as far as it reaches. `inferred` (my
  reading of the design).
- Responsibility: the exposed mothers are women who had time and a place to sit down and watch a programme each
  day; the paper reports nothing about who they were beyond uncomplicated pregnancy and non-smoking
  non-drinking (Exp. 2a). Whatever the child learned depended on the mother's surroundings giving her that rest.

> Interestingly, fetuses increased their movements on hearing the tune

— HEP91, pdf p. 1 (printed 95); `empirical-psych`, `measured` (the sentence goes on: "whilst newboms decreased their movements")

> Evidence of learning had disappeared by 21 days of age.

— HEP91, pdf p. 1 (printed 95); `empirical-psych`, `measured` (8 infants)

> no evidence of learning was present at 30 weeks of age

— HEP91, pdf p. 11 (printed 105); `empirical-psych`, `measured` (the sentence is about the fetal Experiment 2c, 29–30 weeks of *gestational* age; the "30 weeks" is the paper's own wording)

> It was estimated that this group would have heard the theme tune a minimum of 360 times during their pregnancy.

— HEP91, pdf p. 3 (printed 97); `empirical-psych`, `inferred`

> mothers in the study reported relaxing whilst watching the programme during pregnancy

— HEP91, pdf p. 12 (printed 106); `empirical-psych`, `reported`

> the persistence of fetal learning has yet to be experimentally assessed

— HEP91, pdf p. 3 (printed 97); `empirical-psych`, `measured`

### `fet.senses` — the mother's voice, before birth (KH11, DS86)

**KH11.** 143 fetuses 29.6–40.5 weeks (mean 35.8), low-risk, from the normal comparison groups of earlier studies at
a Canadian community teaching hospital, English-speaking mothers, 2002–2006. Protocol: 2 min silence, 2 min of the
mother's own voice reading *Bambi*, recorded earlier, played from a loudspeaker 10 cm above the abdomen over the
fetal head at an average 95 dB(A), 2 min silence; the mothers wore noise-cancelling headphones playing music
(pdf p. 3). Age groups: 29–31 weeks (n = 12), 32–34 (13), 35–37 (82), > 37 (36). `empirical-psych`, `measured`.

- 29–31 weeks: no change in heart rate. 32–34 weeks: fall from 142.7 to 134.2 beats a minute within 32 s, then a
  rise to 146.0, continuing 10 s after the voice stopped. 35–37 weeks: smaller fall (141.0 → 138.2 at 26 s), then a
  rise to 144.7 and a second rise after the voice. Term: an immediate rise from 134.3 to 140.8 within 10 s
  (pdf p. 5–6, printed 218–219).
- Individual fetuses (regression per fetus): increase in 4/12 (33 %), 6/13 (46 %), 57/82 (69 %) and 30/36 (83 %) in the four groups
  (pdf p. 6, printed 219). The paper tests only the 35–37 and term proportions against chance (p = .02, p < .01);
  it states "only 33% (chance)" for the youngest group. **The 32–34-week proportion is not shown to be above chance;
  the "onset at 32–34 weeks" rests on the group-level time course of 13 fetuses.** Groups are different fetuses
  (cross-sectional), not the same fetus followed.
- **No stranger's voice, no other sound.** The study asks when a response to this recording appears. It cannot say
  that any of it is recognition of her voice. KH11 itself says the decrease may be attention, may not be attention at
  all ("the decrease in heart rate seen in fetuses is not due to attentional processes", pdf p. 7), that the
  cause of the increase "is unknown", and that cortisol rises late in gestation. It also notes that a bias to
  speech "has not yet been examined" (pdf p. 8).
- **What the authors say it can mean.** The long latency and sustained response suggest processing "above the level of
  the brainstem" (abstract); by term "recognition" (heart-rate increase) replaces "attention" (decrease) (`inferred`;
  "We speculate", pdf p. 8). The response is claimed to support the proposal that prenatal learning shapes newborn
  preferences, which is the DS86 line.
- Settings: GA from the last period "if periods were reliable (accuracy rate 75–85%)" and/or early scan (SD ± 1 week);
  race and income "not routinely collected" in the Canadian health system (pdf p. 3).

> Onset of response to the mother’s voice occurred at 32–34 weeks GA.

— KH11, pdf p. 1 (printed 214); `empirical-psych`, `measured` (Abstract; group of 13; see the paragraph above)

> The percentage of fetuses responding increased over gestation from 46% at 32–34 weeks GA to 83% at term.

— KH11, pdf p. 1 (printed 214); `empirical-psych`, `measured`

> at an average of 95 dB A via a loud speaker placed 10 cm above the maternal abdomen

— KH11, pdf p. 3 (printed 216); `empirical-psych`, `measured`

> The reason for the sustained fetal heart rate increase to the mother’s voice is unknown.

— KH11, pdf p. 8 (printed 221); `empirical-psych`, `measured` (the authors' own statement)

> Whether the fetus has a bias to speech sounds similar to the neonate has not yet been examined.

— KH11, pdf p. 8 (printed 222); `empirical-psych`, `measured`

> At 29 to 31 weeks only 33% (chance) of fetuses demonstrated a heart rate increase.

— KH11, pdf p. 7 (printed 220); `empirical-psych`, `measured`

> Hepper failed to show an effect of music exposure at 29 to 30 weeks GA.

— KH11, pdf p. 2 (printed 215); `empirical-psych`, `measured` (KH11's reading of HEP91; HEP91 had no control group at 29–30 weeks)

**DS86.** 33 healthy women about 7½ months pregnant, from childbirth classes, each recorded three short children's
stories (*The King, the Mice, and the Cheese*; the first 28 paragraphs of *The Cat in the Hat*; *The Dog in the Fog*,
the same text with salient nouns changed) and then read **one** of them aloud, "two times through each day when you
feel that your baby (fetus) is awake", for the last six weeks, "in a quiet place so that your voice is the only
sound that your baby can hear" (pdf p. 3). They kept a log. 16 newborns completed the test: average 67 recitations,
≈ 3.5 hours in all; tested at about 56 hours (SD 10); 17 were lost (5 logs not returned, 4 birth complications, 5 not
in the right state or crying, 3 interrupted; pdf p. 4). 12 control newborns whose mothers had recited nothing
were matched on sex, race and sucking pattern. Task: non-nutritive sucking, with the interval between sucking
bursts determining which of two stories played through earphones at a mean 70 dB SPL (target story or an unrecited
story, both by the same reader; half the infants reinforced for short pauses, half for long). `empirical-psych`,
`measured`.

- **Result.** Experienced newborns: target story more reinforcing; 13 of 16 had larger target than novel ratios. Controls:
  no difference between the two stories. The effect did not depend on whether the voice on the tape was the infant's own
  mother (9 infants) or another woman (7) (pdf p. 9). Each of the three stories was the target at least four times.
- **What it can mean.** The authors conclude that the fetuses "had learned and remembered something about the acoustic
  cues which specified their particular target passage": prosody, voice onset times, harmonic structure, order
  (pdf p. 11, `inferred`; theirs). Voice-specific cues for the maternal-voice preference "cannot be directly tested
  for obvious ethical and practical reasons" (pdf p. 2). Which cues register "are not known at present".
- **Seam.** What is shown is that a *passage* heard from inside became a better reinforcer on day 2–3; not that the
  fetus knew whose voice it was (that is the preference literature, DeCasper & Fifer 1980, cited, not held), and
  not that it was the mother's voice rather than the mother's speech. The premise that male speech is "less audible"
  (`fet.senses` above) is not borne out by QUE88.
- **Sample and responsibility.** Women recruited from childbirth classes, free to recite twice daily for six weeks,
  keeping a log; only 16 of 33 completed the test (17 lost, five of them because logs were not returned).
  The result describes a supported sample, not a general mother.

> Thus, third-trimester fetuses experience their mothers’ speech sounds and that prenatal auditory experience can influence postnatal auditory preferences.

— DS86, pdf p. 1 (printed 133); `empirical-psych`, `measured` (abstract)

> The 16 had been prenatally exposed to their target story an average of 67 times or for about 3.5 hours in all.

— DS86, pdf p. 4 (printed 136); `empirical-psych`, `measured`

> 13 of the 16 infants had larger target ratios than novel ratios

— DS86, pdf p. 9 (printed 141); `empirical-psych`, `measured`

> This implication, however, cannot be directly tested for obvious ethical and practical reasons.

— DS86, pdf p. 2 (printed 134); `empirical-psych`, `measured`

> The specific acoustic cues that register in utero and which influence subsequent perception of speech and voice sounds are not known at present.

— DS86, pdf p. 12 (printed 144); `empirical-psych`, `measured`

> Nonmaternal speech, for example male speech, is less audible because of attenuation by maternal tissue

— DS86, pdf p. 1 (printed 133); `empirical-psych`, `contested` (a premise, cited to Querleu & Renard 1981; QUE88 measured no male/female difference, pdf p. 13)

### `fet.transition` — length and age in the first trimester (PAP14b); proposed id `fet.size-dating`

The seed list has no id for "how a child's age is told from its length". `fet.transition` (wk 8–12) is the nearest;
proposed: `fet.size-dating` — crown–rump length as the clinical clock, GA 8 to 14 weeks.

- **What it says.** A prescriptive standard. 13,108 women screened in eight cities (Pelotas, Turin, Muscat, Oxford,
  Seattle, Beijing's Shunyi County, Nagpur, Nairobi); 4,607 enrolled; 4,265 in the analysis (those with a live
  singleton birth, no major malformation, CRL measured at 9+0 to 13+6 weeks). The women were chosen as "affluent,
  clinically healthy", all "well-educated and living in urban areas" (pdf p. 2). Gestational age was counted from a
  certain last period, regular 24–32-day cycle, no hormone use or breastfeeding in the preceding two months, and a
  discrepancy of more than 7 days between that date and the CRL date was a reason to exclude (267 women, Fig. 1,
  pdf p. 4). One measurement per woman; CRL measured by 39 trained sonographers on one machine type, images
  reviewed blind. `morphological`, `measured`.
- **Numbers.** Mean CRL (mm, GA in days) = −50.6562 + 0.815118·GA + 0.00535302·GA²; SD = −2.21626 + 0.0984894·GA,
  valid 58–105 days. Inverse: GA (days) = 40.9041 + 3.21585·√CRL + 0.348956·CRL; SD of GA = 2.39102 + 0.0193474·CRL,
  valid CRL 15–95 mm (pdf p. 4–5). Means by completed week (Table 2): 9+0–9+6, n = 554, 27.47 ± 4.83 mm;
  10+0–10+6, n = 587, 36.23 ± 6.10; 11 weeks, n = 972, 49.39 ± 6.62; 12 weeks, n = 1,277, 60.78 ± 7.07; 13 weeks,
  n = 875, 72.53 ± 7.29. `measured`.
- **Modelled from the equations (my arithmetic, `inferred`).** Mean CRL at exactly 9+0 = 21.9 mm, 10+0 = 32.6,
  11+0 = 43.8, 12+0 = 55.6, 13+0 = 67.8, 14+0 = 80.6 (all inside the fitted range of 58–105 days, which spans
  8+2 to 15+0). Age uncertainty at a given length, ±1.88 SD (the 3rd–97th range the
  paper plots): ±5.0 days at CRL 15 mm, ±6.3 at 50 mm, ±7.6 at 84 mm, ±8.0 at 95 mm.
- **What it can mean.** The authors: CRL dating is the best clinical estimate to 14 weeks; after that, head
  circumference, because the fetus curls and CRL "can no longer be measured" (pdf p. 2). They say it plainly
  that dating by CRL treats the biological variation in true age at a given length as zero, "an assumption that is, of course,
  biologically implausible" (pdf p. 7), and that an apparently reliable last-period date at odds with the CRL is
  "an indicator of possible growth disturbance" to monitor (pdf p. 7). They compare with a 1973 Scottish study
  (214 CRL measurements in 80 patients) and a 2002–2006 Dutch cohort (2,079 measurements): within ± 1 day, widening to
  more than 2 days only for CRL > 85 mm against the Dutch chart (pdf p. 6).
- **Seam.** The standard is *prescriptive*: "how fetuses should grow rather than how they have grown in a given place
  and time" (pdf p. 2). It describes growth where mothers have health, food, schooling and care; where those are not
  there, the cause is in the surroundings, and the standard is the thing that shows the gap.

> reflecting how fetuses should grow rather than how they have grown in a given place and time

— PAP14b, pdf p. 2; `morphological`, `measured`

> affluent, clinically healthy women who were at low risk of intrauterine growth restriction and preterm birth

— PAP14b, pdf p. 2; `morphological`, `measured`

> A discrepancy between GA based on LMP and that derived from CRL of more than 7 days was a reason to exclude the woman from the study.

— PAP14b, pdf p. 3; `morphological`, `measured`

> all biological variation in GA for a given value of CRL disappears

— PAP14b, pdf p. 7; `morphological`, `measured`

> head circumference is typically used for dating, as CRL can no longer be measured owing to curling of the growing fetus

— PAP14b, pdf p. 2; `morphological`, `measured`

### `con.sperm-journey` — how soon sperm are in the tube (SET73)

- **Design.** 8 regularly menstruating, proven-fertile women who "specifically requested surgical sterilization and
  volunteered for the project", off hormones and IUDs for at least one cycle, restricted from coitus for 11–14 days
  (Table 1 lists last coitus 11–22 days earlier, one value read as 90), sperm-free cervical mucus confirmed daily;
  studied within 36 hours of the oestradiol peak (mid-cycle, mucus ferning and spinnbarkeit confirmed; pdf p. 2–3).
  Insemination was **not coitus**: fresh whole ejaculate from healthy male volunteers (masturbation, ≥ 72 hours
  abstinent, 59–750 million total sperm, 50–70 % motile) was placed with a syringe "at the external cervical os" and
  expelled "in a pulsatile fashion to mimic coitus"; the seminal pool "remained in the proximal vagina". Each tube
  was clamped and removed at a different predetermined time, divided into fimbrial, ampullary and isthmic segments,
  rinsed in serum, centrifuged, stained, and the sperm counted. The extraction yields 16 tubes (four removed at 0–2 min,
  12 later). Recovery of known numbers added to excised tube segments was 60 % before centrifugation. `morphological`,
  `measured`.
- **Result.** No sperm in tubes removed before insemination or 2 min after. "Sperm were present in the oviducts of 2
  subjects within 5 min." and in all subjects thereafter. Counts at 5 min were 4 and 4 sperm in a tube; 10 min 26 and
  15; 15–45 min 10 to 53 (Table 3, pdf p. 4, printed 658; totals column; the segment split is garbled and my row sums
  put the 5-min sperm mainly in the fimbrial segment, with 1 in an isthmus, `inferred`). The ratio of tubal to
  inseminated sperm differed between 5 and 10 min (p < .05) and between 10 and 15–45 min (p < .01) and stayed constant
  from 15 to 45 min (pdf p. 4–5). Tubal sperm rose with the size of the inseminate (Fig. 1). In the 15–45 min period one
  in every 14 million inseminated sperm was in the tube (paraphrase of a sentence interleaved with Table 5; pdf p. 4).
  Cervical mucus held sperm in constant ratio from 15 to 80 min. Endometrial and curettage washings held sperm in
  **one** subject (250 sperm, at 80 min); the authors call this surprising: sperm in the uterine cavity "is not a
  feature of early sperm transport in the human" (pdf p. 6).
- **What it can mean.** Authors: speed suggests sperm travel faster in the woman than in vitro, or that the tract
  assists them; the greatest numbers in the fimbrial end, not the ampulla, and the plateau after 15 min, suggest sperm
  pass through the tube into the peritoneal cavity rather than waiting in the ampulla (pdf p. 5, `inferred`; theirs);
  possible sub-surface endometrial glands as channels (primate data, cited). Their ending: "Confirmation of
  observations, extension of data, and further characterization require additional study."
- Responsibility: the women had come to be sterilised, and the study fitted the operation to the experiment; the paper
  says that patients for whom the requirements "constituted suboptimal management" were excluded.

> Sperm were present in the oviducts of 2 subjects within 5 min. following insemination

— SET73, pdf p. 4 (printed 658); `morphological`, `measured`

> No sperm were found in tubes removed before insemination or in tubes removed 2 min. after insemination.

— SET73, pdf p. 4 (printed 658); `morphological`, `measured`

> placing a syringe at the external cervical os and gently expelling the inseminate in a pulsatile fashion to mimic coitus

— SET73, pdf p. 2 (printed 656); `morphological`, `measured`

> identified sperm in the oviduct within 5 min. from deposition in the proximal vagina

— SET73, pdf p. 6 (printed 660); `morphological`, `measured` (the paper's own summary uses "proximal vagina"; the Methods say the syringe was at the cervical os)

> Recovery of more sperm from the fimbria

— SET73, pdf p. 5 (printed 659); `morphological`, `measured` (the sentence continues "than from other segments of the oviduct is counter to an assumption that sperm remain in the ampulla until fertilization occurs")

> the presence of sperm in the endometrial cavity is not a feature of early sperm transport in the human

— SET73, pdf p. 6 (printed 660); `morphological`, `measured` (one subject, at 80 min)

> all subjects were restricted from coitus for 11-14 days preoperatively

— SET73, pdf p. 2 (printed 656); `morphological`, `measured`

## Corrections and confirmations against earlier notes

Verdicts: **confirmed**, **corrected**, **sharpened** (confirmed with a number or a limit the earlier note lacked),
**different** (the primary says something else), **new** (a gap now closed). Note numbers and lines are those of the
files as they stood on 2026-12-21.

### Hearing — onset and the frequency series

| note, line | earlier statement | primary | verdict |
| --- | --- | --- | --- |
| 27 line 533 (§5e) | "one fetus responded to a 0.5-kHz tone at 19 wk; by 27 wk 96 % responded to 0.25 and 0.5 kHz, none to 1.0 or 3.0 kHz; 1.0 kHz at 29 wk and 3.0 kHz at 31 wk; 100 % at 33–35 wk … 450 fetuses" (as cited in GER00) | HS94 pdf p. 1–2: same; adds **50 per age at nine ages (19, 21 … 35)**; 1000 Hz 100 % at 33 wk, 3000 Hz 100 % at 35; first responses 29 and 31 | **confirmed, sharpened** |
| 06 line 24–26; 27 lines 949–951; 54 line 45 (HES94, abstract only) | the same series, "cited" | read in full; the figure's per-week counts are not in the text layer | **confirmed**; 54's HES94 can drop "abstract only" |
| 60 line 325 | the 1992 IJPPPM paper's earlier onset against "one fetus at 19 weeks" (HS94, as cited) | HS94 begins at 19 wk; there are no data below 19 wk in it; the single-fetus 19-wk response is in the **results** and abstract | **confirmed**; the 16-week figure is not in HS94 |
| 27 line 425 | HEP96: habituation not shown before ≈ 22 wk because the fetus "is unable to respond to auditory stimuli before this time", citing HS94 | HS94: one fetus at 19 wk, "increased with gestational age"; the per-week numbers at 21 and 23 wk are not in the text | **sharpened**: "before about 22 weeks" is the HEP96 wording; HS94 has a rare response from 19 weeks |
| 27 lines 568–571; 32 line 431 | attenuation 2, 14, 20.4, 26 dB at 250/500/1000/2000 Hz (Querleu 1981 via WOO92) | QUE88 pdf p. 7 (printed 197): "we measured this attenuation loss: 2 dB at 250 Hz, 14 dB at 500 Hz, 20 dB at 1000 Hz, 26 dB at 2000 Hz" (whole numbers) | **confirmed** (QUE88 states them as its own 1981 result) |
| (new) | HS94 states "2 dB(A) at 100 Hz and 250 Hz … 24 dB(A) at 3000 Hz" as Querleu's | QUE88 has no 100 Hz or 3000 Hz attenuation; it gives 26 at 2000 Hz, ≈ 30 dB for higher bands and cites Walker's 60 dB at 3000 Hz | **different**: two of HS94's five correction values are not QUE88's |
| 27 line 532 (§5e) | "Human fetal auditory responsiveness begins about the 24th week" (Crade & Lovett, Birnholz, via GER00) beside one fetus at 19 wk | KH11 gives "about 29 weeks" with loud noise; QUE88 gives "28 weeks" consistent and "rare responses at 25 weeks"; HS94 19 wk | **sharpened**: the three labs use different stimuli and criteria; see `fet.hearing` above |

### The "70–90 dB" and the womb's sound level

| note, line | earlier statement | primary | verdict |
| --- | --- | --- | --- |
| 21 lines 633–634, 695, 767; 06 lines 39–40; 27 lines 568, 575, 1030–1031 | "the womb environment is noisy, ranging from 70–90 dB" (cited Querleu et al. 1988, via Parga); "the 70–90 dB figure is Querleu's" | **QUE88 contains no "70–90 dB".** Its own basal-noise measurement is **28 dB(A)** (1985, away from the placenta); the earlier 85–90 dB values (Walker 1971: average 85, peak 95; Bench 1968: 72 dB) are attributed to others and declared to lie "within 32 Hz" | **corrected**: the figure cannot be traced to QUE88 as written; the nearest numbers are Walker's, which QUE88 dismisses |
| 21 lines 639–641; 27 line 1032 | "maternal voice … amplified … by approximately 5 dB, reaching 60–75 dB" (cited Richards 1992) | not in QUE88; QUE88: mother's voice **+24 dB above basal noise**, 52 dB(A) (direct speech) at about 60 dB(A) outside level, outside voices +8 to +12 dB | **different quantity** (gain vs height above the background): the two are not the same measurement and both stay |
| 32 lines 442–444 | a web-search summary of QUE88 ("heartbeat-linked noise peaking at 95 dB 300 ms after the R wave; mother's voice emerging +24 dB") "could not be checked and is not used" | the +24 dB is QUE88's own (p. 9). The 95 dB / 300 ms peak is **Walker et al. 1971, cited** (p. 5), not Querleu's | **checked**: +24 dB confirmed; the 95 dB peak is Walker's and QUE88 treats it as a < 32 Hz artefact |
| 32 lines 416, 425; 34 lines 173–176 | WOO92: mother's voice +25 dB, external +15; QUE88 not read | QUE88: +24 and +8–12 | **confirmed**: two labour measurements (Lille, Cape Town) agree on the mother's voice; the level for others differs by 3–7 dB |
| 32 line 433 | abstract: "rarely by more than 30 decibels"; "Only 30 % of the phonetic information …" | confirmed (pdf p. 1); the 30 % is adult listeners' recognition of phonemes on recordings made inside (n = 6, 3,120 phonemes; p. 13) | **confirmed, sharpened**: not fetal perception; "rarely over 30 dB" mixes sheep and human data |
| (27 §5g line 569) | "the human attenuation picture is still partly Querleu's" | yes; QUE88's own human numbers are those of 1981 (3 women, per WOO92) plus Versyp 1985 | **confirmed** |
| 32 line 612 | DOI 10.1016/0028-2243(88)90030-5 | no DOI in the PDF text; header "EJO 00625" | **not checked here** (not contradicted) |
| 32 lines 397–399, 21 line 44 ("every human level is from labour") | | QUE88 p. 5, 16: all human recordings after rupture of the membranes, near the head; its own caveat that this "could overestimate the importance of the background noise" | **confirmed, and stronger**: the authors say it |

### Learning — the tune and the story

| note, line | earlier statement | primary | verdict |
| --- | --- | --- | --- |
| 27 line 401 | "Neighbours" exp. 1: n "not given"; exposed newborns "became alert, stopped moving, heart rate fell" | n = 15 exposed and 15 control (Exp. 1a); 10 per group in 1b; 8 at 21 days. Heart rate 138.9 → 124.8, movements 5.2 → 2.9, state 3.7 → 2.9 | **confirmed, sharpened** |
| 27 line 402; 34 line 169–170; 54 line 134 | exp. 2: "30 and 37 wk"; "unexposed: no response at either age → recognition begins between 30 and 37 weeks" | tested at **29–30** and **36–37** weeks; at 36–37, exposed (n = 10) vs control (n = 10); at 29–30 **exposed only (n = 10), no control**; the "between" is Hepper's inference; also a backwards-tune group (n = 10) at 36–37 | **corrected**: ages; no 29–30 control; what is shown is a difference between exposed and control at 36–37 and no change in the exposed at 29–30 |
| 27 line 403; 34 line 216; 54 line 134 | "any recognition or memory is lost by 21 days" | 8 exposed infants, one test, no same-child comparison; "suggests" (pdf p. 8) | **confirmed, qualified** |
| 27 line 1093; 54 line 134 ("n not given in HEP96") | primary (HEP91) not held | held; n above; Hepper 1988 *Lancet* still not held | **new** |
| 06 line 32 | "the tune studies give no n" | now: 10 and 15 per group | **new** |
| 27 line 405 | DS86 cited by HEP96 as "the fetus learns its mother's speech characteristics; the newborn prefers her voice" | DS86 tested a **recited story** in 16 newborns; effect independent of whose voice was on the tape (9 own mothers, 7 others); voice-specific cues "cannot be directly tested" | **different**: DS86 is about a passage, not the mother's voice; the voice preference belongs to DeCasper & Fifer 1980 (not held) |
| 06 line 126 (HB-46 as cited: "Newborns prefer a familiar story (DeCasper et al. 1994)") | | the newborn story-preference study is DS86 (1986); the 1994 paper is the fetal heart-rate study, as KH11 describes it ("DeCasper, Lecanuet, Busnel, Granier-Deferre & Maugeais, 1994 … a tape-recorded familiar rhyme (read daily by the mother from 33 to 37 weeks)", pdf p. 1–2) | **corrected**: the citation in HB-46 mixes two papers |
| 06 line 273 (Chamberlain: rhyme from week 33 to 37); 34 line 213 (GD11: "GA 35–38 wk (DeCasper 1994)") | | KH11 states 33 to 37 weeks; GD11's 35–38 is not matched; DeCasper 1994 itself not held | **sharpened**: two secondary sources disagree; KH11 sides with Chamberlain |

### The mother's voice in the fetus

| note, line | earlier statement | primary | verdict |
| --- | --- | --- | --- |
| 34 line 206 (row 2.5, abstract only) | onset 32–34 wk; responders 46 % → 83 % | n = 12, 13, 82, 36; responders 4/12, 6/13, 57/82, 30/36. Only the 35–37 and term proportions are shown above chance; the 32–34 group is not | **confirmed, sharpened**: onset claim rests on the group time course of 13 fetuses |
| 34 line 501 (qualify as "a heart-rate response to a recording of the mother's voice in about half of fetuses at 32–34 wk") | | "about half" = 6 of 13, not shown above chance | **confirmed**, add "13 fetuses" |
| 06 line 126 (HB-46: "begins to respond to maternal speech … at 32 weeks (Kisilevsky and Hains 2011)") | | the response is to a **recording** of her reading *Bambi*, at 95 dB(A), 10 cm above the belly; no other voice; "onset … 32–34 weeks" | **sharpened**: "responds to maternal speech" should read "to a recording of her voice" |
| 34 line 181–182; 34 lines 207–208 | Kisilevsky 2003 (mother vs stranger), Hepper 1993 (live vs recorded) as cited | KH11 pdf p. 2: "they found no differences in body movements to the mother’s vs. a stranger’s voice" for the 2003 study (movement, not heart rate); KH11 reports a heart-rate increase replicates in a Mandarin sample vs this one (latency 10 s vs 26 s; both sustained for 2 min) | **confirmed** for the 2003 design; **sharpened**: the 2003/2011 agreement is on the term increase |
| 27 line 405; 34 lines 181–182 | KH11 "publicly criticised" (DeCasper, Granier-Deferre, Fifer & Moon 2011) | KH11's own text does not mention the critique | **unchanged**; the critique remains unread |

### Crown–rump length and dating

| note, line | earlier statement | primary | verdict |
| --- | --- | --- | --- |
| 07 lines 46–48 | "Sadler remains the only source for crown–rump length" | PAP14b gives a measured CRL standard for 9+0–13+6 weeks (means by completed week, equations) | **new**: second source |
| 07 line 479 (open item 13: "week-by-week fetal size 9–38 — only Sadler's 4-week bins") | | PAP14b fills weeks 9–13 for length (Table 2); 14–38 still open | **partly closed** |
| 27 line 1081 (§12) | "IG CRL standard (Papageorghiou 2014 *UOG*, IG ref. 49) not held" | held (PAP14b) | **closed** |
| 27 §7 (IG14, Lancet 2014) | IG14's dates: "LMP certain … discrepancy ≤ 7 days" | PAP14b uses the same dating rule and the same population; the CRL measurement is the selection test | **confirmed** |
| 23 line 943 | "CRL and crown–heel length by week in a modern standard" wanted | CRL to 13+6 weeks now; crown–heel not in IG | **partly closed** |
| 30 lines 192, 194 (ISUOG "within 5 days either way in 95 %"; ACOG ±5–7 days) | secondary | PAP14b's SD of GA at a given CRL: 2.68 days at 15 mm, 3.36 at 50, 4.02 at 84, 4.23 at 95; ±1.88 SD = ±5.0, ±6.3, ±7.6, ±8.0 days (my arithmetic, `inferred`) | **sharpened**: ±5 days is the small-CRL end; at 84 mm (ISUOG's switch to head circumference) it is about ±8 |
| 07 line 46 (dating "by last period confirmed by CRL, not 'by ultrasound'") | | PAP14b: LMP and CRL must agree within 7 days; the standard is built on pregnancies that did | **confirmed** |
| site card (c11-cards line 176) "At 10 weeks the middle value was 34.5 mm (30,416 pregnancies dated by IVF)" | Ouyang 2020 | PAP14b: mean 32.6 mm at exactly 10+0 (equation), 36.2 ± 6.1 mm over 10+0–10+6; naturally conceived, LMP-dated | **cross-check**, within about 0.4 SD (`inferred`) |

### Sperm transport

| note, line | earlier statement | primary | verdict |
| --- | --- | --- | --- |
| 25 lines 542, 791 (SP06 as cited) | "sperm in the **fimbrial ampulla** of 2 women whose tubes were removed 5 min after insemination into the **cranial vagina**; all along the tubes in 2 more at 10 min" | SET73: insemination with a syringe at the **external cervical os**, the pool "remained in the proximal vagina"; 5-min tubes held **4 and 4** sperm, which by my row sums lie in the **fimbrial** segment (one with 1 in the isthmus), not the ampulla (`inferred`; Table 3 garbled); 10-min tubes held 26 and 15 sperm | **corrected** on site of insemination and on segment; **confirmed** on 2 women at 5 min |
| 25 line 748 (SP06: "abstinent ≥ 16 days") | | SET73: restricted 11–14 days; Table 1 last coitus 11 to 22 days (and one entry read 90) | **corrected**: minimum 11 days |
| 25 line 748, 811 | "Settlage 1973 (minutes-scale sperm arrival) not held" | held | **closed** |
| 12 line 196 (row 12: MOO "bereits fünf Minuten … in der Ampulle"; Settlage likely basis) | | "oviducts"; two women; 4 sperm each, from up to 750 million placed; not coitus | **confirmed as the likely basis**, with the qualifiers on the left |
| 07 line 256 (TRE/Settlage: "sperm in oviducts maximal 10–45 min after insemination") | | the ratio of tubal to inseminated sperm rises from 5 to 10 to 15 min (p < .05; p < .01), then is constant to 45 min | **sharpened**: plateau from 15 min, not from 10 |
| 07 line 162 (TRE, Settlage 1973 "doi:10.1016/s0015-0282(16)39908-3") | | no DOI in the PDF text; volume, issue and pages are as given (24(9), 655–661) | **volume/pages confirmed**; DOI unchecked |
| 07 line 257 (WIL93: median 251 sperm at ~18 h) | | SET73: 4–53 per tube at 5–45 min; both measure insemination at the cervix, not coitus; doses differ (SET73 50–750 million total, WIL93 6.1 million motile) | **consistent in order of magnitude** (tens by 15–45 min, hundreds by 18 h); not the same dose |

## Design implications for the atlas

- Hearing is a sequence of frequencies, not an onset: low first, wide later. Draw a rising band of tones, not a switch.
- Two numbers for the womb's sound exist and differ by 37 dB(A) (28 in Lille, about 65 in Cape Town); both in labour.
  State both, or a range, and the setting.
- Voice: what reaches the child is mostly melody and rhythm; adult listeners recover a third of the words from a
  recording made inside. This is a measured transmission, not a finding about the child's perception.
- The learning stories (tune, story, voice) are measured on small groups (10–16), at 36–37 weeks, with controls in the
  newborn arm. "Recognition of the mother's voice" before birth is not shown by KH11 or DS86.

## What the piece can use

For *A Beginning* (`a-beginning/`). I grepped `src/data/factoids.js`, `hard.js` and `src/scenes/c11*.js` for hearing, voice,
sound, learn, tune, sperm in the tube, and for millimetre sizes. Existing: `fact.11.never-quiet` (about 65 dBA, Woodward),
`fact.11.not-a-drum`, `fact.11.her-voice-loudest` (Richards +5 dB, Woodward +25 vs +15; "newborns turn to their
mother's voice"), `fact.11.whose-hand`; the card text at `c11-cards.js` line 23 (live voice at 36 weeks, 69 children);
`fact.3` (WIL93: 251 sperm at 18 h; Kunz particles at 1 min); the size 34.5 mm at 10 weeks (Ouyang). Nothing on the
frequency series, learned sounds, or the minute-scale sperm timeline.

| # | candidate | locator | status |
| --- | --- | --- | --- |
| 1 | **The ear opens low.** "A tone of 500 hertz drew the first movement, in one child of fifty at 19 weeks. By 27 weeks nearly all moved to low tones, none to the high ones; all moved to 1000 hertz at 33 weeks and to 3000 at 35." Moment `fet.hearing`. Say: movement on a loudspeaker on the belly, 450 children, levels measured outside the body. Pair with KH11's "about 29 weeks" for loud noise to show why the sources differ | HS94 pdf p. 1–2 | **adds** (no frequency series in the piece) |
| 2 | **Two measures of the womb's sound.** `fact.11.never-quiet` states 65 dBA. Add: "another team, with a different microphone, found 28 dBA away from the placenta; the loud values of the 1970s were below 32 hertz, which the ear does not use. All human values are from labour." | QUE88 pdf p. 6 (printed 196), p. 16 | **corrects** (a single figure is shown where two disagree) |
| 3 | **Her voice stands 24 decibels above the background; others 8 to 12.** A second laboratory for `fact.11.her-voice-loudest` (currently Richards and Woodward) | QUE88 pdf p. 9 | **duplicates in kind, adds an independent source**; the card's "5 decibels louder" is Richards' gain, not this measure |
| 4 | **What the words are like from inside.** About a third of the phonemes were recovered by adult listeners from a recording made inside; the tune of a lullaby ("La pendule") came through whole. Not the child's hearing | QUE88 pdf p. 13–15 | **adds**; keep as transmission, not perception |
| 5 | **A story read in the last six weeks.** 16 newborns whose mothers read one story twice a day, about 67 times in all, worked a sucking task for it over another story; 13 of 16; controls did not; whose voice read it made no difference. Moment `fet.senses`. Seam: a passage, not "her voice" | DS86 pdf p. 4, 9 (printed 136, 141) | **adds** (the piece has only "newborns turn to their mother's voice") |
| 6 | **A tune heard every day.** Fetuses of 36–37 weeks moved more to a soap-opera theme their mothers had watched; newborns moved less and their heart rate slowed; not at 29–30 weeks; nothing at 21 days (8 infants). Groups of 10 and 15; no 29–30-week control. A good "difficult" card: what the child has learned in the womb can be real and fade in weeks | HEP91 pdf p. 1, 6, 9–11 | **adds**; touches `factoids.js` line 1659 "What a baby knows or remembers" (`notKnown`) |
| 7 | **A response to her recorded reading begins at 32–34 weeks.** 143 fetuses heard their mother's recorded story at 95 dB(A) 10 cm above the belly; in about half of 13 at 32–34 weeks the heart rate rose (6 of 13, not shown above chance; only 35–37 weeks and term were), in 83 % of 36 at term. No stranger's voice was played, so no recognition is shown. Pair with the live-voice study at 36 weeks the piece already has | KH11 pdf p. 1, 6 | **adds** (recorded voice, a series by age); fits `c11-cards.js` line 23 |
| 8 | **Length for age.** "Until 14 weeks a scan reads the child's age from its length: 22 mm at 9 weeks, 33 at 10, 56 at 12, 68 at 13 (exact weeks, modelled); the spread at one length is about ± 5 to 8 days." Moment `fet.size-dating` (proposed). Cross-checks Ouyang's 34.5 mm at 10 weeks | PAP14b pdf p. 4–5 | **adds** a cross-check (10 weeks: 32.6 mm at 10+0, 36.2 mm average over week 10); do not replace Ouyang |
| 9 | **Sperm in the tube in five minutes.** "In eight women inseminated at the cervix, sperm were in the tube in five minutes: four in each of two tubes, from hundreds of millions put in. Later, in every woman whose tubes were removed after 2 minutes. From 15 to 45 minutes, about one in 14 million. They were mainly at the fimbrial end, not waiting in the ampulla." Moment `con.sperm-journey`. Must say: artificial insemination, volunteers about to be sterilised | SET73 pdf p. 4–6 (printed 658–660) | **adds** a timeline between Kunz (1 min, particles) and Williams (18 h, hundreds); **corrects** the "wait in the ampulla" picture |
| 10 | **Who was measured.** "The standards describe a protected child: the women were chosen as healthy, affluent and educated; the fetuses in the voice study were from a country with universal care, race and income not recorded." Responsibility sits with the conditions, not the mothers | PAP14b pdf p. 2; KH11 pdf p. 3 | **adds** to the piece's "who was measured" notes |

Not to use: HS94's "care should be taken to avoid intense exposure to low frequency sounds" as a rule for pregnant
women (it is a research recommendation about intense industrial noise; no exposure level was tested); KH11's
interpretation of the decrease as "attention" (speculative, by the authors' own words).

## Cautions

- **Movement or heart rate is a response, not a threshold, not recognition, not a feeling.** HS94 says it for
  threshold; QUE88 says it for phonemes; KH11 says it for the direction of the heart-rate change.
- **All three learning/voice papers use small groups at the end of pregnancy** (10 and 15; 16 and 12; 143 across
  four ages with only 12 and 13 in the first two). None tests the same fetus before and after birth.
- **KH11 is the paper that DeCasper and colleagues criticised** (2011, note 34): its recording-only design cannot
  separate attention to voice from startle, state or a loud recording.
- **HEP91's 21-day finding** is the only direct test of persistence in this set and is one tune, 8 infants,
  between-child.
- **PAP14b is a prescriptive standard of an affluent, educated, healthy selection**; it is not a description of every
  pregnancy and it is dated from a *certain* last period concordant with the scan within 7 days.
- **SET73 is insemination, not intercourse**, with fresh whole ejaculate at the cervix and tubes removed at a
  scheduled time; counts are of sperm in rinsings after centrifugation (60 % recovery in test); n = 8 women.
- **Five weeks or six.** QUE88 reports a story read by the mother "during her last five weeks of pregnancy" (Spence &
  DeCasper 1982, a conference paper; pdf p. 18–19, printed 208–209); the published DS86 says the last six weeks. The
  published figure stands.
- **Lineage seam.** HEP91 explicitly addresses the claim that prenatal memory is long-lasting; his short test
  (21 days) is not a refutation of lasting effects of other kinds. The lineage notes (Chamberlain, Verny, 06) make
  claims that HEP91 and DS86 neither support nor refute; they stay `claimed`.

## Leads — cited here, not held, and would matter

| pri | item | why |
| --- | --- | --- |
| 1 | Hepper PG, "Fetal learning", *Lancet* 1988 (Neighbours tune, first report) | HEP96 cites it; HEP91 does not; may have different groups |
| 1 | DeCasper AJ, Lecanuet J-P, Busnel M-C, Granier-Deferre C, Maugeais R, "Fetal reactions to recurrent maternal speech", *Infant Behavior and Development* 17 (1994) 159–164 | the fetal rhyme study; weeks 33–37 (KH11) vs 35–38 (GD11) |
| 1 | Kisilevsky BS, Hains SMJ, Lee K, et al., "Effects of experience on fetal voice recognition", *Psychological Science* 14 (2003) 220–224 | the mother/stranger design; KH11 notes no movement difference |
| 1 | DeCasper AJ, Granier-Deferre C, Fifer WP, Moon C, critique of KH11, *Developmental Science* 2011 | the published objection |
| 1 | Hepper PG, Scott D, Shahidullah S, "Newborn and fetal response to maternal voice", *Journal of Reproductive and Infant Psychology* 11 (1993) 147–154 | live vs recorded; cited by KH11, HS94 |
| 1 | Shahidullah S, Hepper PG, "Frequency discrimination by the fetus", *Early Human Development* 36 (1994) 13–36 | HS94 ref. 55 |
| 2 | Querleu D, Renard X, Crépin G, "Perception auditive et réactivité fœtale aux stimulations sonores", *J Gynécol Obstét Biol Reprod* 10 (1981) 307–314; Versyp F, thesis, Lille 1985 | QUE88's own attenuation and 28 dB(A) data |
| 2 | Richards DS et al. 1992 *Obstet Gynecol* 80:186–190 ("Sound levels in the human uterus"); Walker D, Grimwade J, Wood C 1971 *Am J Obstet Gynecol* 109:91–95 | the other levels |
| 2 | Hepper PG, Shahidullah S, "The development of fetal hearing: a review", *Fetal and Maternal Medicine Review* (1994); "Noise and the fetus" (HSE Books 1994) | HS94 refs 1, 4 |
| 2 | Papageorghiou et al. 2014 UOG, online Table S1 (CRL by day) | the full chart behind Table 2 |
| 2 | Robinson & Fleming 1975 *Br J Obstet Gynaecol* 82:702–710; Verburg et al. 2008 *UOG* 31:388–396 | the two charts PAP14b compares itself with (±1 day) |
| 2 | Rubenstein BB et al. 1951 *Fertil Steril* 2:15; Moyer, Rimdusit & Mishell 1970 *Obstet Gynecol* 35:831; Horne & Thibault 1962; Faundes et al. 1971 | the earlier human sperm-transport data cited by SET73 |
| 3 | DeCasper AJ, Fifer WP, "Of human bonding: newborns prefer their mothers' voices", *Science* 208 (1980) 1174–1176; Fifer 1980 thesis | the maternal-voice preference DS86 builds on |
| 3 | Spence MJ, DeCasper AJ, 1982 conference (five weeks, cited by QUE88) | explains the "five vs six weeks" difference |

## Fact check against the papers (2026-12-22)

Every figure that went onto the site from this note was checked against the paper itself. The wording above has been corrected in place to match the paper; this list records what was changed:

- KH11: at 32–34 weeks the 6 of 13 (46 %) was not shown to be above chance; only 35–37 weeks and term were (pdf p. 6).
- SET73: sperm were found in every woman whose tubes were removed later than 2 minutes; two of the eight had tubes taken only at 0–2 minutes (Table 3).
- HEP91: "calmed" reads the newborns' change (fewer movements, slower heart, more alert) more strongly than Hepper, who calls it attention with behavioural inactivation (pdf p. 11).
