// The German sentences in the explanation of a cheat sheet (data/steps/). No DOM here: also used by the recordings and the tests.
const HAS_GAP = /___/;
export const blocksOf = (lesson) => lesson.parts.flatMap((part) => part.blocks);
// Sentences with their translation: [German, Bengali, English].
export const sentencesOfLesson = (lesson) => [...(lesson.goal ? [lesson.goal] : []), ...blocksOf(lesson).filter((b) => b.s).map((b) => b.s)];
// The sentence of a question with a gap, without the hint behind it; null for a question in the learner's own language.
export const askedSentence = (block) => (HAS_GAP.test(block.ask[0]) && !block.options[0].includes('|') ? block.ask[0].replace(/\([^)]*\)/g, '').trim() : null);
export const answered = (block) => askedSentence(block).replace('___', block.options[0]);
