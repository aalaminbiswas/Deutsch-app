# Deutsch: learn German from A2 to B2

A German learning app for Bengali speakers, with explanations in Bengali and English.
It works like a game: a path of 60 units, each finished by practising, ending in a challenge.

**Open the app: https://deutsch-app-opal.vercel.app** (on a phone, choose "Add to Home Screen" to install it)

![The learning path and an interactive story lesson](docs/screens.png)

## What it does

- **Learning path** for A2, B1 and B2: words, everyday conversation, grammar, then a challenge that opens the next unit
- **Story lessons**: read, choose, write and speak your way through a scene (first in B1 unit 1, more to follow)
- **Word trainer** with spaced repetition and your own words
- **Library**: grammar, reading, listening, writing, verb tables and Goethe/telc practice exams
- Free, works offline, no account. Progress stays on the phone; voice recordings are never saved or sent.

## How it is organised

Plain HTML, CSS and JavaScript modules. There is no build step and nothing to install.

| Where | What |
| --- | --- |
| `index.html`, `css/` | The page and its styles |
| `data/` | **Everything that is taught**, without any program code |
| `data/path.js` | Order of the 60 units, their grammar and useful phrases |
| `data/stories/` | Story lessons; the format is explained in `index.js` |
| `data/scenes/` | Everyday scenes: listening, reading aloud, phone calls, chats; the format is explained in `index.js` |
| `data/dialogs/` | One conversation per unit |
| `data/words/` | Verb tables and the combined word list |
| `data/a2/`, `data/b1/`, `data/b2/` | Vocabulary, grammar, reading, listening, writing and exams per level |
| `js/app.js` | Starts the app and opens the right screen |
| `js/game/` | The path, lessons, stories, exercises, stars and unlocking |
| `js/screens/` | One file per other screen: library, word trainer, verbs, exam, search, settings |
| `js/store.js`, `js/migrate.js` | Saved progress, and moving old progress to a new version |
| `sw.js` | Offline use and updates. Generated, do not edit the file list by hand |
| `scripts/`, `tests/` | Content check, `sw.js` generator and tests |

## Changing something

Try it locally with `python3 -m http.server` and open http://localhost:8000. Before publishing, run (needs Node.js 22):

```
node scripts/check-content.mjs     # content complete and consistent
node --test tests/*.test.mjs       # verb forms, progress upgrade, path, exercises
node scripts/build-sw.mjs          # new version, so installed phones update themselves
```

GitHub runs the same checks on every pull request. Merging into `main` publishes the app through Vercel.
Installed apps then update themselves and keep their progress.
