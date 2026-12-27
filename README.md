# KUSHINA — The Bell of Tomorrow

An independent Japanese-learning RPG and N5 preparation platform, built in React and Vite, with original stories, CSS/Canvas art and a browser-local learning engine.

## Start from zero — the Lantern Trail
- Direct Hiragana and Katakana reference charts: all 46 basic characters per script, extended sounds, per-character speech and learned markers, persistent romaji visibility, row practice or all-alphabet practice. The charts are the default; guided lessons are optional.
- 48 optional beginner lessons: 46 basic hiragana and 46 basic katakana, voiced sounds, combined sounds, long vowels and first conversations. Original guided cards, optional device pronunciation, recognition challenges, missed-card review and earned lantern seals.
- Beginner progress is kept in the existing guest/account snapshot and syncs with signed-in progress. Reading help supports hover, focus and tap where readings are available, including study cards and post-answer feedback, but not active graded assessments.
- The N5 campaign and original JLPT Academy remain available without a prerequisite.

## N5 campaign
- 10 chapters, 50 sequentially unlocked replayable missions, a recurring mystery cast, evidence inventory, XP and 3 endings. Choices change later companion/clue dialogue and the ending; the core mission sequence stays fixed.
- 836 original vocabulary entries in 20 topics; 116 kanji with selected readings and stroke counts; 129 original grammar drills; 40 reading passages and 40 listening prompts. Counts are study entries, not necessarily distinct written forms.
- Searchable bank, adaptive practice, spaced repetition (1, 3, 7, 14, 30, 60 days; missed items return in 10 min), mistake notebook, goal planner, daily challenge, endless randomized trials, diary and mastery dashboard.
- 10 deterministic N5-style practice forms, each containing 60 original questions across vocabulary (20 minutes), grammar/reading (40 minutes), and listening (30 minutes). Reading and listening include Japanese prompts and answer options. The forms share a bank of original passages and drills; some items recur across papers. Scores are raw percentages, not JLPT scaled scores or official pass predictions. [Official test section timings](https://www.jlpt.jp/e/guideline/testsections.html).
- Original Red Maple Village game, handwriting/voice shadowing dojo and 152-card academy remain accessible; legacy browser saves are preserved separately. Export/import N5 save files to move between browsers/devices.

## Notes
The curriculum is an independently authored beginner study target, with some related early-intermediate material, not an official or exhaustive JLPT syllabus. All practice material is original and has not been reviewed by a JLPT instructor. Audio depends on Japanese system/browser speech synthesis; a transcript fallback is available. Handwriting and speaking practice are self-checked. This is not affiliated with JLPT administrators or any anime franchise. No paid backend, external AI API or login is required. Guest progress is local to the current browser; optional Google sign-in enables cloud synchronization.

## Run and test
```sh
npm ci
npm test
npm run dev
npm run build
```

## Deployment
GitHub Actions runs the learning-engine tests and builds from main, then publishes to gh-pages. Keep public/CNAME (kushina.in) and existing GitHub Pages settings. Portfolio and previous Kushina versions remain in Git history.

## Optional cloud accounts (Supabase Free)
Google sign-in, opt-in daily competitive rankings, browser-specific account caches and optimistic cloud snapshot sync are implemented. The free Mumbai Supabase project is connected for leaderboard reads. Google sign-in is enabled; guest mode is always available. See [cloud setup](supabase/README.md), [database migration](supabase/migrations/20261227_kushina_cloud.sql), and [cloud sync tests](tests/cloud-sync.test.mjs). Do not commit Google OAuth client secrets, administrative API keys or private ranked question answers.
