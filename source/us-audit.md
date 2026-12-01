# US Curriculum Audit: Grades 1-6

Audited 2026-12-01 against Common Core Math, Common Core ELA, NGSS and the C3 Framework plus typical state scope (CA/TX/VA). Lesson files in out/data/curr-{math,english,science,social}-g{1..6}.json; indices are 0-based (Tn topic, Sn step, Qn question, Ln lesson line). In every TRY and Q the first option is the intended correct answer. No lesson files were edited.

## Summary

| Subject | Coverage gaps | Wrong-grade / mis-tagged | Errors (wrong answer / ambiguous / fact / other) |
|---|---|---|---|
| Math | 35 | 9 | 23 (0 / 2 / 2 / 19 minor) |
| English | 54 bullets | 16 | 27 (0 / 8 / 5 / 14 minor) |
| Science | 15 | 17 | 18 (0 / 3 / 5 / 1 grade-level, 9 minor) |
| Social Studies | 35 | 21 | 32 (0 / 0 / 6 / 5 bias, 21 minor) |

No answer key is wrong in any subject.

## Math

Method: I read every L/S/TRY/Q line in all 6 grades. A node script recomputed all 301 TRY/Q items that contain arithmetic. All 194 integer and decimal items match their first option. The 107 fraction, remainder and estimate items the script could not parse were checked by hand, and they are also correct. **No wrong first-option answers were found.** The real issues are coverage gaps, one ambiguous TRY, a few grade-level slips, and non-US conventions.

### Grade 1

**Coverage gaps**
- 1.NBT.C.4: the standard says adding a two-digit and a one-digit number sometimes requires composing a ten (for example 38 + 5 or 27 + 6). That case never appears. Every two-digit sum is regroup-free (T2 S2 41 + 6, Q10 23 + 5; T11 adds only multiples of 10).
- 1.NBT.B.2b: teen numbers as "a ten and some ones" are never taught explicitly.
- 1.G.A.2: composing 3D shapes (cubes, cones, cylinders) is not covered. Only 2D composition appears (T10 S4).

**Wrong-grade / mis-tagged**
- T3 "Comparing Numbers" S4 (counting past 100, TRY "What comes after 109?") is an exact copy of T6 S3. The 1.NBT.A.1 tag on T3 rests only on this duplicate.

**Errors**
- `curr-math-g1.json` T10 "2D and 3D Shapes" S4 / Q11: "Two triangles can make a square!" and "Two triangles can be put together to make a… square" state a single outcome as if it always happens. Only two congruent right isosceles triangles make a square. Other pairs make a rectangle, a parallelogram or a bigger triangle. -> Fix: "These two triangles can make a square" (show the pair), or "can make a square or a rectangle". [MINOR]
- `curr-math-g1.json` T10 Q5: "A dice is shaped like a…". -> In US English, the singular is "a die" ("a number cube" in most US K-2 programs). [MINOR]
- `curr-math-g1.json` T4 "Length and Time" Q0-Q3: these rely on clock emoji (🕓 🕡 🕘 🕦). At phone size the hands are tiny, and some fonts draw the half-past hour hand exactly on the number. -> Fix: use a drawn analog clock SVG. [MINOR]

### Grade 2

**Coverage gaps**
- 2.MD.A.2: measuring the same object twice in different units and relating the measurements to the unit size is not covered.
- 2.MD.A.3: estimating lengths in inches, feet, centimeters and meters is tagged on T4 but has no content. T4 Q11 ("best unit") is not estimation.
- 2.MD.A.1: only the ruler, inches and centimeters appear. Yardsticks, meter sticks, measuring tapes, feet-as-tool, yards and meters are absent.
- 2.G.A.3: "equal shares of identical wholes need not have the same shape" is not covered.

**Wrong-grade / mis-tagged**
- T4 "Time and Measuring" carries the 2.MD.A.3 tag (estimate) with no estimation item. Either add 2-3 estimation items or drop the tag.
- T3 "Counting Money" Q8 / S3 / S4 use decimal dollar notation ($2.75, $6.30, $1.00). 2.MD.C.8 expects $ and ¢ used separately ("2 dollars and 75¢"). Decimal money notation belongs to 4.MD.A.2. [GRADE-LEVEL, light]

**Errors**
- `curr-math-g2.json` T7 "Two-Step Story Problems" Q2: "Ali had 60 pounds. He spent 25, then got 10." "Pounds" is not US currency, and US children will read it as weight. -> Change to "$60 … $25 … $10". [MINOR]
- `curr-math-g2.json` T7 Q10: "Dad drove 35 km, then 45 km, then 20 km". Kilometers are not a grade-2 unit, and US driving is in miles. -> "35 miles…". [MINOR]
- `curr-math-g2.json` T7 S5: the SHOW "50 − 20 = 30, 30 + 5 = 35" follows S4's TRY (50 people, 20 get off, **6** get on → 36). The recap uses different numbers and looks like an error. -> Change it to "30 + 6 = 36". [MINOR]
- `curr-math-g2.json` T4 Q1: "The hour hand is just past 2 and the minute hand points to the 9 → 2:45". At 2:45 the hour hand is three-quarters of the way to 3, not "just past 2". L1 (4:35, "just past 4") has the same issue. -> Use "between 2 and 3" (and "between 4 and 5"). [MINOR]
- `curr-math-g2.json` T4 S2 TRY: "Lunch at noon-thirty is…" is not standard English. -> "Lunch at 12:30 in the afternoon is…". [MINOR]
- `curr-math-g2.json` T2 S3: "borrow a ten" contradicts the "break a ten / trade 1 ten for 10 ones" wording in L3 of the same topic. CCSS materials say "regroup / decompose". -> "If the top digit is too small, trade 1 ten for 10 ones." [MINOR]

### Grade 3

**Coverage gaps**
- 3.MD.B.4: no line plot of lengths measured to the nearest half or quarter inch, anywhere in grade 3.
- 3.MD.D.8 (second half): "rectangles with the same perimeter and different areas, or the same area and different perimeters" is not covered, although T3 carries the tag.
- 3.G.A.2: partitioning a shape into equal areas, with each part as a unit fraction of the whole, is not covered.
- 3.OA.D.9: arithmetic patterns (in the addition and multiplication tables, odd and even) are not covered.
- 3.NBT.A.2: fluency adding and subtracting within 1,000 has no lesson. It appears in a single item (T4 Q11, 506 − 238) inside the rounding topic.
- 3.MD.C.7c: the area model for the distributive property (a × b + a × c as one rectangle) is not shown. T6 S4 teaches distributivity without area, and T3 S3 shows an L-shape only.

**Wrong-grade / mis-tagged**
- T9 "Comparing Fractions" Q8 uses 1/10. Grade-3 fractions are limited to denominators 2, 3, 4, 6 and 8. -> Use 1/8, 1/4, 1/2. [GRADE-LEVEL]

**Errors**
- `curr-math-g3.json` T8 "Fractions on a Number Line" Q10: "A number line is split into sixths. Which fraction belongs on it? -> [5/6 | 5/8 | 1/3 only]". 1/3 (= 2/6) does belong on the line, so a child who picks the "1/3" option is partly right, and the word "only" makes the distractor confusing. -> Replace with "1/5". [AMBIGUOUS]
- `curr-math-g3.json` T7 "Two-Step Word Problems" S0, S1, S2, Q2, Q8: all money is in "LE" (Egyptian pounds). -> Use $ (for example "3 pens × $4, pay $20"). [MINOR]
- `curr-math-g3.json` T11 "Quadrilaterals" S4: "A trapezoid has a pair of parallel sides." The wording is ambiguous between the exclusive definition (exactly one pair) and the inclusive one (at least one pair). The rest of the topic is carefully inclusive ("A square is a rectangle and a rhombus too!"). -> Say "at least one pair of parallel sides", which is the inclusive convention used in CCSS progressions. [FACT]
- `curr-math-g3.json` T10 "Mass and Liquid Volume" S3: the text says "A big water bottle holds about 1 liter", but the SHOW emoji is 🍼 (a baby bottle, about 0.25 L). The visual is misleading. -> Use 🧴, or a drawn 1-L bottle. [MINOR]

### Grade 4

**Coverage gaps**
- 4.OA.A.1 / 4.OA.A.2: multiplicative comparison ("35 is 5 times as many as 7", "times as many" word problems) is entirely missing.
- 4.NBT.B.4: fluent multi-digit addition and subtraction with the standard algorithm is not covered.
- 4.MD.A.2: word problems with distances, time intervals, liquid volume, mass and money, including fractions and decimals, are not covered.
- 4.MD.B.4: no line plot of fractional measurements (1/2, 1/4, 1/8).
- 4.MD.C.6: measuring angles with a protractor and sketching angles of a given measure is mentioned only in words (T5 L0, S3). There is no item where a child reads a protractor.
- 4.NF.B.3b: decomposing a fraction into a sum of fractions in more than one way (3/8 = 1/8 + 2/8 = 1/8 + 1/8 + 1/8) is not covered.
- 4.G.A.1: drawing and identifying points, lines, line segments and rays is not covered. Only "ray" appears, once (T5 L0).

**Wrong-grade / mis-tagged**
- T5 "Angles, Lines, and Units" is tagged 4.G.A.2 (classifying figures), but its content is 4.G.A.1 (angles, parallel and perpendicular lines), which is not tagged. Classification lives in T11. -> Retag T5 as 4.G.A.1.
- T7 "Comparing Unlike Fractions" S2 (4/9), S3 (4/7), Q0 (2/9), Q5 (3/7, 5/9) and Q11 (4/9) use denominators 7 and 9. 4.NF.A is limited to denominators 2, 3, 4, 5, 6, 8, 10, 12 and 100. -> Swap in 5/8, 5/12 and similar. [GRADE-LEVEL]
- T1 "Long Division" L1 / S2 teach the "divide, multiply, subtract, bring down" standard algorithm. 4.NBT.B.6 asks for place-value, area-model and partial-quotient strategies. The standard algorithm is 6.NS.B.2. The answers are fine, so this is acceptable as an extension, but the place-value framing in L0 should lead. [GRADE-LEVEL, light]

**Errors**
- `curr-math-g4.json` T7 Q10: "Ali ran 3/4 km. Mona ran 7/10 km." `curr-math-g4.json` T8 Q9 ("Omar walks 3/4 km") has the same issue. -> US: "3/4 mile". [MINOR]

### Grade 5

**Coverage gaps**
- 5.NF.B.3: fractions as division (a/b = a ÷ b, for example "3 pizzas shared by 4 people → 3/4 each") is missing.
- 5.NF.B.4b: the area of a rectangle with fractional side lengths, found by tiling, is missing.
- 5.MD.B.2: no line plot of fractional measurements, with operations on the plotted data (for example redistributing liquid equally).
- 5.NF.B.6: real-world multiplication with mixed numbers is not covered. Every product uses proper fractions or whole numbers.
- 5.NF.B.7c: word problems dividing unit fractions by whole numbers and vice versa are not covered. Every T1 division item is a bare computation.
- 5.OA.A.2: interpreting expressions without evaluating ("3 × (18,932 + 921) is three times as large as 18,932 + 921") is not covered. Only writing expressions is (T3 S5, Q11).

**Wrong-grade / mis-tagged**
- (none significant)

**Errors**
- `curr-math-g5.json` T0 "Adding Unlike Fractions" S1 TRY: "Common denominator of 4 and 6? -> [12 | 10 | 24]". 24 is **also** a common denominator of 4 and 6, so the distractor is correct. -> Ask "*Least* common denominator of 4 and 6?", or replace 24 with 8. [AMBIGUOUS]
- `curr-math-g5.json` T3 "Powers of Ten and Order of Operations" L1: "Dividing by 10 moves each digit one place to the right. 45 ÷ 100 = 0.45." The example divides by 100 (two places) under a rule stated for 10. -> "Dividing by 10 moves each digit one place to the right; dividing by 100 moves it two places: 45 ÷ 100 = 0.45." [MINOR]
- `curr-math-g5.json` T11 "Classifying 2D Shapes" S1: "2 same: isosceles". This is the exclusive definition, but the topic teaches inclusive hierarchies elsewhere (square ⊂ rectangle ⊂ parallelogram). Q0 handles it with "isosceles only", which is inconsistent with S1. -> "at least 2 equal sides: isosceles (so every equilateral triangle is also isosceles)". [FACT]
- `curr-math-g5.json` T6 Q11 ("125 LE a day"), T8 S0 ("12.75 LE") and T8 Q9 ("3.75 LE") use Egyptian-pound currency. -> Use $. [MINOR]
- `curr-math-g5.json` duplicated items: T2 S5 TRY "1.2 × 3" equals T8 S3 TRY, and T2 Q7 "0.6 × 0.3" equals T8 S3 SHOW. -> Vary the numbers. [MINOR]

### Grade 6

**Coverage gaps**
- 6.SP.A.1: recognizing statistical questions (questions that anticipate variability) is missing.
- 6.SP.A.2 / 6.SP.B.4: distribution shape, and displaying data in dot plots, histograms and box plots, are missing. T5 is computation-only.
- 6.SP.B.5c: interquartile range and mean absolute deviation are missing. Range is the only spread measure taught, and range is not a 6.SP measure of variability.
- 6.NS.C.6b: reflections across the axes (sign changes of coordinates) are missing.
- 6.NS.C.8: graphing and finding distances between points in all four quadrants with a shared coordinate is missing. It is tagged on T2, but there is no coordinate-distance item.
- 6.G.A.3: drawing polygons in the coordinate plane and using coordinates to find side lengths is missing.
- 6.EE.C.9: dependent and independent variables, with tables, graphs and equations such as d = 65t, are missing.
- 6.EE.A.2b: vocabulary (term, coefficient, factor, product, quotient, sum) is missing.
- 6.RP.A.3a / 6.RP.A.3d: plotting ratio-table pairs on the coordinate plane, and converting measurement units with ratio reasoning, are missing.

**Wrong-grade / mis-tagged**
- T2 "Negative Numbers" Q6: "It is 3 degrees outside. The temperature drops 8 degrees. → −5". Computing 3 − 8 is integer subtraction (7.NS.A.1). The same applies to Q8 ("How far apart are −3 and 4 → 7 units"), which is distance across zero (7.NS.A.1c). -> For grade 6, use same-sign distances via absolute value ("−3 and −8"), or move these items to a later grade. [GRADE-LEVEL]
- T2 is tagged 6.NS.C.8 without any coordinate-plane distance content (see the gaps above).

**Errors**
- `curr-math-g6.json` T7 "Long Division and Decimals" S0, S5 and Q11 ("1,248 LE", "12.75 LE … 102 LE") and T10 "Inequalities" S4 ("less than 50 LE") use Egyptian-pound currency. -> Use $. [MINOR]
- `curr-math-g6.json` T7 Q10: "6.5 L of fuel per 100 km" is a European fuel-economy convention that is unfamiliar in the US. -> "A car goes 32.5 miles per gallon. How far on 3 gallons?" or similar. [MINOR]
- `curr-math-g6.json` T0 "Ratios and Rates" S1: "Write it 2:3, 2 to 3, or 2/3." This presents a part-to-part ratio as the fraction 2/3 without a caveat, while Q9 tests that 1:3 means red is 1/4 of the total. The S1 wording invites the exact misconception Q9 checks. -> Add: "2/3 here compares the two amounts. It is not the fraction of the total." [MINOR]
- `curr-math-g6.json` T2 S0 ("−5°C"), T10 S0 ("at least 120 cm tall") and Q11 ("less than 600 kg") use metric units. US contexts use °F, inches and pounds. -> Optionally convert to US units. [MINOR]

Counts: coverage gaps 35, wrong-grade 9, errors 23 (wrong-answer 0, ambiguous 2, fact 2, grade-level 0, minor 19)


## English Language Arts

Overall: every TRY and Q was checked. No item has a wrong keyed answer; the first option is always defensible. The real weaknesses are (1) coverage: each grade's 12 topics cover the "headline" CCSS strands but leave out whole clusters (fluency everywhere, drama/poetry structure in G4, informative and narrative writing in G5, many L.x.1 sub-standards); (2) a handful of ambiguous items and loosely stated phonics rules in G1–G2; (3) heavy recycling of identical items across G2→G3 and G4→G5. SL (speaking and listening) is not addressed in any grade, which is expected for a self-paced app, but there is no discussion or presentation component at all.

### Grade 1

**Coverage gaps**
- RF.1.2c–d: isolating and segmenting phonemes is only incidental (T2 S4 counts sounds once). RF.1.2a long/short contrast in spoken words is split across T0 and T3 with no direct contrast drill.
- RF.1.3c: "common vowel team conventions for representing long vowel sounds" (ee, ea, ai, oa) is not taught in G1. Only final -e is taught, and vowel teams first appear in G2 T0.
- RF.1.3d–f: no lesson on "every syllable has a vowel sound", decoding two-syllable words, or reading inflectional endings (-s, -ed, -ing) as a decoding skill.
- RF.1.4: fluency (reading with purpose, accuracy, rate, expression, self-correction) is not covered.
- RL.1.1, RL.1.4 (words that suggest feelings or senses), RL.1.5 (storybooks vs. informational books, only touched in T10 S0), RL.1.6 (who is telling the story), RL.1.7, RL.1.9 (compare characters' adventures).
- RI.1.1, RI.1.3 (connections between individuals, events or ideas), RI.1.4, RI.1.6 (information from pictures vs. words), RI.1.7, RI.1.8 (reasons the author gives), RI.1.9 (two texts on the same topic).
- W.1.5–W.1.8: revising with guidance, digital tools, shared research, and recalling information are not covered.
- L.1.1a (upper/lowercase), L.1.1b (proper and possessive nouns), L.1.1d (possessive and indefinite pronouns), L.1.1g (conjunctions and, but, or, so, because), L.1.1h (determiners: articles and demonstratives), L.1.1i (prepositions), L.1.1j (imperative and compound sentences).
- L.1.2a (capitalize dates), L.1.2c (commas in dates and series), L.1.2d–e (spelling patterns, phonetic spelling).
- L.1.4 (context clues, affixes, inflections as meaning clues), L.1.5 (sorting into categories, defining by attributes, real-life connections, shades of meaning among verbs and adjectives), L.1.6.

**Wrong-grade / mis-tagged**
- `curr-english-g1.json` T5 "Nouns, Plurals and Pronouns" is tagged L.1.1b and L.1.1d, but it teaches only common nouns and personal pronouns. Proper nouns, possessive nouns and possessive/indefinite pronouns are absent. Add them, or drop the tags.
- T0 "Short Vowel Sounds" is tagged RF.1.2a (distinguish long from short), but it teaches only short vowels. The contrast is in T3, so move the tag to T3 or add a long/short sort.
- T8 "Sentences, Capitals and End Marks" is tagged L.1.2a ("capitalize dates and names of people"), but dates are never taught.

**Errors**
- `curr-english-g1.json` T0 "Short Vowel Sounds" S0: "Every word you say has a vowel in it. The vowels are a, e, i, o and u!" is false for my, fly, gym and by. **[FACT]** Fix: "Every word has a vowel sound. The vowels are a, e, i, o, u, and sometimes y."
- `curr-english-g1.json` T0 S4 TRY: "Blend s + u + n" offers [sun | sin | son]. If the options are read aloud, "son" sounds identical to "sun", so the item cannot be answered by ear. **[AMBIGUOUS]** Fix: replace "son" with "sat".
- `curr-english-g1.json` T3 "Silent e and Long Vowels" S2: "Silent e works with every vowel: a, i, o and u" lists four vowels and omits e. **[FACT]** Fix: "Silent e works with a, i, o and u (and sometimes e, as in Pete)", or add e to the list.
- `curr-english-g1.json` T4 "Sight Words" Q2: "___ are my friends." offers [They | Then | There]. "There are my friends" is also correct (pointing them out). **[AMBIGUOUS]** Fix: replace "There" with "Them".
- `curr-english-g1.json` T8 S3 TRY: "Which mark ends: We are home" offers [. | ? | !]. "We are home!" is equally acceptable. **[AMBIGUOUS]** Fix: replace "!" with "," or use a flat sentence such as "The sun is hot".
- `curr-english-g1.json` T10 "Nonfiction Text Features" Q9: "Which feature is at the back of the book?" offers [glossary | title | cover]. There is a back cover. **[AMBIGUOUS]** Fix: replace "cover" with "table of contents".
- `curr-english-g1.json` T1 "Consonant Blends" S1/Q0: a blend is defined as "two consonants". Three-letter blends (str, spl, scr) exist. **[MINOR]** Fix: "two or three consonants side by side; you hear each sound."
- `curr-english-g1.json` T5 S3: "If a noun ends in s, x, sh or ch, add es" omits z (buzz → buzzes). **[MINOR]** Fix: add z.

### Grade 2

**Coverage gaps**
- RF.2.3f: irregularly spelled high-frequency words are not revisited. RF.2.4: fluency is not covered.
- RL.2.4 (rhythm, alliteration, rhyme in poems and songs), RL.2.6 (different points of view of characters and voices in read-aloud), RL.2.7 (illustrations), RL.2.9 (two versions of the same story, e.g. Cinderella tales).
- RI.2.1 (only one Q), RI.2.3 (connections among historical events, scientific ideas or steps), RI.2.4, RI.2.6 (author's purpose, only T10 Q11), RI.2.8 (reasons that support points), RI.2.9 (compare two texts).
- W.2.6–W.2.8: digital publishing, shared research, recalling information. W.2.5 is taught in T11 S4 but untagged.
- L.2.1c (reflexive pronouns: myself, ourselves), L.2.2a product names, L.2.2d (generalize spelling patterns, e.g. cage → badge, boy → boil), L.2.2e (consult dictionaries), L.2.3 (formal vs. informal English).
- L.2.4a (sentence-level context clues), L.2.4e (glossaries and dictionaries for meaning), L.2.5a (real-life connections, e.g. foods that are spicy or juicy), L.2.6.

**Wrong-grade / mis-tagged**
- `curr-english-g2.json` T0 "Vowel Teams and Bossy R" is tagged RF.2.3e ("identify words with inconsistent but common spelling-sound correspondences"). R-controlled vowels are not that standard. Tag the topic RF.2.3b only, or add genuinely inconsistent spellings (e.g. ea in bread vs. leaf, ow in cow vs. snow).
- T1 "Syllables in Long Words" is tagged RF.2.3c ("two-syllable words with long vowels"), but every example is a closed short-vowel syllable (napkin, basket, muffin, picnic). Add long-vowel two-syllable words (e.g. rain-coat, cup-cake, pa-per).

**Errors**
- `curr-english-g2.json` T0 "Vowel Teams and Bossy R" S1–S2: "two vowels make one long sound" is illustrated with ay, ow and igh, which are not two vowels. The lesson also says "ow say[s] long o" without noting that ow also says /ou/ (cow, how). **[FACT]** Fix: "A vowel team is two or three letters that make one vowel sound", and add "ow can also say /ou/ as in cow."
- `curr-english-g2.json` T0 Q10: "The b_ _ t floats." offers [oa | ai | ee]. "The bait floats" is also a real, plausible sentence. **[AMBIGUOUS]** Fix: "The b_ _ t sails on the sea", or replace "ai" with "ie".
- `curr-english-g2.json` T2 "Compound Words" S1 TRY: "Which is a compound word?" offers [football | foot | ball game]. "Ball game" is an open compound, and many curricula count it as one. **[AMBIGUOUS]** Fix: replace it with "ball" or "footing".
- `curr-english-g2.json` T9 "Reading Stories" S2/Q2: S2 says "Every story has a problem in the middle", and Q2 keys "What usually happens in the middle? → A problem". Problems are usually introduced at the beginning; the middle is where characters try to solve it. **[FACT]** Fix: S2 "Most stories have a problem, and the characters try to solve it", and Q2 key "The characters try to solve the problem."
- `curr-english-g2.json` T8 "Capitals, Commas and Apostrophes" S3 TRY: "What is the contraction for can not?" The standard spelling is "cannot". **[MINOR]** Fix: "for cannot?"

### Grade 3

**Coverage gaps**
- RF.3.3a–d: Latin suffixes, multisyllable decoding, irregular words. RF.3.4: fluency. None are covered.
- RL.3.1, RL.3.4 (literal vs. nonliteral language in a text), RL.3.5 (chapter, scene, stanza: how parts build on earlier parts), RL.3.6 (own point of view vs. narrator's), RL.3.7, RL.3.9 (compare stories by the same author). Drama and poetry are absent.
- RI.3.1, RI.3.4 (domain-specific words), RI.3.5 (search tools: key words, sidebars, hyperlinks), RI.3.6 (own point of view vs. author's), RI.3.7 (maps, photos), RI.3.9 (compare two texts).
- W.3.4–W.3.6, W.3.8. Planning and revising are only mentioned in T11 S6.
- L.3.1a for verbs, adjectives and adverbs (only nouns and pronouns are taught), L.3.1f pronoun–antecedent agreement.
- L.3.2a (capitalize words in titles), L.3.2e (spelling when adding suffixes: sitting, smiled, cries, happiness), L.3.2f (spelling patterns), L.3.2g (dictionaries for spelling).
- L.3.3a–b (word choice for effect, spoken vs. written English).
- L.3.4c (root words: company/companion), L.3.4d (glossaries and dictionaries).
- L.3.5b (real-life word connections), L.3.5c (shades of meaning: knew, believed, suspected, heard, wondered), L.3.6 (spatial and temporal words).

**Wrong-grade / mis-tagged**
- `curr-english-g3.json` T0 "Nouns and Pronouns" is tagged L.3.1a ("explain the function of nouns, pronouns, verbs, adjectives, and adverbs"), but only nouns and pronouns are taught.
- T4 "Subject-Verb Agreement" is tagged L.3.1f, which also requires pronoun–antecedent agreement. That is never taught.
- T5 "Prefixes and Suffixes" is tagged L.3.4c (root words, e.g. company/companion), but the topic teaches base words only. It largely duplicates G2 T3: the careless TRY is identical, and un-/re-/-ful/-less/-er, unhappy and painter all reappear. Add real L.3.4c content and more new affixes.
- T2 "Verb Tenses" and T0 plurals recycle G2 T5/T6 items nearly verbatim (go → went, eat → ate, see → saw, write → wrote, make → made, child → children, foot → feet). These are G2 standards (L.2.1b, L.2.1d). Replace them with new irregular verbs and plurals.

**Errors**
- `curr-english-g3.json` T7 "Context Clues and Multiple-Meaning Words" Q4: "Which word has more than one meaning?" offers [bark | jump | happy]. "Jump" also has several meanings (to leap; a sudden rise; to start with fright). **[AMBIGUOUS]** Fix: replace "jump" with "quietly".
- `curr-english-g3.json` T0 "Nouns and Pronouns" Q1: asks for a proper noun, but the topic never teaches proper vs. common nouns. **[MINOR]** Fix: add one step: "A proper noun names a special person, place or thing and starts with a capital: Egypt, Mona."

### Grade 4

**Coverage gaps**
- RF.4.3 (morphology for multisyllabic words), RF.4.4 (fluency).
- RL.4.1 (refer to details when inferring), RL.4.4 (mythological allusions, e.g. Herculean), RL.4.7, RL.4.9 (similar themes in stories and myths from different cultures).
- RL.4.5: structural elements of poems (verse, rhythm, meter) and drama (cast of characters, settings, descriptions, dialogue, stage directions). This is entirely missing: G4 has no poetry or drama topic.
- RI.4.1, RI.4.4 (domain-specific words), RI.4.7 (charts, graphs, timelines, animations), RI.4.8 (reasons and evidence), RI.4.9 (integrate two texts).
- W.4.4–W.4.6, W.4.8 (only "list your sources"), W.4.9.
- L.4.1e (prepositional phrases), L.4.2a (capitalization).
- L.4.3a–c (precise words and phrases, punctuation for effect, formal vs. informal contexts).
- L.4.6 (precise and domain-specific vocabulary, e.g. quizzed, whined, stammered; wildlife, conservation).

**Wrong-grade / mis-tagged**
- `curr-english-g4.json` T9 "Figurative Language" is tagged RL.4.4, whose distinctive G4 content is words that "allude to significant characters found in mythology (e.g., Herculean)". Nothing on allusions is taught. Add 1–2 items (Herculean, Achilles' heel) or drop the tag.
- T7 "Text Structure" is tagged RI.4.6 (compare a firsthand and a secondhand account of the same event, describing differences in focus and information). Only definitions are given (S5, Q10). Add a paired-account comparison item.

**Errors**
- `curr-english-g4.json` T2 "Main Idea and Summarizing" Q8: the details are "Dolphins use clicks… whistle like a name… They work in teams", and the key is "Dolphins communicate in many ways." "They work in teams" does not support communication. **[MINOR]** Fix: replace it with "They slap the water with their tails to send signals."
- `curr-english-g4.json` T3 "Relative Pronouns and Adverbs" S2 SHOW: "the bike which is red" uses restrictive "which", while US usage (the app's target) prefers "that" without a comma. **[MINOR]** Fix: "the bike, which is red, is mine", or use "that".
- `curr-english-g4.json` T3 Q11: in "To ___ did you give the gift? → whom", whom is an interrogative pronoun here, not a relative pronoun, so the item does not test the topic. **[MINOR]** Fix: "The girl to ___ I gave the gift is my cousin. → whom".
- `curr-english-g4.json` T4 "Greek and Latin Roots" Q1, Q3, Q4, Q5: the items rely on -logy, trans-, scope and auto-, none of which is taught in the topic (only tele, phon, graph, port, spect, aqua, bio). **[MINOR]** Fix: add trans = across, scope = see/look, auto = self, -logy = study of to S1/S2.
- `curr-english-g4.json` T6 "Progressive Verb Tenses" S4: "drop a silent e, or double the last consonant, before -ing" reads as if any word may double. Doubling applies only after a single short vowel plus a single consonant (run → running, but rain → raining, visit → visiting). **[MINOR]** Fix: add "after a short vowel (run → running)".
- `curr-english-g4.json` T8 "Modal Verbs and Adjective Order" S3: the order "opinion, size, age, color, origin, material" omits shape (before color) and purpose (last). **[MINOR]** Fix: "opinion, size, age, shape, color, origin, material, purpose", with an example such as "a round wooden table".

### Grade 5

**Coverage gaps**
- RF.5.3 (morphology for unfamiliar multisyllabic words), RF.5.4 (fluency).
- RL.5.1 and RI.5.1: quoting accurately from a text to support inferences. Never taught.
- RL.5.5: how chapters, scenes or stanzas fit together. Only "stanza" is defined; drama is absent.
- RL.5.7 (multimedia elements), RL.5.9 (compare stories in the same genre on themes).
- RI.5.3 (relationships between individuals, events or ideas in historical/scientific texts), RI.5.4 (domain vocabulary), RI.5.7 (multiple print/digital sources to locate answers).
- W.5.2 (informative/explanatory) and W.5.3 (narrative): both entirely missing. G5 T11 is opinion writing only.
- W.5.4, W.5.6, W.5.7 (short research projects), W.5.9.
- L.5.2d (titles of works: underline, quotes, italics), L.5.2e (spelling).
- L.5.3a–b (expand, combine and reduce sentences; varieties of English in stories, dramas, poems).
- L.5.6 (academic and logical-relationship words such as however, although, nevertheless, moreover). Only a few transitions appear.

**Wrong-grade / mis-tagged**
- `curr-english-g5.json` T3 "Poetry and Figurative Language" is tagged RL.5.5 ("explain how a series of chapters, scenes, or stanzas fits together to provide the overall structure"). The topic defines stanza, rhythm and rhyme but never asks how stanzas fit together. Add a two-stanza item, e.g. "Stanza 1 describes the problem; what does stanza 2 do?"
- T9 "Main Ideas and Text Structures" is tagged RI.5.5, which requires comparing structures across two or more texts. Every item is single-text, and the topic largely duplicates G4 T7 (the same four structures and signal words).
- T6 "Perfect Verb Tenses" teaches L.5.1d (inappropriate tense shifts) in S5 and Q10 but does not tag it. Add the tag.
- T4 "Idioms, Adages and Word Relationships" and T5 "Greek and Latin Roots" recycle G4 items verbatim:
  - G4 T9 → G5 T4: "a piece of cake", "under the weather", "spill the beans", "hit the books", and "antonym of ancient → modern".
  - G4 T4 → G5 T5: "An autograph is… a person's own signature", "graph = write", "Biology", and "The arid desert had no rain".
  - G3 T7 → G5 T4: "Break a leg".

  Replace these with new G5-level items.

**Errors**
- `curr-english-g5.json` T3 "Poetry and Figurative Language" Q0: "My teacher is a walking dictionary." offers [metaphor | simile | hyperbole]. The phrase is also an exaggeration, so "hyperbole" is defensible. **[AMBIGUOUS]** Fix: replace "hyperbole" with "onomatopoeia", or use a non-exaggerating metaphor ("The road was a ribbon of silver").
- `curr-english-g5.json` T8 "Using Commas Correctly" S0: "Commas are tiny pause signs. They help readers know when to take a breath." This contradicts the rule-based teaching that follows, and kids then over-comma (the very error S5 warns about). **[FACT]** Fix: "Commas separate parts of a sentence so it is clear."
- `curr-english-g5.json` T7 "Conjunctions, Prepositions and Interjections" Q0: "Not only is she smart, ___ she is kind. → but also" gives the stilted "but also she is kind". **[MINOR]** Fix: "She is not only smart ___ kind. → but also".
- `curr-english-g5.json` T9 Q9: "A description structure gives…" asks about a structure the topic never teaches (S2–S5 cover four structures). **[MINOR]** Fix: add a description step, or drop the item.

### Grade 6

**Coverage gaps**
- RL.6.1: citing textual evidence for literature. It is covered only for informational text (T9).
- RL.6.7: reading vs. listening to or viewing a text.
- RL.6.9: compare texts in different forms or genres, e.g. a story and a poem, or historical fiction and fantasy.
- Drama: scenes and stage directions within RL.6.3/RL.6.5 are absent.
- RI.6.3: how a key individual, event or idea is introduced, illustrated and elaborated (anecdotes, examples).
- RI.6.4: figurative, connotative and technical meanings in informational text.
- RI.6.7: integrating information from different media and formats (charts, video). Only text features appear.
- W.6.4, W.6.6, W.6.7 (short research projects), W.6.9 (draw evidence from texts).
- L.6.1e: recognize variations from standard English.
- L.6.3b: maintain consistency in style and tone. It is touched only by T10's formal-style item.
- L.6.6: general academic and domain-specific vocabulary.

**Wrong-grade / mis-tagged**
- `curr-english-g6.json` T7 "Sentence Variety and Punctuation" S5, Q4 and Q5 re-teach fragments and run-ons (L.4.1f). Q4 "After the game." is identical to G4 T1 Q1. T8's structure and text-feature items likewise repeat G4 T7 and G5 T9. Replace the repeats with G6-level work, such as RI.6.5 section-function and L.6.3b tone-consistency items.

**Errors**
- `curr-english-g6.json` T6 "Pronoun Case and Vague Pronouns" S1/S2: the subjective list "I, he, she, we, they" and the objective list "me, him, her, us, them" both omit "you" and "it", which belong to both cases. Students may conclude that they belong to neither. **[MINOR]** Fix: add "you, it" to both lists and note that they do not change form.
- `curr-english-g6.json` T10 "Writing Argument and Informative Essays" S1 TRY: "An argument must begin with… a clear claim." W.6.1a requires that the claim be introduced, not that the essay begin with it; essays often open with a hook. **[MINOR]** Fix: "An argument must include… a clear claim", or "The introduction should state…".

Counts: coverage gaps 54, wrong-grade 16, errors 27 (wrong-answer 0, ambiguous 8, fact 5, grade-level 0, minor 14)


## Science

Scope: every L/S/TRY/Q line in `curr-science-g1..g6.json` (via the dump) was read. No item has a wrong first option. Most problems are mis-tagged standards, Kindergarten content placed in Grade 1, Grade 6 middle-school PEs that are missing, and a few misconceptions.

### Grade 1

**Coverage gaps**
- 1-PS4-4 (design and build a device that uses light or sound to communicate over a distance) is only mentioned. T0 S4/Q10 describe a cup phone, but there is no design, build or test task. Fix: add a "build a cup phone or flashlight signal, then test and improve it" step.
- K-2-ETS1-1..3 are not taught in G1. They appear only in G2 T10. This is acceptable for the K-2 band, but G1 has no engineering at all.

**Wrong-grade / mis-tagged**
- T6 "The Five Senses" [1-LS1-1, K-LS1]: senses are not a G1 PE. 1-LS1-1 is about mimicking plant and animal structures, and K-LS1 is a Kindergarten code.
- T7 "Healthy Habits" [Health – Grade 1, K-ESS3-1]: not NGSS science. K-ESS3-1 is about how plants' and animals' needs relate to where they live, not hygiene.
- T8 "Living and Nonliving" [K-LS1-1, 1-LS1]: a Kindergarten PE.
- T9 "Animal Groups" [1-LS1, 1-LS3-1]: vertebrate classes are not in any K-2 PE. 1-LS3-1 is about young resembling their parents. This topic also duplicates G3 T8.
- T10 "Weather Around Us" [K-ESS2-1, K-ESS3-2]: Kindergarten PEs.
- T11 "Pushes and Pulls" [K-PS2-1, K-PS2-2]: Kindergarten PEs.
- Net effect: 6 of 12 G1 topics are Kindergarten or non-science content.

**Errors**
- `curr-science-g1.json` T11 "Pushes and Pulls" S4 TRY: "A goalie catches the ball. The pull… -> [stops it…]". Catching applies a force against the ball's motion (a push back on it), not a pull, and this clashes with S1/S2, which define a push as moving away and a pull as moving closer. -> Reword to "The goalie's push stops it" or "The force… stops it". [FACT]
- `curr-science-g1.json` T6 "The Five Senses" S1 TRY and Q0: "How many senses do people have? -> Five". This is the traditional five, but stating it as a fact is a known oversimplification (balance, body position, temperature and pain are also senses). -> Reword to "We have five main senses…". [MINOR]

### Grade 2

**Coverage gaps**
- 2-ESS2-1 (compare multiple solutions designed to slow or prevent wind or water erosion) is only partly covered. T5 lists walls, plants and fences, but no item compares solutions or their trade-offs. Fix: add "Which works better on a steep hill, a wall or grass? Why?".

**Wrong-grade / mis-tagged**
- T7 "The Water Cycle" [2-ESS2-3, 2-PS1-4]: 2-ESS2-3 only covers where water is found and that it can be solid or liquid. The full evaporation/condensation/precipitation cycle is MS-ESS2-4 (and it is repeated in G6 T2). This is fine as enrichment, but the tag is wrong.
- T11 "Insects and Spiders" [2-LS4-1, 1-LS1]: 2-LS4-1 is about diversity of life in habitats, not body-part counts, and 1-LS1 is a G1 code. The topic duplicates G1 T9 S5/Q4/Q8.

**Errors**
- `curr-science-g2.json` T9 "Rocks and Soil" Q10: "Old leaves in the soil give plants… -> [food (nutrients)…]". This teaches the classic "plants get food from soil" misconception and contradicts T2 L1 ("They use light to make their own food") and G5 T1. -> Change the option to "nutrients (minerals)". [FACT]
- `curr-science-g2.json` T4 "Habitats" S4 SHOW: "🧊 🐻‍❄️ 🐧". It shows a polar bear and a penguin in the same polar habitat, but polar bears live only in the Arctic and penguins (almost) only in the Southern Hemisphere. This is a common misconception. -> Use a seal or arctic fox instead of the penguin, or show two separate poles. [FACT]
- `curr-science-g2.json` T6 "Solids, Liquids and Gases" Q2: "Which one is a gas? -> Steam". The visible "steam" cloud is condensed droplets; the gas is invisible water vapor. -> Use "Water vapor" or "The air in a balloon". [MINOR]
- `curr-science-g2.json` T3 "Seeds and Pollination" S1: "Pollen is yellow dust in flowers." Pollen comes in many colors. -> "Pollen is a fine powder made by flowers, often yellow." [MINOR]

### Grade 3

**Coverage gaps**
- 3-PS2-4 (define a simple design problem that can be solved by applying magnets) is only mentioned. T1 S5/Q10 name uses for magnets, but there is no design-problem task. Fix: add "design a latch that keeps a door shut", with criteria.
- 3-5-ETS1 is tagged on T7 but not taught in G3. It is taught in G4 T11.

**Wrong-grade / mis-tagged**
- T6 "The Scientific Method" [3-5 Science Practices, 3-PS2-1]: this is practices content. The 3-PS2-1 (balanced forces) tag does not match.
- T7 "Simple Machines" [3-PS2-1, 3-5-ETS1]: simple machines are not in any NGSS K-5 PE, and neither tag matches the content.
- T8 "Vertebrates and Invertebrates" [3-LS4, 3-LS1]: classification by backbone is not an NGSS PE (3-LS1-1 is life cycles, 3-LS4 is fossils and variation). It also duplicates G1 T9.
- T10 "Phases of the Moon" [1-ESS1-1, 5-ESS1]: moon phases are MS-ESS1-1. 1-ESS1-1 is only observing patterns, and 5-ESS1 covers sun distance and shadows, not phases. The topic is taught again in G6 T4.
- T11 "Bones and Muscles" [4-LS1-1, Health – Grade 3]: 4-LS1-1 is a Grade 4 PE, and G4 T3 already covers it.

**Errors**
- `curr-science-g3.json` T7 "Simple Machines" Q0: "Why do we use simple machines? -> To make work easier". In physics, simple machines do not reduce work; they reduce the force needed or change its direction. This contradicts S1 and Q10 ("less force"). -> "To make a job easier by using less force or changing its direction." [FACT]
- `curr-science-g3.json` T1 "Magnets and Static" S4 TRY: "Static can pull… -> [hair | rocks | water away]". The distractor "water away" is confusing: a charged balloon really does pull on (bend) a thin stream of water, so a child who knows this may pick it. -> Replace it with a clearly wrong option, such as "sunlight". [AMBIGUOUS]
- `curr-science-g3.json` T10 "Phases of the Moon" Q10: "The Islamic months begin with seeing the… -> new crescent moon". This is cultural or religious calendar content, not an NGSS science outcome, in a US science quiz. -> Replace it with a science item, such as "About how many days from one full moon to the next?". [GRADE-LEVEL]
- `curr-science-g3.json` T5 "Weather, Climate and Hazards" S1/S2: the SHOW lines "🌡️ 30°C", "Mon ☀️ 31° / Tue 🌧️ 24°" use Celsius only. US weather reports, and what G3 children see, use °F. -> Show both units ("86°F (30°C)"). [MINOR]

### Grade 4

**Coverage gaps**
- 4-PS3-4 (apply ideas to design, test and refine a device that converts energy) is only described (T0 S4, T5 L4). There is no design-and-test task. Fix: add a "build a wind-powered spinner: criteria, test, improve" sequence.

**Wrong-grade / mis-tagged**
- T7 "Earth's Layers" [4-ESS2-2, MS-ESS2-1]: Earth's interior structure is in neither PE. 4-ESS2-2 is about map patterns of Earth's features, and MS-ESS2-1 is the rock cycle. The content is fine as enrichment, but the tags are wrong.

**Errors**
- `curr-science-g4.json` T11 "Engineering: Testing Solutions" Q7: "Only 50 pounds can be spent." In a US course, "pounds" reads as weight, which turns a budget constraint into a load constraint, and in this lesson load is the criterion (Q8). -> "Only $50 can be spent." [AMBIGUOUS]
- `curr-science-g4.json` T0 "Energy Transfer" S1 TRY: "Which has more energy? -> [a fast car | a slow car | a parked car]". This is only true if the cars have the same mass (4-PS3-1 compares the same object). Q1 already phrases it correctly. -> "The same car moving fast / slowly / parked". [AMBIGUOUS]
- `curr-science-g4.json` T9 "Animal Adaptations" S3: "A chameleon can blend in with leaves" (used for Q3 camouflage). Chameleons change color mainly to signal and to control temperature, not for camouflage, which is a popular misconception. -> Use a stick insect, leaf-tail gecko or snowshoe hare. [MINOR]

### Grade 5

**Coverage gaps**
- None substantive. All 13 listed 5th-grade PEs are taught (5-PS1-1..4, 5-PS2-1, 5-PS3-1, 5-LS1-1, 5-LS2-1, 5-ESS1-1..2, 5-ESS2-1..2, 5-ESS3-1). 3-5-ETS1 is covered in G4 T11 only.

**Wrong-grade / mis-tagged**
- T10 "Classification of Living Things" [MS-LS4, 3-LS4]: Linnaean taxonomy (kingdom to species, binomial names) is in no NGSS PE. MS-LS4 is evolution and natural selection, and 3-LS4 is fossils and variation.
- T6 "Mixtures and Solutions" [5-PS1-4, 5-PS1-3]: 5-PS1-4 is about mixing that produces new substances, which is the opposite of mixtures and solutions. Only 5-PS1-3 fits.

**Errors**
- `curr-science-g5.json` T10 "Classification of Living Things" S2 and Q5: "The biggest groups are kingdoms" / "Which is the biggest group? -> Kingdom". Current biology places domains (Bacteria, Archaea, Eukarya) above kingdoms. Within the given options the answer is still right. -> Add "Domains are even bigger than kingdoms" or reword to "biggest group in this list". [MINOR]

### Grade 6

Grade 6 is checked against a common integrated grade-6 sequence. California's preferred integrated model, for example, puts thermal energy (MS-PS1-4, MS-PS3-3/-4), weather and climate (MS-ESS2-4/-5/-6, MS-ESS3-5), cells and body systems (MS-LS1-1/-2/-3/-8) and MS-ETS1 in grade 6. NGSS MS is a 6-8 band, so the gaps listed below that fall outside such a sequence would normally be met in G7-8. They are listed because this is the app's last grade.

**Coverage gaps**
- MS-LS3-1 (mutations change proteins and affect traits) and MS-LS3-2 (asexual vs sexual reproduction and genetic variation) are tagged on T8 but not taught. T8 covers genes, chromosomes and dominant/recessive only. There is no mutation and no asexual reproduction.
- MS-LS2-1..5 (ecosystems: resource availability, interactions, cycling of matter and energy flow, ecosystem disruption, biodiversity solutions): there is no G6 topic.
- MS-PS4-1..3 (wave properties, reflection/absorption/transmission, digital vs analog signals): there is no G6 topic.
- MS-ETS1-1..4 (engineering design: criteria and constraints, evaluating solutions, iterative testing): there is no G6 topic. The only engineering in the course is K-2 (G2 T10) and 3-5 (G4 T11).
- MS-PS1-4 (adding or removing thermal energy changes particle motion and state) is missing. T5 covers heat transfer but not particle motion or state change.
- MS-PS3-3 (design, construct and test a device that minimizes or maximizes thermal energy transfer) is only described (T5 L2, S2, Q5). There is no design-and-test task.
- MS-PS2-1/-2 (Newton's third law, forces and mass) and MS-PS3-1/-2/-5 (kinetic and potential energy, energy transfer) are missing.
- MS-LS1-4/-5 (reproductive behaviors and structures, factors in organism growth) and MS-LS4-1..6 (fossil record, natural selection, adaptation) are missing.
- MS-ESS3-1/-4 (uneven distribution of resources, population growth and resource use) and MS-ESS1-4 (geologic time scale) are missing. MS-ESS1-3 (scale of solar-system objects) gets only one step (T4 S5).

**Wrong-grade / mis-tagged**
- T3 "Plate Tectonics" [MS-ESS2-1, …]: MS-ESS2-1 is the rock cycle, which is taught in T9, not here. The right core tags for this topic are MS-ESS2-3, MS-ESS2-2 and MS-ESS3-2.

**Errors**
- `curr-science-g6.json` T8 "Genetics and Heredity" S3 and Q10: "B (brown) dominant / b (blue) recessive / Bb → brown". Human eye color is polygenic, not a single dominant/recessive gene. This is a textbook misconception (it implies two blue-eyed parents can never have a brown-eyed child). -> Use a true single-gene example, such as Mendel's pea flower color (P purple / p white). [FACT]
- `curr-science-g6.json` T7 "Chemical Reactions" S4 and Q7: "An instant cold pack gets cold because the reaction takes in heat". Most instant cold packs work by ammonium nitrate dissolving, which is an endothermic dissolution (a physical process), not a chemical reaction. -> Use a true endothermic reaction (baking soda + citric acid or vinegar) or say "the process takes in heat". [MINOR]
- `curr-science-g6.json` T11 "Photosynthesis and Respiration" S4: "only plants and algae do photosynthesis". Cyanobacteria (and some other microbes) also photosynthesize. -> "mainly plants, algae and some bacteria". [MINOR]
- `curr-science-g6.json` T6 "Atoms and Molecules" Q0: "What is everything made of? -> [Atoms | Only water | Light]". Light is not made of atoms, so "everything" includes the distractor's own subject. -> "What is all matter made of?" [MINOR]

Counts: coverage gaps 15, wrong-grade 17, errors 18 (wrong-answer 0, ambiguous 3, fact 5, grade-level 1, minor 9)


## Social Studies

Scope: all 72 topics (G1-G6, T0-T11), every L/S/TRY/Q line read. No lesson files edited. I checked every TRY and Q answer key (first option), and **found no wrong answer keys**. The problems are factual slips, oversimplifications, framing, and tags or coverage.

Note on tags: socialstudies.org returned 403, so the C3 indicator wording comes from the framework as I remember it. Where I am not sure of an indicator's exact number, I quote its wording and mark it "verify number".

### All grades

**Coverage gaps**
- C3 Dimensions 1, 3 and 4 are almost absent. There are no compelling or supporting questions, very little evaluating of sources (one item, G4 T9 S4), no task where the child builds a claim from evidence, and no "taking informed action" or communicating conclusions. Each grade needs at least one inquiry topic. For example, G1: "Why do we need rules?" with a class-rule vote; G5: "Was the Revolution revolutionary for everyone?" with two primary sources.

### Grade 1

**Coverage gaps**
- No Pledge of Allegiance, and no meaning of the national anthem. The anthem is only named in T5 Q9, and the Pledge first appears in G3 T5. Both are standard in G1 (TX 1.13, CA 1.3).
- Maps are only read, never made. D2.Geo.1.K-2 asks children to *construct* maps of familiar places. Nothing covers home address, a classroom or neighborhood map, or relative location (near/far, left/right of).
- Weather, seasons and how they affect people's lives (D2.Geo.4.K-2) are missing.
- Making a group decision is not covered: class voting and agreed discussion rules (D2.Civ.9/11.K-2). Voting first appears in G2 T3.

**Wrong-grade / mis-tagged**
- `curr-social-g1.json` T5 "American Symbols and Holidays" is tagged D2.Civ.14.K-2. That indicator is "Describe how people have tried to improve their communities over time" and has nothing to do with symbols. C3 has no indicator for symbols, so tag it to a state standard (TX 1.13 / CA 1.3) and keep D2.His.1.K-2 only for holiday sequencing.
- T9 "Jobs and Earning Money" is tagged D2.Eco.1.K-2 (scarcity). The content is earning income and saving, so tag it D2.Eco.6.K-2 ("Explain how people earn income") and D2.Eco.10.K-2 ("Explain why people save").
- T2 "Maps and Globes" is tagged D2.Geo.1.K-2 (construct maps), but the topic only *uses* maps and globes. Tag it D2.Geo.3.K-2, or add a map-making task.

**Errors**
- `curr-social-g1.json` T6 "Me and My School" Q7 and Q9: one distractor is "the teacher's pet", an idiom used to tease children, and the Q9 key says "keep your room and desk tidy" when the question is about school. -> Change the distractor to "the class goldfish" and the key to "keep your classroom and desk tidy". [MINOR]
- `curr-social-g1.json` T4 Q11 and T9 Q5 are the same question, "Who builds houses? -> builder". Several other near-duplicates repeat across topics, such as "horse and wagon long ago" in T1 Q9, T7 Q8 and G2 T4 Q0. -> Replace one copy in each pair. [MINOR]

### Grade 2

**Coverage gaps**
- No Native American peoples or other first communities. TX and CA G2 history usually covers them, and they first appear in G3 T2.
- Weather, climate and natural disasters (D2.Geo.4.K-2, D2.Geo.12.K-2) are missing.
- How people improve their communities is missing: rights and responsibilities in the community, volunteering, petitions (D2.Civ.6.K-2, D2.Civ.14.K-2). T3 covers only government and voting.
- T5 "Inspiring Americans" has only African American leaders, presidents, Helen Keller and Neil Armstrong. It has no Native American, Latino or Asian American figure and no woman scientist (for example Sacagawea, César Chávez, Sally Ride), which TX and CA G2 lists include.

**Wrong-grade / mis-tagged**
- `curr-social-g2.json` T2 "Map Skills" (L2, L3, S4, Q2-Q8) and T6 "Continents and Oceans" teach the same facts (7 continents, 5 oceans, largest, Egypt and the US). -> Turn T2 into grid, scale and community-map practice.
- T8 "Cultures and Traditions" is tagged D2.His.3.K-2 (questions about individuals who shaped historical change), which does not fit. -> Tag it D2.Geo.6.K-2 (cultural characteristics of places) and/or D2.His.4.K-2.
- T9 "Egypt and the World" is tagged D2.Geo.1.K-2 (construct maps), but it is a locate-and-describe topic, so D2.Geo.3.K-2 fits better. The topic itself is off-standard for US G2: Egypt-specific. This is a deliberate choice, not an error.
- T11 "Saving and Spending" is tagged D2.Eco.2.K-2. -> D2.Eco.10.K-2 (why people save) and D2.Eco.9.K-2 (role of banks).
- T1 "Producers and Consumers" is tagged D2.Eco.2.K-2 (benefits and costs of personal decisions), which does not fit. -> Use the K-2 indicators on skills to produce goods and services and on goods and services produced in the local community (D2.Eco.3/4.K-2, verify number).

**Errors**
- `curr-social-g2.json` T4 "Communities Long Ago" S0 says "100 years ago" with a SHOW of "⏪ 1925". In 2026 that is wrong, and it will keep drifting. -> Remove the hard-coded year ("about 100 years ago") or compute it. [MINOR]
- `curr-social-g2.json` T4 Q4 asks "Which is a way we travel today that people did not have long ago? -> Airplanes". S0 sets "long ago" at 1925, when airplanes already existed, and T10 S2 dates the first flight to 1903. -> Set this topic's "long ago" to about 150 years ago, or change the item to "jet airplanes / cars for every family". [MINOR]
- `curr-social-g2.json` T3 Q8 asks "How old must Americans be to vote? -> 18". Only U.S. citizens can vote. -> "How old must U.S. citizens be to vote?" [MINOR]
- `curr-social-g2.json` T10 S2 says "flew the first airplane" and Q3 asks "Who flew the first airplane?". Gliders and balloons came earlier; the Wrights made the first powered, controlled flight, and G4 T4 correctly says "first powered airplane". -> Add "powered". [MINOR]
- `curr-social-g2.json` T8 S2-S3 and Q2-Q10, plus `curr-social-g1.json` T8 S4 and Q7-Q8: the holidays taught are Eid, Ramadan, Diwali, Lunar New Year, Thanksgiving and US civic days. No Christian holiday (including Coptic Christmas, a national holiday in Egypt) and no Jewish holiday appears in G1-G2. US guidance asks for a balanced, descriptive treatment of religious holidays. -> Add Christmas/Coptic Christmas and Hanukkah (or Passover) to one step and one question each. [BIAS]

### Grade 3

**Coverage gaps**
- No US local or community history. CA G3 is "local history" and TX G3 covers how communities are founded and their landmarks. T9 uses only Cairo and New Cairo, so no American community is studied over time and no local historic person or landmark appears.
- The levels and branches of government are never compared. T0 covers local government and how the mayor and council are chosen, but nothing sets local, state and national side by side or introduces the three branches (CA 3.4).
- No timelines or chronology at the 3-5 level (D2.His.1.3-5).
- VA G3 content (ancient Greece, Rome, Mali) is not here. Greece and Rome appear in G6, but **Mali, and any West African empire, is missing from the whole course.**

**Wrong-grade / mis-tagged**
- `curr-social-g3.json` T6 "Communities Around the World" is tagged D2.Geo.6.3-5 (characteristics influencing population distribution). The content is adapting to climate and culture, so D2.Geo.4.3-5 fits better.
- T7 "Income, Spending and Trade" is tagged D2.Eco.1.3-5 (costs and benefits of individual choices). The content is barter, money, imports and exports. -> Use the 3-5 indicators "Explain why individuals and businesses specialize and trade" and "Explain the role of money in making exchange easier" (verify numbers).
- T10 "Public Services and Taxes" is tagged D2.Civ.1.3-5. The core idea is government-provided services paid for by taxes, which matches the 3-5 Economics indicator on how government pays for the goods and services it provides (verify number). Keep Civ.1 as a secondary tag.

**Errors**
- `curr-social-g3.json` T6 "Communities Around the World" S4 says "farming villages have grown crops like wheat and cotton for thousands of years". Wheat and barley go back thousands of years, but cotton became a major Egyptian crop only in the 1820s, under Muhammad Ali. -> "...have grown wheat and barley for thousands of years; cotton became a big crop about 200 years ago." [FACT]
- `curr-social-g3.json` T3 "Immigration" L3 and Q11 call the US "a nation of immigrants" without noting that Native Americans were already here and that enslaved Africans were brought by force, not as immigrants. Q8 and L2 present moving as a free choice. -> Add one line: "Native Americans lived here first, and many Africans were brought by force and enslaved; they were not immigrants." Optionally add Angel Island (West Coast). [BIAS]
- `curr-social-g3.json` T1 "Landforms and Water" S4 says "Rivers flow to oceans." Many rivers end in seas, lakes or other rivers, and the same step's SHOW has the Nile flowing to the Mediterranean, which is a sea. -> "Rivers flow downhill into seas, lakes, oceans or other rivers." [MINOR]
- `curr-social-g3.json` T2 "Native Americans" S1 SHOW says "Iroquois", while L2 and Q2 say "Haudenosaunee" and never link the two names. `curr-social-g4.json` T2 does the same (S1 and its TRY say "Iroquois"; L0, Q0 and Q7 say "Haudenosaunee"). -> Say once "the Haudenosaunee (also called Iroquois)" and then use one name. [MINOR]
- `curr-social-g3.json` T7 S4 and Q7 say "Egypt is famous for exporting cotton and oranges." Oranges are correct (Egypt is among the top exporters). Cotton is a historic export and is small today; the leading exports are fuels, fertilizers and gold. -> "Egypt exports goods such as oranges and cotton" (drop "famous"), or use oranges plus another current export. [MINOR]

### Grade 4

**Coverage gaps**
- **There is no state history at all.** CA G4 covers missions, Mexican rule, the Gold Rush and statehood in 1850. TX G4 covers Spanish missions, the Texas Revolution and the Alamo, the Republic of Texas, and annexation in 1845. These are the core G4 themes in both states, and this grade instead teaches national geography, inventors and economics. -> Add at least two topics, such as "Settling the Southwest: Missions and Ranchos" and "From Territory to State".
- No state constitution, and no federal-vs-state division of powers (federalism). T1 covers state branches only.
- No Spanish or French explorers of North America (Cabeza de Vaca, Coronado, Cabrillo, La Salle, Champlain). T3 covers Vikings, Columbus, Magellan, Hudson and Lewis & Clark, and Spanish and French exploration is key for TX and CA.
- T11 never says how many US time zones exist in total: 6 standard zones for the 50 states (4 contiguous plus Alaska and Hawaii-Aleutian), 9 counting territories. "6" appears only as a distractor in Q11.

**Wrong-grade / mis-tagged**
- `curr-social-g4.json` T1 "State Government" is tagged D2.Civ.4.3-5 (how groups make rules). The content is the powers and structure of state government. -> D2.Civ.1.3-5 (responsibilities and powers of officials at various levels and branches) and D2.Civ.5.3-5 (structure of government, including state constitutions).
- T4 "Inventors and Innovation" is tagged D2.Eco.1.3-5 (benefits and costs of individual choices), which does not fit. -> Keep D2.His.3.3-5 and drop Eco.1, or use the 3-5 indicator on human capital and productivity.
- T8 "Supply and Demand" is tagged D2.Eco.3.3-5 (resources used to produce goods), which does not fit. -> Use the 3-5 market and price indicator ("how profits influence sellers in markets", verify number).
- T3 "Explorers" repeats G5 T1 "Age of Exploration" (Columbus 1492, Magellan, compass, disease), and Lewis & Clark appears in both G4 T3 and G5 T7. -> Make G4 T3 about explorers of the student's state or region.

**Errors**
- `curr-social-g4.json` T2 "Native Cultures by Region" S3 says "Southwest nations like the Hopi built adobe pueblos", and its TRY asks "Pueblos are made of… -> adobe". Hopi villages are mostly built of sandstone and mortar; adobe is typical of the Rio Grande pueblos. -> "Pueblo peoples built homes of adobe or stone" (keep the Hopi with "stone"). [MINOR]
- `curr-social-g4.json` T1 L5 and S4 (with its TRY) say that "State governments run ... public schools". Local school districts run public schools under state law and with state funding. -> "States set rules for and help pay for public schools." [MINOR]

### Grade 5

**Coverage gaps**
- The Declaration of Independence is not taught in depth. Nothing covers unalienable rights ("all men are created equal"), the list of grievances, or how that promise contradicted slavery. T3 covers only the date and the author.
- Revolution perspectives are missing: Loyalists vs Patriots, African Americans (Crispus Attucks, James Armistead), women, and Native nations. The Boston Massacre, *Common Sense* and the Intolerable Acts are also missing.
- The making of the Constitution is missing: the Great Compromise, the Three-Fifths Compromise, ratification and the Federalists and Anti-Federalists, federalism, and the full Preamble.
- Slavery as an institution is missing: the Atlantic slave trade and Middle Passage, slavery in the Northern colonies, abolitionists (Frederick Douglass, Sojourner Truth), and the Fugitive Slave Act and Dred Scott as causes of the war.
- The early 1800s are a gap. There is no War of 1812, no Indian Removal Act of 1830 (only the Trail of Tears line in T8), no Texas independence and annexation, and no Mexican-American War (1846-48, which is how CA joined the US). There is also no Manifest Destiny or Homestead Act, and the Homestead Act is used as a distractor in T10 Q9 without ever being taught.
- **Reconstruction is absent.** There is no 14th or 15th Amendment and no freedmen or Jim Crow origins. T10 jumps from 1865 to segregation.
- Women's suffrage is missing: Seneca Falls 1848, the 19th Amendment in 1920. The 19th Amendment appears only as a distractor in T9 S5.
- Non-English colonies and colonial self-government are missing: Spanish St. Augustine (1565), the California missions, New France and New Netherland, the Mayflower Compact and the House of Burgesses.
- The 20th century is missing (WWI, the Great Depression, WWII). TX G5 is a full US survey and needs it.

**Wrong-grade / mis-tagged**
- `curr-social-g5.json` T4 "Constitution and Bill of Rights" is tagged D2.Civ.4.3-5. -> D2.Civ.3.3-5 ("Examine the origins and purposes of rules, laws, and key U.S. constitutional provisions") and D2.Civ.5.3-5.
- T5 "Three Branches of Government" is tagged D2.Civ.4.3-5. -> D2.Civ.1.3-5 and D2.Civ.5.3-5.
- T10 "Civil Rights Basics" is tagged D2.Civ.10.3-5 (beliefs behind points of view). -> D2.Civ.14.3-5 ("Illustrate historical and contemporary means of changing society") and D2.His.3.3-5.
- T10 "Civil Rights Basics" and T11 "The Industrial Age" are beyond CA G5 scope, which ends around 1850. They fit a TX G5 survey. This is fine if the course follows TX, but then the gaps listed above (Reconstruction, the 20th century) need filling.

**Errors**
- `curr-social-g5.json` T3 "The American Revolution" S3 says "The Declaration of Independence was signed on July 4, 1776." It was *adopted* on July 4, and most delegates signed it on August 2, 1776. L3 and Q5 correctly say "adopted". -> "...was adopted on July 4, 1776." [FACT]
- `curr-social-g5.json` T2 "The 13 Colonies" S4 says "Southern colonies had big plantations growing tobacco, rice and cotton". Cotton was not a major colonial cash crop; it became dominant after the 1793 cotton gin. This also contradicts T6 S3, which correctly lists tobacco, rice and indigo. -> Replace "cotton" with "indigo". [FACT]
- `curr-social-g5.json` T2 L4 and Q9, and T6 S4 and Q7, present slavery only on Southern plantations. Slavery was legal in all 13 colonies, including New England and the Middle Colonies, and Northern merchants profited from the slave trade. -> Add "Slavery was legal in all 13 colonies, but most enslaved people lived in the South." [FACT]
- `curr-social-g5.json` T7 "Louisiana Purchase" S1 and Q4 say the US "bought the Louisiana Territory" and "doubled its size", with no mention that many Native nations already lived there. The US bought France's claim to the land, not the land from its inhabitants. -> Add "Many Native nations already lived on this land; the U.S. bought France's claim to it." [BIAS]
- `curr-social-g5.json` T9 "The Civil War" S4 puts Harriet Tubman's Underground Railroad work inside the Civil War lesson as if it happened during the war. Her rescues were in the 1850s. During the war she served the Union as a scout, spy and nurse and led the 1863 Combahee River Raid. -> "Before the war, Harriet Tubman led enslaved people to freedom...; during the war she was a Union scout and spy." [MINOR]
- `curr-social-g5.json` T9 S2 and Q2 equate "the North" with "the Union". Four slave states (Delaware, Maryland, Kentucky, Missouri) stayed in the Union, which is why the Emancipation Proclamation (S3) freed people only in Confederate states. -> "The Union (the North plus some border states)..." [MINOR]
- `curr-social-g5.json` T3 S4 says "America won in 1783." The fighting effectively ended at Yorktown in 1781, and the 1783 Treaty of Paris made the victory official (L4 and L5 are correct). -> "...won at Yorktown in 1781; the war officially ended in 1783." [MINOR]
- `curr-social-g5.json` T4 S2 says "It splits power so no one person has too much. That is checks and balances." This merges separation of powers with checks and balances. -> "It splits power among three branches (separation of powers), and each branch can limit the others (checks and balances)." [MINOR]
- `curr-social-g5.json` T6 "Economy of the Colonies" S5 SHOW uses the 🇺🇸 flag for the colonies before the US existed. -> Use 🏘️ "colonies". [MINOR]
- `curr-social-g5.json` T9 Q11 asks "Who led the Confederate army? -> Robert E. Lee". Lee commanded the Army of Northern Virginia and became general-in-chief only in February 1865. -> "Who was the most famous Confederate general?" [MINOR]

### Grade 6

**Coverage gaps**
- **Ancient Hebrews and Israelites are missing** (CA 6.3): Abraham, Moses and the Exodus, Kingdom of Israel, diaspora, ethical monotheism. Judaism gets one step in T10 S1.
- **Persia is missing**: the Achaemenid Empire, Cyrus, the Royal Road, Zoroastrianism and the Persian Wars, even though T8 S1 names Persia.
- Phoenicians and the alphabet are missing, along with Assyria and Babylon after Hammurabi.
- Egypt has no periods (Old, Middle and New Kingdom) and no Hatshepsut, Ramses II or Akhenaten. Its trade and religion get only one line each.
- India lacks the varna/caste system, the Aryan (Indo-Aryan) migrations, the Gupta Empire and core Hindu and Buddhist beliefs (the Four Noble Truths and Eightfold Path are absent).
- China lacks the Zhou in any depth, Daoism and Legalism, Han government and the civil-service exams, and the Qin's standardization of writing, money and weights.
- Greece lacks the Persian Wars, the Peloponnesian War, Homer and the myths, and direct vs representative democracy.
- Rome lacks the Twelve Tables, the Punic Wars, the origins and spread of Christianity (the life of Jesus, Paul, persecution, Constantine), the causes of Rome's fall, and the Byzantine Empire.
- Scope note: TX G6 is contemporary world cultures and VA G6 is US history from 1865 to the present. Neither is covered; the grade follows the CA/C3 ancient-world sequence only.

**Wrong-grade / mis-tagged**
- `curr-social-g6.json` T9 "Rise of Islam and Its Golden Age", T11 "The Maya" and most of T8 "The Silk Road" (Marco Polo, 1200s) are medieval topics that CA places in G7 (7.2, 7.7, 7.3). Note them as early, or move them to a G7 course.
- T4 "Ancient Greece" and T5 "Ancient Rome" are tagged D2.Civ.8.6-8 ("ideas and principles contained in the founding documents of the United States"), which does not fit Athens and Rome. -> Use the 6-8 Civics indicator on the origins, functions and structure of different systems of government (verify number). Keep the His tags.

**Errors**
- `curr-social-g6.json` T5 "Ancient Rome" L1 says "Citizens elected senators and two top leaders called consuls", and S1 (with its TRY) says "Citizens elected senators to lead." Roman senators were not elected. The Senate was made up of former magistrates enrolled by the censors, while citizens' assemblies elected the consuls and other magistrates. -> "Citizens voted for leaders such as two consuls; a Senate of experienced former officials advised them." [FACT]
- `curr-social-g6.json` T3 "Ancient China" S3 says "Emperor Qin united China and began the Great Wall for defense." This contradicts L3, which correctly says he joined older walls, and the wall that stands today is mostly Ming. -> "Qin Shi Huang united China and joined older walls into one long wall for defense." Use his full name, not "Emperor Qin". [FACT]
- `curr-social-g6.json` T0 "Early Humans and Mesopotamia": L1 and Q1 say farming began about 12,000 years ago, while S2 says about 10,000 years ago. -> Use "about 12,000 years ago (around 10,000 BCE)" in both places. [MINOR]
- `curr-social-g6.json` T3 S2 shows "Rulers claimed the Mandate of Heaven" over the sequence Shang → Zhou → Qin → Han. The idea started with the Zhou, who used it to justify overthrowing the Shang. -> "Starting with the Zhou, rulers claimed the Mandate of Heaven." [MINOR]
- `curr-social-g6.json` T2 "Ancient India" spells the emperor "Ashoka" in L4, Q6 and Q7 but "Asoka" in S3 (TRY), S4 and its TRY. Children may think these are two people. -> Use "Ashoka" everywhere. [MINOR]
- `curr-social-g6.json` T5 S4 (with its TRY) says "Roman law said people are innocent until proven guilty." This is an overstatement: Roman jurists put the burden of proof on the accuser, and the modern presumption-of-innocence wording came much later. -> "Roman law said the accuser must prove the case, an idea behind 'innocent until proven guilty'." [MINOR]
- `curr-social-g6.json` T9 S1, S2 and Q3, and T10 S3 and Q4, use the devotional honorific "ﷺ" after Muhammad ("the Prophet ﷺ"). No other religion's figures get honorifics (Jesus, Abraham and the Buddha are plain). US practice for religion lessons is a neutral, descriptive voice. The S1 framing "Muslims believe..." is good, so the honorific is the only issue. -> Use "Muhammad" or "the Prophet Muhammad" without the honorific in lesson text, or give every tradition parallel courtesy titles. This is a family choice; I flag it only against US neutrality norms. [BIAS]
- `curr-social-g6.json` T10 "World Religions" S1-S3 give Judaism, Christianity and Islam each a founder or origin, a holy book and a place of worship. S4 gives Hinduism and Buddhism only where they began: no sacred texts (Vedas and Upanishads, Tripitaka), no places of worship (mandir, Buddhist temple or vihara) and no core beliefs. S6 also states as fact that all religions share "one shared rule". -> Give Hinduism and Buddhism a step each in the same format, add a question on each, and reword S6 as "Many religions teach kindness; learning about them helps us respect each other." [BIAS]

Counts: coverage gaps 35, wrong-grade 21, errors 32 (wrong-answer 0, ambiguous 0, fact 6, grade-level 0, bias 5, minor 21)


