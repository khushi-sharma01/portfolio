# Kushina — Ninja Japanese Academy

A Japanese-learning platform themed around an original ninja academy visual identity, made with React + Vite. The application is deployed to kushina.in through GitHub Pages.

## Training tools
- Interactive flashcards for 46 basic Hiragana, 46 Katakana, N5 vocabulary, kanji and beginner grammar.
- Tap to reveal answers, hear speech synthesis, mark as mastered, queue for review, shuffle and restart.
- 10-question beginner Japanese practice quiz with explanations.
- XP, daily progress, streaks and mastered-card state persisted locally in your browser.
- Responsive ninja dashboard, training grounds, daily missions and JLPT-themed progression map.
- Dark/light appearance and original CSS-based ninja-village art.

**Note:** JLPT ranks are illustrative only. The content is a beginner sample set, not a complete JLPT N1–N5 curriculum. Speech synthesis depends on browser and installed Japanese voices. Progress is saved in localStorage, not synchronized across devices. This project is independently designed and is not affiliated with the Naruto franchise or JLPT administrators.

## Run locally
```sh
npm install
npm run dev
npm run build
```

## Deployment
Existing GitHub Pages deployment uses GitHub Actions from `main` to `gh-pages` and the `public/CNAME` points to `kushina.in`. A push to main triggers deployment. Keep CNAME and repository Pages settings intact. The original portfolio remains in prior Git history.
