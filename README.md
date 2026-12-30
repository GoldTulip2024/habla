# Habla – Spanish Lab (app files)

A phone web-app (PWA) for learning Latin American Spanish grammar. No build step.

| File | What it does |
|---|---|
| index.html | The page that loads everything |
| styles.css | Colors, layout, phone-friendly design |
| app.js | All screens: scenes, videos, video call, verbs, settings |
| grammar.js | Verb conjugator + "which tense is this & why" engine + practice generator |
| lexicon.js | Offline dictionary, Latin American slang notes, Spain-only word warnings |
| lessons.js, more-lessons.js | Built-in scenes, YouTube library, video-call partners & topics |
| test-bank-gv.js, test-bank-rl.js | CEFR level-test questions (grammar, vocabulary, reading, listening) |
| practice.js | Practice hub: Review (spaced repetition), Shadowing, Conjugation sprints, Dictation, AI speaking & writing tests, Daily plan & reminders |
| ai.js + anthropic-sdk.js | Optional AI helper (official Anthropic SDK, bundled) |
| manifest.json, sw.js, icon-*.png | Makes it installable on the home screen and work offline |

To add your own scene, copy one of the blocks in `lessons.js` (each line has `s` speaker, `es` Spanish, `en` English, `n` notes).
