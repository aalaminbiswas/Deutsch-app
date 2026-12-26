// Reads data/why/: the parts of a sentence, its rules, and what went wrong in a wrong answer.
// No DOM here, so it can be tested in Node.
import WHY from '../../data/why/index.js';
import RULES from '../../data/rules.js';
import { tokens, norm } from './exercises.js';

const ruleMap = new Map(RULES.map((r) => [r.id, r]));
export const ruleById = (id) => ruleMap.get(id);

// '1s Ich | v bin | x da, || c weil …' → clauses of { role, first, text }
export const parse = (markup) => markup.split(' || ').map((clause) => clause.split(' | ').map((part) => {
  const [, first, role, text] = /^(1?)([a-z])\s(.+)$/s.exec(part) || [];
  if (!role) throw new Error(`cannot read "${part}"`);
  return { role, first: !!first, text };
}));
export const textOf = (clauses) => clauses.flat().map((p) => p.text).join(' ');

const entries = new Map(); // sentence → { de, unit, clauses, rules, also }
for (const [unit, list] of Object.entries(WHY)) for (const [markup, rules, ...also] of list) {
  const clauses = parse(markup); const de = textOf(clauses);
  if (!entries.has(de)) entries.set(de, { de, unit, clauses, rules: rules.split(' '), also });
}
export const whyOf = (de) => entries.get(de) || null;
export const allWhy = () => [...entries.values()];

// Position of the main verb in its clause: 2 in a statement, 1 in a yes/no question or request.
export const verbPlace = (clause) => (clause.some((p) => p.first) ? 2 : 1);

const low = (list) => list.map((x) => x.toLowerCase());
const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
// 'right', 'also' (another order that is good German too) or null
export function checkOrder(de, got) {
  if (same(got, tokens(de))) return 'right';
  return (whyOf(de)?.also || []).some((x) => same(low(tokens(x)), low(got))) ? 'also' : null;
}

// Which rules a mistake can come from, by the kind of mistake.
const GROUPS = {
  verb: ['nebenvor', 'werwas', 'deshalb', 'jedesto', 'inv', 'jn', 'wfrage', 'imp', 'v2', 'pos0', 'denn'],
  end: ['modal', 'perfekt', 'trenn', 'neben', 'indirekt', 'umzu', 'zuinf', 'konj2', 'nebenvor', 'obwohl', 'indem', 'jedesto', 'sodass', 'ohnezu', 'relativ', 'brauchen', 'lassen', 'futur', 'passiv', 'plusquam', 'irreal', 'zumal', 'werwas', 'haettesollen', 'futur2', 'passiversatz', 'nvv'],
  middle: ['pron', 'reflex', 'datakk', 'nicht', 'neu', 'tekamolo'],
  form: ['akk', 'dativ', 'datakk', 'kasus', 'wechsel', 'verbprep', 'reflex', 'nomenadj', 'irgend', 'nicht', 'komp', 'adj', 'partizip', 'genitiv', 'ndekl', 'dawo', 'praet', 'relativ', 'irreal', 'konj1', 'partattr', 'nominal', 'nvv'],
};
const pick = (entry, group) => entry.rules.find((r) => GROUPS[group].includes(r)) || entry.rules[0];
const clean = (text) => text.replace(/^[–/]\s/, '').replace(/[.,!?;:]+$/, '');

// Compares the learner's words with the sentence. Returns { kind, rule, a, b, bad }:
//   kind 'verb'   the verb a is missing where it belongs, b stands there instead
//        'early'  the verb a comes before b, which should be first
//        'end'    a belongs at the end of its clause
//        'start'  the sentence begins with a, not with b
//        'split'  the words of a belong together
//        'middle' a comes before b
//        'words'  other words than expected; bad lists the learner's words that do not fit
// bad = positions of the learner's words to mark.
export function diagnose(de, given) {
  const entry = whyOf(de);
  if (!entry || !given) return null;
  const parts = entry.clauses.flat();
  const want = parts.flatMap((p, part) => tokens(p.text).map((w) => ({ w: norm(w), part })));
  const got = tokens(given).map(norm);
  if (same(want.map((x) => x.w), got)) return null;

  // Match each of the learner's words with a word of the sentence, the next one in line if possible.
  const used = new Set(); let last = -1;
  const at = got.map((w) => {
    const free = want.map((_, i) => i).filter((i) => !used.has(i) && want[i].w === w);
    if (!free.length) return -1;
    last = free.includes(last + 1) ? last + 1 : free[0];
    used.add(last);
    return last;
  });
  if (at.includes(-1) || got.length !== want.length) {
    const missing = want.find((_, i) => !used.has(i));
    const role = missing && parts[missing.part].role;
    const group = !role ? 'middle' : 'vefc'.includes(role) ? 'end' : 'form';
    return { kind: 'words', rule: pick(entry, group), a: missing ? clean(parts[missing.part].text) : '', b: '', bad: at.flatMap((x, i) => (x < 0 ? [i] : [])) };
  }

  const i = at.findIndex((x, n) => x !== n); // the first word that differs
  const P = want[i].part; const Q = want[at[i]].part;
  const mark = (part) => at.flatMap((x, n) => (want[x].part === part ? [n] : []));
  const out = (kind, group, a, b, bad) => ({ kind, rule: pick(entry, group), a: clean(parts[a].text), b: clean(parts[b].text), bad });
  if (P === Q || (i > 0 && want[i - 1].part === P)) return out('split', 'verb', P, Q, mark(P));
  if (parts[P].role === 'v') return out('verb', 'verb', P, Q, mark(Q));
  if (parts[Q].role === 'v') return out('early', 'verb', Q, P, mark(Q));
  if ('ef'.includes(parts[Q].role)) return out('end', 'end', Q, P, mark(Q));
  if (parts[P].first) return out('start', 'verb', P, Q, mark(Q));
  return out('middle', 'middle', P, Q, mark(Q));
}
