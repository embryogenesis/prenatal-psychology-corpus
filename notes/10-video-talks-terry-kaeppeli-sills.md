<!-- SPDX-License-Identifier: CC0-1.0 -->

# Video talks — Terry, Castellino, Mary Jackson, Käppeli, Sills (machine transcripts)

Status: complete as far as the reading in "Sources read" went; Käppeli and parts of Sills and Kate White were sampled, not read through (see Not read).
All sources are automatic speech-to-text transcripts without speaker labels.
Names, numbers and technical terms are unreliable (examples seen: "zodopellucida",
"perivitalin", "Carlton", "blastoces", "plasticists", "Leonard Nilsson" for Lennart
Nilsson). Quotations below were checked against the flat files with `flatgrep.py` and
are given as transcribed, filler words included; a quotation is evidence of what the
transcript says, not of what the speaker said.

## Sources read

All under `library/extracted/doku/`; flat copies in `library/flat/doku/*.flat.txt` (15 of 15 present). Ids are this note's.

| id | speaker (how established), title | file (`stt_` prefix omitted) | size | read how |
| --- | --- | --- | --- | --- |
| TK1 | Karlton (Carlton) Terry, conception talk with host Bettina and interpreters (named in the opening; Bettina of the prenatal bonding analysis group) | Karlton_Terry_Konzeption.txt | 35 kB | full, every line (62 lines, 00:00–01:01); transcript ends in mid-sentence at 01:01 |
| TK2 | Terry, "Einblick in unsere prä- und perinatalen Prägungsräume: Einnistung" (talk and Q&A, Jan–Feb series) | Karlton_Terry_02_-_…Einnistung.txt | 53 kB | full |
| TK3 | Terry, same series, "Nabelschnur" (umbilical affect) | Karlton_Terry_03_-_…Nabelschnur.txt | 52 kB | about 95 % (the first ~2 kB and a few lines skipped) |
| TK4 | Terry, same series, "Geburt" | Karlton_Terry_04_-_…Geburt.txt | 53 kB | about 90 % (lines past ~1,100 characters truncated in the middle section; opening 1.5 kB skipped) |
| CTL | Ray Castellino, "Two Layers of Support" (interviewed by Dr. Susan Langer; film c. 2011) | Ray_Castellino_-_Two_Layers_of_Support.txt | 61 kB | about 95 % (a 2 kB stretch at 45–47 kB seen via search only) |
| G3 | Kate White, "Understanding Womb Surround Group Process" (lecture 22 Feb 2017) | 03_-_Understanding_Womb_Surround_Group_Process.txt | 45 kB | full |
| G1 | Kate White with Lois Treese, "The Language of Prenatal and Perinatal Healing" | 01_-_The_Language_of_Prenatal_and_Perinatal_Healing.txt | 50 kB | about 55 % (to roughly 00:34) |
| G2 | Kate White, "The Baby is in the Shadow" (podcast, talk from 2013) | 02_-_The_Baby_is_in_the_Shadow.txt | 57 kB | structure scan plus two windows (00:11–00:13, 01:05–01:08); about 10 % |
| MJ | "Mary" (50+ years a midwife, Castellino-trained; the file name is truncated at "Mar…", the brief says Mary Jackson; interviewer unnamed, Croatia workshop), "Deep Journey into Earliest Experiences" | Pre_and_Perinatal_Psychology_-_Deep_Journey_…_Interview_with_Mar.txt | 28 kB | full |
| KS | Klaus Käppeli, Kempten lecture "Schwangerschaft" | Klaus_Käppeli_Schwangerschaft.txt | 113 kB | about 15 %: opening to 00:15, discovery, alcohol, twins, IVF, resource passages and closing, found by keyword search (Zeugung, Eizelle, Einnistung, Befruchtung, Ressource) |
| KK | Käppeli, "Kaiserschnitt" | Klaus_Käppeli_Kaiserschnitt.txt | 117 kB | about 12 %: opening, primary/secondary section, anaesthesia Q&A, healing paths (01:57–02:03) |
| KZ | Käppeli, "Zange/Vakuum" | Klaus_Käppeli_ZangeVakuum.txt | 96 kB | about 12 %: opening, birth phases, perineum, forceps, healing paths (01:35–01:39) |
| KB | Käppeli, "Bonding" | Klaus_Käppeli_Bonding.txt | 112 kB | about 10 %: opening, touch, mother self-care, one child case (02:04), separation Q&A |
| SF3 | Franklyn Sills, "Being and Becoming" 3, "The Journey into Form" | Sills_Being_and_Becoming_-_3_-_The_Journey_into_Form.txt | 58 kB | about 55 % (00:00–00:08 and 00:29–00:58; the Q&A and the last 20 minutes only by keyword) |
| SF4 | Sills, "Being and Becoming" 4, "Birth Dynamics" | Sills_Being_and_Becoming_-_4_-_Birth_Dynamics.txt | 48 kB | about 30 % (opening, birth themes, forceps story, caesarean question, cord, closing) |

Speaker identification for TK1–TK4, G1–G3, SF3, SF4, KS–KB rests on file names and the speakers' own self-references; the transcripts carry no labels. In TK2/TK1 the hosts and an audience member speak at times (Lutz, "Luce/Lou", a Polish question), and in KS–KB audience questions are answered by Käppeli.

## Not read / failed

- **Käppeli (KS, KK, KZ, KB), ~85–90 % of about 440 kB, not read.** The four two-hour talks were sampled, not read through; the video clips of children's sessions that make up most of each talk are described in the STT only by the audience-facing speech, and the STT often degrades into mixed English/German word salad where the English interpreter speaks over him, so some passages are unusable. Claims here about what Käppeli says on conception, sperm and egg are therefore **absence of evidence in sampled stretches only**: Käppeli says nothing on the sperm or egg journey in the stretches read, and a grep of KS for Spermi finds two hits, both on smoking fathers.
- **Sills SF3 00:58–end and SF4 beyond the sampled windows**, including the SF4 stage lists, are not read in detail; the stage-by-stage list of birth impacts in SF4 comes from the opening themes only.
- **G2 is read at about 10 %**; the history of the field and the neonatal-pain section were seen only in outline.
- **G1 after ~00:34 not read.**
- **MJ and the other transcripts end cleanly; TK1 ends mid-sentence at 01:01:34** ("I don't want to get into that today because I want to do a"); questions on IVF that followed are lost.
- **Not held:** Castellino's DVD, Emerson's primary texts on the stages. Terry's "implantation journey" article (33 pages) and umbilical affect book are held (note 04).
- **No failure of extraction found:** all fifteen files are above 20 kB; but they are STT, so every quotation is a quotation of a transcript.

## Summary of the lineage (≤ 400 words)

Three strands run through these fifteen talks.

**Terry** (Emerson's student; "more than thirty thousand regressions", TK2 [00:01], host's figure) is the only speaker here who gives the sperm and egg stages one by one. He tells conception as twelve stages in an anthropomorphic, mythic voice (corona radiata as pawns, zona as a sponge, microvilli as fingers, crown of thorns, Holy Grail), treats the egg as an agent with feelings about sex and pregnancy, and lists imprint themes as time pressure, being trapped, intrusion and sacrifice. He then follows the embryo through the tube ("the fall"), hatching ("core hunger"), implantation (steering, first food, a hero against the mother's immune system), the cord ("umbilical affect": a mother's feelings reach the baby through the blood, the baby defends by arching, crunching, pedalling, foot-swiping) and the four birth stages with recapitulation styles. His healing logic is the same each time: find the scene, establish that the person survived and wanted to be here, find the belief and behaviour that came from it, re-do it with the adult as companion. His physiology is a mixture of correct cell biology, simplification, and claims that are wrong or unsupported (see Cautions).

**The womb surround lineage** (Castellino, White, Mary) states principles rather than stages: tempo is medicine, the baby already knows how to be born, practitioners do not fix, the group is a layered field of support, imprints are "wrinkles" and not damage, and the work happens in "baby time" with an intention and a debrief. On video the format is small (three to seven people), long (days; a turn lasts 1.5–3 hours), and resource-first. Castellino's "two layers of support" is a practical diagram of who supports whom (baby–parents–midwife–assistant–outer support).

**Käppeli and Sills** supply the non-blaming language. Käppeli refuses if-then causation ("es gibt keine Wenn-Dann-Beziehung"), tells parents that guilt has no place, that children never reproach, and that grief is a resource. Sills tells his own implantation "smothering" as a story that turns out to be love after loss. Both frame images as possibility.

Register for nearly everything: `psychological` (regression-based clinical report) with `biodynamic` colouring in Sills, `reported` or `claimed` warrant. Measured or standard facts appear only as small fragments (egg count, zona hatching, cord pulsing, oxytocin).

## Guided viewing: how these teachers pace an inner journey

Nine guided stretches were found. All are spoken to a video audience, so none shows a live room; the only timing evidence is the transcript itself. **Pacing measure:** words per transcript minute (the STT has no silence marker; fewer words per minute in a minute that is mostly speech means pauses). Normal lecture stretches in these files run about 105–150 words per minute (CTL [00:20]–[00:25]: 105–149; G3 body loop [00:05]–[00:11]: 113–161). Guided stretches run lower: TK1 opening [00:02]–[00:07] 68–96; TK2 [00:09]–[00:13] 54–69; TK3 [00:02]–[00:07] 77–96; SF3 [00:03]–[00:08] 19–70 (the minutes at [00:03] and [00:05] hold 19 and 27 words, i.e. mostly silence); SF4 [00:02]–[00:03] 34–40. Sills's imaginative journey [00:41]–[00:45] is dense (108–154) because it is spoken over images. These are indirect, single measurements and not representative.

**1. Terry, conception talk opening (TK1 [00:00]–[00:09]; the co-host Bettina first sets "a couple of intentions … to unite our diverse locations … into a shared moment")**
1. Close eyes; "find myself together with you … the souls somehow arriving here on the screen" (TK1 [00:01]).
2. "See if you can find your body in your room in the space you're in and see if you can just be where you are" (TK1 [00:02]).
3. Cosmos frame: eggs "turn and spin" like galaxies; "remember that you're the egg" (TK1 [00:03]).
4. A person to hold in mind: "visualize your mother's mother for a moment. Maybe you can smell her or get a vibe from her how you felt when you were little and she approached you" (TK1 [00:03]–[00:04]).
5. Chain of generations: her eggs gave your mother her eggs, "which gave you your first home, round home" (TK1 [00:04]).
6. Place: "imagine you could spend a little time in your mother's body in your mother's egg cell among the sister egg cells" (TK1 [00:04]–[00:05]).
7. Breath: "Let yourself breathe. And give yourself a long exhale if you can" (TK1 [00:05]) — one sentence, then roughly a minute with about 20 words.
8. Person at a specific time: see the mother "at the age she was when you were conceived" (TK1 [00:06]).
9. Tone words: "Let yourself be heavy in this place. Let yourself be curious in this place." (TK1 [00:06]); "wide and safe and curious" (TK1 [00:07]).
10. Exit: "tiptoe back into the room" (TK1 [00:07]).
Duration about 7 minutes of a 62-minute recording. Explicit permission earlier in other talks ("if you don't want to meditate, that's fine", TK4 [00:04]).

**2. Terry, implantation talk opening, a body scan (TK2 [00:08]–[00:13])** "Notice where you are … how are you in your body right now?" → notice breath "rather than influencing it" → "feel heavy, heavy in your chair. Your feet heavy" → let the jaw and neck relax → feel the heartbeat, "be still" → gut, belly, "all these wonderful organs that glisten and shine inside, doing their important work. It's holy work" → face skin heavy; widen the roof of the mouth → check "a place in your body that wants you to notice it … contracted or tight" → "Thank you, body" → come back slowly. Closing line: "we have just created a relational field that belongs to us" (TK2 [00:13]). Order: ground → breath (do not steer it) → heart (the first beat) → belly → face → one place that asks for attention → thanks. About 5 minutes.

**3. Terry, umbilical talk opening (TK3 [00:01]–[00:07])** Soles of the feet on the floor, "a mother earth underneath it all", "atoms and molecules … born in the hearts of stars"; scan for a tight place; "send a little ball of oxygen into the corners of the cells that need it"; groundedness; "breath comes slow. I will long exhale"; a shared intention to "limit the suffering in our world … help ourselves and our clients and our babies"; last breaths; "See can you feel things have changed? We have a more of a resonant field among us now" (TK3 [00:06]). About 6 minutes.

**4. Terry, birth talk opening: the cave and the companion (TK4 [00:03]–[00:11])** The only fully built imagery in the set. Sequence:
1. Find the space, the body, "find your breath first" (TK4 [00:04]).
2. A safe place "in the hills or the mountains", standing in front of a known cave; "No surprising visitors will arrive, no dangerous animals" (TK4 [00:05]).
3. Out of the mouth of the cave comes "somebody you know, somebody who's dear to you", or yourself "as a child or a baby" (TK4 [00:05]–[00:06]).
4. Notice breath, rib cage expanding, "standing here with this soul who's been inside the cave doing something important" (TK4 [00:06]).
5. The cave has "treasure places … muddy and gooey"; the entry and exit are "a very tight squeeze … you have to crunch your body up and turn your head and wiggle around and close your shoulders" (TK4 [00:07]) — the birth passage as a cave mouth.
6. The companion "has gathered something precious", holds it through the squeeze, "shirt might have gotten torn and knees are muddy, but they made it out" (TK4 [00:08]).
7. First care before words: "they need a little water, they might need something to eat, and they might need to come sit next to you on a comfortable fallen log or a nice broad warm stone" (TK4 [00:08]–[00:09]).
8. Breath again: cool air from the cave on the in-breath, warmer on the out-breath; "your companion's nervous system is beginning to regulate" (TK4 [00:09]).
9. The waiting instruction: "you wait with respect and compassion; you don't jump on your companion with questions, you just wait and listen and see what treasure is about to be shared" (TK4 [00:10]) — and the journey ends before the treasure is told.
10. Return: breathe, "find yourself in your chair", count the "several souls … on your screen", open the eyes, stretch (TK4 [00:10]–[00:11]).
About 8 minutes. Pattern for the atlas: the viewer does not enter the birth; the viewer receives someone who has been through it, and waits.

**5. Sills, settling and the journey from possibility into form (SF3 [00:01]–[00:08], [00:39]–[00:46]; SF4 [00:01]–[00:03])** Opening, each morning: "Shall we just settle together into our space and into our field?" → "letting go, letting be, highest practice" → awareness resting in the body, breathing, "a wide receptive field", "listening to the whole of you" → "just noticing where I'm starting the day from in myself" → "receiving ourselves with compassion … being received and seen and acknowledged, not in what we do, but in the very fact of our existence" → one question: "what tells me I'm okay just now? What speaks to me of some sense of ease?" → "anything that helps each of us to really arrive … create some space from what we're holding in our lives" (SF3 [00:01]–[00:07]). The inner journey (introduced as "the next 10 minutes … a little journey from possibility into form", SF3 [00:39]): eyes closed, "great space … the time before … the bardo, the between"; open eyes slowly, "start to be drawn as an impulse … to a star … a planet … towards a neighborhood, towards a house, towards a home, towards an ovum, towards a family"; then eyes open onto Nilsson micrographs (SF3 [00:41]–[00:43]), after which he narrates sperm, ovum, ignition. Format: a short inner image, then **open eyes and look at real images with a teacher's commentary**. He frames every statement as possibility ("I'm not putting that as truth, but as, wow, isn't that be interesting" [sic, transcript], SF3 [00:36]).

**6. Kate White, "body loop" (G3 [00:06]–[00:11]; from John Chitty; Chitty "likes to do it for about 15 minutes", White shortens it to a few)** Notice the body in the chair, seat and feet; one side, then the other; the breath; find "a place of discomfort or tension"; "draw a dotted line around it in your mind and come to the edge"; ask: temperature? texture? deep or superficial? movement?; move attention to "another place, like your hands or your feet", notice what they touch ("guess the thread count … feel the ridges of your fingerprints"), trace the hand as if drawing it; "come back to the place of discomfort" and see whether it changed; share by nod or word. "State change is the name of the game" (G3 [00:11]). This is pendulation: the viewer leaves the hard place and returns. Also named: a meditation the transcript spells "Mother Earth, Bother Sky" (presumably Father Sky), feeling the body's inside and outside, said to follow "how our cells come into form" (G3 [00:12]; not performed).

**7. Castellino, tempo as principle (CTL [00:20]–[00:23], [00:44]–[00:46])** "We have to find the rhythm … space between the thoughts"; attunement to "slow oscillating rhythms" from craniosacral work; the facilitator must not push the tempo: "when the tempo is going so fast" integration fails. In the postpartum hour, the facilitator "get[s] quiet and still and connected. I would just wait" and about 20 minutes pass before the baby moves (CTL [00:32]–[00:34]).

**8. Käppeli, tempo with a child (KB, KZ, KK)** Tell the child what is coming and give "Zeit und Raum" to prepare; offer the finger or thumb to be accepted or declined; let a step be repeated over several sessions (the doll circled for sessions before being touched, KK [02:01]); at a session's end the child is "wieder da … nicht dissoziiert" (KB [01:48]).

**9. Mary (MJ)** Speaks to the baby before and during a procedure; "slow down the rhythm of how fast she's speaking" while a mother tells the birth story (MJ [00:13]); pauses so that "the baby [can] have a turn" (MJ [00:14]).

**Common structure across the nine:** (a) arrive in the actual room and chair before any image; (b) breath noticed, not steered; (c) one concrete anchor at a time (feet, heartbeat, a person); (d) consent and exit built in ("if you don't want to meditate that's fine"; "tiptoe back"; "open your eyes and stretch"); (e) images offered as possibility ("maybe you can smell her … get a vibe"); (f) an unhurried "wait and listen" step rather than an answer; (g) a return that names the group again ("a resonant field among us"); (h) commentary only after eyes are open. Warrant for all: `reported` teaching practice, not tested; the transcripts show structure, not duration of silences.

## The womb surround process as described on video

Three video sources describe the format: G3 (Kate White, "Understanding Womb Surround Group Process", a free lecture recorded 22 Feb 2017 for the Center for Prenatal and Perinatal Programs; speaker identified by the lecture's own introduction of herself as trainee of Emerson, Terry, Myrna Martin and Castellino, and by G1/G2 where she names herself), CTL (Castellino, 2011) and MJ (Mary, the midwife; see below). All `reported` by practitioners of the method; none is independent evidence of outcome.

**Format as stated**
- **Group size:** "three to seven people"; White runs them for three or four, "we used to do them for seven. I think even Ray has gone down to six now" (G3 [00:13]). Castellino describes "five, seven participants, usually seven" plus himself as facilitator, with a co-facilitator or an assistant (CTL [01:01]–[01:02]; older description than G3's 2017 remark).
- **Duration:** CTL: "four days, five days"; G3: each turn "about an hour and a half to three hours", the day's shape "depends on how the turns unfold" (G3 [00:55]).
- **Turns:** each participant takes a turn as "turn person"; the others are "the surround"; "everybody has a turn and everybody's working" (CTL [01:02]); "often it's like everyone takes that turn with the person" (G3 [00:49]). The aim in CTL: the surround "gives the turn person, gives themselves, gives each other what they were not given themselves when they were infants."
- **Setting:** private, "someone's home or a retreat" (G3 [00:13]). Participants should come "in a state of curiosity, not in a state of overwhelm" and "when you're curious about the pattern … not when you're in crisis" (G3 [00:13], [00:55]); a comprehensive intake sheet about prenatal period and birth is sent beforehand (G3 [00:55]). Mostly adults.
- **Sequence of a workshop (G3):** arrival and embodiment meditations; each person says what drew them and states an **intention** — "usually a very positive statement like 'I want to feel more joy in my life'" (G3 [00:15]); principles are introduced and "embodied" (G3 [00:28], [00:46]); the circle is the container ("an organized, grounded, connected field", G3 [00:27]); turn (tracked in the body by facilitator, with craniosacral contact, G3 [00:52]); at the turn's end a **reflection** to the turn person ("how was it to be with them in the turn?"; "a lot of healing happens in these moments of reflection", G3 [00:53]); next day a **debrief** in "adult time" where the pattern is taught and "anchored with the cognitive brain" (G3 [00:53]–[00:54]); written instructions for integration after the workshop (G3 [00:54]).
- **Principles:** the circle where "everyone in the circle is important"; co-regulation; a pace of social engagement; the **pause** ("can I call a pause? Can we just put in a little space here", G3 [00:48]); intention; "Myrna Martin made an eighth principle and she called it the principle of magic" (G3 [00:49]). The seven others are not enumerated in G3 ("I won't go through right now"). Castellino's own added principle in CTL is the rhythm: "we have to find the rhythm … settling" (CTL [00:29]).
- **Tempo:** "we slow things down"; "slowing things down, creating space and connection is part of the medicine" (G3 [00:48]); the working state is called **baby time** — "moments of slowness and connection" — alternating with **adult time** (G3 [00:52]–[00:53]); the turn person stays in "adult eyes and adult body" while the memory is worked (G3 [00:51]). Castellino: "when the tempo is going so fast … something is pushing the tempo" the integration fails (CTL [00:44]–[00:46]).
- **Layers:** two senses. (a) *Layers of experience* ("ancestral, genome, conception, prenatal, birth, attachment"; concentric rings coupled to each other; "Ray is the one that introduced this idea of the layers", G1 [00:14]; G3 [00:36]–[00:37]); (b) *layers of support*, Castellino's "two layers of support" in CTL: "the baby does better if there's support for mom. Now dad is a support for mom and he needs support … she needs the support of other women … It takes a village. And that's not just an idea, it's a need" (CTL [01:06]); concretely: baby has mom and dad; the family has a midwife; the midwife has an assistant; Castellino "an often outer surround support" by phone — "layers within layers" (CTL [01:07]–[01:08]). The mother of a hard birth needs at least two levels "for the mom to be able to connect with herself and her baby" (CTL [01:12]).
- **Resource-first:** "in the context of working with the difficulty, we identify someone's resources, what feels good, what's supportive, what happened that was good" and "if you slow things down enough" there are "times and places where we were resourced" (G3 [00:38]–[00:39]); "health is always there" (G3 [00:52]); imprints can be "a gift", the work "drain[s] the charge out of them" (G3 [00:20]).
- **Name for the approach:** from the early "cathartic" form to the womb surround, which is "calm and it can be very deep and very powerful at the same time" (G3 [00:19]); in her telling Terry's early groups were "sacred research" (G3 [00:29]) — compare Terry's own catharsis (note 04 Cautions).
- **Facilitator posture:** "I am a support person. I am not in charge" (CTL [00:49]); "get out of the way" (CTL [00:27]); Terry's "empathic restraint … curious without pursuit" (TK4 [01:23]).
- **The cycle model (G3 [00:35]):** Annie Brooks's "cycle of satisfaction": preparation, action, completion, integration, rest — the outer ring is the birth sequence (pelvic inlet → outlet → skin to skin → "an hour of rest where the baby integrates" → breath), repeated in ordinary acts such as reaching for a water bottle. A usable temporal structure for the atlas's own "arrive, move, rest" rhythm.

> It's three to seven people.
— G3, [00:13]

> we slow things down
— G3, [00:47]

> we call it the baby time
— G3, [00:52]

> there actually needs to be two layers of support
— CTL, [01:06]

Spoken-word caution: "three to seven" and "seven participants" disagree by source and year; present as "three to seven, historically up to seven".

## Moments

### pre.ancestral / pre.egg-origin — the field before; the egg as grandmother's gift

**TK1 opening (guided, see the guided-viewing section).** Terry opens the conception talk by asking the audience to feel their body in their room, then to "remember that you're the egg": the mother's body was the first body; the egg lay in her ovary while she was a baby inside the grandmother; the egg is "saturated" with what the mother ate, thought and felt. (register `psychological`/`cosmological`, warrant `claimed`; the transgenerational "saturation" claim is inferred from the true fact that the oocyte exists in the female fetus, `morphological`, `measured`.)

- Imprint claim: the egg carries a resonance from the grandmother's world (TK1 [00:03]–[00:05]). In the implantation talk he extends it: a mother who as a young woman would "do anything not to get pregnant" has a feeling that "has a bio, a molecular biological expression"; the daughter "marinated" in it as an egg (TK2 [01:20]–[01:21]). `psychological`, `claimed`, no citation; epigenetic language ("they shape how epigenesis works") is used loosely.
- What helps: the positive aspect of the feminine named as a resource, "the nurturing aspect … the safe aspect … the milky aspect" (TK1 [00:07]); a lineage of "loving grandmothers" as a field to "marinate" in (TK2 [01:22]).

> Your mother's body was your first body.
— TK1, [00:03] (flat match on "body was your first body")

> Let yourself be heavy in this place. Let yourself be curious in this place.
— TK1, [00:06]

Visual cues: egg described as "the only round body" and "the biggest one by far" among cells, snuggled among "sister egg cells" before ovulation (TK1 [00:04]); "eggs turn and spin" as stars and galaxies do (TK1 [00:03]). The roundness claim is false in general (see Cautions); "largest human cell" is true.

### con.sperm-journey and the egg's side — two journeys, one event

Terry does not give a separate sperm-journey talk in these files. In TK1 he starts the journey at the **cumulus**; the earlier route (cervix, uterus, tubal isthmus) is absent. What he gives:

- **Sperm side (in his "anthropomorphised" telling):** sperm smell the cumulus ("a little nose … factory sensor on the tip of their heads"), the lucky ones "choose the correct fallopian tube"; the cumulus has "a scent … might even have a song … like the sirens calling a ship"; the sperm are "called into these lovely, soupy, sweet smelling singing" cells "only to slam our heads into" the corona radiata. `morphological` base (sperm chemotaxis and odorant receptors exist in the literature, tube choice by smell is not established) with `claimed` colouring. TK1 [00:12]–[00:21].
- **Time pressure:** gametes "have certain spans of time in which they have to do certain things or they die" — "this is where we could first begin to feel rushed … I gotta get there or I'm gonna die" is "a real feeling at the level of the cells" (TK1 [00:39]). `psychological`, `claimed`. He names sperm death at several points: "A lot of death evolved in conception"; "all sperm perish, including the one that makes it into the egg cell" (TK1 [00:21], [00:31]).
- **The sperm as sacred traveller:** "the only cells whose job is in someone else's body"; the Holy Grail image — knights who never return; the centriole is "like a jewel … a gem that has to get placed in the Holy Grail" (TK1 [00:45]–[00:46]). Sperm side framed as dedication, not as a race (his word: "dedication").
- **Egg side, separately:** the ovulated egg is "alone in the fallopian tube, all by itself rolling down" until sperm show up; "between five and fifty" sperm approach (his number); what that is like for the egg is *asked, not answered*: "do I want to get pregnant? Do I enjoy sex? Do I want to have a baby? All of these feelings create emotional context at a quantum level that influences everything that's going on in conception" (TK1 [00:34]–[00:36]). Reported egg-journey regressions run from "glorious" (Madonna among men in tuxedos) to "furious", "like getting raped" when "the wrong sperm has beaten his way in", to an egg that opened its zona toward the sperm she wanted, to "somebody else snuck in from the side". Men regress to the egg journey as women to the sperm. `psychological`, `reported`. The selection-of-sperm-by-egg motif is a `claimed` reading (see Cautions).
- Imprint claim: "implicit memories of what it was like to go swimming around in the surface of your mother's endometrium"; "hundreds and hundreds of regressions to the sperm and the egg process" (TK1 [00:24]–[00:25]); he adds that this "is easy to do". `reported`.
- Resource named: the **pause in the perivitelline space** (see next section) and the lily-of-the-valley scent used "in our classes when we were invoking proximity to the cumulus" — "it has seemed to be pretty helpful" (TK1 [00:13]). (Bourgeonal, a lily-of-the-valley odorant, has been reported to attract sperm in vitro; the lineage's use of it is a ritual cue, `inferred`.)

> A lot of death evolved in conception.
— TK1, [00:21]

> Sperm cells are the only cells whose job is in someone else's body.
— TK1, [00:45]

> the center of attention with all of these sperm after you
— TK1, [00:35] (fragment of a stuttered sentence: "it could be shocking be being being the center of attention …")

Visual cues: drone-over-the-egg view; corona radiata "like pawns on a chessboard", a courtyard, "inner sanctum of the Queen's court"; "knights in shining armor"; tails "fifty times" the head (his claim, wrong, ≈10×); illustrators always shorten the tail (true that tails are drawn short) (TK1 [00:14]–[00:19]).

**Sills (SF3, Being and Becoming day 2, "The Journey into Form"; speaker identified by the series title and his first-person account of working with Emerson and of his own birth).** He passes on **Emerson's** version: the ovum as "a sisterhood" from which one ovum leaves "into the fallopian tube", the sperm as "a brotherhood"; "research … discovered that a group of sperm act cooperatively. They're not competitive"; of "the billion or so sperm that are present in an ejaculation, maybe about 90 to 100 make it" — "William Emerson calls it the hero's journey" (SF3 [00:43]–[00:44]). `psychological`/`claimed`; cooperation among human sperm is not established (it is for some rodents), and the numbers are garbled (typically tens to hundreds reach the ampulla, from tens to hundreds of millions). He frames sperm and ovum as "holding mother and father's life experience, consciousness, and the family consciousness, the generational line, not just through genetics, but through generational experience" (SF3 [00:29]), always as a stated possibility ("I'm holding this up as possibility", SF3 [00:30]).

Visual cues from Sills: the ovum "changing its shape and reaching out to a particular sperm" (a micrograph he does not have to hand; the egg's fertilisation cone is real), a little drawing on the board of ovum and sperm "forming relationship" (SF3 [00:29], [00:45]).

### con.encounter / con.zona / con.fusion / con.pronuclei — Terry's twelve stages of conception

Terry's own frame: "Conception is not a moment" — as birth is not the baby's head, so conception has "many, many, many stages. And I've identified twelve main stages" that correspond roughly to what embryologists and biophysicists agree upon, "from the perspective of humanity" (TK1 [00:09]–[00:10]). `psychological` framing of `morphological` stages, warrant `reported` (he teaches from "hundreds" of regressions) with the cell biology partly `measured`/standard and partly wrong (see Cautions).

**Stage list as given in TK1.** He names only the first six in the talk and then describes the rest in order; the "twelve" are never enumerated in these files, so the list below is reconstructed from the sequence he speaks (his numbering where he gives it):

| # | his stage (TK1 locator) | standard embryology |
| --- | --- | --- |
| 1 | sperm reach the cumulus oophorus — "the first stage" ([00:32]) | cumulus penetration |
| 2 | sperm bump into the corona radiata — "second stage" ([00:32]) | corona/cumulus |
| 3 | sperm squeeze through the corona to the zona — "third stage" ([00:32]) | |
| 4 | head rubs the zona; acrosome enzymes plus tail pressure get it through into the perivitelline space — "fourth stage" ([00:32], [00:29]–[00:30]) | zona binding, acrosome reaction, passage |
| 5 | sperm swims in the perivitelline space and lands sideways on the oolemma — "another stage" ([00:32], [00:41]) | pause before fusion; fusion at the equatorial segment |
| 6 | microvilli ("vitelline fingers") surround and penetrate the sperm head, which "begins to dissolve" ([00:33], [00:42]) | membrane fusion; engulfing by microvilli |
| 7 | tail comes off after a "hyperactivity" of lashing; tail "threads" in the drawing ([00:48]–[00:49]) | tail enters the oocyte in humans; "comes off" is not standard |
| 8 | "the egg cell sees what he's got" and completes the second polar body ([00:49]–[00:50]) | meiosis II completion, triggered by fusion |
| 9 | cortical granules released, polyspermy block ([00:56]–[00:57]) | cortical reaction |
| 10 | two pronuclear envelopes form, "sweet, safe covering" ([00:51]) | pronuclei |
| 11 | envelopes interdigitate and dissolve; chromosomes "dance of syngamy" ([00:52]–[00:54]) | syngamy |
| 12 | first cell division, zygote; "architecture … fixed" ([00:59]–[01:00]) | first cleavage |

(Stages 7–12 are my ordering, not his numbering.)

- **What the transcript says helps / what is a resource:** the **pause** inside the zona ("There's a little bit of a pause in this undulating process of conception and during this pause of swimming, things can widen and spread and time can become an interesting component", TK1 [00:38]); the egg's active role ("she gets to see that deck"; "dance"; "shake hands … who are you? What are you like? What are we going to do?" TK1 [00:50], [00:54]); the pronuclear envelope as protective, "sweet, safe" (TK1 [00:51]).
- **Imprint themes given for the stages:** time pressure ("I gotta get there or I'm gonna die", [00:39]); being trapped and dissolved at the oolemma (the sperm "really has nowhere to go … you're really trapped here", [00:42], [00:47]); the egg's ambivalence about sex and pregnancy and being "the center of attention" ([00:35]–[00:36]); intrusion ("like getting raped"); "a lot of death" ([00:21]). He does not list outcomes for adult life in this talk; he says the implicit memories are "very specific and very strong and stay with us" ([00:49]) and that artists reproduce them (Dalí's snake-toothed sperm, the "crown of thorns" for the microvilli round the sperm head, a student's pastel of her own sperm head with threads, TK1 [00:26]–[00:31], [00:47]–[00:49], [00:55], [00:58]).
- **Dalí:** he says Dalí deliberately regressed to his birth and painted the sperm approach and the pronuclei meeting in a state of semi-consciousness (TK1 [00:27]–[00:28], [00:54]–[00:55]). `claimed`; not documented in these files; see Cautions.

> Conception is not a moment.
— TK1, [00:09]

> the egg cell sees what he's got
— TK1, [00:49] (verified in context: "there's a moment where the egg cell sees what he's got")

> It's the dance of Singami.
— TK1, [00:52] (transcript spelling "Singami" = syngamy)

> all of these sacrifices are made so that you can get conceived and join us here
— TK1, [00:31]

Visual cues for hand-drawn view: electron-micrograph look of the corona ("densely packed faces of the moon"); the zona "porous … sponge like … holes within holes"; the acrosome as "a red cap … helmet like"; microvilli as "little prickly protrusions" and "fingers"; sperm head landing **sideways**; hyperactive lashing before the tail goes; two envelopes that "interdigitate"; Terry's image of the sperm bringing a **wheelbarrow** of chromosomes to the mother's envelope (his reading of a Dalí painting, TK1 [00:55]). Tempo: the arrival is a crowd, then a held pause in the perivitelline space, then fast trapping, then a quiet envelope phase.

**Sills's counter-image (SF3 [00:44]–[00:46]).** Embryology books "talk about the sperm penetrating the ovum. Have you read that kind of stuff? Nonsense. It's a relational process right from the beginning." The ovum reaches, "they exchange hormones", "he doesn't penetrate, he's drawn in. And there's a mutual relationship and communication happening", then "sperm loses his tail and then loses his head" ("I've lost my head over her"), the genetic material is released and meets the other. Then "an ignition": "there's an ignition of life and a life principle, a life field" (his phrase; "Dr. Sutherland talked about the ignition of the potency within the field", the transcript has "Dr. Sutlin"). `biodynamic`/`claimed`. Compare Terry's stages: Terry keeps the trapping and dissolving of the sperm head; Sills keeps the invitation. Both agree the egg takes part. The "ignition" idea is the biodynamic anchor (cf. note 04).

> there's an ignition of life and a life principle, a life field
— SF3, [00:46] (verified on "ignition of life")

Sills's own conception memory, offered as personal report: "I actually experienced myself flying into life with great joy, which was unexpected. Because I always thought that I didn't want to be here" (SF3 [00:51]).

Sills adds the **midline** at this moment: an organising field with a midline and "primary organizing fulcrum" (Alex Grey paintings; Mae-Wan Ho's worm research as support) — "a basic principle of formation of form" (SF3 [00:47]–[00:48]). `biodynamic`, `claimed`; the Ho claim about fields shifting away from toxins before the organism moves is not mainstream and was not checked.

### tube.cleavage … tube.blastocyst — rolling down the tube; "the fall"

TK2 [00:15]–[00:28] (Einnistung talk, first half). Terry runs from the first cell division through 2-4-8-16-32 cells ("164" in the transcript is an STT or speech error) to "implantation usually happens around the seventh day" (TK2 [00:17]).

- **The fall.** The blastocyst "rolling and rolling" down the tube, brushed by cilia ("little fingers") toward "a meeting in the uterus"; people regressing to this stage "feel the sense of falling … getting heavier … getting bigger" and Terry calls it "the fall … as though the soul is falling into form" (TK2 [00:17]–[00:21]). `psychological`, `reported`; cilia and rolling are `morphological` (cilia and muscle move the embryo; "rolling" is a simplification).
- **Tubes.** Why people love tubes (play, crawling through them): "we started life out in all these tubes" — urethra, cervix, both tubes (TK2 [00:22]–[00:23]). He says it is "very healing for babies to go through tubes, especially if they're being seen by a loving adult" (TK2 [00:23]). `claimed`.
- **Being seen.** His granddaughter's "look at me": "it's healing to be seen if we're accurately seen" (TK2 [00:24]). A resource statement, `reported` (anecdote).
- **Feeding on the way.** The zona-enclosed embryo "soaking up what its mother ate about 24 hours earlier … if she had a Coke and a pizza" via "uterine milk" ("water soluble proteins and sugars and nutrients and oxygen") (TK2 [00:26]–[00:27]). `claimed` (uterine fluid/tubal fluid supplies nutrients is true; "24 hours earlier" and the pizza are his illustration; transit of food into tubal fluid within a day is unestablished).
- **Core hunger.** The embryo outgrows the zona's sponge-like permeability; inner cells "starving"; people regressing "feel a kind of a core hunger" (TK2 [00:27]–[00:29]). The step from this to hatching is told as a necessity ("it has to hatch") and as a dangerous journey in which the being might "steal food" (TK2 [00:30]–[00:31]). `inferred` mechanism (hatching timing is regulated, not driven by starving).
- Images: Thomas Hart Benton as "a symbol for implantation"; Mario Merz igloo-like blastocyst structures; tiny creatures (Didinium eating Paramecium, an amoeba) as "this guy's grocery store … his garden" — a scale-shift image of the embryo as a creature among creatures (TK2 [00:16], [00:25], [00:56]).

> the soul is falling into form
— TK2, [00:20] (verbatim: "it's as though the soul is falling into form")

> we've all been through the exact same stages of embodiment … no two experiences are alike
— TK2, [00:02]–[00:03] (two stretches joined; each verified)

### imp.hatching and imp.implantation — hunger, steering, first food

**Hatching (TK2 [00:31]–[00:36]).** Cells "breaking out of the zona pellucida"; "it has to leave certain safeties behind because those become confining", like a child leaving home. Two readings kept side by side, which is how he wants clients met: "Am I losing my containment? … falling to pieces" and "a freedom at last. I can roll for food, I can hunt." Adult echo he names: "You could be curious about what their early stage around hatching might have been" when a client says "I'm just falling apart" (TK2 [00:32]). Food choice and grocery habits "influenced at some level by these early things" (TK2 [00:33]–[00:34]). `psychological`, `claimed`; hatching itself `morphological`, `measured`. Imprint: falling apart / exposed / desperate; resource: freedom, the felt sense of hunger as motivation ("thus you get motivated … to go out and get food", TK2 [00:36]).

**Implantation (TK2 [00:36]–[01:05]).**
- *What happens (his version):* the blastocyst "can steer yourself around inside" the uterus, "relaxing muscles behind … contracting" ahead by a locally released agent (he says adenosine) so it moves "like a little vehicle going down little hills" (TK2 [00:36]–[00:41]); finds a place; trophoblast ("syncytiotrophoblast … enzymes dissolve cells of the mother", cytotrophoblast "looking for a place to go") drops into a maternal lacuna; "the umbilicus starts to form and we start bringing nutrients out of the mother's tissues" (TK2 [00:52]–[00:54]). `morphological` for dissolving and lacunae; steering by adenosine-driven uterine contractions is `claimed` (see Cautions).
- *Odds:* the immune system as foe ("recognise the blastocyst as a foreign object"); "only 40% … succeeded in implanting" (TK2 [00:38]); "only 20% … make it through to birth, 80 percent perish" (TK2 [01:03]); "where sixty percent did not" (TK2 [01:09]). Internally inconsistent (40 % vs 20 %), see Cautions and note 04.
- *Haunted womb:* "Emerson used to talk about the haunted womb syndrome because the uterus is a place where there's a lot of death … millions of sperm cells … hundreds of egg cells … blastocysts never able to implant" (TK2 [00:37]). Trails "where there might have been a twin already" (TK2 [00:42]).
- *Womb "landscapes"* (from his 33-page implantation article, held: note 04): lush, arid/empty/barren, frigid, toxic; narcissistically wounded mother shown with a Munch painting; "toxic" = "alcoholic smokers who are on drugs" (TK2 [00:42]–[00:45], [00:52]). **Mother-blaming** wording; flagged in Cautions.
- *Embryonic–maternal crosstalk* is used as the bridge: "I'm starving … please give me some food" / "if you sneak in, I can't help it, you're already here"; "Talk of love, talk of oxytocin. Not everybody gets that" (TK2 [01:01]–[01:02]). The term itself is standard embryology.
- *Imprint claims:* later feeding patterns — gobbling, separating foods on the plate, waiting until desperate before eating, eating disorders from being "engorged with too much from their mother" (TK2 [00:46]–[00:48], [01:11], [01:16]–[01:17]); belief systems "Am I bad? … unwanted? … unworthy?" (TK2 [01:11]); "the way you get what you need … money … intimacy … love, is highly influenced by the way you got your first food" (TK2 [00:05]); choosing homes by "attractions and repulsions" (TK2 [00:40]–[00:41]); the pregnant woman's food-hunting beyond the first trimester as "living out her implantation process" (TK2 [01:06]). `psychological`, `claimed`; the "cannot be fixed by diet or talk therapy" line is his ("You can't ignore the feeling, you can't just say I'll just do a better diet", TK2 [01:11]).
- *Heroic frame:* "the soul said, I'm gonna do it, I am gonna stay … I'll make myself live" (TK2 [01:03]); the Hercules and hydra image, "a hero wishing to found a city … hostile creature … the immune system of the mother", sanctuary and cosmos against chaos (TK2 [01:04]–[01:05]). Artists' blastocysts: begging, praying, sneaking, stealing, carrying a staff, a dowser's search (TK2 [00:51]–[00:59]).
- **What helps (resource-first sequence he teaches):** (1) the **"scene of the crime"** — take the client back to when the mother lived, her age, diet, house; (2) establish survival first: "I survived where sixty percent did not. I must have wanted to be here, even though I'm suffering … I must have wanted to be here bad enough to stay"; (3) ask "how did you get your first taste of food that could sustain you?" — find the first drop of blood; (4) name the belief and behaviour that came from it; (5) bring the adult in as companion to "your little hungry blastocyst" for a "re-over"; (6) an **empowerment re-do**: "how would you like to do this from now on?" and bond with "power, choice making, satisfaction and joy"; then "the psyche goes, okay, we'll let you go now" — "it's not spontaneous … there's an equation of … supporting them to empower themselves" (TK2 [01:08]–[01:14]). `psychological`, `reported`.
- *For women who cannot conceive:* revisiting their own implantation journey and "unconsciously reliving their own traumatic aspects … blocking their baby", then a mother who "will be in my womb with welcoming arms" and says "I'll talk to you once you get here, I'll invite you in … Talk to me back" (TK2 [01:15]–[01:16]). `reported`, anecdotal; note the conception-blocking claim is also a blame risk.
- *A self-guided mini-exercise offered to the audience:* take your birthday, subtract "about eight months and four weeks" … "then add a week", find the month and year you were implanting; "Where did your mom live? What did her house look like? What kind of food was she making? Did she want to have kids?" (TK2 [00:45]–[00:47]). The arithmetic is garbled in the transcript (a birthday minus ≈ 9 months gives conception; plus a week = implantation).
- *Soul:* "I don't think you could have a zygote without a soul" and "zygotes have souls. But we don't know how souls work, not really." (TK2 [00:49]–[00:50]) — `cosmological`, `claimed`, with his own caveat.

> Implantation is a miracle that's still not fully understood.
— TK2, [00:37]

> I must have wanted to be here bad enough to stay.
— TK2, [01:09]–[01:10]  (verified: "bad enough to stay")

> It's healing to be seen if we're accurately seen.
— TK2, [00:24]

> You can't ignore the feeling, you can't just say I'll just do a better diet
— TK2, [01:11] (verified on "You can't ignore the feeling"; sentence as in transcript)

> I call it the scene of the crime
— TK2, [01:08]

> our little cells our blastoces actually already have personalities and maybe that's the soul
— TK2, [00:07] (transcript spelling "blastoces" = blastocysts)

Visual cues: a blastocyst as a small creature that "rolls", picks up things "from Earth", has a patch/tendril "like putting a straw into a milkshake" (TK2 [00:56]); folds of the endometrium as "a dense forest" with the blastocyst carrying a staff "into another world" (TK2 [00:59]); a lush womb as a jungle, a barren one as a desert, a trail-with-graves as a cemetery (TK2 [00:42]); "sloughed a cell" that might implant as a twin (TK2 [00:57]; the claim that a shed cell can become a twin is not standard).

**Sills on tube, hatching, implantation (SF3 [00:49]–[00:57]).** Themes he names for implantation: "being received, being nurtured, feeling engulfed, or confusion"; range from "wonderfully received and nurtured, oh, I just can let go now" to "engulfed, invaded, and confused" (SF3 [00:50]). Personal case: flying into life with joy at conception, then at implantation "smothered and engulfed … and terrorized"; later learned his mother had lost a child just before him and "the anxiety was cellular in her … she wanted to protect me. And I spent my whole young life being over-protected and smothered because my mother was afraid to lose me. But I didn't know that. I didn't know it came from a place of love" (SF3 [00:51]–[00:52]). `reported` (single case, told by the person). This is a model non-blaming reading: the "smothering" is traced to a mother's love and grief. Tube: "that's quite narrow … life or death"; clients feel the tightness and link it to later "stuck … panic"; healing by "holding their little blastocyst, who's still there. 'You made it. Oh, I did make it, didn't I? Can I let go of this now?'" (SF3 [00:53]). Frank Lake's "blastocyst bliss" for the emergence into "great space" (SF3 [00:54]). "Survival is relationship": the little one has to form a relationship within "seven days" or die; the trophoblast "extrudes this little foot … sticky", "sticks herself to mom", mother "welcomes and draws little one in" (SF3 [00:55]–[00:57]). `biodynamic`/`psychological`, `claimed`; "within seven days" is a loose number (see Cautions).

> survival is relationship
— SF3, [00:55]

> I didn't know it came from a place of love.
— SF3, [00:52] (verbatim: "I didn't know it came from a place of love.")

### emb.* and fet.umbilical — from the cord talk

**TK3 (Nabelschnur), organised around "umbilical affect".** Terry credits Francis Mott (the transcript's "Francis Maud/Mott"; spelling uncertain) with the term "the feeling state of the fetus as brought about by blood reaching him through the umbilical vein" and Frank Lake with positive / negative / strongly negative categories (TK3 [00:08]–[00:09]); introduction to his book by Matthew Appleton. Neither "umbilical affect" nor this definition ("feeling state" 0 hits) is in MOT64 (note 77); Mott's terms are "umbilical flow" and "umbilical feeling(s)", the latter called a misnomer because the cord is not innervated (MOT64 pdf 755, 329 fn). Lake writes "the 'negative umbilical affect' as Mott called it" (LAK81 pdf 72 [50], note 76); the grades and hierarchy are from Lake's typescripts, not *Tight Corners* (note 04). The attribution to Mott is Terry's, via Lake. Terry's definition has two halves: what the baby took in, and how the person later expresses it (TK3 [00:19]–[00:20]).

- *Discovery (emb.discovery), the lead example:* a mother who learns she is pregnant ("about four weeks old … Mom has missed her period") and thinks "I don't want to be pregnant" produces stress hormones and "bioinformation molecules" that reach the baby "like ligands looking for receptor sites", absorbed by the heart that is then "hyper-recruiting" because it is forming: "I don't want you here … that's umbilical affect that gets held in your heart" (TK3 [00:12]–[00:23]). Same logic for the liver during a parental fight (TK3 [00:14]). `psychological`, `claimed`; the placenta does transmit maternal cortisol (partly inactivated) and drugs, `measured`; "hyper-recruiting by organ stage" is his model, not measured.
- *Inherited emotion:* a grandparent's feelings can be "distributed into your own body" via umbilical affect (TK3 [00:15]). `claimed`.
- *Baby body language (observed, `reported`):* **arches** — an "ovulation arch" (big, wide, full-body round arch, arms back over the head; "the baby wants to talk about its egg experience and its ovulation", TK3 [00:29]–[00:30]); a **posterior-birth arch** against the lumbosacral promontory; an **umbilical arch** pushing out from the belly; **crunching** at the belly; **pedalling** (legs busy when something icky comes through the cord; "flippers" beside the cord), **foot-swiping** ("wash gunk out", Lady Macbeth), **asymmetric kicking** = "hemispheric shunting"; **mums** (metaphoric umbilical mouth movements: after the cord is cut "all that information … goes to the mouth", TK3 [01:02]–[01:07]). Adults show the cord's size by the width of their hands when they say "I get overwhelmed" (TK3 [00:46]–[00:47]).
- *Helps:* watch, and ask the mother about the pregnancy ("Did you get married? … Was there a death in the family? Did you move houses?", TK3 [00:40]) — non-blaming because the list is life events, not feelings; let the baby voice it while the mother sits with her belly against the baby's feet, "honey kick it back to me … I see you were feeling terror when I was feeling terror, please let go of it. You don't have to take care of me" (TK3 [00:56]–[00:57]); "baby start crying, mommy start crying … I have more freedom". `reported`, `claimed`. Terry also says he would avoid ultrasound "unless I had to" because it "vibrates their little bones" (TK3 [01:20]–[01:21]) — `claimed`, contradicts the clinical consensus that diagnostic ultrasound is safe at standard exposures; and "the placenta is not a filter" (TK3 [01:01]) — true as to many drugs.
- *Cord around the neck:* he says it can hold the baby back and relates it to being "held back from self-expression" later (TK3 [01:09]–[01:10]). `claimed`.

> The placenta is not a filter.
— TK3, [01:01]

> Let your baby talk about it.
— TK3, [00:56]

**Käppeli (KS = "Schwangerschaft", Kempten lecture, Swiss-German mixed with high German; speaker established from the file name and his own references to his teacher Ray Castellino in Santa Barbara, KS [00:07]).** The STT is partly garbled (English fragments inside German passages); only fluent German stretches are quoted.

- *His frame, first minutes:* "es gibt keine Wenn-Dann-Beziehung" — no if-this-then-that between what happens in pregnancy and the child's later course (KS [00:03]); later repetition effects deepen the first experience; "Meine Absicht aber ist es sicher nicht, hier irgendwelche Vorhaltungen zu machen" (KS [00:03]); welcomes "die ganz kleinen in den Bäuchen" and tells them what he says "ist nicht von euch, es ist nicht über euch" (KS [00:05]). In the bonding talk the same line again after an audience member fears blame: "Für mich gibt es keine Linearität … es kann so sein, es muss aber nicht" (KB [01:15]).
- *Pre-conception:* quotes Castellino (article not matched to a held file): the care and consciousness of a couple before the child is conceived "haben vorbestimmende Wirkung auf das ankommende Wesen" (KS [00:08]) — presented as the field, not as a mother's duty.
- *Timeline slide (as spoken, transcript garbled):* implantation days 4–9, heartbeat 23 days, first touch sensation at 8 weeks; about 40 % of fertilised eggs do not implant (KS [00:09]–[00:10]; `morphological`, standard-ish numbers); the female fetus has ~5 million egg cells at week 20, 2 million at birth, ~500,000 at fertility (KS [00:10]; matches the usual orders of magnitude, 6–7 million, 1–2 million, 300–400 thousand).
- *Discovery (emb.discovery):* parents' reactions range from joyful surprise to "no, much too early"; for the being "that is already there" the question is "Bin ich gewünscht oder bin ich nicht gewünscht?" (KS [00:15]). His own case: the youngest son, born when Käppeli himself was unsure about a third child, said at 3–4 years during a quarrel "Papi, du hast mich nicht gern" although he was loved; Käppeli traced it to the first weeks and told the boy, which settled it (KS [00:15]–[00:16]). `reported`. A father speaks about his own ambivalence without self-reproach and the story ends in repair.
- *Alcohol/smoking at conception:* conceptions "unter Alkoholeinfluss" can leave a felt "film between"; fathers who smoke have slower sperm and lower counts (KS [00:36], [00:43]); "vor allem aber ist für mich die Haltung das Entscheidende" (KS [00:43]). `claimed`, partly `measured` (smoking lowers sperm motility and count); he refuses a purely chemical story.
- *Twin loss:* citing Elizabeth Noble and Castellino, "ungefähr 60 bis 80 Prozent der Zeugungen Mehrfachzeugungen" and a loss of 50 % of twin conceptions before implantation and another 25 % at implantation (KS [01:00]–[01:01]). `contested`: far above established figures (see Cautions).
- *IVF:* one egg with "ungefähr 100.000 Samenzellen" in the glass, 4–6 hours to check fertilisation, two or three eggs transferred (KS [01:25]–[01:26]); children from IVF may bring "Verlassenheit" ("im Reagenzglas ist nicht sehr viel Beziehung … nicht sehr viel menschliche Wärme") yet show an "unglaublichen Lebenswillen" — "du bist jetzt da und du hast es geschafft" (KS [01:34]–[01:35]). `reported`.
- *Resource-first closing:* "Für mich zählt nicht dann das Dramatische … für mich ist viel, viel wichtiger diese Ressource"; "Die Dramatik können sie fallen lassen … Sie müssen sie nicht wiederholen" (KS [01:56]); "es geht nicht darum, ein Drama zu entdecken, sondern … aha, das war mein Weg" (KS [01:43]).
- *Parental messages to the child in the womb (KS [02:08]–[02:09]):* spoken aloud, not only thought, by either parent: "Ich will für dich da sein, wenn du mich brauchst. Ich liebe dich auch wenn du anders bist. Ich warte auf dich und freue mich … Du kannst mir vertrauen, ich stehe zu dir … Du brauchst keine Angst zu haben. Wir schaffen es. Du kannst dich bei mir sicher fühlen und du brauchst dich nicht um mich zu sorgen." Also letters or diaries from grandparents to the unborn (KS [02:07]–[02:08]).

> es gibt keine Wenn-Dann-Beziehung
gloss: there is no if-then relation (between what happens in pregnancy and later consequences).
— KS, [00:03]

> Ich liebe dich auch wenn du anders bist.
gloss: I love you even if you are different.
— KS, [02:08]

> Du brauchst keine Angst zu haben. Wir schaffen es.
gloss: You do not need to be afraid. We will manage.
— KS, [02:09]

> Die Dramatik können sie fallen lassen, die können sie zurücklassen. Sie müssen sie nicht wiederholen.
gloss: They can let the drama drop, leave it behind. They do not have to repeat it.
— KS, [01:56]

**Sills on the fold (SF3 [00:33]–[00:34], [01:01]–[01:09]).** The disc "in between two fluid bubbles" folds in week 4; "our heart forms at the top of it all … in some traditions, they talk about the spirit or soul really embodying just about that time. Because there's no body to embody into. So it's coming and going before that time." Clients report "that coming and going and the ambivalence they had about actually embodying" and its link to an "ambivalent personality system". `biodynamic`, `reported`. He says "it's the embryo that brings the amniotic fluid" (SF3 [01:09]) — see Cautions. His line: "womb is world, world is room" (SF3 [01:13] — transcript: "womb is world, world is room"). Trimester frame: first = embodiment and letting go of where we were; second = self and other, autonomic nervous system "comes online"; third = orientation to the outer world, voices recognised (SF3 [00:36]–[00:39]); his nightly "Hello, it's daddy" ritual, daughter kicking, then "ooh" at the first sight (SF3 [00:38]). `reported`.

**Terry on the 4-week heart:** adults' hand gestures on the chest echo "where the heart is … embryologically at four weeks" (TK3 [00:46]–[00:47], [01:12]) — see TK3 above.

### birth.stage1 … birth.emergence — from the birth talk

**TK4 (Geburt), vaginal head-first birth only** — he says caesarean and breech are excluded from the talk (TK4 [00:13]); the later remark on caesarean babies' round foreheads is aside. Frame: "That's the end of birth" — the baby emerging is not the birth; Emerson was the pioneer who asked for the baby's side (TK4 [00:11]–[00:12]). Stages are Emerson's; Terry states for each a physical event, a theme and a body gesture.

| stage (TK4) | what happens (his account) | theme / imprint | gesture seen later |
| --- | --- | --- | --- |
| onset ([00:14]–[00:17]) | the prenate feels "this space is so tight … the seeds of an ego"; says that ideally the baby's discomfort signals the mother's HPA axis and starts Braxton Hicks contractions | "time to go"; synthetic oxytocin "totally interferes with this communication" ([00:31]–[00:32]) | |
| 1 ([00:18]–[00:32]) | pressure on a closed cervix; head against the lumbosacral promontory; 1B: descent, then halted by the ischial spines | "the leaving" of the Garden of Eden; betrayal; anger turned inward; depression; "no exit"; alone, in the dark; trouble starting projects | gestures of being stuck; pushed by contractions (direct recapitulator) vs. collapse/dissociation vs. waiting |
| 2 ([00:37]–[00:49]) | rotation of the head over the spines; "turning, turning, turning"; nose and jaw pressed | decision-making ("which way do I go?"), forgetting why you entered the room | head rotating back and forth while talking; asymmetric facial gestures; "broken nose" in the baby |
| 3 ([00:49]–[01:03]) | face to the sacrum; chest against the promontory; the cord can be compressed; posterior ("sunny side up") the hard variant | working hard to finish, "nose to the grindstone", hitting a brick wall; trouble finishing projects | both hands on the front of the face moving down; symmetric eye squinching; angular forehead |
| 4 ([01:03]–[01:15]) | head emerges, restitutes to its prior position; "perinatal brain creating … connections faster … than basically any other time" | the first snapshot of what the world is like | |

Register: `psychological` (Emerson's stage theory) with `morphological` events; imprint claims `claimed`. He distinguishes **recapitulation styles** (direct, collapsing/dissociating, avoidant) as ways a person re-enacts the stage pattern later (TK4 [00:21]–[00:24], [00:54]).

- **What helps / resource wording:** "somatomagnetism" — the baby's non-volitional hand gestures that point to the place that was hurt, especially when tired; see it, name it; and mother seeing the head shape and saying "honey gosh, you worked so hard. I see what happened to you … I was in a lot of pain too and I was distracted", after which "there's always an exhale" (TK4 [00:55]–[00:57]). A birth taught as a **team** between mother and baby: prenatal bonding means "you're not walking through a scary forest at midnight … you're with your mom … let's hold hands while we're walking through this trail" (TK4 [01:19]–[01:21]).
- **After the birth:** "let's not cut the cord too early", "Good stuff going in bad stuff going out" (TK4 [01:15]); the "golden hour" on the mother's skin with the cord attached; the ideal arrival "I'm safe. I'm still connected to my mom. I can feel her, smell her, taste her" (TK4 [01:10]–[01:12]).
- **Interventions (Terry's voice, strongest in the set):** "I'm a total advocate for necessary science and necessary medication. I really deplore fallacious interventions" (TK4 [01:13]); "every fallacious intervention is an insult to the baby" (TK4 [01:14]); he refuses "unneeded" for "fallacious … doing something for the wrong reason"; staff are "under tremendous amount of pressure" and are respected. He prefers to avoid an epidural "unless I absolutely have to" because "it prevents a fork in the road" of shared feeling, while saying "if you need it … it's there" (TK4 [01:19]–[01:21]) and that "in a session you can help a baby heal some issues that they got from an epidural or forceps" (TK4 [01:21]). Not mother-blaming in tone, but "insult to the baby" and the epidural contrast would sting a parent after a necessary intervention — the Käppeli material below is a gentler model.
- **Practitioner stance:** "empathic restraint": "Be curious without pursuit … You don't have to do. You have to understand and be with" (TK4 [01:23]); a baby therapist who chases the baby ("What should I do?") "ruins your connection". Also: if the baby's signals are never met, "eventually the baby gives up … these issues … stay in the cellar and gather energy" (TK4 [01:25]–[01:26]).

> That's not birth. That's the end of birth.
— TK1, [00:09] (the same idea, stuttered, at TK4 [00:11])

> Be curious without pursuit.
— TK4, [01:23]

> Babies love to be seen.
— TK4, [00:57]

> every fallacious intervention is an insult to the baby
— TK4, [01:14]

Physiology flags for this section are in Cautions (broken noses, "mild TBI", cone heads, Mayo Clinic drawings "not true", Neanderthals not rotating).

**Sills (SF4, "Birth Dynamics"; speaker from series title and his account of working with Emerson and Lake).** Same lineage as Terry, in a gentler register: "the birthing infant within you"; the stages are given in Emerson's terms with the Grof matrices as history (SF3 [00:34]–[00:35]); stage one "can feel like no exit, no way out … jammed" (SF4 [00:25]); themes listed for the adult: "My life is always a struggle", "I can't do it on my own" (pulled out), feeling trapped in relationships, "I get lost under pressure" (anaesthesia shock), abandonment and betrayal, impotence ("no matter how hard I try, I fail"), "I must be bad to deserve this", "It's always my fault" (SF4 [00:13]–[00:15]). The list is introduced as questions to the audience ("Anyone have that one?") rather than as diagnoses; he closes with "all of this are possibilities. It doesn't have to come out this way" (SF4 [00:27], verified on "have to come out this way"). `psychological`/`biodynamic`, `claimed`.
- *His own birth:* pulled out; "I always feel trapped in relationships because it's stage one coming through, stage three, I was trapped" — told as his own pattern, with "a huge amount of love there" in his mother (SF4 [00:09]).
- *Birth ignition:* when the cord stops pulsing "there's what's called birth ignition. There's a lighting up of life and life force in the baby, ideally"; cord cut too soon "can feel really shocking"; he reports adults with "umbilical shock" who "don't like to be touched there"; "much better if mom can do it" (helping the baby release it) (SF4 [00:44]–[00:45]). `biodynamic`, `claimed`.

### birth.interventions — caesarean, forceps, vacuum, anaesthesia (Käppeli, Sills, Terry)

**What Käppeli says about the baby's side (KK = "Kaiserschnitt", KZ = "Zange/Vakuum").** Speaker: Klaus Käppeli, Swiss therapist, trained with Castellino; locator by minute of the file.

*Caesarean (KK).*
- *Framing and respect for medicine:* "Ich will niemals den Ärzten sagen, ihr macht da was Falsches" (KK [00:01]); a journalist's headline "die Ärzte sind Räuber" from an earlier talk is the reason he now says it expressly; "glücklicherweise haben wir diese Technik, sonst würden die Mutter und das Kind sterben" (KK [00:07]–[00:08]). 
- *Planned (primary) section:* no labour; the baby "wird vorher geholt" and is "gar noch nicht für die Geburt vorbereitet"; labour is the baby's way of saying "ich bin jetzt bereit"; he quotes Jane English (Different Doorway) on shock for the nervous system, and uses the image of being pulled out of bed in the night: "wird eingebrochen, es gibt einen Überfall" (KK [00:08]–[00:09]). `psychological`, `claimed`; the "break-in" image is his, and he repeats it for the child's experience, not as an accusation.
- *Emergency (secondary) section:* "der Weg abgebrochen wird"; child may feel "ich hätte es doch selber gekonnt" (KK [00:21]–[00:23]); haste is taken in through the mother. Cord around the neck: the child "sehr geschickt gemacht" by not descending (KK [00:22]) — interpretation, `claimed`.
- *Anaesthesia:* general anaesthesia is for him "viel, viel schwierig ist für das Kind. Weil das Kind hört auch die Stimme der Mutter nicht mehr"; the "Trennungsschock" is "für mich ganz eindeutig verstärkt"; with an epidural the mother's voice is still there (KK [01:10]–[01:11]). The epidural leaves the uterus and pelvis "gelähmt" so the movement is not passed on (KK [00:25]). Induced labour: cites Michel Odent on a statistical link with autism and adds "einfach eine Wenn-Dann-Beziehung herzustellen, da müssten wir etwas vorsichtig sein, aber ich schliesse es nicht aus" (KK [01:11]–[01:12]). `claimed`/`contested`.
- *Non-blaming wording (the section most worth keeping):* "Heilende Wege. Schuldgefühle haben keinen Platz": mothers think "ich muss wohl was falsch gemacht haben"; he calls these "blödsinnige Glaubenssätze" and says "Es gibt keinen Grund hier irgendwelche Schuldgefühle zu haben"; a caesarean, even a planned or wished-for one, has a background (KK [01:58]–[01:59]); he adds that he does not judge that background — the parents must do that themselves. He warns that guilt is felt by the child, who later feels guilty when things go wrong, and that parents then **over-compensate** and so take the child's own impulses away ("wir die Erfahrung nicht kompensieren") (KK [01:59]–[02:00]).
- *What helps:* acknowledging without judging ("nicht bewerten, was ich sehe"); letting children show their steps one at a time (the doll scene: a child circles a doll for sessions before touching it, KK [02:01]–[02:02]); grief as a resource: "Traurig sein dürfen … Trauer kann damit zu einer Ressource werden … hilft, dass das Kind Abschied nehmen kann" (KK [02:02]–[02:03]); "Zeit und Raum geben" (KK [02:03]); body contact immediately after the section so the child hears the heartbeat and smells the mother (KK [01:15]); letting the child go into labour where possible (KK [01:08], "lasst die Kinder in die Wehen gehen"). Parents are told to say aloud to the child what happened and why.

*Forceps and vacuum (KZ).*
- *Where it happens:* in the last phase of the birth, when "irgendwelche Gründe" stop progress; forceps are "ein Führungs- und Drehungsinstrument … kein Instrument, das Kind herauszuzerren" (KZ [00:02], [00:25]); in his own practice file of 34 vacuum children, 8 had a perineal tear, 3 an episiotomy, 4 both, 9 neither (KZ [00:22]–[00:23], garbled); forceps rare today (0.8 % at a St. Gallen hospital, KZ [00:26]). `reported`/`measured` (his own small count).
- *The baby's side:* a pressure mark on the head means injury, "nicht eine sehr grobe Verletzung"; analgesia reaches the child and "die Mutter ist nicht da, das Gewebe ist nicht da, es reagiert nicht" — "ein Thema der Verlassenheit" (KZ [00:23], [00:26]); freezing as animal immobility; "ich weiß nicht mehr, wohin ich jetzt will" … "Die Absicht geht plötzlich verloren" (KZ [00:32]–[00:33]). Adult echo: abrupt, hard transitions ("es wirkt wie eine Zange") (KZ [00:34]) — also Mary's "stuck right at the end of the project" below.
- *Judgement he gives, as opinion:* "Hilfe von außen völlig in Ordnung", and asked which he would choose: forceps over vacuum over, in his view, caesarean in violence terms: "von der Gewaltanwendung her ist Vakuum wirklich die stärkste Form" (KZ [01:38]–[01:39]). `claimed`; not an evidence-based ranking.
- *What helps (the passage to keep):* "anerkennen … ein Schlüsselwort in der Arbeit mit Menschen" — "Jawohl, das war wirklich so für dich. Du hast wirklich das erlebt. Es war nicht möglich auszuweichen" and the parent saying "ich konnte dich wirklich nicht schützen, auch wenn ich es gewollt hätte. Das heisst nicht, dass ich ein schwacher Vater und eine schwache Mutter bin"; "Kinder machen uns nie den Vorwurf deswegen, nie"; the child can then say "das war ja Mamis Ohnmacht … Ich habe schon meine eigene gehabt, aber die muss ich nicht auch noch tragen" (KZ [01:35]–[01:36]). Plus: let the child determine space and time, tell it beforehand what comes, "Das Tempo verlangsamen ist für mich eine ganz entscheidende Sache" (KZ [01:36]–[01:38]).

*Mary (MJ; midwife, 50+ years, trained with Castellino — the file name carries only "Mar…", the brief says Mary Jackson; interview partner unnamed).*
- *Her own and colleagues' triggers:* her own shoulder-dystocia fear traced to a cord round her neck at her own birth (head out, shoulders in); a colleague's fear of bleeding traced to being born by section after a maternal haemorrhage; another's over-tending after being resuscitated. "We can do to the babies that we're catching what it was that we needed to have done to ourselves" (MJ [00:03]–[00:05]; paraphrase). After her own session: at the next shoulder dystocia she grounded, told the baby "there's something stuck", and with a light touch the baby "rotated 180 degrees"; "Great, you're past your stuck place you can get out now" (MJ [00:05]–[00:06]). `reported`, one anecdote; physiologically, shoulder dystocia is an obstetric emergency (see Cautions).
- *Forceps:* "nobody's letting the baby know what's coming toward them. So the preparation is missed"; she says: speak to the baby — "here come the forceps … there's one and there's the other … with the next contraction your mom's gonna push and you're gonna push with your legs"; afterwards the baby "may need to cry, might have a headache, want contact" (MJ [00:15]–[00:17]). Adult echo: the person born with forceps gets stuck at the end of every project; support that "slow[s] things down" (MJ [00:14]–[00:18]). `claimed`.
- *Caesarean for a life-saving reason:* people want the mother "to get on with life and let go of the grief"; what she needs is "for someone to be with her in the pain of that and the grief of that loss … at a pace that supports the integration"; "each person in the family needs to share their own perspective … including the baby" (MJ [00:28]–[00:30]). Her practice's home-to-hospital transfer rate fell "from twenty percent down to six percent" after families did session work (MJ [00:33]) — `claimed`, unverified, no denominator.
- Core sentence: "the history never changes … what we can change is how we perceive what happened" (MJ [00:10]); "It's never too late to heal" (MJ [00:11]).

*Terry (TK4):* see birth section above: deplores "fallacious" interventions, accepts "necessary science", prefers no epidural unless needed, says an epidural/forceps imprint can be worked with in a session. *Sills (SF4):* a forceps delivery of his own daughter by an obstetrician who told the baby "You've been stuck forever. You're gonna feel something cold on one side, something cold on the other. I'm just gonna lift you out", with "no pressure … no marks" (SF4 [00:17]–[00:18]; the obstetrician's words as retold by Sills, transcription uncertain): the sole video example here of an intervention done in the baby's language. He says of maternal anaesthesia "baby tends to then be anesthetized too, so the whole thing goes numb" and links it to later dissociation, "it doesn't have to come out this way" (SF4 [00:27]–[00:28]).

> Schuldgefühle haben keinen Platz
gloss: guilt has no place (heading of Käppeli's "healing paths" slide).
— KK, [01:58]

> Es gibt keinen Grund hier irgendwelche Schuldgefühle zu haben.
gloss: There is no reason to feel any guilt here.
— KK, [01:59]

> Trauer kann damit zu einer Ressource werden
gloss: grief can thereby become a resource.
— KK, [02:03]

> Kinder machen uns nie den Vorwurf deswegen
gloss: children never reproach us for it.
— KZ, [01:36]

> ich konnte dich wirklich nicht schützen
gloss: I really could not protect you.
— KZ, [01:36]

> the history never changes, it doesn't go away. But what we can change is how we perceive what happened
— MJ, [00:10] (verified on "the history never changes" and "we can change is how we perceive what happened")

### post.cord / post.self-attachment / post.separation — bonding

**CTL — Castellino's film "Two Layers of Support" (interview by Dr. Susan Langer; Castellino speaks; film made c. 2011, he says "twenty eleven", CTL [00:03]).** The speaker is identified by the interviewer's introduction (CTL [00:01]).

- *The hour after birth, as he describes it (register `psychological`/`biodynamic`, warrant `reported`; "in Mary Jackson's practice that's the norm"):* the baby is placed skin to skin and the team **waits**; "there's a period of time where the baby will just be still", the parents say "Oh my … we worked so hard", the mother's voice, "I love you" to her partner; "everybody just gets quiet and still" (CTL [00:31]–[00:32]). The mother's uterus must prepare to give the placenta: "there's another birth that has to happen"; the baby's lungs and heart change (CTL [00:33]). "Nobody's in a hurry to cut the cord" (CTL [00:34]); baby breathing, colour good, "connected" — no external check needed. After about 20 minutes "the baby will begin to move … it's almost like the impulse itself moves the baby": eyes open, hands to mouth, tongue, head bobbing, legs; if someone puts hands at the baby's feet "the baby will push off" (CTL [00:34]–[00:36]).
- *The imprint claim and its twist:* he used to think the baby has to reach the breast; now "very often they actually have to show how they were born" (CTL [00:37]). Case of Diego (now six): on mother's lap he moved head past the breast and over her left shoulder, in "the same position that his head was in when he birthed", was caught by his father and brought round again, and then latched to the *other* breast; a left breast had been engorged (CTL [00:37]–[00:40]). Conclusion: "when the babies are able to show their story, the problems with latching and sucking and nursing seem to go away" (CTL [00:41]). `reported`, anecdotal; "seem".
- *What helps:* "we don't do something to them"; "get out of the way"; hold curiosity ("Wow, I just see you doing this"); the willingness of parents and team to be with the baby's expression; the **newborn exam** "like the baby's part of the conversation. It's not done to the baby", telling the baby step by step (CTL [00:48]). A gaze that does not push: "if we have an idea in our head that the baby has to get to the breast, we will override what we have to learn from the baby" (CTL [00:35]–[00:36]).
- *Tempo:* "when something pushes the tempo from the outside" (he names Pitocin, or the team's need to be elsewhere) "it will cause the baby and the mother to have to compromise their ability to be with the experience in a way that allows them to integrate" (CTL [00:45]); what is not integrated is an imprint that "will come up" later, e.g. as nursing problems (CTL [00:47]).
- *Birth-sequence imprint:* an imprint is like the wrinkles in a shirt — "the imprint itself is not the shirt" (CTL [01:20]). A "sequence" is what happened before, at the start, middle, end, afterwards; he says the sequence itself "is a form of imprinting" and that adults reproduce it in school and projects (stuck where they were stuck, fast where they were fast); he reports asking "four to five hundred adults" to watch their feelings across concerts and holidays and to collect birth history, and finds "most of the time" the sequencing "reflects what happened in their birth" (CTL [01:23]–[01:26]). `claimed`, unpublished informal observation, see Cautions. He also says his own head gesture comes from a birth imprint against his mother's pelvis (CTL [01:21]).
- *Non-blaming wording for a parent whose birth did not go as hoped:* Langer asks how a mother "with tremendous fear and guilt and rage" is helped; his answer begins "It's never too late" and continues that she needs someone "who can be heard in her grief … in her anger and her rage … not try and fix her with it, but be with her so that she can come to a place in herself where she can actually appreciate what did work in that situation and appreciate what she didn't have that she wanted" (CTL [01:08]–[01:09]); then the mother can say to her baby "that's not how I wanted it to happen … I really tried … I'm sorry", which relaxes her and gives space to connect (CTL [01:11]). The baby "also had that story too and needs to be heard … the father needs support to show and tell his version" (CTL [01:10]). `psychological`, `reported`. Resource-first, three-person, no cause assigned. He says "drugs are not the answer" to the guilt/postpartum depression and that the root is support "so that the mom can actually be heard" (CTL [01:09]).

> It's never too late.
— CTL, [01:08]

> What we have to do in a way is get out of the way
— CTL, [00:27]

> It's not done to the baby.
— CTL, [00:48] (verified on "not done to the baby")

> I think that the sequence itself is a form of imprinting.
— CTL, [01:24] (verified on "form of imprinting")

> Every baby is capable of showing their story.
— CTL, [00:14]

Visual cues: stillness first, then an impulse that "comes from within" and moves the body in slow sequence; a head turning "very slowly" through the birth canal movement (CTL [00:17]) — the baby's movement is slow, quiet, undirected, and watched by a still group. The shirt-wrinkle image is a ready-made visual metaphor for "imprint, not wound".

**Käppeli on bonding (KB = "Bonding", "das Tor zur Welt der Beziehung", KB [00:01]).** Mostly infancy and early childhood in the practice; selected for the first hours and for how he handles touch.
- Opening images are Castellino-lineage "Delivery Self-Attachment" pictures (the breast crawl) used "um euch einzustimmen" (KB [00:01]); body contact is the thing "etwas ganz Entscheidendes" after birth, particularly after a caesarean: the child meets the mother's body, hears the heartbeat, smells her (KK [01:15]; the analogous passage in KB at [00:58] recommends "viel Haut zu Hause").
- *Respond, do not rush:* a baby crying may "seine Geschichte erzählen" rather than be hungry or in pain — "wir müssen nicht sofort handeln … ich höre dich, ich nehme es auf, was du machst, was du sagst"; when need is met in a cycle the child learns longer waiting: "ich werde gehört und Mami ist da" (KB [00:30]–[00:31]); the first year sets this cycle (`claimed`, attachment literature).
- *Touch as a question:* for children who met hard contact at birth (caesarean, forceps, vacuum) "reicht es vermutlich, wenn ich einfach den Finger hinhalte an die Zehenspitze … Du zeigst mir, ob das okay ist oder nicht … dass die Kinder bestimmen können, wie möchte ich berührt werden" (KB [01:33]–[01:34]). Directly usable as an interaction rule.
- *Parent regulation:* to a mother alarmed by her baby's distress he says to watch her own breath: "wenn Sie für Ihren Atem sorgen, dann spürt er das auch und dann kann er sich viel, viel schneller beruhigen" (KB [01:47]) — a child of 12 weeks or older "bereits … eine unglaubliche Fähigkeit … sich selber zu regulieren", back to open eyes within one session (KB [01:48]).
- *Mother's self-care as bonding:* "Achtsamkeit mit sich selbst … immer wieder die Ressourcen, die sie haben, anzapfen"; "es braucht ein ganzen Dorf" (KB [00:45]–[00:46]).
- *Child plays the womb:* a school-refusing boy after his father's shock (a car accident, the father had run from the car) first fought the therapist every session, then, once the father was reliably back, "hat ein Haus gebaut, hat den Utrus wieder gebaut", invited his mother in, and put his father outside as guard; then he could go back to school (KB [02:04]–[02:05]). `reported`, one case; a usable image: the child's own drawing of the womb as shelter with a guard at the door.
- *Separation of parents:* respect the child's feeling, "nur das Gefühl des Kindes respektieren und erkennen", no right-and-wrong (KB [02:06]).

**Sills on the first moments (SF4 [00:44]–[00:46]):** cord left to stop pulsing; baby placed on mother's belly and "will find his or her way to mom, and hopefully to the breast"; "how we're received is so important"; "if we're taken away from mom, sometimes that has to be the case if mom's in trouble … we have to find our way back into connection". Frank Lake's three needs: recognition, acknowledgement, unconditional acceptance (SF3 [00:50]).

**Castellino (CTL):** see above — the hour on the mother's belly, no hurry, the baby's own movement at ~20 minutes, the exam done with the baby.

### Not on the seed list: proposed additions

Proposed ids (none fits the seed list exactly; all `psychological`, `reported`/`claimed`):

| proposed id | what | source | place in sequence |
| --- | --- | --- | --- |
| `pre.readiness` | the couple's care and consciousness before conception, "vorbestimmende Wirkung"; the wish or its absence | KS [00:08] quoting Castellino; G2 "ideal map": "Love making is tender and intentional. Conception and implantation are easy" ([01:06]) | before `con.intercourse` |
| `con.cumulus` | sperm reach the cumulus ("singing", scent) before any contact with the zona | TK1 [00:12]–[00:20] | start of `con.encounter` |
| `con.pause` | the pause inside the zona (perivitelline space) before binding to the egg surface | TK1 [00:38] | between `con.zona` and `con.fusion` |
| `con.handover` | the sperm gives chromosomes and the centriole, then is gone; "knights never return" | TK1 [00:43]–[00:46] | in `con.fusion` |
| `tube.fall` | the fall from tube to uterus, getting heavier and bigger | TK2 [00:17]–[00:21] | in `tube.*` |
| `imp.core-hunger` | outgrowing the zona, hunger, the need to leave | TK2 [00:27]–[00:31] | before `imp.hatching` |
| `imp.site-search` | the blastocyst "steering" over the endometrium, trails, a "haunted womb" | TK2 [00:36]–[00:42] | in `imp.implantation` |
| `emb.hyper-recruit` | organs in critical formation take in what arrives through the cord (Terry's model) | TK3 [00:12]–[00:15] | in `fet.umbilical` |
| `birth.signal` | the baby's discomfort as the start of contractions ("ideally") | TK4 [00:16]–[00:17] | before `birth.stage1` |
| `post.stillness` | the first minutes of stillness and the baby's own movement at about 20 minutes, "show how they were born" | CTL [00:31]–[00:41] | in `post.self-attachment` |
| `post.exam-with-baby` | the newborn exam done as a conversation | CTL [00:48] | after `post.cord` |
| `post.repair` | parent, baby and siblings each tell their own version of the birth, later in life | CTL [01:08]–[01:12]; KZ [01:35]; MJ [00:29]–[00:30] | open-ended |

**Kate White's language (G1, G2), for the register's vocabulary.** Speakers: Kate White (G1 co-teaching with Lois Treese; G2 a podcast episode with her 2013 talk reworked; G3 the 2017 lecture), identified from their own opening words.
- Definition: "the study of influences on the baby's experience from preconception through the first year of life" including "conception, prenatal experiences, birth, and attachment" (G1 [00:03], G2 [00:05]).
- Reframing: "pre-imperinatal psychology is really a misnomer. It's not psychology, but a holistic mind-body paradigm where implicit somatic memory is active and alive" (G1 [00:05]; transcript spelling "pre-imperinatal").
- Imprints: "an impression … like a wrinkle in a shirt or like this marker in the sand" (G1 [00:32]); "They're not all these negative things. They can be positive things as well" (G1 [00:32]); "it's sometimes not what happened, but rather what didn't happen when it should have" (G1 [00:27]).
- Pattern language: "Everybody has imprints"; "it's never ever a sentence" (G1 [00:21]); "we all live with variations of what is normal. And this variation is our pattern" (G2 [01:07]).
- The "ancestral ghosts and strengths" (G1 [00:22]); David Chamberlain's "the womb is the school and every baby attends" (G1 [00:25]).
- G2 gives a list of things a listener can do for a pregnant mother ("help her feel heard and safe and seen and understood", the "love break": sit quietly with music and communicate with the baby, no separation at birth) and the "ideal" map labelled "ideal … I want you to get that word in your head" ([01:05]–[01:07]) — a resource-first template for a timeline in which the ideal is a reference line, not a standard.
- Hearsay quoted in G2 and not White's own words: "An adult trauma is really a fetal trauma" ([00:44], a quotation she reads out from another author; the source name is garbled in the transcript).
- She also states claims that should not be drawn as fact: "every gene … changes in the birth sequence; no gene is left untouched" (G1 [00:15]); "babies build their bodies in the space between them [the parents]" (G1 [00:23]); a toroidal "heart field" the body "has been measured" to have (G1 [00:30]); see Cautions.

## Design implications for the atlas

1. **Conception can be staged from Terry's list, but the stage names must be rebuilt from embryology** (cumulus, corona, zona, perivitelline space, oolemma, pronuclei, syngamy, first division). Keep his emotional beats as register text: the crowd and the "slam", the pause in the zona, the sperm trapped and dissolving, the egg seeing "what he's got", the sealed pronuclear envelope, the dance. Keep the egg journey as its own track (alone in the tube; five to fifty sperm; ambivalence) — it is the only treatment of the egg's experience in this cluster.
2. **A pause as an interaction.** Terry's "little bit of a pause" in the perivitelline space, Käppeli's "wir müssen nicht sofort handeln", Castellino's twenty minutes of waiting, and White's explicit "pause" tool all say the same: slowing is the intervention. The atlas can let the viewer hold the sperm at the zona as long as they like, with nothing happening.
3. **Guided viewing template (from the nine stretches):** land in the real chair first; breath noticed, not steered; one anchor per step; an exit always visible; an image offered as "maybe"; eyes open for the picture, commentary after; a "wait and listen" end without a punchline (the cave scene); a named return. Pacing evidence: guided stretches run at about half the word rate of lecture speech.
4. **Interaction rule from Käppeli:** touch (or any approach) is offered as a question the baby can decline; in the atlas, zoom or "touch" should wait for a signal or a dwell, and allow retreat.
5. **Resource-first sentences, ready to adapt:** "It's never too late" (CTL), "You made it. Oh, I did make it, didn't I?" (SF3), "I must have wanted to be here bad enough to stay" (TK2), "Du hast es geschafft" (KS, KK), "Es gibt keinen Grund hier irgendwelche Schuldgefühle zu haben" (KK), "ich konnte dich wirklich nicht schützen" (KZ), "Kinder machen uns nie den Vorwurf" (KZ). Place at each moment a survived-it line before any imprint line.
6. **Imprint wording:** use White/Castellino's wrinkle in a shirt; Käppeli's "es kann so sein, es muss aber nicht" and Sills's "it doesn't have to come out this way" as a standing footer on every imprint card.
7. **Birth interventions need a dedicated respectful card**, using Käppeli's pairing (the medical necessity is acknowledged; the baby's side is described; a parent line for repair) and Sills's forceps scene (an obstetrician who talks to the baby) as the positive picture.
8. **Layers of support as the atlas's own diagram.** Castellino's concentric support (baby, parents, midwife and assistant, outer surround) and White's concentric layers of experience (ancestral → birth → attachment) give two circular schemas that fit a hand-drawn circular timeline; the "cycle of satisfaction" (prepare, act, complete, integrate, rest) gives a loop for each moment.
9. **Images worth drawing:** the egg's sister eggs and the sperm "brotherhood"; the cumulus as a singing cloud; the zona as sponge with holes within holes; a sperm landing sideways on a field of fingers; two envelopes interdigitating; the blastocyst as a rolling small creature with a straw going into soup; the cave and the companion; the shirt with wrinkles; a child's drawn womb with a guard at the door (KB [02:05]); Dalí as an artist's gloss (Terry), if rights permit.
10. **Do not reproduce as self-help:** Terry's umbilical techniques, "re-do" regressions, Castellino's wait-and-watch protocol for newborns outside a team; the womb surround itself is described only, never offered.

## Cautions (contested claims, contradictions between sources, safety)

**A. Transcript reliability.** Automatic speech-to-text, no speaker labels; interpreter speech overlaps the speaker in KS–KB (English and German word salad in places); proper names are misspelt (Carlton/Karlton, "Kepelly", "Sutlin", "Nilsson", "Chitti", "Francis Maud"); numbers can be wrong ("164 cells", "Hugarotten", "nuclear cord" for nuchal cord, "uterus" spelt "Utrus"). Every quotation is of the transcript, not of the speech, and was checked against the flat file only for being a contiguous string there; apostrophe-bearing phrases were checked on their apostrophe-free parts and by reading.

**B. Physiology that should not be drawn as fact** (register for each: the speaker's reading; warrant `claimed` unless said).
- *Conception (TK1):* the egg is "the only round" cell (false; it is the largest human cell). Tails "like fifty times" the head (about ten times). Sperm "smell" the cumulus and "choose the correct fallopian tube" (odorant receptors and chemotaxis are reported in vitro; tube choice is not established). Cumulus cells "have a song" and "smell like lily of the valley" (the lily-of-the-valley odorant bourgeonal has been reported to attract sperm in vitro; that the cumulus smells so is unverified). The egg "sees what he's got" and keeps the chromosomes she wants before the second polar body: no; completion of meiosis II is triggered by sperm entry and there is no known selection among the paternal contribution. Maternal and paternal chromosomes "cross over", "line up by size" and "shake hands" at the first division: no; crossover happens in meiosis I before ovulation, and at the first mitosis chromosomes align on one spindle without pairing by size. The sperm "tail comes off" after hyperactivity and the head is "dissolved" by microvilli: in humans the tail enters the oocyte; "dissolve" is a simplification. "Twelve stages" are never enumerated in TK1. The centriole statement (egg lacks one, sperm supplies it) is standard. Dalí "deliberately regressed to his birth" and painted sperm and pronuclei (undocumented here).
- *Tube and implantation (TK2):* the zona-enclosed embryo eats "what its mother ate about 24 hours earlier … a Coke and a pizza" (unsupported). "Uterine milk" supplies nutrients (the term and fact are standard; the 24-hour link is not). Hatching driven by starvation (hatching is regulated; the "core hunger" is a regression report). The blastocyst "steers" by releasing adenosine that relaxes muscle behind and contracts ahead (not established; implantation-window contractility is low and position is mostly set by uterine fluid and contractions). "Only 40 %" implant, "only 20 %" reach birth, "sixty percent did not" (inconsistent; see note 04 Cautions and note 07 for figures). A sloughed cell "might actually implant" as a twin (not standard). The maternal immune system as "monster" (immune tolerance is active; the Hercules image is a myth reading). Embryologists' "maternal–embryonic crosstalk" is a real standard term.
- *Cord (TK3):* stress hormones and "bioinformation molecules" carry "I don't want you" to the heart that is "hyper-recruiting" at four weeks (cortisol partly crosses the placenta and is partly inactivated; organ-by-organ uptake by stage is not shown; the semantic content is not carried by any molecule). Babies "shunt" toxins to the legs, to one body half ("hemispheric shunting"), through "valves" in diaphragm and pericardium (the fetal shunts are normal circulatory structures; no defensive function or asymmetry mechanism is established). Asymmetric kicking, pedalling, arches, foot-swiping and "mums" as readable codes (an unfalsifiable reading of ordinary infant movement). Ultrasound "vibrates their little bones in a really intense way" (no evidence at diagnostic exposures; contradicts guideline practice). Cord around the neck as the root of "being held back" (nuchal cord is common and usually harmless; the image of a blue baby with a cord five times round is an emergency case).
- *Birth (TK4):* "broken noses are common", a baby with a "seriously broken nose" photographed (prevalence unsupported); angular foreheads and "cone heads" as stage-three marks (moulding is real; lifelong head shape attributed to stage is not); Neanderthals "probably did not have to rotate their heads" (contested); a baby's anxiety "initiates" Braxton Hicks contractions (a fetal contribution to labour onset is hypothesised; not this chain); Sartre's skull "shows" stage-one trauma (speculation about a named person; do not reproduce).
- *Castellino (CTL):* "63 births in a row without transfers" (no denominator); his four-to-five-hundred-adult observation that life sequences mirror the birth sequence (not published); "mirror neurons" as the basis of attunement (popular extrapolation); "drugs are not the answer" to postpartum depression (CTL [01:09]) must not be read as advice against treatment.
- *White (G1, G3):* "every gene changes in the birth sequence … no gene is left untouched" (overstated); "babies build their bodies in the space between [the parents]" and a measured "template for connection" (poetic or fringe); caesarean "not born the right way" for a breech baby is told as her own pattern, not as a fact about breech.
- *Käppeli (KS, KK, KZ, KB):* 60–80 % of conceptions are multiple, with 50 % of twin conceptions lost before and 25 % at implantation (far above established vanishing-twin estimates; see note 07); an epidural leaves the uterus "gelähmt" (an epidural blocks pain; contractions continue, sometimes slower); induced labour and autism via Odent (an association is debated; causal claim unsupported, which he himself hedges); a baby with a cord round the neck "very cleverly" refuses to descend; fetuses pull at the cord after maternal alcohol (anecdote); vacuum as "die stärkste Form" of force and forceps as the best of the three instruments (his opinion; obstetric evidence does not rank them this way, and each has distinct injury profiles).
- *Mary (MJ):* a light touch to the shoulder rotated the baby "180 degrees" in shoulder dystocia — shoulder dystocia is an obstetric emergency with standard manoeuvres and risk of brachial plexus injury; this account must not be shown as a method; a drop in transfers "from twenty percent down to six percent" is unreferenced.
- *Sills (SF3, SF4):* human sperm "act cooperatively … not competitive" (shown in some species, not established in humans); about "90 to 100" of a billion "make it" (garbled; typical numbers are higher at the ampulla and sperm per ejaculate are of order 10^7–10^8 per ml); "it's the embryo that brings the amniotic fluid" (early amniotic fluid is mostly maternal-derived; the embryo contributes later); the zona stage must "make a relationship … within seven days" (the window is days 6–10 after fertilisation, depends on source); the Mae-Wan Ho field-shifts-before-the-organism claim and Alex Grey as evidence of an organising midline field (fringe); an audience member's remark in SF4 that research shows maternal-request caesareans cause bonding problems (an audience voice, unreferenced).

**C. Contradictions across speakers.** Terry: "fallacious interventions" are "an insult to the baby" and an epidural removes the shared "fork in the road" (TK4); Käppeli: "Ich will niemals den Ärzten sagen, ihr macht da was Falsches", and guilt "hat keinen Platz" (KK); Castellino and Mary: "never too late", mother's grief heard; Sills: his own forceps birth was graceful. Implantation day: "around the seventh day" (TK2) vs "between 4 and 9 days" (KS) vs "within seven days after conception" (SF3). Group size: three to seven (G3) vs five to seven, usually seven (CTL). The stage "discovery": about four weeks (TK3) vs the day-23 heartbeat (KS slide).

**D. Mother-blaming and parent-sting risk.** Terry's womb landscapes (barren, frigid, toxic, narcissistically wounded; the mother "parsimonious" or "who doesn't want to feed her") and the line that a mother's unresolved implantation blocks conception (TK2 [00:42]–[00:45], [01:15]) are the highest-risk passages in the set. "Abortion ideation" and "I don't want you here" as molecules held in the heart (TK3 [00:21]–[00:23]). "Scene of the crime" for a person's early history (TK2 [01:08]). TK3's repair script puts the mother in the position of apologising ("I'm so sorry"); it is voluntary and presented as relief, but could land as blame. Counterweights: Käppeli (no if-then, no guilt, children never reproach), Castellino (parents heard, not fixed), Sills's own story, Mary's account of her own fear traced to her own birth. The atlas should adopt the latter four as the voice and treat the former three as description of the field, not as wording.

**E. Activation and safety.** Even the gentlest stretches (TK4 cave, TK2 body scan) are written for a trained, consenting group; the womb surround itself asks participants to come "in a state of curiosity, not in a state of overwhelm" (G3 [00:13]). The atlas should not present regression, birth re-enactment or "somatomagnetism" reading of one's baby as self-help. A standing line about stopping, orienting to the room and present age is present in every guided stretch above.

**F. Suggestion and evidence.** Terry says his images come from "hundreds and hundreds of regressions" and "30,000" (the host's figure); regression content is shaped by the facilitator's model, and that the egg "sees" and "chooses" is unfalsifiable. Castellino's, White's and Käppeli's accounts are practitioner reports without comparison groups.

**G. Copyright.** Quotations are kept short; Terry's slides and Dalí images mentioned in the talks are not reproduced; White's slides and Castellino's DVD are commercial teaching material.

## Leads (sources cited in the transcripts)

Spellings are the transcripts', unverified. Held items carry their note; the rest are not held.
- Terry: the "Implantation Journey" article (33 pages) and the "Umbilical Affect" book with the "mums" chart are held (`womb/terry-implantation-journey`, `womb/terry-umbilical-affect`; note 04); his online baby-therapy course and Matthew Appleton's introduction to the book are not held. Francis Mott and Frank Lake on umbilical affect (TK3 [00:08]): Lake's *Tight Corners* (LAK81, note 76) and Mott's *The Universal Design of Creation* (MOT64, note 77) are held; the term is not in MOT64 (see TK3 above).
- Castellino: the article cited by Käppeli on the couple's field before conception (KS [00:08]) is not matched to a held file (his 1995 paper on pre-conception, prenatal and birth work is held in `castellino/`; note 08); his "Delivery Self-Attachment" images (KB [00:01]) and the DVD of this interview (CTL) are not held.
- Emerson: the pre-conception workshop ("access your journey into life", SF3 [00:36]) and the stage framework (all three of Terry, Sills, Mary) are not held first-hand (note 44; his "The Vulnerable Prenate" is held and has no stage text); his remark on churches as uteri (TK2 [01:26]) is not held.
- Käppeli: his printed handout of each talk ("Zusammenfassung … auf dem Büchertisch", KS [00:36]), the DVDs of KK/KZ/KB and the children's session clips are not held; the talk transcripts are held (`doku/`).
- Sills: Lennart Nilsson, "A Child Is Born" is held (`morph/nilsson*`; note 07); Frank Lake on "blastocyst bliss": LAK81 (note 76); Mae-Wan Ho and Alex Grey, "Sacred Mirrors" are not held.
- White and her teachers: Myrna Martin's principles (seven named by others, an eighth "magic") are not held as text (her podcast 042 is held, `cranio/`); Annie Brook's "cycle of satisfaction" is not held; John Chitty's body loop (energyschool.com): podcast 003 is held (`cranio/`), the site is not; David Chamberlain: *Windows to the Womb* is held (note 68), as are three of his IJPPPM papers (PP_04_3-4, PP_05_4, PP_12_4); Laura Schultz quotations (G2) and Louis Cozolino, "The Neuroscience of Relationships" (Joaquin case, G3 [00:41]) are not held; Mark Wolynn, "It Didn't Start With You" is held (`trauma/`); Gabor Maté on a four-week-old in 1944 (G3 [00:26]) is not matched to a held text.
- To verify against the literature before use: Spehr et al. on odorant receptors in human sperm (bourgeonal), vanishing-twin frequency (Boklage, Noble), incidence of nuchal cord and the obstetric comparison of forceps and vacuum are not held; Wilcox and others on pre-implantation loss are held (note 26; figures in note 07).