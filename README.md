# Deutsch: learn German from A2 to B2

A German learning app for Bengali speakers, with explanations in Bengali and English.
It works like a game: a path of 60 units (plus short side stories that teach more A2 and B1 words), each finished by practising, ending in a challenge.

**Open the app: https://deutsch-app-opal.vercel.app** (on a phone, choose "Add to Home Screen" to install it)

![Today, the story path, the word garden and the overview](docs/screens.png)

## What it does

- **Two cartoon characters** who quarrel, tease, joke and sulk on every main screen and during lessons, always with something new
- **Today**: a plan for the day (30 minutes unless you change it): review and mistakes first, then the next lesson, then a listening or speaking task
- **Learning path** for A2, B1 and B2: words, everyday conversation, grammar, then a challenge; every unit can be started, and its steps open in order; a lesson left in the middle goes on at the same place
- **Story lessons**: read, choose, write and speak your way through a scene (first in B1 unit 1, more to follow)
- **Word rounds**: about 8 cards at a time, mixed from new words, words due again and small games; swipe cards coloured by der, die and das; verb tenses one at a time; learned words grow in a garden; a "+" on any tapped word keeps it for review
- **Meanings everywhere**: in stories, grammar, cheat sheets, reading, listening, tests and practice exams a tap on a word shows its English meaning, and a button translates or plays the whole sentence; in a practice exam this is off until the learner turns it on
- **Help on written answers**: the beginning of the answer, then words to choose from, then the answer itself; a question that needed help comes back
- **"Why?" button**: after a wrong sentence, its parts in colour and the rule behind it
- **Mistake notebook**: everything that went wrong, to practise again; the rule behind it returns in the daily review
- **Exam**: Goethe and telc practice exams (B1 in full length), self-check lists for writing and speaking, and how ready you are per skill for both exams
- **Big test for every topic in the Levelwelt**: grammar, words (listening, gaps, choice, writing), texts and phrases, passed with 90 percent; writing and speaking with a self-check list. The level page shows the total: every path step, topic, test and practice exam counts
- **Cheat sheets**: one grammar topic per page, with the Bengali or English meaning under every form (A1, A2 and B1), and a test on every form and rule that is passed with 90 percent; the A2 sheets and the newer A1 sheets explain the topic in plain words and keep apart what to understand and what to memorise, and their tables can be covered to test oneself
- **Listening** in every unit: conversations in noisy places (mixed on the phone), spoken short forms and dictation, with adjustable speed
- **Speaking** in every unit: repeat lines, take part in a conversation, talk freely, and see which words the phone understood
- **Pronunciation game** (`#/sounds`): ten groups of words that differ in one sound (schon / schön), heard in four voices, then said into the phone
- **Live talks** (B1): phone calls, offices and talk in a group. The others speak without text, sometimes at the same time, and the learner answers at once; "Wie bitte?" gets the same in simpler words
- **Writing** with a step-by-step check: every point of the task, verb position, verb forms, articles, spelling; the app points at a place and the learner corrects it
- **My level** (Settings): all levels are open at first; with one or two chosen, only those are loaded and shown (words are always open for all levels), which makes the app lighter. The others are locked with their progress kept, and words learned there still come back in the review
- **Levelwelt** (tab, address `#/library`): everything of a level in one place: cheat sheets, grammar, reading, listening, writing, useful phrases and verb tables
- **Natural German voices** for stories, conversations, words and exams; a second tap on a play button stops the sound, and long recordings have a bar to drag
- Free, works offline (audio is saved as you play it, or all at once in Settings), no account. Progress stays on the phone; voice recordings are never saved or sent. Only checking your speech uses the phone's own online service (Google or Apple); it can be switched off in Settings.

## How it is organised

Plain HTML, CSS and JavaScript modules. There is no build step and nothing to install.

| Where | What |
| --- | --- |
| `index.html`, `css/` | The page and its styles |
| `data/` | **Everything that is taught**, without any program code |
| `fonts/`, `js/icons.js`, `js/art.js` | The typeface, line icons and which unit shows which one, and the drawn landscape, plants, chest and balloons |
| `js/couple.js`, `data/jokes.js` | The two cartoon characters, Herr Brezel and Frau Jilapi, and everything they say: little plays in four moods that run by themselves. Add jokes in `data/jokes.js`; the tests check them |
| `js/tips.js`, `data/tips.js` | What the two say about the lesson: facts, grammar, expressions, tricks, and the reason after an answer. At least three tips per unit; the tests check them |
| `js/game/map.js` | The map of the learning path, a walk through Koblenz |
| `js/game/traffic.js`, `data/traffic.js` | Little comic scenes on the road of the map: cars, the police, people, animals |
| `data/path.js` | Order of the 60 units and the side stories, their grammar and useful phrases |
| `data/report.js`, `data/report/` | Progress report (Mehr): what a learner can do after A2, B1 and B2, in everyday life and in the exam. **Update it, with its date, in every change that adds content or a feature**; `tests/report.test.mjs` fails when it is out of date |
| `data/guide.js` | "How to use this app": the slides of the tour and what each section is for |
| `data/stories/` | Story lessons; the format is explained in `index.js` |
| `data/stories/side/` | Side stories (units `a2-s-…` and `b1-s-…`): 32 new words each, which also become a vocabulary theme; the format is explained in `build.js` |
| `data/scenes/` | Everyday scenes: listening, reading aloud, phone calls, chats; the format is explained in `index.js` |
| `data/why/`, `data/rules.js` | The "Why?" explanations: sentences cut into parts, and the rules they follow; the format is explained in `index.js` and at the top of `rules.js` |
| `data/glosses/` | English meanings of the words in all German texts, shown on tap; the format is explained in `index.js` |
| `data/sentences/` | Translations of the sentences outside the stories (tests and exercises); the format is explained in `index.js` |
| `data/drills.js` | Written grammar practice per grammar topic (A2, B1 and B2); the format is explained in `drill-kinds.js` |
| `data/b1/exams-full.js` | Full-length B1 practice exams; the format is explained at the top |
| `data/tests/` | Extra questions for the big tests of grammar topics and texts; the tests are put together in `js/library-tests.js` |
| `data/cheats/` | Cheat sheets; the format is explained in `index.js`, the tests are in `<level>-tests.js` |
| `data/steps/` | Explanations of the A2 cheat sheets (`index.js` and its files) and the newer A1 sheets (`a1-mehr.js`), split into three piles of cards: to understand, to memorise, exceptions; for the other A1 and all B1 sheets only the exceptions (`<level>-ausnahmen.js`); A2 grammar topics use the same cards (`same.js`, `a2-grammatik.js`); the format is explained in `index.js` |
| `data/checklists.js` | Self-check lists for writing and speaking tasks |
| `data/sounds.js` | Word pairs of the pronunciation game; rules in `js/sounds.js`, screen in `js/screens/sounds.js`. Every word is recorded by all four voices |
| `data/talks/` | Live talks; the format is explained in `index.js`, the lesson is `js/game/live.js`. Each belongs to a unit, and all are listed under More |
| `data/dialogs/` | One conversation per unit |
| `data/words/` | Verb tables and the combined word list |
| `data/a2/`, `data/b1/`, `data/b2/` | Vocabulary, grammar, reading, listening, writing and exams per level |
| `js/app.js` | Starts the app and opens the right screen |
| `js/game/` | The path, lessons, stories, exercises, stars and unlocking |
| `js/german.js` | German text outside the lessons: words to tap, translation and sound of a sentence |
| `js/game/paused.js` | Keeps a lesson that was left in the middle, so that it goes on at the same place |
| `js/game/plan.js` | Puts together the plan for today |
| `js/game/round.js`, `js/game/flip.js` | Word rounds: which cards and games come, the garden; the swipe card and the result |
| `data/words/pictures.js` | Pictures for the backs of the cards |
| `js/exam-ready.js` | How ready the learner is for each exam, per skill |
| `js/screens/` | One file per other screen: today, exam, library, cheat sheets, word garden, verbs, search, settings |
| `audio/`, `data/audio-index.js` | Recorded voices, one MP3 per text, and the generated list of them |
| `js/tts.js` | Plays the recording of a text, or the phone's own voice if there is none |
| `js/soundscape.js`, `data/listening-places.js` | Background noise for the listening steps, and which unit takes place where |
| `js/speech.js`, `js/spoken.js` | Speech recognition of the phone, and the kind comparison of what it understood |
| `js/german-checks.js`, `data/writing-hints.js` | Finds typical mistakes in an own German text, and the hints for them; steps in `js/screens/write-check.js` |
| `js/reviewers.js` | Who looks over a text; an AI could be added here later |
| `js/game/keep.js` | The "+" on a tapped word: keeps it for the learner's own review |
| `js/game/help-button.js`, `help-ideas.js` | The help button on questions with a written answer |
| `data/noun-genders.js` | Articles of everyday nouns that the vocabulary lists do not teach |
| `js/my-level.js`, `js/switch-level.js` | The chosen levels: which lists in `data/` are loaded, changing it, and the page in place of a locked level |
| `data/vocab.js` | Vocabulary of all levels, always loaded because the review needs it |
| `js/trail.js`, `js/screens/exit.js` | The pages the learner came through; where a finished topic or test leads back to |
| `js/typing.js` | While the phone's keyboard is open: hides the tab bar, keeps the field in sight and the button of a lesson above the keyboard |
| `js/close.js` | Android's Back button closes an open sheet instead of leaving the page |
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

Vercel then runs `scripts/build.mjs`, which puts all JavaScript into one file and the content of each level into files of its own (`js/levels/`), so the app starts quickly on a phone. `scripts/start.js` fetches the files of the chosen level first. Only `main` is
deployed: the free plan allows 100 deployments a day, and commits on `claude/` branches would use them up. Nothing of that is stored
in the repository; to try the result, run `node scripts/build.mjs /tmp/site`.

### Audio

The German voices are recorded in advance with [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) (Apache-2.0). The four
voices in `scripts/audio/voices/` were invented from a written description and belong to no real person.

After adding or changing German text, push a commit to your branch with `[audio]` in its message. GitHub then records what is
missing, checks every recording with speech recognition and adds the files to the branch. Recordings it could not
understand well are listed in that commit's message. To correct one that sounds wrong, see `scripts/audio/index.mjs`.
Until a text has a recording, the phone's own voice reads it.

GitHub runs the same checks on every pull request. Merging into `main` publishes the app through Vercel.
Installed apps then update themselves and keep their progress.
