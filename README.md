# KUSHINA — The Lost Scrolls

An original Japanese-learning browser adventure. Explore Red Maple Village, meet its residents and recover seven lost scrolls by solving Japanese-language quests. Built with React, Vite and Canvas.

## Play
- Animated explorable village with map selection, keyboard and touch controls.
- Six story encounters and a final guardian trial (21 questions, beginner N5/N4-style).
- Sentence construction, verb conjugation, grammar detective, listening, reading, shadowing and eight kanji handwriting exercises.
- A writing diary, missed-question review, rank, XP, daily activity and progress log.
- Existing Japanese Academy: 152 flashcards, quizzes and kana-based study tools.

All game art is original Canvas/CSS artwork. No paid backend, AI API, account or microphone required. Progress and diary entries are local to the browser; they do not sync across devices. Japanese speech depends on the device's speech synthesis voices. Handwriting and shadowing are self-checked, not automatically graded. This is an initial beginner learning game, not a complete JLPT curriculum, and it is not associated with any anime franchise or JLPT administrators.

## Run locally

```sh
npm ci
npm run dev
npm run build
```

## Deploy
GitHub Actions builds main and publishes to gh-pages. Keep public/CNAME (kushina.in) and the existing GitHub Pages settings. The old portfolio remains in Git history.
