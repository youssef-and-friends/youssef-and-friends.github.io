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
