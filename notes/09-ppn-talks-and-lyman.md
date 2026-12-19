<!-- SPDX-License-Identifier: CC0-1.0 -->

# PPN talks and workbooks — Lyman, Ikegawa, Browne, and the ourbirthjourney / Prenatal Alliance transcripts

Reading report against `library/`. Every verbatim quotation below was matched
against the flat file with `flatgrep.py` (one hit unless noted). Locators:

- Books (LY, IK): printed page number (`p.`), taken from the page numbers that
  are embedded in the text extraction (they sit at the foot of each page).
- Browne (BR): the file carries no page numbers, so `L…` is the line in the
  extracted file.
- Transcripts: `<id>, [hh:mm]` plus the word "transcript". They are machine
  subtitles: filler words ("uh", "um") and mis-hearings are left as they are in
  the quotations; speaker attribution is given only where the context makes it
  certain. The Coy and Machin files contain literal `\h` artefacts inside
  sentences; those two were verified against a copy with `\h` replaced by a
  space (copy in a temp directory, not in the repository).
- Curly quotes are as in the source.

Default standing for this cluster unless a line says otherwise: register
`psychological`, warrant `reported` (client, parent or practitioner report) or
`claimed` (theory or outcome statistic stated without a method). Only claims
that a talk attributes to an outside study are marked `empirical-psych`, and
those are second-hand.

## Sources read

| id | author, title, year | file (under `library/extracted/doku/`) | size | read how |
| --- | --- | --- | --- | --- |
| LY | Bobbi Jo Lyman, PhD (Chair, Prenatal and Perinatal Psychology programme, Santa Barbara Graduate Institute; editor of the Journal of Prenatal and Perinatal Psychology and Health), *Prenatal and Birth Memories: Working With Your Earliest Experiences to Help Your Life Today. A Workbook for Clients, A Practice Manual for Clinicians*, 1st ed. 2007 | `Prenatal_and_Birth_Memories:_Working_With_…Toda.txt` | 332 kB, 5956 lines | front matter, ch. 1–8, 10–13, 15–16 and the historical questionnaire in full; ch. 9 (relaxation-adjacent skills, humour) and ch. 14 (in vivo) by keyword and in part; blank worksheet pages of the appendix not read |
| IK | Akira Ikegawa, MD, PhD, obstetrician (Ikegawa Clinic, Yokohama; b. 1954), *Parenting Begins From a Baby's Time in the Womb: What We Know From Prenatal Memories*, English translation by S. M. Smith and K. Tojo, Japan 2006. A popular book (prologue, ch. 1–6, epilogue) plus an appendix that reprints a 2006 article from the Japanese Journal of Clinical Dentistry for Children with the survey data | `Parenting_Begins_From_a_Baby's_Time_in_the_Womb_2006.txt` | 190 kB, 2998 lines | prologue, ch. 1–3 and the first part of ch. 4 (to p. 64) in full; ch. 5 and ch. 6 by keyword plus pp. 87–91 in full; epilogue, appendix article, bibliography in full |
| BR | Ivor Browne (Irish psychiatrist, professor of psychiatry, University College Dublin), "Psychological Trauma, or Unexperienced Experience", first in the Irish Journal of Psychiatry 1985, reprinted in ReVision 12(4), 1990, preceded by an editorial preface by the REBECOMING site (MDMA-therapy context, not by Browne) | `ourbirthjourney.com_Ivor_Browne_-_Psychological_Trauma_or_Unexperienced_Experience.txt` | 73 kB, 936 lines | full |
| JA | Ludwig Janus, "Prenatal Memory – How Can We Know if We Don't Remember" (talk, ourbirthjourney.com; host John Wilks) | `video_ourbirthjourney.com_Ludwig_Janus_-_Prenatal_Memory_…txt` | 39 kB | full transcript, 65 min |
| WD | John Wilks and Sara Devoy, "Does In-utero Consciousness Exist" (ourbirthjourney.com; Devoy interviews Wilks; he also sketches his own history) | `video_ourbirthjourney.com_John_Wilks_and_Sara_Devoy_…txt` | 62 kB | full transcript, 75 min |
| SC | Gerhard and Anne Schroth, "Bonding Before Birth" (ourbirthjourney.com; Gerhard Schroth is a physician and psychoanalyst, Anne Schroth presents the study data) | `video_ourbirthjourney.com_Gerhard_and_Anne_Schroth_…txt` | 34 kB | full transcript, 62 min |
| DU | Bettina Duesmann, "Prenatal Bonding" (ourbirthjourney.com; German midwife, trained 2012 in Raffai's method) | `video_ourbirthjourney.com_Bettina_Duesmann_-_Prenatal_Bonding.txt` | 35 kB | full transcript, 61 min (lower-case, heavily garbled ASR) |
| HI | "Bindungsanalyse 100 Jahre Hidas" (German memorial meeting for György Hidas, 1925–2012; WebVTT) | `video_Bindungsanalyse_100_Jahre_Hidas.vtt.txt` | 44 kB, 413 cues | full; the cues were collapsed to one line per minute for reading |
| CO | Marta Coy, "A Physician's Experience of Consciousness in Neonatal Care" (Prenatal Alliance, Prenatal Consciousness Summit) | `video_A_Physician_s_Experience_…Marta_Coy.txt` | 14 kB | full transcript, 23 min |
| RE | Mónica Rebollo, "Before Words – Exploring the Mother Baby Connection Through Art" (Prenatal Alliance) | `video_Before_Words_-_Exploring_…Monica_Rebollo.txt` | 14 kB | full transcript, 16 min |
| MA | Raquel Machin, "Extrasensory Prenatal Communication (EPC)" (Prenatal Alliance) | `video_Extrasensory_Prenatal_Communication_EPC_Raquel_Machin.txt` | 19 kB | full transcript, 28 min |
| PC | *Pregnancy. Civilization. The Power of Pregnant Women Over Our Future* (documentary, 2022; many unnamed speakers in a continuous montage) | `video_Pregnancy.Civilization.…WEB-DL.H264.txt` | 59 kB | full transcript, 1 h 25 |

## Not read / failed

- **HI has ASR hallucinations.** The WebVTT contains stretches of invented
  Polish and English (roughly 00:01–00:09 and 00:26–00:29) over what is
  audibly German speech and an interview clip with Hidas. Those stretches were
  not used. The rest is usable but proper names are garbled (Raffai appears
  as "raffay", "jene", "Ferenczi" as "Fernsehen/Ferenci/Werden sie").
- **PC cannot be attributed.** The transcript has no speaker labels. Names that
  occur inside the speech (Odent, Lipton, deMause, Insel, King, Jennie Joseph,
  Ikegawa) are people being cited, not necessarily the speaker. Quotations are
  attributed to "the film".
- **JA, WD, SC and DU are partly unintelligible** where the speaker's accent
  met the ASR (Janus: "Ang", "Mo Nando four" for Rank, Francis Mott, Nandor
  Fodor). DU is the worst; only passages that parse are used.
- **Figures in IK** (the 2006 article, Figs. 1–4) are captions only. The
  child's drawings of the sperm "rowing" and of the womb as "a place like a
  pot" are described in text; the drawings themselves are not in the
  extraction.
- **LY ch. 9 and ch. 14** are generic skill-building and in-vivo exposure
  chapters; read by keyword for anything prenatal (almost none) and not in full.
- **No source in this cluster has page-level evidence for any stage before
  week 6.** See "What the sources do not give".
- **BR contains almost nothing prenatal.** One sentence on "the trauma of birth"
  at the end. It is a theory of how overwhelming experience is held and
  released, taken over by PPN practitioners (a participant cites it in WD [01:04]–[01:05] and Wilks asks to read it).

## Summary of the lineage

Two different kinds of material sit in this cluster and should not be mixed.

**Clinical-therapeutic.** LY is a cognitive-behavioural workbook that adds the
prenatal and birth hypothesis (early life-and-death experience leaves
body-based memory; anxiety and avoidance are the trace) to exposure-style
technique: anxiety ratings, an anxiety hierarchy, imaginal work, safety signal.
It is not a stage-by-stage text. Its developmental content is thin: a
paragraph on fetal capacities (LY p. 20), a paragraph on consciousness (p. 98–99),
a seven-heading history questionnaire (pp. 131–134), and two worked cases (Tom,
Caesarean and NICU; the author "B.J.", prenatal hunger and rejection). BR gives
the theoretical engine: an experience that could not be taken in is held
"unexperienced" in a frozen present and only moves into memory when it is gone
through safely. JA is the psychoanalytic-historical frame (Rank to Emerson;
preverbal experience is not represented in speech areas but is available in
body feeling).

**Prenatal bonding and communication.** SC, DU, HI describe "prenatal bonding
analysis" (Bindungsanalyse, BA), a method by Jenő Raffai and György Hidas
(Budapest, 1990s): a multigenerational family history, then guided relaxation
in which a pregnant woman "listens" to the baby by imagery and body sensation,
with a defined schedule up to birth. Its outcome figures (preterm, caesarean,
postpartum depression) are retrospective, uncontrolled and presented as
prevention. IK is a Japanese obstetrician's survey of children's spoken
memories plus the practical advice he draws from it (talk to the baby; gentle
birth; skin-to-skin; delayed cord cutting; telling a child its story). CO, RE,
MA (Prenatal Alliance summit) and parts of IK and PC take it one step further
into pre-conception soul, "angels", and extrasensory perception.

For the atlas the useful layer is: (a) the children's sensory vocabulary and
drawings (IK), (b) the cautious clinical language of imprint and safety (LY,
BR, WD), (c) the PBA timeline (SC, DU), (d) the parents' stories of what helps
(IK, DU, PC). The spiritual layer (CO, MA, IK reincarnation) is `claimed` at
best and cannot be shipped as a developmental fact.

## Stage lists and timelines in these sources

### LY, "My Historical Questionnaire" (pp. 131–134): the only stage list in LY

Seven headings, reproduced as the book gives them:

1. GENERAL QUESTIONS (age, birth order, religion)
2. PRECONCEPTION — what was happening in the parents' lives; were you wanted;
   did the parents prepare (stop smoking, diet, meditation, therapy);
   miscarriages, abortions, stillbirths, adoptions before you; mother's
   psychiatric history
3. CONCEPTION — parents' ages; natural, insemination or IVF (donor eggs,
   frozen, donor sperm); stress or trauma around conception
4. EARLY PREGNANCY (1st trimester) — catastrophic events; how the mother felt
   on discovering the pregnancy; smoking, alcohol, drugs; morning sickness
5. PREGNANCY (2nd and 3rd trimester) — prenatal care; complications
6. BIRTH — place; induction; anaesthesia; labour length (short 0–4 h, average
   5–12 h, long >12 h); term; vaginal, forceps, suction, episiotomy,
   caesarean, breech; and what happened right after (on mother's chest, with
   father, nursery, incubator, NICU)
7. AFTER BIRTH / AS A CHILD — feeding; adoption; maternal depression; birth
   stories heard; moves, deaths, pet loss, childhood trauma

Standing: a history-taking form, not a developmental claim. Useful as the
list of moments an ordinary person can actually ask a parent about.

### LY, the exercise sequence (the workbook's own "timeline")

Exercises 1–16: (1) name a current problem, its emotion, body place; (2)
"I-should" and "I-fear" statements; (3) coping strategies; (4) resources; (5)
safety awareness; (6) what I control or avoid; (7) change one pattern a little;
(8) written assessment; (9) relaxation, breathing, meditation, visualisation;
(10) healthy-behaviour skills; (11) anxiety hierarchy; (12) music, drawing,
photograph; (13) age regression; (14) in vivo; (15) forgiving; (16) "I-cans".
Parts: I learning, II assessment, III training, IV intervention, V a life
without early trauma memories.

### SC and DU, the prenatal bonding schedule

| when | what | source |
| --- | --- | --- |
| before pregnancy | couples now come "with a wish to become pregnant"; the period before conceiving becomes "a conscious invitation" | DU [00:09]–[00:10] |
| from about week 20 (Schroth: "on average"); Raffai started at about 20–24 weeks and later earlier | detailed multigenerational questionnaire, "three at least, but sometimes up to eight sessions", three to four generations; facts are stated, not worked through | SC [00:20]; SC [00:51]; DU [00:09] |
| then | guided relaxation (a fixed set of words, same weekday and time each week), hand to the uterus and a request to be let in; mother learns "the specific language of the baby" | DU [00:15]–[00:22]; SC [00:21] |
| week 32 | "mirror game": mother shows the baby the outer shape of her body part by part, "this is my nose, and this is your nose", so the baby senses it has "my own circulation and my own heart"; said to make turning from breech easier | DU [00:44]–[00:45] |
| weeks 36–38 | "nine sessions within 12 days": four to prepare the separation ("yes, you will live on your own... but we will be reunited"), five "more technical" (the baby is addressed to move into the pelvis) | DU [00:34]–[00:37] |
| labour | mother and baby stay connected: "this is the contraction and the contractions help you"; Schroth: "an intimate dance between the two, maybe likely, uh, to a tango in a very narrow space" | DU [00:37]–[00:38]; SC [00:23] |
| 1 and 6 months after birth | two one-hour evaluation interviews with the mother (the data collection of SC) | SC [00:29]–[00:31] |

Standing of the schedule: a protocol, `claimed` as effective. See Cautions.

### IK, his own terminology (appendix, p. 106)

"prenatal memory" = conception to onset of contractions; "birth memory" =
onset of contractions to just after birth; "past life memory"; "pre-conception
memory" = between the past life and conception. The last two are outside the
atlas's scope (see Cautions).

## What the sources say about evidence and memory

This is where the cluster is most explicit, and the sources disagree.

- **JA: why we do not remember.** Human gestation is "shortened" from an
  evolutionary 21 months to nine ("physiological prematurity", after Portmann)
  so that events up to about the first year are "not represented in our speech
  left brain area"; they live in "body, emotional feelings and sensing
  feelings". Access is by body feeling, not narrative. The evidence he offers is
  clinical volume (he speaks of tens or hundreds of thousands of such
  experiences in therapy) and the possibility of checking against obstetric
  records (Emerson's method: the obstetric record is the independent
  documentation). He says plainly that the first trimester is the weak part:
  "there are many speculative elements in it". `psychological · claimed`; the
  21-months figure is a thesis, not a measurement.
- **WD: the sceptic's route.** Wilks describes being "extremely sceptical" of
  pre- and perinatal imprint, then convinced by clients and by his own history
  (a medical intervention at three months, which he reconstructed from hospital
  records and from talking to relatives). The talk's title question is not
  argued. What he offers is a stance: imprints are reported; the stories we
  build around them are optional; interpretation by the infant is uncertain.
  `psychological · reported`.
- **BR: the mechanism and the verification claim.** Experience is a process
  over time; overwhelming experience is "suspended"; in an altered state it is
  lived "in full present time", and after being gone through it "is now an
  ordinary memory". On verification he writes that where a witness could be
  found, "in every instance" the recovered event "turn[ed] out to be true"
  (`claimed`: no count, no method, adult-onset trauma, not prenatal). He also
  proposes naloxone, PET and a double-blind trial; none reported.
- **LY: the criterion is felt authenticity.** "In sum, it is the genuineness of
  the experience that confirms it." This is circular as evidence. LY admits the
  field is "in the formative stages of being tested", that "there is still a
  great deal of disbelief in scientific circles", cites a review panel that
  found "both false memories and true memories", and proposes exactly one
  verification route: ask the parents (questionnaire, p. 131).
- **IK: the largest dataset, and its limits.** Day-care survey 2002–03: 3,601
  questionnaires sent, 1,620 returned; 534 children (33.0%) reported prenatal
  memories, 335 (20.7%) birth memories, 354 (21.9%) both, 615 (38.0%) either;
  only 51 (3.2%) volunteered them, 564 (34.8%) "replied when asked"
  (appendix, Fig. 1, p. 107). A second survey gives retention of either kind in
  adults: 3 of 33 elementary-school pupils (9.1%), 47 of 827 middle-school
  (5.7%), 16 of 1,407 adults (1.1%) (p. 107). Parents report for children;
  half of the "yes" answers came after prompting; no blind check. IK's own
  statements: "Validating these pregnancy-related memories as factual truth is
  extremely difficult" (p. 116). He suggests that if a mother's "easy" labour
  was "hard" for her, the child remembers hard: the memory follows the mother's
  feeling, which is exactly what suggestion or parental narration would also
  produce (p. 11). He notes that of 5 children born by caesarean, only 1
  remembered birth (p. 63), and floats that oxytocin "may obscure the baby's
  memory" (p. 63; "It is not known whether or not this theory is correct").
  `psychological · reported`; the percentages are `measured` as response
  counts and nothing more.
- **MA: self-selected questionnaires.** Of 124 women in the research,
  33% felt more connected to nature, 71.8% to themselves, 75% had a mental
  state different from their usual one (MA [00:06]–[00:07]); 43.2% of
  respondents dreamed of their future baby (MA [00:18]); 5.8% "knew that they
  would lose their baby and this was confirmed". The transcript rounds "survived"
  for "surveyed". Self-selected (the speaker invites people to contribute),
  retrospective, no comparison group. `claimed`.
- **SC: retrospective outcome data.** See Cautions.
- **CO: no evidence offered.** Visions of guardian angel and Jesus are reported
  as personal experience; "science and spirituality are one". `anthroposophic /
  cosmological · claimed` (religious register, not in the protocol's table
  exactly; nearest is `cosmological`).
- **PC: cites research without naming it** (NIH-funded long-term studies; the
  Quebec ice-storm cohort; Dutch-siege fetal programming; Thomas Insel on
  opiate receptors; "maternal mood entropy") alongside statements that go far
  beyond any of it. Mixed register, see below.

Quotations:

> This preverbal life is experienced and, uh, present in our body, emotional feelings and sensing feelings.

— JA transcript, [00:04]

> there are many speculative elements in it

— JA transcript, [00:44] (Janus on first-trimester research)

> In sum, it is the genuineness of the experience that confirms it.

— LY, p. 99 (L3601)

> prenatal and birth psychology is rich with case study research (stories about people’s lives), but it is just in the formative stages of being tested

— LY, p. 4 (L264–266)

> Validating these pregnancy-related memories as factual truth is extremely difficult.

— IK, appendix article, p. 116 (L2918)

> they are stories and they're not really who we are

— WD transcript, [00:38] (Wilks)

> Simply, when something happens to us, we do not experience all of it at once. Experiencing is a process that takes place over time.

— BR, L100–102 (and again L109–110)

## Practical exercises, and how each frames safety

| source | what a reader or client is given | safety frame |
| --- | --- | --- |
| LY | 16 written exercises (see above): problem → emotion → earliest similar memory → body sensation; I-should / I-fear; resources; safety awareness; control/avoid checklist; one small pattern change; relaxation (progressive muscle, deep breathing, meditation, "peaceful place"); anxiety hierarchy of 10–20 items; music / drawing / photograph; "age regression"; in vivo exposure; forgiveness; I-cans | the most explicit safety scaffold in the set. 0–10 anxiety scale on most pages; "Optimally ... you should find your ratings in the 4–7 range" (1–2: too little emotion; 9–10: "will probably not allow you to integrate"), p. 44. A pre-agreed stop signal ("one hand in the air with an open palm... 'I need to stop!'", p. 43); "movie" distancing (p. 43 and p. 37); adult self observes little self; a list of supportive thoughts ("That was then and this is now", "I survived", p. 38); put the workbook away if there are thoughts of self-harm or harming others, isolation, or retraumatisation (p. 39); "deep work is best done with a trained regression therapist" (p. 104); state of health must be honest (p. 104); regress alone only with a written self-agreement to return to the body in the chair (p. 103). Strength is real; the limit is that all of it assumes an adult already coping |
| LY, ch. 13 | two-chair technique, "mythological allies" (Achilles, a medicine man, an angel), psychodrama in which a friend plays the pregnant mother | gently suggestive techniques; framed as aids to reach early feeling. Not evidence-based in the book |
| WD | opening settling: feet on the floor, breath moving the belly, heart sensation, "really warm, safe place we can inhabit"; return to it "particularly if there's anything that might have been a bit turbulent or activating" ([00:02]–[00:07]) | pacing and resourcing before content. Also: "you create a little bit of distance... it doesn't have to define you" ([00:41]–[00:43]); integration is "not necessarily fixing something" ([00:46]) |
| SC, DU | prenatal bonding sessions (relaxation, imagery, dialogue with the baby, family history) | "not at all psychoanalysis. It is not meant as any kind of psychotherapy" (SC [00:15]); DU: "it was important that this is not therapy. It's a prevention" ([00:49]); facilitators must work through their own pre- and perinatal history in training (SC [00:25]; DU [00:50]); only 70 facilitators in Germany, about 15 in Austria (DU [00:47]) |
| DU | live relaxation led for the audience ([00:19]–[00:23]) | the participant who spoke afterwards reported "an overall spaciousness"; others were asked, not pressed |
| IK | tell the baby about the day; ask "Isn't this fun, baby?"; father speaks to the belly; board-training tray in the bath; baby massage; "Share the hard times, too": tell the baby "It was really hard for us when you were born" | do not test the child's memory ("set aside the temptation to validate whether such a statement could be true or false", p. 22–23); do not force a reluctant child to speak; "they need to be hugged in a warm embrace" (p. 63); mothers of difficult births are told not to blame themselves (p. 60–62) |
| BR | no exercises; therapist's task | "Experiential work... must, I believe, always be undertaken in the context of a trusting therapeutic relationship" (L770–772); "it is not only useless but cruel" to push cognitive-behavioural change on someone "exploding with unresolved painful experience" (L773–776); chronic cases take "several months or a year or more" (L806–808) |
| PC | write down the story of the pregnancy (ask the mother for a written account); ask parents what pregnancy was like; couples talk through each other's pre- and perinatal imprints; "Ten Golden Rules" for pregnant women in Greece (looking at stars, drawings, dancing, singing, stories) | PC states that "it's not fair to leave this responsibility solely on the shoulders of pregnant women" ([00:42]) and "it's hard to talk about this without sounding threatening" ([00:12]) |
| RE | draw, paint, photograph, ultrasound pictures, music "to start connecting with your baby" ([00:10]); 21 illustrated affirmation cards for pregnant women ([00:11]) | "make sure the baby always understands that they are not the cause of your sadness" ([00:12]) |

Quotations:

> Raising one hand in the air with an open palm and stating, “I need to stop!”

— LY, p. 43 (L1533)

> Optimally, as you go through the activities and exercises in this workbook you should find your ratings in the 4–7 range.

— LY, p. 44 (L1552–1553)

> If you feel that any of the exercises are having a retraumatizing effect ... it is time to put this workbook away.

— LY, p. 39 (L1352–1355; ellipsis replaces a parenthesis)

> it’s more like watching a movie

— LY, p. 37 (L1256; "in that you feel safe sitting in the theater, even though what is going on in the movie is frightening")

> Experiential work, then, can never be considered as more than part of therapy

— BR, L770

> it’s not necessarily fixing something, is it, or curing something

— WD transcript, [00:46] (Wilks)

> it takes the blame away from you, and it takes the kind of shame away from you

— WD transcript, [00:41] (Wilks, on the value of understanding one's own reactions)

## Moments

Moment ids are from `../catalog/MOMENTS.md`. Proposed additions are marked
NEW and listed at the end of this section.

### pre.ancestral — the field before; parents' history, wish, and the lineage

- **What happens.** No developmental fact. The sources treat the parents' and
  grandparents' history as already acting on the pregnancy. SC and DU: the
  questionnaire runs three to four generations; "residual alterations in the
  organs as especially concerning the uterus" (SC [00:21]); DU: the uterus
  "has started to be growing when the mother was still in the womb of the
  grandmother" ([00:13]–[00:14], as Hidas/Raffai's teaching). LY's questionnaire
  asks what was happening in the parents' lives, were you wanted, did the
  parents prepare (p. 131). `psychological · claimed`. The uterine detail is
  morphologically true as far as it goes: a female fetus carries her oocytes,
  so the mother's eggs are formed inside the grandmother (see 07).
- **Imprint claim.** Beliefs and feelings of earlier generations "manifest in
  perhaps psychosomatic or ... hindrances" such as "feelings of guilt, feelings
  of anxiety that are not really their own" (DU [00:12]–[00:14]). PC: the film
  extends this to the Holocaust and to colonised peoples, children dreaming of
  events nobody told them ([00:13]–[00:14]). `psychological · claimed`.
  Intergenerational epigenetics is cited only in passing ("molecules attach to
  our genes", PC [00:07]); the film states that the weeks before conception
  "can alter the egg and alter the sperm for good or bad" ([01:09]) without
  evidence. `empirical-psych · contested` in this strong form.
- **What helps.** Stating the facts and reflecting on them: "only stating that
  fact and reflecting on that fact is very helpful to heal" (SC [00:52]);
  asking the parents: "go ask their moms and dads what it was like for them
  being pregnant" (PC [00:27]); a couple talking before conception: "Were you
  wanted? Was your mother fearful with you during pregnancy or not?" (PC
  [01:15]); the aim is "roots and wings but as little luggage as possible" (PC
  [01:16]; that line is quoted in the film, verified as a pair of phrases but not
  as a single string, so not given as a quotation).
- **Quotations.**

> Has started to be growing when the mother was still in the womb of the grandmother.

— DU transcript, [00:14]

> go ask their moms and dads what it was like for them being pregnant

— PC transcript, [00:27]

- **Visual cues.** The nested image (woman inside her mother inside her
  grandmother) is DU's, said as a verbal image only. The film speaks of a
  "backpack" hung on the child's shoulders ([01:16]).

### pre.choosing — NEW: "before" as children and adults report it (choosing, waiting, clouds)

- **What happens.** Reported by children and by one adult woman: waiting on a
  cloud, many children together, a "God-like person" (Kamisama) who says "It's
  about time", angels or fairies who help one fly down or climb a staircase,
  siblings agreeing birth order by rock-paper-scissors (IK p. 21–22; appendix
  pp. 112–113). Mothers are chosen because "she looked kind" or "lonely, so I
  was sure if I was born she would be happy" (IK p. 113). CO ([00:18]–[00:19])
  and MA ([00:07]–[00:12]) frame the same material as souls making "agreements"
  and incarnating, "spirit kisses matter". `cosmological · reported` (the
  children's statements), `cosmological · claimed` (CO, MA's frame).
- **Imprint claim.** IK: parents who hear it feel thankful ("Thank you for
  choosing us"), come home earlier; the child wants confirmation it was wanted
  (IK p. 23–24). A commentator on WD adds that the "biggest trauma" is
  "the forgetting of God" and calls early imprint "divine homesickness" (WD
  [00:47]–[00:50], [01:11]; a participant, not Wilks).
- **What helps.** For the child: being listened to without checking; for the
  parents: the reading that the child came to be here.
- **Evidence.** IK himself: "It is difficult to evaluate whether this idea is
  the factual truth" (p. 116). Machin: "Only researchers with the necessary
  openness of mind are capable to approach" such cases (MA [00:13]). Not
  testable. Do not present as developmental fact; if used, as the children's
  words with attribution.
- **Quotation.**

> It is difficult to evaluate whether this idea is the factual truth.

— IK, appendix article, p. 116 (L2938)

- **Visual cues.** The children's own images are the most concrete in the whole
  cluster: a cloud with a hole to look down through, a TV, angels who put wings
  on, a staircase, an "exclusive road" for each child (IK appendix p. 112–113).
  Source for illustration only with the register `cosmological · reported`.

### pre.egg-origin and pre.sperm-origin

- LY, IK, SC, DU say nothing on gametogenesis. DU: the grandmother-womb line
  above is the only touch (see pre.ancestral). PC: "those cells already contain
  a lot of memory" about the "2 cells" that start a baby ([00:08]); that is
  loose (a zygote is one cell) and `contested` as cell-memory.

### con.sperm-journey — a child who remembers being a sperm (IK)

- **What the source says.** IK appendix p. 109: a boy "said he was a pustular
  dot before he became a sludge worm", and IK infers "a memory of being a
  primary spermatocyte": "I was swimming against all the others and I came in
  first. Then the rest of them died." Another man "with a similar memory" says
  "We must all make an effort to live well for those who died." Children asked
  where they were before birth sometimes answer "In daddy's tummy" (p. 109).
  The 6-year-old's drawing (Fig. 3) is captioned "First he was like a piglet /
  Then he began to form a human form / And at last he became a real human";
  the boy's own words: "at first I was a sludge worm (primary spermatocyte) and
  then became a sludge worm (sperm cell), then a piggy (embryo-fetus), and then
  a 'human', and at last a real human being". The bracketed identifications are
  IK's. `psychological · reported`; IK's reading is `claimed`, and the
  "primary spermatocyte" label is an adult's gloss on a child's words.
- **Physiology check.** The race and the attrition are an accurate popular
  picture; "primary spermatocyte" is the wrong stage for something that swims
  (spermatocytes are in the testis, spermatozoa swim); the piglet-to-human
  sequence is the child's, not embryology.
- **Imprint / meaning.** The adult's sentence turns it into an ethic of
  survivorship ("live well for those who died"). No clinical claim.
- **What helps.** Nothing stated.
- **Quotation.**

> I was swimming against all the others and I came in first. Then the rest of them died.

— IK, appendix article, p. 109 (L2749–2750)

- **Visual cues.** "Sludge worm" (the boy's word), "pustular
  dot", "rowing" (the caption says the figure is "rowing" through sperm cells),
  "piglet". The drawing is described as a child's line drawing with labels.

### con.fusion / conception — "ignition" and the first cells

- JA: "conception is the big bang", offered as a "projection" and then
  qualified: "there are many speculative elements in it" (JA [00:44]); how the
  parents feel about it "can be a big shadow or a big luck about this primal
  event". PC: "It's a cellular, molecular power, it's life's embrace that we
  receive in the beginning whose memory will be forever with us" ([00:01]).
  Both `psychological · claimed`.
- Assisted conception: LY asks about IVF, donor material, frozen embryos and
  "multiple IVF trials" (questionnaire Q18–19, p. 132). JA: IVF children are
  wanted and look normal outside, but "I have only very, uh, very few examples",
  "in the deep center of identity is a very big insecurity" ([00:47]–[00:48]);
  studies by questionnaire show little difficulty, he says, but deeper study of individuals would; he ends "It's a money, money thing" (not a quotation of his full sentence).
  Wilks: IVF and surrogacy "have impacts, which we don't really know what they
  are" ([00:55]). LY's cartoon: "Who asked me if I wanted to be conceived in a
  culture dish and used for research? I want my mama." under "Embryonic stem
  cells only two days old" (p. 23). `psychological · claimed`; JA flags his own
  thin base.
- **What helps.** Pre-conception preparation (DU [00:10]); "conscious
  conception" in sex education (a commenter, JA [00:37]); couples sharing their
  histories (PC [01:15]).

### imp.implantation — the unwanted child, and a parallel to skin-to-skin

- **What the source says.** JA: implantation is "an event that you can
  recognize", and "if the mother does not want to have a child, it is a very
  frustrating for the child to implant in. This mother is too young or they're
  too depressed" (JA [00:45]); a woman with a depressed life and "a weak basic
  foundation, no vitality" was related to this ([00:45]–[00:46]). Anne Schroth
  compares: the uninterrupted skin-to-skin contact in the first hour "on an
  emotional level... has the same meaning as earlier in pregnancy, the
  implantation of the fertilized egg in the uterine mucosa" (SC [00:36]).
  `psychological · claimed` (a recovered-from-adult-therapy inference).
- **Imprint claim.** Weak basic vitality, difficulty with love relationships
  (JA). **What helps.** Skin-to-skin as the later chance to "implant" (SC);
  naming the wish or its absence (PBA questionnaire).
- **Quotation.**

> if the mother does not want to have a child, it is a very frustrating for the child to implant in

— JA transcript, [00:45]

> On an emotional level, it has the same meaning as earlier in pregnancy, the implantation of the fertilized egg in the uterine mucosa.

— SC transcript, [00:36] (Anne Schroth; the transcript has "it has")

### imp.twin-loss — the lost twin, and losses of earlier children

- **What the source says.** SC: a baby "did not like to go" to "a dark space in
  the uterus"; research with the baby "revealed that a twin had died very early
  in pregnancy"; grief work "helped to clean the uterus, and the baby felt
  comfortable again" (SC [00:25]). Gerhard Schroth adds that adults "struggling
  with their life in an unsuccessful search of something unnamable" may not know
  a twin died. `psychological · reported`; the identification is by the
  mother's imagery. DU: a stillbirth in the family needs "a place" in the
  mother's heart, a place for the baby who no longer lives with them,
  before the baby now in the uterus has its own space ([00:17]–[00:18]). HI,
  Hannelore Dehne's talk: a woman who had lost a baby at 24 weeks feared the
  next would die; through BA she "gained confidence"; "der Kleine ... jetzt in
  die Schule gekommen ist" ([00:51]–[00:52]). `psychological · reported`.
- **Pregnancy after loss.** PC [00:28]–[00:31]: a pregnant woman could not bond
  at four months; her mother had lost eight children before adopting her older
  sister; the speaker's response was not to punish herself. `psychological ·
  reported`. IK reads miscarriage and stillbirth through reincarnation ("the same
  baby may return... the same conception date or due date", p. 90) and says
  mothers told him "the pain felt easier to bear" (p. 91). `cosmological ·
  claimed`, with real comfort value and real harm potential (see Cautions).
  RE: after a miscarriage the author felt "something leaving my centre", read as
  a goodbye (RE [00:03]–[00:04]).
- **What helps.** Giving the lost child a place; telling the living baby;
  IK's chapter 6 has a section "There is no obstacle in life that cannot be overcome" (contents page).
- **Quotations.**

> the baby said goodbye to me, and gave me that extraordinary gift

— RE transcript, [00:04]

> Dass der Kleine jetzt in die Schule gekommen ist.
> gloss: that the little one has now started school.

— HI transcript, [00:52] (read aloud by Sarah for Hannelore Dehne)

### emb.discovery — the pregnancy is found out

- **What the source says.** JA: "when the child, the pregnancy is discovered,
  is also decisive" (JA [00:46]), pointing to William Emerson's "discovery
  trauma". LY asks whether the mother was happy, unhappy or other on
  discovering (Q21, p. 132) and treats a mother's unhappiness as a prenatal
  cue (the author's own case, p. 58–59). WD: a client for whom "the first one"
  was unrecognised: knives and stabbing visualisations, freezing when her
  children run at her ([00:51]). `psychological · reported`.
  IK, children who knew before the mother: "I'm going to be a smiling big
  brother" four days before she found out (p. 20). `psychological · reported`,
  not testable.
- **What helps.** Telling the baby the news, as the PC "write the story of the
  pregnancy" practice does ([00:11]–[00:14]).
- **Quotation.**

> when the child, the pregnancy is discovered, is also decisive

— JA transcript, [00:46]

### fet.movement — first movement, touch, and the first dialogue

- **What the source says.** LY p. 20: "Starting at week 6 of gestation, a
  prenate begins moving, stretching, rotating, and waving his arms and legs. By
  week 10, he can make hand-to-mouth movements, open and close his mouth, and
  swallow. Also at 10 weeks, skin sensitivity is present and the ability to
  experience pain." `morphological · mixed`: movements, hand-to-mouth and
  swallowing at these ages are in line with embryology; "the ability to
  experience pain" at 10 weeks is `contested` (pain requires structures that are
  not in place until much later; a withdrawal reflex is not the same). IK: "the
  fetus has a sense of touch from just 8 weeks gestation... the first sense
  acquired" (p. 57); the mother's hand over the baby's heart: "babies who have
  been still up to that moment will begin to move around, or babies who were
  moving around become calm" (p. 28); the mother asks "kick if..." (pp. 33–34),
  `reported`. SC/DU: communication "is much slower than in adult relations"
  (SC [00:23]–[00:24]); the mother learns that "every baby has its own way of
  contacting the mother" (SC [00:23]).
- **Imprint claim.** IK's first survey: a boy told his mother "I stayed still
  because I felt sorry for you, Mom"; she had said "It hurts! Don't move so
  much!" at about seven months (p. 6; a single anecdote, `reported`). A child
  recalls a needle during a chorionic villus sample at 10 weeks (appendix
  p. 109). `psychological · reported`.
- **What helps.** Attention to the baby, hand on the belly, naming what is
  happening to the baby (IK's own sentence for a difficult birth: "I know it was tough for you. It was hard for Mommy, too.", p. 62).
- **Quotations.**

> Starting at week 6 of gestation, a prenate begins moving, stretching, rotating, and waving his arms and legs.

— LY, p. 20 (L725–726)

> Because you said ‘It hurts,’ Mommy. I stayed still because I felt sorry for you

— IK, prologue, p. 6 (a boy aged 4 y 9 m, as reported by his mother)

> It was dark. Warm. Floating. Tap tap.

— IK, prologue, p. 7 (a boy aged 1 y 8 m)

- **Visual cues.** Children's words: dark, warm, floating, "tap tap", "red", "I
  was dancing", "I kicked Mommy's tummy", "I was sucking my fingers", "I had my
  head down" (IK p. 7–8); "something white like this... a straw in their
  mouth" for the cord (p. 8).

### fet.senses — hearing, seeing "through the belly button", the mother's voice

- **What the source says.** IK: audition is "one of the senses that develop
  relatively quickly"; most children recall the mother's voice best (p. 8–11).
  LY p. 98–99: ultrasound shows "three different levels of consciousness... being
  awake, asleep, and a dream state where rapid eye movement (REM) is present"
  (`empirical-psych` in outline); senses "fully formed at about 6 months
  gestational age", offered as "the beginning of awareness and also the
  beginning of a rudimentary sense of self" (p. 99, `inferred`). LY also lists
  smiles, frowns and anger "seen on their faces using 4D sonography" (p. 20;
  `contested` as emotion). JA: music has its roots in the maternal heartbeat and
  voice ("the heartbeat of the mother, boom, boom, boom"), religion in the
  "prenatal schema" of being protected ([00:16]–[00:17]) — `psychological ·
  contested`.
- **Seeing.** IK's children say they watched the outside through the navel and
  saw "trees, buildings, lights... The clouds were orange like the sunset"
  (p. 9). IK himself: "Setting aside the question of whether babies can really
  see 'from the belly button'" (p. 9). Not plausible as vision; diffuse light
  through the abdominal wall is physical (see 07), a described scene is not.
  `psychological · reported` for the children's words only.
- **Looks wrong.** IK (p. 34): "The number of brain cells is at its maximum in a
  fetus of 5 months" is a loose paraphrase of neuronal proliferation peaking in
  mid-gestation. PC [00:38]: "At 4 months, the baby's entire nervous system and
  brain are developed" is wrong; the thalamocortical pathways and the cortex
  are far from developed at 16 weeks.
- **What helps.** The mother's own choice of music ("if a mother forces herself
  to listen to classical music although not really enjoying it, this may do
  more harm than good", IK p. 34); father's voice before birth (IK p. 30–31);
  the film's Greek custom of greeting the sunrise with a hand on the belly (PC
  [00:36]–[00:37]).
- **Quotation.**

> The auditory sense is one of the senses that develop relatively quickly in babies.

— IK, prologue, p. 8 (L160)

### fet.umbilical — what passes through the cord, and what the sources say passes

- **What the source says.** IK p. 28: "dopamine when she is feeling happy,
  adrenalin when she is scared, or gonadotropin when she feels love. These
  hormones are transmitted to the baby's bloodstream via the placenta and
  umbilical cord. So when the mother is happy, the baby is happy too." `claimed`,
  and as chemistry it looks wrong (I have not checked it against 07: maternal
  catecholamines are largely metabolised in the placenta rather than passed on;
  "gonadotropin" is not a love hormone; stress effects on the fetus are better
  described through cortisol, vascular and behaviour routes). IK p. 40–42: during
  a contraction "beta-endorphins are released into the brain to counteract
  pain", with "bliss" between contractions; once the mother has an anaesthetic
  "beta-endorphins will no longer be released to either the mother or baby"
  (p. 42). Partly standard (labour is associated with endorphin release;
  epidural effects on this are debated); the "bliss" generalisation is
  `claimed`.
- **PC.** "Each cell being formed receives everything, every sensation the
  mother is having, all her inner thoughts" ([00:02]) — wrong as physiology.
  "Everything a mother feels, thinks, does ... is transformed into biochemical
  messages in the bloodstream" ([01:12]) is a strong paraphrase of a real
  stress-physiology finding. The film's real research references: NIH-funded
  follow-ups "over 32 years" ([00:03]–[00:04]); "maternal mood entropy" with
  more irritable infants, more negative affect at 7, more anxiety and
  depression at 13 ([00:12]–[00:13]); Thomas Insel on maternal stress and fetal
  opiate receptors ([00:14]–[00:15]); the Quebec ice storm cohort (Suzanne King)
  with IQ and anxiety differences ([00:24]–[00:25]); fetal programming under
  siege conditions with lower birth weight and later metabolic syndrome
  ([00:25]–[00:26]); Jennie Joseph's clinic reducing low birth weight and preterm
  birth ([00:58]–[00:59]). All are second-hand in the film and unverified here;
  the ice-storm and siege-conditions work are `empirical-psych · measured` in
  the literature, outside this cluster. The film's socio-biological story that
  stress means "wire up a brain for a dangerous world" so children become "perfect
  warriors" ([00:15]–[00:17]) is `inferred` at most.
- **LY.** B.J.'s own case: "I knew that I if I didn't get more nourishment I
  would die" (about the womb), a lifelong overeating pattern, "If I don't eat,
  I'll die" (About the Author p. ix; ch. 1 p. 17; ch. 4 p. 33–34; ch. 10 p. 86;
  ch. 13 p. 105). Reconstructed in adult therapy from family history (her
  mother was depressed after a first baby died; B.J. reached out and was
  "rejected, over and over again", p. 58). `psychological · reported`, a single
  autobiographical case, recognised as such by the author only as an example.
  LY's cause chain is stated with certainty ("stopping eating actually pushed me
  back into the feelings", p. 34).
- **What helps.** Eating and joy for the mother (PC: Odent "no greater priorities
  than good nutrition and joy"); a quiet house; "reducing stress, talking,
  communicating, connecting with the baby, looking at the stars, laughing,
  being creative, doing drawings, dancing, singing" (PC [00:52], the Greek Ten
  Golden Rules).
- **Quotation.**

> Almost every trauma experienced during womb-life is a life-and-death matter.

— Arthur Janov, as the epigraph to LY Part V, pp. 118–119 (L4289–4290)

> Today’s adults are the fruit of what they received in their mother’s womb.

— PC transcript, [00:01] (a voice in the film; determinist, `claimed`)

### fet.loss — NEW: a procedure or a shock in utero (CVS needle, fire, fright)

- IK appendix p. 109: a woman "saw" the burning of her old school from inside
  the womb at about 36 weeks ("Mother, hurry, let's get away"); a boy at play
  angrily recalls "A needle came in when I was in your tummy"; the mother had a
  chorionic villus sample at 10 weeks. `psychological · reported`; IK dates the
  first from the birthday ("I infer"). The fire memory has the child speaking in
  words at 36 weeks: no support. The CVS case is a single anecdote with a
  verifiable procedure date, a better kind of check than most here.
- LY p. 21: a frightening early event leaves "faint traces of emotions,
  sensations in the body" rather than pictures (see birth.stage2).

### fet.third-trimester — crowding, position, and preparing for separation

- **What the source says.** LY's cartoon "How we begin this life ... if we are
  a breech baby": "Doc, don't you get it? There's no room to turn around here!"
  (p. 81). IK: the girl who knew her position ("I had my head down", p. 8).
  DU: the mirror game in week 32 and the 36–38-week programme above;
  Schroth: "Near the end of the third trimester, the mother and unborn baby are
  together preparing for birth, which means a separation and a great
  transition... maybe similar to ... adult old persons may experience leaving
  this world" (SC [00:22]). The idea that the baby moves "more into the pelvis"
  after being addressed (DU [00:36]) is `claimed`; the claim that after the mirror
  game "it's much easier for the baby to turn" is `claimed`, no figure
  given (DU [00:46]). `psychological · claimed`.
- **What helps.** Schedule, repetition ("the same day of the week and... the
  same time. So this repetition is also in time and place something where the
  baby knows"), a ritual of separation ("this is a separation, but we will be
  reunited").
- **Quotation.**

> So the uterus is like the first home of the baby

— DU transcript, [00:18]

### birth.onset — who starts, and what the baby is asked

- IK reports children and mothers who ask the baby when it will be born ("it
  said it'll be here tomorrow", p. 21; "Tomorrow? The day after tomorrow? ...
  the baby kicked her stomach", p. 34). `psychological · reported`, not
  testable. LY lists "induced with Pitocin" in the questionnaire (p. 133).
- JA: obstetric record is the dated starting point from which to study
  consequences ([00:12]).

### birth.stage1 … birth.emergence — what the sources say it is like

- **IK's children.** The commonest birth memory is the birth canal: "It hurt",
  "I felt crushed"; "You have to do this to be born" with a twisting gesture
  (p. 9–10). "I came out with my head first. I opened each door and came out."
  (p. 10). All children with difficult births "remembered" and kept negative
  images; some with easy births "didn't remember" (p. 10). "It seems that birth
  memories are largely affected by the way the mothers felt" (p. 11). The
  vocabulary of emergence: "bright", "blinding", "cold", "a tunnel with a
  light shining at the other end", "Mommy's face was very strange and I kept
  looking at it" (p. 11). `psychological · reported`. Appendix: "Many children
  view the contractions in an objective light" and "it was not hard" (p. 108).
- **LY.** A baby stuck in the birth canal will react to "anything perceived as
  small and tight" later: elevators, airplanes, "I feel stuck in this
  relationship" (p. 21); a cord that "got squeezed so that no air came through"
  means suffocation, a "catastrophic event", later avoidance of tight collars
  (pp. 45–46, 81). Birth-related flashbacks are "usually not pictures but faint
  traces of emotions, sensations in the body, something sensed, or even a
  thought" and "one part of the memory of the event at a time" (p. 46).
  `psychological · claimed` as general mechanism; B.J.'s own labour: "If I let
  go, I'll die" as the layer under "If I don't eat" (p. 128).
- **JA, WD (adult cases).** A forceps birth shows as headache and head
  compression, anxiety around the neck from a cord around the neck, checked
  against the mother's report (JA [00:09]–[00:10]). Wilks: a client with chronic
  migraine, "a strange pattern in her head around her temporal bones of
  compression" that resolved over sessions; her story was breech, not forceps,
  "so it made complete sense" ([00:15]–[00:17]). `biodynamic / psychological ·
  reported`; the contradiction (forceps pattern, breech birth) is Wilks's own and
  is resolved after the fact.
- **SC.** Mother and baby as partners: "I can't get through. Can you move a
  little bit or change your position?" (SC [00:23]); some mothers "did not have
  any pain giving birth because of the incredible cooperation" (SC [00:24]).
  `claimed`.
- **IK on pain.** "Believing that childbirth is painful may make it more
  painful" (heading, p. 39); fear and anticipation lengthen contractions; free
  positions, a father present, breathing "in the way that is most comfortable
  for them" (pp. 39–45). `psychological · claimed` (the pain-psychology link is
  partly standard; "beta-endorphin bliss" see above).
- **What helps.** Free movement and positions; the baby's own pace ("deliver
  him at his own pace", p. 46); the father's presence; the mother kept
  unfrightened; "Buddha face" babies after a slow, unforced emergence (p. 46,
  one case).
- **Quotations.**

> a person who was stuck in the birth canal as a baby might react to anything perceived as small and tight as a cue or trigger

— LY, p. 21 (L744–745)

> these are usually not pictures but faint traces of emotions, sensations in the body, something sensed, or even a thought that has an threatening emotion connected to it

— LY, p. 46 (L1608–1610; the typo "an threatening" is the source's)

> Regardless of the mothers’ own evaluation regarding their labor as “easy” or “hard”, in most cases their memories present positive images

— IK, appendix article, p. 115 (L2908–2910)

> it seems that birth memories are largely affected by the way the mothers felt

— IK, prologue, p. 11 (L226)

- **Visual cues.** "falling into a narrow black hole", "dark and my heart
  pounded" (p. 10); "opened each door" (a series of doors); the 12-year-old's
  "My head was stuck somewhere narrow and it was almost impossible to come out"
  (appendix p. 112); the "exit hose... like a vacuum cleaner hose" in the boy's
  womb drawing (appendix p. 111, "a place like a pot", reddish-purplish, "full
  of lukewarm water").

### birth.interventions — caesarean, forceps, anaesthesia, suction

- **LY, Tom.** A scheduled caesarean "so Tom did not experience labor (nature's
  way to get many of a baby's physical and psychological systems jump
  started)", maternal anaesthesia, two weeks in NICU: later "numbing",
  immobilisation, agoraphobia (pp. 34, 58, 104–105). In regression: "I'm being
  pulled, jerked, and pushed ... they're taking me away from my mommy. I didn't
  do anything to deserve this. I want to do it by myself." LY states the
  "jump-started" claim as fact; the physiology of labour as a trigger of
  neonatal adaptation is partly real (labour hormones, surfactant release) but
  the psychological extension is `claimed`. Tom is a composite example
  ("modelling" a client), not a case series; LY says so only at the start
  (p. 13: "Tom, will model what it is like to work with a therapist").
- **IK.** Vacuum babies "eyed the adults angrily", softening when told "We're
  sorry, but your mommy suffered, too" (p. 38–39). Suction of the airway: "Children
  who retain memories of their birth recount the experience of this tracheal
  procedure as being painful" (p. 47). A caesarean boy's school essay "a pair
  of scissors came through ... A person with glasses wearing white grabbed my
  legs and smacked my bottom" (pp. 63–64, `reported`). Only 1 of 5
  caesarean-born children said they remembered birth; IK offers two
  explanations without deciding. IK's physiology: "vacuum extraction causes the
  baby to inhale amniotic fluid" (p. 46) looks wrong or overstated as a general
  statement; I have not checked it.
- **JA.** "80% are in this way, uh, medical interventions. It is very
  problematic"; "They only trust on medical aspects and deny the psychological
  aspects of birth"; "the doctors earn money by declaring a pregnancy as a risk
  pregnancy. The clinics earn money by cesarian birth" (JA [00:12], [00:49]).
  `claimed` statistics and motive.
- **SC, DU.** After BA, caesarean 18% (earlier cohort 12%); DU: "8% or ... 12 to
  15, which is quite the half of what is normally today kind of 30%".
  Retrospective, self-selected (see Cautions).
- **What helps.** (IK) tell the baby what happened ("It was really hard for us
  when you were born, wasn't it"); "The mothers and babies can support each other
  through these difficult challenges" (p. 61). A crying baby at the hour of her
  difficult birth, said to stop crying once the mother named it (p. 62; single
  case).
- **Quotation.**

> I’m being pulled, jerked, and pushed … they’re taking me away from my mommy. I didn’t do anything to deserve this. I want to do it by myself.

— LY, p. 105 (L3820–3822; "Tom", a composite client; the ellipsis is the source's own)

> Babies who endured a vacuum extraction also eyed the adults angrily, but their expressions gradually softened when we apologized

— IK, ch. 3, pp. 38–39 (L901–903)

### post.cord — first breath, the cord, and why the baby cries

- **IK p. 48–50.** Cord clamping is delayed "until it has stopped pulsating and
  the baby's breathing has stabilized", explained by placental oxygen supply
  continuing, "fetal circulation... neonatal circulation" lasting "30 minutes to
  several hours", and cords untangled without cutting, after which colour improved. This
  is in line with the modern delayed-clamping position, but "30 minutes to
  several hours" overstates it (pulsation normally ceases within minutes) and
  the polycythaemia explanation depends on the baby's height relative to the
  mother. `morphological · mixed`.
- **The first cry.** IK: "It is the terror and surprise that the baby feels at
  this time that actually gives rise to the first cries of a newborn baby" when
  a cord is cut at once (p. 50); calm babies on the mother "smile rather than
  cry". `psychological · claimed`; the physiology of the first cry (lung
  expansion, cold, handling) is not argued.
- **Imprint claim.** IK p. 50: early cutting "scarred" emotions and makes change
  hard later. `claimed`.
- **What helps.** Leave the cord; breath and the connection "symbolise" the
  first adventure (IK p. 50). Wilks and SC do not address the cord.
- **Quotation.**

> we don’t cut the umbilical cord at my clinic until it has stopped pulsating and the baby’s breathing has stabilized

— IK, ch. 3, p. 49 (L1210–1212)

### post.self-attachment — skin to skin, the breast, the first look

- **IK, p. 16–19, 47.** "Kangaroo care", mother's bare belly, cord still
  attached, "Instantly, almost all babies that had been crying until that moment
  will cease... start to climb up the mother's chest in search of her breast";
  a clinic graph shows the rate of babies left in the nursery falling from
  "close to 90%" to "one or two a year" after combining kangaroo care with
  prenatal talking (p. 18; "Newborn Drop-in Rate", 1996–2001, a single
  clinic's figures, `measured` as the clinic's own count, `uncontrolled`). Babies
  "blink... may smile at the first person he sees" and follow a father with their
  eyes (p. 39). IK's report that babies smile at the father's familiar voice
  right after birth if he spoke to them in the womb (p. 31) is `reported`, one clinic.
- **SC.** First-hour skin-to-skin is the later analogue of implantation
  (above); preterm babies lose it (SC [00:36]–[00:38]).
- **LY.** Q32: placed on chest/breast, given to father, nursery, incubator, NICU
  (p. 133).
- **What helps.** The above, plus the father's gaze (PC [01:01]: "If men only
  knew the importance of their gaze on their pregnant partner").
- **Quotation.**

> Instantly, almost all babies that had been crying until that moment will cease, and look completely relieved and comfortable as they are held close.

— IK, ch. 3, p. 47 (L1151–1152)

### post.separation — nursery, incubator, NICU, and the first operation

- **LY, Tom** in NICU for two weeks: "hold very still and hope his mother
  (someone) would come to save him" (p. 58, the author's interpretation, `claimed`).
  **IK:** nursery staff in masks, children say "not being able to see their
  mother's face was a very scary experience" (p. 55); the baby who cried at the
  same hour of the day until the mother said the hour was her birth (p. 62, one
  case). **WD:** Wilks's abdominal surgery at three months with his father and
  godfather in the room: "there's a disconnect between what you experience and
  what they think is a good thing" ([00:32]); an infant left with a cross relative
  for the football match at two months (a participant's brother, [00:59]–[01:00]).
  `psychological · reported`. **CO:** babies who died alone "with their anguished
  faces... contracted all over their bodies" versus those held and sung to who
  "made a little smile, a last exhalation" ([00:07]); `claimed` and religious,
  from an individual neonatologist. **DU:** babies operated on after birth
  adapted well in NICU after BA (DU [00:33]–[00:35]; an anecdote).
- **What helps.** Being held close to the heart and sung to when dying (CO,
  `reported`); a held baby and a parent who stays; telling the child later what
  happened.
- **Quotation.**

> They are pure consciousness and they belong to a greater unique and total consciousness.

— CO transcript, [00:01] (`cosmological · claimed`; attributed to Marta Coy by context)

### Proposed new moment ids

| id | moment | why |
| --- | --- | --- |
| `pre.choosing` | the "before": waiting, choosing, the cloud (children's and adults' reports) | recurs in IK, CO, MA, PC, WD; `cosmological` register |
| `pre.preparation` | conscious preparation by the couple; sharing each partner's imprints | PC, DU, LY questionnaire Q9 |
| `fet.bonding-contact` | the mother's listening to and talking with the baby, from about week 20 | the PBA schedule (SC, DU), IK |
| `fet.procedure` | invasive procedure or shock in utero (CVS needle, fire, fright) | IK appendix |
| `post.infant-surgery` | a medical intervention or separation in the first months | WD (Wilks), LY (Tom) |

## What the sources do not give

No source here narrates, per stage, from conception to week 12: the egg,
tubal journey, implantation, gastrulation, heart, folding, limbs. The only
statements before week 6 are the sperm-memory drawing (IK), the "2 cells"
sentence (PC), the implantation line (JA, SC) and the "frozen... as an egg or an
embryo" comment of a participant (JA [00:49]–[00:50], a commenter reporting that
children lacking drive "were stuck in the frozen part of their process either
as an egg or an embryo"). LY is not a systematic stage-by-stage text despite
its structure: it is an exposure-therapy workbook with a developmental
questionnaire. The most systematic stage-ordered material in this set is the
Terry/Menzam-Sills/Sills lineage in note 04, not this cluster.

## Art and images of prenatal experience (RE, with LY, IK, JA)

- **RE** (Mónica Rebollo, "Lluvia de Love"): after a miscarriage she wrote
  and drew. Three products: the book *Conexiones de amor* (her own story, "how I
  connected with my first baby and with the two children I have"); *Be Love, My
  Mother* ("an introduction for anyone who wants to connect with their baby but
  isn't quite sure where to begin... through music, painting, photography,
  ultrasounds, family"); and *Las cartas de la mujer creadora*, 21 cards each
  with a drawing and a short text, made "to help women develop confidence
  during pregnancy... in her body and in knowing that her baby knows how to be
  born" ([00:10]–[00:11]). The drawings "just came... they simply emerged on
  their own" ([00:11]). The transcript does not describe the images: no style,
  palette, medium or motif is named beyond "drawings". It gives no support for
  any specific visual language. What it supports for the atlas: art made by a
  pregnant or grieving woman as a legitimate way of keeping contact; a ritual of
  telling the baby clearly that it is not the cause of the mother's sadness.
- **LY ch. 11**: drawing as a projective technique. "Draw the image of a woman
  who is pregnant. Focus more on your feelings than on whether you are a good
  artist" with "curved lines, straight lines, scribbles, stick people, or
  anything that will allow you to flow"; realistic or abstract; afterwards
  describe the picture, the body sensations, "any familiar themes" (p. 94–95).
  Also a song, and a photograph ("it is not the factual description of the photo
  that is the important thing but the feelings and thoughts evoked", p. 91–92).
  The book's own illustrations are cartoons by the author ("© B.J. Lyman") used
  for humour, which she lists as a skill (ch. 9). One cartoon caption states
  "Embryos of a cat, dog or human appear the same at 4 weeks" (p. 35), which
  is loose and shows the risk of unchecked cartoon captions.
- **IK**: the children's own drawings (a sperm/embryo/human sequence; the womb
  as a labelled pot). The boy's cord drawing: "First he drew it connecting it
  to mother, then he said, 'oops, I messed up. This was connected to the pot'
  and redid it" (appendix Fig. 4, p. 111). Reported by IK as a correction.
- **JA**: reads modern art as exploration of preverbal experience: Dalí ("I am
  hyper realist. I had a catastrophic depressive mother", JA [00:24]), Munch's
  "The Scream" as a primal, Beckett and a Nobel novella as re-enactments of
  perinatal states ([00:24]–[00:28]). `psychological · contested`: biographical
  readings of artists with no independent evidence, which JA himself says the
  Nobel committee "did not realize". Not usable as warrant.
- **Implication.** A hand-drawn visual language is supported by (a) children's
  and clients' own drawing as the method of access, with line quality described
  in LY as "curved lines, straight lines, scribbles", and (b) the children's
  sensory vocabulary. It is not supported by any description of an actual
  prenatal "look".

Quotations:

> they simply emerged on their own

— RE transcript, [00:11] (drawings for the card set)

> Focus more on your feelings than on whether you are a good artist or not, okay?

— LY, p. 94 (L3437–3438)

> Through music, painting, photography, ultrasounds, family

— RE transcript, [00:10]

## Prenatal bonding analysis: the outcome figures, quoted and bounded

- **Source of the figures.** SC: the 2023 publication with Raylene Phillips
  (the transcript renders the journal as "upper journal"; unverified; probably
  the APPPAH journal). "The outcomes of 295 facilitations of prenatal bonding BA
  facilitators, uh, done by 45 different certified colleagues were investigated
  retrospectively" ([00:30]–[00:31]). Two interviews with the mother, at one and
  six months. A previous study: 188 women.
- **Figures as spoken.** Preterm birth low (transcript garbles the percentage);
  colic 0.3%; postpartum depression 1%; baby blues 6%; caesarean 18% (12% in
  the earlier cohort); full-term "99%"; vaginal birth 82%; breastfeeding after
  six months "quite high" ([00:33]–[00:34], [00:43]–[00:44]). Comparison
  figures: preterm rates 5.3–14.7% in Europe, 8.6% Germany, 10% US; US costs
  per preterm baby about $49,000 in year one, about $25 billion a year (SC
  [00:34]–[00:38]). DU adds a postpartum-depression figure of "perhaps one
  percent" against "about 8%" and a caesarean figure of "12 to 15" against about
  30% (DU [00:41]–[00:42]); Janus gives a different pair (20% postpartum depression
  and 30% caesarean; after support "15%", JA [00:35]–[00:36]).
- **What the design cannot show.** No control group; mothers who seek out and
  pay for prenatal bonding are self-selected; outcomes recorded retrospectively
  and by the mother's report; facilitators report on their own method; the
  quoted base rates are population figures from different countries and years.
  Statements such as "we can prevent postpartum depression under nearly all
  circumstances" (SC [00:26]) and "has the capacity to prevent major psychiatric
  diseases for the future" (SC [00:26]) are `claimed`. DU is more careful:
  "the numbers are not that high. That I would be reluctant to say it is in
  every case it is so and so" ([00:43]–[00:44]).
- **On whether the baby really speaks.** Gerhard Schroth: "And I doubted for
  years about that." The answer given is that the baby's comments are "often
  surprising to the mother"; examples (a baby who "knows grandma is a chatter
  box" and asks for grandpa, later "the baby's best friend", SC [00:55]–[00:56];
  a baby who says it is "too busy", DU [00:31]–[00:34]); and that over weeks
  the mother learns that "this is the baby. This is not me because this is not
  how I would have put it" (DU [00:47]). `psychological · reported`; this is the
  type of evidence a sceptic would label confirmation by narrative.

Quotations:

> And I doubted for years about that.

— SC transcript, [00:55]

> were investigated retrospectively

— SC transcript, [00:30]–[00:31] (full sentence: "The outcomes of 295 facilitations of prenatal bonding BA facilitators, uh, done by 45 different certified colleagues were investigated retrospectively")

> is not at all psychoanalysis. It is not meant as any kind of psychotherapy

— SC transcript, [00:15] (Gerhard Schroth)

## Origins of the method (HI)

German, verified:

> Schwangere müssten also angeleitet werden
> gloss: pregnant women would therefore have to be guided (to understand the movements of their babies).

— HI transcript, [00:15] (the speaker, at the start of the memorial, summarising the origin)

> Ursprung der Schizophrenie im pränatalen Leben liegt
> gloss: (the conviction that) the origin of schizophrenia lies in prenatal life.

— HI transcript, [00:42] (biographical talk, on Raffai's treatment of a 17-year-old with delusions)

> Wie bei der Geburt sterben zu müssen
> gloss: (the fear) of having to die as at birth.

— HI transcript, [00:14] (the fears of the sick adolescents Raffai listened to)

> Die Vorstellung eines eigenen Herzens
> gloss: the idea of a heart of one's own.

— HI transcript, [00:15] ("had never developed", in the speaker's account: the patients' fear was of being separated "from the mother's heart that kept them alive")

What happened per the speaker: Raffai worked in a psychiatric hospital with
young patients whose fears (my paraphrase of the German) were shaped by
prenatal stirrings such as having to die at birth, separated from the
mother's heart that kept them alive; they
had no sense of a heart, and so a single life, of their own; the idea followed
that pregnant women should be taught to read the baby's movements (for example
a movement toward the mother's heart), speak with them, and so prevent such
illness. `psychological · claimed` (a clinical hypothesis from one case,
later carried into a prevention method). Note the schizophrenia claim; no source
here evaluates it. HI also locates the method inside Ferenczi's tradition and
Hidas's biography (born 1925, died 2012, a Hungarian Jewish psychoanalyst who
survived two regimes); its tone is commemorative.

## Design implications for the atlas

1. **Children's sensory vocabulary is the best material here.** IK's
   quotations ("It was dark. Warm. Floating. Tap tap."; "It was red"; "bright and
   cold"; a tunnel with a light at the end) give the sound, colour and temperature of the womb and birth
   as children say them. Use as a palette of words with register
   `psychological · reported`, parents as witnesses, not as description of what
   a fetus perceives. Do not extrapolate to vision through the abdominal wall.
2. **Register split on every screen.** The cluster mixes `morphological` (fetal
   movement at week 6; senses at six months), `psychological · reported`
   (children's words, parents' stories), `empirical-psych` (second-hand
   research mentions in PC) and `cosmological · claimed` (pre-conception souls,
   angels, reincarnation, "light information"). The atlas should render them
   differently and keep the cosmological layer behind an explicit opt-in.
3. **Pace as content.** BR's "experiencing is a process that takes place over
   time", SC's "communication is much slower than in adult relations", DU's
   repetition in time and place, WD's return to the heart/breath before and
   after material: all support slow time as the interface principle. Pauses
   after sensitive items; a visible exit.
4. **Safety scaffold to copy from LY, in plain words:** an easy way to stop; a
   rating of how much is too much (4–7 as comfortable, 9–10 as too high is LY's
   number, not a validated one); the "movie" distance; the sentence "That was
   then and this is now"; "put it away if..." conditions. Add what LY lacks:
   no instruction to regress alone to birth or earlier without a trained person.
5. **Frame wounds with resources.** Every source pairs the story of harm with a
   resource: skin-to-skin, father's voice, telling the child, delayed cord
   cutting, giving a lost child a place, resourcing before material (WD). Keep
   that pairing. IK's "Share the hard times, too" gives a model for the register
   panel: one quote of what was hard and one of what helped, side by side.
6. **Quote-ready short items with strong warrant** (each verified above):
   IK on not testing the child's memory (p. 22–23); WD on stories that do not
   define us; BR on experience as a process; LY on 4–7 and the stop signal.
7. **Avoid determinist copy.** PC's "Today's adults are the fruit of what they
   received in their mother's womb" and "A violent pregnancy will produce
   violent people" cannot be shown as facts. They sit awkwardly next to the
   film's own "it's not fair to leave this responsibility solely on the
   shoulders of pregnant women".

## Cautions (contested claims, contradictions between sources, safety)

- **Blame and guilt.** The cluster's core mechanism (what the mother feels
  reaches the baby) is the part that most easily becomes a charge against
  mothers: "if the mother is anxious, the baby becomes anxious, too" (IK p. 28);
  children with difficult births "remembered" and "retained negative images" (IK p. 10);
  the film's "Anxiety, stress, depression, all those emotions have a toxic
  effect on the baby" ([00:32]). IK, PC and RE all add counter-statements
  (don't blame yourself; a child's difficulties are not the mother's fault; a
  child who has overcome birth has shown resilience), and they should travel
  with the claim. The film's story of a woman who conceived only after
  stopping trying ([01:02]–[01:03]) and IK's "babies are not going to see the
  light" (quoted in PC [01:04]: "if they're not enjoying their life, babies are
  not going to see the light") imply that infertility or a late conception is a
  failure of mood. Do not use.
- **The "chosen" framing.** IK reads disability, miscarriage and stillbirth as
  chosen by the child ("The baby's ultimate wish is for the father to help the
  mother with words of support", p. 90; "Perhaps babies that die in the womb are
  only trying to learn how to grow bigger in the womb", p. 89) and says the
  idea "causes no harm to anyone" (p. 117). It may comfort a person; it can also
  silence grief, and it is `cosmological · claimed`. CO says dying babies are
  "servants of humanity" who "require only a very short time to fulfill their
  mission" ([00:15]–[00:16]); the claims are `claimed` and a warning sign for
  bereaved readers. Both come from clinicians whose sincerity is not in doubt;
  the problem is the status of the claim, not the person.
- **Suggestibility.** IK's survey asked parents; 34.8% of positive answers came
  "when asked" (p. 107). PBA's baby "comments" are given in the mother's own
  voice. LY's "genuineness" criterion and its regressions with a therapist are
  open to leading. LY is aware of the false-memory debate (p. 102) but resolves it
  by quoting a panel that found both kinds of memory.
- **Three contradictions between sources.** (1) IK says memory is largely
  erased by oxytocin and cortisol in natural labour (p. 115) and that unspoken
  memories "may possibly lead to many problems later on" (p. 24); LY treats
  birth memory as the commonest and most important trace. (2) JA treats the
  first trimester as the weakest-evidence period, WD says prenatal issues are
  prenatal issues "often more important in some ways than, than around birth for some people anyway"
  ([00:14]–[00:15]) and LY and PC treat early weeks as decisive. (3) On
  pregnant mothers' stress: PC's "mood entropy" and ice-storm studies point to
  group-level risk; the other sources talk of individual causation. These are
  different kinds of claim.
- **Physiology that looks wrong or overstated** (not checked against note 07, to
  be): LY "ability to experience pain" at 10 weeks and ultrasound-visible
  anger (p. 20); LY caption "embryos of a cat, dog or human appear the same at
  4 weeks" (p. 35); IK hormone list for mother-to-baby transfer (p. 28),
  "thermographs show for certain that the temperature of the area where the
  baby's heart is located is higher" (p. 28), "vacuum extraction causes the
  baby to inhale amniotic fluid" (p. 46); PC "each cell... receives... all her
  inner thoughts" ([00:02]), "At 4 months, the baby's entire nervous system and
  brain are developed" ([00:38]), "in ancient Greece... great men thanks to
  this prenatal teaching" ([00:05]) as history. JA "21 months to nine months"
  gestation as established fact.
- **Marketing and framing.** BR's preface (the REBECOMING site) frames a 1985
  paper as support for MDMA therapy with a "83% remission" figure and "the end
  of trauma"; those are the preface's claims. WD and SC are promotional (a
  training, a workshop on 16 March); SC advertises a demonstration session and a training. CO sells a practice ("angelic pediatrics").
  JA, speaking to a small group, points to a "Hall of Fame" for prenatal
  psychologists, "a mutual admiration society" in the host's words ([01:02]).
- **Political extension.** JA's reading of Putin's biography as the cause of the
  war, and PC's remarks on politicians' early trauma are speculative psychohistory:
  not for the atlas.

## Leads (sources cited there that we do not hold)

- Ikegawa, "Investigation by Questionnaire Regarding Fetal/Infant Memory in the
  Womb and/or at Birth", *Journal of Prenatal and Perinatal Psychology and
  Health* 20(2): 95–182 (2005) — the full survey behind the appendix figures
  (IK bibliography, item 8). Also Verny (1981), Chamberlain (1988), Leboyer
  (1975) in the same bibliography.
- Raffai and Hidas on the method: the book quoted in HI as *Nabelschnur der
  Seele* (Dehne's quote); the 2023 paper with Raylene Phillips (SC; journal
  not clearly named); the earlier 188-woman study (SC [00:44]).
- William Emerson's work on birth trauma and "discovery trauma" (JA); Ludwig
  Janus, *Enduring Effects of Prenatal Life* (Cambridge Scholars, 2024
  announced in JA [00:26]–[00:27]); Portmann on "extrauterine early year".
- Penfield's stimulation experiments and Freud's seduction papers as Browne uses
  them (BR); Browne's *Music and Madness* and *The Writings of Ivor Browne* (BR
  preface).
- Machin's questionnaires (QR code in MA; Stevenson and Tucker on children's
  memories, Jim Tucker's work); the Prenatal Alliance summit.
- PC's cited research: the NIH-funded cohort studies, Suzanne King's Quebec ice
  storm, the "maternal mood entropy" study, Thomas Insel, Jennie Joseph's clinic
  data; Lloyd deMause (psychohistory); Michel Odent; Bruce Lipton. None is
  verified here; the ice-storm and siege-conditions research are standard
  `empirical-psych` literature and should be read in the original.
- Karlton Terry, Mia Kalef, Matthew Appleton, Terry Menzam are named in the WD
  and SC talks as colleagues; covered in note 04.
