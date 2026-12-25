// Scenes from everyday life: how people really talk, call and write. Keyed by vocabulary theme id.
// Neighbouring units use different kinds, so that no two lessons in a row feel the same.
//   mode: 'listen'   hear people first, without text; questions; the exact words
//         'read'     lines appear one by one and the learner reads them aloud before hearing them
//         'phone'    the learner is on the phone: hears a line, picks an answer
//         'chat'     messages arrive and the learner types the replies
//   after: 3                          place among the steps of the unit; without it, before the challenge
//   title, where: { bn, en }
//   lines: [{ s, v, t, std, bn, en }] s: speaker ('du' = the learner), v: voice (lena | mia | jonas | tom),
//                                     t: as spoken ("Kommste mit?"), std: in textbook German, if different
//   words: ['Passt.', ...]            expressions from the scene; they are in the unit's vocabulary
//                                     and come back in the review
// In all lists of options the first one is right; the app shuffles them.
//   ask:     [{ q, options }]         q { bn, en }, options [[bn, en], ...]                 listen, read, phone
//   catch:   [{ line, options }]      hear one line, pick the exact words                   listen, phone
//   written: [{ line, options }]      read one line, pick the same in textbook German       read, chat
//   turns:   [{ line, options }]      answers to a line, [[de, bn, en], ...]                phone
//            [{ line, task, use, model }]  reply to a message; `use` must appear in it     chat
//   reply:   { to, options }          answer line number `to`; options [[de, bn, en], ...]  listen, read
//   say:     [de, bn, en]             say it aloud at full speed                            listen, read, phone
import b1 from './b1.js';

export default { ...b1 };
