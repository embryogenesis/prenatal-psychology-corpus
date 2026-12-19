<!-- SPDX-License-Identifier: CC0-1.0 -->

# Ray Castellino in his own words — the 2020 teaching series, its 2024 continuation, course papers and slide decks

Reading report against `library/extracted/doku/` (flat copies in
`library/flat/doku/`). Supersedes note 01 where the primary material says more
or says otherwise; note 01 is left unchanged. Section order: Sources read; Not read;
Summary; 1 (the process in his words); 3 (the Stress Matrix); Moments (item 2);
4 (quotable sentences); Design implications (item 5); Cautions; 6 (corrections
to note 01); Leads.

## Sources read

Corpora: `doku` = `library/extracted/doku/`; `cast` = `library/extracted/castellino/`.
Source details and URLs for `cast` files: `/Users/m0/incoming/ebooks/prenatal/Ray Castellino/SOURCES.md`
(all accessed 2026-11-29). Reading was split across five parallel readers of
the same protocol; every quotation in this note was re-checked with
`flatgrep.py` against the flat file before being written down.

| id | author, title, year | file | size | read how |
| --- | --- | --- | --- | --- |
| ET-1 | Castellino, *Teachings of Ray Castellino*, class 1 "Self to Social Nervous System", edited transcript, 26 Aug 2020 (© Ray Castellino 2020; "Page N of 20") | doku `The_Teachings…(2020)_01_-_Transcripts_of_Teachings_Class_1…` | 47 kB | full |
| ET-2 | id., class 2 "The Principles", edited transcript, 2 Sep 2020 (printed page numbers 1–24) | doku `…(2020)_02_-_Final_Transcripts_The_Principles` | 63 kB | full |
| ET-3 | id., class 3 "Safety and Intention Setting", edited transcript, 9 Sep 2020 (pp. 1–26) | doku `…(2020)_03_-_Safety_and_Intention_Setting_Final_Transcript` | 64 kB | full |
| SL20-1…6 | id., slide decks classes 1–6 (26 Aug, 2 Sep, 9 Sep, 16 Sep, 23 Sep, 30 Sep 2020); a few slides © Kate White 2018/2020 or © 2013 Anna Chitty and Ray Castellino | doku `…(2020)_0N_-_…_Slides` | 2–7 kB each | full |
| V20-1, 1a, 2…7 | id., subtitle transcripts of the seven classes incl. supplement 1a and class 7 "Summary, Q&A, Conclusions" (machine subtitles; locator = minute marker) | doku `video_The_Teachings_of_Ray_Castellino_(2020)_…` | 570 kB total | full (V20-1…3 cross-checked against ET-1…3) |
| SM-00 | Castellino, "The Stress Matrix: Implications for Prenatal and Birth Therapy", *JPPPH* 15(1), Fall 2000, 31–62; ProQuest printout of 3 Nov 2012, "Page N of 17" | doku `…(2020)_04_-_The_stress_matrix…` | 74 kB | full; figures absent from text layer |
| BF-04 | Castellino, "Supporting Successful Breast Feeding and Attachment", June 2004, preface Jan 2009 (self-published) | doku `…(2020)_01_-_Supporting_Successful_Breastfeeding…`; same text in cast `2004_-_…` | 50 kB | full; "art. p." = printed article page = PDF page − 2 |
| KW-13 | Kate White, "Interview with Ray Castellino … 'The Principles'", *JPPPH* 27(3), Spring 2013, 263–275 | doku `…(2020)_02_-_The_Principles_Interview…`; same in cast | 29 kB | full; printed page = PDF page + 262 |
| V24-1…5 | *The Teachings of Ray Castellino Continued*, classes 1–5, 2–30 Apr 2024: Regina Bücher; Alison Greene-Barton; Mary Jackson; Tara Blasco; Blasco and Jackson (machine subtitles) | doku `video_…Continued_(2024)_0N…` | 330 kB total | full |
| S24-2 | Greene-Barton, class 2 slides, 2024 | doku `…Continued_(2024)_02_-_Class_2_Slides` | 11 kB | full |
| SL-WS | Kate White, "Understanding Womb Surround Group Process", © 2016 | doku `03_-_Understanding_Womb_Surround_Group_Process` | 7.5 kB | full (PDF pages) |
| SL-LANG | Kate White with Lois Trezise, "The Language of Prenatal and Perinatal Healing", © 2018 (c. late 2019) | doku `01_-_The_Language…` | 11 kB | full |
| SL-SHADOW | Kate White, "The Baby is in the Shadow", © 2019 | doku `02_-_The_Baby_is_in_the_Shadow` | 15 kB | full |
| SL-7SK | Kate White, "Are You Really There For Me? 7 Skills of Self and Co-Regulation", © 2016 (incl. Chitty/Castellino chart) | doku `Are_You_Really_There_For_Me?…` | 7 kB | full |
| SL-CATCH | Kate White, "Catching Babies, Catching Mothers, Supporting Families", ≥ 2013 (no Castellino content) | doku `Catching_Babies…` | 11 kB | full |
| RC-95 | Castellino, "The Polarity Therapy Paradigm Regarding Pre-Conception, Prenatal and Birth Imprinting", APTA, Ann Arbor, June 1995; footers "August 1995, revised March 1996" (pp. 1–46) and "February 17, 1995, revised, June, 1995" (appendix); every page "may not be reproduced" | cast `1995_-_The_Polarity_Therapy_Paradigm…` | 148 kB, 61 pp. | full (appendix pp. 47–61 skimmed) |
| RC-BwN | Castellino, "Being with Newborns …", written 1996, *JPPPH* 35(3), Fall 2021 | cast `1996_-_Being_with_Newborns…` | 62 kB | full |
| SUP-08 | Castellino, "The Castellino Prenatal and Birth Training Supervision Process", © 2008 (text says May 2011; *Cranial Wave* Summer 2011; APTA web 2019) | cast `2008_-_…` | 22 kB | full |
| CW-10 | *Cranial Wave*, Spring 2010, Kate White, "Interviews with Pioneers …" (Castellino pp. 4–12) | cast `2010_-_Cranial_Wave_Spring_2010…` | 195 kB | White's intro (pp. 2–3) and Castellino interview (pp. 4–12) full; other interviews searched for "surround" |
| CV-13, CV-17 | "Ray's Vitae", 29 May 2013; "Ray's Vitae with Publications", 11 Mar 2017 | cast `2013_-_Rays_Vitae…`, `2017_-_Rays_Vitae_with_Publications…` | 22 / 35 kB | CV-17 full; CV-13 compared |
| EI-14 | Nancy Eichhorn, "Life in the Womb: Life All Around", *Somatic Psychotherapy Today* 4(1), Spring 2014, pp. 62–65 | cast `2014_-_…` | 16 kB | full |
| WS-17 | Kate White and Ray Castellino, "How We Can Be Together From Before the Beginning: Womb Surround Birth Process", *Somatic Psychotherapy Today* web, 14 Feb 2017 | cast `2017_-_How_We_Can_Be_Together…` | 15 kB | full (section headings) |
| KM-20 | Lisa Reagan, "Creating Harmonic Family Resonance …", Kindred Media, 13 Dec 2020 (first published May 2015) | cast `2020_-_Creating_Harmonic…` | 44 kB | full |
| BLOG-20 | Castellino, "A New Journey Begins", 12 Nov 2020 | cast `2020_-_A_New_Journey_Begins…` | 2 kB | full |
| OB-21 | Korst, Buecher, Stulz-Koller, Käppeli-Valaulta, obituary, *JPPPH* 35(1), Spring 2021 | cast `2021_-_Obituary…` | 5 kB | full |
| PP-21 | Tara Blasco, *Principles & Practices* (extracted from BEBA-21), Nov 2021 | cast `2021_-_Principles_and_Practices…` | 36 kB | full |
| SEQ-21 | Blasco and Jackson, "Sequencing Imprints and What To Do About Them", flyer, July 2021 | cast `2021_-_Sequencing_Imprints…` | 4.5 kB | full |
| BEBA-21 | Highsmith, Blasco, White, Melin, Jackson, Kelsey, Leigh, *The BEBA Retrospective Study*, 21 Nov 2021 | cast `2021_-_The_BEBA_Retrospective_Study…` | 475 kB, 222 pp. | Acknowledgements, Sections I–II, method, Section V opening, Section VIII; keyword search |
| BEBA-nd | BEBA handout "About Ray Castellino, Tara Blasco, Mary Jackson", n.d. (c. 2014) | cast `n.d._-_About…` | 2 kB | full |
| REV-13 | Castellino, review of John Chitty, *Dancing with Yin and Yang* (cf. *JPPPH* 28(2), 2014) | cast `2013_-_Review…` | 6 kB | full |

Locator conventions: ET = printed page; SM-00 = "PQ p." (ProQuest printout
page); V = `[hh:mm]` minute marker preceding the passage, "(transcript)";
SL = slide number; RC-95, RC-BwN, CW-10, BEBA-21 = printed page; EI-14 =
journal page; CV, PP-21, SEQ-21 = PDF page; web texts = no page.

## Not read / failed

- **Stress Matrix figures 1–3** (the chart itself, the Nervous System Hierarchy
  Chart, the congruent-corollaries list) are not in the ProQuest text layer.
  The model in section 3 is reconstructed from the prose.
- **Subtitle quality**: names garbled throughout ("Ray Casto", "Taurus" =
  torus, "wo surround", "Grace's/Gray's" = Ray's, "Franklin Sills", "Yap
  VanderPol" = van der Wal, "Barbara F Dyson" = Findeisen); some phrases split
  by minute markers verify only as halves and are quoted as halves or dropped.
  The family videos inside V24-3…V24-5 are close to unreadable and are used only
  structurally.
- BEBA-21 Sections IV (interviews), VI (duplicate of PP-21) and VII not read.
- CW-10 interviews with Emerson, Sills, Martin and Menzam: searched for
  "surround" only (none in Emerson's).
- Not taken from `cast`: the Spanish translation of KW-13 (skipped by brief);
  the 2004 breastfeeding paper and the 2013 interview there are the same texts
  as in `doku`.
- RC-95 appendix of Stone quotations (pp. 47–61) skimmed, not read line by line.


## Summary of the lineage

Castellino (1944–2020) came from music teaching, Randolph Stone's Polarity
Therapy (from 1968/69), chiropractic (DC 1981), Lowell Ward's stressology and
James Said's Polarity correlation, and cranial work with Franklyn Sills (met
1979/80). He met William Emerson in 1987, trained with him 1987–92, co-led three
of Emerson's five-day workshops in 1991–93, and from 1989 built with Emerson and
later Sills a shared treatment model for babies (RC-95; CV-17; CW-10). By his
own account the womb surround began in **1992** as a containment for himself:
after facilitating a whole family alone, "without the form", he gathered
friends in Santa Barbara to explore early imprints in a small group (CW-10,
pp. 8–9). BEBA followed in 1993 with Wendy McCarty; regular workshops (two a
month, more than 450 by 2015) and the Foundation Training ran from 1993/94. No
text in this cluster says who coined "womb surround" or links Emerson to the
term; the format — small group, one turn person, intention, principles,
essence statements, debrief — is his.

His 2020 teaching, given in the last months of his life, is a set of skills
rather than a theory: orient to the present (Mother Earth, Father Sky; Present
Age, Present Eyes), move "from self to social nervous system", rest in the
Field, find the leading edge and pendulate between it and the Blueprint, keep
tempo slow enough for choice, never relive. The eight principles (Welcome
added from Klaus Käppeli and Regina Bücher, 2017–20) are the container; two
layers of support and supervision are its conditions. His theory layers are
older: Stone's gunas mapped onto the conception–implantation–discovery triad,
recapitulated through the trimesters and "compressed" at birth (RC-95), and the
Stress Matrix (SM-00), a single continuum from quiet presence through active
alert and fight/flight to shock and death, with the leading edge as the
transition before overwhelm. Mary Jackson (midwife) supplied the birth and
"supported attachment" side; Anna Chitty the working sense of Blueprint and
mid-space; Kate White organised and published the wording. After 2020 Tara
Blasco and Mary Jackson lead BEBA and Castellino Training; the 2024 continuation
(Bücher, Greene-Barton, Jackson, Blasco) adds dynamic creative opposition and
dynamic squeeze for the "too slow" failure (collapse), the baby's side of
physiological birth, and imprint lists for substances, forceps, vacuum and
caesarean — always framed as potentially lifesaving and without guilt.

## 1. The womb surround process in his own words

Sources for this section: the edited transcripts ET-1, ET-2, ET-3 (Castellino
Training's own edited text of classes 1–3, preferred over the subtitles), the
2020 slide decks SL20-1…SL20-6, the subtitles V20-1…V20-7 for classes 4–7, and
the course papers. Register `psychological`/`biodynamic`, warrant `reported`
(his clinical and workshop experience) unless marked.

### 1.1 Origin and history — what he says, and what he does not

- **His own dating: "late 80s, early 90s"**, an "early version":

> About the same time in the late 80s, early 90s, I was doing an early version of what I now call Womb Surrounds.
— ET-3, p. 14

  The story that follows is the origin of **intention setting**: a man who had
  phoned four months before a workshop "dove right into this huge cathartic
  display" in his turn and was afterwards upset that Ray had not done what he
  had asked for. "I did not have intention setting as a major part of the
  form I used in my work back then." (ET-3, p. 14). He then borrowed the
  osteopaths' baseline (hold the head at the start, compare at the end) for
  pre- and perinatal work (ET-3, p. 14).
- **Where the principles came from**: "from years of working with families and
  years of doing small womb surround™ workshops" (ET-2, p. 3); "I needed
  guiding principles, because dropping into the pre and perinatal field is an
  entirely different realm of experience than dealing with later trauma"
  (ET-2, pp. 3–4). The slide deck calls them "Family and Womb Surround
  Principles" and says "Castellino refers to them as BEBA Principles"
  (SL20-2, slide 3).
- **Welcome** was added at the suggestion of Klaus Käppeli (Switzerland), author
  of *Die Schule — Geburts- und Lebensraum des Kindes* (ET-2, p. 7). No date.
- **William Emerson** appears in ET-1…ET-3 only as the source of two terms and
  as a friend on the phone: "accurate reflection" ("This term accurate
  reflection comes from William Emerson", ET-1, p. 6; "my old friend, William
  Emerson", ET-2, pp. 9–10); "marinate", "a word that William Emerson used when
  he described the prenate marinating in the experience of the womb" (ET-3,
  p. 10); a phone call "in 1989 or around that time" in which Emerson told him
  "Ray, all the skills you have, you have because of that sensitivity." (ET-3,
  p. 10). In SM-00 Emerson is the source of "premarginal stress" and of the
  split/glossy eyes in shock affect (PQ pp. 3, 5).
- **Nowhere in ET-1…ET-3, SM-00, BF-04 or KW-13 does Castellino say who coined
  "womb surround"**, nor does he credit Emerson with the format. He speaks of it
  as his own ("what I now call Womb Surrounds"; "When I started doing Womb
  Surround workshops", ET-3, pp. 14, 18) and marks it ™ throughout ET-2. The
  year 1992/93 does not occur in his own words in this material (for KW-13 and
  the class 4–7 subtitles see below).
- **Mother Earth, Father Sky**: "an exercise that I developed probably 35 years
  ago" (ET-1, p. 4), i.e. c. 1985; a friend whose name he cannot recall added
  the words "Mother Earth and Father Sky"; BF-04 names her as Clare Dolby, DO.
  He has opened every training with it "For the past 15-20 years" (ET-1, p. 5).
- **Stone and the Blueprint**: "The term Blueprint was coined by Randall
  [= Randolph] Stone, who put Polarity Therapy together." (ET-1, p. 16). The
  2020 working sense of Blueprint is Anna Chitty's ("I want to thank Anna Chitty
  for doing the work she's done on establishing relationship to the Blueprint",
  ET-1, p. 5); "mid-space" for the osteopaths' "midline" is also Chitty's
  (ET-1, p. 4; ET-2, p. 22).
- Other named influences in 2020: Peter Levine (titration, pendulation,
  warble, "we cannot go back and change our history", ET-3, p. 9); Stephen
  Porges (three-part autonomic nervous system, ET-2, p. 12); Allan Schore
  (*Affect Regulation and the Origin of the Self*, cited as "Regulation and the
  Origin of the Self", ET-2, p. 12); Alfred Adler (mutual support and
  cooperation, behaviour as communication of a need, ET-2, pp. 7–8); Montessori
  (choice, ET-2, p. 8); Klaus, Klaus & Kennell (bonding, ET-2, p. 12); Jaap van
  der Wal ("the mother is the external body of the baby", ET-1, p. 3; ET-3,
  p. 2); Grantly Dick-Read ("if we are caring for mothers, we are caring for
  their babies", ET-1, p. 3); the Stanford "Children's Project" and the "REI
  project in Romania" seen with his wife Sandra and infant daughter Sasha in
  the late 1970s (diaper change with the baby lifting her own leg on request,
  ET-2, p. 10). ("REI ... in Romania" is the edited transcript's wording; the
  Pikler/RIE lineage is the likely referent — Hungary, Magda Gerber's RIE —
  unverified.)

### 1.2 Format: size, days, staff, online

- **4–6 participants over 4–6 days**: "the small womb surround tm workshops that
  have four to six participants in them over a time period of four to six
  days, where adults can explore their own early life" (ET-2, p. 3).
- **Team, not one-to-one**: "I will be present, along with a co-facilitator,
  and somebody on a camera recording." (ET-2, p. 3). Attention goes to "the
  Social Field — the energy of what is happening with that family and what is
  going on between the people", which he distinguishes from cranial work,
  Polarity, Rolfing and verbal psychotherapy (ET-2, p. 3).
- **Online**: "Lately, we have even been experimenting with womb surrounds tm
  online … This work is best learned in person, though." (ET-2, p. 3). A
  participant reports a womb surround with Ray and Cindy "two months ago"
  (i.e. mid-2020) and a "sequencing workshop" a year before (ET-3, p. 24).
- **Afterwards**: "In the Womb Surrounds, we do it in a way where we make
  ourselves available to talk with people afterwards, so you have the support
  to play those edges" (ET-3, pp. 24–25).
- Layers of support for the teacher himself in an online class: "I have my
  assistant Cindy here, who is a layer of support to me." (ET-2, p. 2).

### 1.3 Intention setting (ET-3, pp. 13–19; SL20-3, slides 4–5)

The four + three guidelines, which the slide says "have been developed over
decades of experience in Womb Surround™ and family sessions" (SL20-3, slide 4):

1. Intentions may be general ("I want to embody more") or specific ("know when
   my attention moves in and out of presence").
2. One intention or a list; with a list the practitioner looks for the common
   theme (the toilet-roll anecdote, ET-3, p. 18).
3. **Always present tense**; stated in the past, "the potency or strength will
   not gather" (SL20-3, slide 4).
4. The practitioner accepts the intention or negotiates it "until you are able
   to get behind the intention too"; an intention "to see God" is referred "to
   a higher power" (ET-3, p. 14).
5. In a group, everyone understands and supports the turn person's intention.
6. If it does not "land": "What do you want different in your life tomorrow or
   the day after this workshop?" (SL20-3, slide 5).
7. The practitioner remembers the intention and restates it when the person
   drifts; on the third drift, the person adds "Today my intention is …" to
   what they say (ET-3, p. 19). Many people "unconsciously distract themselves
   from their intentions" because "historically they were not safe to express
   their intentions" (SL20-3, slide 5) — the link back to safety.

With families: intention is taken from the parents on the phone first; the
children's intentions are learned by playing, never by asking them; the
debrief relates the children's behaviour to the parents' intention (ET-3,
p. 15). If parents want him to "fix" the child: "I'm sorry. I'm not able to do
that. That is out of my scope of practice." (ET-3, p. 20).

### 1.4 Safety (ET-3, pp. 2–12; SL20-3, slides 2–3)

- **Safety is a primary developmental need** (ET-3, p. 3), learned prenatally
  through the mother's felt safety (van der Wal, Dick-Read).
- **Protection** is part of safety; the anxious hovering adult is not
  protection; the relaxed adult who spots a child at the edge of its skill is
  (ET-3, p. 3). In groups: "Okay, is somebody here willing to guard the
  doors?" (ET-3, p. 7) — the surround physically enacts protection.
- **Present Age, Present Eyes** (eight steps, SL20-3, slide 2): (1) feel the
  surface you sit or lean on; (2) assume your present age; (3) look through
  present-age eyes — "Do not imagine anything. See what you see."; (4) see any
  others present; (5) assess your safety from present age and eyes; (6) attend
  to sensations from present-time perception; (7) note thoughts or sensations
  from implicit somatic memory "as memory" and return to present age, present
  eyes; (8) repeat step 5 until there is a shift. ET-3 adds: "Oh, hi there. Hi,
  memory. Yes, that did happen." (p. 9).
- **Safety slide** (SL20-3, slide 3): "The only time anyone can feel safe is in
  the present moment."; sensations that arise in a mundane present room are
  probably history; "Naming the history as history … uncouples (Peter Levine's
  term) them from the present moment"; "Our nervous systems can only regulate
  in the present moment."
- **Tone**: if one drops off in the slow pace, add muscle tone — feet, seat,
  flexing, pushing on a wall or table; with a partner, palms meeting in
  "dynamic creative opposition", which "increases the tone, but it also
  increases the somatic social nervous system" (ET-3, pp. 1–2, 12).
- **Sensitivity**: hypersensitivity is common in the field, increased by birth
  interventions and prenatal substances (his mother smoked "three packs of
  cigarettes a day" when pregnant with him, ET-3, p. 10); one has "choice about
  how sensitive you want to be", gained "through the body" by repetition
  (ET-3, p. 11).
- **Functional range**: "the space just before the edge, which Peter Levine
  calls the warble zone, and I call the functional range" (ET-3, p. 23). The
  2020 chart "The 'Window of Presence'" (SL20-1, slide 14; © 2013 Anna Chitty
  and Ray Castellino, revised March 2014) places a "Functional Range, Social
  Nervous System 'Flow'" between two lines marked "Active Boundary of
  Copability", with "Above the Range" and "Below the Range" outside them.

### 1.5 The principles as he words them in 2020

The slide wording (SL20-2) is the school's current wording almost verbatim
(compare W-CT-P in note 01); what he *says* about each in ET-2 is the new
layer.

1. **Welcome** — slide: "To be welcomed and received for who we are is a
   conception right, birth right and primary developmental need." He: welcome
   and reception refer to "conception, throughout gestation, and birth"; a
   parent who was not ready can say so honestly ("My struggle is not about
   you"), and later repair ("I welcome and I receive you. I want you. I didn't
   know before. I'm sorry."); "it is never too late, but it takes communication
   with our babies to overcome missed opportunities"; "kids and babies are
   extraordinarily forgiving" (ET-2, pp. 6–7). Developmental *needs* are
   distinguished from developmental *stages* (ET-2, p. 5).
2. **Mutual Support and Co-operation** — slide: "Come into connection in a way
   that mutually respects and encourages each other's wellbeing. This is not
   cooperation at the expense of self …". He: from Adler — behaviour is "an
   expression of a need, or a want that has purpose underneath it"; the
   practical form is to "sit with a person so that we can start to move in the
   same rhythm"; families, like a wood one sits in, come into "harmonic
   resonance" after about 20 minutes (ET-2, pp. 7–8; ET-1, p. 15).
3. **Choice** — slide: "Move at a pace or tempo that allows each individual to
   track their experience and to know if the direction feels right; having
   enough space to know and say yes, no, or maybe. 'No' is welcome and honored
   and is a repair for childhood forcing." He: "When we make choice in a slowed
   down tempo, we drop below the level where implicit trauma memories lie and
   we have the opportunity to touch the Blueprint." (ET-2, p. 9); "You realize
   you do not have a choice unless you can say no, and a lot of times, you have
   to say no before you can say yes." (ET-2, p. 10); parents' right to say no
   to medical protocols, "I am not against the protocols" (ET-2, pp. 10–11).
4. **Self Regulation — The Pause** — slide: "Take the time needed in order to be
   able to integrate our experience moment by moment. When a pause is taken,
   processing stops until the person's pause is complete." He:
   "Self-regulation is a consequence of co-regulating." "Self-regulation does
   not mean I go off and do it by myself." (ET-2, p. 11). "You never take
   pauses to slow somebody else down. You take a pause because you are feeling
   activated yourself, and you take it for yourself." (ET-2, p. 13, the dinosaur
   boy). Use a **signal**, not words: "by the time I realize I need a pause I am
   activated, and it is harder to get my words. But, my signal is an action"
   (ET-2, p. 15; his: raising a hand). In class 2 a participant calls a pause
   and he takes it at once ("This is tough stuff", ET-2, p. 12).
5. **Self Care** — slide: "Eat, rest, sleep, hydrate, rest, eliminate, etc. as
   needed. Self-care supports the individual and the group. Self care includes
   [two] layers of support to mom, baby and the people who support them." He:
   falling asleep in his class "I consider that action a contribution to the
   group"; "we need competent layers of support, at least two, and not just in
   our family" (ET-2, p. 16); "You do not need my permission to do self-care."
   (ET-3, p. 13).
6. **Brief Frequent Eye Contact** — slide: "(about every 2.5 minutes)". He
   coaches couples to look at each other "every two and a half minutes"
   (ET-2, p. 4); discovered with an English family who had adopted a
   three-year-old from China and "barely looked at each other" in 40 minutes
   (ET-2, p. 18). "On screen it is impossible to make direct eye contact with
   another person. You can give the illusion of it." (ET-2, p. 17).
7. **Touch and Attention** — slide: "Most adults have their attention and touch
   coupled together. Infants appear to be as responsive to what adults do with
   their attention as with their touch." He: the mother who turned to a ringing
   phone, the child's eyes "like deer in the headlights", a freeze (ET-2,
   p. 19); "Usually we move our touch before we move the attention." The child
   often answers "not ready … Let's just stay a little bit longer" (ET-2,
   pp. 19–20). He covers it "a lot in the womb surrounds" (ET-2, p. 20).
8. **Confidentiality** — slide: "hold sacred each others' stories … Babies
   confidentiality is often violated. If we are going to talk about our babies
   to others with them present, include the babies in the conversation." He:
   the pharmacy queue, a baby waking and agitating while the mother tells the
   birth story to a stranger; "When we start to tell the baby's birth story, we
   start to tell something about the baby's experience." (ET-2, p. 21).

"Every single time we start a new training, we invoke the principles." (ET-2,
p. 23); "simply invoking the principles brings layers of safety into the
Field" (ET-3, p. 1). Their function is a container: "The pre and perinatal
scope is so preverbal and broad that it requires guiding principles, so we do
not get lost in the work." (ET-2, p. 4).

### 1.6 Self to social nervous system; the Field; harmonic resonance (ET-1)

- Sequence of class 1 (SL20-1, slide 3): present moment → self (Mother Earth,
  Father Sky) → igniting the social nervous system (hands to face, Anna
  Chitty's facial massage) → connecting with the Field → connecting with the
  group and Field → entering the Field → resting in the Field.
- **Mother Earth, Father Sky**: attention pendulates sacrum ↔ a comfortable
  place in the head, then back ↔ front ("the back is motor and the front is
  sensory"), right ↔ left ("right side is more outgoing and left side is more
  receiving"), inside ↔ outside; 20 minutes a day for about three months
  (ET-1, pp. 5, 12–13). He does not visualise: "No, I don't visualize." (ET-1,
  p. 12). Mother Earth first because "the primitive streak and the notochord
  form from the bottom up" (ET-1, p. 11; `morphological` claim used as
  metaphor — the streak does extend caudal→cranial, the neural tube closes
  from the middle both ways).
- **Mid-space is "the portal to Presence … the portal to what we call the
  Blueprint"** (ET-1, p. 5). "Connecting to presence is the only portal we have
  to discover who we are." (ET-1, p. 6).
- **Implicit memory**: preverbal somatic memory "that we do not recognize as
  memory", so it "feels like it is happening now"; the work is
  differentiation (ET-1, pp. 3–4). "By five months gestation, sounds and words
  start having more meaning" (ET-1, p. 3; `claimed`).
- **The Field / torus**: perceived from one's own mid-space, without giving it
  meaning: "you do not give the energy any meaning. If you give it meaning, you
  can get your own psyche messed up" (ET-1, p. 9); "We do not have to make the
  torus … The torus just shows up when a group Field comes into resonance."
  (ET-1, p. 17). `biodynamic`, `claimed`.
- **Harmonic resonance = co-regulation**: "Harmonic resonance is co-regulation.
  The same resonance that happens when mom and baby are skin-to-skin." (ET-1,
  p. 15). The Mamatoto group of 22 babies and 18 parents: Ray and Mary Jackson
  sat, kept eye contact with each other and named the babies' behaviour; in
  20 minutes "everybody was humming" (ET-1, pp. 15–16).
- **Accurate reflection** (Emerson's term): the baby "shapes and grows in the
  womb and outside the womb through social accurate reflection" (ET-1, p. 6);
  in practice, parents' true statements to the baby about their own state
  ("Baby, this is a tough day and you are not causing it. I'm just having a
  hard time.", ET-1, p. 11). BEBA observation: children of parents who make
  such "differentiation statements" "tend to be more differentiated sooner"
  (ET-1, p. 11; `reported`, unmeasured).
- **Tempo**: "Our intrinsic, innate tempo is much, much slower than our daily
  functioning … Most adults are way too fast for babies." (ET-1, p. 15). He
  speaks slowly on purpose and because of learning disabilities: "my
  disability has been my strength, because the ability to go slow is a center
  point to this type of work" (ET-3, p. 1). The "breadcrumbs" that one is in
  the present: "the tempo slowing down, mind getting quieter" (ET-1, p. 19).
- **Babies and expansion/contraction**: "the babies need us paying attention
  more to the expansion and contraction than something specific going on with
  their bodies. Babies are just beginning to orient themselves in their bodies
  and they may not even be all the way in." (ET-2, p. 22).

### 1.7 Leading edge, titration, pendulation (V20-4, SL20-4; SM-00)

- **Leading edge** (V20-4, [00:30]–[00:52]). Image of a forward bend: go to
  the first resistance, "back up just a smidgen", hang out there and let the
  tissue make way ("You know, you go to the point where you find resistance
  And Then you back up a smidgen and you hang out there", V20-4, [00:32],
  transcript). River: flat water → ripple → warble → rapids; one backs off to
  "the place just before the warble". He sets his term beside Emerson's
  "premarginal stress", Levine's "warble", Sills's "perturbation" and Anna
  Chitty's "Warble Zone" (SL20-4, slide 5) — the same lineage as SM-00 (PQ
  p. 6), twenty years on. On the Chitty/Castellino chart (SL20-4, slide 11)
  the leading edge is "A space before the activation", inside the functional
  range; above the upper "Active Boundary of Copability" lies fight/flight,
  below the lower one "Freeze, Drop Out, Dissociate, Collapse".
- **Protocol** (SL20-4, slide 8): anchor in present time, present age, present
  eyes and the felt sense of the field → find where in the sequence activation
  starts → pause and re-anchor → back attention off to just before that point
  → approach again and back off ("That can be the pendulation, and the movement
  can be minute") → hang out there and let the two poles, "Trauma/Activation"
  and "Resource/Blueprint", define themselves → repeat → "The system
  transforms itself."
- **Pendulation**: "The pendulation is what you're doing with your attention."
  (V20-4, [01:07], transcript) — between mid-space/Blueprint and the edge of
  the activation. Mother Earth, Father Sky is itself "a pendulation exercise"
  (V20-7, [00:52]).
- **Titration** (credited to Levine; chemistry: a few drops at a time so the
  solution does not explode, V20-4, [00:40]). SL20-4, slide 13: titration "Is
  more than adding 'little bits'"; "Slowing down is the slower tempo into the
  traumatic memory". He titrates by slowing his own tempo and finding the
  other's rhythm, "not the imprinted rhythm" but the one underneath (V20-4,
  [00:41]).
- **No reliving**: "We don't need to recapitulate the trauma in ourselves,
  relive it. We just need to cultivate the skill to go to the edge. And then
  back up a little bit." (V20-4, [00:49], transcript). Against catharsis:
  earlier PPN work emphasised "cathartic expressions"; going fast lifts the
  process into the limbic level where "I can cathart and cathart and cathart
  and cathart, and I won't get to the base of it." (V20-5, [01:10]–[01:13],
  transcript) — the same argument as SM-00 PQ pp. 12–13.
- Exercises can activate: "do the exercise, but don't push it" (V20-7, [00:54]);
  "Don't expect any of this stuff to center you" (V20-7, [00:57]).

### 1.8 Movement and resistance; dynamic creative opposition

- **Imprint** = "breaks in continuity and/or resistance to movement" (SL20-5,
  slide 2). "breaks in continuity" is "a term that i, I coined" (V20-5,
  [00:51], transcript); the phrase is already in SM-00 (PQ p. 3, "breaks of
  continuity in movement patterns") and in the Gabe case. Moving an arm very
  slowly he finds points of resistance, each "a portal into an edge where
  there's an imprint" (V20-5, [00:51]).
- Kinds of movement (SL20-5, slide 4): subtle (fluid tides, cranial bones,
  field changes, "Broadening and Deepening"), gross (extremities, torso
  flexion/extension/rotation), head and neck.
- **Facilitated movement** (SL20-5, slide 13): "Very slight minute resistance to
  the movement"; the resistance is "accurate reflection" that supports
  proprioception; the practitioner gently supports "what the baby is not able
  to physically do yet". In the adult womb surround the group gives "slight
  resistance so you can actually feel yourself moving through" and "we can
  actually do tremendous repair on how we were born ourselves" (V20-6, [01:36]).
- **Dynamic creative opposition**, his only 2020 use: palms meeting, or pushing
  a wall or table, which "increases the tone, but it also increases the
  somatic social nervous system" (ET-3, p. 12; V20-3, [01:01]). The term does
  not occur in V20-4…V20-7 or SL20-4…SL20-6. Its full development (with
  "dynamic squeeze") is in the 2024 continuation, class 2 (section 1.12).
- "Babies need relationship and resistance." (ET-2, p. 12) — after the first
  year especially; over-attuned parents "inadvertently over-empower" a child
  (ET-2, p. 14).
- Attention as a force: "Attention occupies time and space"; attention aimed
  at a baby is a magnet; babies blank out, dissociate, agitate or seem to fall
  asleep because "they can't get up and leave the room like we can" (V20-5,
  [00:45]–[00:48], transcript).
- **Repair, not erasure**: "never change the history. The history's gonna be
  the history." (V20-5, [01:52], transcript); "The objective is not to make the
  history go away." (ET-3, p. 9).

### 1.9 The form (V20-6, SL20-6; Kate White's 2016 deck SL-WS)

- Castellino's form is a sequence he applies "in everything I do": **Before /
  Beginning / Middle / End / After**, nested with a kinesiological fivefold
  **Intention / Preparation / Action / Follow-through / Integration** (SL20-6;
  the fivefold slide is "© 2018 Kate White"). "every birth has what happens
  before the beginning, the middle, the end, the after." (V20-6, [00:19],
  transcript). Reason: interventions interrupt babies' sequences, and "the
  pacing determines whether or not we're gonna be able to integrate what we're
  doing" (V20-6, [00:19]). Integration is the phase "most often missed in our
  culture" (Mary Jackson, V20-6, [00:33]).
- *Before* = intake: phone call, each parent's intention; for adults a four-
  to five-page intake (how the parents were conceived, gestation, birth,
  ancestry; Jackson, V20-6, [01:00]); a short form of the principles.
  *Beginning* = principles, the form explained, intention restated. *Middle*
  = the story shown; in family work "Two practitioners, one tracks parents, the
  other tracks baby/child" (SL20-6, slide 11). *End* = "Baby emerges and
  connects with mother/parent and there is Pause" (SL20-6, slide 13). *After*
  = follow-up calls and emails, homework. "The Family is the Client" (SL20-6,
  slide 12). "Blueprint First" heads the training order (SL20-6, slide 4).
- **Kate White's teaching deck (SL-WS, © 2016; not by Castellino)** gives the
  adult womb-surround form explicitly: "Small group 3 – 7", "Who comes?
  Anyone", "Best if stable and curious"; the Form = Principles → Intention →
  Relevant history → Body of the turn → Completion → Essence statements; roles
  = turn person, the surround ("organized, grounded connected field",
  "Listens, reflects, participates"), facilitator; essence statements as "I"
  statements; the turn debriefed "the next day first thing"; come "When you
  are curious about the pattern you are dealing with, not overwhelmed or in
  crisis."; "Turns take as long as they do"; a comprehensive intake sheet
  (SL-WS, PDF pp. 7, 21–28).
- **Group size in 2020**, three statements: 4–6 participants over 4–6 days
  (ET-2, p. 3); "usually in person, I like to do six participants", online
  "four participants … in four days" (V20-4, [00:37]); an online process group
  "has like four participants in it has four support people in" (V20-7,
  [00:06], transcript). "We video almost everything" (V20-6, [00:58]).

### 1.10 Layers of support; what facilitators do and do not do

- **Two layers**: "two layers of support to the baby, two layers of support to
  the mothers" — learned in BEBA with Mary Jackson preparing home births
  (V20-4, [00:03]). An unsupported practitioner is caretaken by clients: "the
  kids will care, take the caregivers if they're not supported enough" (V20-4,
  [00:04], transcript; "care, take" = caretake). "the more resources that are
  obvious to the people I'm working with … the less they have to work to take
  care of me as the practitioner" (V20-7, [01:27]).
- **The model is social**: "That's why the, the model I created is, is a social
  model" — the group model, not one-to-one (V20-7, [01:27], transcript). For
  those who work alone: train a support person, have colleagues to phone, use
  a camera operator as a support person in the room (V20-4, [01:27]–[01:30]).
- **Coach, not therapist**: "rather than doing more therapy, I get to do more
  coaching" (V20-2, [00:19]); "I'm not interested in treating anybody"
  (V20-7, [00:59]); and yet "I'm in charge and I'm soft and gentle and I can be
  firm" (V20-7, [01:03]).
- **Does**: remembers and restates the intention; tracks without interpreting
  ("something's changing now", V20-4, [01:44]); names behaviour; announces
  shifts of touch and attention; slows his own tempo first; changes the subject
  to a resource when the pendulation needs it (V20-4, [01:37]); interrupts
  over-telling ("Pause, Pause. I don't need to hear that whole …", V20-7,
  [01:06]; "your young self does not have to do this right now", V20-7,
  [00:21]); protects (door guards); refers when an intention is out of scope.
- **Does not**: give energy meaning; push catharsis; follow "whatever emerges"
  without an intention; separate parents from children ("I would not work
  there", ET-3, p. 21); slow somebody else down with a pause; reproduce
  people's stories without permission.
- **Prerequisites**: BF-04 requires an introductory fluid-tide craniosacral
  workshop before his training; "This requires Touch and Presence with someone
  who really knows it" (SL20-5, slide 2); distinguishing adult trauma from PPN
  material "is a substantial training question" requiring being "in the same
  room at the same time doing touch" (V20-5, [01:49]).

### 1.11 History, consolidated

What the primary material in this cluster establishes:

- **Castellino's own dating, 2010: 1992.** "I have been refining that form
  since I first began doing them in 1992." (CW-10, p. 9). The origin he gives
  is his own need for containment: about 1990, "So, by myself, I was
  facilitating this whole family without the form that I developed after
  that." (CW-10, p. 8) — he left that session "a wreck"; he then "got a group
  of my friends together in Santa Barbara in the early 90s" to work with adults
  "in a much more contained way" (p. 9); "Doing these small womb surround
  workshops rapidly helped me become way more capable of being with babies and
  families." (p. 9). The workshops also supported his family ("about two
  three- or four-day workshops a month", p. 9, per fork reading). In 2020 he is
  vaguer: "late 80s, early 90s" for "an early version of what I now call Womb
  Surrounds" (ET-3, p. 14 = V20-3, [01:10]). The CVs say "since 1993" (CV-13,
  CV-17) and date BEBA to 1993; RC-95 dates BEBA to 1992 (p. 39). KW-13's
  1992–93 is Kate White's, inside a question. Kate White's own 2010 framing
  reverses the order — BEBA "was the model for what Ray calls the 'womb
  surround and birth process workshop'" (CW-10, p. 4) — and contradicts his
  account. **Best reading: first workshops 1992 (his date), BEBA 1993, regular
  workshops (two a month) from 1993.**
- **Format in 2010**: "The womb surround workshops have seven adult
  participants and take place over four days." Each has a "two- to three-hour
  turn as client" (CW-10, p. 5); facilitating one takes "the same skills" as
  sitting with a family (p. 9). 2014: "typically 7 adult members", enough to
  reproduce family dynamics (EI-14, p. 64). 2017: "A small group of 5-7 people"
  (WS-17). 2020: 4–6 (ET-2), six in person, four online (V20-4).
- **Emerson in the formative years** (CV-17): "Somatic Treatment of Prenatal and
  Birth Trauma with William Emerson Training", 224 hours, 1987–1992 (PDF p. 16);
  "Co-lead 3 five-day workshops with Dr. William Emerson in Pre and Peri-natal
  Therapy" and assisted at four more, 1991–1993, Santa Barbara and Petaluma
  (PDF p. 12). So Castellino was Emerson's student and co-leader in exactly the
  years the womb surround began. In CW-10 (p. 6): "Prior to starting the BEBA
  clinic in 1993, I was looking for someone who could speak the same language
  and came across William Emerson." He sets his contribution against Emerson's
  methods: "Paying attention to intentionality is another contribution that I
  made to the pre- and perinatal movement." (CW-10, p. 8), as opposed to
  evoking memory "by using some external means like continuous breathing or by
  putting a person into a position" (p. 8, per fork reading); he affirms White's
  contrast with "the cathartic method when I studied it with William Emerson
  and Karlton Terry" (p. 7). Kate White's intro has him collaborating with
  Emerson "in 1979" (CW-10, p. 4), which conflicts with RC-95 ("I met Dr.
  Emerson in 1987", p. 3, n. 3), CV-17 and KM-20 (the 1987 APPPAH congress,
  after a friend, Cindy Rawlinson, heard Emerson in Petaluma); 1979/80 is when
  he met **Sills** (CW-10, p. 5). Treat "1979" as an error.
- **The Emerson–Castellino–Sills model (ESC)**: "By 1989 we began collaborating
  on the prenatal and birth theory and treatment model." (RC-95, p. 3, n. 3);
  "I began collaborating with Franklyn Sills in the early 1990s. In March of
  1995, for the first time, all three of us got together" (RC-95, p. 3, n. 3).
  RC-BwN (1996) presents the newborn treatment model as "We (Emerson, Sills, &
  Castellino)" (pp. 3–5). Neither text mentions a group format.
- **CV-17's new sentence**: "Dr. Castellino developed the Womb Surround Process
  Workshop for small groups of adults." (CV-17, PDF p. 1; absent from CV-13).
  WS-17 (co-authored with White): "a form developed by Ray Castellino"; Emerson
  appears only among general "Influences". OB-21's "co-founded … the Womb
  Surround Process Workshops" sits in a list that also covers BEBA and does not
  attribute the name.
- **A hint of an older usage**: "Models of group process before the Castellino
  method sometimes referred to this exploration of early patterns as sacred
  research." (WS-17) — earlier group models existed; none is named, and the
  sentence is about "sacred research", not about the term "womb surround".
- **Nobody in this material says who coined "womb surround"**, and no text
  connects Emerson with the term or the format. Castellino speaks of the
  workshops as his own form and marks the name ™ (ET-2), "Womb Surround™"
  (SL20-3), "Womb Surround Therapy"sm (RC-95, p. 46 — a later replacement page:
  BEBA is "Birthing Evolution, Birthing Awareness" on pp. 9 and 39 but
  "Building and Enhancing Bonding and Attachment" on p. 46). Emerson's own
  interview in the same 2010 issue (CW-10, from p. 13) does not use the word
  "surround". The 1999 Linn epilogue ("At William's suggestion", note 01)
  remains the only text linking Emerson to the phrase, in the different sense
  of an enclosure around one person; since Castellino co-led Emerson's
  workshops in 1991–93, shared vocabulary of that circle is as likely as either
  man's coinage. **Unestablished: who first used the term.** Established: the
  small-group format with turns, principles and intention is Castellino's, from
  1992.
- **What he credits to Emerson**: "accurate reflection"; "marinating";
  "premarginal stress"; "recapitulate" (V20-4, [00:49]); "epic trauma" for
  ancestral/racial trauma (V20-4, [00:09]); doll-and-pelvis birth work: "This is
  something I started learning how to do with William Emerson" (V20-5,
  [01:20], transcript); the 1989 phone call; Emerson as the "cathartic" pole of
  1990s debates (V20-4, [00:43]). Kate White's 2019 deck (SL-SHADOW) also
  describes Emerson as having "Redefined birth stages as imprints" and as
  "Cathartic".
- **Why a group format** (KW-13, p. 265, per the fork's reading): his
  counter-transference with babies was so strong that settling took "an hour or
  two and sometimes into the next day"; the womb surrounds were "a fast track
  to understanding" baby sessions; shifting attention "to the energy in the
  relationships" was "discovering what is now referred to as a social nervous
  system or group resonance" (p. 266). By 2013 he had led "over 400 small group
  process workshops" (p. 263). "Since 2005" he opens every womb surround and
  every family intake with Mutual Support and Cooperation (p. 266).
- **The Stress Matrix paper's genesis**: "back in the nineties, uh, David
  Chamberlain helped me write an article that the APA Journal published"
  (V20-4, [00:42]; "APA" = APPPAH), "pre Porges".
- **Polarity and Stone**: Blueprint is Stone's term (ET-1, p. 16); the
  buttock-lever self-care exercise is from Stone (ET-3, p. 13); a 1970s Polarity
  practice in Berkeley (V20-5, [01:25]); James Said introduced him and Sills to
  Ward's stressology correlated with Polarity in 1980 (SM-00, PQ pp. 5–6). He
  assisted Sills's "very first American training" (V20-4, [00:47]).

### 1.12 The 2024 continuation: how his colleagues teach it (V24-1…V24-5, S24-2)

Teachers (from content): V24-1 Regina Bücher (met Ray 1996; Klaus Käppeli
present), V24-2 Alison Greene-Barton (about ten years at BEBA; approved
womb-surround facilitator and mentor), V24-3 Mary Jackson (home-birth midwife
since 1975, 2,500+ births), V24-4 Tara Blasco (BEBA since 2001, co-director
with Ray until 2020, now director), V24-5 Blasco (forceps, vacuum) and Jackson
(caesarean). Moderator "Christine/Kristen", surname not given. This is
second-hand Castellino: attribute to the teacher, and to Ray only where they
say "Ray's observations" or show archive video of him.

- **Blueprint / imprint** (Bücher): the "Somatic Blueprint" is "there even
  before there came in any imprint"; imprints are adaptations made *through*
  the blueprint — "the hiding is the imprint, but the imprint is also coming
  through the blueprint" (V24-1, [00:21]); "So the imprints are very precious,
  and it's not about getting rid of them" (V24-1, [00:22]). Jackson: the
  blueprint is "the pureness and the perfection and the peaceful place that we
  dwell in" / "before we come into physical form" (V24-3, [00:57]–[00:58];
  two halves, split by a minute marker; `cosmological`, `claimed`). S24-2: "slow, safe, predictable, and reliable".
- **Leading edge** (Bücher): "The leading edge is the place where the imprint
  and the blueprint meet, where the imprint, where the challenges and the
  resources meet" (V24-1, [01:19]); "Ray called it the functional range";
  working at the edge widens the range.
- **Window of presence and functionality** (Greene-Barton, V24-2, [00:16]–
  [00:18]; S24-2): too fast → disorganisation, chaos → Pause; too slow →
  "collapse, dissociation, shock, numbness", also "worthy of a pause":
  "sometimes when someone goes too slow, uh, they can slow down to a point of
  collapse" (V24-2, [00:18]). **Slowness is not unconditionally good** — this
  is the lower boundary of the SL20-1/SL20-4 chart.
- **Dynamic creative opposition (DCO)** (S24-2; V24-2, [00:35]–[00:45]): builds
  "energetic potency", slows autonomic firing, wakes a person out of
  "parasympathetic drop out"; follows the person's gestures in an "intuitive
  energy and movement dance", with permission, frequent check-ins, naming each
  move aloud; creates "tone", "the container that holds the fluidity"; a
  channel for rage (Ray played "the monster" in family sessions). Range: from
  forehead-to-forehead to hand wrestling; counter-pressure to a baby's palate
  counts. Origin credited to "Body into Being" (Ray with Anna Chitty).
- **Dynamic squeeze (DS)**: "Dynamic squeeze is an important tool when working
  with freeze and shutdown states" (V24-2, [00:35]; also S24-2); held by one
  person or "consciously sandwiched by two people", into the joints, naming the
  body parts, always with permission. Facilitators use it on each other in
  womb surrounds when their own systems start to go.
- **Layers of support**: "Two or more layers of healthy human support other
  than yourself" (S24-2); camera and supervision also count (V24-2, [00:56]).
- **Facilitated movement**: "It's not moving the baby to get all the way to
  where he wants to go, but it's just supporting him to do it in his own power"
  (Jackson, V24-3, [01:10]); in archive video Ray works from ankles, knees and
  hips toward the core (V24-5, [02:01]).
- **Sequence**: "Before, Beginning, Middle, Ending and Afterwards" (S24-2),
  mapped onto pre-conception / conception / gestation / birth / integration
  (V24-2, [00:29]).
- **Welcome**: Bücher: "Klaus and I added to Grace's principle, and Gray took
  it to his principle" (V24-1, [00:26]; "Grace's/Gray" = Ray's) — consistent
  with ET-2 p. 7 (Käppeli's suggestion).
- **A womb-surround turn** in 2024: "normally two to three hours" (V24-4,
  [01:28]); a turn starts with the principles and the intention (V24-3,
  [01:06]).
- **The school's own self-reading protocol** (S24-2, slide "A List of Possible
  Early Traumas to Consider"): the trauma list is to be read later "in your own
  time"; it "is best viewed when you feel grounded and when you can take the
  time and space for your feelings"; remind yourself of your layers of
  support; orient to present age and present time; "I have intentionally put
  resourcing pictures with each list"; "Intrinsic memory can surprise you. If a
  body memory surfaces, take a pause, orient yourself to the room, orient
  yourself to nature outside the window if possible, and invite your adult self
  to be present with you." This is the closest primary precedent in the corpus
  for how a self-guided atlas may present wound material.

### 1.13 The later and earlier papers: supervision, newborn rules, the 2017 article, BEBA 2021

- **SUP-08 (supervision, © 2008, published *Cranial Wave* 2011)**: "This
  structure is the same as the structure I use when working with participants
  in Womb Surround Workshops and other therapeutic settings." Five phases:
  intention → personal challenge → relevant history → activity → integration.
  Story is de-emphasised; at the end the person restates the intention and the
  others give brief "I" statements — "The supervisee does not have to do
  anything about what the others are sharing." (the same mechanism as essence
  statements). Supervision is a condition of practice: "I could not ethically
  practice or provide training without strong, effective supervision." The
  skills "take five to ten years to fully integrate" (per fork reading).
- **RC-BwN (written 1996) — rules for being with a newborn**: "All therapeutic
  interactions are done with gentle verbal forewarnings to the infant" (p. 6),
  even in emergencies or if the baby appears asleep; "Put your hand out as an
  offering and allow him to choose to come to you." (p. 12); "If babies come out
  too fast, they will be shocked into their bodies." (p. 12); "it takes a baby
  three weeks to emerge from a shock affect state after birth" (p. 5, per fork
  reading); "current infant developmental norms are based on traumatized
  populations" (p. 6, `claimed`); "Words do not give us experience. The work is
  best experienced." (p. 18); "The earlier the event in prenatal life, the
  deeper the imprinting" (pp. 19–20). The betrayal list (scalp monitors,
  anaesthesia, forceps, vacuum, caesarean, cord cut "too soon or too rapidly",
  eye drops, bathing, heel sticks, vaccinations, circumcision) is on **p. 17**.
- **WS-17 (Kate White and Castellino, 2017)**: "The key to repatterning is the
  slower pace and group coherency."; the group "can begin to represent what
  happened for them"; the facilitator reorients to "that was then" / "this is
  now"; the Blueprint "is our human map. The imprints are the territory."
  ("This is our human map. The imprints are the territory."); seven principles
  without Welcome (citing White 2014).
- **EI-14 (2014)**: tempo cue — space "between their words, phrases, sentences
  and paragraphs"; family homework of 20–30 minutes a day, "Leave the laundry,
  leave the dishes."; "If our tempos are dissonant and out of phase, the infant
  will disorganize." (p. 65); "the only reason to look at early imprinting is to
  improve the quality of our lives today" (p. 63; flat text carries a column
  garble "r eason").
- **KM-20 (interview first published May 2015, republished 13 Dec 2020)**: "I
  have never worked with a baby by themselves." The family is the unit; "I want
  the parents to be able to go home and do the same thing" (per fork reading).
- **CV-17 (2017)**: "relational field cycles" — "Currently he measures this
  rhythm to oscillate at 5 minute cycles." (PDF p. 1; `biodynamic`, `claimed`;
  compare the long tide of 90 s–2.5 min in SM-00 and 2.5 min in BF-04).
- **PP-21 (Tara Blasco, *Principles & Practices*, Nov 2021)**: eight principles,
  "Castellino referred to them as BEBA Principles." (PDF p. 3); principle 4 now
  "Co-Regulation/The Pause" — matching his 2020 remark that the slide "should
  read co-regulation" (V20-2, [00:58]); eye contact "about every couple of
  minutes"; a five-phase family form (intention → relevant history →
  movement/somatic process → completion → integration, PDF p. 17);
  "Supported-Attachment©": if the journey to the breast does not happen after
  birth, "it can happen at any time in the next few days, weeks or even later
  on in their lives" (PDF p. 10).
- **BEBA-21 (Highsmith, Blasco, White et al., 2021) — evidence standing**:
  retrospective, in-house, mixed-method; 262 families in the database, 233
  emailed, 54 surveys completed, 12 interviewed; respondents 91 % female; visits
  1994–2020; 98 % agreed "Coming to BEBA improved my ability to parent." The
  authors state the bias: respondents "were predisposed to view their BEBA
  experiences as favorable" (p. 177). No control group, no standardised outcome
  measure. Register `empirical-psych`, warrant `reported` (satisfaction
  survey) — not evidence of efficacy. Note its counterpoint for this project:
  "Members of the public can implement practices as they read the descriptions
  and testimonies of their effectiveness." (p. 177).
- **Training entry (SEQ-21)**: "The US FT requires a womb surround before
  application" (PDF p. 2) — the school treats a womb surround as a prerequisite,
  not as something learned from text.
- **Last date of practice (BLOG-20, 12 Nov 2020)**: "This pause means that as of
  right now I am not able to offer Womb Surrounds, private sessions, classes,
  trainings or supervision." The 2020 series (26 Aug – 5 Oct 2020) is his last
  teaching.

## 3. The Stress Matrix paper (SM-00) — the model, stated precisely

Source: Raymond Castellino, "The Stress Matrix: Implications for Prenatal and
Birth Therapy", *Journal of Prenatal & Perinatal Psychology & Health* 15(1),
Fall 2000, pp. 31–62. The held file is a ProQuest full-text printout dated
3 November 2012, 17 printout pages; **the journal's page numbers are not in
the text**, so locators below are "PQ p. N" (the printout's "Page N of 17").
**Figures 1–3 (the Comparative Stress Matrix Chart, the Nervous System
Hierarchy Chart, the congruent-corollaries list) are not in the text layer**;
only the prose that describes them survives. Read in full. Register
`psychological`/`biodynamic`; warrant `claimed` unless marked.

**What it is for.** An assessment tool for the practitioner: "a conceptual
model … for assessing the degree of trauma and shock imprinting clients have
experienced" (PQ p. 1), and for finding the client's "leading edge". Its first
use is the practitioner's own safety and the decision whether to accept a
client at all, refer, seek supervision or build a team (PQ p. 1). It is "left
brain knowledge", to be used together with felt sense (PQ p. 1).

**Definitions (PQ pp. 2–3, restated pp. 7–8).**
- *Trauma*: an injury during an event that propels a person "toward
  overwhelm". Origins named: psychic, emotional, physical; single or
  repetitive; "participatory or passed down through generations"; "a result of
  inappropriate pacing — an experience that happens too fast or too slow";
  "often the result of medical interventions" in pregnancy, birth or the first
  days (PQ p. 2).
- *Shock*: "a physiologic process that occurs in response to trauma" when a
  person goes into overwhelm; "a 'dissociative' process" (PQ pp. 2–3).
  Dissociation is "the psychological equivalent of shock" (PQ p. 8).
- *Shock imprinting* (from the direct experience of shock), *shock memory*
  (how it is carried), *shock affect* (present-time behaviours when shock
  memory is triggered). Shock affect is **not** physiological shock;
  craniosacral "shock discharge" is, in his words, the memory discharging
  (PQ p. 3).
- *Resources*: sensation, the senses, touch, movement, visceral awareness;
  they "support present-time awareness and the ability to orient ourselves in
  time and space, hold appropriate boundaries … and make appropriate choices",
  and bring discordant rhythms into "harmonic resonance" (PQ p. 4).
- *Recapitulation / COEX*: later events "pack or compress on top of or
  'recapitulate' the earlier imprinting events" (Grof's COEX); themes form
  "during the early preconception to post-birth period"; "Birth imprinting
  usually recapitulates the earlier imprinting and sends the original trauma
  imprinting deeper into physical structural levels." (PQ p. 4).

**Lineage of the chart (PQ pp. 5–6).** Selye (general adaptation syndrome:
alarm, resistance, exhaustion; "Eu-stress"); Frank Lake's four-grade
Stress/Trauma Index (ideal, coping, oppositional, transmarginal); William
Emerson, who "later worked directly with Dr. Lake" and inserted
"premarginal stress" between oppositional and transmarginal, from doctoral
work on the adrenal system; Lowell Ward's Spinal Stressology (ideal, coping,
defended, exhausted; x-ray based; Castellino trained with him from 1980);
James Said, who in 1980 correlated Ward with Stone's Polarity Therapy and
introduced "Franklyn Sills and myself" to it; Stone's five elements; Peter
Levine's continuum "rest, active alert, fight or flight and shock". Emerson,
Sills, Levine and Castellino each name the transition before overwhelm:
"premarginal" (Emerson), "perturbation" (Sills), "warble" (Levine) —
Castellino calls it the **leading edge** (PQ p. 6).

**The continuum (one axis, PQ pp. 6–8).** Each column of the chart is a
synonym set for one state, ordered by rising activation:

| state (his compound heading) | element (Stone) | signs he gives |
| --- | --- | --- |
| Ideal, Resourced, Rest, Ether, **Quiet Presence** | ether | relaxed; knows what one feels, thinks, senses; ANS balanced with parasympathetic dominance; fluid tides go into still points; "long tide" — "very slow oscillation cycles of about 90 seconds to 2 1/2 minutes" (PQ p. 7); Selye's Eu-stress. Need not mean moving slowly: one can be in harmonic resonance "while moving with a lot of physical exertion" (PQ p. 6). |
| Alarm Reaction, **Active Alert**, Coping | air (fire awakening) | readiness; sweat, pupils dilate, catecholamines; the jackrabbit lifting its head; tides show lateral fluctuations or **stops** — a stop is abrupt, unlike a still point; practitioner answers a stop with quiet presence (PQ p. 7). |
| Resistance, **Fight or Flight**, Oppositional, Defended | fire | rage or terror; survival mode; tense becomes "tight and compressed"; adrenal reserve is finite (Emerson) (PQ p. 7). |
| *transition*: premarginal / perturbation / warble = **leading edge** | — | pre-shock changes; "perturbed rapid vibration" in the tides; animals ripple and shake after escape; humans override the discharge (Levine) (PQ pp. 7–8). |
| Exhaustion, Transmarginal Stress, Overwhelm, **Shock** | water | surrender; tachycardia then bradycardia, cold clammy skin, shaking, pupils dilate, drop in blood pressure, then loss of consciousness; psyche dissociates (PQ p. 8). |
| Death, Expiration | earth | "the culmination of shock" (PQ pp. 8–9). |

Three claims ride on this axis. (1) Every state "may or may not be
resourcing … shock itself may be a resource" (PQ p. 4): dissociation is how
a person survives (PQ p. 11). (2) The further toward shock, the stronger the
imprint: "The intensity of an experience determines the degree to which the
experience imprints" (PQ p. 8). (3) The leading edge "links the resource
vortex to the shock-imprinting vortex" and is "the key to the process of
healing stored trauma imprinting" (PQ p. 10).

**Autonomic tracking (PQ pp. 9–10).** Activation (sympathetic) and settling
(parasympathetic) cycles are observable. Sympathetic override in babies: long
crying, inconsolable, poor sleep, "difficulty settling to nurse". Parasympathetic
override (adrenal exhaustion): babies "stare off into space, appear
disconnected, be unable to hold their heads up … and have difficulty attaching
and sucking at the breast". Both make attachment hard. Story of the doe and
fawn (after Levine): activation, flight, stop, "revving and settling cycles",
a sustained state between them, then ripples, quivers and shakes, then calm.
Neuroendocrine claim: the same event met "from a perspective of choice and
personal power" yields endorphins and is later remembered "without charge";
met with fear/rage it yields catecholamines and is stored as a charged imprint
(PQ p. 10; `claimed`, no measurement cited).

**Nervous System Hierarchy (PQ pp. 11–12).** Kinesthetic → brain stem;
auditory/emotional → limbic; visual/intellectual → neocortex ("a gross
over-simplification", his words). Dissociation proceeds top-down: function
decreases "first in the higher neocortical visual functions, then
progressively through the limbic system and midbrain levels and, finally, in
the brain stem". Loss of speech and rational thought marks "a dissociative
progression". Therapy therefore builds "from the brain stem upwards":
somatic work discharges shock, emotional catharsis alone does not reach the
brain stem, analytic work rarely does; containment that forbids emotion also
fails (PQ pp. 12–13). `claimed`; the triune-brain mapping is a popular model,
not current neuroscience — `contested`.

**Therapeutic strategies (PQ pp. 13–15).** Quiet presence and pacing ("if we
slow the pace down and hold quiet presence with the client at his or her
leading edge, the client will begin to discharge the energy of the stored
shock"); "The baby and parents must be encouraged to control the pace and the
therapeutic space"; "focus on manageable units" and titrate (Levine); first
"contact, rapport and safety", then the client's own felt sense of resources;
verbal skills "simple, reflective", "seldom analytical or interpretive";
"congruent corollaries" — collecting observations without concluding too soon,
permission "to swim in the uncomfortable state of unknowing" (PQ p. 14).
Anna Chitty's definition of leading edge (October 1996 training), quoted by him:
the ability "to be activated and still resourced enough to act or move in a
way to complete the activation cycle" (PQ pp. 14–15).

**Case: Gabe (PQ pp. 15–16).** Six-month-old; mother told the father when Gabe
was, by their reckoning, a morula about to leave the tube; stressful for both
parents. In session 10 Ray blew a startling sound through a green plastic
tube; as Gabe's head crossed the midline toward his mother he disoriented and
cried. Forty minutes later Gabe returned to the tube; Ray announced every
action beforehand ("Here it comes again"), slowed himself as Gabe sped up,
repeated about six times with gradually longer sound; Gabe stayed oriented
through the midline. Ray reads the tube toy as Gabe "telling us about his tube
journey" and the midline break as the parents' conflict. At four Gabe likes
snorkelling. Interpretation `claimed`; the procedure (announce, slow,
repeat, lengthen) is the reusable part. Same "disorientation at the midline"
cue as baby Angelika in RC-95 (note 01).

**Prevalence claims to keep out of the atlas body**: "most people experience
shock one or more times prenatally, during, or shortly after birth" (PQ p. 1);
physiological shock in birth is "grossly under-reported" (PQ p. 8); "oppositional
bonding, coupled with unresolved shock, is the basic underlying cause of
racial prejudice" (PQ p. 8). All `claimed`.

> Our own safety is paramount, more important even than the safety of the client. This may sound strange. However, if we are not safe, the client will not be safe in our presence.
— SM-00, PQ p. 1

> This means that shock itself may be a resource.
— SM-00, PQ p. 4

> Simply put, the leading edge is a primary therapeutic window for healing and repatterning shock imprinting.
— SM-00, PQ p. 6

> It is sort of like before the rapids when the water begins to get a little bit bumpy but you still feel your resources to handle it.
— SM-00, PQ p. 15 (Anna Chitty, quoted by Castellino)

> The baby and parents must be encouraged to control the pace and the therapeutic space.
— SM-00, PQ p. 13

> It is the client's tempo that allows for selfawareness, the awareness of resourcing sensations, the ability to connect with other resources, and the acknowledgement of the trauma memory.
— SM-00, PQ p. 16 ("selfawareness" sic)


## Moments

Format per moment: *happens* / *can mean* (imprint claim) / *helps* /
quotations / cues. Default register `psychological` (BEBA, womb surround) or
`biodynamic` (Stone, fluid tides), warrant `reported` or `claimed`.

**His sequence, stated precisely (RC-95, pp. 19–23, 36).** Castellino's own
developmental unit is the triad **conception → implantation → discovery**,
each set up by one of Stone's three gunas: conception — *satva*, neutral air,
superior–inferior axis (compression/elongation), nervous system, ectoderm;
implantation — *rajas*, fire, sagittal plane (flexion = involution /
extension = evolution), umbilical affect, autonomic nervous system, mesoderm;
discovery — *tamas*, water, right–left/coronal plane and midline crossing,
ancestry and the parents' integration, endoderm. These "primary imprint
patterns get recapitulated during the three trimesters of pregnancy. These
patterns then get imbedded into structure during the compressive process of
birth." (RC-95, p. 20); "The subsequent pregnancy will recapitulate the
preconception and conception journey imprinting, and the birth will compress
the patterns into the baby's structure." (RC-95, p. 36). Sidedness: left body
= mother, right body = father (p. 28). The only birth-phase mapping in RC-95
is pelvic inlet (flexion) → "introspective and shame based", outlet
(extension) → "outward directed and blame based" (p. 36). `biodynamic`,
`claimed`. In 2020 the same sequence is carried by the form (Before /
Beginning / Middle / End / After, V20-6) and in 2024 is mapped onto
pre-conception / conception / gestation / birth / integration (V24-2, [00:29]).
RC-95 is marked on every page "This document may not be reproduced for any
reason"; quotations are kept to a minimum.

### pre.ancestral — before conception; chosen or sent; the family field

- *Happens*: "Consciousness pre-exists physical form." (RC-95, p. 20); some
  report choosing, wanting, reluctance, refusal, or being "sent" — he counts
  himself among the sent (p. 20). The parents' relationship before conception
  is the field the "preconceptus" meets (p. 28). In 2020: pre- and perinatal
  somatic psychology is about "how consciousness comes into creation" (ET-1,
  p. 2); in energetic bodywork he "could feel the basic rhythm of life itself
  that preceded my conception" (KM-20, per fork reading). `cosmological`,
  `reported`.
- *Can mean*: "The way the primary consciousness leaves the other side sets up
  the primary existential dilemma of separation, aloneness, loss and longing"
  (RC-95, p. 20). An unwelcoming field leaves consciousness "shocked into the
  physical plane, compressed and pulled" (p. 36). Present activations can
  predate the person: "a lot of times what activates me is something that was
  there in my family system before I was conceived" (V20-4, [01:43]);
  ancestral and racial trauma as Emerson's "epic trauma", with Castellino's
  "I don't know the inside of that experience" (V20-4, [00:09]–[00:10]).
  Greene-Barton (2024) and WS-17 say ancestral trauma is "coded in DNA" —
  `contested`.
- *Helps*: preparation for conception (Laura Huxley's "at least two years":
  parents examine their own prenatal and birth histories, drop harmful drugs,
  "lower their expectations"; such a soul crosses "with greater ease", RC-95,
  pp. 35–36); calling a child in (Jackson, V24-3, [00:18]); Welcome as "a
  conception right" (SL20-2). WS-17 offers incarnation questions ("Did you want
  to come into human form? … What helps you feel more welcome if you sense you
  were reluctant to come?") — usable only as optional prompts.
- Adoption: adopted children have "at least four sets of ancestors to
  negotiate" (V20-7, [01:20]).
- *Cues*: the Field as torus; "Experiences come in layers" — Preconception,
  Conception, Pregnancy, Birth, After Birth (SL20-1, slide 2).

### pre.egg-origin and pre.sperm-origin

- Egg = *tamas*; a female fetus has all her eggs by mid-gestation, so eggs carry
  imprinting from mother and maternal grandmother (RC-95, p. 26; nesting
  `morphological`/`measured`, imprinting `claimed`; the sentence "the eggs of a
  woman's daughter were in her maternal grandmother's womb" is garbled). Bücher
  repeats the nesting in 2024 (V24-1, [00:17]–[00:19]).
- Sperm = *rajas*; about 100 million a day, about two months' maturation; "the
  spermatogonia divide two times, thus producing four sperm" (RC-95, p. 25) —
  `refuted` as biology (many mitotic rounds, then meiosis gives four spermatids
  per primary spermatocyte); mapped onto Stone's "Out of one comes four".
- **No sperm journey and no egg journey** in any Castellino text of this
  cluster (RC-95, ET-1…3, V20-1…7, SM-00, BF-04, RC-BwN, WS-17, EI-14,
  KM-20). That content in note 01 is Emerson's (LE-ROH, E-VP). The 2024
  slides list conception-circumstance imprints only: artificial insemination,
  egg or sperm donor, alcohol or drugs, "forced or violent conception" (S24-2).

### con.intercourse … con.fusion — conception

- *Happens*: only the triad's first term (RC-95, p. 20): the parents' union is
  receptive to the incoming soul consciously or not; their love and "clarity
  of purpose" have "a profound effect"; Stone's "Energy threads wove forth and
  back" (RC-95 appendix, **p. 53**). `cosmological`, `claimed`.
- *Can mean*: conception trauma is carried by the satvic pattern, "the
  fundamental blueprint for the derivation of the nervous system" (RC-95,
  p. 22); cue: "Babies can often be seen compressing themselves in response to
  stimuli which activate trauma imprints" (RC-95, p. 23).
- *Helps*: Welcome; repair statements later; for IVF, Bücher's case: the
  blueprint is present "Even with artificial conceiving" (V24-1, [01:48]–
  [01:54], `reported`).
- *Cues*: compression/elongation along the head–tail axis.

### tube.cleavage … tube.blastocyst

- Only the Gabe case (SM-00, PQ pp. 15–16): the father was told when Gabe was,
  by the family's reckoning, "a morula just about to emerge into the womb from
  the fallopian tube"; Castellino reads Gabe's later play with a plastic tube
  and his disorientation at the midline as "unresolved cellular memory from his
  tube journey and expulsion into his mother's womb", and believes the shock
  could register "even at the morula and blastocyst level of development".
  `claimed`; the timing (paternal discovery at the morula stage, c. day 3–4)
  presupposes the mother knew within days of conception, which the paper
  asserts ("among those women who knew immediately").
- *Helps*: announce, slow down, repeat with gradually longer stimulus, stay
  oriented through the midline (SM-00, PQ p. 16).

### imp.implantation

- *Happens*: RC-95 (p. 25, after Larsen) gives implantation as about 6.5–12
  days; it begins "umbilical affect", counted from implantation to the cutting
  of the cord (p. 21). Receptivity depends on the mother's support and the
  father's wish: "Whether the couple is aware that they have conceived yet is
  not the point." (RC-95, p. 21). Jackson 2024: how the mother's body receives
  "that little five day old, six day old conceptus", welcomed or not, is a
  "big imprint" (V24-3, [00:20]; day 5–6 is hatching, implantation begins
  about day 6–7 — check note 07).
- *Can mean*: sets up the fiery principle "in the body" (RC-95, p. 21); "50%"
  of blastocysts lost (Larsen, figure varies; Castellino, Emerson and LaGoy
  believe "many or most" leave at implantation, `claimed`, p. 25). KW-13
  (p. 268): 50 % of zygotes "don't make it to implantation".
- *Cues*: sagittal plane — flexion around the umbilicus when anterior
  umbilical-affect trauma is stimulated, extension from posterior L2–L3: "It
  is common to see babies throwing themselves into these arching positions"
  (RC-95, p. 24).
- No implantation "double bind" in Castellino's texts here; WS-17 lists
  "Double Binds" only as a training-module topic.

### imp.twin-loss

- Nothing in RC-95 beyond LaGoy (1993) in the bibliography. WS-17 lists twin
  loss as training content; S24-2 lists it among "Possible Early Traumas".
  Renggli's week-long twin teaching (note 01) remains the only report of how
  Castellino taught it.

### emb.discovery

- *Happens*: discovery is when the parents learn of the pregnancy; it sets up
  the watery principle. "Discovery trauma amplifies the formative imprinting as
  to how the prenate will expect to be received into the world." (RC-95,
  p. 21); the messages "I am wanted. I am not wanted. I cause confusion…"
  (p. 21). 2024 list: wanted/unwanted, denial, doubt, anger, fear, overwhelm,
  thoughts of abortion (S24-2; V24-3, [00:20]–[00:21]).
- *Can mean*: Bücher: an embryo "hides" to make things easier for a mother not
  ready, and as an adult finds it hard to show herself (V24-1, [00:20]–[00:21]).
  Angelika: as her head crossed the midline she disoriented and her eyes
  "glazed" (RC-95, p. 29); Gabe likewise (SM-00).
- *Helps* — Castellino's repair sequence for parents who were not ready
  (ET-2, pp. 6–7): honesty now ("Hi Little One. I am really struggling. My
  struggle is not about you."), welcome later ("Wow. I welcome and I receive
  you. I want you. I didn't know before. I'm sorry."); "kids and babies are
  extraordinarily forgiving". A case of a parent who had wanted an abortion
  and later said "I fell in love with you" (V20-6, [01:52]–[01:53]). On
  abortion choice he declines to politicise: he has "sat with women making the
  choice to have an abortion and I cannot counter that" (KM-20, per fork).
- *Cues*: midline crossing, right–left turning of the head; eyes widening,
  glazing.

### emb.gastrulation — the midline from the bottom up

- "the primitive streak and the notochord form from the bottom up. The physical
  body forms from the bottom up." (ET-1, p. 11) — his reason for beginning
  Mother Earth, Father Sky at the sacrum. `morphological` used as metaphor
  (the streak elongates caudal→cranial; check note 07). RC-95 maps the three
  germ layers to the gunas and to Sheldon's somatotypes (pp. 23, 25, 29) —
  somatotype psychology is `refuted`.
- "every time I got lost [studying embryology], I was having an implicit
  somatic memory of my embryonic life" (V20-4, [00:54], paraphrase of the
  fork's reading).

### fet.umbilical / fet.senses — what comes through the mother

- *Happens*: "the baby in the womb is having the experience of the mother"
  (van der Wal, ET-3, p. 2); the embryo forms its organs "under the influence
  of how well supported and how safe mom feels" (ET-3, p. 2). "By five months
  gestation, sounds and words start having more meaning" (ET-1, p. 3; KM-20
  credits Chamberlain; `claimed`). Prenatal substances: his own mother smoked
  three packs a day; "The nicotine speeded up my nervous system" (ET-3, p. 10,
  `reported`, self); babies born addicted are hypersensitive. 2024 list (S24-2):
  death in the family, twin loss, adoption, drugs, alcohol, medication, smoke,
  caffeine, physical abuse, "unplanned or a 'mistake'", wished-for sex, failed
  abortion, "The Haunted Womb" (a prior miscarriage or abortion).
- *Can mean*: hypersensitivity — or its opposite, suppression; "most of us who
  come into the pre and perinatal field started out being hypersensitive"
  (ET-3, p. 10); Emerson's reframe: "Ray, all the skills you have, you have
  because of that sensitivity." (ET-3, p. 10).
- *Helps*: **accurate reflection / differentiation statements** — "Baby, this
  is a tough day and you are not causing it. I'm just having a hard time."
  (ET-1, p. 11); "Little one, I'm having a hard day. You are not causing this."
  (EI-14, p. 62); tell the baby beforehand — "We're going in for an ultrasound
  today" (Jackson, V24-3, [00:21]); rest: "If a pregnant mom is tired, the best
  thing she can do for her baby is to rest." (ET-2, p. 16); protect the mother
  (Dick-Read). Mary Jackson's 2020 audit: 63 consecutive families offered two
  prenatal sessions plus one integration session all birthed at home, against
  a practice transfer rate of about 20 % (V20-6, [00:14]–[00:15]; BF-04
  preface gives 5 transfers in the first 100) — `reported`, uncontrolled.



### birth.onset — who starts labour

- *Happens*: Jackson: the baby releases a hormone that starts and sustains
  labour, a "fluid, liquid hormone dance" (V24-3, [00:15]); "the baby, uh, is
  the one to initiate labor" (V24-3, [00:17]). `morphological`, `inferred` —
  fetal signals (fetal HPA axis, surfactant protein A) are implicated in
  human parturition, but "the baby initiates" is a simplification; check
  against note 07. In first-time mothers the head drops into the pelvis 1–2
  weeks before labour (V24-3, [00:26]).
- *Helps*: tell the baby what is needed and give time: after a malposition she
  told the baby, left for 15–20 minutes, and the head had aligned — "So I
  learned to not push them around so much and give them space and time"
  (V24-3, [00:17]). `reported`.
- *Form*: Castellino's Before / Beginning / Middle / End / After is explicitly
  a birth sequence: "every birth has what happens before the beginning, the
  middle, the end, the after." (V20-6, [00:19]).

### birth.stage1 / birth.stage2 — through the pelvis, from the baby's side (V24-3, [00:26]–[00:29]; Jackson with pelvis and doll)

- *Happens*: at the sacral promontory one side of the head — sometimes the face
  and eye — takes a "huge sensation" while the body is still free in fluid;
  then the body passes the same place. At the ischial spines (narrowest point)
  the head rotates; the baby burrows with the head for the path of least
  resistance, pushes with legs and feet against the fundus, scrunches the
  shoulders. A posterior baby ("looking up toward the pubic bone") presents a
  larger diameter and a long second stage. `morphological` (mechanism of
  labour, standard) + `psychological` (sensation, `claimed`).
- Castellino (doll and pelvis, learned "with William Emerson", V20-5, [01:20]):
  the left side of the head drops into the pelvis, turns, tucks, comes out —
  "But the movement itself is the birth memory." (V20-5, [01:23], transcript).
- *Can mean*: the side and order of pressure show up later as movement
  preferences; compression shows as "acting compressed … talking compressed"
  (V20-7, [01:12]). SM-00: birth "sends the original trauma imprinting deeper
  into physical structural levels" (PQ p. 4). `claimed`.
- *Helps*: "a firm uterus" and contractions tell the baby where it is (V24-3,
  [01:35]); in an adult turn, pressure at the feet lets the person "move
  through like a baby will in the birth canal" (V24-4, [01:31]); in the group,
  "slight resistance so you can actually feel yourself moving through"
  (V20-6, [01:36]).
- *Cues*: head rotation (often to the left in his demonstrations), the body
  following the head; pushing feet; long pauses between contractions.

### birth.emergence

- *Happens*: head born face-down, restitution, shoulders rotate to the widest
  diameter, then the body comes easily (V24-3, [00:28]). Some babies already
  look around "their head's out, their body's not out yet" (V20-2, [01:31];
  ET-2, p. 17). The moment when the head is out and the body still in is tense
  for everyone in the room and touches their own births (V24-3, [00:48]).
- *Can mean*: the End phase of the sequence; "The imprint says something
  interrupted the ending" (V20-7, [00:51]).
- *Helps*: SL20-6, slide 13 (End): "Baby emerges and connects with
  mother/parent and there is Pause". Kate White's deck adds a "birth pause"
  after the pelvic outlet (SL-WS).

### birth.interventions — substances (V24-4, Blasco; V20-6/7)

- *Happens*: synthetic oxytocin ("Pitocin") "upsets the rhythm and it …
  increases the intensity" (V20-7, [00:24]); Jackson: it "changes the speed …
  can throw mother and baby out of sync" (V20-6, [00:45]). Epidural mixtures
  contain an opioid, often fentanyl; "cascade of interventions" Pitocin →
  epidural → forceps/vacuum/caesarean (V24-4).
- *Can mean* — Blasco's ten "effects of chemical imprints", "based on Ray['s]
  work" (V24-4, `claimed`): (1) confusion whether an impulse comes from inside
  or outside ("it confuses if the impulse is coming from inside or from
  outside", V24-4, [01:14]); (2) blurred boundaries, mine vs yours; (3) impaired
  embodiment; (4) compartmentalising and merging; (5) the sequence disturbed at
  the point where the drug was given; (6) amnesia — "So women will not remember
  what they went through in their heads, but their body will remember
  somatically" (V24-4, [01:19]); (7) overwhelm; (8) loss of sensitivity or
  hypersensitivity to light and sound; (9) disturbed proprioception and
  coordination, especially the lower body after an epidural; (10) disorientation
  in time and space. Castellino 2020: "The more interventions that are done at
  birth, the more sensitive kids are" or "the more suppressed and depressed"
  (ET-3, p. 11).
- Epidemiology cited (V24-4): a Stockholm study of drugs within 10 h of birth
  and later drug-of-choice abuse (4.7×), "replicated … in 1992 in the United
  States" — this matches Jacobson et al., *BMJ* 1990 and Nyberg et al.
  (*Epidemiology* 2000, not a simple replication). `empirical-psych`,
  `contested`; Blasco herself qualifies: "It doesn't mean you get it, and then
  the child is going to be, uh, much more likely to be an addict" (V24-4,
  [01:10]).
- *Helps*: strong contact on the numb parts, pressure at the feet for pushing,
  supporting impulses that come from the person, then the birth movement, then
  a welcoming circle (V24-4, the "Carissa" womb-surround turn, Nov 2023,
  2–3 h). Craniosacral: "the imprints of drugs are more potent in the
  ventricles" attributed to Castellino, Sills and Emerson (V24-4, [01:30];
  `biodynamic`, `claimed`).

### birth.interventions — forceps, vacuum, caesarean (V24-5)

- **Forceps** (Blasco, "from Ray's observations"): overwhelm and shock,
  helplessness, boundary violation and insensitivity to others' boundaries,
  seeking resistance "towards the end of a cycle", fire/anger, disturbed
  proprioception, interruption at the outlet. *Helps*: storytelling while
  following the birth movement; pendulation; letting the client push the
  practitioner's hands away — "But today, they have choice" (V24-5, [00:39]);
  DCO. Ray, asked which is least invasive: "forceps might be the least invasive
  of the three" with a well-trained obstetrician working with contractions
  (V24-5, [00:44], reported by Blasco). Historical percentages given (70 % of
  US births c. 1950; 98 % with spinal block) are unsourced, `contested`.
- **Vacuum** (Blasco presenting Ray's material): traction is "non
  physiological" because "all natural forces at birth are compressive"
  (V24-5, [01:00]); can leave "a lifelong confusion between push and pull"
  (V24-5, [01:01]), submission to outside forces, exhaustion; a cup re-applied
  adds new force vectors. *Helps*: let the person choose the layer — "it is not
  up to you as a practitioner. It's up to them to show with their movement"
  (V24-5, [01:04]). `claimed`.
- **Caesarean** (Jackson; Ray in archive video): planned vs emergency; some
  contractions before surgery are better for the baby; options — skin to skin
  behind the drape, the baby pushing itself out through the incision. Reported
  tendencies in children: hyper-alert, scanning the edges of a room, making
  their own exits from tunnels, attention at "the periphery" (Ray in the video
  says this is the imprint, not the parents failing). "there's always a gift
  in it" (V24-5, [01:41]). Castellino 2020: "c-section is a perfectly good way
  to be born" (V20-6, [01:06]). A caesarean-born baby can find the vaginal
  movement: "Even a baby who had a cesarean section at some place goes through
  the healthy vaginal, vaginal birth movement" (Bücher, V24-1, [01:27]).
  *Helps*: tell the baby beforehand what will happen, including the
  separation; facilitated movement from extremities to core; homework for the
  family — lie in bed skin to skin "as if it were right after birth" (Jackson,
  V20-6, [01:44]). Maternal-risk figures given (postpartum depression 6×,
  maternal death 4×) and "violence in the world … because birth has become more
  violent" are unsourced, `claimed`; keep out.
- Archive video, Ray, of a baby after epidural and caesarean: "We acknowledge
  the edge and it helps him smooth his way past it" (V24-5, [01:51]).

### post.cord — waiting

- *Happens*: BF-04 (Jessica vignette): the baby is placed on the mother's belly
  and kept warm; the midwife waits for the cord to stop pulsing and for the
  placenta. V24-3: the cord is cut after the baby has reached the breast
  (V24-3, [00:38]–[00:43]). No Castellino physiology of the cord itself is
  given. *Helps*: no hurry; "Birth attendants often override the baby’s and
  mother’s needs to rest after the birth." (BF-04, art. p. 10).
- First sound: crying is not a vitality sign; "we don't welcome a new being
  into, you know, after birth by, by being violent with them" (V20-7, [00:16]).

### post.self-attachment — "supported attachment"

- *Happens*: BF-04 (2004): at about 20 minutes the baby roots, bobs and edges to
  the breast; with a palm at the feet she pushes, latches, sucks, swallows —
  "the optimal forty minute window that begins about twenty minutes after the
  baby is born" (BF-04, art. p. 10). Division of roles: "It is baby's job to
  find the breast, latch on, suck, swallow and suckle." and "our job is to
  relax, settle and hold the space for mom and baby to discover how to do
  that." (BF-04, art. p. 2). V24-3 (Jackson): the baby lands on the lower
  abdomen, crawls to the side, lowers the head below the bottom to drain the
  lungs, makes eye contact, pushes up to the breast; "Ray and I coined this
  as" supported attachment (V24-3, [00:38]–[00:43]; the term is "Supported
  Attachment" in BF-04's 2009 preface, replacing Righard & Alade's "Delivery
  Self Attachment", because it "takes several layers of support"). Some
  newborns lie looking for about 20 minutes before moving (ET-2, p. 17).
- *Can mean*: interruption leaves the sequence open; after very long or very
  fast labours a baby may not be ready "until the next day, or even a week
  later, a month later or later in life" (V24-3); separated, "the glue starts" / "to dry a little bit" (Jackson, V24-5,
  [01:43]–[01:44]; split by a minute marker); "Those two hours are sacred"
  (V24-5, [01:43]). Stress Matrix signs at the breast: sympathetic override —
  "difficulty settling to nurse"; parasympathetic override — "difficulty
  attaching and sucking at the breast" (SM-00, PQ p. 9).
- *Replay*: babies "even show us the positions and movements they went through
  when they were born and during other significant prenatal events" (BF-04,
  art. p. 11). The Sky case: suctioned repeatedly with his head held above his
  body; at the breast his head thrust back in the same rhythm — "it seems
  possible to me that Sky’s head movement was an imprint from the way he was
  suctioned" (BF-04, art. p. 12, `inferred`); he latched at 12 weeks after warm
  baths sliding up his mother's belly, nursed 2.5 years.
- *Helps*: the practitioner settles first (Mother Earth, Father Sky; the
  "long tide", "about 2.5 minutes" per cycle when nursing, BF-04, art. p. 4,
  `biodynamic`, `claimed`); warmth, skin to skin, firm contact at the soles;
  short breaks if the baby gulps; telling the birth story slowly and coherently
  to the baby. Mary Jackson to the baby: "That’s right little one, you know
  just what to do." (BF-04, art. p. 1). "One of the baby’s first jobs is to
  orient." (BF-04, art. p. 7). Jackson's French apprenticeship with Odent's
  midwives: hands off, baby belly-down, pause — "I wonder what the mother and
  baby would do if we did nothing." (V20-6, [00:37]).
- *Cues*: head bobbing, rooting, the push from the feet (stepping and Bauer
  reflexes), the first long look; the "long tide" of about 2.5 minutes as the
  family's breathing tempo.
- Warning: "These skills exceed the traditional training of birth attendants"
  (BF-04, abstract).

### post.separation and later infancy

- *Happens*: newborns "whisked off, and exams are done" (V20-6, [00:32]);
  NICU, readmission (Sky, 10 days apart in two weeks, BF-04).
- *Can mean*: on reunion a baby may cry from betrayal or abandonment, which the
  mother misreads as rejection (Jackson, V24-5); Stress Matrix: babies
  inconsolable, or staring off, unable to hold up their heads (SM-00, PQ p. 9).
- *Helps*: repair at any age — "It's never too late." (V20-7, [00:39]), with
  80- to 90-year-old mothers repairing with adult children; Castellino's own
  repeated apology to his son for an early surgical intervention he consented
  to (V20-7, [00:39]–[00:42]); naming and announcing (diaper story, ET-2,
  p. 10); "Babies need relationship and resistance." (ET-2, p. 12).

### Replay — how earlier stages return later

- General form (SM-00, PQ p. 4): later traumas "pack or compress on top of or
  'recapitulate' the earlier imprinting events" (Grof's COEX); birth "sends the
  original trauma imprinting deeper into physical structural levels".
- In movement: "We are from the get go, attempting to show somebody our story
  From the get go." (V20-5, [01:54]); "The baby has that same need to tell
  their Story." (V20-6, [01:37]). Gabe's tube and midline (SM-00); Sky's head
  thrust (BF-04); Harper replaying a vacuum birth as a "help me" game about 30
  times in 10–12 minutes, getting out with less help each time (V24-3,
  [01:30]–[01:36]).
- In life sequences: difficulty in transitions — leaving the house, falling
  asleep, starting or finishing a project (V24-2, [00:31]; S24-2); a drug or
  forceps imprint appears at the corresponding point of a cycle (V24-4,
  [01:18]; V24-5, [00:31]); "The imprint says something interrupted the
  ending" (V20-7, [00:51]).
- Imprints that predate the person: "a lot of times what activates me is
  something that was there in my family system before I was conceived"
  (V20-4, [01:43]); asked how long a feeling has been there, the answer
  "forever" points to conception or before (V20-5, [00:57]).

## 4. Quotable short sentences for the register

All verified against the flat files. Speaker is Castellino unless named.
Subtitle (V…) quotations are machine transcripts: wording may be wrong; use the
edited transcript (ET) wording where both exist.

**Welcome and repair**
> To be welcomed and received for who we are is a conception right, birth right and primary developmental need.
— SL20-2, slide 5

> Wow. I welcome and I receive you. I want you. I didn't know before. I'm sorry.
— ET-2, p. 7 (a parent's repair statement, as he models it)

> It's never too late.
— V20-7, [00:39] (transcript)

**Present time and the Blueprint**
> All healing happens in the present time.
— ET-1, p. 5

> The only time anyone can feel safe is in the present moment.
— SL20-3, slide 3

> The Blueprint is the most reliable resource we have. Everyone has it.
— ET-1, p. 16

> The objective is not to make the history go away.
— ET-3, p. 9

**Tempo**
> Our intrinsic, innate tempo is much, much slower than our daily functioning.
— ET-1, p. 15

> Most adults are way too fast for babies.
— ET-1, p. 15

> It takes more time to force a baby through that, or do it at our tempo, than it does to do it at their tempo. But it feels like it takes longer, because we are going slower.
— ET-2, p. 10 (the diaper change)

> If our tempos are dissonant and out of phase, the infant will disorganize.
— EI-14, p. 65

> The key to repatterning is the slower pace and group coherency.
— WS-17 (White and Castellino)

**Choice and the Pause**
> You realize you do not have a choice unless you can say no, and a lot of times, you have to say no before you can say yes.
— ET-2, p. 10

> You never take pauses to slow somebody else down. You take a pause because you are feeling activated yourself, and you take it for yourself.
— ET-2, p. 13

> Self-regulation does not mean I go off and do it by myself.
— ET-2, p. 11

**The edge**
> We don't need to recapitulate the trauma in ourselves, relive it. We just need to cultivate the skill to go to the edge. And then back up a little bit.
— V20-4, [00:49] (transcript)

> The pendulation is what you're doing with your attention.
— V20-4, [01:07] (transcript)

> It is sort of like before the rapids when the water begins to get a little bit bumpy but you still feel your resources to handle it.
— SM-00, PQ p. 15 (Anna Chitty, quoted by Castellino)

> This means that shock itself may be a resource.
— SM-00, PQ p. 4

**Babies**
> Put your hand out as an offering and allow him to choose to come to you.
— RC-BwN, p. 12

> If babies come out too fast, they will be shocked into their bodies.
— RC-BwN, p. 12

> Babies are just beginning to orient themselves in their bodies and they may not even be all the way in.
— ET-2, p. 22

> Baby, this is a tough day and you are not causing it. I'm just having a hard time.
— ET-1, p. 11 (a parent's differentiation statement, as he models it)

> But the movement itself is the birth memory.
— V20-5, [01:23] (transcript)

> It is baby’s job to find the breast, latch on, suck, swallow and suckle.
— BF-04, art. p. 2

> c-section is a perfectly good way to be born
— V20-6, [01:06] (transcript)

**Colleagues, 2024 (attribute to them)**
> So the imprints are very precious, and it's not about getting rid of them
— V24-1, [00:22] (transcript; Regina Bücher)

> The leading edge is the place where the imprint and the blueprint meet, where the imprint, where the challenges and the resources meet
— V24-1, [01:19] (transcript; Bücher)

> So I learned to not push them around so much and give them space and time
— V24-3, [00:17] (transcript; Mary Jackson)

> remember that we have all made it through whatever that was in the beginning
— V24-5, [00:04] (transcript; Jackson)

**Against doing it alone**
> This work is best learned in person, though.
— ET-2, p. 3

> I could not ethically practice or provide training without strong, effective supervision.
— SUP-08

> Words do not give us experience. The work is best experienced.
— RC-BwN, p. 18

> Every time I try and take a shortcut, I am short-changing myself and the people I am working with
— CW-10, p. 11

## Design implications for the atlas (item 5: what this means for a self-guided digital atlas)

Castellino's method is built on the presence of other people: a facilitator, a
co-facilitator, a surround, a camera operator, two layers of support, a debrief
the next morning, people to call afterwards. An atlas removes all of them. What
follows separates rules that translate into software behaviour from what he
says against doing the work alone or fast. The translations are the project's
inference (`artistic`, `inferred`); the rules they rest on are his.

### 5.1 Rules that translate into software behaviour

| his rule (source) | software behaviour |
| --- | --- |
| **Welcome**: "a conception right, birth right and primary developmental need" (SL20-2); repair is always possible, "it is never too late" (ET-2, p. 6) | Every moment opens with welcome and the healthy version (the Blueprint) before any wound; no moment is introduced by its trauma. Repair language ("I didn't know before. I'm sorry.") is available for the parents' side of discovery. |
| **Blueprint First** (SL20-6, slide 4); the Blueprint is "the most reliable resource we have. Everyone has it." (ET-1, p. 16) | The default rendering of each moment is the undisturbed sequence. Imprint material is an opt-in layer over it, never the base layer. |
| **Choice**: tempo that lets each person track their experience and say "yes, no, or maybe"; "No" is a repair (SL20-2); "you have to say no before you can say yes" (ET-2, p. 10) | Every passage into wound material is opt-in, says what is behind it, and offers yes / no / not now as equal buttons. "No" leaves no trace and causes no nagging. |
| **Pause**: "processing stops until the person's pause is complete" (SL20-2); a signal, not words, "because by the time I realize I need a pause I am activated" (ET-2, p. 15) | One always-visible pause control, reachable with a single gesture or key and needing no reading. It freezes camera, animation, audio and text advance, and nothing resumes until the user resumes. |
| **Tempo**: "Most adults are way too fast for babies." (ET-1, p. 15); "the pacing determines whether or not we're gonna be able to integrate" (V20-6, [00:19]); the moderator relays that "people are wanting an even slower pace" (V20-7, [00:35]) | Slow default. A slower-still setting. No auto-advance; the user advances. Let space between sentences be visible: "it's the space that gives us the integration" (V20-4, [00:28]). |
| **But not too slow**: going too slow can end in "collapse" (V24-2, [00:18]); if you drop off in the slow pace, "get more tone in your body" (ET-3, p. 1) | No hypnotic loops, drones or breath-paced trance visuals. Offer active re-grounding (stand, push a wall, press the feet, look around) alongside stillness. |
| **Orientation to the present**: Present Age, Present Eyes, eight steps (SL20-3); "The only time anyone can feel safe is in the present moment." (SL20-3) | An orienting screen at entry, at every pause and at exit: feel the seat, see the room, name today's date and your age. Never ask the user to imagine; "Do not imagine anything. See what you see." (SL20-3). |
| **Look away from the screen**: "Look away from the screen a lot and look out a window or elsewhere in the room" (ET-1, p. 3); on screen eye contact "is impossible" (ET-2, p. 17) | Periodic, dismissible prompts to look up and out of the window. No staring avatar, no simulated eye contact. |
| **Leading edge / pendulation / titration**: go to the edge, back off, hang out, repeat (SL20-4, slide 8); "The pendulation is what you're doing with your attention." (V20-4, [01:07]) | Dosing: one short wound passage, then an automatic return to the resource view; the user chooses whether to go closer again. A "step back" control sits beside every "go closer". |
| **No reliving**: "We don't need to recapitulate the trauma in ourselves, relive it." (V20-4, [00:49]) | No guided regression, no "go back to your conception" audio, no counting back to the conception date, no second-person re-enactment. |
| **Touch and attention, announced**: "I'm going to move my attention now." (ET-2, pp. 19–20) | Every camera move, zoom and section change is announced and slow; no hard cuts; arrival and departure are both shown. |
| **Intention**: the practitioner remembers it and restates it; present tense; "What do you want different in your life?" (ET-3, pp. 14, 18) | Optional: the user writes one present-tense line of what they want from the visit; it is shown again at pauses and at exit, stored locally only. |
| **Confidentiality**: "When we start to tell the baby's birth story, we start to tell something about the baby's experience." (ET-2, p. 21) | Anything the user writes stays on the device; no sharing prompts; no invitation to publish one's own birth story. |
| **Two layers of support** (ET-2, p. 16; S24-2) | Before wound material, the atlas asks the user to name (privately) two people they can reach today, and shows how to reach a trained practitioner. It does not claim to be a layer itself. |
| **The school's own reading protocol** (S24-2): read later "in your own time", "when you feel grounded", with "resourcing pictures with each list", a pause "If a body memory surfaces" | Directly reusable as the atlas's frame text for wound lists, with attribution. |
| **Interventions without guilt**: "c-section is a perfectly good way to be born" (V20-6, [01:06]); interventions are named as potentially lifesaving every time in 2024 (V24-3, [00:17]; V24-5, [00:02]) | Every intervention card opens by saying the intervention may have saved a life and that the parents are not being judged; caesarean is not presented as a defect. |

### 5.2 What he says against doing this work alone or fast

- "This work is best learned in person" (ET-2, p. 3); "This requires Touch and
  Presence with someone who really knows it" (SL20-5, slide 2).
- "The pre and perinatal realm requires an active social nervous system with
  people that are kind of seasoned and sitting in it" (ET-3, p. 24).
- "If any one of us tries to regulate ourselves, by ourselves … we will be
  under supported." (ET-2, p. 12); "Self-regulation does not mean I go off and
  do it by myself." (ET-2, p. 11).
- "That's why the, the model I created is, is a social model" (V20-7, [01:27]).
- The material itself activates: "how to present this stuff, which is really
  activating material" (V20-7, [01:40]); "our trauma memories are so seductive,
  and we've actually habituated ourselves into moving into them so fast that we
  get lost in them" (V20-4, [00:57]). A participant got "lost in the stream"
  during a lecture (V20-4, [00:54]–[00:57]).
- "At first, it takes sitting with somebody who can listen to our memories"
  (ET-3, pp. 9–10; the sentence is split by a page break in the file, so it is
  given here as paraphrase-close wording, not as a verified quotation).
- Following "whatever emerges" without intention led to catharsis and an upset
  participant (ET-3, p. 14).
- Giving the energy meaning "can get your own psyche messed up and mixed up,
  which could be very disorienting" (ET-1, p. 9).
- Practitioner safety comes first: "if we are not safe, the client will not be
  safe in our presence" (SM-00, PQ p. 1); the Stress Matrix is for deciding
  whether to accept a client at all.
- Kate White's deck: come "not overwhelmed or in crisis"; a comprehensive intake
  sheet precedes every workshop (SL-WS, PDF p. 28).

Consequence for the atlas: it can prepare and integrate — vocabulary, the
principles, the stage map, the undisturbed sequence, the reading protocol —
but should not be the place where new implicit material is opened. Where it
shows wound material it should follow S24-2's own self-reading protocol and
point to people.

## Cautions

- **Who is speaking.** The 2020 subtitles have no speaker labels; Kate White
  moderates, Mary Jackson co-teaches class 6 (her midwifery passages are hers).
  The 2024 classes are taught by colleagues; "Ray's observations" there are
  second-hand. Kate White's five slide decks (SL-WS, SL-LANG, SL-SHADOW,
  SL-7SK, SL-CATCH) are hers, not Castellino's.
- **Contested or unsupported claims to keep out of the atlas body, or show only
  as reported/claimed**: prevalence (85–98 %, RC-95 p. 3; "most people", SM-00
  PQ p. 1; "98 to a hundred percent of all the activations I have", V20-4,
  [01:43], personal); "oppositional bonding, coupled with unresolved shock, is
  the basic underlying cause of racial prejudice" (SM-00, PQ p. 8); triune-brain
  hierarchy and "build from the brain stem upwards" (SM-00); scoliosis as a
  pre-conception parental-conflict condition, germ-layer → somatotype →
  temperament, "divide two times, thus producing four sperm" (RC-95,
  `refuted`); trauma "coded in DNA" (V24-2; WS-17, `contested`); the
  opiate-addiction studies as reported (V24-4, `contested`); forceps 70 %/98 %,
  postpartum depression 6×, maternal death 4×, "violence in the world because
  birth has become more violent" (V24-5, unsourced); right brain/left brain =
  mother/father, front/back = future/past (V20-5; "true some of the time", his
  words); ventricles holding drug imprints (V24-4); Emerson's 87 % vs 14 %
  individuation study (RC-95 p. 7; RC-BwN p. 5, unpublished).
- **Clinical outcome figures are uncontrolled audits**: Jackson's 63 consecutive
  home births and transfer rates 20 % → 6 % (V20-6; SEQ-21; BF-04 preface);
  BEBA-21's satisfaction survey (54 respondents, self-selected, in-house).
- **Medical advice not to relay**: Jackson "usually" discourages vitamin K
  (V24-5, [01:10]); the atlas must not carry this.
- **Tide figures disagree**: long tide 90 s–2.5 min (SM-00), 2.5 min when
  nursing (BF-04), "relational field cycles" of 5 min (CV-17), couples' eye
  contact every 2.5 min (SL20-2). All `biodynamic`, `claimed`.
- **Biology to check against note 07**: implantation timing (V24-3 "five day
  old, six day old conceptus" is hatching); "the primitive streak and the
  notochord form from the bottom up" (ET-1); "by five months" hearing words
  (ET-1; KM-20 via Chamberlain); "the baby … is the one to initiate labor"
  (V24-3); 50 % pre-implantation loss (KW-13 p. 268; RC-95 p. 25).
- **Interpretive leaps in the cases**: Gabe's tube toy as memory of the tubal
  journey, the midline as the parents' conflict (SM-00); Sky's head thrust as
  the suctioning (BF-04, "it seems possible to me"). Present as his readings.
- **Privacy**: case material (Gabe, Sky, Angelika, Jessica; the 2024 family
  videos) concerns identifiable families. Use structure, not stories; Principle
  8 applies to the atlas itself.
- **Reproduction**: RC-95 "may not be reproduced for any reason" on every page;
  BF-04 "All rights reserved"; SUP-08 permits reproduction with attribution but
  calls the supervision structure "proprietary". Short quotations only; link to
  publishers.
- **Trademark/name**: Castellino marked "womb surround" ™ (ET-2, 2020) and "sm"
  (RC-95 p. 46). Note 01's recommendation to ask Castellino Training before
  using the name stands.

## 6. Corrections to note 01

Claim in note 01 → what the primary material shows.

1. "No Castellino book or paper is held in `library/`" → now held: RC-95, RC-BwN,
   SM-00, BF-04, SUP-08, KW-13, EI-14, WS-17, KM-20, CW-10, CVs 2013/2017, the
   2020 series (edited transcripts, slides, subtitles) and the 2024
   continuation.
2. Stress Matrix "not read … not to be used until read"; search summaries
   mention "four states (quiet presence, active alert, fight/flight, leading
   edge)" → the paper has **five states plus a transition**: quiet presence
   (ideal/ether), active alert (coping/air), fight or flight
   (oppositional/fire), shock (transmarginal/water), death (earth), with the
   **leading edge as the transition between fight/flight and shock**
   (Emerson's premarginal, Sills's perturbation, Levine's warble), not a fourth
   state (SM-00, PQ pp. 6–8).
3. Origin, "no document read here is itself from 1992–95" and "no source read
   here dates the first use" → Castellino himself dates his first workshops to
   1992 (CW-10, p. 9) and describes the origin (a family session c. 1990 done
   alone, without a form). Who coined the term remains unestablished; no
   primary text links Emerson to the term or format, while CV-17 shows
   Castellino co-leading Emerson's workshops 1991–93.
4. KW-13 "Kate White puts it to him that 'from 1992-1993 …' and he does not
   correct it" → correct as stated, but the 1992 date is now his own (CW-10);
   KW-13's editorial note dates BEBA to 1993 and the workshops
   "Simultaneously".
5. Eye contact: "KW-13 … 'every 2.5 minutes' … W-CT-P says 'about every
   minute'", presented as an inconsistency → his own 2020 slide says "(about
   every 2.5 minutes)" (SL20-2, slide 11) and he coaches couples "every two and
   a half minutes" (ET-2, p. 4); PP-21 (2021) says "about every couple of
   minutes". The "about every minute" on the current website is the outlier,
   not Castellino's figure.
6. "Seven principles in 2013, eight today … 'Welcome' was added later (date not
   established)" → eight with Welcome first were in use by August 2020 (SL20-2;
   ET-2); Welcome was added at the suggestion of Klaus Käppeli (ET-2, p. 7) and
   Regina Bücher (V24-1, [00:26]); Welcome is still absent in 2015 (KM-20) and
   2017 (WS-17, CV-17 "7 guiding Principles"). So it was added between 2017 and
   2020.
7. Principle 4 "Self Regulation — The Pause" → in 2020 he says the slide
   "should read co-regulation. Self-regulation is a consequence of
   co-regulating" (V20-2, [00:58]); PP-21 renames it "Co-Regulation/The Pause".
8. Group size "Typically there are 4-6 participants" (website) vs KW-13
   "seven" → a time series: seven over four days (CW-10, 2010; EI-14, 2014,
   with the reason "enough to reproduce family dynamics"), 5–7 (WS-17, 2017),
   4–6 over 4–6 days (ET-2, 2020), six in person / four online (V20-4, 2020).
   Turns 2–3 hours (CW-10; V24-4), not only the website's 1.5–3.5.
9. "Mary Jackson … 'layers of support' … a phrase midwife Mary Jackson coined"
   (MS-PS) → Castellino says the two-layers rule was learned in BEBA with Mary
   Jackson preparing home births (V20-4, [00:03]); CV-17 credits it as
   developed with Jackson. Joint, not hers alone.
10. "RC-95's author biography (p. 46) … may come from a later reissue" →
    confirmed by internal evidence: BEBA is "Birthing Evolution, Birthing
    Awareness" on pp. 9 and 39 but "Building and Enhancing Bonding and
    Attachment" on p. 46; the main text is "August 1995, revised March 1996",
    the appendix "February 17, 1995, revised, June, 1995".
11. Kalef's recapitulation map (onset ↔ conception, intense stage ↔
    implantation, emergence ↔ discovery) is presented as the lineage's,
    alongside RC-95 p. 19, and design implication 2 builds on it → RC-95 does
    not contain that birth-stage mapping. It recapitulates the triad through the
    three trimesters and compresses it at birth (pp. 20, 36); its only
    birth-phase mapping is pelvic inlet (flexion, "shame based") and outlet
    (extension, "blame based") (p. 36). The three-thread design should cite
    Kalef and Myrna Martin, not Castellino.
12. Stone's "Energy threads wove forth and back" at "RC-95 appendix p. 52" →
    p. 53.
13. RC-BwN betrayal list "p. 16 ff." → p. 17.
14. KM-20 "Kindred Media, December 2020 (edited excerpt from his video *Two
    Layers of Support*)" and Leads "Two Layers of Support (Castellino, c. 2019)"
    → the interview was first published May 2015 and republished 13 Dec 2020;
    the excerpt claim rests only on a footer line; the video is 2014 (CV-17:
    interview by Susan Lange; KM-20: "out about a year now").
15. "Emerson's style was regressive … Castellino 'picked up a more modulated
    way'" (P062, Kate White) → confirmed in his own words: intention as "another
    contribution that I made" against evoking memory "by using some external
    means like continuous breathing or by putting a person into a position"
    (CW-10, p. 8); "In earlier generations of the pre and perinatal work, the
    emphasis was placed on going into large, uh, emotional expression,
    cathartic expressions." (V20-5, [01:10]).
16. Note 01's "Moments" credit Castellino with the triad only and Emerson with
    the sperm/egg journey → confirmed: no Castellino text here contains a sperm
    journey or an egg journey.
17. "Resourcing before activation … the current school puts the resource
    first" → this is Castellino's own 2020 teaching ("Blueprint First", SL20-6,
    slide 4; Anna Chitty's "go right to the Blueprint", ET-1, p. 12), not only
    the successor school's.
18. "Slowness is a feature" (design implication 4) needs a lower bound → the
    2024 teaching names a failure mode of too slow: "collapse, dissociation,
    shock, numbness" (V24-2, [00:18]); in 2020 he answers drowsiness with "more
    tone" (ET-3, pp. 1–2).
19. BEBA expansion "Building and Enhancing Bonding and Attachment" → confirmed
    by Castellino in 2020 (ET-1, p. 11).
20. "Mother Earth, Father Sky" not covered in note 01 → his own exercise, "developed
    probably 35 years ago" (ET-1, p. 4), named by Clare Dolby DO (BF-04).
21. KW-13 citation "JPPPH 27(3), Spring 2013, pp. 263–275" → confirmed by the
    held copy; the 2020 slide credits it as "Vol. 27, No. 4 Summer 2013, p. 260"
    (SL20-2, slide 4) and CV-17 as "July 2013" — the slide is wrong.

## Leads

Publication list from CV-17 (PDF pp. 12–15), with holdings (`cast` /
`doku` = held):

- 1990 (Summer) — "The Issue of National Certification: an interview",
  *Massage Therapy Journal* — not held.
- 1991 (Summer) — "Three Paradigms – Five Approaches" (co-authored), *Massage
  Therapy Journal* — not held.
- 1991 (Fall) — "Somatic Treatment of Prenatal and Birth Trauma", interview by
  Karen Hansen, *Special Delivery* — not held.
- 1995 (June) — "The Polarity Therapy Paradigm with Respect to Pre-conception
  Pre-natal and Birth Imprinting", APTA, Ann Arbor (Stone Award) — **held**
  (cast, RC-95).
- 1995 (Dec) — "Being With Newborns", APPPAH Congress — **held** (cast,
  RC-BwN, 1996 text published 2021).
- 1997 (Dec) — "The Caregivers Role in Newborn Self-Attachment Needs", APPPAH
  Congress (with Takikawa and Wood per MS-PS); German translation in T. Harms
  (ed.), *Auf die Welt gekommen*, Leutner 2000 — not held.
- 1999 (Spring) — "Delivery Self-attachment", *The Fulcrum* no. 17 (CSTA UK) —
  not held.
- 2000 (Fall) — "The Stress Matrix", *JPPPH* 15(1) — **held** (doku, SM-00).
- 2001 (Spring) — "Being with Newborns", Spanish, *La Marea* no. 3 — not held
  (English held).
- 2004 — "Supporting Successful Breastfeeding" — **held** (doku and cast,
  BF-04).
- 2009 (Nov; issue dated Spring 2010) — *Cranial Wave* "Pioneers" interview —
  **held** (cast, CW-10).
- 2011 (Summer) — "The Castellino Prenatal and Birth Training Supervision
  Process", *Cranial Wave* — **held** (cast, SUP-08).
- 2013 (July; issue Spring 2013) — "The Principles", Kate White, *JPPPH* 27(3) —
  **held** (doku and cast, KW-13).
- 2014 — "Life in the Womb: Life All Around", Eichhorn, *SPT* 4(1) — **held**
  (cast, EI-14).
- 2014 (March) — review of John Chitty, *Dancing with Yin and Yang*, *JPPPH*
  28(2) — **held** (cast, web version, REV-13).
- 2014/2015 — *Inquiry: A Way to Strengthen Connections in Relationships*
  (self-published) — not held.
- Training manual for the Foundation Training ("will be published in book
  form") — not held.
- Videos: *Two Layers of Support* (2014, interview by Susan Lange); *The Healing
  of Birth* clips (Owl Productions, 2011–2014); "Resourcing the Newborn and
  Family" (1995); "How Babies Heal" (1995); "Fetal Cranial Studies" (1999); "An
  Introduction to Shock Imprinting and Prenatal Experience" (82 min, 2001 — the
  Stress Matrix companion); "Vaginal Birth: Birth Stages, Pelvic Shapes, Cranial
  Molding" (82 min, 2001) — none held.
- Radio/teleseminars: "From Birth to Breast" (2009, Chloe Faith Wordsworth);
  Rebecca Thompson teleseminars (2011 ff.); Diane Heller (2014–15) — not held.

Not in CV-17 but held: WS-17 (2017); KM-20 (2015/2020). Cited elsewhere, not
held: "Bonding and Attachment with Treatment Strategies" (1996/1999/2002/2010;
quoted in BEBA-21 pp. 11–13); "Somatotropic Facilitation of Prenatal and Birth
Trauma" (1998 class notes); "Cesarean section trauma, impact and treatment"
(1996); the two training articles on forceps and vacuum named in V24-5; Ray's
c. 2008 supervision paper mentioned in V20-6, [01:59] (probably SUP-08).

Other leads:
- Emerson's own seminar materials 1987–93 (Emerson Training Seminars, Petaluma)
  and *Shock: A Universal Malady* (1999, 6 audiotapes; SM-00 references) — the
  place to test whether "womb surround" was Emerson-circle vocabulary.
- Linn, Emerson, Linn, Linn, *Remembering Our Home* (1999), epilogue (held,
  note 01) — re-read against CV-17's 1991–93 co-leadership.
- Righard & Alade, *Lancet* 1990 (delivery self-attachment) — `measured`
  primary literature behind BF-04; for note 07.
- Jacobson et al., *BMJ* 1990; Nyberg et al., *Epidemiology* 2000 (obstetric
  opiates and later drug use) — to check V24-4.
- Anna Chitty, "Body into Being" (with Castellino, 2013) and her Blueprint
  teaching — the 2020 working sense of "Blueprint" and "mid-space" is hers.
- Klaus Käppeli, *Die Schule — Geburts- und Lebensraum des Kindes* (origin of
  the Welcome principle).
- Kate White's "Womb Surround" journal article (belvederearts.com
  `journal_article.pdf`) and her ppncenter.com womb-surround descriptions.

