// Building blocks for the written grammar practice in data/*/drills*.js.
//   fill(sentence with ___, hint, answers, meaning, why)      type the missing word(s)
//   turn(given sentence, task, answers, meaning, why)         write the whole new sentence
//   own(task, pattern, model)                                 a sentence of one's own; only the pattern is checked
// Of several answers the first is shown and recorded; the others are also right.
// meaning, why and task are [Bengali, English].
const both = ([bn, en]) => ({ bn, en });
const list = (x) => (Array.isArray(x) ? x : [x]);
export const fill = (text, hint, answers, meaning, why) => ({ kind: 'fill', text, hint, answers: list(answers), de: text.replace('___', list(answers)[0]), meaning: both(meaning), why: both(why) });
export const turn = (given, task, answers, meaning, why) => ({ kind: 'turn', given, task: both(task), answers: list(answers), de: list(answers)[0], meaning: both(meaning), why: both(why) });
export const own = (task, pattern, [de, bn, en]) => ({ kind: 'own', task: both(task), pattern, model: { de, bn, en } });

export const startWith = (s) => [`এভাবে শুরু করো: **${s} …**`, `Start with: **${s} …**`];
export const join = (s) => [`একটা বাক্য বানাও, ব্যবহার করো: **${s}**`, `Make one sentence with **${s}**`];
