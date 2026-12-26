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
