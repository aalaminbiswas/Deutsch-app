// The German sentences of a story lesson (data/steps/). No DOM here: also used by the recordings and the tests.
export const TAG = /\[(\w+)\|([^\]]*)\]/g; // a coloured word: [dat|dem]
export const chairText = (list, end = '.') => (end ? list.join(' ').replace(TAG, '$2') + end : '');

// The sentences of a card as they are heard, with their translation.
export const sentencesOfCard = (card) => [
  ...(card.lines || []).map(([de, bn, en]) => [de.replace('___', card.ask?.options[0]), bn, en]),
  ...(card.chairs && chairText(card.chairs[0], card.chairs[3]) ? [[chairText(card.chairs[0], card.chairs[3]), card.chairs[1], card.chairs[2]]] : []),
];
