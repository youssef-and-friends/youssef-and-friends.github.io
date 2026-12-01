# Lesson writing rules (Youssef & Friends)

App for Youssef (Egyptian Muslim family, American school in Egypt). Each subject has, for every grade 1–6, a list of curriculum topics. A topic is taught as short "teach → show → try" steps, read aloud sentence by sentence, then a 12-question quiz.

Folder Y = C:\Users\GIGABYTE\AppData\Local\Temp\claude\da56cbb24acdabab\4662c21a-868d-4f5d-9712-4c0debef89ea\scratchpad\yousef
Model to copy (format and tone): Y\data-lessons\curr-math-g2.json together with the matching `qs` in Y\data\curr-math-g2.json.

## Topic schema (one JSON object per topic)
{
  "t": "topic title",
  "i": "one emoji icon",
  "std": "standard / curriculum reference (e.g. RF.1.3, L.2.1, or «المنهج المصري – الصف الثاني»)",
  "steps": [ 5–7 steps ],
  "qs": [ EXACTLY 12 questions ]
}
step = {"e": "1–3 emoji", "say": "1–2 SHORT sentences the child hears (max ~22 words)", "show": "the BIG visual on screen: example, word, rule, mini diagram — max ~45 characters, \n allowed for a 2nd line", "try": {"p": "quick check about THIS step", "opts": ["RIGHT","wrong","wrong"]}}
- First step = hook (link to the child's life). Middle steps = one idea each with a concrete example in `show`. Last step = short recap. `try` on at least 3 steps.
question = {"p": "question", "opts": ["RIGHT","wrong","wrong"]} — optional "v" (a short visual line shown above the options). FIRST option is always the correct one (the app shuffles). Exactly 3 different, short, plausible options. Questions mix recall, understanding and application, grade-appropriate, all answerable from the topic.

## Language
- English subjects: clear, warm, kid-friendly American English for that grade. No " characters inside strings (use ’).
- Arabic / Islamic subjects: Modern Standard Arabic with COMPLETE, CORRECT TASHKEEL on every letter of t, say, show, try and qs (shadda after ال الشمسية, tanween, correct إعراب, hamza correct). Question mark ؟. No Latin letters. No " characters (use « » if needed).
- Never write the words تصالح / reconciliation.
- Facts must be correct. Islamic content: Sunni mainstream, respectful; do NOT quote Quran verse text (name the surah instead, e.g. «سُورَةُ الْكَوْثَرِ»); hadith only if very famous and exact (e.g. «إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ»), otherwise paraphrase "the Prophet ﷺ taught us…". Prophet's name followed by ﷺ.
- Emoji Unicode 13 or older.

## Files
Write with the Write tool only (no shell heredocs). Each file is a JSON array of topics. Validate each file:
node "Y\lesson-check.js" <file>
and fix until it prints OK. Touch no other files.
