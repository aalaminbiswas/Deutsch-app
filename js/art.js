// The 3D pictures (img/): the town for the time of day, and one object for each unit of the path.
const UNIT_ART = {
  'a2-v-familie': 'key', 'a2-v-essen': 'pot', 'a2-v-alltag': 'form', 'a2-v-einkaufen': 'bag', 'a2-v-wohnen': 'armchair',
  'a2-v-freizeit': 'sport', 'a2-v-gesundheit': 'medicine', 'a2-v-reisen': 'train', 'a2-v-wetter': 'umbrella', 'a2-v-arbeit': 'briefcase',
  'a2-s-zoo': 'magnifier', 'a2-s-fruehstueck': 'cake', 'a2-s-postkarte': 'letter', 'a2-s-anzug': 'suitcase', 'a2-s-sessel': 'armchair',
  'a2-s-cricket': 'sport', 'a2-s-tomaten': 'apple', 'a2-s-stadttour': 'boat', 'a2-s-ziege': 'plant-2', 'a2-s-uni': 'books',

  'b1-v-smalltalk': 'dusk', 'b1-v-verben-alltag': 'boxes', 'b1-v-telefon': 'phone', 'b1-s-lkw': 'lorry', 'b1-v-einladung': 'biryani',
  'b1-s-dieb': 'magnifier', 'b1-v-arzt': 'medicine', 'b1-v-unterwegs': 'train', 'b1-s-flohmarkt': 'vase', 'b1-v-geld': 'coins',
  'b1-s-streik': 'megaphone', 'b1-v-buero': 'laptop', 'b1-s-kochduell': 'pot', 'b1-v-familie': 'heart', 'b1-s-hochzeit': 'cake',
  'b1-v-freizeit': 'sport', 'b1-s-krimidinner': 'film', 'b1-v-wohnen': 'house', 'b1-s-haus': 'key', 'b1-v-reparatur': 'tools',
  'b1-s-schrank': 'tools', 'b1-v-behoerden': 'form', 'b1-s-brief': 'letter', 'b1-v-gefuehle': 'heart', 'b1-s-film': 'film',
  'b1-v-gefuehle2': 'chat', 'b1-s-wette': 'sport', 'b1-v-charakter': 'star', 'b1-s-konferenz': 'briefcase', 'b1-v-meinung': 'chat',
  'b1-s-bruecke': 'megaphone', 'b1-v-konnektoren': 'letter', 'b1-s-roman': 'books', 'b1-v-verben-praep': 'train', 'b1-s-insel': 'boat',
  'b1-v-gesundheit': 'apple', 'b1-s-patient': 'medicine', 'b1-v-beruf': 'briefcase', 'b1-s-praktikant': 'laptop', 'b1-v-reisen': 'suitcase',
  'b1-s-panne': 'car', 'b1-v-medien': 'phone', 'b1-s-erfindung': 'bulb', 'b1-v-umwelt': 'globe', 'b1-s-socken': 'laptop',
  'b1-v-gesellschaft': 'dusk', 'b1-s-tante': 'armchair',

  'b2-v-umgangssprache': 'chat', 'b2-v-redewendungen': 'books', 'b2-v-beziehungen': 'heart', 'b2-v-verben': 'megaphone', 'b2-v-adjektive': 'star',
  'b2-v-konnektoren': 'boat', 'b2-v-meeting': 'laptop', 'b2-v-technik': 'bulb', 'b2-v-wohnen': 'house', 'b2-v-mobilitaet': 'suitcase',
  'b2-v-arbeitswelt': 'briefcase', 'b2-v-verben-praep': 'coins', 'b2-v-abstrakt': 'form', 'b2-v-persoenlichkeit': 'star', 'b2-v-kultur': 'film',
  'b2-v-bildung': 'books', 'b2-v-medizin': 'medicine', 'b2-v-gesundheit': 'battery', 'b2-v-nvv': 'form', 'b2-v-nachrichten': 'megaphone',
  'b2-v-medien': 'phone', 'b2-v-wirtschaft': 'coins', 'b2-v-recht': 'magnifier', 'b2-v-umwelt': 'globe', 'b2-v-gesellschaft': 'house',
};
export const unitArt = (id) => UNIT_ART[id] || 'books'; // a unit without a picture of its own
export const img = (name, cls = '') => `<img class="${cls}" src="img/${name}.webp" alt="" ${cls === 'scene-pic' ? '' : 'loading="lazy" '}decoding="async">`; // the big picture of "Heute" at once
// Koblenz by day, in the evening or at night. The night is too dark for the light theme, there the evening stays.
export const townNow = (dark, hour = new Date().getHours()) => (hour >= 6 && hour < 17 ? 'day' : dark && (hour >= 22 || hour < 6) ? 'night' : 'dusk');
// Small pictures without a background, for tasks and results.
export const KIND_ART = { review: 'cards', mistakes: 'notebook', lesson: 'book', listen: 'headphones', speak: 'microphone' };
