// Rule-based German conjugation from a compact verb entry.
// Entry: { inf, en, bn, p3?: 'fährt', prt?: 'fuhr', pp: 'gefahren', aux: 'haben'|'sein', sep?: 'auf', pres?: [6 forms], prtForms?: [6], k2?: 'führe' }
export const PERSONS = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];

const stemOf = (inf) => inf.replace(/(e?n)$/, '');
// arbeit-est, öffn-est, atm-est; but komm-st, beginn-st, wohn-st
const needsE = (stem) => /[td]$/.test(stem) || (/[^aeiouäöühlrmn][mn]$/.test(stem));
const sibilant = (stem) => /(s|ß|z|x)$/.test(stem);

function base(v) { return v.sep ? v.inf.slice(v.sep.length) : v.inf; }

export function praesens(v) {
  if (v.pres) return v.pres;
  const b = base(v);
  const st = stemOf(b);
  const e = needsE(st) ? 'e' : '';
  const p3 = v.p3 ? (v.sep ? v.p3.slice(v.sep.length) : v.p3) : null;  // stored with prefix stripped if given joined
  // er fährt -> fähr-; er unterhält -> unterhält- (the stem's own t stays: du unterhältst)
  const st3 = p3 ? (/[td]$/.test(st) && p3.endsWith('t') && !p3.endsWith('dt') ? p3 : p3.replace(/t$/, '')) : st;
  const duEnd = sibilant(st3) ? 't' : (p3 ? 'st' : e + 'st');
  const forms = [
    st + 'e',
    st3 + duEnd,
    p3 || st + e + 't',
    b.endsWith('eln') || b.endsWith('ern') ? b : st + 'en',
    st + e + 't',
    b.endsWith('eln') || b.endsWith('ern') ? b : st + 'en',
  ];
  if (b.endsWith('eln')) forms[0] = st.replace(/el$/, 'le');
  return forms;
}

export function praeteritum(v) {
  if (v.prtForms) return v.prtForms;
  const b = base(v);
  let p = v.prt;
  if (!p) { const st = stemOf(b); p = st + (needsE(st) ? 'ete' : 'te'); }
  if (v.sep && p.startsWith(v.sep)) p = p.slice(v.sep.length);
  if (p.endsWith('te')) return [p, p + 'st', p, p + 'n', p + 't', p + 'n'];
  const e = /[td]$/.test(p) ? 'e' : '';
  const du = /(s|ß|z)$/.test(p) ? 'est' : e + 'st';
  return [p, p + du, p, p + 'en', p + e + 't', p + 'en'];
}

const withSep = (forms, v) => (v.sep ? forms.map((f) => `${f} ${v.sep}`) : forms);
const HABEN = ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'];
const SEIN = ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'];
const WERDEN = ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'];
const WUERDE = ['würde', 'würdest', 'würde', 'würden', 'würdet', 'würden'];

export function partizip(v) {
  if (v.pp) return v.pp;
  const b = base(v); const st = stemOf(b);
  const ge = /ieren$/.test(b) || /^(be|ge|er|ver|zer|ent|emp|miss)/.test(b) ? '' : 'ge';
  return (v.sep || '') + ge + st + (needsE(st) ? 'et' : 't');
}

export function konjunktiv2(v) {
  if (v.k2Forms) return v.k2Forms;
  if (v.k2) {
    const k = v.k2; const e = k.endsWith('e') ? '' : 'e';
    return withSep([k, k + (e ? 'est' : 'st'), k, k + (e ? 'en' : 'n'), k + (e ? 'et' : 't'), k + (e ? 'en' : 'n')], v);
  }
  return WUERDE.map((w) => `${w} ${v.inf}`);
}

// sich-verbs: ich freue mich, ich habe mich gefreut, ich würde mich freuen, ich stelle mich vor
const SICH = ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'];
const isReflexive = (v) => /^sich\s/.test(v.de || '');
const reflexive = (forms) => forms.map((f, i) => { const [verb, ...rest] = f.split(' '); return [verb, SICH[i], ...rest].join(' '); });

export function conjugate(v) {
  const c = tenses(v);
  if (isReflexive(v)) for (const k of Object.keys(c)) c[k] = reflexive(c[k]);
  return c;
}

function tenses(v) {
  const aux = v.aux === 'sein' ? SEIN : HABEN;
  const pp = partizip(v);
  return {
    'Präsens': withSep(praesens(v), v),
    'Präteritum': withSep(praeteritum(v), v),
    'Perfekt': aux.map((a) => `${a} ${pp}`),
    'Plusquamperfekt': (v.aux === 'sein' ? ['war', 'warst', 'war', 'waren', 'wart', 'waren'] : ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten']).map((a) => `${a} ${pp}`),
    'Futur I': WERDEN.map((w) => `${w} ${v.inf}`),
    'Konjunktiv II': konjunktiv2(v),
  };
}
