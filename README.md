# Deutsch-app

A2–B2 German learning app (Bengali and English explanations). Installable, works offline, no account.
Plain HTML, CSS and JavaScript modules: no build step.

## How it is organised

| Where | What |
| --- | --- |
| `data/path.js` | The learning path: order of the 60 units, their grammar and useful phrases |
| `data/dialogs/` | One conversation per unit |
| `data/a2`, `data/b1`, `data/b2` | Vocabulary, grammar, reading, listening, writing, exams |
| `js/game/` | The path, lessons, exercises, stars and unlocking |
| `js/app.js` | Library, search, verbs, exams, settings |
| `js/store.js`, `js/migrate.js` | Saved progress and its upgrades |

## Before publishing a change

```
node scripts/check-content.mjs     # content complete and consistent
node --test tests/*.test.mjs       # verb forms, progress upgrade, path, exercises
node scripts/build-sw.mjs          # new version, so installed phones update themselves
```

Merging into `main` publishes the app through Vercel. Installed apps update themselves and keep their progress.
