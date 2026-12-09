# Padhai: GATE BT study planner

A free, private study planner for GATE 2027 Biotechnology. It works offline, needs no account, and keeps all data on the phone.

- **Study timer** (opens first): tap Start and study. It keeps counting with the phone locked or the app closed, and shows a notification while it runs. On Stop, pick the topic from a search list, or add a new topic and choose its chapter. The time is logged to that topic. Every 30 minutes of study it shows a motivation line for Ankita and reads it aloud (switch in Settings; lines live in `js/quotes.js`).
- **Syllabus**: all 166 topics of the GATE 2027 BT syllabus (six sections plus General Aptitude). Add, rename or remove topics, and set status, confidence (1–5) and high-weight tags.
- **First-run setup**: tick the topics already covered and rate them. Their first revisions get spread over two weeks, weakest first.
- **Today's plan**: revisions due, new topics at the pace needed to finish on time, PYQs, and a weekend mock. Type or speak a log like "3 hrs enzyme kinetics, 25 PYQs genetics, finished Mendelian inheritance".
- **Flashcards**: 1006 revision cards covering all 166 topics, formulas included. Today's review mixes cards that are due with new ones (20 a day, change it in Settings); grade each card Again, Good or Easy and it comes back later (1, 3, 8, 20 days; Easy starts at 4). "Revise a chapter" shows every card of a chapter on one page for a quick one-shot read, with a Hide answers switch and a Test me button. She can add her own cards too. Cards live in `js/cards/*.js` as `DECK[topicId] = [[front, back], ...]`; a card's saved progress is tied to its position, so add new cards at the END of a topic's list.
- **Revision schedule**: R1, R2 and R3 at 3, 7 and 21 days, always before the exam.
- **Targets**: weekly hours, plus custom PYQ, topic, revision and mock goals, with a pace check.
- **Mistakes notebook**: reason, note, photo, and a reviewed tick.
- **Progress**: readiness score, best study hours (from focus sessions), section strength, and the mock trend with MCQ/MSQ/NAT marks and negative marks.
- **Focus timer**: 25-minute sessions on a chosen topic, logs hours automatically.
- **Past questions**: per-topic list of questions asked in GATE BT papers. Questions from papers set by IIT Madras, who set GATE 2027, are starred.
- **Final weeks mode**: revision, mistakes and mocks only. **Exam checklist** included.
- **Settings**: daily reminder (notification plus a calendar alert), backup and restore, CSV export.

## Files

```
index.html             app shell
manifest.webmanifest   install info
sw.js                  offline cache + daily reminder (must stay at the root so it controls the whole site)
css/
  app.css              styles
js/
  data.js              GATE 2027 BT syllabus (topics, parser keywords, starting high-weight guesses)
  logic.js             planner, revision schedule, parser, stats (no DOM)
  quotes.js            motivation lines for the study timer
  cards/               flashcards, one file per syllabus section
    math.js  bio.js  gen.js  eng.js  pam-plant.js  pam-animal.js  rdna.js  ga.js
  app.js               screens and storage
icons/
  icon-*.png           app icons
logic.test.js          node logic.test.js
```

## Updating

Change files and commit to `main`. GitHub Pages republishes in about a minute.
When you change any file, bump `VERSION` in `sw.js` and the `?v=` numbers in `index.html`, so phones drop the old cached copy.

## Install on Android

Open the site in Chrome. Then tap **⋮ → Add to Home screen** (or **Install app**).
