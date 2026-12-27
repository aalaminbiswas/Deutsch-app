// Live talks: the learner is in the middle of a real conversation, hears the others without text and has to answer at once.
// One talk belongs to a unit (key = vocabulary theme id) and is a step of its path; all of them are also listed at #/talks.
// The learner plays Rafi, the person from the B1 stories.
//   kind    'phone' | 'office' | 'group'
//   place   the noise around it, see js/soundscape.js
//   title, about, goal   { bn, en }: what it is called, where you are, what you want to reach
//   cast    { speaker: voice }  lena | mia | tom (jonas is the learner)
//   help    [[de, bn, en], ...] phrases that save you in this kind of conversation
//   turns   what is heard and what the learner does, one after the other:
//     hear   [[speaker, de, bn, en, early], ...]  early: seconds the line starts before the one ahead of it has ended (group)
//     again  [speaker, de, bn, en]  the same in simpler words, after "Wie bitte?"
//     note   { q: { bn, en }, options: [[bn, en], ...] }    what must be understood; the first option is right
//     then one of
//     pick   { options: [[de, bn, en], ...], why: { bn, en } }   which answer fits; the first one is right
//     say    { task: { bn, en }, models: [[de, bn, en], ...] }   say it yourself; every model counts as right
import { ofLevel } from '../../js/my-level.js';
import phone from './b1-phone.js';
import office from './b1-office.js';
import group from './b1-group.js';

export const KINDS = { phone: 'phone', office: 'building', group: 'group' };
export default ofLevel({ ...phone, ...office, ...group });
