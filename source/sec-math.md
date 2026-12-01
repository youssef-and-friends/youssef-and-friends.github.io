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
