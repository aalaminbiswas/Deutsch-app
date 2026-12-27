// Points of a practice exam, counted as in the real one.
// answers: { "section-part-question": index of the chosen option }

// One entry per scored area: [{ name, right, count, points, max }]. Writing and speaking have none.
export function scoreExam(ex, answers, sections = ex.sections.map((_, i) => i)) {
  const areas = new Map();
  for (const si of sections) {
    const s = ex.sections[si];
    s.parts.forEach((p, pi) => {
      if (!p.questions) return;
      const name = p.group || s.name;
      const area = areas.get(name) || { name, right: 0, count: 0, points: 0, max: 0, scale: s.scale };
      p.questions.forEach((q, qi) => {
        const ok = answers[`${si}-${pi}-${qi}`] === q.answer;
        area.count++; area.max += p.points || 1;
        if (ok) { area.right++; area.points += p.points || 1; }
      });
      areas.set(name, area);
    });
  }
  return [...areas.values()].map(({ scale, ...a }) => (scale ? { ...a, points: Math.round((a.points / a.max) * scale), max: scale } : a));
}

export const total = (areas) => areas.reduce((sum, a) => ({ score: sum.score + a.points, max: sum.max + a.max }), { score: 0, max: 0 });

// Both exams ask for 60 percent: Goethe in every module, telc over the whole written part.
export const PASS = 0.6;
export function passed(ex, areas) {
  if (!areas.length) return false;
  if (ex.provider === 'goethe') return areas.every((a) => a.points >= a.max * PASS);
  const { score, max } = total(areas);
  return score >= max * PASS;
}

// The text of a task with every gap filled, '(1) ___' or '___(1)': this is what is read aloud.
const GAP = /\((\d+)\) ___|___\((\d+)\)/g;
export function filledText({ text, questions = [] }) {
  return text.replace(GAP, (gap, a, b, at) => {
    const q = questions.find((x) => x.q.match(/\((\d+)\)/)?.[1] === (a || b));
    if (!q) return gap;
    const right = q.options[q.answer];
    if (right !== right.toUpperCase()) return right;
    const word = right.toLowerCase(); // chosen from a box with WORDS IN CAPITALS
    return /(^|[.!?]\s+|\n\s*)$/.test(text.slice(0, at)) ? word[0].toUpperCase() + word.slice(1) : word;
  });
}
