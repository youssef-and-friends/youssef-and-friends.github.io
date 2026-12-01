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
