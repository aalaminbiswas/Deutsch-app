// Turns the rows of the level files into objects.
export const both = ([bn, en]) => ({ bn, en });
export const list = (rows, f) => rows.map(f);
export const can = ([bn, en, unit]) => ({ bn, en, unit });
export const mark = ([de, now, goal]) => ({ de, now, goal });
export const situation = ([bn, en, now, goal, hardBn, hardEn]) => ({ title: { bn, en }, now, goal, hard: { bn: hardBn, en: hardEn } });
// state: 'doing' | 'planned' | 'open' (not decided) | 'you' (the app cannot do it)
export const gap = ([state, bn, en]) => ({ state, bn, en });
