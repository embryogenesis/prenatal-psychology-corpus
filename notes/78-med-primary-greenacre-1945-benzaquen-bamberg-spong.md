<!-- SPDX-License-Identifier: CC0-1.0 -->

# Greenacre 1945 at first hand, sound in the labouring uterus, one head in an MRI, and the definition of "term" — Greenacre 1945; Benzaquen et al. 1990; Bamberg et al. 2017; Spong 2013

Four short papers, first-hand texts for works otherwise known through others
(Greenacre 1945, Benzaquen 1990, Bamberg 2016/2017) or through a relay
(Spong 2013, via ACOG 579). The texts are under `../../library/extracted/`
(`trauma`, `fetal`, `anat`).

Registers and warrants. GRE45: `psychological` (her theory and clinical
reconstructions, warrant `claimed` or `reported`), with `empirical-psych` /
`morphological` for the physiology she relays (warrant `reported`: every datum
is second-hand, from 1885–1943 sources). BEN90: `empirical-psych` /
`morphological`, `measured` (n = 10, in labour). BAM17: `morphological`,
`measured` for the three diameters (n = 1), `reported` for what it repeats from
earlier work. SPO13: `morphological` (obstetric nomenclature) with
`empirical-psych` for the outcome rates it cites; the rates are `reported`
(relayed, no tables), the categories are `consensus`.

Locators: `pdf p. N` = 1 + form feeds before the passage in the extracted
file; the printed page follows in brackets. Printed page = PDF page + 29 for
GRE45 (PDF p. 1 is the Taylor & Francis cover), + 483 for BEN90, + 304 for
BAM17, + 2444 for SPO13. Every quotation was confirmed against the flat file
with `flatgrep.py` (see the check at the end of §2).

## 1. Sources read

| id | author, title, year | file | size | read how |
| --- | --- | --- | --- | --- |
| GRE45 | Phyllis Greenacre, "The Biological Economy of Birth", *The Psychoanalytic Study of the Child* 1 (1945) 31–51, doi:10.1080/00797308.1945.11823125 (T&F reprint "published online 13 Feb 2017") | `trauma/greenacre-1945-biological-economy-of-birth.txt` (22 PDF pp.) | 59 kB | **full**: text, 11 footnotes, bibliography of 44 items |
| BEN90 | Susan Benzaquen, Robert Gagnon, Cora Hunse, John Foreman, "The intrauterine sound environment of the human fetus during labor", *Am J Obstet Gynecol* 163(2) (August 1990) 484–490 (received Dec 4 1989 [sic], accepted May 15 1990); DOI not printed in the file — `10.1016/0002-9378(90)91180-k` is the one given in note 32 | `fetal/benzaquen-1990-intrauterine-sound-labour.txt` (7 PDF pp. + empty p. 8) | 25 kB | **full**: abstract, methods, results, Tables I–II, figure legends (Figs 1–5 are plots; the numbers in the text were read, the curves not), comment, 13 references. **Ignored:** the first lines of PDF p. 1 (down to "August 1990") are the reference list (refs 14–20) of the preceding article (Osteen et al.), and PDF p. 7 ends with the abstract and first lines of the next article (Carlan et al., amniocentesis, printed p. 490) |
| BAM17 | Christian Bamberg, Jan Deprest, Nikhil Sindhwani, Ulf Teichgräber, Felix Güttler, Joachim W. Dudenhausen, Karim D. Kalache, Wolfgang Henrich, "Evaluating fetal head dimension changes during labor using open magnetic resonance imaging", *J Perinat Med* 45(3) (2017) 305–308, doi:10.1515/jpm-2016-0005; received 1 Feb 2016, accepted 18 Apr 2016, **online 24 May 2016** (so "Bamberg 2016" in notes 21, 24, 71 is this paper) | `anat/bamberg-2017-fetal-head-mri-labour.txt` (4 PDF pp. + empty p. 5) | 15 kB | **full**, with figure legends (the three MRI frames are images; legends read, pictures not seen) and 17 references |
| SPO13 | Catherine Y. Spong, "Defining 'Term' Pregnancy: Recommendations From the Defining 'Term' Pregnancy Workgroup", *JAMA* 309(23) (19 June 2013) 2445–2446, "Viewpoint", published online 3 May 2013, doi:10.1001/jama.2013.6235 | `anat/spong-2013-defining-term.txt` (2 PDF pp. + empty p. 3) | 12 kB | **full**, with the Figure legend, workgroup list and 8 references. Citation verified from the text (p. 1 footer, p. 2 "Published Online: May 3, 2013. doi:10.1001/jama.2013.6235") |

## 2. Not read / failed

- Nothing failed; all four files carry a text layer.
- **BEN90**: OCR damage. "<100 Hz" appears as "«100 Hz)" in the abstract and
  "100 Hz" as "I 00 Hz" in the Comment; "Gyneco1", "em" for "cm", "Bioi" for
  "Biol". Superscript reference numbers appear as digits or punctuation
  ("1, 2", ". 12", "'-4,8.9"). The Greek µ of "20 µPa" is "J.LPa" and "2 × 10⁻⁵
  N/m²" is "2 x 10- 5 N/m2" (Fig. 1–5 legends: "10-;"). Quotations are taken
  only from intact runs. The plots (Figs 1–5) are scrambled axis ticks; their
  curves were not read. The abstract gives the date "revised April 26, 1989"
  after "received December 4, 1989" — printed so, a typographical error.
- **GRE45**: OCR damage is light: "pregnany", "material" for "maternal" (p. 4),
  "caput succedenum", "hot only" (p. 18), "tire cerebral cortex" (p. 11), "(lO)"
  for (10), "Kliniscbe", "Ls]«" in the bibliography. "fœtus" is spelled "fetus"
  throughout. No quotation below is from a damaged run.
- **BAM17**: clean. PDF p. 5 is empty. Figures 1–3 (MRI frames) are not in the
  text layer; their legends are.
- **SPO13**: clean. The Figure is a flow chart whose arrows are lost in
  extraction; the legend text below it, which states the rules, is intact.
- Works named in these papers and not held: see Leads.

Check of quotations: each blockquote below was searched in the flat file named
for its id (`library/flat/trauma/greenacre-1945-…`, `…/fetal/benzaquen-1990-…`,
`…/anat/bamberg-2017-…`, `…/anat/spong-2013-…`) with `flatgrep.py`; all
quoted phrases returned at least one hit (§9).

## 3. Summary of the lineage (≤ 400 words)

**Greenacre 1945.** A psychoanalyst's review that asks questions — "to ask a
number of questions regarding the biological economy of birth" — and collects
physiological evidence for them. Where her 1941 paper (note 74) took *difficult
and abnormal* births as the producer of a predisposition to anxiety, this
paper is about *normal* birth ("whatever that is") and what it does for the
child: the head, "the tool of dilatation", takes a rhythmic pounding, the
cerebrum is stimulated ("a kind of cerebral massage", with Langworthy's finding
that sensory stimulation drives myelination), the whole skin and musculature is
"toned up", and the fetus's relaxed, "sleepy" narcissism is converted into
a propulsive neonatal drive. Birth "seems to organize the anxiety pattern":
the loose reflex defences of the fetus become, through birth, an organised
cardiorespiratory defence. New in 1945: the "sensory-motor balance" — the ratio
of stimulation to the capacity for motor discharge — as the determinant of
a tension level "determined, in some measure, by the birth experience"; and a
more open attitude to fetal consciousness ("I, myself, incline somewhat to
this point of view"). Evidence: Preyer 1885, Hooker 1939, Windle 1940,
Langworthy 1933, newborn studies to 1943; plus her own analytic
reconstructions of birth from adult dreams and headaches (reported, not shown).
All clinical material is deferred to papers not in this one.

**Benzaquen et al. 1990.** Ten women in labour; a hydrophone through the
cervix to the level of the fetal neck. Intrauterine sound: mostly low-frequency
(< 100 Hz, ≈ 97 dB at 12.5 Hz falling to 59 dB at 100 Hz, 43 dB at 1 kHz); the
mother's heartbeat audible in 2 of 10 and then only between contractions;
her voice 20 dB above the background.

**Bamberg et al. 2017.** One birth (the same as Bamberg 2012, note 28), a cine
MRI whose frames give three measurements of the head: FOD 10.3 → 10.8 → 11.2 cm,
vertex-to-skull-base 6.4 → 5.6 cm.

**Spong 2013.** A two-page JAMA viewpoint reporting the 17 Dec 2012 workshop:
"term" (37+0 to 41+6) split into early term, full term (39+0–40+6), late term
(41+0–41+6); post-term stays at ≥ 42 weeks; first-trimester ultrasound dating.

Seams: GRE45 relays 1885–1943 laboratory and nursery findings and builds on
them an inference about *organisation* that she says she cannot test. BEN90 is a
measurement in the labouring, ruptured uterus; it says nothing about intact
pregnancy. BAM17 is a case series of n = 1 with no time axis. SPO13 is a
consensus statement with relayed data.

## 4. Moments

### `fet.third-trimester`, `birth.onset` — the fetus "at ease", and why it is quiet (GRE45)

- **What she says.** In a relatively good pregnancy the fetus "appears to live
  a life of comparative ease, relaxation and passivity", fed "in an effortless
  fashion through the blood stream"; its growth rate "will never again be
  approximated" (pdf p. 7, printed 36). Her reason for the fetal quiet is that
  neuromotor function precedes neurosensory function "even slightly", so
  "incoming stimuli would be effectively discharged without any degree of
  tension being established under ordinary conditions" (p. 9, printed 38); she
  then quotes Windle's "lack of adequate stimulation and high thresholds in the
  fetal central nervous system" as the same point "stated in another way". The
  two are separate. The motor-before-sensory order is in Windle, but as the
  order in which tracts are built in the embryo (cat; "8th week in man"), not as
  a lasting ratio in the fetus; the consequence for tension is Greenacre's own.
  Windle's reason for the quiet is on the input side, little stimulation and
  high thresholds, from cat and guinea-pig evidence (WIN40 pdf pp. 179, 183–184
  [161, 165–166]; note 83). Her quotation of Windle has the page right (165)
  and three small wording slips: "quiescences", "all of the activities", "The
  reasons seem to be twofold" for Windle's "quiescence", "all the activities",
  "The reason seems to be at least twofold" (note 83). `morphological`,
  `reported` (Preyer 1885, Hooker 1939, Windle 1940, via her) for the order and
  the quiet; `inferred` (hers) for the tension.
- **Pain endings and reflexes.** Her sentence that the endings "which will later
  serve as receptors of pain, are the most primitive of all sensory nerve
  endings" (p. 9) is not Windle's: he has primitive free endings first and says
  nothing shows "that some subserve pain and others touch" (WIN40 pdf p. 203 [185];
  note 83). Her ref. 23, p. 141, is Windle's statement of the two schools
  (reflexes by individuation from a "total pattern", or simple reflexes from the
  start); she reports both as standing, where Windle concludes for simple
  reflexes (WIN40 pdf p. 171 [153]; note 83).

> the fetus appears to live a life of comparative ease, relaxation and passivity

— GRE45, pdf p. 7 [36]; `morphological`, `reported`

- **Stimulus does reach the fetus.** "That considerable stimulation may reach the
  fetus both from the outside and through unfavorable metabolic changes in the
  mother is definitely established" (p. 7); footnote 10 (p. 18) names "metabolic
  products received from the mother" as able to produce "fetal distress" — "a
  normal pregnancy they would presumably be minimal". No figures.
  `morphological`, `claimed`.
- **Fetal consciousness.** "It is not clearly known whether there is any sort of
  forerunner of consciousness in utero … All we can say is that it is not
  absolutely impossible" (p. 13, printed 42); she inclines to think there is
  one, "not so much from these observations on the fetus … but rather from
  observations on the newborn … and especially from certain observations on
  psychoanalytic patients." This is **more open** than GRE41, which called the
  fetal reaction "devoid of psychic content" (note 74 §5.4). Her "rudimentary
  consciousness" leans on Langworthy's and "Windle's formulations" of a dormant
  sensory-motor area (pdf p. 14); Windle himself disclaims conscious awareness
  and holds that the fetus "experiences no sensation whatsoever" (WIN40 pdf pp. 201,
  203 [183, 185]; note 83). `psychological`, `claimed`.
- **The cortex as a store.** Preyer's passage, quoted at length (p. 8, printed
  37): the first movements "give rise to sensations, memory patterns of which
  remain in the cortex"; Greenacre grants that the cortex may be "a passive
  repository" though at birth behaviour seems to be subcortical (p. 8).
  `morphological`, `contested` (she says the functional relation of cortex to
  fetal experience "remains as yet unclear").
- **Her limit on others.** Recent psychoanalytic writing on intrauterine
  psychology "may contain a nucleus of good observation" but the specific
  interpretations are "fantasies of patient and author"; they "make it appear as
  though the fetus lived a full and thoughtful life" (pp. 12–13, printed 41–42).
  Rank's theory is called "visionary", after which "the subject was dropped"
  (p. 12). Quoted next.

> make it appear as though the fetus lived a full and thoughtful life. The effect then is slightly wild and unconvincing.

— GRE45, pdf p. 13 [42]; `psychological`, `claimed`

### `birth.stage1`, `birth.stage2` — what labour does to the child, on Greenacre's account (GRE45)

- **The head leads.** In "approximately 96%" of births the child comes head first
  (citing DeLee & Greenhill 1943; footnote 8: cephalic 96–97%, vertex 94,
  breech 3–4%, transverse < ½%). The head is "the tool of dilatation of the
  cervix" and "is given a rhythmic pounding by the periodic uterine
  contractions"; the bag of waters protects it in the first stage, "but even this
  protection is generally lost when the head is actually passing through the
  birth canal" (pp. 4, 13; printed 33, 42). Evidence of the pressure: caput
  succedaneum and moulding (p. 4); "blood is found in the cerebrospinal fluid of
  the newborn in a surprising number of instances" even when no clinical evidence
  of damage is detectable (pp. 4–5, from Ford 1927, Nevinny 1936). `morphological`, `reported`.
- **Why head first.** "A natural advantage … to get its nose out quickly and its
  respiration stimulated"; she adds that breech has "a high degree of pathology
  (injuries to the neck, disorders of breathing …)" from a personal
  communication of Dr Milton J. E. Senn, "has not been carefully studied" (p. 4; fn 8,
  p. 13). `morphological`, `reported`.
- **The question she asks.** If the cerebrum were destroyed by ordinary birth,
  "it would negate the development of that organ"; so "whether ordinary
  uncomplicated birth even with its considerable degree of trauma to the infant
  is not of some advantage, whether in some way this particular workout, rough
  as it is, serves as a good introduction to life, a bridge between the greater
  protected dependence of intra-uterine life and the incipient increasing
  extramural independence" (p. 5, printed 34). The paper's argument is the
  answer yes. `psychological`, `claimed`.
- **Cerebral stimulation.** "Commonly there is an especially strong stimulation
  of the head … a kind of cerebral massage. Under good conditions this acts as a
  marked stimulation to the nervous system, but especially to the cortex", and
  "according to Langworthy's work" starts myelination "and a preparation for
  the development of cortical control which will begin to be apparent in a few
  weeks' time" (p. 18, printed 47). Langworthy (1933): sensory tracts myelinate
  when stimulated; a premature infant's myelination "exceeds that of an infant
  born at term of the same age, if age be considered from the time of
  conception"; preventing eye opening "delays the process of medullation in the
  corresponding optic tract" (pp. 11–12). `morphological`, `reported`
  (Langworthy's findings are measured, in 1933; Greenacre's step from them to
  stimulation during birth is `inferred`: she says herself it "is not quite
  clear" whether Langworthy means during or soon after birth, p. 11).

> especially even a kind of cerebral massage

— GRE45, pdf p. 18 [47] (the clause before it is OCR-damaged, "hot only"; the quoted run is intact); `psychological`, `inferred`

- **The child during labour: a narcotised experience.** Whatever the fetal
  psyche, "the fetal head is generally subjected to extreme pressure, sufficient
  to mold it and sometimes to produce hemorrhage, and … too quick birth
  (precipitate or Caesarian) is also associated with increased tendency to
  cerebral hemorrhage"; therefore birth is "in most instances, and perhaps
  always, a self-narcotizing or anaesthetizing experience to the infant", "something akin
  to a … pressure-concussion", with a threshold early in labour
  "at which that rudimentary preconsciousness would be lost" (pp. 13–14,
  printed 42–43). `psychological`, `claimed`, resting on `reported` data
  (hemorrhage in precipitate and caesarean births). This is the only place
  caesarean birth occurs in the paper — as a haemorrhage risk; GRE45 says nothing
  of what a caesarean child lacks of labour.

> the process of birth would be in most instances, and perhaps always, a self-narcotizing or anaesthetizing experience to the infant

— GRE45, pdf p. 13 [42]; `psychological`, `claimed`

- **Pain and the mother.** The paper separates the mother's pain from the
  child's: "the pain of the mother may be in part the penalty for the large
  cerebral development of our species" (p. 4, printed 33). On the mother's side
  it relays, without evidence, that "Psychoanalysts (5, 6) have been impressed
  especially by the importance of unconscious attitudes of unwillingness and
  apprehension as contributors to the maternal pain of labor" (p. 4; Menninger
  1942, Jones 1942), and says that DeLee and Greenhill "consider that human
  birth is always painful and cannot be considered a normal physiological
  process for the mother". Recorded as the source's relay; `psychological`,
  `claimed`.
- **Numbers.** None of her own. "Approximately 96%" head first; Stirnimann
  (1939): 50–100 babies react to warmth from 10 minutes after birth; Wagner
  (1939): 40 newborns' sleep, from 8 hours to 10 days; Sherman & Sherman
  (1925): first pinprick response only after "the 76th hour" (p. 10). All
  `reported`, 1925–1939, old and small.
- **Visual cues / tempo.** "Pounding" of the head by "periodic" contractions;
  the head "massaged"; "extreme pressure" moulding the skull; "a blackout, an
  apparent almost complete interruption in the life of the organism" (p. 17).

### `birth.emergence`, `post.cord` — chiasma or hiatus: the transformation of the fetus into the infant (GRE45)

- **Rebirth.** "Is birth a chiasma, or is it a hiatus-a kind of blackout, very
  closely resembling death?" She answers both: "it probably does involve
  something of a blackout … but one through which a new arrangement of
  organismic energy is effected. Perhaps the idea of birth as a rebirth is not
  so fantastic after all" (p. 17, printed 46). `psychological`, `claimed`.
- **Why the question is rarely asked.** "It is striking how little attention
  has been paid to the effect of this process on the development of the organism
  itself." Students of the fetus stop at birth and "start afresh" with the
  infant; "perhaps birth is inevitably too close to death in our feelings";
  "perhaps men have too much exclusion anxiety and women too much direct
  anxiety" (p. 11, printed 40). Her own explanation of a blind spot, recorded as
  such. `psychological`, `claimed`.

> Perhaps birth is inevitably too close to death in our feelings

— GRE45, pdf p. 11 [40]; `psychological`, `claimed`

- **What the newborn is like.** She collects: relative insensibility to
  cutaneous stimuli in the first days (McGraw: "this period of hypaesthesia is
  brief; by the end of the first week or ten days most infants respond",
  p. 10); "quasi-dormant" and "unstable" (Gesell); sleeping most of the first day
  or two, hunger crying generally from the second day (C. Bühler); "recovery"
  "around the second or third day" for a newborn "who has not been subjected to
  especially severe traumas of birth" (p. 14); EEG rhythms over the
  sensory-motor area in sleep (Smith 1938). She argues that "practically all of
  these investigators ignore the possible effect of birth in producing this
  change" — apparent insensibility as "sensory fatigue" after birth (p. 11).
  `morphological`, `reported` (all second-hand).
- **Cold.** Bak (1939) is cited for the baby's "too sudden cooling or near" freezing
  "immediately after delivery" as a determinant of the skin's
  libidinal cathexis in schizophrenia; Jones, "Cold, Disease and Birth" (p. 19,
  printed 48). `psychological`, `claimed`. One of the few places where she
  names a feature of the delivery room as acting on the child.

### Birth as the organiser of anxiety — what 1945 adds to 1941 (GRE45)

- **Precise statement.** Anxiety proper cannot exist "until there is some
  dawning ego sense"; "the forerunner of anxiety exists in a condition of
  irritable responsiveness of the organism, at first appearing in a number of
  loosely organized reflex responses" (p. 5, printed 34). Birth "continues to be
  the period of organization and patterning of the somatic components of the …
  anxiety response which have previously consisted of loosely constellated and
  relatively superficial defense movements" (the page turns inside the sentence); it "marks also the time of the more
  definite participation of the respiratory and cardiovascular systems" (pp. 5–6,
  printed 34–35). The word "preanxiety" **does not occur** in GRE45 (0 hits in
  the flat file); it is GRE41's term (note 74 §5.4). `psychological`, `claimed`.

> the forerunner of anxiety exists in a condition of irritable responsiveness of the organism, at first appearing in a number of loosely organized reflex responses

— GRE45, pdf p. 5 [34]; `psychological`, `claimed`

> Birth seems to organize the anxiety pattern, setting in motion the genetically determined elements fused with those individually determined ones resulting from the special or unique birth experiences of the given infant.

— GRE45, pdf p. 15 [44]; `psychological`, `claimed`

- **Freud, restated.** Freud made birth "a prototype of the anxiety reaction"
  but inherited, "through the assimilation into the constitutional makeup
  (i.e., genetically) of all the births of the ancestors", and "tended to
  discard the possibility that the individual birth was of any great importance"
  (p. 5). Her disagreement: "there is little evidence that birth has changed in
  such a way as to have become less important" (p. 5). Rank is mentioned once
  (p. 12) and not argued with.
- **The new element: sensory-motor balance (p. 6, printed 35).** "A general
  condition, omitted in my earlier paper": "the degree of tension existent,
  dependent on the sensory-motor balance, i.e., the ratio between the sensory
  stimulation and the capacity (development and opportunity) to effect some sort
  of motor discharge." A chronic disproportion "may conceivably be incorporated
  into the working balance of the individual"; and "there is, however, in each
  individual a unique primary organization and level of tension that is
  determined, in some measure, by the birth experience". Birth is "a sudden
  increase in the total sensory stimulation in the setting of limited
  opportunity for motor response, probably proceeding to some degree of sensory
  fatigue" (p. 18, printed 47) — the tension that converts "the relaxed,
  relatively sleepy narcissistic state of the fetus" into "a beginning propulsive
  psychic drive". `psychological`, `claimed`.

> Birth itself is an enormous experience, with a sudden increase in the total sensory stimulation in the setting of limited opportunity for motor response, probably proceeding to some degree of sensory fatigue.

— GRE45, pdf p. 18 [47]; `psychological`, `claimed`

- **What it is for ("economy").** The title question: "In what way does the
  process of birth subserve the new individual, and through him the race?"
  (p. 2). Answer in the summary: "the general effect of birth is, by its enormous sensory stimulation, to
  organize and convert the fetal narcissism", producing "a propulsive
  narcissistic drive over and above the type of more relaxed fetal maturation
  process"; "birth stimulates the cerebrum to a degree promoting its
  development so that it may soon begin to take effective control of body
  affairs"; it "contributes to the organization of the anxiety pattern, thereby
  increasing the defense of the infant", and "leaves unique individual traces"
  (p. 20, printed 49). The anxiety pattern is "a protection against danger"; the
  narcissism "an instrument of positive attack, a propulsive aggressive drive"
  (p. 16). `psychological`, `claimed`.

> birth stimulates the cerebrum to a degree promoting its development so that it may soon begin to take effective control of body affairs

— GRE45, pdf p. 20 [49]; `psychological`, `claimed`

- **What it means later (the imprint claim).** Anxiety "always represents the
  genetic constitutional elements fused with birth experiences and further
  mediated through and increased by the traumata of the early years" (p. 15,
  printed 44), with individual forms: skin ("creepy sensations"), weak legs,
  headache, diarrhoea. Specifics: *a dry labour* "produces … a subsequent
  increase in skin erotization" and "seems the earliest determinant" of "a
  body-phallus identification", and the skin's investment "never disappears"
  (p. 19, printed 48); *head sensations* in severe anxiety, "most easily
  studied in schizophrenic patients", "may often be correlated quite
  definitely with the form of birth experience" (p. 19). `psychological`,
  `reported` — her own analytic reconstructions; "in the few cases in which it
  has been possible to check against objective birth records … my
  reconstructions have sometimes proved rather surprisingly correct" (p. 19). No
  case, no count, no records shown: `claimed` for the correlation. She says
  twice that the detail is "a subject that requires a detailed presentation in
  order to be in the least convincing" and defers it (p. 19; fn 5, p. 9).

> in the few cases in which it has been possible to check against objective birth records, subsequently obtained, my reconstructions have sometimes proved rather surprisingly correct

— GRE45, pdf p. 19 [48]; `psychological`, `reported`

- **Memory trace.** The paper "obviously makes use of the concept of memory
  traces … organic memories determined by experiences from the very beginning"
  (p. 20); the antenatal, natal and neonatal experiences "have very slight or no
  true (differentiated) psychological content at the time of their occurrence,
  but do none the less leave some individual and unique somatic memory traces
  which amalgamate with later experiences" (p. 6). Ferenczi (1932) is cited for
  "organophysical mimes of the individual" (p. 20). Traces "are generally
  amalgamated with and often almost concealed by the effects of later events"
  (p. 20). `psychological`, `claimed`.
- **What helps.** Not discussed as help; the paper's resource is the positive
  side of a normal birth: "under normal good birth conditions there is
  sufficient cerebral stimulation to make for good functioning, but not enough to
  make a vulnerable focus for the later castration anxiety" (p. 18). The
  condition she names for the benefit is the *degree*: "under too severe birth
  conditions … the stimulation proceeds to a stage of destruction and gross
  damage" (p. 18). `psychological`, `claimed`. No measure of "too severe".

### `fet.hearing` and `birth.stage1` — the sound in the uterus during labour (BEN90)

- **Who and how.** 10 women, 37–42 weeks (mean 39.7 ± 0.5 SEM), singleton, vertex;
  5 primigravid; 6 under epidural, 4 unmedicated; medical indication for internal
  monitoring: oxytocin stimulation 3, meconium 2, pregnancy-induced
  hypertension 2, previous caesarean 2, postdates (> 42 weeks) 1 (Tables I–II,
  pdf pp. 1–2, printed 484–485). Studied in the active phase (> 3 cm; range 3–8),
  **after rupture of the membranes**, recumbent with a slight left tilt. Outcomes:
  birth weight 3538 ± 135 g (3025–3910), 5-min Apgar 8.9 ± 0.1 (7–10), umbilical
  artery pH 7.29 ± 0.01 (n = 9). `empirical-psych`, `measured`.
- **Instrument and place.** A custom miniature hydrophone (Sparton of Canada;
  19.1 mm long, 9.5 mm diameter), on a No. 16 polyvinyl nasogastric tube, inserted
  transcervically "to the level of the fetal neck" under ultrasonographic
  guidance (Toshiba SAL-30A, 3.5 MHz): placed anterior to the fetal head in 8
  women, "slightly lateral" in 2; in all "above the fetal head at the level of
  the fetal neck" and "in a pocket of amniotic fluid" (p. 2, printed 485).
  Position confirmed by seeing the stainless-steel body and the turbulence of a
  rapid water infusion. Flat response 400 Hz–20 kHz (± 2 dB); below 400 Hz
  sensitivity falls (5 dB at 300 Hz, 8 at 200, 13 at 100, 23 at 10) and the
  levels "were corrected by means of specific sensitivity curves". Noise floor
  30 dB from 200 Hz to 15 kHz, rising to 33 dB at 100 Hz and 55 dB at 10 Hz.
  Calibrated with 94 and 114 dB electronic tones at 1 kHz. FFT: Hanning window,
  1 kHz bandwidth, 1024 points, sampling 2.56 kHz; levels in 12.5 Hz steps from
  12.5 to 1000 Hz. Reference 20 µPa (printed "2 × 10⁻⁵ N/m²"). `measured`.
  **Nothing above 1 kHz was analysed.**
- **Protocol.** Each woman's spectrum = mean of three contraction peaks and three
  relaxations (20 spectra averaged per baseline); then she said "99" during
  relaxation (two spectra). Ambient room level at 1 cm from the abdomen: 55.9 ±
  1.6 dBA (49–64); abdominal wall thickness 3.1 ± 0.2 cm (2.3–4.5). Headphones
  were used to listen live. `measured`.
- **The measured spectrum (8 women with no audible vascular sound, relaxed).**
  Mean 97.4 ± 1.8 dB at 12.5 Hz, 59.2 ± 2.5 dB at 100 Hz, 48.4 ± 1.3 dB at
  500 Hz, 43.3 ± 0.4 dB at 1000 Hz (ANOVA p < 0.001; p. 3, printed 486). **No
  significant difference between uterine contraction and relaxation at any
  frequency** (Fig. 2), none by parity (5 v 5), by placenta anterior (4) v
  elsewhere (6), or epidural (6) v none (4) (p. 4, printed 487). `measured`.
- **Heartbeat / vascular noise.** Audible "in only two out of 10 patients during
  uterine relaxation", gone during contraction; where audible it was 19 dB above
  the others at 100 Hz (78 v 59 dB), 2 dB at 650 Hz, no difference below 100 Hz
  or above 650 Hz (p. 3). The authors read the disappearance as "the
  hydrophone … sensing blood flow in the uteroplacental circulation, which is
  known to decrease during uterine contractions" (p. 6, printed 489; ref. 10,
  Fleischer 1987). `measured` (the levels), `inferred` (the origin).
- **What it says about the old picture.** Earlier human work used a microphone in
  a rubber sleeve inside the vagina, inside the cervix, or posteriorly close to
  the maternal aorta — "well vascularized" regions that "could have contributed
  to the assumption" that the uterus is loud with vascular pulsation (p. 6).
  They cite Walker 1971 (as high as 95 dB, ref. 1), Querleu 1988, Salk 1962 as the view that
  "maternal heart sounds in humans dominate the intrauterine sound environment
  and could contribute to fetal imprinting" (pp. 4–5, printed 487–488). `reported`.
- **The low-frequency bed.** They conclude it "was not due to maternal blood
  vessels, digestive system, or vocalization" and probably not to room noise (room
  level at those frequencies "consistently below"), noting that the same
  component "has also been measured after death of pregnant ewes" (Gerhardt et al.
  1990) (p. 6). The origin is **left open**; `inferred`.
- **Bowel and voice.** Bowel sounds in 3 women: "low-pitched rumbling" and "high-pitched," "tinkling", 40–60 dB above 200 Hz. Maternal voice ("99"), recorded in
  all 10: peak 70–75 dB at 200–250 Hz, "approximately 20 dB above the
  intrauterine background noise at those frequencies"; "slightly muffled but
  clearly audible" (p. 4, printed 487). `measured`.

> The term 99, as pronounced by the mother, was slightly muffled but clearly audible above the background noise.

— BEN90, pdf p. 4 [487]; `empirical-psych`, `measured`

> Maternal bowel sounds and maternal vocalization were well above the intrauterine background noise.

— BEN90, pdf p. 1 [484]; `empirical-psych`, `measured`

> suggesting that the hydrophone was sensing blood flow in the uteroplacental circulation

— BEN90, pdf p. 6 [489]; `empirical-psych`, `inferred`

- **What it means for the child (the authors' speculation).** "Our data suggested
  that it is possible to speculate that this early … responsiveness to mother's
  voice may be based on prenatal experience" (pp. 6–7; after Fifer & Moon 1989,
  newborns suck more for the mother's voice). And, because of "relative
  quietness", the fetal acoustic environment "could be altered significantly
  during vibratory acoustic stimulation" — the purpose of the study; "it remains
  to be determined to which sound intensity and frequencies the human fetus is
  exposed during such stimulation" (p. 7, printed 490). `empirical-psych`,
  `claimed`.

> responsiveness to mother's voice may be based on prenatal experience

— BEN90, pdf p. 7 [490]; `empirical-psych`, `claimed`

- **Limits.** All in labour, after membranes broke, 3–8 cm dilated, 6 of 10 under
  epidural; a hydrophone in fluid is not the fetal ear (no head-bone conduction,
  no middle-ear fluid); n = 10; nothing above 1 kHz (speech consonants and most of
  a voice's overtones lie above); the biggest numbers (97 dB at 12.5 Hz) are in
  the corrected range where the sensitivity loss is 20 dB and the noise floor is
  ~55 dB (arithmetic from the stated calibration). Sound before term and in an
  intact sac: not measured (confirms note 32 §8).
- **Visual cues / tempo.** Low rumble as a bed (dominant < 100 Hz); a quiet
  field above 100 Hz at 40–60 dB; the mother's voice rising out of it at
  200–250 Hz "slightly muffled"; bowel sounds as rumble and tinkle; the heartbeat
  appearing between contractions only in two women and fading under a
  contraction.

### `birth.stage2` — what the head does under the pubic bone, in one case (BAM17)

- **What was measured.** One birth: a 24-year-old gravida 2 para 2, 37 5/7 weeks,
  admitted with regular contractions and 5 cm dilatation, epidural analgesia,
  transferred to a 1.0 T open MRI (Philips Panorama), supine, legs "slightly
  abduced and supported by padding"; second stage "about 15 min"; delivered
  "without complications": boy 2585 g, 47 cm, head circumference 33.5 cm, Apgar
  9/9/10, umbilical vein pH 7.32 (p. 2–3, printed 306–307). "We performed eight
  MRI studies (504 images) over a period of 45 min" (p. 3). Real-time cine "from
  the nearly midline sagittal plane", interactive single-shot TSE: TR 1600 ms,
  TE 150 ms, flip 90°, **one slice of 6 mm**, voxel 1.4 × 1.5 mm, FOV 380 × 285 mm
  (p. 2). Analysis: OsiriX, frame-by-frame, "maximal anterior-posterior bony
  skull length as surrogate measurement for the frontooccipital diameter (FOD)"
  and, perpendicular to it, "the distance from the vertex to the middle of fetal
  skull base" (p. 2). `morphological`, `measured`.
- **Same case as note 28.** The mother (24, G2P2, 37 5/7), the sequence
  parameters (TR 1600 / TE 150, 6 mm, 1.4 × 1.5), the eight studies / 45 min and
  the baby (2585 g, Apgar 9/9/10, pH 7.32) are those of Bamberg 2012 (note 28
  §2); BAM17 says so: "We used an open MRI scanner to capture images of a human
  delivery. The purpose of the secondary analysis of the acquired data was to
  quantify the fetal head deformation during extension" (p. 1), and calls itself
  "a single-case observational study" with "one patient" (pp. 1, 3). Not a second
  birth.
- **Results (the whole of them).**

| frame | what the legend says | FOD (cm) | vertex → skull base (cm) |
| --- | --- | --- | --- |
| Fig. 1 | before the expulsion phase, "without pushing and contractions"; station midpelvis; membranes intact | 10.3 | text: "reduced from 6.4 cm to 5.6 cm"; which frame carries which value is not stated |
| Fig. 2 | "during contraction and pushing"; membranes still intact | 10.8 | not given |
| Fig. 3 | "during crowning" | 11.2 | (5.6 at "expulsion", frame not named) |

  Change: FOD +0.9 cm (+8.7 %, my arithmetic from 10.3 → 11.2); vertex → base −0.8
  cm (−12.5 %, my arithmetic). Time of each frame: **not given.** Frame rate:
  **not given** (a single-slice TR of 1600 ms allows at most about one image per
  1.6 s, `inferred`; 504 images in 45 min over eight studies, static series
  included, is a mean of one per 5.4 s and not a frame rate). `measured`, n = 1.

> To our knowledge, this is the first time fetal head configuration during extension has been clearly visualized and quantified.

— BAM17, pdf p. 3 [307]; `morphological`, `claimed`

> We conducted a single-case observational study.

— BAM17, pdf p. 1 [305]; `morphological`, `measured`

- **Is it a measured sequence of descent and rotation over time? No.** It is
  three diameters at three stills, none with a time stamp, none for descent,
  flexion, internal or external rotation or restitution. The rotation of the head
  around the symphysis, named in the aim as a given ("the fetal head must rotate
  around the maternal symphysis pubis"), is **not measured here**: it is repeated
  from the 2012 paper — extension "started as soon as the occiput came into close
  contact with the inferior margin of the symphysis pubis … extension occurred
  simultaneously with the fetal head gliding downward … the
  birth canal curved upward to form a 90° angle and the fetal head was delivered
  by extension and rotation around the symphysis pubis" (p. 3, printed 307, as
  "previously published"; ref. 16). No angle, no distance, no time. The WANTED
  entry "a measured sequence of the cardinal movements" is not satisfied by it
  (notes 24 §13, 28 §3).
- **Moulding.** Elongation of the skull along the occipito-frontal axis (+ 0.9 cm)
  and shortening of the vertex-to-base distance (− 0.8 cm) between a midpelvic
  stage under intact membranes and crowning. The authors set it beside Lapeer &
  Prager 2001 (finite-element model, first stage: FOD +1.5–1.8 cm, "double" the
  elongation seen here) and Sorbe & Dahlgren 1983 (photographs of 319 newborns
  directly after birth and at 3 days: suboccipitobregmatic, orbitovertical and
  maxillovertical diameters changed; their FOD showed no significant change
  after birth) (p. 3). The bony measures differ from the skin-on photographic
  ones, so the two are "not truly comparable" (authors). `morphological`.
- **Contradiction inside the paper.** Methods: "In the late second stage as the
  fetal head extended and the perineum distended, cinematic MRI acquisition was
  stopped to avoid exposing the infant to MRI noise" (p. 2). Results: FOD 11.2 cm
  "at crowning" (Fig. 3). The paper does not say how a crowning frame exists if
  imaging stopped at distension; plausibly the last frames before the stop are
  called crowning (`inferred`). The head's emergence, restitution and shoulders
  are not imaged, as in note 28.
- **Limits stated by the authors.** "Fetal head configuration during labor is a
  three-dimensional process and we only have analyzed two dimensions"; the study
  "they are based on the evaluation of one patient"; the FOD is a surrogate from one
  6-mm slice (p. 3). Also: a head that rotates moves out of a fixed
  midsagittal plane, so the "maximal" length measured need not be the same
  anatomical diameter in the three frames (`inferred`; the authors do not
  discuss it). Epidural, supine position (not how most women birth), a 2585 g
  baby at 37 5/7: a small baby; early term in Spong's terms (SPO13, below).
- **Why it matters here.** The first stage of the head's shape under *intact
  membranes* (10.8 cm at Fig. 2) is on the page: the sac is not yet the
  obstacle. For GRE45's "rhythmic pounding", this is the only picture in the
  corpus with a measured length, in one body.

> This observation reveals a new way to study the mechanics of birth, although they are based on the evaluation of one patient.

— BAM17, pdf p. 3 [307]; `morphological`, `claimed`

- **Visual cues.** Long oval of the head, widening along the front-back axis as it
  presses up under the pubic bone; the crown flattened; the canal "curved upward
  … 90°" ahead of the head; membranes visible as an intact bag in the first two
  frames. Pictures not seen.

### `birth.onset` — what "term" means (SPO13)

- **The definition before.** "A term birth is defined as a delivery that occurs
  neither preterm nor postterm"; preterm "prior to 37 weeks following the onset
  of the last menstrual period", postterm "after 42 weeks"; so term "between 37
  and 42 weeks"; the ICD gives "37 weeks 0 days and 41 weeks 6 days" (pp. 1,
  printed 2445; refs 1, 2). In 2005 an NICHD workshop renamed 34+0 to 36+6 from
  "near term" to "late preterm", because those infants have morbidity and
  mortality "similar to those of preterm infants" (ref. 3, Raju 2006).
  `morphological`, `consensus`.
- **The categories recommended** (17 Dec 2012 workshop, Bethesda; sponsors NICHD,
  ACOG, AAP, SMFM, March of Dimes, WHO) (p. 2, printed 2446). All weeks counted
  from the last menstrual period or its ultrasound equivalent:

| label | weeks + days | source in SPO13 |
| --- | --- | --- |
| late preterm | 34 0/7 – 36 6/7 | text, 2005 NICHD renaming (p. 1) |
| **early term** | 37 0/7 – 38 6/7 | recommendation (p. 2) |
| **full term** | 39 0/7 – 40 6/7 | recommendation (p. 2) |
| **late term** | 41 0/7 – 41 6/7 | recommendation (p. 2) |
| postterm | "after 42 weeks" (classical definition, p. 1); named as the fourth category "as described herein" (p. 2) but **no interval is printed in the new scheme** | text |

- **Rationale.** (a) the "emphasis on reducing preterm birth, and the
  increase in scheduled deliveries, has created confusion"; (b) adverse outcome
  rates "are not the same across the 6-week gestational age range" (37+0 to
  41+6 is 5 weeks, so "6-week" is the paper's loose count; ACOG 579 says 5-week);
  the frequency is "U-shaped, with the nadir around 39 weeks 0 days through 40
  weeks 6 days" (p. 1); (c) dating is now better: "the actual timing of
  conception, and consequently of gestational age, is more accurately determined
  than in the past" (ultrasound, home pregnancy and ovulation tests, assisted
  reproduction), so the broad definition "may not be as appropriate" (p. 1).
  `consensus`.
- **Data cited** (no tables; all relayed): (i) US vital statistics: fetal
  mortality risk higher at ≥ 42+0 than 38+0–41+6, and higher at 37+0–38+6 than at
  39+0–41+6 (ref. 5, MacDorman 2012, US 2006); infant mortality lowest at 39+0–41+0;
  (ii) newborn morbidity (respiratory distress syndrome, ventilator use, NICU
  admission) lowest at 39+0–40+6, higher at 37–38 and at 41–42 (ref. 6, Oshiro
  2009); (iii) WHO Multicountry Survey on Maternal and Newborn Health: mean
  gestational age at delivery 38.5–38.9 weeks across countries; at 37+0–38+6
  against 39+0–40+6, early neonatal death adjusted OR 1.21 (95 % CI 1.03–1.41) and
  fresh stillbirth OR 1.31 (1.09–1.58) — from a "written communication, April
  2013" of J. Vogel; ref. 7 is the survey *protocol*, so the numbers themselves
  have no printed source; (iv) ref. 4, Tita 2009, for "maternal and neonatal
  adverse outcome rates" (elective repeat caesarean). The global trends are
  "limited for mortality and not available for morbidity" (p. 1). `reported`.

> Recent data demonstrate that maternal and neonatal adverse outcome rates are not the same across the 6-week gestational age range that constitutes term.

— SPO13, pdf p. 1 [2445]; `empirical-psych`, `reported`

> the frequency of adverse outcomes is U-shaped, with the nadir around 39 weeks 0 days through 40 weeks 6 days' gestation

— SPO13, pdf p. 1 [2445]; `empirical-psych`, `reported`

- **What follows in practice.** "It is essential not to undertake nonmedically
  indicated delivery before reaching this date [39 weeks]"; but for 37+0–38+6
  where delivery is medically indicated or "the onset of labor or rupture of
  membranes is spontaneous, delivery in the early-term period is appropriate"
  (p. 2). The conclusion: "term" as a stand-alone designation "should be
  discouraged"; "precision in language used by clinicians and the public has the
  potential to influence timing of delivery and affect health outcomes for women
  and children" (p. 2). `consensus`.
- **Dating** (Figure and text, p. 2): ART pregnancy → ART dating. LMP known → LMP,
  unless a first-trimester scan (< 13 6/7, crown-rump length) differs by 6 days or
  more (agreement within 5 days confirms); a second-trimester scan (16–22 weeks,
  biometry: BPD, abdominal circumference, femur length) redates only if it
  differs by 11 days or more (within 10 days confirms); LMP unknown → ultrasound,
  preferably first trimester; "the pregnancy should not be redated based on a
  subsequent ultrasound". The workgroup judged mandated universal first-trimester
  scanning (recommended by the Institute of Medicine, 2007, ref. 8) "generally
  impractical"; with certain dates, wait until 18–20 weeks and combine with the
  anatomical survey. "Implicit in any definition … is the need for accurate
  dating, which would likely lead to a lower proportion of deliveries categorized
  as postterm or early term." `consensus`.

> Precision in language used by clinicians and the public has the potential to influence timing of delivery and affect health outcomes for women and children.

— SPO13, pdf p. 2 [2446]; `morphological`, `consensus`

- **What is not in it.** No history of the due date (Naegele, Boerhaave), no share
  of births on the day, no figure for the proportion early-term. The article is a
  *classification*; the categories are calendar bands on a dated pregnancy, not
  properties of the child (as in note 30 §5). Where the paper says "fetal
  maturation is a continuum" (p. 1) the bands are conventions laid across it.
- **Visual cues.** None.

## 5. Bearing on other notes

**GRE45** (`trauma/greenacre-1945-biological-economy-of-birth.txt`)

1. **Note 74, Greenacre 1941 and the "subsequent paper".** GRE45 is not the
   clinical paper that GRE41 announces. It cites only "Predisposition to
   Anxiety, Part I" (ref. 9, pdf p. 21) and itself defers clinical material
   (head sensations, fn. 5 p. 9, p. 19) and masochism (p. 15, p. 19) to papers
   still to come. Whether the 1941 "Part II" (not held; *Psychoanal Q* 10, by
   catalogue knowledge) is the announced clinical paper is unchecked.
2. **Notes 05 and 74, "pre-anxiety".** GRE45 never uses "preanxiety" or
   "pre-anxiety" (0 hits); it writes "the forerunner of anxiety" (pdf p. 5,
   printed 34). The term is GRE41's (note 74 §5 item 4).
3. **Note 74, Greenacre's position.** The 1941 line is not her whole position.
   In 1945 she (a) works on *normal* birth, not difficult birth: "This paper
   concerns itself with normal birth-whatever that is" (pdf p. 2); (b) adds the
   sensory-motor ratio as the source of a tension level (p. 6); (c) is more
   open on fetal consciousness than "devoid of psychic content" (pp. 13–14).
4. **Note 16, Winnicott's citation of Greenacre 1941, 1945.** The Freud story
   about a Caesarean infant is not in GRE45; the only "Caesarian" in the paper
   is a haemorrhage risk (pdf p. 13). Winnicott's "1945 summary" corresponds to
   the anxiety-organisation passages at GRE45 pp. 5–6 and 20; caesarean as a
   modifier of the anxiety pattern is not argued.
5. **Note 74, sound items (`fet.hearing`).** GRE45 contains no sound, no hearing
   and no water-as-conductor passage (0 hits "sound"; the one "water" is "bag of
   waters"); the 1941 items are not repeated in 1945.

**BEN90** (`fetal/benzaquen-1990-intrauterine-sound-labour.txt`)

6. **Notes 21, 27, 32, 73, intrauterine sound in labour.** The other primaries
   tracked are Querleu 1988, Richards 1992 and Gagnon 1992 (notes 32, 73).
7. **Note 32 §8, background level.** The abstract's statement (mostly
   low-frequency noise, < 100 Hz, 60 to 85 dB) is not what the results give.
   Results: mean 97.4 ± 1.8 dB at 12.5 Hz, 59.2 ± 2.5 at 100 Hz, 48.4 ± 1.3 at
   500 Hz, 43.3 ± 0.4 at 1000 Hz (pdf p. 3, printed 486; 8 women, relaxation).
   The abstract/Comment "40 dB above 500 Hz" is 43–48 dB in the results. The
   "85 dB at 12.5 Hz" in note 32's GAG92 row is GAG92's own figure, not
   BEN90's. Voice peaks 70–75 dB at 200–250 Hz, about 20 dB above the
   background (QUE88 gives 24–25 dB; WOO92 25 dB, note 32 §8). Analysed band
   12.5–1000 Hz only; hydrophone flat only from 400 Hz; n = 10, 6 with
   epidural; membranes ruptured; contraction v relaxation "no significant
   difference", so "contractions do not change the fetal sound field" is a
   BEN90 result, `measured`, n = 10. No cardiovascular noise audible in 8 of 10.
8. **Note 32, the sound layer.** The authors read the two audible cases, which
   lost their heartbeat during a contraction, as falling uteroplacental flow
   (p. 6); earlier human recordings (mic in the vagina, cervix, near the aorta)
   were placed in well-vascularised sites (p. 6) and may have given the "loud
   heartbeat" picture.
9. **Note 73, TEI16 heartbeat "25 dB above basal noise … dominating".** BEN90 is
   the primary on the other side, with the caveat that all are labour
   recordings after rupture; the authors' words: maternal cardiovascular sounds
   were "audible in only two out of 10 patients" (p. 6).

**BAM17** (`anat/bamberg-2017-fetal-head-mri-labour.txt`)

10. **Notes 21 §10, 24, 28, 71, Bamberg et al. 2016.** J Perinat Med 45(3)
    305–308, online 24 May 2016. It is the same single birth as Bamberg 2012
    (note 28), not a second case. It adds three head diameters (FOD 10.3 → 10.8
    → 11.2 cm; vertex-to-base 6.4 → 5.6 cm) and no time axis. The "cardinal
    movements" gap is open. Against note 21 §10's request for "absolute fetal
    head diameters … before and in labour": FOD 10.3 cm midpelvic under intact
    membranes, 11.2 cm at crowning, **one fetus, 37 5/7 weeks, 2585 g,
    epidural, supine**.
11. **Note 28, head shape / moulding.** BAM12 does not report it; BAM17 does for
    the same case, and adds the unexplained "crowning" frame (see §4).
12. **Note 44, the canal's 90° bend ("Bamberg 2012, stated, no method").** BAM17
    repeats the 90° sentence as "previously published" with no method either
    (p. 3).

**SPO13**

13. **Notes 30, 72, the term labels.** SPO13 agrees with ACO579's labels (note 30
    §5.3; note 72): early term 37 0/7–38 6/7, full term 39 0/7–40 6/7, late
    term 41 0/7–41 6/7 (SPO13 p. 2). (a) SPO13 prints **no interval for
    postterm** in the new scheme — "postterm after 42 weeks" is the classical
    definition quoted on p. 1; "≥ 42 0/7" is ACO579's Box 1. (b) It speaks of a
    "6-week" range for 37+0–41+6 (that is 5 weeks); ACO579's "5-week" is the
    arithmetic. (c) Meeting date: 17 December 2012, Bethesda. (d) The WHO
    figures (aOR 1.21 / 1.31) are cited to a written communication, April 2013;
    ref. 7 is the survey protocol. (e) Dating rules (±5 d / ±10 d; redate at
    ≥ 6 d / ≥ 11 d) match ACO700 (note 72) and SPO13's Figure.
14. **Note 72, term labels.** The reason for the labels is a U-shaped outcome
    curve, nadir 39+0–40+6.
15. **WANTED, Spong 2013.** SPO13 supplies the definition of term and its
    rationale; Naegele's and Boerhaave's own texts and "the share of births on
    the day" are not in it.

## 6. Design implications for the atlas

- **A birth chapter from the child's side (GRE45).** Greenacre is one of the few
  texts in the corpus that argues the *normal* labour as work that benefits the
  child — the head pushed on the cervix, the scalp and skin pressed, the body
  toned, the fetus's quiet turned into drive. For a hand-drawn or moving image:
  head first, the pressing rhythm of contractions, the "blackout" and then the
  waking within two or three days. Present it as her account (`psychological`,
  `claimed`), not as the finding of a measurement; the physiological items it
  rests on are from 1885–1943.
- **Do not draw the fetus thinking (GRE45).** Her own warning: representations in
  which the fetus "lived a full and thoughtful life" are "slightly wild and
  unconvincing" (p. 13). Her view of the fetal state is ease, relaxation and
  passivity, fed without effort.
- **Sound (BEN90).** For the labour passage of the sound layer: a low rumble as the
  bed, a quiet field above it, the mother's voice standing 20 dB out of it at
  200–250 Hz and slightly muffled, bowel sounds, and the heartbeat that is
  sometimes there between contractions and sometimes not heard at all. A
  contraction does not make the room louder (n = 10). Everything is from labour;
  state it where the sound layer is used for earlier weeks.
- **The moulding image (BAM17).** One body: the head lengthening by 0.9 cm along
  front–back and shortening 0.8 cm from crown to base; the sac intact at the
  first two frames. Use as one case, labelled so; it fixes no rate, no sequence.
- **Term (SPO13).** "Full term 39+0–40+6" is a calendar label with an outcome
  curve behind it. A chart of the last weeks can carry the four bands (early,
  full, late, post) as dated conventions, with the dating tolerance (±5 days
  with a first-trimester scan) shown as the width of the thing being drawn.
- **Responsibility.** Where GRE45 (via Menninger and Jones) says "unconscious
  attitudes of unwillingness and apprehension" add to the mother's pain in labour,
  and where Greenacre elsewhere names men's "exclusion anxiety" and women's
  "direct anxiety" as the reason birth is unstudied, these are *her claims*, not
  findings. The atlas's own reading is that the labour room, its staff, its
  temperature, its lights and its sounds, and the society that arranges them,
  carry the responsibility for the conditions the child meets — for example the
  cold at delivery that Bak and Jones raise (GRE45 p. 19).

## 7. Cautions

- GRE45 builds an argument about *organisation* (that birth patterns the anxiety
  response and the narcissism) on (a) nursery observations of the 1920s–30s with
  small numbers and no reference to the birth type (she says so, p. 11), and (b)
  adult analytic reconstructions she does not show. Treat the central claim as
  `claimed`. She states the case against herself: "the specific interpretations
  [of others] appear as fantasies of patient and author" — a standard she asks
  of others and does not meet in print here.
- GRE45's statement that normal birth is "a good introduction to life" is a
  hypothesis in question form ("The question then arises…", p. 5), not a result.
- GRE45 uses "monsters" for anencephalic infants (pp. 8, 9, 13) and "Caesarian"
  as the spelling; period language, quoted only where unavoidable.
- BEN90: **labour only**, ruptured membranes, internal monitoring, n = 10; the
  levels at 12.5–100 Hz are corrected values at the edge of the hydrophone's range;
  the abstract's "60–85 dB" disagrees with the results' 97.4 dB at 12.5 Hz (both
  printed).
- BAM17: one case; three stills; no timing; the aim's head that "must rotate" around the
  symphysis is a premise. Citing "the MRI shows moulding of 0.9 cm" without
  "in one early-term boy under epidural" generalises beyond the data.
- SPO13: classification, not measurement; the rates are relayed; "6-week" and
  the missing postterm interval are loose.

## 8. Leads (cited here, not held)

| pri. | author, title, year | why |
| --- | --- | --- |
| 2 | O. R. Langworthy, "Development of behavior patterns and myelinization of the nervous system in the human fetus and infant", *Contrib Embryol* 24 no. 139 (Carnegie, 1933) (ref. 35) | the myelination-by-stimulation finding on which her "cerebral massage" argument rests; probably free scan |
| 3 | W. Preyer, *Specielle Physiologie des Embryo* (1885), English "Embryonic motility and sensitivity", Monogr Soc Res Child Dev 1937 (ref. 11) | the memory-in-cortex passage and motility before sensitivity |
| 3 | D. Hooker, "Fetal behavior" 1939 (ref. 12); M. Minkowski 1928 (ref. 26) | earliest human reflex data she relays |
| 3 | F. Stirnimann 1939, W. Wagner 1939 (refs 37, 38) | newborn thermal and sleep studies |
| 3 | Greenacre, "The Predisposition to Anxiety, Part II", *Psychoanal Q* 10 (1941) | the clinical half of the 1941 paper (by catalogue knowledge; unchecked) |
| 3 | Greenacre, later birth and masochism papers (announced pp. 15, 19); Bak 1939 (ref. 43); E. Jones, "Cold, Disease and Birth" 1938 (ref. 44) | the delivery-room cold; skin cathexis |
| 2 | Gagnon, Benzaquen, Hunse 1992, *Obstet Gynecol*; Walker, Grimwade, Wood 1971, *AJOG* 109:91 (BEN90 ref. 1); Gerhardt, Abrams, Oliver 1990, *AJOG* 162:282 (ref. 9); Vince et al. 1982, 1985 (refs 3, 4) | labour sound, the 1971 "up to 95 dB" and the sheep data: all behind notes 27, 32, 73 |
| 3 | Fifer & Moon 1989, *Semin Perinatol* 13:430 (ref. 13) | the mother's-voice preference BEN90 links to prenatal sound |
| 2 | Sorbe & Dahlgren 1983; Lindgren 1960, 1977; Lapeer & Prager 2001 (BAM17 refs 5, 1, 7, 15) | head moulding: the photographic and finite-element sets |
| 3 | Bamberg et al. 2012 video clip (supplement of the *AJOG* paper) | the only moving record; the time axis BAM17 lacks |
| 2 | MacDorman 2012 NVSR 61(1); Oshiro 2009 (SPO13 refs 4–6; Tita 2009 NEJM is held, note 30) | the outcome curve behind "full term" |
| 3 | WHO Multicountry Survey on Maternal and Newborn Health, results paper (Vogel et al.) | the aOR 1.21 / 1.31 cited in SPO13 only by written communication |

## 9. Quotation check

The blockquotes of this note were extracted and each searched in the flat file
of its id (GRE45, BEN90, BAM17, SPO13). The in-line quoted phrases inside
bullets were checked the same way.
