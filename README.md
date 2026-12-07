# Padhai: GATE BT study planner

A free, private study planner for GATE 2027 Biotechnology. It works offline, needs no account, and keeps all data on the phone.

- **Syllabus**: all 166 topics of the GATE 2027 BT syllabus (six sections plus General Aptitude). Add, rename or remove topics, and set status, confidence (1–5) and high-weight tags.
- **First-run setup**: tick the topics already covered and rate them. Their first revisions get spread over two weeks, weakest first.
- **Today's plan**: revisions due, new topics at the pace needed to finish on time, PYQs, and a weekend mock. Type or speak a log like "3 hrs enzyme kinetics, 25 PYQs genetics, finished Mendelian inheritance".
- **Revision schedule**: R1, R2 and R3 at 3, 7 and 21 days, always before the exam.
- **Targets**: weekly hours, plus custom PYQ, topic, revision and mock goals, with a pace check.
- **Mistakes notebook**: reason, note, photo, and a reviewed tick.
- **Progress**: readiness score, best study hours (from focus sessions), section strength, and the mock trend with MCQ/MSQ/NAT marks and negative marks.
- **Focus timer**: logs hours automatically.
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
