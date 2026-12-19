<!-- SPDX-License-Identifier: CC0-1.0 -->

# Thomas Harms — *Emotionelle Erste Hilfe* (2016), *Körperpsychotherapie mit Säuglingen und Eltern* (ed., 2016), *Verkörperte Bindung* (2026): what a beginning needs from those around it, and whose it is to give — read for the journey and its "Reflection" chapter, against notes 48 and 49

Reading pass 2026-12-06, after the owner's line "similarly read and incorporate Thomas Harms' books". Nothing in the prototype or in
`tools/data/reflection.json` was changed. Ids T01–T68 belong to this note (T for Thomas Harms; H is note 48's). Proposals for the owner,
as data: `/private/tmp/claude-503/w/reflection-additions-harms.json` (30 "needs" lines N-H01–N-H30, 10 Reflection items, one closing
paragraph) and `/private/tmp/claude-503/w/voices/m9-harms.jsonl` (4 voices: 1 verbatim, 3 invented). The frame of note 48 ("Frame:
responsibility, stated plainly") governs the wording: hard things named, what a parent felt or did said plainly, the sentence never
stopped at the parent, what partner, family, midwives, doctors, clinics and society owed said as such.

## Register and warrant (read this first)

Thomas Harms (Bremen; founder of the crying-baby clinic network and of "Emotionelle Erste Hilfe", EEH) works in the **body-psychotherapy
line of Wilhelm and Eva Reich**, joined to attachment theory (Bowlby, Brisch), Porges's polyvagal model and prenatal psychology
(Emerson, Janus, Terry). The three books:

| short | book (as the front matter gives it) | extract used | locators |
| --- | --- | --- | --- |
| **EEH** | Thomas Harms, *Emotionelle Erste Hilfe. Bindungsförderung – Krisenintervention – Eltern-Baby-Therapie*, "Mit einem Geleitwort von Annelie Keil und einem Vorwort zur Neuauflage von Thomas Harms", Psychosozial-Verlag (Gießen), "E-Book-Ausgabe 2016", "Durchgesehene Neuauflage der Ausgabe von 2008 (Berlin, Ulrich Leutner Verlag)", ISBN print 978-3-8379-2615-6 | `library/extracted/womb/harms-emotionelle-erste-hilfe_OCR.txt` (558 kB, 8,400 lines, OCR); the non-OCR twin is empty | `L` = line in the extract; pages are separated by form feeds: file page = form feeds + 1, **printed page = file page − 2** (checked: Keil's foreword printed p. 18 = file p. 20; "Sicherheitsstation" p. 146 = file p. 148); section = the book's own heading above the line |
| **KPS** | Thomas Harms (Hg.), *Körperpsychotherapie mit Säuglingen und Eltern. Grundlagen und Praxis*, "Mit einem Geleitwort von Manfred Thielen", contributions by Appleton, Beckedorf, Bücher, Deyringer, Diederichs, Geißler, Greil, Harms, Hausch, Janus, Käppeli, Lange, Mathea, Meier-Gräwe, Merkel, Poerschke, Renggli, Saltuari, Stulz-Koller, Trautmann-Voigt, Wagenknecht, Weiffen; Psychosozial-Verlag, "E-Book-Ausgabe 2016", "© 2016", ISBN print 978-3-8379-2389-6 | `library/extracted/womb/harms-koerperpsychotherapie-saeuglinge_OCR.txt` (1.0 MB, 15,772 lines, OCR). **The EPUB extract named in the brief (`trauma/Thomas Harms - Körperpsychotherapie mit Säuglingen und Eltern.txt`) is empty: 9 lines, 113 bytes, cover and title only.** Every KPS quotation is from the OCR | as EEH: printed page = file page − 2 (Appleton p. 53 = file p. 55); chapter author and title from the table of contents |
| **VB** | Thomas Harms, *Verkörperte Bindung. Frühes Trauma heilen, Emotionen regulieren, Beziehungsfähigkeit stärken. Bindungsorientierte Körperpsychotherapie (BKPT)*, "Copyright © 2026 Kösel-Verlag, München, in der Penguin Random House Verlagsgruppe", ISBN 978-3-641-33567-0; preface signed "Hude, Oktober 2025" | `library/extracted/trauma/Thomas Harms - Verkoerperte Bindung.txt` (540 kB, 2,532 lines, EPUB; `flat_` twin ignored) | no page numbers: `L` = line (one paragraph per line) with chapter ("Kapitel …") and section heading |

No chapter in KPS is by Terry or Emerson; they appear through Appleton, Bücher and Harms. Appleton's birth-step themes (KPS p. 54) are
already in note 48 (H67, H72, H74, H78) and are not repeated.

- **Register `psychological`, warrant `claimed`** for every statement of the authors; **`reported`** for named or described cases
  (Ellen, Conny and Leon, Petra and Janik, Annelie and Henry, Felix, N., Sophia, Sandro, Leonie, Eva, and the mothers' and fathers'
  quoted sentences). `measured` only where the corpus holds the study (see "Research he cites").
- **What the books are.** EEH and VB are a practitioner's books about **parents and babies in crisis after birth**, not about the
  embryo. Their strength for the journey is the concrete, practical side of note 49's abstract "holding": what a crying baby and its
  parents need, what a midwife on the ward, a clinic, a partner can do, and what happens in a parent when nobody holds *them*.
- **Babies' present behaviour read as birth memory is a therapist's reading.** When Harms, Appleton or Käppeli say a baby "tells" its
  birth (pressing, head-jerking, a hand at the navel, crying that "sounds like a fight"), that is their interpretation inside a method
  that already names the stages; marked so in every entry (T30, T37, T59, T60).
- **Harms limits his own claims**, more than most authors in the corpus: no empirical proof of the method (T32); caesarean reports
  "single cases" (T21); the harm of prenatal stress shown, that of birth stress not (T36). His closing chapter of VB overstates (T65).
- **Second-hand chains.** Stern via Poerschke; Emerson via Appleton (T39, T40); Laing via Appleton (V-H01); Jane English via Käppeli;
  Meier-Gräwe via Harms (T55); Castellino via Bücher. Said at each entry.
- **Rights.** EEH and KPS: "Alle Rechte vorbehalten". VB: "Der Verlag behält sich die Verwertung der urheberrechtlich geschützten
  Inhalte dieses Werkes für Zwecke des Text- und Data-Minings nach § 44 b UrhG ausdrücklich vor." Quotations here are short and for
  reference.

## How the books were read

Tables of contents first, then whole-book keyword passes by script (Geburt, Kaiserschnitt, Schwangerschaft, Frühgeb-, Brutkasten,
Inkubator, Zange, Saugglocke, Kristell-, Hebamme, Klinik, Vater/Väter, Partner, Unterstützung, Gesellschaft, Trennung, allein,
Schicksal, empirisch, Nachweis, Schuld, first-person sentences in »…« containing birth words); every hit outside the parts read was
opened at the line. Earlier passes: note 15 sampled EEH (p. 67–69, 73–78, 122–125, 135–137, 148–154, 192–196, 201–204, 228–231,
236–244) and six KPS chapters; what it took is not repeated unless needed for a needs line, and then re-located here.

**EEH** (about a third bears on the journey):

| part | lines | read how |
| --- | --- | --- |
| Vorwort zur Neuauflage (2016) | 151–413 | **read in full** (T01, T02, T28–T30) |
| Keil's foreword | 420–490 | read 440–470 (T35) |
| Prolog: Anfänge, Wissenschaftliche Einflüsse | 547–874 | read 600–625 (who came to the clinics) and 800–874 (T33) |
| Phänomenologie der Schreibaby-Krisen, Krisensymptomatik der Eltern | 875–1005 | **read in full** (T03, T04) |
| Part II: physiology, rhythms, "Burg", stress, crying, "Plasmatiere" | 1007–1762 | skimmed by heading |
| Ursachen der nachgeburtlichen Krise, Kompensationen | 1763–1958 | **read in full** (T05–T08) |
| Energie, Resonanz, mirror neurons | 1959–2444 | skimmed by heading |
| Zwischen Trauma und Bindung (case Ellen) | 2445–2520 | **read in full** (T09) |
| Krieg und Frieden … Atmung und Bindung … Selbstanbindung | 2507–3890 | skimmed; cases read at 3226–3245 (Rivka) and 3415–3470 (Conny and Leon, T12); definitions 3502–3520 (T02) |
| Wege zur Langsamkeit | 3891–4041 | read 3940–3980 (T14) |
| Sicherheitsstation, Nabelschnur-Verbindung (cases Petra, preterm) | 4286–4300, 4410–4530 | **read** (T13, T15, T16) |
| Visualisierung | 4570–5076 | skimmed by heading |
| Drei Säulen | 5077–5265 | **read in full** (T16, T17, T31) |
| Sieben-Schritte-Modell | 5266–5676 | skimmed (note 15 summarised it) |
| Rebonding: phases, Selbstanbindung und Schreien, Gefühle der Eltern, Schreien und Geburtstrauma, Veränderungen | 5677–6136 | read 5708–5725 and **5900–6136 in full** (T19, T34) |
| Trauma-Lösung, Trauma-Reisen, innerer Helfer, Antworten des Babys (Felix) | 6137–6505 | **read in full** except 6204–6330 (T09–T11, T23) |
| Gespenster im Kinderzimmer (Annelie) | 6506–6683 | **read in full** (T28) |
| Arbeit mit dem Baby, Berührung, Regressionen, Rolle des Helfers | 6684–7019 | **read in full** (T24–T26, T32) |
| Weitere Einsatzbereiche: pregnancy, ward, breastfeeding, caesarean, toddlers; Fazit | 7020–7515 | **read in full** (T17–T22, T27, T32) |
| Dank, Anmerkungen, Literatur | 7516–8400 | consulted for notes 120–126 only |

**KPS** (about a quarter bears; read by chapter):

| chapter (printed page) | lines | read how |
| --- | --- | --- |
| Thielen, Geleitwort (9) | 128–215 | skimmed |
| Harms, Einleitung and "Eltern-Säugling-Körperpsychotherapie" (13) | 216–1185 | **216–875 read in full** (T36, T37); tools 876–1047 skimmed; closing 1048–1060 read |
| Janus (41) | 1186–1630 | read 1205–1235, 1380–1475; rest by keyword |
| Appleton (53) | 1631–2335 | **read in full** (T38–T44, V-H01, V-H02, V-H04) |
| Bücher after Castellino (73) | 2336–2944 | 2445–2500, 2615–2660 read; keyword pass (note 15 read p. 75–84 in full) (T45) |
| Käppeli, caesarean (91) | 2945–3766 | 2958–2964, 3056–3125 (Sandro), 3160–3215, 3640–3690 read; keyword pass (T46, T47) |
| Stulz-Koller (115) | 3767–4235 | 7 stage-word hits checked; nothing for the journey |
| Renggli (129) | 4236–4721 | 4240–4300, 4432–4443, 4505–4645 read (T48, T49, T68) |
| Harms, EEH (143) | 4722–6110 | keyword pass; 4870–4965, 5600–5625, 5805–5820, 5930–5980 read (T16, T24) — the rest repeats EEH |
| Deyringer, Eva Reich (181) | 6111–7052 | 38 hits checked (6480–6500, 6655–6670, 6765–6780); history in note 15 |
| Diederichs, Mathea & Weiffen (209) | 7053–7653 | **7053–7290 read in full** (T50, T51) |
| Poerschke, fathers (227) | 7654–8196 | 7654–7740, 7955–8075 read (T52, T53) |
| Trautmann-Voigt (243), Geißler (321), Lange (335) | 8197–9056, 10945–12115 | 1, 0 and 5 stage-word hits; skipped |
| Greil (267), Hausch (299) | 9057–10944 | hits checked; 9690–9725 (T66) and 10745–10760 read |
| Saltuari, high-risk pregnancy (353) | 12116–12936 | 12150–12215 read (T54) |
| Merkel, craniosacral osteopathy (377) | 12937–13973 | headings; 13355–13365 and the case stories **13650–13890 read in full** (T67) — the lead in note 46 ("infant case stories from about line 13690") is this chapter: no voices in it |
| Beckedorf, Tomatis (407) | 13974–14834 | 16 hits; hearing therapy; skipped |
| Wagenknecht & Meier-Gräwe, early help (431) | 14835–15454 | 14860–14910, 15040–15052, 15200–15245 read (T55) |

**VB** (about a sixth bears directly; the book carries the baby work over into adult psychotherapy):

| part | lines | read how |
| --- | --- | --- |
| front matter, contents, Einleitende Worte | 1–165 | **read in full** |
| Kap. I, "Babys erzählen ihre Geschichte", "Die Kraft der Selbstheilung" | 260–293 | **read in full** (T33, T60, V-H03) |
| Kap. II–III (co-regulation, Porges) | 294–531 | skimmed by heading |
| Kap. IV "Physiologie der Bindungsverletzung" | 532–655 | **read in full** (T57–T59, T62, T63) |
| Kap. V–X, XII–XVII | 656–1366, 1439–1662 | skimmed by heading and keyword |
| Kap. XI, case Eva | 1383–1399 | read (T61) |
| Kap. XVIII "Einsatzgebiete", Kap. XIX "Bindungsförderung als gesellschaftlicher Faktor" | 1663–1756 | **read in full** (T25, T55, T56, T64, T65) |
| Literatur, Endnoten | 1779–2515 | consulted for endnotes 135–149 |

**OCR problems** (EEH and KPS). Capital umlauts lost ("Arzten", "Ubergang", "Angsten", "Uberforderungen"); in italic case passages
b/h confusion ("ibrem", "Ebemann", "Rube", "verstebt", "lebensbedroblichen", "Weben" for Wehen) and name errors (in the Petra case
"Fanik" for Janik and "Julia" for Petra); printed page numbers glued to the first word of each page ("65der", "145Eltern"); running
heads inside paragraphs ("68Jedes Baby hat eine Geschichte zu erzählen"); spaced guillemets ("» Welchen", "»natürlichen «").
Quotations were taken only from clean stretches; where a line-break hyphen had to be joined it is marked at the quotation and in
"Verification". "Penthidin" (for pethidine, KPS L2154, L2204) and "HELP-Syndrom" (for HELLP, VB L1683) are spelt so in the extracts and left.

## What the journey can use from this

1. **The practitioner's half of "what a beginning needs".** Note 49 gave the abstract frame (Sills, Lake, Winnicott: holding, the
   womb of spirit, who holds the holder). Harms and his co-authors give the concrete scenes and the people: the midwife's shift that
   ends in the middle of labour (T58); staff staring at a woman's naked body in the last phase (T23); "very matter-of-fact" words
   before an emergency caesarean and a mother utterly alone (T13); a newborn taken to intensive care while the mother lies two hours
   without news (T09, T61); a mother told the day after her caesarean to get up and care for her baby alone, who faints and apologises
   to the staff (T51); hospital staff pressing a drowsy baby to the breast (T38); preterm babies pricked in hands and feet (T15);
   parents of crying babies whom nobody holds (T03, T04, T28). And what helps: a hand on the back, "Ich werde bei dir sein. Du bist nicht
   allein." (T09, T13); "mothering the mother" (T19); a father who keeps her back free (T14, T52); midwives and nurses who make
   emotional first aid routine (T19); a region that pays for it (T56). **30 needs lines (N-H01–N-H30)** are proposed, every one built
   on a located sentence; 22 of them are tied to a stage, in sections where note 49 has none or few (s-1, s-7, s-11, s-12-onset to s-12-caesarean,
   s-13-early).
2. **The parents' side of the crying baby, named plainly.** Every mother and father in an acute crying crisis also had destructive
   fantasies toward the baby (T03); Annelie screamed at her son (T28); mothers reproach themselves (T12) and fall silent when those
   around tire of hearing (T50); they hear "don't make such a fuss, it's over" from all sides (T53). Harms's answer to the guilt question
   fits the owner's frame exactly: seeing that a mother could only have found a way out with support makes her misery understandable
   (T11).
3. **Ten Reflection items**, only where notes 48/49 have nothing or less: s-11 (the "difficult" crying baby and stress before birth),
   s-12-1 (felt utterly alone when the mother's contact broke), s-12-anaesthesia (pethidine: cut off and alone, with a research clause
   from note 28), s-12-instruments (head touch and gaze avoidance), s-12-caesarean (startle at sudden position change), s-13 (quiet as
   protest given up; "My needs will never be met anyway"), s-across (the baby who never nestles in; not being able to let go; parents'
   openness through a child as a resource).
4. **Harms's list of what breaks the thread, by stage** (VB Kap. IV, T57, T58): conception by violence, rejection after discovery,
   failed attempts to end the pregnancy, early bleeding, the families of origin rejecting the parents' relationship, overwhelming
   ultrasound news, a prior lost pregnancy; in birth: labour drugs, fast births, instruments, fundal pressure without communication,
   the loss of the mother's supporters. It strengthens H05, H08–H09, H40–H47, H55–H58, H80–H89 and adds s-1, s-8 and s-11 points.
5. **Society and institutions**, stated by the author himself: a culture of early separation (T27), "jede nur erdenkliche Unterstützung"
   for parents (T27), the economics of early help (T55), South Tyrol's free clinic service (T56), "keine Privatsache … sozialen
   Taubheit" (T64). Proposed closing paragraph built on T29 and T64.
6. **Four voices** (V-H01–V-H04): a woman in Laing's practice pointing to her navel (verbatim, ch. 13); invented lines for N.'s
   implantation (ch. 7, thin) and induced turn (ch. 12), and for Leonie stuck before being pushed out (ch. 12).
7. **Limits to carry into the page**: Harms's own statements that the method is unproven and his caesarean reports are single cases;
   his split between proven prenatal stress and unproven birth harm (T32, T21, T36); Greil against glorifying "natural" birth (T66).

## The finds

Each: plain statement; who; stage; register/warrant; verbatim quotation with extract line, page and section (EEH, KPS) or line,
chapter and section (VB), English gloss ("also" = further located passage); relation to notes 48/49; proposal. T01–T35 are from EEH,
T36–T54 and T66–T68 from KPS, T55–T65 from VB (T16, T21, T22, T24, T25, T33 combine books, marked at each quotation).

**T01** — What a baby needs is simple and has not changed since the Stone Age: to be fed, warmed, held, looked at and touched, by an adult who is loving, available, attuned and at rest in themselves.  
- who: Harms; stage: general; register/warrant: psychological, claimed
- quote: > Genährt-, Gewärmt-, Gehalten-, Angeschaut- und Berührtwerden.  
  — EEH L174, p. 8 (file p. 10), section “Vorwort zur Neuauflage”  
  gloss: Being fed, warmed, held, looked at and touched.
- also: > Alles, was nötig ist, um ein Baby glücklich zu machen, ist ein liebevoller, verfügbarer, einfühlsamer und in sich ruhender erwachsener Mensch.  
  — EEH L180, p. 9 (file p. 11), section “Vorwort zur Neuauflage”  
  gloss: All that is needed to make a baby happy is a loving, available, empathic adult who rests in themselves.
- relation to notes 48/49: strengthens S45/N01 (the same list in concrete, bodily words)
- proposal: needs line, general — proposed needs line(s) N-H01

**T02** — Harms’s core claim: secure attachment needs a body. Parents can attune to a baby only where they stay in touch with their own body and breath (his “Selbstanbindung”, self-connection); this is what helpers should support first, before advice.  
- who: Harms; stage: general; register/warrant: psychological, claimed
- quote: > Die wichtigste Botschaft der EEH lautet somit: Aufbau von Bindungssicherheit braucht einen Körper.  
  — EEH L225, p. 10 (file p. 12), section “Vorwort zur Neuauflage” (line-break hyphen joined)  
  gloss: The most important message of EEH is therefore: building secure attachment needs a body.
- also: > Selbstanbindung verstehen wir als einen inneren Dialog mit dem beständigen Fluss unserer Organ- und Körperempfindungen  
  — EEH L3519, p. 121 (file p. 123), section “Von der Bauchatmung zur Selbstanbindung”  
  gloss: We understand self-connection as an inner dialogue with the constant flow of our organ and body sensations
- also: > Um den Anderen zu spüren, musst du dich selbst spüren!  
  — EEH L3514, p. 121 (file p. 123), section “Von der Bauchatmung zur Selbstanbindung”  
  gloss: To feel the other, you have to feel yourself!
- relation to notes 48/49: new (notes 48/49 have no bodily account of the carer’s side)
- proposal: needs line, general — proposed needs line(s) N-H02

**T03** — Every mother and every father he accompanied through an acute crying crisis also had destructive fantasies toward the baby at its worst. Helplessness, failure, disappointment and rage are always there.  
- who: Harms; stage: s-13 (the first weeks; crying baby); register/warrant: psychological, claimed
- quote: > In all den Jahren der Krisenbegleitung von Eltern und ihren schreienden Babys gab es nicht eine Mutter und einen Vater, die in den zugespitzten Phasen der Krise nicht auch destruktive Phantasien gegenüber dem Baby erlebt haben.  
  — EEH L921, p. 35 (file p. 37), section “Krisensymptomatik der Eltern”  
  gloss: In all the years of crisis work with parents and their crying babies there was not one mother and not one father who did not also have destructive fantasies toward the baby in the most acute phases of the crisis.
- also: > Hilflosigkeit, Ohnmacht und Verzweiflung sind deshalb bei exzessiven Schreibaby-Syndromen immer anzutreffen.  
  — EEH L912, p. 35 (file p. 37), section “Krisensymptomatik der Eltern”  
  gloss: Helplessness, powerlessness and despair are therefore always found with excessive crying.
- relation to notes 48/49: new
- proposal: needs line, s-13 — proposed needs line(s) N-H23

**T04** — Parents of a baby who cries for hours watch it day and night, hold their breath, feel a band round the chest, and forget they have a body at all.  
- who: Harms; stage: s-13 (crying baby); register/warrant: psychological, claimed
- quote: > Viele Mütter beschreiben die Körperempfindung, als hätten sie einen Metallreifen um die Brust oder ein Gefühl der Enge in der Herzgegend.  
  — EEH L931, p. 35 (file p. 37), section “Krisensymptomatik der Eltern”  
  gloss: Many mothers describe the bodily sensation as if they had a metal hoop round the chest, or a feeling of tightness around the heart.
- also: > Welchen Körper meinen Sie?  
  — EEH L965, p. 36 (file p. 38), section “Krisensymptomatik der Eltern”  
  gloss: Which body do you mean?
- relation to notes 48/49: new
- proposal: context for N-H23; nothing separate to carry

**T05** — Where the regulation between parents and baby breaks down, the sources differ: couple conflict, lack of support in the family, money worries, the parents’ own insecure start. A stable partnership and a good network carry even a hard-to-soothe baby.  
- who: Harms; stage: general; register/warrant: psychological, claimed
- quote: > So kann die Regulationsstörung der erwachsenen Bezugspersonen durch Paarkonflikte, mangelnde Unterstützung im familiären Umfeld, aber ebenso durch den Druck anhaltender finanzieller Notlagen hervorgerufen werden.  
  — EEH L1805, p. 66 (file p. 68), section “Ursachen der nachgeburtlichen Krise” (line-break hyphen joined)  
  gloss: The disturbed regulation of the adult carers can be caused by couple conflict, lack of support in the family, but also by the pressure of lasting financial hardship.
- also: > Verfügen die Eltern über eine stabile Paarbeziehung, ein gutes soziales Netzwerk und hinreichende Fähigkeit der Selbstwahrnehmung und Einfühlung, kann auch ein Baby mit einem »schwierigen Temperament« gut aufgefangen und begleitet werden.  
  — EEH L1820, p. 66 (file p. 68), section “Ursachen der nachgeburtlichen Krise”  
  gloss: If the parents have a stable partnership, a good social network and enough capacity for self-perception and empathy, even a baby with a “difficult temperament” can be caught and accompanied well.
- relation to notes 48/49: strengthens S40, S41, S50 (Harms names concrete conditions: partnership, network, money)
- proposal: needs line, general — proposed needs line(s) N-H03

**T06** — A baby whose cries are always quieted by feeding, rocking or a dummy may, Harms writes, stop crying altogether and ask for the dummy itself: it has had to change itself because it was not understood. He reads this quiet as protest given up, not contentment.  
- who: Harms; stage: s-13 (baby’s behaviour); register/warrant: psychological, claimed
- quote: > Werden die Botschaften des Säuglings nicht verstanden, ist es gezwungen sich selbst zu verändern und die Konflikte auf eine tiefere Schicht seines Körpers zu verdrängen.  
  — EEH L1926, p. 69 (file p. 71), section “Kompensationen der frühen Bindungsstörung”  
  gloss: If the infant’s messages are not understood, it is forced to change itself and to push the conflicts down into a deeper layer of its body.
- also: > Der Protest des Kindes verhallt ungehört und die Folge ist, dass es verstummt und still wird.  
  — VB L1747, Kapitel XIX Bindungsförderung als gesellschaftlicher Faktor – abschließende Gedanken, section “Wurzeln der Demokratiefähigkeit”  
  gloss: The child’s protest fades unheard, and the result is that it falls silent and goes quiet.
- relation to notes 48/49: strengthens S25 (shock taken for contentment), S26, S28 and H99
- proposal: Reflection item, s-13 (behaviour) — proposed Reflection item in s-13

**T07** — Harms is for carrying, breastfeeding on demand and body contact. His warning is against using them only to stop a baby’s crying.  
- who: Harms; stage: general (limit); register/warrant: psychological, claimed
- quote: > Ich unterstütze aktiv das Tragen der Säuglinge, ich setze mich für das Stillen der Säuglinge nach Bedarf ein  
  — EEH L1932, p. 70 (file p. 72), section “Kompensationen der frühen Bindungsstörung”  
  gloss: I actively support carrying infants; I stand up for breastfeeding on demand
- relation to notes 48/49: limit to T06
- proposal: nothing to carry (keeps T06 from reading as advice against carrying)

**T08** — A baby who was separated from its mother for weeks in hospital may want to cry out that grief later; rocking it quiet each time takes that away.  
- who: Harms; stage: s-13-early; register/warrant: psychological, claimed
- quote: > Dort, wo es seinen Kummer über die wochenlange Trennung von seiner Mutter durch den erlebten Klinikaufenthalt herausschreien möchte, wird es durch äußere Stimulation des Schaukelns ruhig gestellt.  
  — EEH L1918, p. 69 (file p. 71), section “Kompensationen der frühen Bindungsstörung”  
  gloss: Where it wants to cry out its grief over weeks of separation from its mother during the hospital stay, it is quietened by the outer stimulation of rocking.
- relation to notes 48/49: new for s-13-early (cf. H104, H105)
- proposal: needs line, s-13-early — needs line kept in this note, not among the 30 proposed

**T09** — Ellen, after twenty hours of labour, lay alone for two hours while her husband and the doctors were gone with the baby; then she was told it was in danger and had been moved to intensive care. She went numb. In therapy she saw how much she had needed someone with her.  
- who: Harms (case Ellen); stage: s-13 / s-13-early; register/warrant: psychological, reported (case)
- quote: > Sie spürt, wie sehr sie diesen Trost und diesen Beistand gebraucht hätte, wie endlos und schrecklich das Warten auf ihr verschwundenes Neugeborenes war.  
  — EEH L6371, p. 212 (file p. 214), section “Die Installation des inneren Helfers” (line-break hyphen joined)  
  gloss: She feels how much she would have needed this comfort and this support, how endless and terrible the waiting for her vanished newborn was.
- also: > Ich werde bei dir sein. Du bist nicht allein.  
  — EEH L6368, p. 212 (file p. 214), section “Die Installation des inneren Helfers”  
  gloss: I will be with you. You are not alone. (the message of the helper she imagines)
- also: > Ich war wie in Watte eingehüllt, verschwunden in eine ferne Welt  
  — EEH L2470, p. 88 (file p. 90), section “Zwischen Trauma und Bindung” (line-break hyphen joined)  
  gloss: I was as if wrapped in cotton wool, vanished into a distant world
- relation to notes 48/49: new
- proposal: needs line, s-13 — proposed needs line(s) N-H24

**T10** — A mother left alone in her birth may, when her baby cries, leave herself alone in the same way. Harms’s help is to give her now the support she lacked then.  
- who: Harms; stage: s-12 (general) / s-13; register/warrant: psychological, claimed
- quote: > Indem die jeweilige Mutter erkennt, dass sie sich heute in den ohnmächtigen Schreiphasen des Säuglings genauso alleine lässt, wie dies unter der Geburt mit ihr geschehen ist  
  — EEH L6447, p. 214 (file p. 216), section “Die Installation des inneren Helfers”  
  gloss: As the mother recognises that today, in the infant’s helpless crying phases, she leaves herself alone just as was done to her during the birth
- relation to notes 48/49: new
- proposal: needs line, s-12-1 — needs line kept in this note, not among the 30 proposed

**T11** — Against the objection that looking at a birth loads the mother with guilt: seeing that she could only have found a way out with support makes her misery understandable.  
- who: Harms; stage: general (frame); register/warrant: psychological, claimed
- quote: > durch die Anerkennung, dass sie nur auf der Basis bestimmter Unterstützungsangebote einen Ausweg aus dem Dilemma hätten finden können, wird plötzlich das erlebte Elend fassbar und erklärbar.  
  — EEH L6430, p. 213 (file p. 215), section “Die Installation des inneren Helfers” (line-break hyphen joined)  
  gloss: through the recognition that they could only have found a way out of the dilemma on the basis of certain offers of support, the misery they lived through suddenly becomes graspable and explicable.
- relation to notes 48/49: new; matches the owner’s frame (note 48)
- proposal: needs line, general — proposed needs line(s) N-H04

**T12** — After an emergency caesarean Conny, herself a midwife, did not see her son for a whole day and feared he would die. In his first days he slept almost all the time and was very peaceful; then he became restless and cried for hours.  
- who: Harms (case Conny and Leon); stage: s-12-caesarean / s-13; register/warrant: psychological, reported (case)
- quote: > Einen ganzen Tag habe es gedauert, bis sie ihren Sohn das erste Mal in den Armen hielt.  
  — EEH L3429, p. 118 (file p. 120), section “Atmung als Frühwarnsystem”  
  gloss: It took a whole day until she held her son in her arms for the first time.
- also: > In den ersten Tagen habe er beinahe nur geschlafen und insgesamt sei er sehr friedlich gewesen.  
  — EEH L3431, p. 118 (file p. 120), section “Atmung als Frühwarnsystem” (line-break hyphen joined)  
  gloss: In the first days he slept almost all the time and on the whole was very peaceful.
- also: > Sie machte sich enorme Vorwürfe, dass sie in der Klinik ihrem Sohn keinen Beistand hatte geben können  
  — EEH L3437, p. 118 (file p. 120), section “Atmung als Frühwarnsystem”  
  gloss: She reproached herself enormously that she had not been able to give her son support in the clinic
- relation to notes 48/49: strengthens S25/N16 (a quiet newborn after shock)
- proposal: needs line, s-12-caesarean; also-line to N16 — proposed needs line(s) N-H21

**T13** — Petra was told “very matter-of-factly” that her son had to be fetched at once; she read the danger in running nurses and grave faces and felt utterly alone. Months later the same tightness came back whenever he cried. A hand on her back now reminded her she was not alone.  
- who: Harms (case Petra); stage: s-12-caesarean; register/warrant: psychological, reported (case)
- quote: > Sie sagten es sehr sachlich, aber ich sah an den hektisch herum rennenden Schwestern und dem ernsten Gesichtern der Ärzte, dass es nicht gut um ihn stand.  
  — EEH L4513, p. 152 (file p. 154), section “Körperberührung und Nabelschnur-Verbindung”  
  gloss: They said it very matter-of-factly, but I saw from the nurses rushing about and the grave faces of the doctors that things were not good with him.
- also: > Es geht mir gut, wenn ich die Hand in meinem Rücken spüre. Sie erinnert mich daran, dass ich jetzt nicht alleine bin.  
  — EEH L4503, p. 152 (file p. 154), section “Körperberührung und Nabelschnur-Verbindung”  
  gloss: I am all right when I feel the hand on my back. It reminds me that I am not alone now.
- relation to notes 48/49: new
- proposal: needs line, s-12-caesarean — proposed needs line(s) N-H20

**T14** — Babies live slowly. A parent coming home from work should not have the baby pressed into their arms at the door; Harms advises about an hour of transition in which the other keeps their back free.  
- who: Harms; stage: s-13 (first weeks); register/warrant: psychological, claimed
- quote: > Wer die Sprache der Babys sprechen möchte, muss langsam werden!  
  — EEH L3892, p. 133 (file p. 135), section “Wege zur Langsamkeit”  
  gloss: Whoever wants to speak the language of babies has to become slow!
- also: > Aus diesem Grunde raten wir Eltern in den Beratungen, eine Art Pufferzone einzurichten, in denen sich die Väter oder Mütter nach ihrer Rückkehr aus der schnelllebigen Arbeitswelt sukzessive an den langsameren Rhythmus der Babys anpassen können.  
  — EEH L3971, p. 135 (file p. 137), section “Wege zur Langsamkeit” (line-break hyphen joined)  
  gloss: For this reason we advise parents to set up a kind of buffer zone in which fathers or mothers, on returning from the fast world of work, can gradually adjust to the slower rhythm of the babies.
- relation to notes 48/49: new
- proposal: needs line, s-13 — needs line kept in this note, not among the 30 proposed

**T15** — Babies born early or operated on soon after birth often cannot bear touch at the hands and feet, where blood was taken. Harms asks the baby where it wants to be touched first; babies answer by offering a foot or turning a side.  
- who: Harms; stage: s-13-early; register/warrant: psychological, claimed
- quote: > Bei diesen Kindern waren auch die Füße und Hände neuralgische Punkte, da sie hier häufig zum Zwecke von Blutentnahmen gestochen wurden.  
  — EEH L4422, p. 150 (file p. 152), section “Prinzip der Sicherheitsstation”  
  gloss: In these children the feet and hands were also sore points, because they had often been pricked there to take blood.
- also: > Ja, in der Tat, ich frage die Babys.  
  — EEH L4428, p. 150 (file p. 152), section “Prinzip der Sicherheitsstation”  
  gloss: Yes, indeed, I ask the babies.
- relation to notes 48/49: new (cf. H104–H106)
- proposal: needs line, s-13-early — proposed needs line(s) N-H29

**T16** — Parents of a baby born early go through repeated separations, operations and constant fear for its life, sometimes for months. They may withdraw even from touch. A partner’s holding can open it again, and fathers say they feel useful again.  
- who: Harms; stage: s-13-early; register/warrant: psychological, claimed
- quote: > Mehrfache Trennungen der Eltern von ihren Neugeborenen, beinahe ununterbrochene Auseinandersetzung mit den Gefahren von operativen und schmerzhaften Eingriffen für das Kind, sowie die ständige Angst um Leben und Gesundheit  
  — EEH L5223, p. 176 (file p. 178), section “Drei Säulen der Emotionellen Ersten Hilfe”  
  gloss: Repeated separations of the parents from their newborns, almost uninterrupted confrontation with the dangers of operations and painful procedures for the child, and the constant fear for its life and health
- also: > So teilen viele Väter mit, dass sie, nach langen Phasen der Handlungsunfähigkeit, wieder das Gefühl haben, wirksam sein zu können und gebraucht zu sein.  
  — KPS L5620, p. 166 (file p. 168), Harms, Emotionelle Erste Hilfe  
  gloss: Many fathers say that after long phases of being unable to act they again feel they can be effective and are needed.
- relation to notes 48/49: new
- proposal: needs line, s-13-early — proposed needs line(s) N-H30

**T17** — Pregnancy is for many women a raw, thin-skinned time in which old griefs rise. Harms wants the father included from the start in learning to notice stress in the body; women who learn it rest more and ask for support sooner.  
- who: Harms; stage: s-11; register/warrant: psychological, claimed
- quote: > So erleben viele werdende Mütter die Schwangerschaft als einen überaus verletzlichen und dünnhäutigen Zustand.  
  — EEH L7070, p. 235 (file p. 237), section “Weitere Einsatzbereiche: EEH in der Schwangerschaft”  
  gloss: Many expectant mothers experience pregnancy as an extremely vulnerable, thin-skinned state.
- also: > In diesem Fall ist es optimal, wenn der werdende Vater in diesen Prozess der Schulung der körperlichen und emotionalen Feinfühligkeit von Beginn an mit einbezogen wird.  
  — EEH L5133, p. 173 (file p. 175), section “Drei Säulen der Emotionellen Ersten Hilfe”  
  gloss: In this case it is best if the expectant father is included from the start in this training of bodily and emotional sensitivity.
- also: > sich öfter Ruhephasen gönnen und sich Unterstützung organisieren, wenn ihnen eine Belastung als zu groß erscheint.  
  — EEH L7100, p. 236 (file p. 238), section “Weitere Einsatzbereiche: EEH in der Schwangerschaft”  
  gloss: allow themselves rest more often and organise support when a burden seems too great.
- relation to notes 48/49: strengthens S42, S43
- proposal: needs line, s-11 — proposed needs line(s) N-H11

**T18** — Chronic stress in pregnancy, whether from the mother’s own early deprivation, violence, poverty or the sudden loss of a partner, reaches the child; Harms holds that much of what is called a “difficult temperament” in babies who cry a lot comes from stress before birth rather than inheritance.  
- who: Harms; stage: s-11; register/warrant: psychological, claimed
- quote: > chronischer Stress von Schwangeren - und hierbei spielt es keine Rolle, ob diese Belastungen durch frühkindliche Mangelerfahrungen, gewaltvolle Übergriffe, finanzielle Notlagen oder den plötzlichen Verlust eines Beziehungspartners hervorgerufen sind  
  — EEH L7050, p. 235 (file p. 237), section “Weitere Einsatzbereiche: EEH in der Schwangerschaft”  
  gloss: chronic stress in pregnant women – and it makes no difference whether these burdens are caused by early childhood deprivation, violent assaults, financial hardship or the sudden loss of a partner
- also: > Vieles spricht mittlerweile dafür, dass das, was bisher als »schwieriges Temperament« oder »konstitutionelle Anlage« bei so genannten Schreibabys bezeichnet wurde, weniger das Ergebnis erblicher Anlagen, als vielmehr das Resultat von stressreichen Lebensbedingungen des Ungeborenen vor der Geburt ist.  
  — EEH L7055, p. 235 (file p. 237), section “Weitere Einsatzbereiche: EEH in der Schwangerschaft”  
  gloss: Much now suggests that what has been called a “difficult temperament” or “constitutional disposition” in so-called crying babies is less the result of inherited dispositions than of stressful living conditions of the unborn child before birth.
- relation to notes 48/49: strengthens H51, S09–S12 (Harms adds the crying baby); note 15 withheld the second sentence as hurtful, under the owner’s frame it can be said with its research standing
- proposal: needs line, s-11; Reflection item, s-11 (behaviour) — proposed needs line(s) N-H12; proposed Reflection item in s-11

**T19** — The first days after birth bring great distress to many mothers and fathers, even when the “baby blues” pass. Midwives and children’s nurses on the ward should offer emotional first aid as part of routine care: “mothering the mother”, not exploring stress.  
- who: Harms; stage: s-13; register/warrant: psychological, claimed
- quote: > ändert dies nichts an der Heftigkeit der emotionalen Not, welche junge Mütter und auch Väter in diesen ersten Stunden  
  — EEH L7111, p. 236 (file p. 238), section “Emotionelle Erste Hilfe im klinischen Wochenbett”  
  gloss: this changes nothing about the intensity of the emotional distress that young mothers and fathers too experience in these first hours
- also: > Deshalb hat sich speziell für die Begleitung des Wochenbetts in der Klinik als sinnvoll erwiesen, wenn die beratenden Angebote der Emotionellen Ersten Hilfe ganz selbstverständlich von den zuständigen Hebammen und Kinderkrankenschwestern in die Pflegeroutine integriert werden.  
  — EEH L7120, p. 237 (file p. 239), section “Emotionelle Erste Hilfe im klinischen Wochenbett”  
  gloss: For accompanying the lying-in period in hospital it has therefore proved worthwhile for the midwives and children’s nurses in charge to build the counselling of Emotional First Aid into routine care as a matter of course.
- also: > Die Mutter erhält jene achtsame Zuwendung, die sie auch im Kontakt mit dem Säugling entwickeln und aufbauen soll.  
  — EEH L5720, p. 191 (file p. 193), section “Rebonding-Halteprozess: Die Phasen des lösenden Babyweinens”  
  gloss: The mother receives the attentive care that she is to develop and build up in contact with the infant.
- relation to notes 48/49: new (institutional side); strengthens S42, S50
- proposal: needs line, s-13; needs line, general — proposed needs line(s) N-H05, N-H25

**T20** — Many breastfeeding problems come from a chain of insecurity, tension and lost contact; information and latching technique are not enough while the mother is in stress. Help first lets her come back to her breath and body.  
- who: Harms; stage: s-13 (feeding); register/warrant: psychological, claimed
- quote: > Viele Stillprobleme sind Folge einer negativen Verkettung von anhaltender Verunsicherung, körperlicher Anspannung und daraus resultierendem Kontaktverlust der Mutter zum Kind.  
  — EEH L7149, p. 238 (file p. 240), section “Emotionelle Erste Hilfe in der Stillförderung” (line-break hyphen joined)  
  gloss: Many breastfeeding problems are the result of a negative chain of lasting insecurity, bodily tension and the resulting loss of contact between mother and child.
- relation to notes 48/49: new
- proposal: needs line, s-13 — needs line kept in this note, not among the 30 proposed

**T21** — Harms holds that a caesarean is not the easy stroll it is sold as; babies born by caesarean (often without labour having woken them, he writes) are said to startle strongly later at any sudden change of position, such as being lifted from the changing table. He calls his caesarean reports single cases not to be generalised.  
- who: Harms; stage: s-12-caesarean; register/warrant: psychological, claimed
- quote: > Immer mehr Hinweise verdichten sich, dass die Kaiserschnitt-Entbindung weder für die Säuglinge noch die Mütter der einfache und lockere Spaziergang ist, wie es immer wieder propagiert wird.  
  — EEH L7220, p. 240 (file p. 242), section “Bindungsförderung nach Kaiserschnitt-Geburten”  
  gloss: More and more indications are accumulating that caesarean delivery is not the easy, relaxed stroll for either infants or mothers that it is again and again made out to be.
- also: > Auch in der späteren Säuglingszeit reicht bei diesen Kindern häufig eine plötzliche Lageveränderung, wie das Hochnehmen vom Wickeltisch, um einen starken Schreckreflex und eine enorme Aufregung in diesen Babys auszulösen.  
  — EEH L7236, p. 240 (file p. 242), section “Bindungsförderung nach Kaiserschnitt-Geburten” (line-break hyphen joined)  
  gloss: Even later in infancy a sudden change of position, such as being lifted from the changing table, is often enough to set off a strong startle reflex and enormous agitation in these babies.
- also: > Momentan handelt es sich hier lediglich um beeindruckende Einzelfallberichte, die sich gut mit dem derzeitigen Kenntnisstand der Bonding-Forschung verbinden, jedoch noch nicht verallgemeinert werden sollten, bevor nicht ein fundierter Nachweis vorhanden ist.  
  — EEH L7291, p. 242 (file p. 244), section “Bindungsförderung nach Kaiserschnitt-Geburten” (line-break hyphen joined)  
  gloss: At present these are merely impressive single-case reports which fit well with current bonding research but should not yet be generalised before there is sound proof.
- relation to notes 48/49: new for babies; cf. H83 (anaesthesia: thrown by anything sudden), H90–H94; Käppeli in note 15
- proposal: Reflection item, s-12-caesarean (behaviour) — proposed Reflection item in s-12-caesarean

**T22** — What a caesarean needs, from his clinic reports: both parents prepared and kept in touch with themselves in the theatre; a companion for the father and baby while the mother’s wound is closed; in the first hour, baby on the mother’s belly.  
- who: Harms; stage: s-12-caesarean; register/warrant: psychological, claimed
- quote: > Zweitens, die primäre Bondingbegleitung der Väter in der unmittelbaren Zeit nach der Geburt des Kindes, in der die medizinische Wundversorgung der Mütter noch im Vordergrund steht.  
  — EEH L7266, p. 241 (file p. 243), section “Bindungsförderung nach Kaiserschnitt-Geburten”  
  gloss: Second, primary bonding support for the fathers in the time right after the birth, while the medical care of the mothers’ wound is still in the foreground.
- also: > Beim Kaiserschnitt geht es um die Begrüßung eines neuen Menschen, nicht um eine Operation  
  — KPS L3678, p. 111 (file p. 113), Käppeli, Die Kaiserschnittgeburt (line-break hyphen joined)  
  gloss: A caesarean is about welcoming a new human being, not about an operation (Jane English, as quoted and translated by Käppeli)
- relation to notes 48/49: new
- proposal: needs line, s-12-caesarean — needs line kept in this note, not among the 30 proposed

**T23** — A mother could no longer open in the last phase of birth when she suddenly realised that all the doctors, midwives and nurses were looking at her naked body; she closed, and the force to push left her.  
- who: Harms (case Felix); stage: s-12-4; register/warrant: psychological, reported (case)
- quote: > dass sie sich in der abschließenden Phase der Geburt nicht mehr habe öffnen können, als ihr plötzlich bewusst geworden sei, dass alle Ärzte, Hebammen und Krankenschwestern ihr auf den nackten Körper geschaut hätten.  
  — EEH L6476, p. 215 (file p. 217), section “Trauma-Erkundungen und die Antworten des Babys”  
  gloss: that in the final phase of the birth she had no longer been able to open when she suddenly became aware that all the doctors, midwives and nurses had been looking at her naked body.
- relation to notes 48/49: new
- proposal: needs line, s-12-4 — proposed needs line(s) N-H18

**T24** — After a birth with fundal pressure and vacuum, or other heavy force on the head, a baby may pull away and break eye contact as soon as hands come near its head. Parents can learn to respect the refusal and come to the head slowly.  
- who: Harms; stage: s-12-instruments; register/warrant: psychological, claimed
- quote: > So können selbst sanfte Berührungen der Schädelpartie bei Säuglingen nach extremen Geburtsbelastungen (z.B. Saugglockengeburt) einen deutlichen körperlichen Rückzug und eine damit einhergehende Blickvermeidung auslösen.  
  — KPS L5812, p. 172 (file p. 174), Harms, Emotionelle Erste Hilfe (line-break hyphen joined)  
  gloss: Even gentle touches of the skull can, in infants after extreme birth strain (e.g. vacuum birth), set off a clear bodily withdrawal and an accompanying avoidance of gaze.
- also: > Sie verstehen, dass das Baby sich vor weiteren schmerzhaften Berührungen in diesem Bereich seines Körpers fürchtet.  
  — EEH L6838, p. 227 (file p. 229), section “Bindung durch Berührung”  
  gloss: They understand that the baby is afraid of further painful touches in this area of its body.
- relation to notes 48/49: strengthens H85, H88 (for babies)
- proposal: Reflection item, s-12-instruments (body); needs line, s-12-instruments — proposed needs line(s) N-H19; proposed Reflection item in s-12-instruments

**T25** — A crying baby needs an adult who rests in themselves and stays with it at its worst; the greatest danger is that the adult breaks contact exactly then. Crying is a baby’s first say: be with me, calm me, hold me, warm me, speak to me, feed me.  
- who: Harms; stage: s-13 (crying); register/warrant: psychological, claimed
- quote: > Das Kind benötigt einen Erwachsenen, der in sich ruht, der in Verbindung mit seinem Körper bleibt  
  — EEH L6911, p. 229 (file p. 231), section “Heilsame Regressionen in der Babytherapie”  
  gloss: The child needs an adult who rests in themselves, who stays connected with their body
- also: > Sei bei mir! Beruhige mich! Halte mich! Wärme mich! Sprich mit mir! Nähre mich!  
  — VB L1741, Kapitel XIX Bindungsförderung als gesellschaftlicher Faktor – abschließende Gedanken, section “Wurzeln der Demokratiefähigkeit”  
  gloss: Be with me! Calm me! Hold me! Warm me! Speak to me! Feed me!
- also: > Wenn wir Babys versagen, sich mitzuteilen, bedeutet das, dass wir ihnen das Recht auf freie Meinungsäußerung nehmen.  
  — VB L1747, Kapitel XIX Bindungsförderung als gesellschaftlicher Faktor – abschließende Gedanken, section “Wurzeln der Demokratiefähigkeit”  
  gloss: If we deny babies the chance to express themselves, we take away their right to free expression.
- relation to notes 48/49: strengthens S26/N15
- proposal: needs line, s-13 — proposed needs line(s) N-H26

**T26** — Helpers in this work meet existential fear and the pain after overwhelming births; Harms asks that they have worked through their own birth and pregnancy patterns, and that they not try to be perfect.  
- who: Harms; stage: general (helpers); register/warrant: psychological, claimed
- quote: > Aus diesem Grunde bin ich auch der Ansicht, dass angehende Eltern-Baby-Therapeuten eine Kenntnis ihrer eigenen Geburts- und Schwangerschaftsmuster benötigen, um sich besser in die Ängste und Nöte von Babys einfühlen zu können.  
  — EEH L6966, p. 231 (file p. 233), section “Die Rolle des Helfers in der EEH”  
  gloss: For this reason I also hold that prospective parent–baby therapists need knowledge of their own birth and pregnancy patterns in order to empathise better with the fears and needs of babies.
- also: > Versuchen Sie nicht perfekt zu sein!  
  — EEH L7009, p. 233 (file p. 235), section “Die Rolle des Helfers in der EEH”  
  gloss: Do not try to be perfect!
- relation to notes 48/49: strengthens S53
- proposal: needs line, general — needs line kept in this note, not among the 30 proposed

**T27** — In a culture where early separation of babies from parents has been the rule for centuries, most adults meet their own unwept tears through their children. Parents need every possible support, economic, social, emotional and practical, and forums where they can speak of the rage and helplessness a crying child brings.  
- who: Harms; stage: general (society); register/warrant: psychological, claimed
- quote: > in einer Kultur, in der seit vielen Jahrhunderten die verfrühte Trennung von Säuglingen und ihren Eltern der Normalfall war (und ist)  
  — EEH L7426, p. 246 (file p. 248), section “Fazit”  
  gloss: in a culture in which, for many centuries, the premature separation of infants from their parents was (and is) the norm
- also: > Um diesen Schritt zu gehen, benötigen Eltern jede nur erdenkliche Unterstützung in unserer Gesellschaft. Dabei sind ökonomische, soziale, emotionale und informelle Aspekte der Unterstützung gleichermaßen gefragt.  
  — EEH L7444, p. 247 (file p. 249), section “Fazit” (line-break hyphen joined)  
  gloss: To take this step parents need every conceivable support in our society. Economic, social, emotional and informational aspects of support are equally called for.
- also: > benötigen wir neue gesellschaftliche Netzwerke und Foren für Eltern.  
  — EEH L7434, p. 246 (file p. 248), section “Fazit”  
  gloss: we need new social networks and forums for parents.
- relation to notes 48/49: strengthens S41, S51, S54
- proposal: needs line, general — proposed needs line(s) N-H06

**T28** — A baby’s crying can wake a parent’s own unwept tears. Annelie screamed at her six-week-old son because his cries had become the cries of her drunken father; once she knew it, and knew what she had needed as a child, she could hold him.  
- who: Harms (case Annelie); stage: s-13 (crying); register/warrant: psychological, reported (case)
- quote: > Durch die Schreie des Kindes werden die Eltern unbewusst an ihre »nicht geweinten Tränen« und die verletzenden Seiten ihrer eigenen Bindungsbiografie erinnert.  
  — EEH L295, p. 12 (file p. 14), section “Vorwort zur Neuauflage”  
  gloss: Through the child’s cries the parents are unconsciously reminded of their “unwept tears” and of the hurtful sides of their own attachment history.
- also: > Ich habe versucht, ihn anzusprechen, habe ihn angeschrien, weil ich einfach nur wollte, dass er aufhört, mich so anzuschreien.  
  — EEH L6569, p. 218 (file p. 220), section “Gespenster im Kinderzimmer”  
  gloss: I tried to talk to him, I screamed at him, because I just wanted him to stop screaming at me like that.
- also: > Es sind die Schreie meines Vaters, der nach seinen Kneipenbesuchen nach Hause kam und die gesamte Familie terrorisierte.  
  — EEH L6607, p. 220 (file p. 222), section “Gespenster im Kinderzimmer”  
  gloss: They are the screams of my father, who came home after his pub visits and terrorised the whole family.
- relation to notes 48/49: strengthens S50, S51 (a parent’s own history in the present)
- proposal: needs line, general — needs line kept in this note, not among the 30 proposed

**T29** — Harms writes that all of us know something of not being welcome, of the overwhelming pain of a birth, or of being alone in the sterile rooms of a newborn ward.  
- who: Harms; stage: s-across (resource); register/warrant: psychological, claimed
- quote: > Wir alle wissen aus unseren eigenen Biografien etwas von dem Nicht-Willkommen-Sein, dem überwältigenden Schmerz einer Geburt oder dem Alleinsein in den sterilen Räumen einer Säuglingsstation.  
  — EEH L404, p. 16 (file p. 18), section “Vorwort zur Neuauflage”  
  gloss: All of us know from our own lives something of not being welcome, of the overwhelming pain of a birth, or of being alone in the sterile rooms of a newborn ward.
- relation to notes 48/49: new
- proposal: closing paragraph (part)

**T30** — Harms reads a baby’s crying not only as a signal of present need but also as a body-memory of overwhelming pregnancy, birth and early days; it can be lived through again only if the parents are emotionally present this time.  
- who: Harms; stage: s-13 (therapist’s reading); register/warrant: psychological, claimed
- quote: > Es ist zugleich auch ein körperliches Erinnern des Babys, in dem die im Zellgedächtnis gespeicherten überwältigenden Erfahrungen aus der Zeit der Schwangerschaft, Geburt und ersten Lebenszeit ausgedrückt mitgeteilt werden.  
  — EEH L346, p. 14 (file p. 16), section “Vorwort zur Neuauflage” (line-break hyphen joined)  
  gloss: It is at the same time a bodily remembering by the baby in which the overwhelming experiences of pregnancy, birth and early life stored in cell memory are expressed and communicated.
- also: > dass die Eltern der Babys dieses Mal emotional verfügbar, anwesend und beziehungsfähig sind.  
  — EEH L354, p. 14 (file p. 16), section “Vorwort zur Neuauflage”  
  gloss: that this time the babies’ parents are emotionally available, present and able to relate.
- relation to notes 48/49: same reading as Appleton and Terry (memory crying); a therapist’s reading, not a finding
- proposal: nothing to carry as a pattern; the condition goes into N-H26

**T31** — Safety first: in his crying clinics the actual work begins only after the risk of a mother’s suicide and any danger to the child have been ruled out, with paediatricians and clinics involved.  
- who: Harms; stage: general (institutions); register/warrant: psychological, claimed
- quote: > Erst wenn die Gefahr einer mütterlichen Selbstmordgefährdung oder eine Gefahr für das Kindeswohl ausgeschlossen wurde, beginnt die eigentliche Krisenarbeit in der Schreiambulanz.  
  — EEH L5193, p. 175 (file p. 177), section “Drei Säulen der Emotionellen Ersten Hilfe”  
  gloss: Only when the danger of maternal suicide or a danger to the child’s welfare has been ruled out does the actual crisis work in the crying clinic begin.
- relation to notes 48/49: new
- proposal: needs line, s-13 — needs line kept in this note, not among the 30 proposed

**T32** — Harms states the weakness of his model himself: there is no empirical proof that it works; and he cannot say why some babies need to cry out what happened while others settle once their parents are calmer.  
- who: Harms; stage: general (limit); register/warrant: psychological, claimed
- quote: > Der große Schwachpunkt des Arbeitsmodells liegt momentan in dem Mangel eines empirischen Nachweises für die Wirksamkeit des Ansatzes.  
  — EEH L7466, p. 247 (file p. 249), section “Fazit”  
  gloss: The great weak point of the model is currently the lack of empirical proof that the approach works.
- also: > Bis heute gibt es keine befriedigende Antwort auf diese Frage.  
  — EEH L6939, p. 230 (file p. 232), section “Heilsame Regressionen in der Babytherapie”  
  gloss: To this day there is no satisfactory answer to this question.
- relation to notes 48/49: limit
- proposal: nothing to carry; stated under "Disagreements and limits"

**T33** — Unlike most prenatal baby therapies, Emotional First Aid does not see healing in regression, repetition and working through; the aim is the present bond between parents and baby.  
- who: Harms; stage: general (difference); register/warrant: psychological, claimed
- quote: > Anders als in vielen prä- und perinatalen Ansätzen der Säuglingstherapie sieht die EEH das Heilsame nicht in einer Rückführung, Wiederholung und Durcharbeitung dieser frühen Erfahrungen.  
  — EEH L836, p. 32 (file p. 34), section “Wissenschaftliche Einflüsse der Emotionellen Ersten Hilfe” (line-break hyphen joined)  
  gloss: Unlike many pre- and perinatal approaches to infant therapy, EEH does not see what heals in a regression, repetition and working-through of these early experiences.
- also: > Das Prinzip lautet dabei, dass die Bewahrung der gesicherten Bindung immer Vorrang vor der Bearbeitung der traumatischen Selbstanteile hat.  
  — VB L288, Kapitel I Eltern und Babys als Lehrmeister, section “Die Kraft der Selbstheilung”  
  gloss: The principle is that keeping the bond secure always takes precedence over working on the traumatised parts.
- relation to notes 48/49: differs from Emerson, Terry, Castellino (note 44, 48)
- proposal: nothing to carry; "Disagreements"

**T34** — The accompanied crying is stopped as soon as the mother loses contact with herself; the aim is not hours of crying it out. A stop signal is agreed beforehand.  
- who: Harms; stage: general (practice limit); register/warrant: psychological, claimed
- quote: > In der praktischen Arbeit mit eher ressourcenschwachen Eltern ist es von entscheidender Bedeutung, dass wir die Begleitung des kindlichen Weinens abbrechen, sobald die Selbstanbindung in der Mutter verloren geht.  
  — EEH L5921, p. 197 (file p. 199), section “Selbstanbindung und Schreien”  
  gloss: In practical work with parents who have fewer resources it is crucial that we break off accompanying the child’s crying as soon as the mother loses her self-connection.
- also: > Nicht das Ausweinen und stundenlange Halten ist das Ziel dieses Vorgehens.  
  — EEH L5917, p. 197 (file p. 199), section “Selbstanbindung und Schreien”  
  gloss: Crying it out and hours of holding are not the aim of this approach.
- relation to notes 48/49: limit (not self-help; see note 15 "Practice risk")
- proposal: nothing to carry

**T35** — Annelie Keil, in her foreword: the first moment of being “motherless” at birth is usually short, because in the next moment the embrace of the mother, the parents, perhaps the midwife or the doctor gives back the sense of being accepted and expected.  
- who: Annelie Keil (foreword in Harms 2016); stage: s-12-4 / s-13; register/warrant: psychological, claimed
- quote: > denn im nächsten Augenblick gewinnen wir in der Umarmung durch die Mutter, die Eltern, vielleicht durch die begleitende Hebamme oder den Arzt jene relative Sicherheit zurück, dass wir angenommen sind, erwartet worden sind  
  — EEH L466, p. 19 (file p. 21), section “Geleitwort (Annelie Keil)”  
  gloss: for in the next moment, in the embrace of the mother, the parents, perhaps the attending midwife or the doctor, we regain that relative security of being accepted, of having been expected
- relation to notes 48/49: strengthens H76 (being caught and welcomed)
- proposal: needs line, s-12-4 — needs line kept in this note, not among the 30 proposed

**T36** — Harms’s own statement of the evidence: the harm of chronic stress before birth is now shown; the harm of stress during birth is not, however clear it looks in practice.  
- who: Harms (introduction); stage: general (limit); register/warrant: psychological, claimed
- quote: > Während der wissenschaftliche Nachweis der toxischen Wirkung von chronischem Pränatalstress mittlerweile vorliegt (Evertz, 2014; van den Bergh, 2005), gilt dies noch nicht für die negative Wirkung von perinatalen Belastungen.  
  — KPS L769, p. 29 (file p. 31), Harms, Einleitung / Eltern-Säugling-Körperpsychotherapie (line-break hyphen joined)  
  gloss: While scientific proof of the toxic effect of chronic prenatal stress is now available (Evertz, 2014; van den Bergh, 2005), this is not yet so for the negative effect of perinatal strain.
- relation to notes 48/49: limit; agrees with note 43 on the direction (associations in cohorts), stronger in wording
- proposal: nothing to carry; "Disagreements and limits"

**T37** — In body-psychotherapy sessions, Harms writes, babies show where birth was “too much” and also what support they would have needed to finish it by their own strength; what helps most is that the parents feel safe enough to stay at their side in the hardest moments.  
- who: Harms (introduction); stage: s-12 (therapist’s reading); register/warrant: psychological, claimed
- quote: > aber auch, welche Unterstützung sie benötigt hätten, um den Geburtsprozess aus eigener Kraft zu einem guten Abschluss zu bringen  
  — KPS L5925, p. 175 (file p. 177), Harms, Emotionelle Erste Hilfe  
  gloss: but also what support they would have needed to bring the birth to a good end by their own strength
- also: > dass sich die Eltern im Rahmen der therapeutischen Regressionen ihrer Kinder so sicher erleben, dass sie auch in schwersten Momenten der Kinder an ihrer Seite bleiben können.  
  — KPS L843, p. 31 (file p. 33), Harms, Einleitung / Eltern-Säugling-Körperpsychotherapie  
  gloss: that within their children’s therapeutic regressions the parents feel so safe that they can stay at their side even in the children’s hardest moments.
- relation to notes 48/49: a therapist’s reading (Emerson, Terry lineage)
- proposal: needs line, s-12-2 — needs line kept in this note, not among the 30 proposed

**T38** — In Appleton’s case N., induced and given pethidine, the hospital staff pressed the drowsy newborn to the breast although neither mother nor baby was ready; feeding problems followed.  
- who: Appleton in Harms (ed.); stage: s-13; register/warrant: psychological, claimed
- quote: > Obwohl beide noch nicht zum Stillen bereit waren, versuchte ihn das Krankenhauspersonal dennoch mit Nachdruck anzulegen.  
  — KPS L2160, p. 67 (file p. 69), Appleton, Jedes Baby hat eine Geschichte zu erzählen  
  gloss: Although neither was ready to breastfeed yet, the hospital staff still insistently tried to put him to the breast.
- relation to notes 48/49: strengthens S27/N13, N14 (a case for the same need)
- proposal: needs line, s-13 — needs line kept in this note, not among the 30 proposed

**T39** — Children and adults whose births were induced or sped up are said to react very sensitively when their own pace is overridden; even gentle encouragement can feel like violent manipulation.  
- who: Appleton in Harms (ed.), after Emerson; stage: s-12-onset; register/warrant: psychological, claimed
- quote: > Viele Kinder und Erwachsene, deren Geburten eingeleitet oder beschleunigt wurden, reagieren sehr sensibel darauf, wenn ihr eigenes Tempo übergangen wird.  
  — KPS L2183, p. 67 (file p. 69), Appleton, Jedes Baby hat eine Geschichte zu erzählen  
  gloss: Many children and adults whose births were induced or accelerated react very sensitively when their own pace is overridden.
- also: > Sie empfinden dann vielleicht selbst eine sanfte Ermutigung als gewalttätige Manipulation (Emerson, 1996, S. 76).  
  — KPS L2186, p. 67 (file p. 69), Appleton, Jedes Baby hat eine Geschichte zu erzählen (line-break hyphen joined)  
  gloss: They may then feel even gentle encouragement as violent manipulation (Emerson, 1996, p. 76).
- relation to notes 48/49: strengthens H60, H61 (second text for Emerson’s claim, here with a baby case)
- proposal: also-line to H60/H61; Reflection item, s-12-onset (relating) if the owner wants Emerson’s wording

**T40** — With pethidine in labour, babies are said to feel cut off from their mothers and alone, their own awareness dulled.  
- who: Appleton in Harms (ed.), after Emerson; stage: s-12-anaesthesia; register/warrant: psychological, claimed
- quote: > Durch das Penthidin fühlen sich Babys von ihren Müttern getrennt und alleine.  
  — KPS L2204, p. 68 (file p. 70), Appleton, Jedes Baby hat eine Geschichte zu erzählen  
  gloss: Through the pethidine [source spelling: Penthidin] babies feel separated from their mothers and alone.
- relation to notes 48/49: strengthens H82 (dazed, in a fog); new in its "alone"
- proposal: Reflection item, s-12-anaesthesia (relating) — proposed Reflection item in s-12-anaesthesia

**T41** — A baby left to cry alone, as in “controlled crying”, may go quiet not because it is content but because it has cut off from what it cannot bear; Appleton calls this “good baby syndrome” and hears it later in adults as “My needs will never be met anyway.”  
- who: Appleton in Harms (ed.); stage: s-13; register/warrant: psychological, claimed
- quote: > Das Baby wird ruhig, aber nicht, weil es nun zufrieden ist, sondern weil es sich von der unerträglichen Erfahrung dissoziiert.  
  — KPS L1955, p. 61 (file p. 63), Appleton, Jedes Baby hat eine Geschichte zu erzählen  
  gloss: The baby becomes quiet, not because it is now content but because it dissociates from the unbearable experience.
- also: > »Meine Bedürfnisse werden sowieso nie erfüllt werden«  
  — KPS L1961, p. 61 (file p. 63), Appleton, Jedes Baby hat eine Geschichte zu erzählen  
  gloss: “My needs will never be met anyway”
- relation to notes 48/49: strengthens S25, S33, H99, H111; kept out: his link to chronic fatigue syndrome
- proposal: Reflection item, s-13 (sentence) — proposed Reflection item in s-13

**T42** — Newborns were operated on without anaesthesia into the 1980s; even now many painful procedures are done during and after birth as if babies felt no pain. Appleton cites an Oxford imaging study finding newborns more sensitive to pain than adults.  
- who: Appleton in Harms (ed.); stage: s-13; register/warrant: psychological, claimed
- quote: > Selbst heute noch werden Babys während und nach der Geburt vielen schmerzhaften und invasiven medizinischen Prozeduren unterzogen, so als ob sie keine Schmerzen empfinden könnten.  
  — KPS L1928, p. 61 (file p. 63), Appleton, Jedes Baby hat eine Geschichte zu erzählen (line-break hyphen joined)  
  gloss: Even today babies are subjected during and after birth to many painful and invasive medical procedures, as if they could feel no pain.
- also: > Eine jüngere Studie der Universität Oxford konnte jedoch belegen, dass Neugeborene tatsächlich empfänglicher für Schmerzen sind als Erwachsene (Goksan et al., 2015).  
  — KPS L1931, p. 61 (file p. 63), Appleton, Jedes Baby hat eine Geschichte zu erzählen (line-break hyphen joined)  
  gloss: A recent study from the University of Oxford, however, was able to show that newborns are in fact more sensitive to pain than adults (Goksan et al., 2015).
- relation to notes 48/49: new
- proposal: needs line, s-13 — proposed needs line(s) N-H27

**T43** — For many parents the therapy room is the first time they hear from each other how each lived the birth; in the rush of caring for a baby this gets no time.  
- who: Appleton in Harms (ed.); stage: s-13; register/warrant: psychological, claimed
- quote: > Für viele Eltern ist es das erste Mal, dass sie voneinander erfahren, wie sie die Geburt jeweils erlebt haben  
  — KPS L1993, p. 62 (file p. 64), Appleton, Jedes Baby hat eine Geschichte zu erzählen  
  gloss: For many parents it is the first time they learn from each other how each of them experienced the birth
- relation to notes 48/49: new
- proposal: needs line, s-13 — needs line kept in this note, not among the 30 proposed

**T44** — In the same case, the mother, under strain and wanting to be a “perfect mother”, could later show her son her regret that she had not been able to receive him more gently in her womb; Appleton suggested she get support for herself, and she did.  
- who: Appleton in Harms (ed.); stage: s-7; register/warrant: psychological, claimed
- quote: > Sie konnte ihm auch ihr Bedauern darüber zeigen, dass es ihr nicht möglich gewesen war, ihn sanfter in ihrer Gebärmutter zu empfangen.  
  — KPS L2247, p. 69 (file p. 71), Appleton, Jedes Baby hat eine Geschichte zu erzählen  
  gloss: She was also able to show him her regret that it had not been possible for her to receive him more gently in her womb.
- also: > schlug ich ihr vor, sich noch etwas Unterstützung für sich selbst zu holen.  
  — KPS L2255, p. 69 (file p. 71), Appleton, Jedes Baby hat eine Geschichte zu erzählen  
  gloss: I suggested that she get some support for herself as well.
- relation to notes 48/49: new for s-7 (repair by the mother; cf. H47, H59 repair)
- proposal: needs line, s-7; voice basis (V-H02) — proposed needs line(s) N-H10

**T45** — The mother is often far more relaxed when the father is in the room and she can lean on him; fathers often underrate their part. A mother or father who looks after their own needs (sitting comfortably, eating, drinking, resting, accepting support) can be far more present for the baby.  
- who: Bücher in Harms (ed.), after Castellino; stage: general / s-13; register/warrant: psychological, claimed
- quote: > Väter unterschätzen oftmals die Wichtigkeit ihrer Rolle in der Bindung und Anbindung von Mutter und Kind.  
  — KPS L2457, p. 76 (file p. 78), Bücher, Die Integration prä- und perinataler Erfahrungen nach Ray Castellino  
  gloss: Fathers often underestimate the importance of their role in the bonding of mother and child.
- also: > Eine Mutter oder ein Vater, die gut für sich selbst sorgen, können sehr viel präsenter für das Baby da sein.  
  — KPS L2642, p. 81 (file p. 83), Bücher, Die Integration prä- und perinataler Erfahrungen nach Ray Castellino  
  gloss: A mother or father who look after themselves well can be there for the baby far more presently.
- also: > Jeder Mensch ist so willkommen, wie er ist.  
  — KPS L2493, p. 77 (file p. 79), Bücher, Die Integration prä- und perinataler Erfahrungen nach Ray Castellino  
  gloss: Every person is as welcome as they are.
- relation to notes 48/49: strengthens S43/N09
- proposal: needs line, s-13 — needs line kept in this note, not among the 30 proposed

**T46** — In a caesarean the handling of the child is purposeful and must be fast; its boundaries and feelings are hardly respected, and the child is said to feel the touches as cold, impersonal, hasty and painful.  
- who: Käppeli in Harms (ed.); stage: s-12-caesarean; register/warrant: psychological, claimed
- quote: > Die Berührungen sind zweckgerichtet und müssen schnell ausgeführt werden. Die Grenzen und Gefühle des Kindes werden kaum respektiert.  
  — KPS L3210, p. 98 (file p. 100), Käppeli, Die Kaiserschnittgeburt  
  gloss: The touches are purposeful and have to be carried out quickly. The child’s boundaries and feelings are hardly respected.
- also: > Meine Ausführungen sind keine empirisch fundierte Dokumentation.  
  — KPS L2961, p. 91 (file p. 93), Käppeli, Die Kaiserschnittgeburt  
  gloss: My account is not an empirically founded documentation.
- relation to notes 48/49: strengthens S24 (impersonal handling); new for the caesarean
- proposal: needs line, s-12-caesarean — needs line kept in this note, not among the 30 proposed

**T47** — Sandro, born by caesarean at 26 weeks, spent eleven weeks in an incubator and 20 weeks in hospital; his parents visited regularly and often stayed nights. At seven months he slept badly and startled at the slightest sound; Käppeli: he needs much time to arrive.  
- who: Käppeli in Harms (ed.); stage: s-13-early; register/warrant: psychological, claimed
- quote: > Die Eltern haben ihn regelmäßig besucht und sind auch oft mehrere Nächte bei ihm geblieben.  
  — KPS L3064, p. 94 (file p. 96), Käppeli, Die Kaiserschnittgeburt  
  gloss: The parents visited him regularly and often stayed several nights with him.
- also: > Sandro braucht sehr viel Zeit anzukommen.  
  — KPS L3114, p. 95 (file p. 97), Käppeli, Die Kaiserschnittgeburt  
  gloss: Sandro needs a great deal of time to arrive.
- relation to notes 48/49: new case for s-13-early (cf. H104–H106)
- proposal: needs line, s-13-early — needs line kept in this note, not among the 30 proposed

**T48** — Renggli: a baby weeps its parents’ tears; the hurts behind its crying often began one or more generations earlier. Parents are never so open to their own early wounds as through a child, a new pregnancy or a baby’s difficulties.  
- who: Renggli in Harms (ed.); stage: s-across; register/warrant: psychological, claimed
- quote: > Ein Baby weint die Tränen seiner Eltern.  
  — KPS L4550, p. 137 (file p. 139), Renggli, Ein Baby weint die Tränen seiner Eltern  
  gloss: A baby weeps the tears of its parents.
- also: > Eltern sind nie so offen wie durch die Existenz eines Kindes, einer neuen Schwangerschaft oder aber durch die Schwierigkeiten eines Babys, um ihre eigenen frühen Verletzungen zuzulassen.  
  — KPS L4517, p. 136 (file p. 138), Renggli, Ein Baby weint die Tränen seiner Eltern (line-break hyphen joined)  
  gloss: Parents are never as open to letting their own early hurts in as through the existence of a child, a new pregnancy, or a baby’s difficulties.
- relation to notes 48/49: strengthens S50, S51 (generations)
- proposal: Reflection item, s-across (resource) — proposed Reflection item in s-across

**T49** — In a Renggli group a woman who held a struggling father from behind soon found she was overwhelmed and needed a strong mother-figure behind herself; only with that could her own tears come.  
- who: Renggli in Harms (ed.); stage: general; register/warrant: psychological, claimed
- quote: > Sehr bald jedoch merkt sie, dass sie in dieser Rolle überfordert ist und selbst nochmals eine starke Mutterperson hinter sich braucht!  
  — KPS L4616, p. 139 (file p. 141), Renggli, Ein Baby weint die Tränen seiner Eltern  
  gloss: Very soon, however, she notices that she is overwhelmed in this role and needs a strong mother-figure behind herself too!
- relation to notes 48/49: strengthens S40, S50 (the holder needs a holder)
- proposal: needs line, general — proposed needs line(s) N-H05

**T50** — About a third of mothers in one study (21 % in another) reported a traumatic birth four weeks after; causes include caesareans experienced as bad, many interventions, powerlessness, lack of information and poor contact with staff. Mothers talk about it at first, then fall silent when those around tire of hearing it.  
- who: Diederichs, Mathea & Weiffen in Harms (ed.); stage: s-13; register/warrant: psychological, claimed
- quote: > So zeigt sich in der Praxis, dass Frauen unmittelbar nach der Geburt noch über ihr Erlebnis berichten, mit der Zeit wird dies für die Umwelt jedoch häufig zu einer Belastung, weshalb sie verstummen und das Erlebte abspalten  
  — KPS L7088, p. 210 (file p. 212), Diederichs, Mathea & Weiffen, Traumatisches Geburtserleben  
  gloss: In practice women still talk about their experience right after the birth, but over time this often becomes a burden for those around them, so they fall silent and split off what they lived through
- also: > Diese Dynamik gilt es zu verstehen und die Mutter nicht pauschal zu verurteilen.  
  — KPS L7087, p. 210 (file p. 212), Diederichs, Mathea & Weiffen, Traumatisches Geburtserleben  
  gloss: This dynamic is to be understood, and the mother not condemned wholesale.
- relation to notes 48/49: new (with figures: Soet 2003, Davies 2008, as cited)
- proposal: needs line, s-13 — proposed needs line(s) N-H28

**T51** — Sophia, waiting for induction, heard other women screaming in pain next door; after a caesarean she was told one day later to get up and take over her baby’s care, fainted in the bathroom, saw her blood everywhere and apologised to the staff. She had no support in hospital. At home her parents helped and her partner took three months’ leave.  
- who: Diederichs, Mathea & Weiffen in Harms (ed.); stage: s-12-onset / s-12-caesarean; register/warrant: psychological, claimed
- quote: > Sie hörte die anderen Frauen im Nebenraum vor Schmerzen in Furcht einflößender Weise schreien.  
  — KPS L7188, p. 212 (file p. 214), Diederichs, Mathea & Weiffen, Traumatisches Geburtserleben  
  gloss: She heard the other women in the next room screaming with pain in a terrifying way.
- also: > Sie wurde nur einen Tag später aufgefordert aufzustehen und endlich die selbstständige Pflege ihres Kindes zu übernehmen.  
  — KPS L7196, p. 213 (file p. 215), Diederichs, Mathea & Weiffen, Traumatisches Geburtserleben (line-break hyphen joined)  
  gloss: Only one day later she was told to get up and finally take over the care of her child herself.
- also: > Sie war ohne jegliche Unterstützung im Krankenhaus  
  — KPS L7208, p. 213 (file p. 215), Diederichs, Mathea & Weiffen, Traumatisches Geburtserleben (line-break hyphen joined)  
  gloss: She was in hospital without any support at all
- also: > Sophias Freund entlastete sie ebenfalls, wo er nur konnte, und ging für drei Monate in Elternzeit.  
  — KPS L7287, p. 215 (file p. 217), Diederichs, Mathea & Weiffen, Traumatisches Geburtserleben  
  gloss: Sophia’s partner also relieved her wherever he could and took three months’ parental leave.
- relation to notes 48/49: new
- proposal: needs lines, s-12-onset and s-12-caesarean — proposed needs line(s) N-H15, N-H22

**T52** — In pregnancy and around birth the expectant mother needs holding; she depends on support and looks for the loving care of those around her, mother-figures and above all the expectant father. The father’s first tasks (Stern, as Poerschke gives him): protect the mother, meet vital needs, shield her from outside demands.  
- who: Poerschke in Harms (ed.); stage: s-11; register/warrant: psychological, claimed
- quote: > Gerade in der Schwangerschaft und in der Zeit rund um die Geburt braucht die werdende Mutter Halt.  
  — KPS L7671, p. 227 (file p. 229), Poerschke, Rolle der Väter  
  gloss: Especially in pregnancy and in the time around birth the expectant mother needs holding.
- also: > Als primäre väterliche Aufgaben versteht er die Beschützung der Mutter, die »Befriedung vitaler Bedürfnisse« und die Abschirmung von äußeren Anforderungen  
  — KPS L7667, p. 227 (file p. 229), Poerschke, Rolle der Väter (line-break hyphen joined)  
  gloss: As the primary paternal tasks he understands protecting the mother, “satisfying vital needs” and shielding from outside demands
- relation to notes 48/49: strengthens S43/N09
- proposal: needs line, s-11 — proposed needs line(s) N-H11

**T53** — After a traumatic birth mothers hear from all sides “don’t make such a fuss, it’s over and all is well”. Many men cannot grasp that such an event is not simply over; Poerschke works to bring them to see it, or at least accept it.  
- who: Poerschke in Harms (ed.); stage: s-13; register/warrant: psychological, claimed
- quote: > Beschwichtigende Aussagen wie »jetzt stell dich doch nicht so an, es ist doch vorbei und alles ist gut« bekommen die Mütter öfter von allen Seiten zu hören.  
  — KPS L7970, p. 236 (file p. 238), Poerschke, Rolle der Väter (line-break hyphen joined)  
  gloss: Mothers often hear soothing-away remarks from all sides such as “don’t make such a fuss, it’s over and everything is fine”.
- relation to notes 48/49: new
- proposal: needs line, s-13 — proposed needs line(s) N-H28

**T54** — Women admitted to hospital with a high-risk pregnancy get thorough medical care but little or no time for their state of mind: fear for the child, guilt over complications, powerlessness on bed rest.  
- who: Saltuari in Harms (ed.); stage: s-11; register/warrant: psychological, claimed
- quote: > dass im Rahmen eines stationären Aufenthaltes eine umfangreiche medizinische Versorgung gewährleistet ist, aber wenig bis gar keine Zeit zur Verfügung steht, sich um die psychische und seelische Verfassung der Patientinnen zu kümmern.  
  — KPS L12167, p. 354 (file p. 356), Saltuari, Funktionelle Entspannung und Kunsttherapie mit Risikoschwangeren (line-break hyphen joined)  
  gloss: that during an inpatient stay comprehensive medical care is guaranteed, but little or no time is available to attend to the patients’ psychological and emotional state.
- relation to notes 48/49: new
- proposal: needs line, s-11 — proposed needs line(s) N-H13

**T55** — Harms reports a model calculation by the sociologist Uta Meier-Gräwe for Ludwigshafen: early help for a family costs about 34,000 euros per child, against about 432,000 or 1,159,000 euros when help comes late. Preventive help is the first thing cut when budgets are tight.  
- who: Harms; stage: general (society); register/warrant: psychological, claimed
- quote: > kommt Meier-Gräwe zum Ergebnis, dass die Kosten bei früh einsetzenden unterstützenden Maßnahmen (Frühe Hilfen) pro Kind bei circa 34000 Euro liegen, demgegenüber stehen ungefähr 432000 Euro im moderaten und 1159000 Euro in einem pessimistischen Szenario.  
  — VB L1719, Kapitel XIX Bindungsförderung als gesellschaftlicher Faktor – abschließende Gedanken, section “Bindungsförderung als gesellschaftlicher Faktor – abschließende Gedanken”  
  gloss: Meier-Gräwe concludes that the costs of early supportive measures (early help) come to about 34,000 euros per child, against about 432,000 euros in the moderate and 1,159,000 euros in a pessimistic scenario.
- also: > Dass sich diese Finanzierungspraxis nicht auszahlt, sondern im Gegenteil präventive, qualitativ gute Angebote von Anfang an notwendig sind, weil sie dazu beitragen, langfristig Kosten zu sparen, wird oftmals nicht betrachtet.  
  — KPS L14869, p. 432 (file p. 434), Wagenknecht & Meier-Gräwe, Frühe Hilfen  
  gloss: That this way of financing does not pay, and that on the contrary good preventive services are needed from the start because they help save costs in the long run, is often not considered. (Wagenknecht & Meier-Gräwe)
- relation to notes 48/49: new (economic; second-hand model calculation, not in the corpus)
- proposal: needs line, general — proposed needs line(s) N-H07

**T56** — In South Tyrol, by a decision of regional health policy, more than 30 trained counsellors have since 2015 given parents free emotional first aid in pregnancy, birth and the lying-in time; more than 1,000 free crisis sessions a year (2024).  
- who: Harms; stage: general (institutions); register/warrant: psychological, claimed
- quote: > Mittlerweile werden in den Südtiroler Kliniken mehr als 1000 kostenfreie Krisensitzungen pro Jahr mit belasteten Familien durchgeführt (Stand: 2024).  
  — VB L1737, Kapitel XIX Bindungsförderung als gesellschaftlicher Faktor – abschließende Gedanken, section “Bindungsförderung von Beginn an”  
  gloss: By now more than 1,000 free crisis sessions a year are held with burdened families in the South Tyrolean clinics (as of 2024).
- also: > dass die Entscheidung für dieses richtungsweisende Projekt aus der regionalen Gesundheitspolitik erfolgte.  
  — VB L1737, Kapitel XIX Bindungsförderung als gesellschaftlicher Faktor – abschließende Gedanken, section “Bindungsförderung von Beginn an”  
  gloss: that the decision for this pioneering project came from regional health policy.
- relation to notes 48/49: new
- proposal: needs line, general — proposed needs line(s) N-H08

**T57** — Harms lists, as examples, what can break the thread between an unborn child and its mother: conception by violence; rejection after the pregnancy is found; failed attempts to end it; early bleeding and uncertainty; alcohol, nicotine, drugs; the families of origin rejecting the parents’ relationship; the mother’s shock at a sudden loss; lasting fear after an earlier lost pregnancy; violence between the parents; overwhelming medical news, for example at an ultrasound; a mother’s dissociation as memories of sexual abuse rise.  
- who: Harms; stage: s-1, s-0, s-8, s-9, s-11 (causes); register/warrant: psychological, claimed
- quote: > Transgenerationale Ablehnung der Beziehung der Eltern durch die Ursprungsfamilien  
  — VB L558, Kapitel IV Physiologie der Bindungsverletzung, section “Frühes Trauma: Was ist das?”, list of examples  
  gloss: Transgenerational rejection of the parents’ relationship by their families of origin
- also: > Konfrontation mit überwältigenden medizinischen Nachrichten (zum Beispiel während Ultraschalluntersuchungen, wenn die Eltern die unerwartete Nachricht einer möglichen Behinderung des Kindes etc. erhalten)  
  — VB L566, Kapitel IV Physiologie der Bindungsverletzung, section “Frühes Trauma: Was ist das?”, list of examples  
  gloss: Confrontation with overwhelming medical news (for example during ultrasound examinations, when the parents receive the unexpected news of a possible disability of the child, etc.)
- also: > Frühe Blutungen und Ungewissheit, ob das Ungeborene überleben wird  
  — VB L554, Kapitel IV Physiologie der Bindungsverletzung, section “Frühes Trauma: Was ist das?”, list of examples  
  gloss: Early bleeding and uncertainty whether the unborn child will survive
- also: > Anhaltende Ängste aufgrund eines vorangegangenen Kindsverlustes in anderen Schwangerschaften  
  — VB L562, Kapitel IV Physiologie der Bindungsverletzung, section “Frühes Trauma: Was ist das?”, list of examples  
  gloss: Lasting fears because of an earlier loss of a child in other pregnancies
- relation to notes 48/49: strengthens H05 (s-0), H08/H09 (s-1), H40–H47 (s-9), H51 (s-11), H55–H58 (s-unwanted); new for s-1 (the families of origin), s-8/s-10 (early bleeding) and s-11 (how medical news is given)
- proposal: needs lines, s-1, s-11, s-8 — proposed needs line(s) N-H09, N-H14

**T58** — In birth, Harms lists what breaks the bond between mother and child: labour drugs, very fast births, vacuum or forceps, fundal pressure especially without communication and preparation, the mother dissociating from stress or exhaustion, near-death moments, the sudden loss of her key supporters (the midwife’s shift ends, the partner collapses), emergency surgery under general anaesthesia, long stalled phases, fear for the child’s life.  
- who: Harms; stage: s-12 (all steps); register/warrant: psychological, claimed
- quote: > Plötzliches Verschwinden und Wegfall wichtiger Bindungspersonen für die Mutter (Schichtende der unterstützenden Hebamme; emotionaler Kollaps der Partnerin oder des Partners oder Ähnliches)  
  — VB L590, Kapitel IV Physiologie der Bindungsverletzung, section “Beziehungsabriss während der Geburt”, list of causes  
  gloss: Sudden disappearance and loss of important attachment figures for the mother (end of shift of the supporting midwife; emotional collapse of the partner, or similar)
- also: > Einsatz des Kristeller-Handgriffs, vor allem in Kombination mit mangelnder kommunikativer Abstimmung und Vorbereitung der Intervention  
  — VB L584, Kapitel IV Physiologie der Bindungsverletzung, section “Beziehungsabriss während der Geburt”, list of causes  
  gloss: Use of the Kristeller manoeuvre (fundal pressure), above all combined with a lack of communication and preparation for the intervention
- relation to notes 48/49: new as a list; strengthens H85–H89 (instruments), H80–H84 (drugs)
- proposal: needs lines, s-12-2 and s-12-4 — proposed needs line(s) N-H17

**T59** — When stress breaks the attunement between mother and unborn child in labour, babies later show in therapy that in those moments they felt utterly alone; they were indeed cut off.  
- who: Harms; stage: s-12-1 (birth, any step); register/warrant: psychological, claimed
- quote: > Geht die psychosomatische Abstimmung zwischen Mutter und Ungeborenem stressbedingt verloren, zeigen uns die Babys in den nachfolgenden Therapien, dass sie sich in diesen Momenten in den Geburten »mutterseelenallein« fühlten.  
  — VB L576, Kapitel IV Physiologie der Bindungsverletzung, section “Beziehungsabriss während der Geburt”  
  gloss: If the psychosomatic attunement between mother and unborn child is lost through stress, the babies show us in later therapies that in these moments of birth they felt utterly alone (“mother-soul-alone”).
- relation to notes 48/49: new (a therapist’s reading); cf. H100, H101
- proposal: needs line, s-12-1; Reflection item, s-12-1 (relating) — proposed needs line(s) N-H16; proposed Reflection item in s-12-1

**T60** — Leonie, four weeks old, had been low in the pelvis with her head visible, slipped back again and again (a short, looped cord), until her mother could no more, was cut, and the birth attendants pushed Leonie out with pressure on her belly. In the session her crying sounded like a fight she could not win; Harms: she shows she was stuck and could not go on.  
- who: Harms (case Leonie); stage: s-12-4; register/warrant: psychological, reported (case)
- quote: > Sie zeigt uns mit ihrem Körper, dass sie bei ihrer Geburt feststeckte und nicht weiterkam.  
  — VB L278, Kapitel I Eltern und Babys als Lehrmeister, section “Babys erzählen ihre Geschichte”  
  gloss: She shows us with her body that she was stuck at her birth and could not go on.
- also: > Irgendwann habe die Mutter nicht mehr gekonnt, man habe sie geschnitten und die Geburtshelfer hätten Leonie mit Druck auf ihren Bauch herausgedrückt.  
  — VB L272, Kapitel I Eltern und Babys als Lehrmeister, section “Babys erzählen ihre Geschichte”  
  gloss: At some point the mother could do no more; she was cut, and the birth attendants pushed Leonie out with pressure on her belly.
- relation to notes 48/49: a therapist’s reading of one case
- proposal: voice (invented, chapter 12) V-H03

**T61** — Eva’s son could not breathe well after a fast birth; after a moment on her he was taken to the newborn ward, her partner not yet there. She felt “abandoned by God and the world” and for a moment was sure she would not see him again.  
- who: Harms (case Eva); stage: s-13; register/warrant: psychological, reported (case)
- quote: > Ich habe gespürt, dass ich nichts machen kann, und ich hatte einen Moment lang das sichere Gefühl, dass ich ihn nicht wiedersehe  
  — VB L1395, Kapitel XI Körperbasierte Imagination und innere Beobachtung, section “Verwandlung von Körperberührungen in Imaginationen”  
  gloss: I felt that I could do nothing, and for a moment I had the certain feeling that I would not see him again
- also: > Ihr Mann war zwar auf dem Weg, aber erst zehn Minuten später bei ihr.  
  — VB L1387, Kapitel XI Körperbasierte Imagination und innere Beobachtung, section “Verwandlung von Körperberührungen in Imaginationen”  
  gloss: Her husband was on his way, but only reached her ten minutes later.
- relation to notes 48/49: new
- proposal: needs line, s-13 — proposed needs line(s) N-H24

**T62** — Babies overwhelmed early often stiffen the whole body; parents say they never quite mould to them, even in the calmest moments. Harms ties this to a contraction of connective tissue; that physiology is his claim.  
- who: Harms; stage: s-across (baby’s body); register/warrant: psychological, claimed
- quote: > Liegen sie in dieser Verfassung auf dem Körper ihrer Eltern, beschreiben diese, dass sie sich niemals richtig anschmiegen.  
  — VB L620, Kapitel IV Physiologie der Bindungsverletzung, section “Gewebe der Bindung”  
  gloss: When they lie on their parents’ bodies in this state, the parents describe that they never really nestle in.
- relation to notes 48/49: new for babies; cf. H53, S18
- proposal: Reflection item, s-across (body) — proposed Reflection item in s-across

**T63** — Harms holds that an inability to let go or let oneself fall goes back to a traumatic break in attachment, and with it the expectation that others will not be there when needed.  
- who: Harms; stage: s-across (adults); register/warrant: psychological, claimed
- quote: > Die Unfähigkeit, loszulassen oder sich fallen zu lassen, ist Folge eines traumatischen Bindungsabbruchs.  
  — VB L646, Kapitel IV Physiologie der Bindungsverletzung, section “Therapeutische Reflexionen”  
  gloss: The inability to let go or let oneself fall is the result of a traumatic break in attachment.
- also: > Diese strukturelle Bindungsangst beinhaltet die negative Erwartung, dass andere Menschen nicht verfügbar sein werden, wenn wir sie in Zeiten von Stress und Belastung benötigen.  
  — VB L602, Kapitel IV Physiologie der Bindungsverletzung, section “Bindungsverletzung und Körperabwehr”  
  gloss: This structural attachment fear contains the negative expectation that other people will not be available when we need them in times of stress and strain.
- relation to notes 48/49: strengthens H99, S19, S35; the "let go" part new
- proposal: Reflection item, s-across (body) — proposed Reflection item in s-across

**T64** — These conflicts are not a private matter: Harms calls them the expression of a widespread social deafness to the basic needs of unborn and newborn children.  
- who: Harms; stage: general (society); register/warrant: psychological, claimed
- quote: > Diese Konflikte sind keine Privatsache. Sie sind Ausdruck einer weit verbreiteten sozialen Taubheit und Ignoranz gegenüber den grundlegenden Beziehungsbedürfnissen des un- und neugeborenen Kindes.  
  — VB L1749, Kapitel XIX Bindungsförderung als gesellschaftlicher Faktor – abschließende Gedanken, section “Wurzeln der Demokratiefähigkeit”  
  gloss: These conflicts are not a private matter. They are the expression of a widespread social deafness and ignorance toward the basic relational needs of the unborn and newborn child.
- relation to notes 48/49: strengthens S52, S54
- proposal: closing paragraph; needs line, general — needs line kept in this note, not among the 30 proposed

**T65** — In the closing chapter Harms makes early relational hurt “responsible” for learning, love, immunity and psychosomatic illness; this is an overstatement of what the research he cites shows, and stays out of viewer text.  
- who: Harms; stage: general (limit); register/warrant: psychological, claimed
- quote: > Für diese Phänomene sind die Auswirkungen brüchiger und stressreicher Beziehungserfahrungen am Anfang unseres Lebens verantwortlich.  
  — VB L1713, Kapitel XIX Bindungsförderung als gesellschaftlicher Faktor – abschließende Gedanken, section “Bindungsförderung als gesellschaftlicher Faktor – abschließende Gedanken”  
  gloss: For these phenomena the effects of fragile and stressful relational experiences at the beginning of our lives are responsible.
- relation to notes 48/49: limit (prediction; cf. note 48 reason 1)
- proposal: nothing to carry

**T66** — Glorifying “natural” birth, demonising hospital births and spreading fear of home births all make expectations unrealistic; births do not always go as parents imagined, and outside help is sometimes needed.  
- who: Greil in Harms (ed.); stage: s-12 (frame); register/warrant: psychological, claimed
- quote: > Die Glorifizierung der »natürlichen « Geburt ebenso wie die Dämonisierung von Krankenhausgeburten oder die Angstmache vor Hausgeburten tragen dazu bei, dass die Erwartungen oft unrealistisch sind.  
  — KPS L9715, p. 284 (file p. 286), Greil, Body-Mind Centering (line-break hyphen joined)  
  gloss: The glorification of “natural” birth, like the demonisation of hospital births or fear-mongering about home births, contributes to expectations often being unrealistic.
- relation to notes 48/49: limit; agrees with H95 (Renggli: every intervention can save a life)
- proposal: nothing to carry; "Disagreements and limits"

**T67** — The craniosacral chapter reads a pause of the cranial rhythm as the child “remembering” a family shock in pregnancy, claims skull bones stay freely movable into old age, and withholds that reading from the mother so as not to burden her.  
- who: Merkel in Harms (ed.); stage: general (limit); register/warrant: psychological, claimed
- quote: > Die Schädelknochen bleiben bis ins hohe Alter frei beweglich.  
  — KPS L12989, p. 378 (file p. 380), Merkel, Craniosacrale Osteopathie für Säuglinge  
  gloss: The skull bones remain freely movable into old age.
- also: > Ich sage der Mutter nicht, dass ich dies an Sandras Körperbewegung bestätigt finde. Es würde die Mutter nur noch mehr belasten.  
  — KPS L13851, p. 402 (file p. 404), Merkel, Craniosacrale Osteopathie für Säuglinge  
  gloss: I do not tell the mother that I find this confirmed in Sandra’s body movement. It would only burden the mother more.
- relation to notes 48/49: limit (physiology claimed; and the opposite of the owner’s directness)
- proposal: nothing to carry

**T68** — Renggli: there are no “bad” parents or “evil” grandparents, only traumatised people; he adds a belief in reincarnation and that no murderer chose his fate without cause.  
- who: Renggli in Harms (ed.); stage: general (limit); register/warrant: psychological, claimed
- quote: > Es gibt keine »schlechten « Eltern oder »böse« Großeltern, sondern es gibt nur traumatisierte Menschen  
  — KPS L4438, p. 134 (file p. 136), Renggli, Ein Baby weint die Tränen seiner Eltern  
  gloss: There are no “bad” parents or “evil” grandparents, only traumatised people
- relation to notes 48/49: limit (a "nobody is to blame" formula the owner’s frame keeps out; fate and reincarnation kept out)
- proposal: nothing to carry

## What a beginning needs from those around it

Note 48 ("Cautions", last item) named the gap; note 49 filled it from Sills, Lake and Winnicott in general terms. Harms's books are
written from the other end: from parents in crisis and the people and places around them. Gathered by stage, in his and his
co-authors' words:

**General: what a baby needs, and what the adult needs in order to give it.** The baby's needs are few and old: "Genährt-, Gewärmt-,
Gehalten-, Angeschaut- und Berührtwerden" (T01), from "ein liebevoller, verfügbarer, einfühlsamer und in sich ruhender erwachsener
Mensch" (T01). The condition on the adult's side is bodily: "Aufbau von Bindungssicherheit braucht einen Körper" (T02); a parent who
holds her breath and feels a metal band round her chest cannot read her baby (T04). So the help goes to the parent first: "Die Mutter
erhält jene achtsame Zuwendung, die sie auch im Kontakt mit dem Säugling entwickeln und aufbauen soll" (T19); a hand on her back
reminds her "dass ich jetzt nicht alleine bin" (T13); and the helper may herself need "eine starke Mutterperson hinter sich" (T49).
Whose it is: the partner ("Väter unterschätzen oftmals die Wichtigkeit ihrer Rolle", T45; "Ich stehe hinter dir oder ich halte dir den
Rücken frei", Knapp-Diederichs as Poerschke gives it, KPS L7716), the family and network (T05), midwives and nurses (T19), clinics and
health policy (T56), society ("jede nur erdenkliche Unterstützung", T27; the economics, T55). Harms names the adverse conditions
without euphemism: "Paarkonflikte, mangelnde Unterstützung im familiären Umfeld … finanzieller Notlagen" (T05), the parents' own
insecure start (T05, T28), violence and the loss of a partner in pregnancy (T18).

**The parents of a baby who cries for hours.** This is the books' centre and the corpus had nothing on it. Helplessness, powerlessness
and despair "sind … immer anzutreffen"; "nicht eine Mutter und einen Vater" was without destructive fantasies toward the baby at the
worst of the crisis (T03); parents watch the baby 24 hours a day and answer the question how their body feels with "Welchen Körper
meinen Sie?" (T04); the cries wake "»nicht geweinten Tränen«" (T28). Annelie screamed at six-week-old Henry because his cries had
become her drunken father's (T28); Ellen saw that she now leaves herself alone in the crying "genauso … wie dies unter der Geburt mit
ihr geschehen ist" (T10). What they need is a person who holds them, safety checked first (T31), and a society that gives them
"Foren für Eltern" (T27).

**s-1, s-8, s-9, s-11 (before birth).** Harms's examples of what breaks the thread to the unborn child include "Transgenerationale
Ablehnung der Beziehung der Eltern durch die Ursprungsfamilien", early bleeding and uncertainty, and overwhelming medical news at an
ultrasound (T57). Pregnancy is "einen überaus verletzlichen und dünnhäutigen Zustand" for many women (T17); the expectant father should
be included "von Beginn an" (T17); "Gerade in der Schwangerschaft und in der Zeit rund um die Geburt braucht die werdende Mutter Halt"
(Poerschke, T52), whose first tasks for the father, after Stern, are protecting her and shielding her from outside demands (T52).
Chronic stress from deprivation, violence, poverty or loss reaches the child (T18). A woman in hospital with a threatened pregnancy gets
"wenig bis gar keine Zeit" for her state of mind (Saltuari, T54).

**s-12 (birth).** What breaks mother and child apart in labour, in Harms's list (T58): labour drugs, very fast births, instruments,
fundal pressure "in Kombination mit mangelnder kommunikativer Abstimmung und Vorbereitung", the mother's dissociation, the sudden loss of
her supporters ("Schichtende der unterstützenden Hebamme; emotionaler Kollaps der Partnerin oder des Partners"). When it happens, babies
in later therapy are said to show they felt "»mutterseelenallein«" (T59). Felix's mother closed when she realised everyone was looking
at her naked body (T23). Before an emergency caesarean doctors spoke "sehr sachlich" and Petra felt "ganz Mutterseelen allein" (T13);
Conny did not hold her son for a whole day (T12); Sophia, induced, heard other women screaming next door, and after her caesarean was
told the next day to get up and care for her baby alone (T51). A caesarean, in Jane English's words as Käppeli gives them, "geht es um die
Begrüßung eines neuen Menschen, nicht um eine Operation" (T22); Harms's clinic practice gives the father a companion while the mother's
wound is closed (T22). Greil warns against both glorifying "natural" birth and demonising the hospital (T66).

**s-12-4 and s-13 (the first hour and weeks).** Keil: the first "motherless" moment is short when "die Mutter, die Eltern, vielleicht …
die begleitende Hebamme oder den Arzt" embrace the child (T35). After birth: keep mother and baby together and the mother informed and
accompanied when the baby must go to intensive care (T09, T61); do not press a drowsy baby to the breast (T38); treat newborn pain as
pain (T42); let midwives and children's nurses make emotional first aid part of routine care (T19); help breastfeeding by first letting
the mother return to her body (T20); give a parent coming home from work an hour to slow down (T14); listen to a mother's birth story
as long as she needs, without "jetzt stell dich doch nicht so an" (T50, T53). The baby's cry is an imperative: "Sei bei mir!
Beruhige mich! Halte mich! Wärme mich! Sprich mit mir! Nähre mich!" (T25).

**s-13-early (born early).** Preterm babies may shrink from touch on hands and feet where blood was taken; Harms asks the baby where to
begin (T15). Their parents live through "Mehrfache Trennungen … die ständige Angst um Leben und Gesundheit" (T16), may refuse touch
themselves, and fathers say a partner-holding makes them feel "gebraucht" again (T16). Sandro's parents visited regularly and often
stayed nights; at seven months he still "braucht sehr viel Zeit anzukommen" (Käppeli, T47). A baby separated for weeks may want to cry
out that grief, not be rocked quiet (T08).

**Society.** "in einer Kultur, in der seit vielen Jahrhunderten die verfrühte Trennung von Säuglingen und ihren Eltern der Normalfall
war (und ist)" most adults meet their own unwept tears through their children (T27). "Diese Konflikte sind keine Privatsache" (T64).
Early help costs about a twelfth to a thirty-fourth of late help in Meier-Gräwe's model (T55); preventive help is cut first when
budgets are tight (Wagenknecht & Meier-Gräwe, T55). South Tyrol shows it can be ordinary clinic care (T56).

### The proposed lines (N-H01–N-H30), by stage

Each: plain statement for the viewer (≤ 35 words), the find it rests on, who, verbatim quote (≤ 40 words), extract line. In the JSON
file as `needs`, each with `quoteGloss`, full `source` and `note50`. They do not repeat note 49's N01–N25; where they touch them (N-H21
and N16; N-H26 and N15) they add a concrete scene, not the same claim.

**General (no stage)**

- **N-H01** (T01) A baby needs simple things: to be fed, warmed, held, looked at and touched, by an adult who is loving, available and at rest in themselves. Those around the parents make that rest possible.  
  — Harms; > Alles, was nötig ist, um ein Baby glücklich zu machen, ist ein liebevoller, verfügbarer, einfühlsamer und in sich ruhender erwachsener Mensch. (L180)
- **N-H02** (T02) Parents can tune in to a baby only while they stay in touch with their own body and breath. Midwives, helpers and family should help with that first, before giving advice.  
  — Harms; > Die wichtigste Botschaft der EEH lautet somit: Aufbau von Bindungssicherheit braucht einen Körper. (L225)
- **N-H03** (T05) When parents and baby cannot calm each other, the causes often lie around them: couple conflict, too little family help, money worries. A stable partnership and a good network carry even a restless baby.  
  — Harms; > Verfügen die Eltern über eine stabile Paarbeziehung, ein gutes soziales Netzwerk und hinreichende Fähigkeit der Selbstwahrnehmung und Einfühlung, kann auch ein Baby mit einem »schwierigen Temperament« gut aufgefangen und begleitet werden. (L1820)
- **N-H04** (T11) Looking back at a hard birth is not about guilt. A mother could only have found another way with support; seeing that makes what happened understandable, and shows whose support was missing.  
  — Harms; > durch die Anerkennung, dass sie nur auf der Basis bestimmter Unterstützungsangebote einen Ausweg aus dem Dilemma hätten finden können, wird plötzlich das erlebte Elend fassbar und erklärbar. (L6430)
- **N-H05** (T19, T49) A mother needs to be mothered herself: the care she receives is the care she can pass on. Whoever holds her may need someone behind them too.  
  — Harms; Renggli in Harms (ed.); > Die Mutter erhält jene achtsame Zuwendung, die sie auch im Kontakt mit dem Säugling entwickeln und aufbauen soll. (L5720)
- **N-H06** (T27) Parents need every kind of support from society: money, social ties, emotional help and information, and places where they can talk about the rage and helplessness a crying baby brings.  
  — Harms; > Um diesen Schritt zu gehen, benötigen Eltern jede nur erdenkliche Unterstützung in unserer Gesellschaft. Dabei sind ökonomische, soziale, emotionale und informelle Aspekte der Unterstützung gleichermaßen gefragt. (L7444)
- **N-H07** (T55) Help that comes early costs far less than help that comes late. Preventive help for young families should not be the first thing cut from public budgets.  
  — Harms, reporting Meier-Gräwe; > kommt Meier-Gräwe zum Ergebnis, dass die Kosten bei früh einsetzenden unterstützenden Maßnahmen (Frühe Hilfen) pro Kind bei circa 34000 Euro liegen, demgegenüber stehen ungefähr 432000 Euro im moderaten und 1159000 Euro in einem pessimistischen Szenario. (L1719)
- **N-H08** (T56) Emotional first aid around birth can be part of ordinary hospital care, free for families. In South Tyrol a decision of regional health policy made it so.  
  — Harms; > Mittlerweile werden in den Südtiroler Kliniken mehr als 1000 kostenfreie Krisensitzungen pro Jahr mit belasteten Familien durchgeführt (Stand: 2024). (L1737)

**s-1**

- **N-H09** (T57) A couple expecting a child needs their own families to accept their relationship. Harms counts the families of origin rejecting it among what can strain the thread to the unborn child.  
  — Harms; > Transgenerationale Ablehnung der Beziehung der Eltern durch die Ursprungsfamilien (L558)

**s-7**

- **N-H10** (T44) A mother who could not receive her child gently, because of her own strain, can tell the child so later, and it reaches the child. She needs support for herself to do it.  
  — Appleton in Harms (ed.); > Sie konnte ihm auch ihr Bedauern darüber zeigen, dass es ihr nicht möglich gewesen war, ihn sanfter in ihrer Gebärmutter zu empfangen. (L2247)

**s-11**

- **N-H11** (T17, T52) Pregnancy is a raw, thin-skinned time for many women. The father belongs in it from the start, and a pregnant woman needs room to rest and people to turn to when it gets too much.  
  — Harms; > So erleben viele werdende Mütter die Schwangerschaft als einen überaus verletzlichen und dünnhäutigen Zustand. (L7070)
- **N-H12** (T18) Lasting stress in pregnancy reaches the child, whether it comes from violence, poverty, the loss of a partner or the mother’s own hard start. Protecting a pregnant woman from these is everyone’s part.  
  — Harms; > chronischer Stress von Schwangeren - und hierbei spielt es keine Rolle, ob diese Belastungen durch frühkindliche Mangelerfahrungen, gewaltvolle Übergriffe, finanzielle Notlagen oder den plötzlichen Verlust eines Beziehungspartners hervorgerufen sind (L7050)
- **N-H13** (T54) A woman in hospital with a threatened pregnancy gets thorough medical care but little or no time for her fear and guilt. Clinics owe her that time too.  
  — Saltuari in Harms (ed.); > dass im Rahmen eines stationären Aufenthaltes eine umfangreiche medizinische Versorgung gewährleistet ist, aber wenig bis gar keine Zeit zur Verfügung steht, sich um die psychische und seelische Verfassung der Patientinnen zu kümmern. (L12167)
- **N-H14** (T57) How hard medical news is given, for example at an ultrasound, matters: Harms counts overwhelming news among the shocks that reach the unborn child. Doctors owe parents time and care with it.  
  — Harms; > Konfrontation mit überwältigenden medizinischen Nachrichten (zum Beispiel während Ultraschalluntersuchungen, wenn die Eltern die unerwartete Nachricht einer möglichen Behinderung des Kindes etc. erhalten) (L566)

**s-12-onset**

- **N-H15** (T51) Where a woman waits for an induction matters. Sophia heard other women screaming in pain next door until her own fear became unbearable. Clinics can spare women that.  
  — Diederichs, Mathea & Weiffen in Harms (ed.); > Sie hörte die anderen Frauen im Nebenraum vor Schmerzen in Furcht einflößender Weise schreien. (L7188)

**s-12-1**

- **N-H16** (T59) In labour a child needs its mother still in contact. When stress cuts her off, Harms says, babies later show they felt utterly alone. Keeping the mother supported keeps the child accompanied.  
  — Harms; > Geht die psychosomatische Abstimmung zwischen Mutter und Ungeborenem stressbedingt verloren, zeigen uns die Babys in den nachfolgenden Therapien, dass sie sich in diesen Momenten in den Geburten »mutterseelenallein« fühlten. (L576)

**s-12-2**

- **N-H17** (T58) A woman in labour should not suddenly lose the people who hold her. Harms names the end of the midwife’s shift and the partner’s collapse among what breaks the bond in birth.  
  — Harms; > Plötzliches Verschwinden und Wegfall wichtiger Bindungspersonen für die Mutter (Schichtende der unterstützenden Hebamme; emotionaler Kollaps der Partnerin oder des Partners oder Ähnliches) (L590)

**s-12-4**

- **N-H18** (T23) In the last phase of birth a woman needs protection from being stared at. One mother closed and lost the force to push when she felt all the staff looking at her naked body.  
  — Harms; > dass sie sich in der abschließenden Phase der Geburt nicht mehr habe öffnen können, als ihr plötzlich bewusst geworden sei, dass alle Ärzte, Hebammen und Krankenschwestern ihr auf den nackten Körper geschaut hätten. (L6476)

**s-12-instruments**

- **N-H19** (T24) A baby born with vacuum, forceps or hard pressure on the belly may fear touch on its head. Parents can learn to respect that and come to the head slowly.  
  — Harms; > Sie verstehen, dass das Baby sich vor weiteren schmerzhaften Berührungen in diesem Bereich seines Körpers fürchtet. (L6838)

**s-12-caesarean**

- **N-H20** (T13) When an emergency caesarean is announced, a mother needs more than matter-of-fact words: someone beside her. Petra read the danger in running nurses and grave faces and felt utterly alone.  
  — Harms; > Sie sagten es sehr sachlich, aber ich sah an den hektisch herum rennenden Schwestern und dem ernsten Gesichtern der Ärzte, dass es nicht gut um ihn stand. (L4513)
- **N-H21** (T12) After an emergency caesarean, mother and baby need to be together as soon as possible. One mother waited a whole day to hold her son, afraid he would die.  
  — Harms; > Einen ganzen Tag habe es gedauert, bis sie ihren Sohn das erste Mal in den Armen hielt. (L3429)
- **N-H22** (T51) After a caesarean a mother needs rest and care. Sophia was told the next day to get up and look after her baby alone, fainted, and had no support in hospital.  
  — Diederichs, Mathea & Weiffen in Harms (ed.); > Sie wurde nur einen Tag später aufgefordert aufzustehen und endlich die selbstständige Pflege ihres Kindes zu übernehmen. (L7196)

**s-13**

- **N-H23** (T03) Parents of a baby who cries for hours need someone to hold them. Harms met no mother or father in such a crisis without destructive fantasies toward the baby; saying them aloud helps.  
  — Harms; > In all den Jahren der Krisenbegleitung von Eltern und ihren schreienden Babys gab es nicht eine Mutter und einen Vater, die in den zugespitzten Phasen der Krise nicht auch destruktive Phantasien gegenüber dem Baby erlebt haben. (L921)
- **N-H24** (T09, T61) If a newborn has to be taken away for treatment, the mother must not be left alone and without news. Ellen waited two hours; she needed someone at her side.  
  — Harms; > Sie spürt, wie sehr sie diesen Trost und diesen Beistand gebraucht hätte, wie endlos und schrecklich das Warten auf ihr verschwundenes Neugeborenes war. (L6371)
- **N-H25** (T19) Midwives and children’s nurses on the maternity ward can give parents emotional first aid as part of routine care, from the first hours after birth.  
  — Harms; > Deshalb hat sich speziell für die Begleitung des Wochenbetts in der Klinik als sinnvoll erwiesen, wenn die beratenden Angebote der Emotionellen Ersten Hilfe ganz selbstverständlich von den zuständigen Hebammen und Kinderkrankenschwestern in die Pflegeroutine integriert werden. (L7120)
- **N-H26** (T25) A crying baby needs an adult who stays calm and close. Harms hears its cry as its first say: be with me, calm me, hold me, warm me, speak to me, feed me.  
  — Harms; > Sei bei mir! Beruhige mich! Halte mich! Wärme mich! Sprich mit mir! Nähre mich! (L1741)
- **N-H27** (T42) Newborns feel pain. Procedures during and after birth should not be done as if they did not; that is the clinic’s responsibility.  
  — Appleton in Harms (ed.); > Selbst heute noch werden Babys während und nach der Geburt vielen schmerzhaften und invasiven medizinischen Prozeduren unterzogen, so als ob sie keine Schmerzen empfinden könnten. (L1928)
- **N-H28** (T50, T53) A mother after a hard birth needs to be listened to for as long as she needs. Many fall silent when those around tire of hearing it, or tell them it is over.  
  — Diederichs, Mathea & Weiffen; Poerschke; in Harms (ed.); > So zeigt sich in der Praxis, dass Frauen unmittelbar nach der Geburt noch über ihr Erlebnis berichten, mit der Zeit wird dies für die Umwelt jedoch häufig zu einer Belastung, weshalb sie verstummen und das Erlebte abspalten (L7088)

**s-13-early**

- **N-H29** (T15) A baby born early may shrink from touch on hands and feet, where blood was taken. It needs to be asked where it wants to be touched first.  
  — Harms; > Bei diesen Kindern waren auch die Füße und Hände neuralgische Punkte, da sie hier häufig zum Zwecke von Blutentnahmen gestochen wurden. (L4422)
- **N-H30** (T16) Parents of a baby born early live through separations, operations and fear for its life, sometimes for months. They need care themselves, and fathers need to feel useful again.  
  — Harms; > Mehrfache Trennungen der Eltern von ihren Neugeborenen, beinahe ununterbrochene Auseinandersetzung mit den Gefahren von operativen und schmerzhaften Eingriffen für das Kind, sowie die ständige Angst um Leben und Gesundheit (L5223)


### Proposed Reflection items

In the JSON file as `items` (each with quote, gloss, source, `research` where the corpus holds something):

- s-11 (behaviour, T18): A baby who cries a great deal and is called “difficult” may, Harms holds, be carrying stress from before birth rather than an inborn temperament. Research: Studies of many pregnancies found, on average, small differences in children of mothers who worried more, sometimes even slightly higher scores; they could not separate pregnancy from later life (Buss 2010; DiPietro 2012).
- s-12-1 (relating, T59): In therapy, babies whose birth was overwhelming are said to show that they felt utterly alone in it, cut off from the mother when stress broke her contact.
- s-12-anaesthesia (relating, T40): After pethidine in labour, babies are said to feel cut off from their mothers and alone, their own awareness dulled. Research: In a Swedish study of 72 births, babies whose mothers had pethidine sucked well at the first feed far less often (8 of 40) than the others (23 of 32); groups were not assigned by chance and feelings were not measured (Righard and Alade 1990).
- s-12-instruments (body, T24): After vacuum, forceps or heavy pressure on the head, a baby may pull away and avoid the eyes as soon as hands come near its head.
- s-12-caesarean (behaviour, T21): Babies born by caesarean are said often to startle strongly at any sudden change of position, such as being lifted from the changing table.
- s-13 (behaviour, T06): A baby whose crying is always stopped with feeding, rocking or a dummy may stop crying altogether. Harms reads this quiet as protest given up, not contentment.
- s-13 (sentence, T41): A baby left to cry alone may go quiet because it has cut off, not because it is content. Adults later say: “My needs will never be met anyway.”
- s-across (body, T62): Babies who were overwhelmed early may stay stiff through the whole body; parents say they never quite nestle in, even in calm moments.
- s-across (body, T63): Not being able to let go or let oneself fall; expecting that others will not be there when they are needed.
- s-across (resource, T48): Parents are never so open to their own early hurts as through a child, a new pregnancy or a baby’s difficulties; Renggli sees healing for whole families in this.

### Proposed closing for the Reflection page

One paragraph (T29, T64), to stand beside note 49's closing:

> Thomas Harms, who has worked with crying babies and their parents for more than thirty years, writes that all of us know something
> of not being welcome, of the overwhelming pain of a birth, or of being alone in the sterile rooms of a newborn ward. What fails a
> beginning, he says, is not a private matter: it is a widespread social deafness to what unborn and newborn children need.

No opening is proposed: note 49's opening already says what Harms would say about the holder and the held.

## Voices

`/private/tmp/claude-503/w/voices/m9-harms.jsonl`, miner format, verified as the miner brief asks. Kept small and strict: a parent
speaking about the baby, or about her own labour, is not the child's voice (Ellen, Petra, Eva, Mira, Sophia, the mothers in T12, T28
are not carried as voices); a baby's behaviour carries an invented line only where the author narrates what that baby went through at
its beginning as its experience.

| id | chapter | kind | text | basis / setting |
| --- | --- | --- | --- | --- |
| V-H01 | 13 | verbatim, speaker a | "Das war wie ein Schlag hierhin (sie zeigte auf ihren Bauchnabel)" — "That was like a blow right here (she pointed to her navel)." | A client of R. D. Laing whose husband wanted a divorce (Laing 1976, p. 73), quoted by Appleton (KPS L1657, p. 53), who reads it as a body memory of a cord cut too early. Not a regression; the stage assignment is Appleton's |
| V-H02 | 7 | invented, speaker b | "I drilled in with my forehead and threw myself hard against her. She was carrying a lot of stress inside." | Appleton's case N. (KPS L2228, p. 68): the boring forehead movement he reads as implantation, the forceful throwing against the mother, and the mother's stress |
| V-H03 | 12 | invented, speaker b | "I was fighting, and it was a fight I could not win. I was stuck and could not go on." | Harms's case Leonie (VB L278, Kap. I): "Ein aussichtsloser Kampf, den sie nicht gewinnen kann. Sie zeigt uns mit ihrem Körper, dass sie bei ihrer Geburt feststeckte und nicht weiterkam." |
| V-H04 | 12 | invented, speaker b | "I was pushed on before I was ready. I was angry." | Appleton's case N. (KPS L2180, p. 67): anger at the rotation stage, "als ob er gedrängt worden war, bevor er sich dazu bereit gefühlt hatte" |

Not taken: Felix (EEH T23; same "stuck" theme as Leonie and an OCR-damaged passage), Daniel (KPS L5930–5980; the author's reading is
less explicit), Sofie (Bücher, KPS p. 83; kept out to keep chapter 12 small), Sandro (Käppeli: "Ich spüre die Verlassenheit des Kindes im
Uterus, aber auch die Verlassenheit im Brutkasten", KPS L3101: the therapist's own felt sense, not a narrated experience), Merkel's
cases (cranial-rhythm readings, no experience narrated), the mother N. writing about her son (a parent about the child).

## Research he cites

All second-hand here unless the corpus holds the study.

| cited | by | for | in the corpus? |
| --- | --- | --- | --- |
| Soet, Brack & Dilorio 2003 (34 % of 103 mothers report a traumatic birth at four weeks); Davies et al. 2008 (21.3 % of 211); Ayers & Pickering 2001, Creedy et al. 2000 (PTSD 1.5–5.6 %) | Diederichs et al., KPS p. 209–210 | how common a traumatic birth is | no (second-hand) |
| Goksan et al. 2015 (Oxford, fMRI: newborns' pain areas respond to a stimulus four times weaker than adults') | Appleton, KPS p. 61 | newborn pain | no |
| Chamberlain 1998 (newborns operated on without anaesthesia into the 1980s) | Appleton, KPS p. 61 | newborn pain | no |
| Klaus & Kennell (1983; rooming-in replaced rigorous separation) | Janus, KPS p. 41–42; EEH notes | the history of separation after birth | cited in note 24 (`cited`), primary not held |
| "Righart" (= Righard) on newborns crawling on the mother's belly | Harms, EEH p. 241, for babies after a caesarean "Bonding-Massage" | first hour | note 28 holds Righard & Alade 1990 (`measured`, not randomised): vaginal births, separation and pethidine; it says nothing about caesarean babies or massage |
| van den Bergh 2005; Evertz 2014 | Harms, KPS p. 29 | prenatal stress "proven" | note 43 holds the Van den Bergh cohort (standing C: one cohort, associations); Evertz held (catalogue §4), not checked here |
| Field 2004; Liu et al. 2015 (asthma); Phelan et al. 2015 | Diederichs et al., KPS p. 214 | maternal stress and the child | not checked; the illness predictions are kept out |
| Porges (polyvagal theory) | EEH 2016 foreword; Harms, KPS ch.; VB Kap. III | the physiology of safety | not held; not evaluated here |
| Levine (four criteria of the trauma reaction) | EEH p. 88 | shock in the mother | no |
| Bowlby, Ainsworth, Brisch (SAFE programme) | all three books | attachment | Brisch's books held (catalogue §4), not read for this note |
| Stern (father types, "Abschirmung von äußeren Anforderungen") | Poerschke, KPS p. 227 | the father's part | no |
| Meier-Gräwe / Wagenknecht, Ludwigshafen model (early help ≈ 34,000 € per child against ≈ 432,000 € or 1,159,000 €); Heckman & Masterov 2007; NZFH surveys | VB L1719; KPS p. 431–443 | economics of early help | no |
| Uvnäs-Moberg (oxytocin) | EEH p. 238; VB endnote 100 | breastfeeding and stress | note 35 holds Takahashi, Uvnäs-Moberg et al. 2021 (epidural and oxytocin in labour and infant sucking two days later), a related but different question |
| Emerson 1996, 2004; Terry 2009, 2014; Larimore & Farrant 1995 | Appleton, KPS | baby body language, birth stages | Terry held (note 04); Emerson partly (notes 01, 44) |
| Will Davis; Schleip and fascia research | VB Kap. IV | "plasmatic" contraction of connective tissue | no; the physiology is Harms's claim |

## Disagreements and limits

1. **Harms states the method is unproven.** "Der große Schwachpunkt des Arbeitsmodells liegt momentan in dem Mangel eines empirischen
   Nachweises für die Wirksamkeit des Ansatzes" (T32); the caesarean work is "lediglich … Einzelfallberichte" that "noch nicht
   verallgemeinert werden sollten" (T21); the clinical postpartum use needs "weitere wissenschaftliche Untersuchungen" (EEH L7143);
   why some babies need to cry out their story and others do not has "keine befriedigende Antwort" (T32). Käppeli: "keine empirisch
   fundierte Dokumentation" (T46).
2. **Prenatal stress yes, birth harm not shown** — Harms's own line (T36). Note 43 agrees on the direction but holds only cohort
   associations; Harms's words "toxischen Wirkung" and "Nachweis … mittlerweile vorliegt" are stronger than the data in the corpus. The s-11 item carries the
   research clause already used in `reflection.json`.
3. **Not regression first.** EEH does not seek healing in "Rückführung, Wiederholung und Durcharbeitung" (T33); the bond takes
   precedence over trauma work (VB L288); crying is accompanied only while the mother stays connected, and a stop signal is agreed
   (T34). This differs from the prenatal baby therapies of Emerson and Terry and from Castellino's birth re-enactment (notes 44, 48),
   which Harms himself describes as reconstructing and re-living (KPS p. 21). Appleton (in the same volume) supports re-enactment.
4. **Where the cause lies.** Harms: the sources are "sehr unterschiedlich", in child and adults, and mutually reinforcing (T05).
   Renggli in the same book puts the cause in the parents' own early wounds across generations (T48) and adds reincarnation (T68).
   Note 15 already recorded this contradiction.
5. **The owner's frame, compared.** Harms's answer to the guilt objection (T11) is the closest any author in the corpus comes to the
   owner's frame: name what happened, see what support was missing. Diederichs et al.: "die Mutter nicht pauschal zu verurteilen" (T50).
   Renggli's "Es gibt keine »schlechten « Eltern … nur traumatisierte Menschen" (T68) is the kind of formula the frame keeps out of
   viewer text. Merkel withholds his reading from the mother "Es würde die Mutter nur noch mehr belasten" (T67), the opposite of the
   owner's directness. Appleton asks therapists not to load parents with guilt ("Ich habe meinem Baby wehgetan", KPS L1975): compatible
   if it means no verdict, not silence.
6. **Not against intervention or carrying.** Harms supports carrying and breastfeeding on demand (T07); Greil warns against
   glorifying "natural" birth and demonising hospitals (T66); this sits with note 48 H95 (Renggli: an intervention can save a life).
7. **Overstatement in VB's closing chapter.** Early relational hurt is made "verantwortlich" for learning, love, immunity and
   psychosomatic illness (T65), and secure attachment is tied to the survival of democracy (VB L1739–1751). Kept out.
8. **Speculative physiology** in all three books (see "Not usable").

## Not usable / left out, and why

- **Predictions of illness or fate (note 48 reason 1):** Appleton's "Ängsten, Phobien, Zwangsverhalten und Gewaltausbrüchen" from
  unheard birth stories (KPS L1756, after Share 1994) and chronic fatigue syndrome from "good baby syndrome" (KPS L1960);
  Diederichs et al. on asthma and "schwerer Erkrankungen" after maternal stress (KPS L7255); Renggli's murderer who "wurde mit
  hoher Wahrscheinlichkeit in einer tödlichen Weise an seinem Lebensanfang verletzt" (KPS L4441–4443); VB's closing claims (T65);
  Keil's first cry as testimony of "höllischen Angst" (EEH L463); Janov's "Ich schaffe es nicht alleine" as a lasting result of
  every intervention (via Diederichs, KPS L7261; already H87 in note 48).
- **Doubtful or unsupported physiology (reason 2):** crying as release of experiences "im Zellgedächtnis gespeicherten" (T30, kept as a
  reading only); "entgiftende Verdauungsreaktionen" and sour, foul-smelling sweat after rebonding sessions (EEH L6126–6136); the
  unborn child's "Plasmastruktur" contracting and losing fluid after rejection, with "neuesten Forschungen" said to prove it (VB
  L632); Merkel's skull bones "bis ins hohe Alter frei beweglich" and the cranial rhythm stopping when a family shock is mentioned
  (T67); Käppeli's epidural drug passing "über verletzte Blutgefäße" and the pelvis said to be "gelähmt" in children (KPS L3170–3172); the
  "info-energetische Nabelschnur" between helper and mother (EEH p. 150–153; a working image, not anatomy); the caesarean "Wachküssen"
  massage said to make newborns crawl "genauso, wie … Righart … beschrieben hat" (EEH L7280; see "Research").
- **Labels (reason 3):** "narzisstische Persönlichkeitselemente" (EEH L918), "Schizoide" (VB L628), "einen gewissen Masochismus" said of a mother (KPS
  L2254); "Schreibaby" is rendered "a baby who cries a lot" in viewer text.
- **Already in the corpus:** Appleton's birth-step themes (note 48 H67, H72, H74, H78); Käppeli's Jane English line and Bücher's
  Leitgedanken (note 15, re-located here only where used: T22, T45); Renggli's "Niemand zu Hause" (note 15, withheld there and here).
- **Not for the journey:** toddler work (EEH p. 242–244), video micro-analysis, BMIA, BMC, Aucouturier, functional relaxation,
  Tomatis, the heart, eye and ear segments of VB (Kap. VI–XII): adult or later-childhood technique.

## Verification

Script `python3 -I` (`$TMPDIR/h50/v.py` with the data in `d.py`; proposal files built and checked by `b.py`): each extract is read
line by line (form feeds removed for EEH and KPS), whitespace collapsed, and every quotation searched as an exact string in the joined
text; if not found, again in a second joining in which a line-final hyphen after a letter followed by a lower-case line start is
removed (marked "hyph"). ` … ` in a voice basis is a gap of up to 400 characters. No other normalisation: guillemets, their stray
spaces and dashes are kept as in the extract. The line is the extract line where the match starts; `x` the number of occurrences; the
page (EEH, KPS) is the file page from the form feeds minus 2; the section is the book's heading above the line (EEH), the chapter from
the table of contents (KPS), or the nearest "Kapitel" and section line (VB). `b.py` also checks the proposal files: every needs and item
quote located; needs text ≤ 35 words, item text ≤ 30, quotes ≤ 40; every `section` a section id of `tools/data/reflection.json`; the JSON
parses; voice texts within the brief's limits (verbatim ≤ 60 words, invented ≤ 35, basis ≤ 80), located at the stated line, and their
openings not in `voices/EXISTING.txt`. German strings quoted in the prose sections of this note were checked the same way. Result:
**0 failures** (128 quotations in T01–T68, 30 needs quotes, 10 item quotes, 4 voices).

```
T01   quote OK  EEH L174   x1      "Genährt-, Gewärmt-, Gehalten-, Angeschaut- und Berührtwerden.…"
T01   also  OK  EEH L180   x1      "Alles, was nötig ist, um ein Baby glücklich zu machen, ist ein liebe…"
T02   quote OK  EEH L225   x1 hyph "Die wichtigste Botschaft der EEH lautet somit: Aufbau von Bindungssi…"
T02   also  OK  EEH L3519  x1      "Selbstanbindung verstehen wir als einen inneren Dialog mit dem bestä…"
T02   also  OK  EEH L3514  x1      "Um den Anderen zu spüren, musst du dich selbst spüren!…"
T03   quote OK  EEH L921   x1      "In all den Jahren der Krisenbegleitung von Eltern und ihren schreien…"
T03   also  OK  EEH L912   x1      "Hilflosigkeit, Ohnmacht und Verzweiflung sind deshalb bei exzessiven…"
T04   quote OK  EEH L931   x1      "Viele Mütter beschreiben die Körperempfindung, als hätten sie einen …"
T04   also  OK  EEH L965   x1      "Welchen Körper meinen Sie?…"
T05   quote OK  EEH L1805  x1 hyph "So kann die Regulationsstörung der erwachsenen Bezugspersonen durch …"
T05   also  OK  EEH L1820  x1      "Verfügen die Eltern über eine stabile Paarbeziehung, ein gutes sozia…"
T06   quote OK  EEH L1926  x1      "Werden die Botschaften des Säuglings nicht verstanden, ist es gezwun…"
T06   also  OK  VB  L1747  x1      "Der Protest des Kindes verhallt ungehört und die Folge ist, dass es …"
T07   quote OK  EEH L1932  x1      "Ich unterstütze aktiv das Tragen der Säuglinge, ich setze mich für d…"
T08   quote OK  EEH L1918  x1      "Dort, wo es seinen Kummer über die wochenlange Trennung von seiner M…"
T09   quote OK  EEH L6371  x1 hyph "Sie spürt, wie sehr sie diesen Trost und diesen Beistand gebraucht h…"
T09   also  OK  EEH L6368  x1      "Ich werde bei dir sein. Du bist nicht allein.…"
T09   also  OK  EEH L2470  x1 hyph "Ich war wie in Watte eingehüllt, verschwunden in eine ferne Welt…"
T10   quote OK  EEH L6447  x1      "Indem die jeweilige Mutter erkennt, dass sie sich heute in den ohnmä…"
T11   quote OK  EEH L6430  x1 hyph "durch die Anerkennung, dass sie nur auf der Basis bestimmter Unterst…"
T12   quote OK  EEH L3429  x1      "Einen ganzen Tag habe es gedauert, bis sie ihren Sohn das erste Mal …"
T12   also  OK  EEH L3431  x1 hyph "In den ersten Tagen habe er beinahe nur geschlafen und insgesamt sei…"
T12   also  OK  EEH L3437  x1      "Sie machte sich enorme Vorwürfe, dass sie in der Klinik ihrem Sohn k…"
T13   quote OK  EEH L4513  x1      "Sie sagten es sehr sachlich, aber ich sah an den hektisch herum renn…"
T13   also  OK  EEH L4503  x1      "Es geht mir gut, wenn ich die Hand in meinem Rücken spüre. Sie erinn…"
T14   quote OK  EEH L3892  x1      "Wer die Sprache der Babys sprechen möchte, muss langsam werden!…"
T14   also  OK  EEH L3971  x1 hyph "Aus diesem Grunde raten wir Eltern in den Beratungen, eine Art Puffe…"
T15   quote OK  EEH L4422  x1      "Bei diesen Kindern waren auch die Füße und Hände neuralgische Punkte…"
T15   also  OK  EEH L4428  x1      "Ja, in der Tat, ich frage die Babys.…"
T16   quote OK  EEH L5223  x1      "Mehrfache Trennungen der Eltern von ihren Neugeborenen, beinahe unun…"
T16   also  OK  KPS L5620  x1      "So teilen viele Väter mit, dass sie, nach langen Phasen der Handlung…"
T17   quote OK  EEH L7070  x1      "So erleben viele werdende Mütter die Schwangerschaft als einen übera…"
T17   also  OK  EEH L5133  x1      "In diesem Fall ist es optimal, wenn der werdende Vater in diesen Pro…"
T17   also  OK  EEH L7100  x1      "sich öfter Ruhephasen gönnen und sich Unterstützung organisieren, we…"
T18   quote OK  EEH L7050  x1      "chronischer Stress von Schwangeren - und hierbei spielt es keine Rol…"
T18   also  OK  EEH L7055  x1      "Vieles spricht mittlerweile dafür, dass das, was bisher als »schwier…"
T19   quote OK  EEH L7111  x1      "ändert dies nichts an der Heftigkeit der emotionalen Not, welche jun…"
T19   also  OK  EEH L7120  x1      "Deshalb hat sich speziell für die Begleitung des Wochenbetts in der …"
T19   also  OK  EEH L5720  x1      "Die Mutter erhält jene achtsame Zuwendung, die sie auch im Kontakt m…"
T20   quote OK  EEH L7149  x1 hyph "Viele Stillprobleme sind Folge einer negativen Verkettung von anhalt…"
T21   quote OK  EEH L7220  x1      "Immer mehr Hinweise verdichten sich, dass die Kaiserschnitt-Entbindu…"
T21   also  OK  EEH L7236  x1 hyph "Auch in der späteren Säuglingszeit reicht bei diesen Kindern häufig …"
T21   also  OK  EEH L7291  x1 hyph "Momentan handelt es sich hier lediglich um beeindruckende Einzelfall…"
T22   quote OK  EEH L7266  x1      "Zweitens, die primäre Bondingbegleitung der Väter in der unmittelbar…"
T22   also  OK  KPS L3678  x1 hyph "Beim Kaiserschnitt geht es um die Begrüßung eines neuen Menschen, ni…"
T23   quote OK  EEH L6476  x1      "dass sie sich in der abschließenden Phase der Geburt nicht mehr habe…"
T24   quote OK  KPS L5812  x1 hyph "So können selbst sanfte Berührungen der Schädelpartie bei Säuglingen…"
T24   also  OK  EEH L6838  x1      "Sie verstehen, dass das Baby sich vor weiteren schmerzhaften Berühru…"
T25   quote OK  EEH L6911  x1      "Das Kind benötigt einen Erwachsenen, der in sich ruht, der in Verbin…"
T25   also  OK  VB  L1741  x1      "Sei bei mir! Beruhige mich! Halte mich! Wärme mich! Sprich mit mir! …"
T25   also  OK  VB  L1747  x1      "Wenn wir Babys versagen, sich mitzuteilen, bedeutet das, dass wir ih…"
T26   quote OK  EEH L6966  x1      "Aus diesem Grunde bin ich auch der Ansicht, dass angehende Eltern-Ba…"
T26   also  OK  EEH L7009  x1      "Versuchen Sie nicht perfekt zu sein!…"
T27   quote OK  EEH L7426  x1      "in einer Kultur, in der seit vielen Jahrhunderten die verfrühte Tren…"
T27   also  OK  EEH L7444  x1 hyph "Um diesen Schritt zu gehen, benötigen Eltern jede nur erdenkliche Un…"
T27   also  OK  EEH L7434  x1      "benötigen wir neue gesellschaftliche Netzwerke und Foren für Eltern.…"
T28   quote OK  EEH L295   x1      "Durch die Schreie des Kindes werden die Eltern unbewusst an ihre »ni…"
T28   also  OK  EEH L6569  x1      "Ich habe versucht, ihn anzusprechen, habe ihn angeschrien, weil ich …"
T28   also  OK  EEH L6607  x1      "Es sind die Schreie meines Vaters, der nach seinen Kneipenbesuchen n…"
T29   quote OK  EEH L404   x1      "Wir alle wissen aus unseren eigenen Biografien etwas von dem Nicht-W…"
T30   quote OK  EEH L346   x1 hyph "Es ist zugleich auch ein körperliches Erinnern des Babys, in dem die…"
T30   also  OK  EEH L354   x1      "dass die Eltern der Babys dieses Mal emotional verfügbar, anwesend u…"
T31   quote OK  EEH L5193  x1      "Erst wenn die Gefahr einer mütterlichen Selbstmordgefährdung oder ei…"
T32   quote OK  EEH L7466  x1      "Der große Schwachpunkt des Arbeitsmodells liegt momentan in dem Mang…"
T32   also  OK  EEH L6939  x1      "Bis heute gibt es keine befriedigende Antwort auf diese Frage.…"
T33   quote OK  EEH L836   x1 hyph "Anders als in vielen prä- und perinatalen Ansätzen der Säuglingsther…"
T33   also  OK  VB  L288   x1      "Das Prinzip lautet dabei, dass die Bewahrung der gesicherten Bindung…"
T34   quote OK  EEH L5921  x1      "In der praktischen Arbeit mit eher ressourcenschwachen Eltern ist es…"
T34   also  OK  EEH L5917  x1      "Nicht das Ausweinen und stundenlange Halten ist das Ziel dieses Vorg…"
T35   quote OK  EEH L466   x1      "denn im nächsten Augenblick gewinnen wir in der Umarmung durch die M…"
T36   quote OK  KPS L769   x1 hyph "Während der wissenschaftliche Nachweis der toxischen Wirkung von chr…"
T37   quote OK  KPS L5925  x1      "aber auch, welche Unterstützung sie benötigt hätten, um den Geburtsp…"
T37   also  OK  KPS L843   x1      "dass sich die Eltern im Rahmen der therapeutischen Regressionen ihre…"
T38   quote OK  KPS L2160  x1      "Obwohl beide noch nicht zum Stillen bereit waren, versuchte ihn das …"
T39   quote OK  KPS L2183  x1      "Viele Kinder und Erwachsene, deren Geburten eingeleitet oder beschle…"
T39   also  OK  KPS L2186  x1 hyph "Sie empfinden dann vielleicht selbst eine sanfte Ermutigung als gewa…"
T40   quote OK  KPS L2204  x1      "Durch das Penthidin fühlen sich Babys von ihren Müttern getrennt und…"
T41   quote OK  KPS L1955  x1      "Das Baby wird ruhig, aber nicht, weil es nun zufrieden ist, sondern …"
T41   also  OK  KPS L1961  x1      "»Meine Bedürfnisse werden sowieso nie erfüllt werden«…"
T42   quote OK  KPS L1928  x1 hyph "Selbst heute noch werden Babys während und nach der Geburt vielen sc…"
T42   also  OK  KPS L1931  x1 hyph "Eine jüngere Studie der Universität Oxford konnte jedoch belegen, da…"
T43   quote OK  KPS L1993  x1      "Für viele Eltern ist es das erste Mal, dass sie voneinander erfahren…"
T44   quote OK  KPS L2247  x1      "Sie konnte ihm auch ihr Bedauern darüber zeigen, dass es ihr nicht m…"
T44   also  OK  KPS L2255  x1      "schlug ich ihr vor, sich noch etwas Unterstützung für sich selbst zu…"
T45   quote OK  KPS L2457  x1      "Väter unterschätzen oftmals die Wichtigkeit ihrer Rolle in der Bindu…"
T45   also  OK  KPS L2642  x1      "Eine Mutter oder ein Vater, die gut für sich selbst sorgen, können s…"
T45   also  OK  KPS L2493  x1      "Jeder Mensch ist so willkommen, wie er ist.…"
T46   quote OK  KPS L3210  x1      "Die Berührungen sind zweckgerichtet und müssen schnell ausgeführt we…"
T46   also  OK  KPS L2961  x1      "Meine Ausführungen sind keine empirisch fundierte Dokumentation.…"
T47   quote OK  KPS L3064  x1      "Die Eltern haben ihn regelmäßig besucht und sind auch oft mehrere Nä…"
T47   also  OK  KPS L3114  x1      "Sandro braucht sehr viel Zeit anzukommen.…"
T48   quote OK  KPS L4550  x1      "Ein Baby weint die Tränen seiner Eltern.…"
T48   also  OK  KPS L4517  x1 hyph "Eltern sind nie so offen wie durch die Existenz eines Kindes, einer …"
T49   quote OK  KPS L4616  x1      "Sehr bald jedoch merkt sie, dass sie in dieser Rolle überfordert ist…"
T50   quote OK  KPS L7088  x1      "So zeigt sich in der Praxis, dass Frauen unmittelbar nach der Geburt…"
T50   also  OK  KPS L7087  x1      "Diese Dynamik gilt es zu verstehen und die Mutter nicht pauschal zu …"
T51   quote OK  KPS L7188  x1      "Sie hörte die anderen Frauen im Nebenraum vor Schmerzen in Furcht ei…"
T51   also  OK  KPS L7196  x1 hyph "Sie wurde nur einen Tag später aufgefordert aufzustehen und endlich …"
T51   also  OK  KPS L7208  x1 hyph "Sie war ohne jegliche Unterstützung im Krankenhaus…"
T51   also  OK  KPS L7287  x1      "Sophias Freund entlastete sie ebenfalls, wo er nur konnte, und ging …"
T52   quote OK  KPS L7671  x1      "Gerade in der Schwangerschaft und in der Zeit rund um die Geburt bra…"
T52   also  OK  KPS L7667  x1 hyph "Als primäre väterliche Aufgaben versteht er die Beschützung der Mutt…"
T53   quote OK  KPS L7970  x1 hyph "Beschwichtigende Aussagen wie »jetzt stell dich doch nicht so an, es…"
T54   quote OK  KPS L12167 x1 hyph "dass im Rahmen eines stationären Aufenthaltes eine umfangreiche medi…"
T55   quote OK  VB  L1719  x1      "kommt Meier-Gräwe zum Ergebnis, dass die Kosten bei früh einsetzende…"
T55   also  OK  KPS L14869 x1      "Dass sich diese Finanzierungspraxis nicht auszahlt, sondern im Gegen…"
T56   quote OK  VB  L1737  x1      "Mittlerweile werden in den Südtiroler Kliniken mehr als 1000 kostenf…"
T56   also  OK  VB  L1737  x1      "dass die Entscheidung für dieses richtungsweisende Projekt aus der r…"
T57   quote OK  VB  L558   x1      "Transgenerationale Ablehnung der Beziehung der Eltern durch die Ursp…"
T57   also  OK  VB  L566   x1      "Konfrontation mit überwältigenden medizinischen Nachrichten (zum Bei…"
T57   also  OK  VB  L554   x1      "Frühe Blutungen und Ungewissheit, ob das Ungeborene überleben wird…"
T57   also  OK  VB  L562   x1      "Anhaltende Ängste aufgrund eines vorangegangenen Kindsverlustes in a…"
T58   quote OK  VB  L590   x1      "Plötzliches Verschwinden und Wegfall wichtiger Bindungspersonen für …"
T58   also  OK  VB  L584   x1      "Einsatz des Kristeller-Handgriffs, vor allem in Kombination mit mang…"
T59   quote OK  VB  L576   x1      "Geht die psychosomatische Abstimmung zwischen Mutter und Ungeborenem…"
T60   quote OK  VB  L278   x1      "Sie zeigt uns mit ihrem Körper, dass sie bei ihrer Geburt feststeckt…"
T60   also  OK  VB  L272   x1      "Irgendwann habe die Mutter nicht mehr gekonnt, man habe sie geschnit…"
T61   quote OK  VB  L1395  x1      "Ich habe gespürt, dass ich nichts machen kann, und ich hatte einen M…"
T61   also  OK  VB  L1387  x1      "Ihr Mann war zwar auf dem Weg, aber erst zehn Minuten später bei ihr…"
T62   quote OK  VB  L620   x1      "Liegen sie in dieser Verfassung auf dem Körper ihrer Eltern, beschre…"
T63   quote OK  VB  L646   x1      "Die Unfähigkeit, loszulassen oder sich fallen zu lassen, ist Folge e…"
T63   also  OK  VB  L602   x1      "Diese strukturelle Bindungsangst beinhaltet die negative Erwartung, …"
T64   quote OK  VB  L1749  x1      "Diese Konflikte sind keine Privatsache. Sie sind Ausdruck einer weit…"
T65   quote OK  VB  L1713  x1      "Für diese Phänomene sind die Auswirkungen brüchiger und stressreiche…"
T66   quote OK  KPS L9715  x1 hyph "Die Glorifizierung der »natürlichen « Geburt ebenso wie die Dämonisi…"
T67   quote OK  KPS L12989 x1      "Die Schädelknochen bleiben bis ins hohe Alter frei beweglich.…"
T67   also  OK  KPS L13851 x1      "Ich sage der Mutter nicht, dass ich dies an Sandras Körperbewegung b…"
T68   quote OK  KPS L4438  x1      "Es gibt keine »schlechten « Eltern oder »böse« Großeltern, sondern e…"
N-H01 need  OK  EEH L180   x1      "Alles, was nötig ist, um ein Baby glücklich zu machen, ist ein liebe…"
N-H02 need  OK  EEH L225   x1 hyph "Die wichtigste Botschaft der EEH lautet somit: Aufbau von Bindungssi…"
N-H03 need  OK  EEH L1820  x1      "Verfügen die Eltern über eine stabile Paarbeziehung, ein gutes sozia…"
N-H04 need  OK  EEH L6430  x1 hyph "durch die Anerkennung, dass sie nur auf der Basis bestimmter Unterst…"
N-H05 need  OK  EEH L5720  x1      "Die Mutter erhält jene achtsame Zuwendung, die sie auch im Kontakt m…"
N-H06 need  OK  EEH L7444  x1 hyph "Um diesen Schritt zu gehen, benötigen Eltern jede nur erdenkliche Un…"
N-H07 need  OK  VB  L1719  x1      "kommt Meier-Gräwe zum Ergebnis, dass die Kosten bei früh einsetzende…"
N-H08 need  OK  VB  L1737  x1      "Mittlerweile werden in den Südtiroler Kliniken mehr als 1000 kostenf…"
N-H09 need  OK  VB  L558   x1      "Transgenerationale Ablehnung der Beziehung der Eltern durch die Ursp…"
N-H10 need  OK  KPS L2247  x1      "Sie konnte ihm auch ihr Bedauern darüber zeigen, dass es ihr nicht m…"
N-H11 need  OK  EEH L7070  x1      "So erleben viele werdende Mütter die Schwangerschaft als einen übera…"
N-H12 need  OK  EEH L7050  x1      "chronischer Stress von Schwangeren - und hierbei spielt es keine Rol…"
N-H13 need  OK  KPS L12167 x1 hyph "dass im Rahmen eines stationären Aufenthaltes eine umfangreiche medi…"
N-H14 need  OK  VB  L566   x1      "Konfrontation mit überwältigenden medizinischen Nachrichten (zum Bei…"
N-H15 need  OK  KPS L7188  x1      "Sie hörte die anderen Frauen im Nebenraum vor Schmerzen in Furcht ei…"
N-H16 need  OK  VB  L576   x1      "Geht die psychosomatische Abstimmung zwischen Mutter und Ungeborenem…"
N-H17 need  OK  VB  L590   x1      "Plötzliches Verschwinden und Wegfall wichtiger Bindungspersonen für …"
N-H18 need  OK  EEH L6476  x1      "dass sie sich in der abschließenden Phase der Geburt nicht mehr habe…"
N-H19 need  OK  EEH L6838  x1      "Sie verstehen, dass das Baby sich vor weiteren schmerzhaften Berühru…"
N-H20 need  OK  EEH L4513  x1      "Sie sagten es sehr sachlich, aber ich sah an den hektisch herum renn…"
N-H21 need  OK  EEH L3429  x1      "Einen ganzen Tag habe es gedauert, bis sie ihren Sohn das erste Mal …"
N-H22 need  OK  KPS L7196  x1 hyph "Sie wurde nur einen Tag später aufgefordert aufzustehen und endlich …"
N-H23 need  OK  EEH L921   x1      "In all den Jahren der Krisenbegleitung von Eltern und ihren schreien…"
N-H24 need  OK  EEH L6371  x1 hyph "Sie spürt, wie sehr sie diesen Trost und diesen Beistand gebraucht h…"
N-H25 need  OK  EEH L7120  x1      "Deshalb hat sich speziell für die Begleitung des Wochenbetts in der …"
N-H26 need  OK  VB  L1741  x1      "Sei bei mir! Beruhige mich! Halte mich! Wärme mich! Sprich mit mir! …"
N-H27 need  OK  KPS L1928  x1 hyph "Selbst heute noch werden Babys während und nach der Geburt vielen sc…"
N-H28 need  OK  KPS L7088  x1      "So zeigt sich in der Praxis, dass Frauen unmittelbar nach der Geburt…"
N-H29 need  OK  EEH L4422  x1      "Bei diesen Kindern waren auch die Füße und Hände neuralgische Punkte…"
N-H30 need  OK  EEH L5223  x1      "Mehrfache Trennungen der Eltern von ihren Neugeborenen, beinahe unun…"
T18   item  OK  EEH L7055  x1      "Vieles spricht mittlerweile dafür, dass das, was bisher als »schwier…"
T59   item  OK  VB  L576   x1      "Geht die psychosomatische Abstimmung zwischen Mutter und Ungeborenem…"
T40   item  OK  KPS L2204  x1      "Durch das Penthidin fühlen sich Babys von ihren Müttern getrennt und…"
T24   item  OK  KPS L5812  x1 hyph "So können selbst sanfte Berührungen der Schädelpartie bei Säuglingen…"
T21   item  OK  EEH L7236  x1 hyph "Auch in der späteren Säuglingszeit reicht bei diesen Kindern häufig …"
T06   item  OK  VB  L1747  x1      "Der Protest des Kindes verhallt ungehört und die Folge ist, dass es …"
T41   item  OK  KPS L1955  x1      "Das Baby wird ruhig, aber nicht, weil es nun zufrieden ist, sondern …"
T62   item  OK  VB  L620   x1      "Liegen sie in dieser Verfassung auf dem Körper ihrer Eltern, beschre…"
T63   item  OK  VB  L646   x1      "Die Unfähigkeit, loszulassen oder sich fallen zu lassen, ist Folge e…"
T48   item  OK  KPS L4517  x1 hyph "Eltern sind nie so offen wie durch die Existenz eines Kindes, einer …"
voice ch13 OK  KPS L1657  x1 verb      "Das war wie ein Schlag hierhin (sie zeigte auf ihren Bauchna…" not in EXISTING.txt
voice ch7  OK  KPS L2228  x1 inve hyph "Dazu gehört eine bohrende Bewegung der Stirn, entweder gegen…" not in EXISTING.txt
voice ch12 OK  VB  L278   x1 inve      "Es hört sich jetzt an, als würde Leonie kämpfen. Ein aussich…" not in EXISTING.txt
voice ch12 OK  KPS L2180  x1 inve hyph "Als sich N. in die Rotationsphase bewegte, drückte er mit se…" not in EXISTING.txt
prose: 77 German strings quoted in the prose sections located (pc.py), 0 failures
```
