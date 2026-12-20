# Parlé: Learn the dialects

A free, static web app that teaches English speakers four dialects as people actually speak them:

| Course | Status |
|---|---|
| Mexican Spanish | Draft (awaiting native review) |
| Dominican Spanish | Draft (awaiting native review) |
| Québécois French | Draft (awaiting native review) |
| Louisiana French (Cajun) | Seed (early, needs native speakers) |

Companion to the [Louisiana Interpreters Hub](https://wbp318.github.io/LA-Interpreter-Hub-Website-fork/).

## Features
- Dialect notes for each course (sounds, grammar, words that differ)
- Learn cards with text-to-speech (normal and slow)
- Eight exercise types: multiple choice (both directions), listen and choose, typed answers, dictation, sentence building from word tiles, matching pairs, and optional speaking (browser speech recognition)
- Branching conversation scenes, one per course, with explanations for each wrong reply
- Accent-tolerant typed answers with on-screen special-character buttons
- Spaced repetition (Leitner boxes)
- XP and daily streak, saved in the browser only (no accounts, nothing sent anywhere)
- Light and dark theme

## Run it
Open `index.html` in a browser, or serve the folder (for example GitHub Pages). No build step.

## Content model
Each course is one file in `assets/js/courses/`. Every course has a `tier` (`draft`, `seed` or `verified`) shown to learners. Courses can also have `dialogues` (turns with `choices`, one marked `ok`, the rest with a `why`). Items have `en`, `t` (target text), an optional `note` and an optional `heard` (how it often sounds in speech). Run `node scripts/check.mjs` to validate the data.

## Honest limits
- Content has not been reviewed by native speakers. Corrections are welcome.
- Audio uses the device's computer voices. No Louisiana French voice exists, so that course uses a Canadian or standard French voice and says so.
- Louisiana French spelling is not standardized. Reference works include the *Dictionary of Louisiana French* (Valdman, ed., 2010) and CODOFIL.

## Roadmap
1. Native-speaker review and recordings, Louisiana French first
2. More units and conversation scenes per course
3. Louisiana Creole track

## License

MIT. See [LICENSE](LICENSE).
