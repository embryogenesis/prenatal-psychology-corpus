<!-- SPDX-License-Identifier: CC0-1.0 -->

# Medical fact sheet 1 — gametes, tract, fertilisation, the first day (textbook reading)

Register throughout: `morphological`. Warrants as in `README.md`. Settings:
**[TB]** textbook statement with no cited basis (warrant `claimed` at textbook
authority); **[HV]** woman/man in vivo; **[HT]** human in vitro (IVF/ICSI);
**[A:species]** animal. Ages post-fertilisation unless marked. This sheet
deepens note 07 (`07-embryology-fact-base.md`); it does not repeat
its primary-literature rows, which remain the better source wherever they exist.

Locators: Sadler `p. N` = printed page (pdf page − 22, from form-feed counts;
the `indd` footers sit mid-page in the two-column extraction). Moore `pdf p. N`
(no printed page numbers survive in the extraction). Singh `p. N` = printed page
(pdf p. − 13). Williams `pdf p. N`. Larsen and Carlson are EPUB: chapter +
section heading. Every quotation below was matched in `library/flat/` with
`flatgrep.py`.

**Headline.** None of the seven modern or mid-century textbooks cites a
primary source for any number in this stretch. They copy round values from
each other and contradict each other and themselves (follicle size, oocyte
count at puberty, viability, where the acrosome reaction happens, whether the
tail enters). For the atlas they are good for *structure and vocabulary*,
weak for *numbers*, and nearly silent on *appearance and motion*. Where note 07
has a human primary measurement, it outranks every textbook value here.

## 1. Sources read

| id | book | file | read how |
| --- | --- | --- | --- |
| LAR | G. C. Schoenwolf, S. B. Bleyl, P. R. Brauer, P. H. Francis-West, *Larsen's Human Embryology*, 6th ed., Elsevier 2021 | `anat/larsen-human-embryology-6e-2021.txt` (EPUB) | ch. 1 "Gametogenesis, Fertilization, and First Week" read in full (lines 1484–2516, incl. clinic and research boxes); ch. 16 searched for adult duct and gland anatomy (it has only developmental material). Reading list cites reviews and Ohto et al. 2016 (IZUMO1–JUNO structure); no in-line citations |
| CAR | B. M. Carlson, *Human Embryology and Developmental Biology* (edition as in file) | `anat/carlson-human-embryology-developmental-biology.txt` (EPUB) | ch. 1 "Getting Ready for Pregnancy" (lines 357–899) and ch. 2 "Transport of Gametes and Fertilization" (901–1433) in full; ch. 3 to the first cleavage (1435–1467). Tables 1.1/1.2 bodies and the sperm numbers inside Fig. 2.3 are images, not extracted. Chapter reference lists name primary works (Baker 1970, Clermont 1963, Wassarman 1988, Schuh & Ellenberg 2008, Veeck) but rarely at the statement |
| SAD | T. W. Sadler, *Langman's Medical Embryology*, 15th ed., Wolters Kluwer 2023 | `morph/sadler.txt` (PDF) | ch. 2 "Gametogenesis" pp. 14–34 in full except the chromosome-abnormality pages (captions only); ch. 3 pp. 35–44 in full to the first cleavage. No citations |
| MOO | K. L. Moore, T. V. N. Persaud, M. G. Torchia, *Embryologie*, German 6th ed., Elsevier | `morph/moorede.txt` (PDF) | Kap. 1 "Einführung" (incl. §1.1.1 Begriffsdefinitionen) and Kap. 2 "Erste Woche" to §2.8 Furchung in full (pdf pp. 11–49, summary p. 52). Image credits only; no citations in the text |
| SIN | I. Singh, *Human Embryology* (print files 2017) | `anat/singh-human-embryology.txt` (PDF) | ch. 3 "Reproductive System, Gametogenesis, Ovarian and Menstrual Cycles" (pp. 22–44) and ch. 4 "Fertilization…" to the end of cleavage (pp. 45–54) in full; Table 4.2 (p. 58). No citations |
| WIL | P. L. Williams, C. P. Wendell-Smith, S. Treadgold, *Basic Human Embryology*, 1966 | `anat/williams-basic-human-embryology-1966.txt` | sections Spermatogenesis → Cleavage (pdf pp. 28–42) read; OCR of two-column plates, sentences interleaved in the female-tract column — some passages unquotable |
| WEB | J. Webster, S. de Wreede, *Embryology at a Glance*, 2016 | `anat/webster-embryology-at-a-glance-2016.txt` | chs. 8–11 (pp. 16–22) read |
| GUR | A. Gurwitsch, *Atlas und Grundriss der Embryologie*, 1907 | `anat/gurwitsch-atlas-embryologie-1907.txt` | sampled: egg coats (p. 20), sperm (pdf p. 54), fertilisation (pp. 33–36) |
| LEH | F. E. Lehmann, *Einführung in die physiologische Embryologie*, 1945 | `anat/lehmann-physiologische-embryologie-1945.txt` | sampled: sea-urchin cortex (p. 83), amphibian rotation and grey crescent (pp. 161–165) |

How the reading was done: LAR read by me; CAR, SAD, MOO and SIN/WIL/WEB/GUR/LEH
each read whole-chapter by a parallel reader under the same protocol. Every
quotation was flatgrep-checked by the reader; all LAR quotations and 38
load-bearing quotations from the other books were re-checked in a second
pass, all found (Sadler's "300 to 500 reach the site of fertilization" is
interrupted by a page footer and is given as paraphrase). Note-07 Sadler citations re-checked: all correct, with two locator
refinements (§4).

Not read: Larsen ch. 16 adult anatomy (does not exist there); Carlson Table
1.1/1.2 (images). Both flat and extracted copies exist for all files used.

## 2. Structures

Each entry: shape · size · number · appearance · function · sources ·
disagreements. "No source gives" means none of the nine books.

### 2.1 Testis and seminiferous tubule
- **Shape/size**: testis oval, oblique in the scrotum, three coats (tunica vaginalis, albuginea, vasculosa); "250–300 lobules", each with "2–4 tightly coiled seminiferous tubules" (SIN p. 23–25; WIL: 1–3 per lobule); a tubule "when uncoiled is about 70–80 cm (2 feet) in length" (SIN). 10–20 efferent ductules to the epididymal head (SIN). Testis dimensions: no source gives. [TB] `claimed`.
- **Epithelium**: spermatogonia under the basement membrane in pockets between Sertoli cells; cells move from base to lumen as they mature; whole clones joined by cytoplasmic bridges (LAR § Male Germ Cells Are Translocated…; SAD Fig. 2.22; CAR). Sertoli cells ~30 % of epithelial volume (CAR Box 1.1); tight junctions = blood-testis barrier. Leydig cells "14–21 microns" (SIN).
- **Appearance**: SIN p. 28 "type A spermatogonia are dark and type B are pale in color" (in stained sections; SAD Fig. 2.22 labels "Type A dark", "Type A pale"); spermatocytes "Large polyhedral cells with clear nuclei" (SIN); newborn germ cells "large, pale cells" (SAD p. 29). Only histological-stain appearance; no natural colour.
- **Waves**: ~4 synchronous waves per local region of human tubule (LAR § Continual Waves…); WIL: seminiferous cycle "16 days", sperm reaches the lumen "three full cycles later".
- **Duration of spermatogenesis** — disagreement: LAR "about 74 days"; SAD "approximately 74 days" with "approximately 300 million sperm cells are produced daily" (p. 32); CAR "64 days" (meiosis I prophase 24 d, meiosis II ~8 h); SIN "64–74 days" (16 + 24 + 24 d); WEB "around 64 days"; MOO "etwa zwei Monate" (prophase I 24 d; SAD: 22 d). All [TB]; CAR lists Clermont 1963 (the classical 64-day source) without citing it at the statement.

### 2.2 Epididymis, vas deferens, glands, semen
- **Epididymis**: LAR "15- to 20-foot long highly coiled duct" (≈ 4.6–6.1 m; conversion ours); CAR "6 m in the human", sperm "spend about 12 days" in it; WEB "During the next week they descend within the epididymis and become motile". Tail is the store (WIL "principal storehouse"; MOO "Schwanzabschnitt"). Motility: sperm leave the testis "nonmotile" (CAR); SAD "obtain full motility in the epididymis" (p. 32) vs MOO "während ihrer Speicherung im Nebenhoden noch unbeweglich" (pdf p. 40; gloss: still immotile while stored in the epididymis), motile only in the ejaculate — **contradiction** (both can be true: motile-capable but quiescent in storage, as WIL says: non-motile in storage from acid metabolites). [TB].
- **Vas deferens**: thick muscular wall, peristalsis moves sperm "sehr schnell" (MOO pdf p. 39). Dimensions: no source gives. WIL: its ampulla is a "secondary sperm store".
- **Emission order** (WIL pdf p. 30): pre-ejaculate (urethral, bulbourethral) → prostate → seminal vesicles → ductus ampulla → epididymal tail. MOO distinguishes Emission (sympathetic) and Ejakulation (bulbospongiosus). Number and timing of spurts: no source gives.
- **Semen volume/count** — spread: LAR taster 3.5 mL, 60 million "normal"; CAR "2 to 6 mL", 40–250 million, normal ">100 million"; SAD "2 to 6 mL, with as many as 100 million sperm per milliliter" (p. 43); MOO "im Durchschnitt 3,5 ml, mit einer Variationsbreite von 2–6 ml" with "zwischen 200 und 600 Millionen Spermien" (pdf p. 40); SIN 2–3 mL (p. 48; 2–5 mL p. 51), 100 M/mL; WIL "average 3-5 ml, normal range 2-6 ml", 100 M/mL, "20-25 per cent are abnormal forms". Fractions: seminal vesicle 60 % (CAR, MOO, SIN), prostate 30 % (CAR, MOO) or 25 % (SIN), bulbourethral 10 % (MOO) or 5 % (SIN); sperm <10 % (MOO) or 10 % (SIN). pH 7.2–7.8 (CAR), 7.2–7.6 (SIN). Fructose the energy source. All [TB]; WHO 2010 values in note 07 (COO) supersede.
- **Coagulation and liquefaction**: SIN p. 48: prostatic "fibrinogen (clotting of semen)" and "fibrinolysin that liquefies semen in 30 minutes after ejaculation"; MOO: Vesikulase from the seminal vesicles clots part of the semen into a vaginal plug against backflow (pdf p. 40); WIL: prostatic fibrinolysin. LAR, CAR, SAD silent. [TB]; consistent with note 07's 15–30 min (CHG).
- **Function of seminal plasma**: LAR (ch. 16): secretions "not necessary for sperm function; spermatozoa removed directly from the epididymis can fertilize oocytes". CAR: semen cholesterol and "decapacitating factors" prevent premature capacitation.

### 2.3 Penis and vagina in coitus
- No textbook describes coital anatomy. Penis appears in none of the read chapters except as a word. Note 07's Schultz 1999 MRI (SCH) remains the only source.
- **Vagina**: stratified squamous epithelium, glycogen, "pH 4.3" (CAR ch. 1 § Vagina); semen deposited in the upper vagina; "Within about 10 seconds, the pH of the upper vagina is increased from 4.3 to as much as 7.2"; buffering lasts "only a few minutes in humans" (CAR ch. 2 § Sperm Transport) [TB, likely human data, uncited]; SP06 cites one couple with a radio-telemetry probe, pH 4.3 to 7.2 within 8 s (Fox 1973; note 25 §4b). WIL: lactobacillus lactic acid, pH ~3.8–4.5 (OCR-damaged). Sperm slower in acid vagina, faster in alkaline uterus (MOO, WIL).
- MOO's term for intercourse is "Kohabitation".

### 2.4 Cervix and cervical mucus
- **Shape**: cylindrical lower third of the uterus; Zervixkanal between innerer and äußerer Muttermund (MOO pdf p. 31). Canal length/diameter: no source gives.
- **Mucosa**: "studded with a variety of irregular crypts" (CAR); WIL: ridged mucosa, tall columnar mucous epithelium, large branched glands.
- **Mucus through the cycle**: CAR: proliferative watery, "E mucus" days 9–16; after ovulation "G mucus … is almost completely resistant to sperm penetration". MOO: around ovulation mucus increases and its viscosity falls. LAR (contraception box): midcycle mucus "thin and watery". SIN p. 36: at ovulation "sticky and presents fern pattern" — "sticky" conflicts with all others. Microstructure (mesh size, strands): no source gives.
- **Sperm passage**: only "1% … enter the cervix, where they may survive for several days" (SAD p. 39); "Changes in intravaginal pressure may suck spermatozoa into the cervical os" (CAR); swimming through mucus "at a rate of 2 to 3 mm/hour" and crypt storage with release "as much as 2 to 4 days later" (CAR; SP06: crypts "thought to" store sperm, whether they do is unknown; note 25 §4b); most abnormal sperm cannot pass the mucus (MOO pdf p. 30); some held in folds of the Zervixmukosa and released gradually (MOO pdf p. 41). [TB].

### 2.5 Uterine cavity and wall
- **Shape/size**: pear-shaped; "Der ruhende Uterus ist 7–8 cm lang, 2–3 cm dick und in seinem oberen Anteil 5–7 cm breit" (MOO pdf p. 31; gloss: the resting uterus is 7–8 cm long, 2–3 cm thick and 5–7 cm wide above); corpus two-thirds, cervix one-third, isthmus ~1 cm. [TB].
- **Wall**: perimetrium, myometrium (SIN Table 3.1: outer longitudinal, middle circular, inner reticular), endometrium. Endometrium thickness: MOO 4–5 mm at its peak; SIN 0.5–1 → 2–3 → 5–7 mm (post-menstrual, proliferative, secretory). Secretory glands "saw-toothed" (SIN). Ischaemic endometrium "erscheint blass" (MOO; appears pale). Cavity shape (a slit, not a space): no source states it.
- **Transport role**: "the contraction of uterine smooth muscle, rather than sperm motility, seems to be the main intrauterine transport mechanism" (CAR); SAD p. 39 the same. Seminal prostaglandins "möglicherweise" stimulate uterine motility (MOO). Wave frequency, direction, amplitude: no textbook gives (note 07 KUN). Measured: frequency 1.2 / 1.6 / 2.8 per min through the follicular phase, fundus-to-cervix share 31 / 12 / 1 % (Kunz 1996; note 25). CAR: "Relatively little is known about the passage of spermatozoa through the uterine cavity".

### 2.6 Uterine tube
- **Size**: "die 10–12 cm lange Tuba uterina …, die einen Durchmesser von etwa 1 cm hat" (MOO pdf p. 32). Segment lengths and lumen diameters: no source gives.
- **Parts**: infundibulum (Fimbrientrichter) with finger-like fimbriae; ampulla "dem längsten und weitesten Teil" (MOO; SIN "widest and longest"); isthmus; intramural part (MOO "Pars uterina"; CAR "intramural segment", "a very thin lumen containing mucus"). Fertilisation in the ampulla, "lateral one-third" (SIN), "upper third" (CAR), "outer third" (WIL).
- **Folds**: "high density of prominent longitudinal folds in the upper ampulla", "progressively simpler" toward the uterus (CAR); folds subdivide the lumen into "fine intercommunicating spaces" (WIL). For modelling: the ampullary lumen is a labyrinth, not a pipe — `claimed` [TB], fold height and count not given.
- **Cells**: ciliated and secretory cells (CAR); "secretory cells predominating at the uterine end and ciliated cells at the ampullary end" (WIL); cells tallest near ovulation; after ovulation secretory cells active and ciliated cells regress (WIL, CAR). Ciliary beat frequency: mouse ex vivo 5.6 ± 1.1 Hz (SCU25; note 25 §5b); no textbook and no human value; direction not given. Peg cells: not named by any.
- **Muscle**: peristalsis; around ovulation rhythmic contractions; "These contractions subdivide the tube into compartments", churning gametes together "over 1 or 2 days" (CAR). Mouse values for pickup, transit and holding in the tube: notes 22 and 25 (ampullary "gate" holding cumulus–oocyte complexes; isthmic peristalsis bidirectional at 0.6–1.2 mm/s, 0.02–0.06 Hz; WL21); there is no human value.
- **Fluid**: secretion + transudate; role "less clear" in humans (CAR).

### 2.7 Ovary, follicle, ovulation, corpus luteum
- **Ovary**: "almond-shaped" (CAR, MOO "etwa mandelförmigen"), "dull gray in color", smooth before puberty, scarred after (SIN p. 26). Dimensions: no source gives.
- **Oocyte numbers** — disagreement: peak ~7 million at 5 months (LAR, SAD, CAR) or 6th month (MOO); at birth 700,000–2 million (LAR), 600,000–800,000 (SAD), ~2 million (CAR, MOO), 200,000 per ovary (SIN "two lakh"); **at puberty ~400,000 (LAR, WEB) vs ~40,000 (SAD, CAR, SIN) vs 200,000–400,000 (MOO)** — an order-of-magnitude disagreement; ovulated over life ~400 (CAR, MOO, SIN), "fewer than 500" (SAD). CAR's Fig. 1.3 is after Baker 1970 (the only stated basis).
- **Follicle stages and sizes**: primordial (single flat layer) → primary (cuboidal) → secondary (multilayer; European usage; American "primary"; MOO pdf p. 36) → antral/Graafian/tertiary. Oocyte grows "up to 300-fold" (CAR, volume implied) / to twice its size (MOO) / "up to 40 microns" (SIN, secondary follicle). Recruited per cycle: 5–12 (LAR), 15–20 (SAD), up to 50 (CAR), 3–11 per ovary (MOO), "5–30", "10–15", "10–50" (SIN, self-inconsistent). Dominant ~day 7 (CAR, MOO). **Pre-ovulatory diameter**: "almost 2 cm" (CAR), "25 mm or more" (SAD p. 29), "bis zu 2,5 cm" (MOO), and SIN both "3–5 mm" and "15 mm" a page apart. Mid-sized tertiary follicles "etwa 1 cm" (MOO). Use 20–25 mm [TB].
- **Antrum and cumulus**: antrum "crescent-shaped" at first (SAD); oocyte off-centre on the cumulus, "a mound of granulosa cells" (SAD Fig. 2.19); granulosa named for its granular look of many nuclei (MOO); follicular fluid "dicke, fast gallertige Konsistenz" (MOO pdf p. 39; thick, almost gelatinous); follicle cell processes cross the zona to oocyte microvilli with gap junctions until just before ovulation (LAR Fig. 1.7B SEM; SAD p. 28; MOO).
- **Ovulation timing**: surge ~day 13–14; GVBD "about 15 hours after the beginning of the ovulatory surge", MI by 20 h, MII arrest "about 3 hours before ovulation", ovulation "about 38 hours after the beginning of the ovulatory surge" (LAR § Resumption of Meiosis…; Fig. 1.12A). MOO: "etwa 36 Stunden nach dem Beginn des LH-Sekretionsstoßes" (pdf p. 37) and 24–36 h after the LH peak (Abb. 2.12); meiosis I resumes ~12 h before ovulation. CAR: rupture "about 28 to 36 hours after the LH surge"; meiosis resumes 10–12 h before. SIN: LH surge 24–36 h before. SAD: no interval; mature vesicular stage = last 37 h. [TB]; all agree on ~1.5 days from surge onset.
- **Ovulation mechanics**: follicle "visibly pink and edematous" (LAR — one of very few colour statements); bulge "like a blister" (CAR); stigma "an avascular spot" (SAD p. 35; MOO "gefäßfreier Fleck"), "nipple-shaped protrusion" (LAR); collagenases + smooth muscle (theca externa, prostaglandins). **"Rupture of the follicle is not explosive"**; the COC "is slowly extruded onto the surface of the ovary" (LAR). MOO: egg and some cumulus cells float free in the antral fluid shortly before, then are flushed out by intrafollicular pressure. SIN: "Appearance of perivitelline space" as an ovulation event; BBT "falls 0.3–0.5°C just before ovulation" and then rises. [TB].
- **Pickup**: "The sticky mass … is actively scraped off the surface of the ovary by the fimbriated mouth of the oviduct" (LAR, Fig. 1.13); fimbriae "seem to sweep rhythmically over its surface" (CAR); "Fegen" of the fimbriae (MOO Abb. 2.13); fimbriated end "closely applied to, and partially covers, the ovary" (WIL). Cumulus bulk aids capture; denuded eggs captured less readily [A:rabbit] (CAR); SAD p. 37 states without setting that if corona cells "are removed, fimbriae will not capture the oocyte". Capture after fimbriectomy and from the opposite ovary occurs [HV] (CAR). Mouse: pickup takes seconds and needs cilia, not muscle (0/4 with vanadate; no effect of nicardipine; HIN25, note 22). SIN's "ovum reaches ampulla … in 25 minutes" and that the oocyte "swims toward the fimbrial end" (p. 35) — the second is an error (own Table 3.3: "Immotile").
- **Corpus luteum**: "yellowish projection on the surface of the ovary", maximum ~9 d after ovulation (SAD p. 37); lutein cells "develop a yellowish pigment"; cavity "filled with fibrin" (SAD Fig. 3.3C); corpus albicans white (CAR; MOO "weißem Narbengewebe"). Colour is stated.

### 2.8 The oocyte (secondary oocyte at ovulation)
- **Size**: "more than 100–120 µm in diameter" (SIN p. 36; Table 3.3 "120 µ"). MOO: "mit dem bloßen Auge nur gerade eben als winziger Punkt zu erkennen" (pdf p. 25; just visible to the naked eye as a tiny dot) — no number. LAR, SAD, CAR give no diameter. Note 07 (OOC [HT]: ooplasm ~110 µm) remains the better value.
- **Ooplasm**: "außerordentlich viel Zytoplasma", rich in protein and mRNA (MOO). Texture/colour: no source gives. WIL: primary oocyte has a "crescentic mass of mitochondria and fat globules" and eccentric nucleus defining an animal–vegetative axis (1966, likely generalised from other species).
- **Oolemma and microvilli**: microvilli interdigitate with follicle-cell processes (SAD, MOO); fusion with "the microvilli surrounding the egg" (CAR). Number, length: no source gives. SIN calls the oolemma "vitelline membrane".
- **Cortical granules**: "thousands of small cortical granules, located just beneath the oocyte cell membrane" (LAR); "Roughly 4500 cortical granules are produced in the mouse oocyte. A higher number is likely in the human oocyte" (CAR); "entlang dem gesamten Umfang der Eizelle" (MOO pdf p. 44; along the whole circumference); from the Golgi (CAR). Size: no source gives.
- **Meiotic spindle**: MII spindle eccentric (LAR Fig. 1.12B, fluorescence; WIL "eccentrically placed second polar spindle"); moved to the cortex by actin–myosin, fixing the site of both polar bodies (CAR Fig. 2.7, after Schuh & Ellenberg 2008 [A:mouse]). No nucleus at MII (SIN).
- **First polar body**: "lies between the zona pellucida and the cell membrane … in the perivitelline space" (SAD p. 29); receives "practically none" of the cytoplasm; "may undergo a second division" (SAD Fig. 2.20C). Size: no source gives.
- **Perivitelline space**: present at ovulation, "distinct" (SIN p. 36); its width: no source gives. Cortical-granule polysaccharides hydrate and swell "thus causing the zona pellucida to rise from the surface of the egg" (CAR) — a sea-urchin image (LEH 1945, membrane lift-off) transferred to mammals; the human zona does not visibly lift off (no source gives a human measurement — question for specialist).
- **Viability** — spread: "as long as 24 hours" (LAR); degenerates ~24 h after ovulation (SAD pp. 29, 42); normally fertilised within 12 h, "nach 24 Stunden kann eine Eizelle nicht mehr befruchtet werden" (MOO pdf p. 41, stated as from in-vitro studies); SIN 12–24 h, 24–48 h, "not more than 2 days" in different places; WIL "within a day or two"; CAR no figure.

### 2.9 Zona pellucida
- **Thickness**: "The zona pellucida, which is 13 µm thick in humans" (CAR ch. 2) — the only textbook value; uncited. Note 07: 15–18 µm [HT inferred], range 10–31 µm (CHG).
- **Appearance**: "translucent, noncellular" (CAR); "light-microscopically amorphous" with fine dense dots = follicle-cell processes and microvilli (MOO pdf p. 36); first "in irregular patches on the surface of the oocyte" (SAD Fig. 2.18); "hyaline" (WIL); GUR 1907: "radiär gestreifte Zona pellucida" (radially striated). LAR Fig. 1.7A is an SEM of its surface. "Ziemlich dicken und stabilen" at cleavage (MOO pdf p. 47).
- **Proteins** — disagreement: LAR: human sperm receptor **ZP2**; SAD: human has four, "ZP1, ZP3 and ZP4" mediate binding and the acrosome reaction (ZP2 not named); MOO: three glycoproteins "ZP1, ZP2, ZP3", binding to ZP3; CAR: ZP3 the receptor in the mouse model, "the identity of the zona-binding molecules remains unknown"; SIN: ZP1–4, ZP2 in binding and block. LAR's ZP2 matches current literature (note 07).
- **Origin**: oocyte and granulosa both (LAR, SAD, SIN); in rodents the egg alone (CAR).

### 2.10 Corona radiata and cumulus oophorus
- **Definitions disagree**: corona = "two- to three-cell-thick" inner layer; "By convention, the adhering cumulus cells are designated the corona radiata after ovulation" (CAR); corona forms after ovulation when cumulus cells "rearrange themselves around the zona pellucida" (SAD p. 35); "Schichten aus (etwa 5.000) Granulosazellen des Cumulus oophorus" collectively = corona (MOO pdf p. 38); WEB "cumulus cells (also termed the corona radiata)". For the atlas: inner radially arranged layer (corona) inside an expanded cell-in-gel cloud (cumulus) — the textbooks do not keep these apart.
- **Number**: MOO ~5,000 cells (uncited) — the only number in any textbook. Note 07 (CHG): "several thousand".
- **Expansion**: at GVBD cumulus cells "lose their cell-to-cell connections and disaggregate"; hyaluronic-acid matrix makes the mass "expand several-fold" over "the next few hours" (LAR); "sticky matrix" (CAR); "gelatinous cumulus oophorus" (LAR Fig. 1.13); CAR Fig. 2.1 shows a rabbit COC tightly packed before, loosened after. Expanded diameter in women: no source gives.
- **Function**: emits progesterone that attracts sperm ("progesterone made by corona radiata cells", SAD p. 39); aids pickup; may aid transport and fertilisation (LAR, hedged "may").

### 2.11 The spermatozoon
- **Overall length**: "about 60 µm" (SIN p. 29–31; Table 3.3 "Length 60 µ"); head + tail ~55 µm (CAR: head 4–5 µm + tail "about 50 µm"); LAR: tail "7 to 15 times longer than the head" (clinical taster).
- **Head**: "2 to 3 µm wide and 4 to 5 µm long" (CAR); "piriform … 4 µm in length" (SIN); "ovoid", "flattened anteriorly and appears pear-shaped in profile" (WIL) — i.e. a flattened paddle, oval face-on, pear edge-on. Nucleus condensed (protamines, –SS– bonds; CAR). Head membrane partitioned into domains (CAR).
- **Acrosome**: covers "half of the nuclear surface" (SAD p. 32) vs "Die vorderen zwei Drittel des Kerns" (MOO pdf p. 29; front two-thirds) vs "twothird" (SIN); enzymes acrosin, hyaluronidase, neuraminidase (LAR); CAR Box 2.1 lists twelve (mammalian). After the reaction "the inner acrosomal membrane forms the outer surface covering of most of the sperm head" (CAR).
- **Neck**: connecting piece, "nine segmented rod-like structures", articulating in the head's "implantation fossa" (SIN); centrioles "as a series of vertebra-like rings" (WIL); GUR 1907 "stark lichtbrechendes Endknöpfchen" (strongly refractile end-knob).
- **Midpiece**: "contains large, helical mitochondria" (LAR); "mitochondrial helix" (CAR ch. 1; but ch. 2 places mitochondria "in the sperm neck"); "kragenartige Hülle um den Anfangsteil des Schwanzfadens" (MOO Abb. 2.4; collar-like sheath); ends at the annulus / "terminal ring" (SIN, WIL). Mitochondria count, midpiece length: no source gives. LAR Fig. 1.4C: bull sperm fluorescence (nucleus blue, mitochondria green, microtubules red — stains, not natural colours).
- **Principal piece / end piece**: axoneme = central pair + nine doublets, plus "nine coarser petal-shaped fibrils" (outer dense fibres) and fibrous sheath (SIN Fig. 3.12); "the fibrils of the end-piece appear naked" (WIL). Lengths of each piece: no source gives.
- **Abnormal forms**: ≤10 % grossly abnormal in normal semen (CAR, SAD, MOO); LAR: ≥50 % normal is unimpaired; WIL: 20–25 % abnormal.
- **Swimming speed**: "2-3 mm/min" (WIL pdf p. 30; MOO "etwa 2–3 mm pro Minute", pH-dependent) ≈ 33–50 µm/s — agrees with note 07's CASA values; through cervical mucus "2 to 3 mm/hour" (CAR) — 60× slower. Beat frequency, waveform, head roll: no textbook gives; beat shape in 3D and head roll are in Gong 2021 and Hernández 2024, beat frequency is missing (note 19).
- **Survival in the female tract** — spread: 1–3 days in the ampulla (LAR); "about 80 hours" (CAR); "nicht länger als 48 Stunden" for most (MOO pdf p. 41); 24–48 h / up to 4 d (SIN); 2–3 d fertilising power (WIL); several days in the cervix (SAD).

### 2.12 Pronuclei
- **Formation**: male pronucleus from the swollen head; female from the MII chromosomes, "a vesicular nucleus" (SAD p. 41); membrane from ER (CAR). MOO: the brief state between polar-body extrusion and pronucleus is the "Ootide" (a few minutes).
- **Relative size** — disagreement: "the female pronucleus and the larger male pronucleus" (LAR Fig. 1.14C); female "etwas kleiner bleibt als der männliche Vorkern" (MOO pdf p. 44); "Morphologically, the male and female pronuclei are indistinguishable" (SAD pp. 41–42). Absolute size: no source gives (note 07: ~20–30 µm, IST).
- **Position/motion**: approach "near the middle of cytoplasm" (SIN); female pronucleus eccentric (WIL); male pronucleus "at the 9-o'clock position" with microtubules condensing around it (LAR Fig. 1.15B, human IVF); SIN p. 51: "The sperm head makes a rotation of 180° within the oocyte cytoplasm with its nucleus swollen" — the only rotation statement in any human textbook (uncited; it is the classical head rotation known from other species). Speed of approach: no source gives.
- **Fate**: envelopes break down; no common nucleus (LAR; SAD p. 42 "lose their nuclear envelopes"); MOO: chromosomes align so fast that "keine gemeinsame Kernmembran bilden kann" (pdf p. 44; no common nuclear membrane can form), unlike the sea urchin. Sperm centriole/centrosome organises the first spindle (LAR Fig. 1.15C; CAR "In humans, the sperm contributes the centrosome").

### 2.13 The zygote and the first division
- **Size**: same as the egg; "The embryo as a whole does not increase in size during cleavage and remains enclosed in the zona pellucida" (LAR).
- **Plane**: "The first cleavage division is meridional with respect to the animal-vegetative axis" (WIL pdf p. 42); furrow: "a deep furrow appears on the surface of the cell" (SAD p. 42).
- **Equality** — disagreement: first division gives "one large cell and one small cell" (SIN p. 52), "usually results in two blastomeres of unequal size" (WIL), with the larger dividing first (3-cell stage); LAR: the second division gives "four equal blastomeres". Note 07 time-lapse data (BAY) do not address size.
- Two polar bodies remain in the perivitelline space (CAR Fig. 2.10B; MOO Abb. 2.19).

## 3. Sequence

`TB` = textbook statement, no cited basis. Times before fusion from the LH
surge onset (`t_LH`) or from ejaculation (`t_ej`); after fusion from sperm entry.

| # | event | time / duration as printed | source | setting | primary cited? |
| --- | --- | --- | --- | --- | --- |
| 1 | LH/FSH surge | ~day 13 (MOO), day 13–14 (LAR, WEB); ~24 h after oestradiol peak (CAR) | LAR, MOO, CAR | TB; CAR Fig. 1.16 after Midgley 1973 | CAR figure only |
| 2 | germinal vesicle breakdown | t_LH ≈ 15 h (LAR); ~12 h before ovulation (MOO); 10–12 h before (CAR) | LAR, MOO, CAR | TB | no |
| 3 | metaphase I, first polar body | t_LH ≈ 20 h, polar body "rapidly ensues" (LAR) | LAR | TB | no |
| 4 | cumulus disaggregates, expands several-fold | from GVBD, over "the next few hours" | LAR | TB | no |
| 5 | MII arrest | ~3 h before ovulation | LAR, SAD p. 29 | TB | no |
| 6 | ovulation | t_LH ≈ 38 h (LAR), ~36 h (MOO), 28–36 h (CAR); 24–36 h after LH peak (MOO Abb. 2.12) | — | TB | no |
| 7 | COC extruded slowly, scraped off by fimbriae | "Within minutes after rupture" cumulus detaches (CAR); slow, not explosive (LAR) | LAR, CAR | TB | no |
| 8 | COC reaches ampulla | "in 25 minutes" (SIN p. 48) | SIN | TB, unique, unsupported; mouse values for pickup and transit: notes 22, 25; no human value | no |
| 9 | coitus, ejaculation into upper vagina | seconds; vaginal pH 4.3 → 7.2 "Within about 10 seconds", buffer lasts minutes | CAR | TB (probably human) | no |
| 10 | coagulum, then liquefaction | liquefies "in 30 minutes" | SIN | TB | no |
| 11 | entry to cervix | ~1 % of sperm | SAD p. 39 | TB | no |
| 12 | rapid transport to tube | 5–20 min (CAR); 5–45 min to ampulla (MOO: "bereits fünf Minuten … in der Ampulle", some ~45 min); 5–45 min to uterus (SIN); cervix → tube 30 min–6 d (SAD) | CAR, MOO, SIN, SAD | MOO phrasing implies women; none cites (SP06 reports Settlage 1973: sperm in the fimbrial ampulla of 2 women 5 min after insemination into the cranial vagina, motility not assessed; note 25 §4b) | no |
| 13 | slow phase: crypts → uterus → tube | swimming 2–3 mm/h in mucus; crypt release up to 2–4 d later | CAR | TB | no |
| 14 | isthmic holding, capacitation | bind epithelium "about 24 hours" (CAR); capacitation "approximately 7 hours in humans" (SAD p. 39), "etwa sieben Stunden" (MOO pdf p. 40), "7 hours" (SIN); LAR: no duration | CAR, SAD, MOO, SIN | TB; CAR's isthmic binding contradicts WIL93 [HV] (note 07); the isthmic reservoir in humans stays `contested`: the reviews state it for humans on transport data from other mammals (note 19) | no |
| 15 | hyperactivation, release a few at a time | at ovulation | SAD, CAR | TB | no |
| 16 | guidance | thermotaxis + chemotaxis (progesterone) (SAD, CAR; CAR thermal gradient rabbit); "currently unknown sperm chemotropic factor" (LAR, in vitro); WIL 1966: "no specific attracting force … only random contacts" (refuted in vitro; three candidate attractants: progesterone, CCL20, DEFB119; note 19) | — | TB / [A:rabbit] | CAR refs list Spehr 2003 |
| 17 | numbers reaching ampulla | "only a few hundred" (LAR); 300–500 (SAD, SIN); "Etwa 200 Spermien erreichen den Befruchtungsort" (MOO pdf p. 40); "only several hundred … enter the uterine tubes", mostly the ovulatory side (CAR); "a few hundred" fits Williams 1993 for both tubes together (median 251), not the ampulla alone (note 25); consistent with "about one in a million reaches the tube" (cited; note 19) | — | TB | no |
| 18 | corona/cumulus passage | "Capacitated sperm pass freely through corona radiata cells" (SAD); hyaluronidase "widely believed" (CAR); evidence "etwas widersprüchlich" (MOO) | — | TB | no |
| 19 | acrosome reaction | after zona binding: LAR, SAD, CAR, MOO, WEB; at contact with the corona: SIN p. 49 (and zona-induced on p. 54) | — | TB / mouse model | CAR: Wassarman 1988 (figure) |
| 20 | zona penetration | no textbook gives a time | — | — | — |
| 21 | oolemma binding/fusion | "This process takes 30 minutes" (SIN, step unclear); equatorial / posterior head membrane fuses (CAR, SAD) | SIN, CAR, SAD | TB | no |
| 22 | entry | head + midpiece + "usually the tail" (CAR); head and tail (SAD pp. 39–40; MOO; SIN p. 50) | — | TB | no |
| 23 | fast block | sea urchin "−70 to +10 mV within 2 to 3 seconds"; mammals "short-lived, lasting only several minutes"; human "still not well defined" (CAR) — CAR summary nonetheless says depolarisation is "the first block"; MOO: not shown in mammals; others silent | CAR, MOO | [A:sea urchin]; the electrical fast block is a sea-urchin import; the mammalian membrane block takes 30–45 min (note 19) | no |
| 24 | Ca²⁺ waves | "immediately" (LAR); "within minutes" from contact site, "für drei bis vier Stunden alle zehn bis 20 Minuten" a rise lasting ~1 min (MOO pdf p. 44) | LAR, MOO | TB (matches TAY [HT], note 07) | no |
| 25 | cortical reaction, zona reaction | simultaneous with fusion (LAR Fig. 1.14); later waves trigger it (CAR); "observed in human eggs that have undergone in vitro fertilization" (CAR) | — | TB / [HT] stated | no |
| 26 | MII completes, second polar body | "immediately after entry" (SAD p. 41; SIN); "rapidly" (LAR); ootid "nur wenige Minuten" (MOO) | — | TB; note 07 BAY [HT]: median 3.5 h — **conflict** | no |
| 27 | sperm head remodelling | "about 6 to 8 hours" | CAR | TB | no |
| 28 | pronuclei visible | "6 to 8 hours after sperm penetration", "persist for about 10 to 12 hours" (CAR); DNA duplication "around 18 hours" (WEB) | CAR, WEB | TB (note 07 BAY: 8.3 h, fade 23.3 h) | no |
| 29 | end of fertilisation (chromosomes mingle) | "nach ungefähr 24 Stunden" (MOO pdf p. 41); fertilisation over "18–24 hour period" (WEB) | MOO, WEB | TB | no |
| 30 | first cleavage begins | "Within 24 hours after fertilization" (LAR); "around 24 hours" (WEB); ~30 h "nach Beginn der Befruchtung" (MOO pdf p. 47); 2-cell ~30 h (SAD p. 44); 2-cell "24–36 hrs" (SIN Table 4.1); one division per day (CAR) | — | TB (note 07 BAY: t2 25.8 h [HT]) | no |
| 31 | 4 cells | ~40 h (LAR, SAD); 36–48 h (SIN) | — | TB | no |

## 4. Bearing on note 07

| note-07 row / claim | textbooks | verdict |
| --- | --- | --- |
| Sadler p. 39: 200–300 million deposited | LAR "as many as 300 million"; SIN 200–500 M (own Table 3.2: 200–300 M); MOO 200–600 M per ejaculate; CAR 40–250 M; WHO lower limit 39 M (COO) | **confirmed as textbook round value; refine**: the textbook range 40–600 M shows these are ejaculate totals, not counts in the tract; use COO medians when read |
| Sadler p. 39: 1 % enter cervix | only SAD gives it | single-textbook value, uncited — keep `claimed` [TB] |
| numbers in tube/ampulla | LAR "a few hundred"; SAD/SIN 300–500; MOO ~200; CAR "several hundred" in the tubes | **confirmed** in order of magnitude; agrees with WIL93 median 251 [HV]. Textbooks give no number *at the egg* |
| "few hundred near the oocyte" (CHG) | LAR "a few hundred spermatozoa reach the vicinity of the egg"; SIN "a few hundred capacitated sperms, that surround the ovum"; WEB "hundreds of sperm reach the egg at the same time" | **textbooks overstate**: they equate "reach the ampulla" with "surround the egg". Keep note 07's caution; mark the textbook phrasing `contested` |
| capacitation ~7 h (SAD) | MOO "etwa sieben Stunden"; SIN "7 hours"; LAR, CAR, WEB no duration; CAR: ~24 h bound in the isthmus while capacitating | **confirmed as a shared textbook value with no stated basis** (three books, one number, no citation). COH's 50–240 min capacitated window [HT] is a different quantity and is not in any textbook |
| ejaculate → tube within ~1–45 min (KUN, TRE) | CAR 5–20 min; MOO 5–45 min (to the ampulla, "nicht genau bekannt"); SIN 5–45 min to the uterus | **confirmed**; textbooks add that early arrivals are less competent (CAR) |
| isthmic reservoir contested in women (WIL93) | CAR states isthmic epithelial binding ~24 h as fact; SAD: sperm "become less motile and cease their migration" at the isthmus | **textbooks assert what WIL93 did not find**; keep `contested`, cite the textbooks as the claim |
| liquefaction 15–30 min (CHG) | SIN 30 min; MOO vaginal plug; WIL prostatic fibrinolysin | **confirmed** |
| sperm head ~5 µm, flagellum ~55 µm (GAF) | CAR head 4–5 × 2–3 µm, tail ~50 µm; SIN 60 µm total, head 4 µm | **confirmed**; adds head width and flattened pear profile |
| swimming ~30–50 µm/s (CASA) | WIL, MOO 2–3 mm/min (= 33–50 µm/s); CAR 2–3 mm/h in mucus | **confirmed**; **add** the 60-fold slower mucus speed (`claimed`) |
| where the acrosome reaction occurs: note 07 says Sadler gives the classical order | LAR, SAD, CAR, MOO, WEB all: on/after zona binding; only SIN: at the corona (self-contradicted) | **confirmed: all textbooks hold the classical order**; the current in-vitro evidence (JIN mouse; YAN22 human IVF) that it starts in the cumulus is in none of them. Mark textbook position `contested` |
| zona binding protein | LAR ZP2 (matches current literature); SAD ZP1/3/4; MOO ZP3; CAR ZP3 (mouse) but "identity … remains unknown" | **textbooks disagree**; note 07 should not cite Sadler's ZP list for humans |
| egg rotation / cumulus rotation | **none of the nine books mentions rotation of the human egg or cumulus**. SIN: 180° rotation of the sperm head inside the ooplasm. LEH 1945: amphibian egg turns inside its membrane under gravity after fertilisation | **confirmed absence**: the rotation image has no textbook basis; it comes from IVF footage (note 07). The amphibian "rotation of fertilisation" is a separate, real, gravity-driven phenomenon and must not be transferred to humans |
| zona penetration time 5–20 min (YAN22) | no textbook gives any time | **no textbook evidence**; stays `inferred` cross-species |
| membrane fusion: head and tail enter (SAD pp. 39–40) | CAR "the head, the midpiece, and usually the tail"; MOO, SIN head and tail; SAD p. 41 "the tail detaches and degenerates"; MOO tail and neck "degenerieren rasch" | **confirmed**; **locator refinement**: the sentence spans pp. 39–40 (as note 07 has it). Add: tail detaches and degenerates soon after (SAD p. 41) |
| fusion site "equatorial / post-acrosomal" | CAR equatorial region contacts microvilli; SAD "posterior region of the sperm head" | **confirmed** |
| polyspermy block: zona reaction minutes + membrane block ~40 min [A:mouse] | LAR: calcium wave + cortical granules alter the zona — one block, no membrane block, no timing; SAD: cortical/zona reactions + oolemma impenetrable; CAR: fast electrical block (sea urchin, 2–3 s), mammalian fast block "short-lived … several minutes", human "not well defined", then cortical reaction; MOO: zona reaction + oolemmal block of "bisher unbekannten" mechanism, fast block not shown in mammals; SIN: "calcium wave (depolarization)" lumped; WIL 1966 "fertilisation membrane" | **textbooks describe the block mainly as a zona event; the electrical fast block is a sea-urchin import** that CAR half-retracts and MOO rejects for mammals. No textbook times the human block. Note 07's mouse timings remain the only numbers |
| Ca²⁺ oscillations every 10–35 min, ~2 min, 5–6 h (TAY + review) | MOO: every 10–20 min, ~1 min, for 3–4 h | **broadly confirmed**; MOO gives a shorter total duration and interval — record as textbook range |
| zona reaction "less than 10 s" in humans (YAN22) | no textbook gives a human time; LEH: sea-urchin cortical granules vanish in 10–20 s | **probable origin of the "10 s"**: sea-urchin cortical timing; keep `contested` |
| second polar body median 3.5 h (BAY [HT]) | SAD "immediately after entry"; MOO ootid "a few minutes" | **textbooks contradict the time-lapse data**; trust BAY |
| pronuclei appear 8.3 h, fade 23.3 h (BAY) | CAR 6–8 h after penetration, persist 10–12 h (→ fade ~16–20 h); WEB DNA duplication ~18 h | **confirmed in order**; CAR's persistence is shorter than time-lapse; trust BAY |
| pronuclei do not fuse (note 07 from SAD p. 42) | LAR, SAD, MOO, CAR all agree; MOO adds the speed explanation | **confirmed** |
| pronuclear size ~20–30 µm (IST) | no textbook gives a size; relative size disputed (male larger: LAR, MOO; equal: SAD) | **add disagreement** |
| first cleavage t2 25.8 h (BAY); SAD ~30 h | LAR "within 24 hours"; WEB ~24 h; MOO ~30 h; SIN 24–36 h | **confirmed as a 24–30 h textbook band**; BAY's measured 25.8 h [HT, ICSI] sits inside it |
| uterus 7–8 cm, tube 10–12 cm × ~1 cm (MOO, cited in 07 as pdf p. 32) | MOO pdf pp. 31–32 confirmed | **confirmed**; uterus measurement is on pdf p. 31 |
| egg fertilisable "less than 1–2 days" (YAN22), "12–24 h" (CHG) | LAR ≤24 h; SAD ~24 h; MOO normally within 12 h, never after 24 h (in-vitro basis stated) | **confirmed** |
| cumulus "several thousand cells" (CHG) | MOO ~5,000 | **confirmed**; first textbook number |
| "Hundreds, even thousands" at the egg (van der Wal) | no textbook says thousands at the egg; GUR 1907: "viele hunderttausende Spermien vergeudet" per egg (total, not at the egg) | `contested` stands |

## 5. What the textbooks do not say

For an animator, none of the nine books gives:

1. **Coital anatomy and ejaculation**: positions, where the semen pool lies against the cervix (SP06: "pooled in the anterior vagina near the cervical os", citing Sobrero & MacLeod 1962; note 25), number and interval of spurts, volume per spurt.
2. **Cervical mucus structure**: mesh, strand orientation, channel width; how sperm move through it (only a speed, CAR).
3. **Uterine peristalsis**: wave frequency, direction, amplitude, cavity shape (slit) — textbooks give only "muscular contractions"; frequency and direction by phase are in Kunz 1996 (§2.5; note 25).
4. **Tube geometry**: segment lengths, lumen diameters, fold height/number per segment, the shape of fimbriae; ciliary beat frequency and direction (mouse only: note 25 §5b); fluid flow speed (unmeasured in all papers read).
5. **Ovary and follicle**: ovary dimensions; colour of the ovary surface except "dull gray" (SIN) and the pink oedematous follicle (LAR); stigma size; duration of extrusion; distance fimbriae–ovary.
6. **Cumulus**: diameter of the expanded COC in women; cell density; how much remains at fertilisation; how it disperses afterwards; corona thickness in µm.
7. **Oocyte**: diameter (only SIN, 100–120 µm), colour and texture of ooplasm (granular? clear?), microvillus number and length, cortical granule size and spacing, spindle size, first polar body size, perivitelline space width.
8. **Zona**: surface texture at the scale of a sperm head (only LAR's SEM figure), how the slit looks after a sperm has passed, any human penetration time.
9. **Sperm**: midpiece length, mitochondria number (and gyres of the helix), principal/end piece lengths, beat frequency and waveform, head roll, behaviour in the cumulus.
10. **Movement of the egg**: none mentions rotation of the human egg or cumulus in any setting; none says how the COC moves in the ampulla (mouse: note 22 §§3, 5c; human: nothing).
11. **Fusion**: duration; whether a fertilisation cone forms in humans (WIL 1966 says so, borrowing from invertebrates; no modern book); how fast the head is incorporated.
12. **Blocks**: human timing of the zona reaction and the membrane block; whether the human zona visibly changes.
13. **Pronuclei**: size, migration path and speed, nucleoli (number and alignment — the embryologist's main grading feature, absent from all).
14. **First division**: duration of cytokinesis, furrow geometry, blastomere size ratio in µm.
15. **Colour of anything** at the cellular scale in natural light — only stained-section and fluorescence colours, and the macroscopic yellow corpus luteum, white corpus albicans, pink follicle, grey ovary, pale ischaemic endometrium.

These become questions for primary literature (IVF morphology atlases — Veeck; ESHRE/Alpha atlas; time-lapse datasets; Familiari's EM of the human zona; Kunz on peristalsis) or for a clinical embryologist and a gynaecologist.

## 6. Figures worth looking at

Captions abridged; images not seen.

- **LAR** Fig. 1.4 (seminiferous tubule section; mature spermatozoon with inset micrograph of a human sperm head; bull sperm fluorescence) · Fig. 1.6B (SEM of a preovulatory follicle) · **Fig. 1.7** (SEM of zona surface after cumulus removal; SEM of oocyte surface and cumulus processes with zona digested) · Fig. 1.12B (preovulatory oocyte at MI, eccentric spindle, incipient polar body) · Fig. 1.13 (ovulated oocyte clinging to the ovary by the gelatinous cumulus, scraped off by the fimbriae) · Fig. 1.14 (sperm wriggling through the cumulus; SEM of human sperm fusing with a zona-free hamster egg; pronuclei approaching) · **Fig. 1.15** (fertilisation of human eggs in vitro: polar body; second polar body and pronuclei; sperm centrioles organising the spindle; metaphase) · Fig. 1.19 (human development in vitro: MII oocyte, pronuclei, 2-, 4-, 8-cell…).
- **CAR** Fig. 1.11 (SEM, mature rat follicle, oocyte with corona projecting into the antrum) · Fig. 1.12 (spermiogenesis A–I) · Fig. 1.14 (female tract) · **Fig. 2.1** (rabbit COC before and after expansion) · Fig. 2.3 (sperm transport, numbers per region in red — numbers not extracted) · Fig. 2.4 (corona, zona and oolemma penetration sequence) · Fig. 2.5 (mouse zona filaments) · Fig. 2.7 (spindle migration to the cortex) · Fig. 2.9 (ICSI of a human oocyte, Veeck 1991) · **Fig. 2.10** (human MII oocyte with polar body; fertilised oocyte with central pronuclei and two polar bodies, Veeck & Zaninovic 2003) · Fig. 3.2 (human IVF embryos).
- **SAD** Fig. 2.18 (primordial → primary follicle; zona in patches) · Fig. 2.19 (vesicular and Graafian follicle, cumulus mound) · Fig. 2.20 (oocyte maturation, polar bodies) · Fig. 2.22, 2.24 (spermatogenesis clones; spermatid → spermatozoon) · Fig. 3.3 (follicle bulging; ovulation with cumulus; corpus luteum) · Fig. 3.4 (fimbriae collecting the oocyte) · **Fig. 3.5** (SEM of sperm binding the zona, species not given; three phases) · Fig. 3.6 (sperm entry, heads stuck in the zona, pronuclei, spindle, 2-cell) · **Fig. 3.7** (phase contrast, human pronuclear stage and 2-cell) · Fig. 3.8 (2-cell → morula with times).
- **MOO** Abb. 2.4 (Spermiogenese, kragenartige Mitochondrienhülle) · **Abb. 2.5** (Spermium ×1250 with its parts; Eizelle ×200 with Zona and Corona) · Abb. 2.6 (Uterus, Tube, Ovar, Frontalschnitt) · Abb. 2.8–2.10 (micrographs of adult human ovary: primary, secondary, tertiary follicles; primary oocyte in a tertiary follicle with cumulus) · Abb. 2.11 (ovulation schema) · **Abb. 2.13** (Fimbrien „fegen" die Eizelle ins Infundibulum) · Abb. 2.14 (male pelvis, sagittal) · **Abb. 2.15** (Akrosomenreaktion; REM of oocyte with sperm on the zona, Schwartz/Michelmann) · Abb. 2.16 (Befruchtung A–E) · Abb. 2.20 (2-cell in vitro with sperm; IVF 2-, 3-, 8-cell SEM; polar body artificially coloured pink).
- **SIN** Fig. 3.3 (seminiferous tubule section) · Fig. 3.10–3.12 (sperm parts; spermiogenesis; transverse section of principal piece with fibrils) · Figs. 3.14–3.19 (follicle stages) · **Fig. 3.21** (structure of the ovum at ovulation) · Fig. 4.1E (sheep MII oocyte with first polar body — animal photo) · Fig. 4.4 (stages of sperm penetration) · Fig. 4.5 (acrosome coverings and enzyme release) · Fig. 4.7 (2-, 3-, 4-cell, morula).
- **WEB** Fig. 8.3 (mature human spermatozoon, labelled to end piece) · Fig. 9.2 (follicle stages 1–7) · Fig. 10.3–10.4 (sperm approach; acrosome reaction stages).
- **WIL** unnumbered plates "The Mature Sperm", "Female Genital Tract" (sagittal), "Fertilisation and Implantation" (sperm entry, polar bodies, pronuclei approaching, cleavage starts).
- **GUR** Abb. 13 (Empfängniskegel of an annelid egg, *Rhynchelmis*) · Abb. 14 (snail *Physa*, sperm centre with radiation ahead of the sperm nucleus) — for the history of the image, not for anatomy.

## 7. Terminology (EN | DE)

German from Moore (MOO, `morph/moorede.txt`, pdf page) unless marked
*suggested* (not found in Moore ch. 1–2).

| English | Deutsch | MOO locator |
| --- | --- | --- |
| testis | Hoden (Testes) | pdf p. 16, 28 |
| seminiferous tubule | Tubuli seminiferi | p. 28 |
| Sertoli cell / Leydig cell | Sertoli-Zelle / Leydig-Zelle (Zwischenzelle) | p. 29 / p. 310 |
| spermatogonium | Spermatogonie | p. 28 |
| primary / secondary spermatocyte | primäre Spermatozyte (Spermatozyte I) / sekundäre Spermatozyte (II) | p. 28–29 |
| spermatid | Spermatide | p. 29 |
| spermatozoon, sperm | Spermium (Spermatozoon), Samenzelle | p. 16 |
| spermatogenesis / spermiogenesis | Spermatogenese / Spermiogenese | p. 28–29 |
| residual body | Residualkörperchen | p. 29 |
| epididymis | Nebenhoden (Epididymis), Ductus epididymidis | p. 29 |
| vas deferens | Ductus deferens (Samenleiter) | p. 29, 39 |
| seminal vesicle / prostate / bulbourethral gland | Samenbläschen / Prostata / Bulbourethraldrüse | p. 39 |
| semen, ejaculate | Sperma, Ejakulat, Samenflüssigkeit | p. 40 |
| emission / ejaculation | Emission / Ejakulation | p. 40 |
| coitus | Kohabitation | p. 40 |
| insemination | Insemination (In-vitro-Insemination); künstliche Besamung | p. 47, 21 |
| penis | *Penis* (only in a later figure) | p. 288 |
| vagina / posterior fornix | Vagina / *hinteres Scheidengewölbe* (suggested) | p. 31 |
| cervix / cervical canal | Cervix uteri (Zervix) / Zervixkanal | p. 31 |
| external / internal os | äußerer / innerer Muttermund | p. 31 |
| cervical mucus / crypts | Zervixschleim / *Zervixkrypten* (suggested; MOO: "Falten der Zervixmukosa") | p. 40–41 |
| uterus / uterine cavity | Uterus (Gebärmutter) / Uterushöhle, Uteruslumen | p. 31–32 |
| endometrium / myometrium / perimetrium | Endometrium / Myometrium / Perimetrium | p. 31 |
| uterine tube | Eileiter (Tuba uterina) | p. 32 |
| infundibulum / fimbriae | Infundibulum (Fimbrientrichter) / Fimbrien | p. 32, 39 |
| ampulla / isthmus / intramural part | Ampulle (Ampulla tubae uterinae) / Isthmus / Pars uterina | p. 32, 43 |
| mucosal folds | *Schleimhautfalten* (suggested; MOO: Tubenschleimhaut) | p. 43 |
| ciliated cells / cilia | *Flimmerzellen* (suggested) / Kinozilien | p. 39 |
| secretory (peg) cells | *sekretorische Zellen (Stiftchenzellen)* (suggested) | — |
| ovary | Ovar (Eierstock) | p. 32 |
| primordial / primary / secondary follicle | Primordialfollikel / Primärfollikel / Sekundärfollikel | p. 30, 36 |
| antral (Graafian, tertiary) follicle | antraler, Graaf- oder Tertiärfollikel; dominanter Follikel | p. 36–37 |
| antrum / follicular fluid | Antrum / Follikelflüssigkeit (Liquor folliculi) | p. 36 |
| granulosa cells | Granulosazellen (Follikelepithelzellen) | p. 36 |
| theca interna / externa | Theca interna / Theca externa | p. 36 |
| stigma | Stigma | p. 37 |
| LH surge | LH-Sekretionsstoß, LH-Anstieg | p. 37 |
| ovulation | Ovulation (Follikelsprung, Eisprung) | p. 37 |
| corpus luteum / corpus albicans | Corpus luteum (Gelbkörper) / Corpus albicans | p. 33, 38 |
| menstrual cycle phases | Menstruations-, Proliferations-, Sekretions-, ischämische Phase; Follikel- / Lutealphase | p. 33, 38–39 |
| oogonium / primary / secondary oocyte | Oogonie / primäre / sekundäre Oozyte | p. 29–30 |
| germinal vesicle | Keimbläschen (GVBD in the text) | p. 30 |
| ooplasm | Zytoplasma der Eizelle (*Ooplasma*, suggested) | p. 44 |
| oolemma | Oolemm, Eizellmembran | p. 43–44 |
| microvilli | Mikrovilli | p. 36 |
| cortical granules | kortikale Granula | p. 44 |
| meiotic spindle | (meiotischer) Spindelapparat | p. 27, 30 |
| first / second polar body | erstes / zweites Polkörperchen | p. 30 |
| perivitelline space | perivitelliner Spalt | p. 44 |
| zona pellucida | Zona pellucida | p. 36 |
| corona radiata / cumulus oophorus | Corona radiata / Cumulus oophorus, Kumuluszellen | p. 30, 36–38 |
| cumulus–oocyte complex | *Kumulus-Oozyten-Komplex* (suggested) | — |
| head / acrosome / nucleus | Kopf (Spermienkopf) / Akrosom / Kern | p. 29 |
| neck | Hals (Spermienhals), Halsabschnitt | p. 29, 44 |
| midpiece / mitochondrial sheath | Mittelstück / kragenartige Mitochondrienhülle | p. 29 |
| principal piece / end piece | Hauptstück / Endstück | p. 29 |
| tail, flagellum / axoneme | Schwanz, Schwanzfaden, Geißel / *Axonem* (suggested) | p. 29 |
| capacitation | Kapazitation | p. 40 |
| hyperactivation | *Hyperaktivierung* (suggested) | — |
| acrosome reaction | Akrosomenreaktion | p. 40, 43 |
| zona reaction / cortical reaction | Zonareaktion / *kortikale Reaktion* (suggested) | p. 44 |
| block to polyspermy (fast block) | Polyspermieblock (schneller Polyspermieblock) | p. 44 |
| fertilisation | Befruchtung (Konzeption, Fertilisation) | p. 16, 41 |
| membrane fusion / entry into the egg | Membranfusion / Imprägnation | p. 43–44 |
| egg activation | Aktivierung der Eizelle | p. 44 |
| ootid | Ootide | p. 44 |
| male / female pronucleus | männlicher / weiblicher Vorkern | p. 44 |
| syngamy | Syngamie | p. 16, 44 |
| zygote | Zygote | p. 16 |
| cleavage / blastomere / morula | Furchung (Furchungsteilung) / Blastomeren / Morula | p. 16, 47 |

Historical terms worth keeping for the atlas's history layer: Empfängnishügel /
Empfängniskegel (fertilisation hill/cone, GUR), Dotterhaut (vitelline membrane,
GUR), Befruchtungsmembran (fertilisation membrane, LEH), Richtungskörper (older
name for polar body).

## 8. How it was told a century ago (sampled, not human)

> Das Verhalten des Eies während des Eindringens der Spermatozoen ist meistens rein passiv.
— GUR, pdf p. 71 (printed p. 35)
gloss: The egg's behaviour while the sperm penetrate is mostly purely passive.

> Viele Eiarten beteiligen sich dagegen an dem Vorgange ın einer mehr aktiven Weise, indem sogenannte Empfängnishügel dem Spermium entgegengesandt werden
— GUR, pdf p. 71 (OCR "ın" as printed)
gloss: Many kinds of egg, by contrast, take a more active part, sending so-called reception hills out toward the sperm.

> eine eigentümliche Membran ausgeschieden wird, welche den anderen Spermatozoen den Zutritt verwehrt
— GUR, pdf p. 71
gloss: a peculiar membrane is secreted that bars the other sperm from entry.

> beginnt der Auflösungsprozeß dort, wo das Spermium eingedrungen war und breitet sich von da in Form einer Welle über die Eirinde aus.
— LEH, printed p. 83 (sea urchin *Arbacia*, after Moser 1939; granules gone in 10–20 s)
gloss: the dissolution begins where the sperm entered and spreads from there as a wave over the egg cortex.

LEH also records dark-field colours of the sea-urchin cortex — before
fertilisation "rötlich leuchtende Schicht", after "rein weiß im Dunkelfeld"
(after Runnström 1928) — and the gravity-driven turning of the frog egg inside
its membrane, vegetal pole down, about 15 min after fertilisation (pp. 161–165).
These are the only explicit colour and rotation descriptions in the whole set,
and both are non-mammalian. WIL 1966 still carries the invertebrate
"fertilisation cone which engulfs the sperm" and "long rigid acrosomal filament"
into a human textbook.

## 9. Cautions

- **Self-contradiction within books**: CAR (mitochondria in midpiece vs neck; fast block denied in text, asserted in summary); SAD (tail enters, then detaches; infertility 14–15 % vs 15–30 %); SIN (follicle 3–5 mm vs 15 mm; acrosome reaction at corona vs zona; three viability ranges; immotile egg that "swims"); MOO (chromosomes mix in metaphase vs prophase; morula 3 vs 3–4 d).
- **Larsen's "hypermobile owing to the acidic environment"** (§ Fertilization) inverts the physiology given by CAR and MOO (acid vagina slows sperm; hyperactivation happens later, in the tube). Do not use.
- **Animal-to-human transfers without a label**: ZP3 as receptor (mouse), fast electrical block and zona lift-off (sea urchin), corona-removal prevents capture (SAD, rabbit per CAR), fertilisation cone (invertebrates, WIL).
- **Textbook "few hundred surround the egg"** conflates sperm in the ampulla with sperm at the egg.
- The textbook value of 7 h for capacitation appears in three books without a source; its origin should be traced before it is used on screen.
