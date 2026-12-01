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
