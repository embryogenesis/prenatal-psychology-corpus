<!-- SPDX-License-Identifier: CC0-1.0 -->

# OCR-recovered sources: Janus (ed.) *Erscheinungsweisen*, Harms, Auhagen-Stephanos, two Renggli articles

Reading depth is stated per source; nothing here claims a
full read where the table says "sampled". Page locators are OCR-file pages
(1 + form feeds); for H1, K1 and A1 printed page = file page − 2.

## Sources read

| id | author, title, year | file (under `library/`) | size | read how |
| --- | --- | --- | --- | --- |
| J1 | Janus, L. (Hrsg.), *Erscheinungsweise pränatalen und perinatalen Erlebens in den psychotherapeutischen Settings*, Textstudio Gross 1991 (title page and Vorwort, as printed; the cover wording in the task is "Erscheinungsweisen") — part 1 of 3 | `extracted/janus/de-Erscheinungsweisen_T1_OCR.txt` | 60 kB, 28 pp | front matter, Teichert and Veldman: full for Teichert, Veldman read p.15–28 by pages and keyword (p.18–27 core) |
| J2 | same — part 2 | `…_T2_OCR.txt` | 327 kB, 167 pp | per chapter: first page, keyword sentences (moment terms, therapist response, evidence terms), selected pages in full (Eichenberger p.1–5, Pesso p.133–134 and 140–143) |
| J3 | same — part 3 | `…_T3_OCR.txt` | 344 kB, 152 pp | per chapter: first page and keyword sentences; Janus p.55–61, Vogel p.81–88, Lamby p.95–103, Braasch p.109–113 in larger part |
| H1 | Harms, Th., *Emotionelle Erste Hilfe*, Psychosozial-Verlag 2016 (rev. ed. of Leutner 2008) | `extracted/womb/harms-emotionelle-erste-hilfe_OCR.txt` | 558 kB, 277 pp | sampled: p.67–69, 73–78, 122–125, 135–137, 148–154, 192–196, 201–204, 228–231, 236–244; headings elsewhere |
| K1 | Harms, Th. (Hg.), *Körperpsychotherapie mit Säuglingen und Eltern*, Psychosozial-Verlag, e-book 2016 | `extracted/womb/harms-koerperpsychotherapie-saeuglinge_OCR.txt` | 1.0 MB, 459 pp | sampled: Bücher (Castellino) p.75–84, Käppeli p.93–103/113–115, Appleton p.55–58, Renggli p.131–138, Deyringer p.183–188, Diederichs p.211–212, Saltuari p.355–357, Janus p.43; other chapters titles only |
| A1 | Auhagen-Stephanos, U., *Der Mutter-Embryo-Dialog*, Psychosozial-Verlag 2017 | `extracted/womb/auhagen-mutter-embryo-dialog-pdf.txt` | 421 kB, 173 pp | mostly read: p.45–52, 65–111, 119–123, 143–145, 147, 151–153, 156, 163–164; chapter 1 and p.53–64 by keyword |
| R08 | Ehinger, C. & Renggli, F., "Die pränatale Wurzel von Konflikten in der Partnerschaft", 2008 | `extracted/renggli/2008_-_..._Partnerschaft_OCR.txt` | 53 kB, 19 pp | full except p.12–14, 17–19 by keyword |
| R13 | Renggli, F., "Die pränatale Wurzel psychosomatischer Krankheitsbilder und Symptome", *psychosozial* 134 (2013) | `extracted/renggli/2013_-_..._Krankheitsbilder_OCR.txt` | 50 kB, 12 pp (article twice) | full (first copy p.1–6; second copy checked at p.7, 12) |

Locators for J1–J3: file id plus page of the OCR file (1 + number of form
feeds before the passage), not the printed book page. The printed book page
runs about 30 higher in J2 (Pesso starts file p.133 = printed p.163), about 200
higher in J3 for Hollweg. Chapters that start in a file are listed below.

Flat copies exist for all three parts under `flat/janus/`; every quotation
from J1–J3 was checked there with `flatgrep.py`.

## Not read / failed

- Janus volume: **not read in full.** About 730 kB (347 file pages) is too
  large to read verbatim; every chapter was opened at its first
  page and scanned by keyword. The chapters on LSD (Bolle, Scheffler), hypnosis
  (Dowling, second half), primal therapy (Bieback), holotropic breathing
  (Sahlberg), the art/poetry chapters (Reiter, Lampart, Huber), Damm, Hollweg,
  Canzler, Moschtaghi, Rausch and Wasdell are therefore summarised from
  opening pages and keyword hits only. Where this matters it is said in the
  chapter entry.
- OCR damage seen in J1–J3: line-break hyphenation, `ß`/`ss` variation,
  quotation marks rendered as `¿`/`'`, occasional misreadings ("Castriel" for
  Casriel, "Sic" for Sie, "umöglich"). The Janus title page spells the title
  "Erscheinungsweise" (singular); the library stem says "Erscheinungsweisen".
- Page-to-chapter mapping in the front matter's table of contents is garbled by
  OCR (the page column is detached from the titles; one number reads "141"
  for 241). Chapter order and authors are reliable; printed start pages below
  come from the TOC and may be off for the chapters after Pesso.

---

## J: Janus (ed.), *Erscheinungsweise pränatalen und perinatalen Erlebens in den psychotherapeutischen Settings* (1991)

### Front matter

- Editor Ludwig Janus; publisher/imprint "Textstudio Gross", 1991 (J1 p.1). The
  imprint line reads "TEXTSTUDIO GROSS 1991".
- Vorwort (J1 p.1): the contributions present "Forschungsergebnisse" of a
  research field that is "immer noch neu", gained "aus der Beobachtung in der
  psychotherapeutischen Situation"; the claim is *observation in therapy*,
  not experiment. The Vorwort expects a "verantwortlicheren Umgang" with living
  conditions from this knowledge.
- Stated structure: eleven settings (Diagnostik; psycholytic; hypnosis;
  primal therapy; holotropic; creative therapies; Pesso; body/regression
  therapy; psychoanalysis; psychosis; special education; infant therapy;
  birth preparation; cultural process). The papers are conference talks (a
  yearly meeting; Teichert refers to "unsere vorjährige Abschlussdiskussion").

### Chapter list with authors and settings

| # | author | title (short) | setting | file, start page |
| --- | --- | --- | --- | --- |
| 1 | Peter Teichert | Psychotherapie als Maieutik | personal starting point; analytic training; New Identity Process | J1 p.9 |
| 2 | Frans Veldman | Haptonomie | haptonomy; prenatal/perinatal touch contact with parents | J1 p.15 |
| 3 | Eva Eichenberger | Die Erfassung des prä- und perinatalen Geschehens … | psychotherapeutic diagnostics; mothers' group | J2 p.1 |
| 4 | Ralf Bolle | Prä- und perinatales Erleben in der Therapie mit psychoaktiven Substanzen | psycholytic / ketamine | J2 p.9 |
| 5 | Gerhard Scheffler | … LSD … 18jährige Adoleszentin | LSD therapy, one case | J2 p.21 |
| 6 | Terence Dowling | Pränatale Regression in der Hypnose | hypnosis; age regression studies; placenta as first relationship | J2 p.31 |
| 7 | Klaus Bieback | Glück und Unglück im Geburts- und Vorgeburts-Erleben | primal therapy (Janov) | J2 p.41 |
| 8 | Oskar Sahlberg | Sich neu gebären | holotropic breathwork, own sessions | J2 p.49 |
| 9 | Alfons Reiter | Pränatale Symbolik in der Therapie der "Grundstörung" | psychoanalytic; symbols | J2 p.61 |
| 10 | Clavigo Lampart | Das Prä- und Perinatale in der bildnerischen Gestaltung | art therapy, groups | J2 p.79 |
| 11 | Wolfgang Strobel | … Klang-geleiteten Trance | monochord sound trance | J2 p.99 |
| 12 | Roswita Huber | Die frühe Mutter in der lyrischen Gestaltung | poetry from body work | J2 p.113 |
| 13 | Albert Pesso | Die Wirkungen von prä- und perinataler Traumatisierung | Pesso Boyden psychomotor therapy ("structures") | J2 p.133 |
| 14 | Sigrid Damm | Wiederkehr perinataler Traumatisierung … 44jährige Patientin | multiphase group + individual therapy, endometriosis, 8 years | J2 p.153 |
| 15 | Wolfgang Hollweg | Therapeutische Technik der Regression in der TBT | depth-psychological basic therapy, regression | J3 p.1 |
| 16 | Peter Canzler | Der Rücken als Wiege von Geburtserlebnissen | orthotonia (back therapy) | J3 p.23 |
| 17 | Herta Betzendahl | Psychotherapeutische Erfahrungen bei pränatal gestörten Patienten | analytic therapy of a survivor of a medically induced abortion | J3 p.33 |
| 18 | Huschang Moschtaghi | Geburtserlebnisse im Traum … | dreams in analysis | J3 p.43 |
| 19 | Ludwig Janus | Aspekte des Umgangs mit der prä- und perinatalen Erlebnisdimension in der Psychoanalyse | psychoanalysis | J3 p.53 |
| 20 | Jenö Raffai | Auf dem Weg zur neuen somato-psychoanalytischen Therapie der Schizophrenie | psychosis | J3 p.67 |
| 21 | Berndt Vogel | Der Pränatalraum | music therapy for people with severe multiple disabilities | J3 p.81 |
| 22 | Johanna Lamby | Die Auswirkungen pränatalen Erlebens auf die Gestaltung der Beziehung zwischen Säuglingen und ihren Adoptiveltern | infant therapy / adoption | J3 p.95 |
| 23 | Elisabeth Braasch | Wiederspiegelung prä- und perinataler Erfahrung im Verhalten werdender Eltern … | midwife; birth preparation, home birth, newborn follow-up | J3 p.109 |
| 24 | Hans Rausch | Prä- und perinatale Erlebnisprojektion in der Astrologie | cultural process | J3 p.115 |
| 25 | David Wasdell | Prä- und perinatale Grundlagen der sozio-politischen Dynamik | cultural process; psychosocial analysis | J3 p.123 |

### Per chapter: what appears, how recognised, what the therapist does, evidence stance

Depth marks: **R** read substantially, **S** opening page plus keyword scan only.

**Teichert (R).** A gynaecologist-turned-psychotherapist writes about his own
way. Recognition: a re-lived birth in a body-oriented session, with choking and
mucus, then the "Glückseligkeit, in die Welt hineingeboren zu sein und einen
Menschen zu erleben, der mich liebevoll hielt" (J1 p.11); a patient whose
dreams are "wie real", who had survived abortion attempts and was born by
caesarean (J1 p.12). Therapist's response: stop interpreting; stay beside;
"Beistehen und Begleiten" (the Asclepian "therapeuin"); the midwife as model.
Evidence: none offered; his own experience, and the warning that
"Erklärungssucht" and school loyalty defend against early terror.
- quote: "mein ganzes Wissen zu vergessen und nur auf meinen Körper zu hören
  und zu atmen" — J1 p.11 (the colleague's instruction; register psychological,
  warrant reported).

**Veldman (R, p.18–27).** Haptonomy: affective confirmation ("Seinsbestärkung")
through touch, offered by both parents from conception, through the belly wall
in pregnancy and at birth; the baby is said to move towards the parents'
hands. Claims "reproduzierbar und überprüfbar" but "fast unmöglich zu
beschreiben" (J1 p.19): an authority claim, no data. Birth: the child opens
its own way and the mother "kann ihm das Tor zur Welt öffnen" (J1 p.24).
Identity claim: "existo" at birth becomes "ego sum" only through affective
confirmation (J1 p.25). **Hurtful passages**, kept off the quote list:
(1) "Liebesnest" language: the womb prepared with "Hingabe und Begierde" gives
a good implantation, gametes "gefühlsmäßig mit dem Liebesbegehren seiner Eltern
vorgeladen" (J1 p.25); (2) a long condemnation of IVF and surrogacy ("Befruchtung
im Reagenzglas … Petrischale", "Vermieter", the carrier will "im Stich lassen"),
asking "welche Engramme der Frustration und Traumatisierung auf diese Weise
gesetzt werden", linked to rising suicide among young people (J1 p.26–27).
Warrant: claimed; the causal chain to suicide and borderline is invented in
the sense that no evidence is given. See Cautions.

**Eichenberger (R, p.1–5).** Psychotherapist, Switzerland. Opens with a
clinic's birth record of a drug-dependent 19-year-old: perfect measurements,
no person. Argues that pregnancy is treated like an illness and birth happens
where "persönliche Bezüge und Gefühle weitgehend ausgeklammert werden müssen"
(J2 p.2). Recognition: early material shows in the transference and in the
therapist's countertransference (despair, helplessness, rage). Therapy is
compared to the mother–unborn dialogue: "zuversichtliche, sorgsame
Kontaktaufnahme" (J2 p.3). Quotes Winnicott that mothers hate their babies
from the start for understandable reasons. Her stance towards parents is the
non-blaming one the atlas needs: society and the parents' own early lack, not
the individual mother. She runs a prophylactic group for mothers of infants:
explain developmental steps, share experience, accept "mitsamt ihren Fehlern".
Evidence: clinical, none cited.
- "Man kann sagen, es ist viel - vielleicht unter den herrschenden Bedingungen
  sogar zuviel - verlangt von jungen Eltern, sich dem Kind voll zuzuwenden und
  seine Bedürfnisse auf richtige Art zu erfüllen und zu respektieren." — J2 p.4
  (psychological, reported)
  gloss: One could say a great deal — perhaps, under prevailing conditions,
  too much — is demanded of young parents: to turn fully to the child and meet
  its needs correctly.
- "Unsere Gesellschaft ist Müttern nicht wohlgesinnt." — J2 p.4
  gloss: Our society is not well disposed towards mothers.
- "daß sie so wie sie sind, mitsamt ihren Fehlern, für eine bestimmte Zeit die
  wichtigste Person im Leben ihres Kindes sind" — J2 p.5
  gloss: that, as they are, with their faults, for a time they are the most
  important person in their child's life.

**Bolle (S).** Psychoactive substances (ketamine as example) are said to
regress to prenatal and perinatal levels; case sentence: the patient recalls
the mother's fainting fits and several abortion attempts (J2 p.12). Not read
beyond keyword hits; no evidence discussion seen.

**Scheffler (S).** One 18-year-old in LSD therapy; mother reports failed
abortion attempts early, a pregnancy that was "ein einziger Horror", alcohol
and nicotine, a long birth with cord around the neck and asphyxia (J2 p.22).
Art symbols (the pig as uterus symbol), then crawling, pain and "Tod- und
Wiedergeburtskampf" through the birth canal (J2 p.25–26). Grof's frame.
Hurtful for parents of children harmed by a hard birth: keep off quote list.

**Dowling (R on evidence).** Two parts: age-regression studies in hypnosis,
and a hypothesis that hypnosis is itself a return to the prenatal state with
the hypnotist standing for the placenta. Evidence claim, stated plainly:
studies "haben Beweise für eine authentische Wiedererinnerung … von
Geburtsereignissen" gebracht, Chamberlain "den wirklichen Beweis" (J2 p.32).
He nevertheless limits himself: attributing consciousness to the fetus needs
"sorgfältigere Überlegungen" and other proof than hypnosis (J2 p.35). Register
psychological; warrant of the "Beweis": contested (Chamberlain's birth-memory
checks against mother and records are the source; hypnotic suggestion is
acknowledged in the text, J2 p.34). The placenta as first relationship rests
on "Hinweise" and his own 1987 paper.
- "Die Plazenta wird als der erste Freund erlebt, den so viele Menschen ihr
  Leben lang suchen und den viele in ihre sexuellen Partner projizieren." —
  J2 p.37 (psychological, claimed; image, not finding)
  gloss: The placenta is experienced as the first friend that so many people
  look for all their lives and many project onto their sexual partners.
- "Weitere Schlußfolgerungen, wie etwa dem Feten Bewußtsein zuzuschreiben,
  bedürfen sorgfältigerer Überlegungen" — J2 p.35

**Bieback (S).** Primal therapy (Janov): "Urschmerz" re-lived; examples include
a caesarean birth read as "traumatischer Betrug um das natürliche
Weitergehen-dürfen" (J2 p.45), a 24-hour birth with forceps and a blue,
lifeless child revived (J2 p.46), and a twin ("Es ist mein Zwillingsbruder!",
J2 p.47). Space of feeling has "kein Unterschied zwischen … Drinnen und
Draußen, Früher und Später". Evidence: first-person report.

**Sahlberg (S).** Holotropic breathwork (Grof's four matrices named p.49). One
therapist's own sessions: birth with a blue baby, a midwife who breathes him
back ("Ich fühle die Hände der Hebamme, die mich halten: Eine große Kraft, die
mich stützt", J2 p.56), the recall that the mother had aborted a female embryo
two years earlier and "Schuldgefühle behindern meine Geburt" (J2 p.54). The
midwife turns out to be the resource, a corrective. Hurtful for people who had
abortions: off quote list.

**Reiter (S, evidence page read).** Symbols of "pränatale" quality are met "mit
einem starken Evidenzgefühl"; "Ein Evidenzgefühl alleine ist auch für die
Praxis problematisch" (J2 p.61–62). He asks whether prenatal content is to be
read historically or analogically. A Rorschach-like picture of an embryo
"genährt und … wachsen kann" (J2 p.69) marks a new beginning in therapy. Best
statement of the epistemic problem in the volume.
- "Ein Evidenzgefühl alleine ist auch für die Praxis problematisch." — J2 p.62
  gloss: A feeling of evidence alone is problematic for practice too.

**Lampart (S).** Art-therapy groups. Womb conditions "in störungsfreien Phasen
… ideal" (floating, warm water, J2 p.80); dangers include ambivalence and
abortion attempts (J2 p.83); in a new group the therapists try to prevent
"Abtreibungsversuche" by group members and to promote "Einnistung" of each
participant (J2 p.85). Uses the moment vocabulary of implantation as a group
process metaphor.

**Strobel (S).** Monochord sound; archaic qualities of sound meet biography;
"bedrohliche Mutterleibserfahrungen" are re-evoked (a 25-year-old who survived
two abortion attempts), others find "Kosmos … erfüllt mit Sein" (J2 p.101).
Sound as vehicle, not as proof.

**Huber (S).** Poems from body therapy as a "Rückübersetzung" of preverbal
experience into language (J2 p.113); one line with "Nabelschnurschlinge". Artistic.

**Pesso (R on the claim structure).** Core model: to have a place in the world
one must be granted it by something larger, and a place in another person's
inner image first. Prenatally the child is "in den Armen Gottes"; the uterus is
"das irdische Äquivalent dieses himmlischen Platzes … eine Brücke" for a
mother "die sich nach einem Kind sehnt" (J2 p.134). Then a list of ten or more
"Mangel" situations with moment content: conception and pregnancy in war and
catastrophe (p.140); incomplete implantation after rape, incest or oversedation,
described as "als ob das Kind sich buchstäblich in dem Leben und Gewebe der
Mutter verwurzelt", possibly leading to miscarriage (p.140); fear and parental
violence heard in the womb (p.141); the mother's unwillingness conveyed
hormonally as a "Nein" at a chemical level (p.141); too little space in the last
months (p.141); pregnancy after a child's death, the child feeling it "stole" a
dead sibling's right to live, grief seeping "durch das Fruchtwasser" (p.142);
abandonment after birth; early life-threatening hospital stay (p.142);
adoption immediately after birth, where the child notices a different voice,
heartbeat and breathing "wie das Umpflanzen ein Schock für einen jungen Baum"
(p.143). What helps: the "Struktur" with "haltgebende Personen" who hold the
person while the horror is felt, so that "was unintegrierbar schien" can be
integrated, within an "Ermöglichungsraum" (possibility sphere); then ideal
figures supply what was missing (p.137, p.143). Evidence stance: Pesso says
openly that he uses "Metaphern und Bilder … wie in religiöser und
mythologischer Literatur" and that they are "hilfreich" (J2 p.133); the
"Mangel" list is clinical inference, partly stated as "sicherlich". Register
psychological; warrant of each: claimed/inferred. **Most of p.140–143 is
hurtful** to parents who lost a child, miscarried, had pregnancy by assault,
placed a baby for adoption or whose child was ill; none of it goes on the quote
list except the neutral frame.
- "Das Recht zu existieren wird uns nur durch etwas außer uns selbst gegeben;
  wir können keinen Platz in der Welt bekommen nur durch unseren eigenen
  Beschluß und unsere eigene Anstrengung." — J2 p.133 (psychological, claimed;
  a frame about being received, not about fault)
  gloss: The right to exist is given to us only by something outside ourselves;
  we cannot get a place in the world by our own decision and effort alone.

**Damm (S).** Eight-year multiphase therapy (296 individual and 284 group
sessions) of a 44-year-old woman with endometriosis, twin brother preferred by
the mother; "symbolische Rekonstruktionen" in the group are said to heal "tiefe
emotionale und psychische Wunden" (J2 p.136, p.151). Psychosomatic link
(endometriosis ← perinatal trauma) is clinical inference; flag for parents of
ill children and for people with endometriosis.

**Hollweg (S, claims read).** "Tiefenpsychologische Basistherapie": therapeutic
regression targets pre-, peri- and postnatal trauma as the "prima causa" of
neurosis, psychosis and psychosomatic illness unless genetic (J3 p.3).
Regression "vom Unbewußten gesteuert"; he warns that today's "Rückführungen"
repeat the old fascination with regression without therapeutic purpose
(J3 p.2). Patient's end-state: "Ich begegne dem Leben mit immer mehr Staunen"
(J3 p.4, patient's words). The aetiological claim is maximal; warrant: claimed.

**Canzler (S).** Orthotonia: pressure on painful back muscles mobilises stored
birth experience; being held by the floor and by a partner's hands at the head
"reaktiviert symbiotische, reparative Erlebniszustände, die dem Baby im Uterus
bzw. im Arm der Mutter entsprechen könnten" (J3 p.26); neck and back as
"Pfeiler der Selbststützung" (J3 p.27). The "könnten" is the author's own
hedge.
- "Nacken und Rücken werden dabei als Pfeiler der Selbststützung erlebt." —
  J3 p.27 (psychological, reported)
  gloss: Neck and back are experienced as pillars of self-support.

**Betzendahl (S).** Nine-year analytic therapy, seven-year follow-up, of a
woman who survived a medically induced abortion in the 3rd/4th embryonic
month; about twenty patients with "pränatale Störungen" overall (J3 p.33). In
her images the embryo "hat sich totgestellt und nicht bewegt" (J3 p.38); late
in therapy: "Der Gedanke ist so schrecklich, dann will der Embryo ja leben"
(J3 p.40). The "Neugeburt" reading rests on such statements; the patient
herself doubted the cause (J3 p.37). **Hurtful for people who had abortions**
and for parents who were pressured to; off quote list. Warrant: reported single
case.

**Moschtaghi (S).** Birth dreams in analysis with a phase model; asserts
"durch zahlreiche empirische Untersuchungen belegt" that the psychic history
begins prenatally and that the fetus dreams (J3 p.43, p.45) without citing
them: claimed.

**Janus (R, p.53–61).** Historical and practical survey. Freud, Jung, Rank,
Ferenczi on womb regression; the line of Abraham and Jones prevailed and the
prenatal strand survived in a few analysts (Graber, Fodor, Rascovsky, Hau,
Schindler; ISPPM). Difficulties he names: preverbal material, earliest
repression, mixing with later material, the therapist's own countertransference
resistance. Therapeutic response: let the early layer come through the
transference and through body sensation; in psychosis the therapy is a
"therapeutische Schwangerschaft" ("Tragung", after Benedetti, J3 p.60); the
therapist's task is to recognise "die Realität früher Traumatisierung" while
also analysing the longing for a "regressiven Ideal eines zeitfreien und
realitätsfernen Glückszustandes" (J3 p.57–59). Ties the haptonomic approach to
analysis as a possible bridge (J3 p.56). Evidence: "erst eine Zeit von
Erkundungen und ersten Systematisierungsversuchen" (J3 p.55): he calls the
field unsystematic. This is the editor's own caution against the womb as
paradise.
- "Es ist eine Tiefenkommunikation, mit der es möglich ist, auch schon zum
  Kind im Mutterleib Kontakt aufzunehmen." — J3 p.56 (psychological, claimed;
  about haptonomy)
  gloss: It is a deep communication with which it is possible to make contact
  with the child in the womb.
- "die Realität früher Traumatisierung und Belastung überhaupt anzuerkennen"
  — J3 p.59 (psychological, inferred)

**Raffai (S).** Schizophrenia read as regression to a prenatal bodily state:
body sensations "Reminiszenzen des prä- und postnatalen Lebens … Energieprozesse
zwischen dem mütterlichen und fetalen Körper" (J3 p.67); the room is the womb
the patient wants to leave (J3 p.70); patients alternate in feeling themselves
as mother or fetus. Flag for families of people with psychosis: the text puts
a pathogenic story on early life. Off quote list.

**Vogel (R, p.81–88).** Music therapy "Pränatalraum" for people with severe
multiple disabilities. The setting is described precisely and is the best
visual and sensory material in the volume: a room of at least 4 m² with warm
temperature, "rötlich gedämpftes Licht", a 600-litre water mattress at
25–35 °C that carries tiny movements across the whole surface "wie ein zartes
Streicheln", underwater loudspeakers that deliver low frequencies as vibration,
recordings of heartbeat, intrauterine sounds and sea noise, then Leboyer
massage (J3 p.83–88). Three phases; phase 1 is "Urerfahrungen". The
therapist's job: "fernab von Leistungsanforderungen und Fördergedanken eine
angstfreie und lustvolle Situation" (J3 p.85); phases may take months. Evidence
stance: he states the premise as a "Hypothese", namely that the prenatal time is
"vorwiegend … angenehm" (J3 p.83), and cites Peiper, Salk, Benenzon for the
heartbeat. Accuracy flag: he gives hearing as functional "ab der 27.
Schwangerschaftswoche" (J3 p.82), later than other texts in the corpus
(note 06 has week 16–26); do not use his figure. Wording note: "Schwerst- und
Mehrfachbehinderte"; dated language, and the room is for people who cannot
move themselves: relevant for parents of disabled children as a resource, not a
wound.
- "fernab von Leistungsanforderungen und Fördergedanken eine angstfreie und
  lustvolle Situation bereitzustellen" — J3 p.85 (psychological, reported)
  gloss: to provide, far from demands for performance and thoughts of
  promotion, a fearless and pleasurable situation.
- "ein Gefühl von Wärme und Geborgenheit, aber auch von Sicherheit zu
  vermitteln" — J3 p.86 (psychological, reported)

**Lamby (R, p.95–103).** Paediatrician at an institute of social paediatrics.
First a compact overview of sense development with many figures (taste and
smell 14–16 weeks, hearing from week 20 "genauso durchstrukturiert wie von
Erwachsenen", fetal participation in the mother's feeling through heartbeat,
breath, hormones, voice, J3 p.96, p.99); some figures are overstatements
(see Cautions). Core: an adopted infant has to meet total strangers after
losing the known voice, smell and rhythm; the adoptive mother of a boy who
"fast ständig geschrien hatte" was offered no explanation and sedatives
(J3 p.102). Therapist's role: "Dolmetscher". The wording towards adoptive
parents avoids blame: the baby's screaming is the baby's communication, the
parents are helped to read it.
- "Der Therapeut funktioniert hier quasi als Dolmetscher, der mit Hilfe seines
  Wissens und seines Einfühlungsvermögens in das Kind und seine Eltern die
  gescheiterten Interaktionen in reiches zwischenmenschliches Zusammensein
  wandelt" — J3 p.103 (psychological, reported)
  gloss: The therapist works here as an interpreter who, with knowledge and
  empathy for the child and its parents, turns failed interactions into rich
  togetherness.

**Braasch (R, p.109–113).** Freelance midwife. Method: she asks expectant
parents about their own birth: a woman whose own birth was an emergency
caesarean gets breathlessness when asked to breathe consciously (J3 p.109); a
father who attended unmoved had been born when his mother died (J3 p.110). She
links body-awareness exercises, breath and conversation, and notes the
reverse: women born easily at home trust birth and give birth quickly. Parents
are met with "Zeit und Ruhe und die kontinuierliche Betreuung" (J3 p.111);
after birth, a 10–14-day aftercare in which the birth is talked through. On
the first hours: skin-on-belly, heartbeat and rest, then washing, weighing, eye
drops and vitamin K, separation after two hours, and later at home babies who
panic on the changing table, with "Fäustchen" and startle; the warm air from a
hairdryer is "oft das einzige Mittel" to calm them (J3 p.113). Gently born
babies: "Offene Augen und Hände, Blickkontakt, entspanntes friedliches
Aussehen". Long difficult births: the child is calm at first (stress
hormones protect), then "beginnt seine Geburt zu verarbeiten" after 1–2 days
(J3 p.113). Evidence: her own practice, compared across families, no counts
("ca. 10 %" home-birth share only). Non-blaming: "Ungelöste Konflikte mit der
eigenen Mutter, weit zurückliegende Traumata, können die Geburtsarbeit
behindern" is the one passage that points at the mother; treat with care.
- "So kann das Geburtserlebnis, gerade auch wenn es nicht so einfach war,
  integriert und verstanden werden und letztlich zur Heilung und Ganzwerdung
  beitragen." — J3 p.112 (psychological, reported)
  gloss: In this way the birth experience, especially when it was not easy, can
  be integrated and understood and in the end contribute to healing and
  wholeness.
- "Die warme Luft vom Fön ist oft das einzige Mittel mit dem sich das Kind
  beruhigen läßt." — J3 p.113 (practical, reported; babies after a week in
  hospital)
  gloss: The warm air of the hairdryer is often the only means by which the
  child can be calmed.

**Rausch (S).** Astrology as projection of prenatal and perinatal experience
onto the sky (J3 p.115): cultural/cosmological register, not used for the
register panel.

**Wasdell (S).** The species is said to be equipped with a disposition to
hyper-stress in prenatal and birth development, which is acted out in society
(J3 p.123). Uses the sequence: implantation = transition from the free blastocyst
to attachment, birth = end of dependence on the cord (J3 p.136); claims that we
experience birth consciously and that it is "für viele von uns … die
erschütterndste Erfahrung" (J3 p.138). Large claims about political dynamics;
warrant: claimed; flag as speculative.
- "Die Einnistung kennzeichnet den Übergang vom freibeweglichen Stadium der
  Blastozyste zur Anbindung während der uterinen Entwicklung" — J3 p.136
  (morphological framing in a psychological text; warrant: inferred)
  gloss: Implantation marks the transition from the freely moving blastocyst
  stage to attachment during uterine development.

### By moment

See the consolidated "Moments" section below; Janus-volume content is cited there as J1/J2/J3 with file page.

---

## Conception in the laboratory: Auhagen-Stephanos

Source A1: Ute Auhagen-Stephanos, *Der Mutter-Embryo-Dialog. Fruchtbarkeit und
Unfruchtbarkeit im Spiegel der Psychotherapie*, Psychosozial-Verlag, Gießen
(E-book edition 2017; the imprint line reads "Originalausgabe 2017"). File
`extracted/womb/auhagen-mutter-embryo-dialog-pdf.txt`, 421 kB, 173 pages,
**complete text** (the earlier `auhagen-mutter-embryo-dialog.txt` of 34 kB is
front and back matter only). Locators below are file pages; printed page =
file page − 2 (checked at the start of chapter 2: file p.45, printed 43).
Chapters: 1 Menschliche Fruchtbarkeit (printed 15), 2 Früheste pränatale
Entwicklungen (43), 3 Fruchtbarkeit in der Reproduktionsmedizin (57), 4 Der
Mutter-Embryo-Dialog (83), 5 Fälle aus meiner Praxis (117), Nachwort (161).
Author: psychoanalyst and psychotherapist working with a fertility centre
(Ulm, per Nachwort). Register: psychological (psychoanalytic), with
empirical-psych citations. **Read:** chapter 2 p.45–52 in full; chapter 3
p.65–84 in full; chapter 4 p.85–111 in full except p.111; chapter 5: Christine,
Julia (opening), Elisa (two pages), Emine (p.147, 151–153), Tamara and Sonja
(opening/keyword), Nachwort p.163–164; chapter 1 and p.53–64 and p.111–118 by
heading and keyword only. Inka, Sonja (rest), Emma not read in full.

### The method (what she does and why)

- Origin: two Hungarian analysts, Hidas and Raffai, said "Sprich mit dem
  Ungeborenen!"; working with a fertility centre she moved the talk to before
  conception: "Sprich mit dem Ungezeugten!" (A1 p.87). Mother (ideally with
  partner) is led, lying down after body relaxation, in two parts: first
  contact with ovaries, tubes and uterus ("Die Gebärmutter hört auf Ihr
  Kommando", p.95), then the meeting of egg and sperm ("erste Hochzeit") and the
  embryo (p.96). Told as a narrative by the therapist in the "Erzählform";
  patients get a CD and repeat it daily; couples sometimes come directly after
  embryo transfer to greet the child together (p.98).
- Stated aims, widened over time: raise the chance of pregnancy; accompany a
  threatened pregnancy; prevention; and a "Humanisierung der technischen
  Reproduktion" (p.163).
- Her central metaphor is hospitality (Derrida): uterus = guest room, embryo =
  guest, "dem wir einen Vorschuss an Liebe gewähren" (p.88–89).
  Guest/enemy ("hostis") is named as the ambivalence of receiving an embryo
  (p.90).
- What she tries to replace: "Einnistungskampf" with "Einnistungstanz"; "Du
  musst" with "Du darfst" (p.88).

### How she describes the laboratory beginning, transfer and implantation (mother's side)

- Her account of the clinic: the focus is on the woman's physiology; eggs are
  "gezüchtet und operativ entnommen", sperm "gereinigt und aufbereitet", the
  germ cells "miteinander verschmolzen", one or more embryos "mit einer Pipette
  eingeführt"; parents are addressed "in einer technischen Sprache" and
  nobody speaks about "ihren Geist, ihre Seele" (p.71). The embryo is graded
  1–4 by early divisions; she notes the mother is often told, probably does not
  know the grade refers only to survival chances, and asks what a woman then
  gives her embryo (p.71). Hours and numbers: "Countdown", follicle sizes,
  injections timed to the hour (p.72).
- Mother's voices, verbatim in her book (patients, p.79–82): the
  collection of the egg and fertilisation "schrecklich"; "das erste Mal dachte
  ich ganz fest an unsere beiden Zellen, wie sie dort allein im kalten Labor
  hilflos liegen"; at transfer "wie eine Legehenne"; after transfer "Das Ei
  eingesetzt, jetzt musst du darauf aufpassen!" and not knowing how to guard an
  egg; two weeks of waiting, looking for blood five times; "Ich fühle mich im
  Nachhinein wie ein Statist in einem Spiel". Others: "wie eine Maschine",
  "Bei der Reproduktionsmedizin gebe ich meine Seele an der Garderobe ab".
  These are the best held first-person material on the IVF path. They are
  the voices of women who sought out a therapist, a selected group, and are
  edited into letters A–K.
- Implantation as the patient lives it: the two-week wait is a cycle of hope
  and despair; fear of every sign of blood; the embryo "bangt" (p.73,
  p.122). In the M-E-D text the mother invites the embryos: "Ich habe ein
  wunderschönes Plätzchen für Euch vorbereitet" with golden and silver threads
  growing towards the embryos, and the embryos sending steel-blue threads,
  "Zwei Bläschen verbunden mit mir" (p.108); the uterus as "Bernsteinkugel",
  "Frühlingswald", "Beduinenzelt", a cave under a blanket (p.107–109). Images
  from patients, artistic/psychological register; useful as the mother's inner
  picture of implantation.
- Her wording for the transfer from the mother's side: "Zeugen der Zeugung zu
  sein, auch wenn sie im Labor stattfinden muss" (p.96); the child greeted "mit
  liebevollen Worten" at fertilisation, "seiner eigentlichen Geburt"; wanting
  the child passionately "kann ... ein wenig für die fehlende Leidenschaft
  entschädigen" (p.96). She also names the frozen embryos in her dialogs
  ("Hallo Ihr Lieben, ich weiß, Ihr wartet, eingefroren wie Ihr seid", p.109).
- For the man: "Der zukünftige Vater wird seiner direkten Zeugungskraft
  enthoben" (p.72); sexual failure feelings follow infertility more than they
  cause it (p.76).

### What helps (as she puts it)

Being heard by someone who does not give advice ("ein geschultes offenes Ohr",
p.87); tears and relaxation in the first hour; naming the uterus with a kind
word; bringing the father in; inviting the embryo; saying goodbye cleanly to
the "inneres Wunschkind" when pregnancy does not come, and a talk with the
physician: "Raum und Zeit hierfür ... kann bereits helfen, die aversiven
Emotionen und die oft vorhandenen Schuldgefühle und Selbstvorwürfe ... zu
lindern" (p.103).

### Quotes (verified in flat; the ones that carry no blame)

> Selbst wenn wir einen Menschen im Labor erschaffen können, wissen wir, dass er mehr ist als die additive Vermischung zweier Keimzellen.
— A1 p.67. gloss: Even if we can create a person in the laboratory, we know he is more than the additive mixing of two germ cells. (psychological, claimed)

> Wir müssen dabei die Reproduktionsmedizin nicht abschaffen, was wir ohnehin wohl nicht mehr könnten. Wir müssen sie aber angesichts der vielen Probleme, die mit ihr einhergehen, mit Leben anreichern.
— A1 p.78. gloss: We do not have to abolish reproductive medicine, which we probably could not anyway; but given its many problems we must enrich it with life. (psychological, claimed; the clearest statement of her non-condemning position)

> Zeugen der Zeugung zu sein, auch wenn sie im Labor stattfinden muss, erlaubt, schon diesen Moment bewusst und mit zärtlichem Begehren zu erleben.
— A1 p.96. gloss: To be a witness of the conception, even if it has to take place in the laboratory, allows one to live this moment consciously and with tender longing. (psychological, reported)

> Kinder oder keine Kinder zu haben sind unterschiedliche Lebensentwürfe. Beide Schicksale können Freude, Glück und Erfüllung bringen, aber auch Schmerz und Leiden verursachen.
— A1 p.103. gloss: Having children or not are different ways of life. Both fates can bring joy, happiness and fulfilment, and also pain and suffering. (psychological, reported)

> Ungewollt kinderlose Frauen halten sich ja nicht für krank ... Sie sind auch nicht krank.
— A1 p.87 (two sentences with a cut; join them in the register with an ellipsis). gloss: Involuntarily childless women do not consider themselves ill ... they are not ill.

> Dem Fremden, der um Gastfreundschaft bittet, dürfen wir nur antworten: »Komm, wie du auch bist, sei mein Gast!«
— A1 p.89. gloss: To the stranger who asks for hospitality we may only answer: "Come as you are, be my guest!" (after Derrida; image for receiving an embryo, however it was conceived)

> Die Fehlgeburten hatten nichts mit Dir zu tun.
— A1 p.107 (a patient to her uterus after three miscarriages; reported). gloss: The miscarriages had nothing to do with you.

> Es ist zwar nicht meine Eizelle, aber ich werde das Baby in mir tragen, und es wird mein Kind.
— A1 p.151 (Emine, before egg donation; reported). gloss: It is not my egg, but I will carry the baby in me and it will be my child.

> Worte können verändern, wenn sie beruhigen.
— A1 p.92. gloss: Words can change things when they calm.

### Held back from the register (hurtful or blaming; still citable here)

- "Immer kann die Seele Nein sagen, denn sie hat das letzte Wort über unseren
  Körper." (p.72, 164 "warum die Seele ... »Nein« zu ihrem Kinderwunsch gesagt
  hat"): puts the cause of infertility into the woman's psyche. Her own book
  gives the counter-evidence (drawn from p.103, "Irrglauben ... dass Leistung
  und Kontrolle ... Erfolg bringen") but the thesis stays. Off the list.
- Claims that a hostile or fearful maternal attitude lowers implantation
  chances or leads to miscarriage, and that a loving attitude improves egg
  quality (p.79); that fear "schüttet ... Stresshormone aus ... die einer
  Schwangerschaft im Wege stehen und auch das entstehende Kind ... schädigen"
  (p.97). Warrant: claimed, based on cited stress studies in general
  populations (p.42: 373 women, alpha-amylase, 29 % lower fertility) and on her
  cases; no trial of the dialog. **Do not present as cause.** This is the
  sentence a woman in the two-week wait must not read.
- "Die technische Zeugung ist im Konsens der entsprechenden Therapeuten ein
  Trauma des ersten Schwangerschaftsdrittels" (p.73), Van der Wal's "biogewaltsam"
  (p.73), Verdult's moment-specific traumas, Terry's observations of IVF children
  (mood lability, touch sensitivity, ADHD, difficulty "embodying", unconscious
  knowledge of freezing, a child's dream about "meine Brüder und Schwestern",
  p.74–76). The same chapter then says: "Kinder der medizinisch assistierten
  Befruchtung zeigen von außen betrachtet keine besonders auffälligen
  Abweichungen" (p.77, citing Golombok), and cites Berger (1997) on slightly
  worse Apgar and temperament in the first year. So **two evidence tiers sit
  side by side**: clinical hypothesis (Terry, Verdult, Van der Wal; claimed)
  and questionnaire studies that find no group difference (Golombok; measured).
  She resolves it by saying the problem lies "auf einer tieferen Ebene". The
  atlas must not state that IVF-conceived people are traumatised; this is
  contested, and the measured literature cited inside the same book says no
  group difference.
- The Vacquin and Maio passages (p.68–70): IVF as "Verdinglichung", "inzestuöser
  Trieb der Wissenschaftler", "Hightech-Kuckuckskind" (a patient's word,
  p.71). Citations of others' condemnation; keep off.
- Elisa (p.143–145): after an abortion the therapist agrees that the mother
  has "zwei Menschen umgebracht", that the "Leichen" in her "Körperhaus" must
  be "weggeschafft", and that the sons' restlessness may signal her guilt. In
  the dialog the mother apologises to her uterus for the abortion. **Highly
  hurtful for people who had abortions;** nothing from this case enters the
  register.
- Christine (p.119–122): "Worte führen Christine in ihre Unfruchtbarkeit, Worte
  gaben ihr die Fruchtbarkeit zurück." A cure story, single case, 31 eggs
  retrieved after two sessions; blaming. The useful part is non-medical:
  a doctor's word "schlechte Spermien" turned into a belief "schlechte
  Spermien erzeugen schlechte Kinder"; clinics should watch their wording.
- Emine (p.151): her therapist asks why she wants to force "ein
  Zweite-Klasse-Kind auf die Welt". The patient's own answer (above) is
  the part to keep. Hurtful for parents using donor gametes.
- Tamara (p.156, nine miscarriages at week 19): the dialog is used "zur
  Aufrechterhaltung einer Schwangerschaft" and the pregnancy continues; no
  control; parents who lost pregnancies must not read it as a promise.
- "Hoffnung ist für das Baby eine bessere Kost als Traurigkeit" (p.109, patient
  J): puts a duty on grieving or anxious mothers.

### Evidence stance

- She says that prenatal psychology has "einen schweren Stand" because
  science relies on quantitative proof that is hard to get "im pränatalen
  Erlebnisraum" (p.45, after Hildebrandt) and lists five methodological levels
  (Vorwort, p.10). The M-E-D itself has **no controlled study**: results are
  case narratives. She cites Quagliata (2006) as a study in a Rome clinic
  showing psychotherapy reduces miscarriage (p.35) and Raffai's claim that
  mother–child bond analysis lowered preterm birth from 10 % to zero (p.86); both
  are secondhand and I did not check them.
- Figures from her chapter 1: "70 bis 80 Prozent der befruchteten Eizellen im
  Eileiter oder Uterus sterben" (p.25; compare note 07/12 for the embryology
  value); infertility 10–15 % of German couples (p.37); about 3 % of live births
  in 2013 resulted from fertilisation outside the body (p.64).
- She writes openly that she cannot confirm every story ("Ich kann die Wahrheit
  solcher Geschichten ... nicht beschwören", p.49, quoting Bion).

### Visual and sensory cues

Warm uterus images: amber sphere, spring forest, Bedouin tent, a cave under a
blanket; threads in gold and silver from the mother and steel-blue from the
embryo (p.107–109). Laboratory: "kalt", the eggs "allein" and "hilflos" (p.79).
The two-week count as a "Countdown" (p.72). Tempo: slow, spoken, narrated;
"Zwiegespräch" in a half-dream state, the child's replies "in Form von Bildern
oder Gedanken auf ihrem inneren »Bildschirm«" (p.85).

---

## R: two Renggli articles (read in full)

**R08** — C. Ehinger and Franz Renggli, "Die pränatale Wurzel von Konflikten in
der Partnerschaft" (2008), `extracted/renggli/2008_-_Die_praenatale_Wurzel_von_Konflikten_in_der_Partnerschaft_OCR.txt`,
53 kB, 19 pp (file page = locator; flat copy exists). The OCR renders "Karlton
Terry" as "Karton Terry" once (p.3). Register psychological; warrant reported
(the authors' own regressions and couple workshops; no data).
**R13** — F. Renggli, "Die pränatale Wurzel psychosomatischer Krankheitsbilder
und Symptome", *psychosozial* 36 (2013) Heft IV (Nr. 134), p.33–37 (printed
page numbers at the foot of p.7–11 of the file). 50 kB. **The file contains the
article twice** (p.1–6 and p.7–12, the two OCR passes differ slightly), so
`flatgrep` returns TOTAL 2 for every phrase; locators use the first copy.
Cases come from his book *Das goldene Tor zum Leben* (Arkana 2013), not held.

### R08: the sperm and egg images, recorded precisely (Terry seminars)

Only one passage (R08 p.3–4) reports images from Karlton Terry seminars; the
first-person "ich" is not labelled in the text, attribution below is from
content (C. Ehinger: a mother with two miscarriages before her and Valium in
early pregnancy; Franz Renggli: a depressive, suicidal mother). Confidence on
the split: about 90 %, because both mothers are described in the paragraph and
the "Franz:" label resumes at "Ich wollte, bedingt durch meine lange
Einsamkeit …" (p.3).

1. Ehinger, own conception as lived in regression (p.2): on the mother's side
   "dominiert von einem gierig verschlingenden Ei, das ein Spermium erlebt, das
   keine Verantwortung für eine Zeugung übernehmen will"; on the father's side
   "ein Spermium, dem keinerlei Wahlmöglichkeit gelassen wird, und das eine
   lebensbedrohliche Panik empfindet". Her mother wanted to become pregnant and
   could hardly hold the baby (p.3).
2. Renggli, own conception in seminars with Terry (p.3): "Als Samenzelle bin
   ich verzweifelt und von einer mörderischen Wut erfüllt, da ich keine Chance
   habe, in die völlig abweisende Eizelle einzudringen. Aus der Perspektive der
   Eizelle ziehe ich mich »autistisch« in mich zurück und will nicht berührt,
   geschweige denn befruchtet werden." He names "rasende Ambivalenz … in all
   meinen Zellen gespeichert". His mother did not want to become pregnant and
   did, against her will (p.3).
3. Corrective images from Terry workshops (Ehinger, p.4): "eine Eizelle, die
   offen ist, um zu empfangen, ohne dabei zu verschlingen; eine Samenzelle,
   die sich in voller Verantwortung hingeben kann, ohne Existenzangst erleben
   zu müssen." Renggli says he also had "korrigierende heilsame und ideale
   Erfahrungen" of his conception in such workshops (p.4); the text does not say
   what these were.
4. A participant's "Ei-Reise" (Brian, p.9): "ein Golfball fliegt weit und
   unendlich langsam durch die schöne Landschaft Irlands, bis er schliesslich
   weich und sanft im Gras landet", then pubs with friendly women serving: "eine
   schöne Symbolik für eine heilsame Einnistung". Music (Irish melodies on the
   harp) anchors it. Slow, soft landing: tempo cue for `tube.*` and
   `imp.implantation`.
5. Implantation language elsewhere in R08: a pain "wie ein Trichter" through
   the chest becomes a stake and then "eine Blumenwiese mit Schmetterlingen,
   Käfern und einem Maulwurf, schöne innere Bilder für eine gute Einnistung"
   (Astrid, p.10); guilt felt in the forehead "(= Einnistung, vgl. Emerson)"
   (Karin, p.11); a baby's body fists and the cry "Ich will da heraus, ich bin
   nicht so klein wie ihr meint, ich will Raum" with the hand on the forehead
   (Stefan, p.12).
6. A good umbilical cord as touch: Franz puts a hand on Christian's belly "im
   Sinne einer guten Nabelschnur, die nun nicht mehr bedrohlich ist" (p.15).

Quotable (verified, flat): the corrective pair (item 3) is the only one fit for
a public register, because it names what the egg and the sperm can be, not what
went wrong. Items 1 and 2 describe a person's own conception as hostile; they
are claimed, from one seminar group, and **must not appear as what happens at
conception**: to a person told their egg "devoured" or their sperm was
"murderous", or to a couple conceiving, they read as verdicts. They stay here
as the record the task requested.

> eine Eizelle, die offen ist, um zu empfangen, ohne dabei zu verschlingen; eine Samenzelle, die sich in voller Verantwortung hingeben kann, ohne Existenzangst erleben zu müssen
— R08 p.4. gloss: an egg that is open to receive without devouring; a sperm that can give itself in full responsibility without having to feel fear for its existence. (psychological, reported; Terry-workshop imagery, not a description of fertilisation)

### R08: the claim, the method, the warrant

- Claim: in partnerships the cause of strong feelings "immer auch in der
  pränatalen Zeit" lies; "Der Partner oder die Partnerin sind nur der Auslöser
  von Konflikten" (p.4). Generalised from their own relationship (a first
  quarrel on a walk, p.1) and workshop cases. Warrant: claimed.
- Method: couples take turns as "therapist" and "client", always on the body;
  rule: "den Partner nicht zu werten und seine Aussagen niemals in Frage zu
  stellen" (p.6); foot massage, holding the head, boundary exercises, free
  music improvisation (monochord, gong, harp, drums); a therapist-supervisor
  in the background; a Somatic Experiencing training behind it.
- Evidence: none; names changed; no follow-up beyond "wir erleben". The authors
  say that without the mother's own wound-history in view the partner's
  behaviour is read as hostile.
- Hurtful passages: lost children before the child (Karin, "Skelette", guilt of
  being there, p.11; Christian, a lost newborn before him and a father who
  wanted an abortion, the mother having swallowed "die erste Abtreibungspille",
  p.15; Ingrid's mother's fear of dying in childbirth, p.15–16). All off the
  quote list.

### R13: what it adds to note 11

- Claims: "Die wichtigsten Prägungen … in der Schwangerschaft, während der
  Geburt und in der Babyzeit"; "die ersten drei Monate … sind die
  entscheidenden"; "Alle heftigen Gefühle, Konflikte und Traumatisierungen haben
  ihre Wurzeln in der Schwangerschaft" (p.1); at the end: "Je stärker eine
  Krankheit, je akuter ein Konflikt oder eine Krisensituation … desto
  eindeutiger ist die Ursache hierfür in der Schwangerschaft zu suchen und zu
  finden" (p.6). Warrant: claimed; the supporting reference is the medical
  fetal-programming literature (Barker, Nathanielsz, Gluckman and Hanson),
  which supports statistical risk, not this universal causal claim (my
  reading, not in the text). **For parents of ill children** this sentence is
  harmful: it puts the root of any severe illness into pregnancy.
- Adult cases (p.1–3): Marc (orgasm disorder; two babies lost before him; the
  group as "Bollwerk", beanbags to push against, then held "wie in einer
  Gebärmutter"), Maya (depression after separation; mother's bleeding in
  pregnancy read as "Abstoßungsreaktion"), Pier (fear of death; a twin who died
  in pregnancy and was born as a "tote Hülle", fetus papyraceus, p.3). Each is
  claimed to have ended in permanent change ("für immer verloren").
- Baby cases (p.3–5): Sebastian (head-banging; the father's own old rage, beanbag
  blows wake the baby who climbs on his lap "wie ein König auf seinem Thron",
  p.4), Miriam (two months, screaming), Elia (a year old, no sleep; "Horrorgeburt";
  grief behind the mother's anger; the mother's four-year-old sister drowned
  while she watched), Matthias (not growing since month 6; two months in an
  incubator without contact; the father's hand and the father's arms, p.5). In
  each, he works first with the parent's body.
- Wording toward parents (the best of it): "Jedoch handelt es sich - wie bei
  allen Eltern - keineswegs um eine »böse Mutter«" (p.2); "Dies sind keine
  »bösen« oder »schlechten« Eltern, sondern wir leben in einer kranken
  Gesellschaft seit tausenden von Jahren" (p.6); "Ich versuche dann die
  Schuldgefühle sofort zu entlasten, sie sind so unproduktiv wie die Ängste"
  (p.6); to a mother who asks shyly if she must "erziehen" her child: "dies
  darf sie getrost mir überlassen" (p.5); parents may let the baby sleep and
  first tell their difficulties "in Ruhe" (p.4). Against it: he says he "nie"
  found the cause in the present parent–child relationship or an incomplete
  bond (p.6) and that "alle Eltern" feel guilty at once; the way out is the
  parent's own wound, which for a parent of an ill child can still land as
  blame.
- What he does first: set up protection and support for the person's body
  (people sit close "wie ein Bollwerk", hands on both sides of the mother's
  body, beanbags for kicking and hitting, p.2, p.5); work with the father as
  much as the mother ("Deswegen auch möchte ich, dass die Väter immer
  teilnehmen", p.5); "ein höchst möglicher Schutzraum … mit viel Sicherheit
  und Geborgenheit und einem höchsten Maß an Respekt für die Grenzen" (p.6).
- Closing: "Ich arbeite nicht mehr primär mit den Verletzungen der Menschen …
  sondern ich öffne ganz einfach mein Herz und wenn die Liebe zu fließen
  beginnt … wie das Blut in der Nabelschnur … dann weiß ich, jetzt beginnt ein
  heilender Prozess" (p.6). A change of emphasis from note 02: from wound to
  resource, stated by the author.
- A line that is metaphysical: babies "kommen mit einer großen Liebe und
  Fürsorge aus der geistigen Welt mit der Intention ihren Eltern zu helfen"
  (p.6). Anthroposophic/spiritual, warrant: claimed; a bereaved parent can read
  it as "my baby came to help me and I lost it".

Verified quotations (flat; first copy):

> Dies sind keine »bösen« oder »schlechten« Eltern, sondern wir leben in einer kranken Gesellschaft seit tausenden von Jahren.
— R13 p.6. gloss: These are not "evil" or "bad" parents; we have lived in a sick society for thousands of years. (psychological/claimed; first half is the usable sentence)

> Ich versuche dann die Schuldgefühle sofort zu entlasten, sie sind so unproduktiv wie die Ängste.
— R13 p.6. gloss: I then try at once to relieve the guilt feelings; they are as unproductive as the fears. (reported)

> ob sie ihn »erziehen« müsse - dies darf sie getrost mir überlassen
— R13 p.5 (the mother's shy question and his answer; use as scene, not as rule). gloss: whether she must "bring him up" — she can safely leave that to me.

> ich öffne ganz einfach mein Herz und wenn die Liebe zu fließen beginnt, zu meinem Gegenüber und wieder zurück - wie das Blut in der Nabelschnur der Mutter zu ihrem Baby während der Schwangerschaft - dann weiß ich, jetzt beginnt ein heilender Prozess
— R13 p.6 (over 60 words in full; cut to "ich öffne ganz einfach mein Herz … dann weiß ich, jetzt beginnt ein heilender Prozess" in the register). gloss: I simply open my heart, and when love begins to flow to the other and back, like the blood in the cord from mother to baby, then I know a healing process begins.

---

## H: Thomas Harms, *Emotionelle Erste Hilfe* (H1)

H1: Thomas Harms, *Emotionelle Erste Hilfe. Bindungsförderung –
Krisenintervention – Eltern-Baby-Therapie*, with a Geleitwort by Annelie Keil,
Psychosozial-Verlag, Gießen, e-book 2016, "durchgesehene Neuauflage der
Ausgabe von 2008 (Berlin, Ulrich Leutner Verlag)" (H1 p.6). File
`extracted/womb/harms-emotionelle-erste-hilfe_OCR.txt`, 558 kB, 277 file pages;
printed page = file page − 2 (checked: "Sicherheitsstation" printed 146, file 148).
Locators are file pages. Register: psychological (body psychotherapy, Reichian
lineage); warrant mostly reported. **Read:** contents (p.7–9); p.67–69 (causes
of the postnatal crisis); p.73–78 (energetic bridges); p.122–125, 135–137
(breathing, self-attachment, slowness); p.148–154 (safety station, cord link);
p.192–196, 201–204 (the phases of releasing crying; parents' feelings; crying and
birth trauma); p.228–231 (touch, regression); p.236–244 (pregnancy, clinic
postpartum, breastfeeding, caesarean), by heading otherwise. Not read in full:
Part I (history, phenomenology of the crying-baby crisis), the neurophysiology
chapters, p.155–178, p.205–227, p.245–end.

### The model: bonding cord and self-attachment (Selbstanbindung)

- Bonding is carried by an "energetische Brücke" (after Reich's
  "bioenergetischer Feldkontakt", H1 p.74): two organisms attuned on a basic
  level; the field works "wie eine DSL-Verbindung", a "Datenkabel" that carries
  the other's arousal into one's own body (H1 p.77). Mother and baby can be in
  physical contact for hours and still not connected if her stress blocks it
  (p.76). Register biodynamic/energetic (Reichian); warrant: claimed.
- "Info-energetische Nabelschnur" or "Nabelschnur-Verbindung": the helper's hand
  at a place the mother has chosen (the "Sicherheitsstation") becomes a channel
  through which the helper can feel, in her own body, whether the mother is
  open or has gone into shock; the same cord image is used between mother and
  baby (p.152–153, p.203). The cord is a working metaphor, not an embryological
  claim.
- Self-attachment: "Selbstanbindung verstehen wir als einen inneren Dialog mit
  dem beständigen Fluss unserer Organ- und Körperempfindungen" (p.123). Origin
  story: breathing into the belly helped a parent regain contact (early 1990s,
  p.122). Chain: when parents lose belly breathing, take on stress, the baby's
  stress signs and the parent's loss of receptiveness "wie Perlen auf einer
  Schnur" belong together (p.122).

### What he does first with distressed parents

1. Define the problem with the parents (step 1); explore the stress in the
   body: where does the baby's crying land, does she hold her breath, a lump in
   the throat (p.125, p.180–181).
2. **Self-attachment** (step 3): attention away from the baby onto the parent's
   own body and belly breathing (p.123, 125, 183). Parents are asked to give up
   their usual soothing routines; the crying is held, not stopped (p.193).
3. **Safety station:** the mother or father is invited to find where on the body
   a hand would be welcome, and to correct the helper ("ein bisschen nach unten
   … weiter nach rechts"). The search itself is called healing (p.149). He also
   asks the baby where to be touched: "Ja, in der Tat, ich frage die Babys",
   and babies answer by offering a foot or turning a side (p.152).
4. **Slowing:** "Wer die Sprache der Babys sprechen möchte, muss langsam
   werden!" (p.135); parents who have lost slowness are "gefangen in einer
   Dynamik aus erhöhter Anspannung"; fathers coming from work are advised to use
   a "Pufferzone" before taking the baby (p.137). Babies are slow by nature and
   can be "ganz verzaubert" by a shadow play on a wall for half an hour (p.136).
5. "Mothering of the Mother": the mother is positioned on cushions in the
   father's lap with the baby belly to belly; the helper's care for the mother is
   the model for her care of the child (p.193, p.239).
6. Rebonding hold: baby held belly to belly with a hand at the upper back and
   skull base and one at the lower back; a stop signal is agreed beforehand
   (p.192–193).
7. Seven steps in all, ending with everyday strategies (p.179–189). Six phases
   of "lösendes Weinen": protest (eyes seek the mother), despair (eyes closed,
   frightening to the adults), release (breath wave through the body, baby
   nestles), bonding (open eyes, intense gaze), then trance and long deep sleep
   (p.193–195, p.204). Parents are asked to expect surprise at the strength of
   the sleep.

### Wording toward parents

- Parents are not accused. Paraphrase of p.68: the sources of disturbed
  regulation can be very different, can lie in the child as well as in the
  adults, and can be the result of mutual reinforcement (his a, b, c); stress in
  pregnancy, couple conflict, poverty, lack of support are named alongside the
  parents' own early lack of security. Resources decide: with a stable
  partnership, a social network and self-perception, even a baby with a
  "schwieriges Temperament" can be soothed (p.68).
- Fear of own fear: if the mother rejects her rising fear as weakness, it blocks
  the baby's release; the cure is to say it aloud with a held hand (p.201–202).
- Aim stated against false harmony: "nicht das Ziel der Arbeit, die aufgebrochenen
  Prozesse schön zu reden und zu harmonisieren" (p.238).
- Cautions: the text treats the parent's stress as the lever ("Die
  Mutter ... lässt auch nicht zu, dass der Stress ... sie überrollt", p.122) and
  says an unregulated parent blocks the baby's self-healing (p.201). Parents who
  cannot self-regulate can read this as their failure; the chapter on resources
  (p.68) counterbalances only partly.

### Pregnancy, birth, first hours

- **Pregnancy** (p.236–238): the womb is "der erste biosoziale Lebensraum";
  chronic stress of the mother "überträgt sich" and affects brain development
  (his note numbers 119–120 not checked). He writes that "Vieles spricht
  mittlerweile dafür, dass das, was bisher als »schwieriges Temperament« ...
  bei so genannten Schreibabys bezeichnet wurde, weniger das Ergebnis erblicher
  Anlagen als das Resultat von stressreichen Lebensbedingungen des Ungeborenen
  ... ist" (p.237): claimed, and hurtful for parents of crying babies; off list.
  EEH in pregnancy: the same seven steps; the mother learns to notice stress and
  alarm in her body, belly breathing becomes a gauge of how she and the child are;
  many are tired and sleep after the first sessions and become more sensitive to
  pressure (p.237–238).
- **Birth and interventions:** treated as events the baby and mother carry, in
  four places. (a) Crying can trigger the mother's own birth fear; she hears her
  labour cries in the baby's crying, and with the helper's cord link can "die
  »vergessene« Geburtsangst kontaktieren, ohne erneut davon überwältigt zu
  werden" (p.202–203). (b) A mother after an emergency caesarean (low fetal
  heart tones) feels the same tightness in chest and throat each time the baby
  cries; she recalls the doctors speaking "sehr sachlich" (p.153–154). (c) A
  six-week-old who turns away when the head is approached: a birth by
  "Kristellern" and vacuum extraction with a large haematoma on the forehead;
  parents learn to respect the refusal and to approach the head slowly after
  resource building, "ohne ... Rückkehr in die schmerzhafte und überwältigende
  Vergangenheit" (p.229–230). (d) Caesarean section: "Immer mehr Hinweise
  verdichten sich, dass die Kaiserschnitt-Entbindung weder für die Säuglinge noch
  die Mütter der einfache und lockere Spaziergang ist" (p.242); babies are said
  to feel the cold of the theatre and removal "ohne durch die Wehen der Mutter
  zuvor erweckt worden zu sein", and "auf ihren Geburtskräften sitzen
  geblieben"; remedy: peristaltic "geburtssimulierende" pressure massages
  ("Bonding-Massage") by the parents within the first hour on the mother's belly,
  after which the newborns are said to crawl; the helper acts as doula for the
  father while the mother's wound is closed (p.242–243). He does not judge
  obstetricians or the need for intervention; he describes what it does to
  attunement.
- **First hours and days:** primary bonding is fragile in the first days; clinic
  midwives and nurses should integrate EEH into routine care; breastfeeding
  trouble is read as a chain of insecurity, tension and lost contact, with
  oxytocin as the mediator; the mother breathes into her belly after the baby
  is at the breast (p.238–241).

### Evidence stance

He says of the caesarean work: "Momentan handelt es sich hier lediglich um
beeindruckende Einzelfallberichte, die sich gut mit dem derzeitigen Kenntnisstand
der Bonding-Forschung verbinden, jedoch noch nicht verallgemeinert werden sollten,
bevor nicht ein fundierter Nachweis vorhanden ist" (p.244). Similarly for the
clinical postpartum use (p.239: "weitere wissenschaftliche Untersuchungen"). The
core model is a body-psychotherapy concept (Reich, Eva Reich's minimal-touch
tradition p.228) with neurophysiological borrowing (mirror neurons, polyvagal-like
language); warrant: claimed/reported. The crying hold is a contested practice:
parents are told to stop "Ersatzkontakt-Strategien" (p.193) while the baby is
held, stop signal agreed, and the helper present.

### Verified quotations

> Um den Anderen zu spüren, musst du dich selbst spüren!
— H1 p.123. gloss: To feel the other, you have to feel yourself. (psychological, claimed; the tagline of the method)

> Wer die Sprache der Babys sprechen möchte, muss langsam werden!
— H1 p.135. gloss: Whoever wants to speak the language of babies has to become slow. (psychological, reported)

> Die eigentliche Aufgabe der EEH besteht darin, Eltern darin zu unterstützen, sich der Intelligenz ihres Körpers anzuvertrauen.
— H1 p.123. gloss: The real task of EEH is to support parents in trusting the intelligence of their body. (psychological, reported)

> Die Mutter denkt an sich, sie vergisst sich nicht, und sie lässt auch nicht zu, dass der Stress im Kontakt mit dem Baby sie überrollt.
— H1 p.122 (about a mother returning to belly breathing). gloss: The mother thinks of herself, she does not forget herself, and she does not let the stress overrun her in contact with the baby. (psychological, reported; "lässt nicht zu" is a duty to avoid in the panel; offer as an example only)

> Dieser Ort am Körper des Neugeborenen ist wie ein Heimathafen.
— H1 p.152 (the baby's chosen safe place). gloss: This place on the newborn's body is like a home harbour. (psychological, reported)

> Dabei ist es nicht das Ziel der Arbeit, die aufgebrochenen Prozesse schön zu reden und zu harmonisieren.
— H1 p.238. gloss: The aim of the work is not to talk the opened processes beautiful or to harmonise them. (psychological, reported)

### Withheld

The sentence about "Schreibabys" being the result of stress before birth (p.237); the caesarean paragraph's "Spaziergang" and "Geburtskräfte" passages (p.242) for caesarean parents; "Plötzlich wird das Schreien der Kinder für die Eltern ein Zeichen ihrer erlebten Bedrohung" (p.203) is fine; the crying hold, without the framing of the helper and the stop signal, should not be shown as a practice for parents to do alone.

---

## K: Harms (Hrsg.), *Körperpsychotherapie mit Säuglingen und Eltern* (K1)

K1: Thomas Harms (Hg.), *Körperpsychotherapie mit Säuglingen und Eltern.
Grundlagen und Praxis*, Geleitwort Manfred Thielen, Psychosozial-Verlag, Gießen,
e-book 2016 (print ISBN 978-3-8379-2389-6; the year of the print edition is
not stated in the front matter I saw). File
`extracted/womb/harms-koerperpsychotherapie-saeuglinge_OCR.txt`, 1.0 MB, 459 file
pages; printed page = file page − 2. Locators are file pages. Register
psychological, with biodynamic/Reichian and psychoanalytic strands; warrant mostly
reported. Flat copy exists.

**Chapter list** (printed page): Geleitwort Thielen (9); Harms, introduction (13);
Janus, prenatal-psychological views (41); Matthew Appleton, "Jedes Baby hat eine
Geschichte zu erzählen" (53); Regina Bücher, the integration of pre- and perinatal
experience after Ray Castellino (73); Klaus Käppeli, "Die Kaiserschnittgeburt" (91);
Antonia Stulz-Koller, toddlers as pacemakers (115); **Franz Renggli**, "Ein Baby
weint die Tränen seiner Eltern" (129); Harms, Emotionelle Erste Hilfe (143);
Mechthild Deyringer, "Bindung durch Berührung", developed from Eva Reich's
butterfly massage (181); Diederichs/Mathea/Weiffen, traumatic birth experience
(209); Gerd Poerschke, fathers (227); Sabine Trautmann-Voigt, Bonner Modell der
Interaktionsanalyse (243); Thomas Greil, Body-Mind Centering (267); Christine
Hausch, Aucouturier (299); Peter Geißler, video micro-analysis (321); Doris Lange,
functional relaxation (335); Petra Saltuari, functional relaxation and art therapy
with high-risk pregnancies (353); Rudolf Merkel, craniosacral osteopathy for infants
(377); Dirk Beckedorf, Tomatis listening therapy (407); Wagenknecht/Meier-Gräwe,
early help (431). No chapter by Terry, Emerson or Eva Reich herself; Castellino
appears through Bücher (his student), Emerson and Terry through Appleton, Renggli
and Bücher; Eva Reich through Deyringer and Harms.

**Read:** Geleitwort p.11–12; Bücher p.75–84 in full, 85–92 by keyword; Käppeli
p.93–97, 101–103, 113–115 and keywords; Appleton p.55–58, keyword on 59–74;
Renggli p.131–132, 134–135, 138 and keywords on 133–145; Deyringer p.183–188 and
keywords on 189–210; Diederichs p.211–212 and keywords; Saltuari p.355–357
and keywords; Janus p.43 and keywords. **Not read:** the other chapters (Harms's
introduction and EEH chapter largely duplicate H1; Stulz-Koller, Poerschke,
Trautmann-Voigt, Greil, Hausch, Geißler, Lange, Merkel, Beckedorf, Wagenknecht
only as titles), so "all chapters on prenatal and birth experience" is only
covered for the six named.

### Castellino through Bücher (what it adds to notes 01, 08)

- Orientation to health: below trauma lies "die innewohnende Gesundheit, der
  »Blaupause« oder »Original Matrix«" (p.77, after Sills 2001); the aim is that
  the family identifies with health, not with the trauma (p.77). Work goes "von
  innen nach außen", slowly; with Levine's pendulation and titration: "Wir gehen
  nicht mitten hinein ins Trauma, sondern berühren nur die Schwelle" ("leading
  edge", p.77). Biodynamic/biokinetic lineage: Polarity (Randolph Stone),
  craniosacral (Sills), Emerson; Levine's Somatic Experiencing.
- Family, not only the baby: the baby cannot tell its own experience from the
  mother's ("sein eigener Körper als innerer Körper und den Körper der Mutter als
  seinen äußeren Körper", p.78); three experiences and three histories meet;
  both parents are invited, "Väter unterschätzen oftmals die Wichtigkeit ihrer
  Rolle" (p.78).
- Eight Leitgedanken for social safety (p.79–84), seven by Castellino (with White,
  2013) and one placed first by Käppeli: welcome, mutual support and
  collaboration, choice, short frequent eye contact, touch and attention,
  pausing, self-care, permission to speak about others (the last two on p.83–84).
  Practice: announce a touch with eye contact and move toward the baby slowly;
  a baby shows yes by leaning into the hand, no by turning away or pushing the
  hand; dissolve touch and attention slowly and say "Jetzt gehe ich mit meiner
  Aufmerksamkeit" (p.81); stop together when someone cannot stay present (p.82);
  speak with the baby, not about it (p.84); "Wir begegnen den Menschen in dem
  Tempo, indem sie sich zunächst am sichersten fühlen" (p.88).
- Cases: a birth that stalls at the start of a turn when the baby shows it, the
  mother who did not want a caesarean is asked what she feels and relaxes (p.83); a
  baby with delayed crawling (p.84–86); movement slowed by the therapist matching
  the baby's tempo (p.87–88).
- Evidence: reported cases; no data; the chapter is a teaching summary of
  Castellino's lectures and unpublished notes (footnote p.75).

**Quotable, verified (flat), warm and blame-free:**

> Jeder Mensch ist so willkommen, wie er ist.
— K1 p.79 (first Leitgedanke, Bücher after Castellino). gloss: Every person is as welcome as they are. (biodynamic/psychological, reported)

> Ein authentisches »Nein« unterstützt sehr viel mehr als ein angepasstes »Ja«.
— K1 p.80. gloss: An authentic "no" supports much more than an adapted "yes". (reported)

> Wir gehen nicht mitten hinein ins Trauma, sondern berühren nur die Schwelle
— K1 p.77. gloss: We do not go into the middle of the trauma, we only touch the threshold. (reported; Castellino's "leading edge")

> Ich kündige es an und mache ganz langsam.
— K1 p.81. gloss: I announce it and go very slowly. (reported; before touching a baby)

### Käppeli: the caesarean

Käppeli describes phases of the section (anaesthesia, opening the five layers of
the abdominal wall and uterus, lifting the child out, cutting the cord,
"unvollendete Geburt" and bonding; p.98) and what children are said to show:
startle at a ball or a car, grief at a balloon flying away (read as the
early cord cut, p.101), asthma that went after the girl's account of seeing the
"open belly" was acknowledged (p.102). Claims: cutting the cord while it still pulses
is "nicht nur schmerzhaft, sondern ... eine abrupte Trennung" and cord blood
of section babies has lower catecholamines (cites Korte and Siegmund 2004, p.101);
without labour there is a "Schock für das gesamte Nervensystem" (Jane English, p.94);
the birth is "nicht geschlossen" (Gestalt, p.101); many mothers after a planned
section "tun sich besonders ... schwer, sich über ihr Kind zu freuen" because
oxytocin is not released (p.102). The sections rate: Switzerland 33.3 % in 2011,
Germany 31.7 % in 2012 (p.93). He lists medical indications fairly (absolute and
relative, p.95). How he speaks to the baby is a model of non-blaming
address: "Ich werde jetzt näher kommen und dich an deinen Füßchen berühren. Du zeigst
mir, ob das für dich geht oder nicht" (p.96) and "Jetzt geschieht gar nichts, was
du nicht willst" (p.97). Evidence: his own practice, a DVD; footnote says the
research outline is unpublished (p.115 references). **Hurtful** for caesarean
parents (the "unvollendete Geburt", the mother who cannot rejoice, the cord cut);
off the quote list apart from English's closing line, which is a resource:

> Beim Kaiserschnitt geht es um die Begrüßung eines neuen Menschen, nicht um eine Operation
— K1 p.113 (Jane English, quoted by Käppeli, translated by him). gloss: A caesarean is about welcoming a new person, not about an operation. (psychological, claimed; frame for the room)

### Renggli in K1 (compared with R08, R13)

- Opens with a family where the father had also been a "Schreibaby" because his
  mother was grieving her dead father in pregnancy ("die Tränen seiner Mutter
  weinte", p.131); the mother was a premature baby separated for 14 days; a
  great-grandmother who fled and was "wahrscheinlich auch vergewaltigt" (p.132).
  Multi-generation trauma is the thesis (p.139, p.141): wounds "haben ihren
  Ursprung immer ein bis zwei oder gar mehrere Generationen früher".
- He gives a lineage list he calls research: Rank, Grof (LSD, onion layers), Frank
  Lake (patients under LSD who learned from their parents that they were
  abortion-attempt survivors; Lake's discovery that the first life period "begonnen
  mit der Zeugung bis hin zu dem Moment, in dem die Eltern die Schwangerschaft
  bemerken" is basic, p.134), Barker's fetal programming, Van den Bergh,
  Piontelli, Chamberlain's six-year-olds in hypnosis (p.134–135). Compare note 06
  and 14: Piontelli is cited here for a stronger claim than her data carry.
- A spiritual frame: "eine Seele, welche aus dem Jenseits kommt", van Lommel's near-death
  work as evidence for consciousness before conception and after death (p.136);
  "volles Bewusstsein eines Kindes, seit seiner Zeugung" (p.137). Warrant: claimed;
  anthroposophic/cosmological.
- Parents: "Je heftiger seine »Symptomatik«, desto mehr haben sie »ihren eigenen
  Körper verlassen«. Für das Baby eine katastrophale Situation: »Niemand zu
  Hause!«" (p.138): a phrase that will read as blame to a parent of a baby who cries
  much; off list. The same page: he asks parents what they feel in their body when
  the baby cries and "ob ich ihr schmerzendes Herz berühren oder eine Hand auf ihren
  harten Bauch legen darf" (p.138); same hand-on-belly-with-permission as R13.
- Wording: the stronger claim than R13: "Alle heftigen Gefühle, Ängste und Konflikte
  wie auch starke Schmerzzustände und entsprechende Krankheiten haben eine wichtige
  Wurzel oder Quelle in der pränatalen Phase" (p.135; R13 says "Alle ... haben ihre
  Wurzeln"; here "eine wichtige Wurzel").

### Appleton

Babies "erzählen" their story in body language (BKS, "Babykörpersprache", after
Terry 2009): hands that touch contact surfaces of the skull and move along contact
paths, mimicking where the head was pressed in birth (p.56); Emerson's four stages
of birth from the baby's view, the fourth running until the family can rest
"ohne Interventionen durch medizinisches Personal" (p.56); Larimore and
Farrant (1995) describe "sieben Körperbewegungen" tied to sperm, egg and
implantation of the blastocyst; Emerson (2004) and Terry (2005) extend the map
(p.57). Evidence statement: "Es ruft bei vielen Menschen Skepsis hervor" that cellular
experiences resonate with the psyche; the basis of the claim is "das kontinuierliche
Auftreten" of such body language in sessions and workshops (p.57): clinical observation
only. Appleton also states that physicians and scientists ("Ärzten und Wissenschaftlern", OCR: "Arzten") generally hold babies
do not feel birth pain or remember it and that this rests on an outdated view of memory
(p.55), without cited counter-studies in the lines I read. Warrant: claimed/reported.
Hurtful: "die Babys ... mit den ... 'Geschichten' alleine gelassen werden" (p.58) can
read as a verdict on parents.

### Deyringer: Eva Reich

"Bindung durch Berührung", from Eva Reich's butterfly baby massage and gentle
bioenergetics (p.184). History as the text gives it: Eva Reich (b. 1924) worked at
her father's Orgonomic Infant Research Center in the early 1950s; at the Harlem
Hospital premature ward in 1950 she tried to reach "geschockten, verängstigten, in
sich zurückgezogenen kleinen Menschen" with gentle vegetotherapy; at that time
opiates in labour and short narcosis left mothers and babies groggy for hours or
days and mothers and infants were separated for hygiene (p.185); touches that
simulated the passage through the birth canal "aktivierte die zurückgezogenen
Kinder" (p.186); as a country doctor in Maine from 1952 she attended home births,
"Mothering the mother" became part of the work and births were "schmerzarm" which
she attributed to protection and undisturbed surroundings plus vegetotherapeutic
preparation (p.186). In the 1970s she and Amelia Auckett fixed a sequence of light
strokes (p.187); the later complaint that technique replaced presence and
communication (p.187). Evidence: historical narrative and clinical experience.

### Diederichs et al.: traumatic birth

The only measured figures in the book segment I read: 34 % of mothers (n = 103)
reported traumatic experiences four weeks after birth (Soet et al. 2003) and 21.3 %
(n = 211, Davies et al. 2008); clinical PTSD prevalence 1.5–5.6 % (p.211–212).
Causes named: negative caesarean experiences, many interventions, long painful
births, powerlessness, lack of information, negative interaction with staff,
mismatch between expectation and event. The wording toward mothers is the best in
this volume: "Diese Dynamik gilt es zu verstehen und die Mutter nicht pauschal zu
verurteilen" (p.212); mothers stop speaking about the birth when the surroundings tire
of it, which weighs on bonding (p.212). Warrant: measured (prevalences), inferred
(effect on interaction); register empirical-psych.

> Diese Dynamik gilt es zu verstehen und die Mutter nicht pauschal zu verurteilen.
— K1 p.212. gloss: This dynamic must be understood and the mother not condemned across the board. (empirical-psych/psychological, inferred)

### Saltuari: high-risk pregnancy

Art therapy and functional relaxation for women in hospital with complications;
she lists the feelings of pregnancy without blame (doubts about the body, fear of
miscarriage, guilt at ambivalence or at complications, powerlessness at bed rest,
p.355–356) and says the hospital gives medical care but "wenig bis gar keine Zeit"
for the psyche (p.356). One session: inviting the baby to change position, "Platz
zu machen" (p.365); turning to one's own wishes lets the mother "auf eine positive
Entwicklung ausrichten" (p.366). Fit for a register entry on pregnancy under
threat; not read in full.

### Janus (K1 chapter)

Opening: prenatal psychology grew out of adult therapy; the ISPPM (founded 1971)
as a protective forum (p.43); rooming-in replacing separation after the 1970s
(p.44); a section on why early life was neglected (p.45). Only opening pages and
keywords read; no moment content beyond the volume J.

### Wording toward parents across K1

Best: Bücher's "willkommen, wie er ist", the right to a "no", and pausing; Käppeli
speaking to the baby, asking permission; Diederichs "nicht pauschal zu verurteilen".
Worst: Renggli's "Niemand zu Hause", Käppeli's "unvollendete Geburt", Appleton's babies "alleine gelassen".

---

## Summary of the lineage (≤ 400 words)

Five sources, three registers. (1) The Janus volume (1991) is a conference
volume of single-setting reports (psycholytic, hypnosis, primal, holotropic,
art, music, Pesso, body and regression therapies, psychoanalysis, psychosis,
special education, adoption, midwifery, culture). Each author reports that early
experience "appears" in the setting's own medium: as symbol, body posture, dream,
sound, movement. The editor himself calls the field "erst eine Zeit von
Erkundungen und ersten Systematisierungsversuchen" and warns against a
"regressives Ideal eines zeitfreien ... Glückszustandes". The evidence is
case report; the strongest "proof" claim (Dowling on Chamberlain's hypnosis
studies) is qualified in the same chapter. The most useful chapters for the
atlas are practical: Braasch (midwife; ask parents about their own birth; talk the
birth through afterwards; the hairdryer), Vogel (a warm, red-lit, water-borne
sound room), Lamby (the therapist as interpreter for adoptive parents),
Eichenberger (non-blaming wording), Pesso (being received as the frame).
(2) Harms (2008/2016) and his volume (2016) are the body-psychotherapy line of
crying babies: Reich's energetic bridge, a "cord" link, self-attachment
through belly breathing, slowness, and a hold in which the baby's crying is
accompanied. His claims are stated as case reports and he says so. (3)
Auhagen-Stephanos is a psychoanalytic fertility-clinic practice that moves the
"talk to your unborn child" back to before conception and into the laboratory; the
lab beginning and the two-week wait are described largely in the patients' own
words. Her position is criticism of the clinic's technical language, not of the
women or of IVF as such, though she cites authors who condemn it and she claims
a psychological cause of infertility that the atlas must not repeat. (4) Renggli
2008 and 2013: couple and baby cases, claimed universal pre-natal root, the only
Terry-seminar sperm/egg images held.

Two cross-cutting findings: the Janus authors, Harms and Auhagen all place the
therapist's *own* steadiness and the parents' body as the first move, and all of
them also carry statements that put cause on the mother's state.

## Moments

Using ids from `../catalog/MOMENTS.md`. For each moment: what appears (register,
warrant), what it can mean, what helps, quotes, cues. Quotes are those already
given above with locator; they are repeated by reference unless one is added.

### pre.ancestral / pre-conception (new: `pre.psychic-baby`)

- Happens: before conception a person already has a "first, if vague, shape" in the
  parents' wish ("psychische Babys, von denen man träumt", after Alizade; A1
  p.45–46). Psychological, claimed. Family history re-appears in pregnancy: the
  mother's own prenatal time "meldet sich" (A1 p.86); multi-generation trauma
  (K1 Renggli p.131–141).
- Can mean: the child as a "Ersatzkind" after lost babies (R08 p.2; Pesso p.142);
  Pesso: war and persecution at conception and pregnancy narrow later resilience
  (J2 p.140). All claimed; all bereaved-parent-sensitive.
- Helps: "Mothering of the Mother" before and during pregnancy (H1 p.193; Eva
  Reich K1 p.186); the doctor's talk (A1 p.103); Eichenberger's mothers' group
  (J2 p.5).
- Quote: "Ein Mensch nimmt, so meine ich, präkonzeptionell mit dem Wunsch seiner
  Eltern nach ihm bereits eine erste, wenn auch noch vage Gestalt an." — A1 p.45
  (psychological, claimed; verified). Carries a hidden hurt for unwanted pregnancies
  and for women who never wished; I would not use it alone.

### con.intercourse, con.encounter, con.fusion

- Happens: images only. R08 p.2–4 (record above): devouring egg / sperm without
  choice; rejecting egg / desperate sperm; corrected: "eine Eizelle, die offen ist,
  um zu empfangen, ohne dabei zu verschlingen" (R08 p.4). Brian's egg journey as a
  golf ball landing softly in grass (R08 p.9). Veldman's "Gameten ... mit dem
  Liebesbegehren seiner Eltern vorgeladen" (J1 p.25). Appleton: seven universal body
  movements for sperm, egg and implantation (Larimore and Farrant 1995; K1 p.57),
  not read at source. Registers: psychological/artistic; warrant: claimed (seminar
  imagery; no test).
- Can mean (as stated): "Wenn ich mein Herz öffne ... dann sterbe ich" (R08 p.3)
  as a lifelong formula from the conception experience.
- Helps: corrective imagery in a workshop; the author's wording is "heilsame und
  ideale Erfahrungen" (R08 p.4).
- Cues: slow, soft landing (R08 p.9); the egg "gierig verschlingend" or "abweisend"
  are strong images; do not animate as default.

### con.assisted (proposed in the table; filled here)

- Happens, lab side: eggs retrieved and sperm prepared, germ cells brought together,
  embryos graded 1–4, one or more put in "mit einer Pipette" (A1 p.71); count-down
  of injections and ovulation trigger (A1 p.72); frozen embryos waiting
  (A1 p.109). Mother's side: see section "Conception in the laboratory".
- Can mean (sources disagree): claimed first-trimester trauma of technical
  conception (A1 p.73–76, via Terry, Verdult, Van der Wal) *versus* questionnaire
  studies that find no group difference (Golombok, in A1 p.77: "keine besonders
  auffälligen Abweichungen"); Veldman asserts harm (J1 p.26) and asks "welche
  Engramme der Frustration und Traumatisierung auf diese Weise gesetzt werden". The
  measured literature in A1 contradicts the strong claims. Register
  psychological; warrant contested.
- Helps: naming the clinic's language and giving the parents's inner life a place;
  "Zeugen der Zeugung zu sein ... im Labor" (A1 p.96); a saying goodbye if the
  pregnancy does not come (A1 p.103); telling the child its origin with the words
  "du bist mein Kind" (A1 p.151–153).
- Quotes: A1 p.67, p.78, p.96, p.103, p.151 (above).
- Visual cues: the "kalte Labor" where eggs lie "allein ... hilflos" (A1 p.79: a
  patient; hold); the golden and silver threads toward two small bubbles (A1 p.108);
  Bernsteinkugel, Frühlingswald, Beduinenzelt (A1 p.107–109).
- Hurt: nearly the whole of A1 ch.3 and J1 p.26–27; the atlas has to carry the
  Auhagen framing (no condemnation of the people; the clinic's language is the
  object).

### tube.* and imp.hatching / imp.implantation

- Happens: the blastocyst's free-moving stage and attachment (Wasdell J3 p.136);
  "Einbettung in der Wand des Uterus", "verwurzelt in dem Leben und Gewebe der Mutter"
  (Pesso J2 p.140; metaphor, stated as such); the group "Einnistung" of a new member
  (Lampart J2 p.85); R08 images of "Einnistung" in the forehead (Emerson's map; R08
  p.11–12). Auhagen: "Einnistungskampf" to "Einnistungstanz"; letter to the
  embryos with threads (A1 p.88, p.108).
- Can mean: Pesso: insecure implantation "kann zu einer Fehlgeburt oder natürlichem
  Abort führen" (J2 p.140): **hurtful**; Auhagen: attitude changes implantation
  chances (A1 p.79): **hurtful, claimed, to be kept off**; Renggli: guilt of "nicht
  da sein dürfen" in the forehead (R08 p.11).
- Helps: the welcome image, the invitation, a soft landing (R08 p.9).
- Cue: tempo "unendlich langsam" (R08 p.9: the golf ball).

### imp.twin-loss

- Happens: a twin brother felt in primal therapy (J2 p.47); Pier's twin as "tote
  Hülle" (fetus papyraceus) after body contact in a seminar (R13 p.3). Claimed.
- Can mean: lifelong fear of death, grief (R13 p.3).
- Helps: being held in the group, tears (R13 p.3).
- Note: both are single reports; note 11 and 02 hold more.

### emb.discovery

- Happens: Lake's discovery through Renggli, K1 p.134: the first life from conception
  to the moment parents notice the pregnancy is basic; Auhagen's first dialog after a
  positive test: "Vorher habe ich gedacht, ich darf mich nicht freuen, weil etwas
  schiefgehen könnte. Aber wenn etwas schiefgeht, habe ich wenigstens ein paar Tage
  lang Freude gehabt." — A1 p.104 (a patient; reported; verified; the second
  sentence is a gentle permission for people who fear a loss).
- Helps: joy as permitted even if the pregnancy may be lost.

### fet.senses, fet.umbilical (band), fet.third-trimester

- Heartbeat as the earliest, most constant stimulus; the heart-sound sedates
  newborns (Vogel J3 p.83, citing Peiper 1925, Salk 1960; Benenzon): empirical-psych
  tradition, partly measured. Accuracy flags: Vogel's hearing "ab der 27. Woche"
  (J3 p.82) and Lamby's "ab der 20. Woche ... genauso durchstrukturiert wie von
  Erwachsenen" (J3 p.96) both disagree with the 16–26 week range in note 06; do not
  cite either number.
- The mother's emotions reach the child by heart rate, breath, hormones, voice
  (Lamby J3 p.99). Stress in pregnancy: Auhagen cites Van den Bergh, Schwab,
  Verny, the Konstanz violence study (methylation of the glucocorticoid receptor
  in 10–19-year-olds; A1 p.51–52, p.57) and a 373-woman study of alpha-amylase and
  29 % lower fertility (A1 p.42): measured, secondhand, not checked against the
  originals. Harms: chronic stress "überträgt sich"; "schwieriges Temperament" of
  crying babies partly stress before birth (H1 p.237): claimed; hurtful.
- Pesso: little space in the last months, felt as "ein erstickender Platz" (J2 p.141);
  Lampart: ideal conditions "schwerelos und entspannt im gleichbleibenden warmen
  Wasser" (J2 p.80).
- Quote: "Der Fötus schwebt schwerelos und entspannt im gleichbleibenden warmen Wasser."
  — J2 p.80 (Lampart; verified). Psychological/claimed; an image of the ideal, not a
  measurement, and a stumbling block for those with a stressful pregnancy.
- Helps: Vogel's room (warm water bed 25–35 °C, red dimmed light, heartbeat,
  intrauterine sound, sea noise; J3 p.83–88); Harms' belly breathing as a gauge
  during pregnancy (H1 p.238); Saltuari's art with relaxation in hospital (K1 p.355–366).

### birth.onset – birth.emergence

- Happens: Grof's four phases (ocean, closing-in, struggle, rebirth; J2 p.49);
  Veldman: the child "bahnt sich aktiv seinen Weg" and the mother opens the gate with
  her feeling (J1 p.23–24); Emerson's four stages seen from the baby's side and the
  hands tracing the contact surfaces (K1 p.56); the mother hearing her labour cries
  in the baby's crying (H1 p.202). Registers: psychological, biodynamic; warrant:
  reported/claimed.
- Can mean: Braasch: a mother whose own birth was an emergency caesarean gets
  breathlessness when asked to breathe consciously; women born easily at home trust
  birth (J3 p.109–110): reported, no counts.
- Helps: "Zeit und Ruhe und die kontinuierliche Betreuung während der Geburt"
  (J3 p.111); one midwife for one woman; "Die Mutter kann ... dem Kind den Weg
  ebnen" (Veldman J1 p.24) as a hope, not a duty.

### birth.interventions, birth.complications

- Happens, as the sources describe it: vacuum and "Kristellern" with a haematoma
  (H1 p.229); emergency section after bad heart tones (H1 p.153–154); caesarean
  phases (K1 p.98); forceps and anaesthesia remembered in primal work (J2 p.46); opiates
  and narcosis in 1950s clinics left mothers and babies groggy (K1 p.185). Measured:
  34 % of mothers (n = 103) and 21.3 % (n = 211) traumatic birth experience at four
  weeks, clinical PTSD 1.5–5.6 % (K1 p.211–212; secondhand).
- Can mean: babies are said to show a start of struggle, a startle, a refusal of
  touch to the head, "auf ihren Geburtskräften sitzen geblieben" (H1 p.229, p.242);
  Käppeli's "unvollendete Geburt" (K1 p.101). All claimed; all hurtful to parents who
  had these births.
- Helps: asking parents about their own births and talking the birth through later
  (J3 p.109, p.112); the hairdryer; peristaltic "Bonding-Massage" on the mother's belly
  within the first hour after a section (H1 p.243; "Einzelfallberichte", p.244);
  the caesarean as welcome: English via Käppeli (K1 p.113); a therapist who asks
  permission, announces touch and moves slowly (K1 p.81, p.96–97); not
  condemning the mother (K1 p.212).

### post.cord, post.reception, post.self-attachment, post.separation

- Happens: first hours on the belly with heartbeat, then washing, weighing, eye
  drops, vitamin K, separation after two hours, bathing and "Piekser"
  (Braasch J3 p.112–113: the clinic routine as she describes it in 1991); gently born babies: "Offene Augen und
  Hände, Blickkontakt, entspanntes friedliches Aussehen" (J3 p.113). Cord clamped while
  still pulsing, called "abrupt" separation (K1 p.101, one source, low catecholamine
  claim). Veldman: at birth "existo" becomes "ego sum" if the parents confirm (J1
  p.25). Pesso: adoption right after birth, the child "notices" voice, heartbeat and
  breath are different (J2 p.143): claimed; hurtful to adoptive and birth parents.
- Helps: Braasch's warm air and quiet; Lamby's interpreter (J3 p.103); Harms'
  Wochenbett with "Mothering of the Mother" (H1 p.239).
- Quotes: Braasch p.112, p.113; Lamby p.103; Veldman p.25.

### post.crying, post.carried

- Happens: Harms: crying baby and exhausted parent amplify each other (H1 p.67);
  the parent's body response (breath held, lump in throat, H1 p.125); a six-phase
  release; Renggli: the baby weeps "die Tränen seiner Eltern" (K1 p.131); R13 cases.
- Helps: self-attachment, slowness, safety station, "Mothering of the Mother", the hold
  with agreed stop signal, working with both parents.
- Quotes: H1 p.123, p.135, p.152, p.238; R13 p.6.

### post.premature

- Happens: preterm babies' hands and feet as places that were pricked, so touch
  starts where the baby chooses (H1 p.152); the preterm Sandro in the incubator for
  eleven weeks, then in the first session shows through crying and arms what he lived
  (K1 p.96–97); Eva Reich on a premature ward in 1950 (K1 p.185). Parents' "ganze
  Odyssee" and withdrawal from touch (H1 p.148).
- Helps: asking the baby; the parent's own safe place first; the hand at the chosen
  spot as "Heimathafen" (H1 p.152).
- Hurt: Sandro's text speaks of "Verlassenheit im Brutkasten"; parents who visited
  daily are named as present but the passage still reads as loss.

## Design implications for the atlas

1. **Offer the practices, not the verdicts.** The best held material for the "what
   helps" third of each entry is practice with a method attached: Braasch's
   question about the parents' own birth and the talk afterwards; Vogel's room
   (temperature, red light, water, heartbeat); Harms' safety station (the person
   finds the place the hand may be); Bücher's "announce it and go very slowly"; Lamby's
   interpreter; Käppeli's address to the baby. None needs a causal claim.
2. **Keep three things off every conception, implantation and pregnancy entry:** (a) any
   statement that the mother's attitude, fear or hostility changes implantation,
   causes miscarriage or infertility (A1 p.79, p.97; Pesso J2 p.140); (b) any sentence
   that tells a person their egg, sperm or conception was hostile (R08 p.2–3) unless
   framed as one participant's seminar image; (c) the IVF/surrogacy condemnation (J1
   p.26–27; A1 p.68–70). The atlas can say what the sources say *the clinic* does and
   what mothers report, in Auhagen's words, with the competing measured finding
   (A1 p.77) beside it.
3. **Mark each claim with the author's own evidence statement where one exists.** The
   authors hand over usable hedges: Harms "Einzelfallberichte ... nicht verallgemeinert"
   (H1 p.244), Janus "erst eine Zeit von Erkundungen", Reiter "Ein Evidenzgefühl
   alleine ist ... problematisch", Dowling "bedürfen sorgfältigerer Überlegungen",
   Appleton "Es ruft bei vielen Menschen Skepsis hervor", Pesso "Metaphern und Bilder".
   Show them as a line of text under the claim.
4. **IVF path as its own sub-timeline** (`con.assisted`): lab, transfer, two-week wait,
   result, with the mother's voice from A1 p.79–82 as primary material, with
   consent-style framing ("a woman in treatment said"), no cause attached. The
   least contestable core: the clinic speaks in a technical language, nobody
   asks about the inner life, the two weeks are a countdown; being heard helps.
5. **Pace as content.** Harms: "Wer die Sprache der Babys sprechen möchte, muss langsam
   werden!"; Bücher: slow tempo lets people reach the body; R08 Brian's golf ball
   "unendlich langsam". The atlas's own tempo can carry this.
6. **Birth entries need the interventions without verdicts.** What is well attested
   (the traumatic-birth prevalences in K1 p.211–212) is a thing that happens to many
   mothers; what is claimed (what the baby shows) must be marked. Caesarean parents
   need a welcome line (English via Käppeli).
7. **Do not use the numbers about hearing from Vogel or Lamby.**

## Cautions (contested claims, contradictions, safety)

- **IVF and donor gametes.** Veldman (J1 p.25–27) and Auhagen (A1 p.67–76) assert that
  technical conception disturbs the first trimester; Auhagen's own source (Golombok,
  A1 p.77) found no group difference in questionnaires, and the rest is from clinicians
  who saw children and parents who came to them (selected). Auhagen also writes
  that women who need IVF often "betreten ... vorgeschädigt den Kampfplatz" (A1 p.78)
  and that the loving attitude "verbessert" egg quality and implantation (A1 p.79):
  contested, unsupported by a trial. Any entry on IVF has to say these are contested and
  has to carry no cause.
- **Abortion and lost pregnancy.** Betzendahl (J3 p.33–42: abortion survivor), Bolle,
  Scheffler, Strobel (children of mothers who tried), Sahlberg (J2 p.54: the aborted
  sister), Elisa (A1 p.143–145: "zwei Menschen umgebracht", "Leichen"), R08 p.11, p.15
  (father wanted an abortion). The Auhagen/Elisa passage is the one most likely to
  injure; none is on a quote list.
- **Bereaved parents, parents of ill or disabled children.** Pesso (J2 p.142 on a
  pregnancy after a loss; the child feeling it stole the dead sibling's place), Damm
  (endometriosis from perinatal trauma), Raffai (psychosis as regression), Hollweg
  ("prima causa"), Renggli R13 p.6 ("desto eindeutiger ist die Ursache ... in der
  Schwangerschaft"), Harms H1 p.237 (crying babies and prenatal stress). Vogel's room is
  a resource for disabled children and the only chapter that reads as one.
- **Caesarean parents.** Käppeli, Harms p.242.
- **Placing for adoption, donor eggs.** Pesso p.143; Lamby. The Lamby chapter is the
  kind one (the baby's cry is the baby's message); Pesso's line that adoption right
  after birth is a "Schock" is not.
- **Contradictions inside the cluster.** Harms says he finds causes in the
  parents' stress and resources, "sehr unterschiedlich"; Renggli says he "nie"
  found the cause in the present relationship and puts everything in the parents' own
  early wounds. Käppeli and Harms both explain crying and withdrawal in caesarean
  children by the section; Braasch says long hard births give calm babies for two
  days and a reaction afterwards. Auhagen takes Van der Wal's "biogewaltsam" view of
  IVF as a consensus ("im Konsens") that she does not source.
- **Reliability of the "proof" claims.** Dowling, citing Chamberlain, states that
  hypnotic birth memories were proven real (J2 p.32); he also writes that the hypnotist's
  suggestions steer (J2 p.34). Chamberlain's design (comparison of children's hypnotic
  stories with mothers' accounts) is described by Renggli (K1 p.135) as "deckungsgleich".
  Note 06 and 14 hold the critical literature; I did not re-check.
- **Metaphysical claims:** babies "aus der geistigen Welt" (R13 p.6); a soul that
  "aus dem Jenseits kommt" (K1 p.136); Pesso's "Arme Gottes" (J2 p.134). Mark as
  anthroposophic/cosmological.
- **Practice risk.** The crying-hold is not self-help; Harms agrees a stop signal and
  presence. R08's couple workshops use regression exercises with non-professionals as
  "Naturtalente" (p.7); trauma work between partners without a supervisor is a risk the
  atlas should not recommend.
- **OCR.** Quotation marks in the Janus volume are mangled (`¿`, `'`); quotes above have
  been checked against flat text; check "ß"/"ss" before reuse.

## Leads (sources cited in J1–K1)

Held items carry their note or directory; the rest are not held.

- Chamberlain 1980, 1982 on hypnotic birth memory (Dowling, J2 p.32): not held (his IJPPPM papers PP_04_3-4, PP_05_4, PP_12_4 and *Windows to the Womb*, note 68, are held).
- Veldman, Haptonomie (J1 p.28 notes): not held as cited; his IJPPPM papers PP_04_1-2 and PP_06_1 are held. Terruwe and Bastiaans are not held.
- Hidas and Raffai, *Nabelschnur der Seele* (2006): not held; the English *Prenatal Bonding Analysis: The Invisible Umbilical Cord* (2022) is held (note 06). Raffai 2015 (A1 p.85–86), the claim of preterm birth falling from 10 % to zero: not held.
- Quagliata 2006 (A1 p.35): not held.
- Verdult 2014 and Terry 2004, 2014 on IVF children (A1 p.74–76); Terry 2005, 2009 on Babykörpersprache (K1 p.57–58); Larimore and Farrant 1995 (K1 p.57); Emerson 2004b: not held.
- Golombok 1998, 2001 and Berger 1997 on IVF children (A1 p.77): the measured studies to fetch before any entry on `con.assisted`; not held.
- Soet et al. 2003, Davies et al. 2008 (K1 p.211): traumatic birth prevalence; not held.
- Korte and Siegmund 2004 (K1 p.101): cord blood catecholamines and caesarean; not held.
- Renggli 2013, *Das goldene Tor zum Leben* (the source of the cases in R13): the book is not held; his 2015 lecture "Das goldene Tor zum Leben" is held (`renggli/`).
- Frank Lake's LSD work (K1 p.134), with the claim that patients learned of abortion attempts from their parents: the LSD papers are not held; Lake's *Tight Corners* is held (LAK81, note 76).
- Castellino and White 2013 (the seven principles; K1 p.79): the Kate White interview "The Principles" (JPPPH 27-3, 2013) is held (`castellino/`; note 08).
