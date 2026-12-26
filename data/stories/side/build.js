// Turns a side story into what the rest of the app works with: a vocabulary theme and a chapter.
// A side story is written like a chapter in data/stories/index.js, but its words stand with the scene:
//   words: [[German, English, Bengali, place, hook?], ...]
//          place = number of the beat (from 0) that shows the word, best in exactly this form; hook = { bn, en }
//   first, last: exercises before and after the word cards, in the format of `practice`
// The practice in between is put together here: half of the words are guessed from their sentence first,
// and after every few words an earlier one is written from memory.
const plain = (de) => de.split(',')[0].trim(); // the same as plainWord in js/ui.js
const sentence = (beat) => beat.tell || beat.line || beat.build || beat.write;

// The example of a word is the one sentence of the beat in which it stands.
const split = (text) => text.split(/(?<=[.!?।][“"]?) (?!–)/);
function example(de, beat) {
  const all = sentence(beat); const parts = all.map(split);
  if (new Set(parts.map((p) => p.length)).size > 1) throw new Error(`other number of sentences in the translation: ${all[0]}`);
  const word = plain(de).replace(/^(der|die|das|sich) /, '');
  const find = (form) => parts[0].findIndex((s) => s.toLowerCase().includes(form.toLowerCase()));
  const at = [word, word.slice(0, Math.max(4, word.length - 3))].map(find).find((i) => i >= 0) ?? -1; // 'glänzen' also finds 'glänzt'
  if (at < 0) throw new Error(`"${word}" is not in: ${all[0]}`);
  return parts.map((p) => p[at]);
}

function practice({ words, beats, first = [], last = [] }) {
  const out = [...first];
  words.forEach(([de, , , at, hook], i) => {
    const head = plain(de);
    if (i % 2 === 0) {
      const others = [words[(i + 3) % words.length], words[(i + 5) % words.length]];
      out.push({ guess: head, tell: sentence(beats[at]), options: [words[i], ...others].map(([, en, bn]) => [bn, en]), answer: 0 });
    }
    out.push({ word: head, ...(hook && { hook }) });
    if (i % 3 === 2) out.push({ recall: plain(words[i - 2][0]) });
  });
  return [...out, ...last];
}

export function sideStory({ id, de, title, story }) {
  const rows = story.scenes.flatMap((s) => s.words.map(([word, en, bn, at]) => { const said = example(word, s.beats[at]); return { row: [word, en, bn, said[0]], said }; }));
  return {
    theme: { id, de, title, words: rows.map((r) => r.row) },
    examples: Object.fromEntries(rows.map(({ said: [text, bn, en] }) => [text, [bn, en]])),
    story: { title: story.title, about: story.about, scenes: story.scenes.map((s) => ({ title: s.title, place: s.place, words: s.words.map((w) => plain(w[0])), ...(s.recap && { recap: s.recap }), beats: s.beats, practice: practice(s) })) },
  };
}
