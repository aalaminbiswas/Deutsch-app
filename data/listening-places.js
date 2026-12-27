// Where the listening step of a unit takes place: the noise around the conversation (js/soundscape.js).
//   cafe | party | office | station | street | outside | home | phone
// Units with a conversation have one place. Side stories name the scene (from 0) that is heard again, and its place.
export default {
  'a2-v-familie': 'home', 'a2-v-essen': 'cafe', 'a2-v-alltag': 'office', 'a2-v-einkaufen': 'cafe', 'a2-v-wohnen': 'street',
  'a2-v-freizeit': 'phone', 'a2-v-gesundheit': 'office', 'a2-v-reisen': 'station', 'a2-v-wetter': 'outside', 'a2-v-arbeit': 'office',

  'b1-v-smalltalk': 'street', 'b1-v-verben-alltag': 'phone', 'b1-v-telefon': 'phone', 'b1-v-einladung': 'cafe', 'b1-v-arzt': 'phone',
  'b1-v-unterwegs': 'station', 'b1-v-geld': 'cafe', 'b1-v-buero': 'office', 'b1-v-familie': 'home', 'b1-v-freizeit': 'party',
  'b1-v-wohnen': 'home', 'b1-v-reparatur': 'phone', 'b1-v-behoerden': 'office', 'b1-v-gefuehle': 'cafe', 'b1-v-gefuehle2': 'home',
  'b1-v-charakter': 'party', 'b1-v-meinung': 'street', 'b1-v-konnektoren': 'station', 'b1-v-verben-praep': 'cafe', 'b1-v-gesundheit': 'office',
  'b1-v-beruf': 'phone', 'b1-v-reisen': 'cafe', 'b1-v-medien': 'home', 'b1-v-umwelt': 'outside', 'b1-v-gesellschaft': 'party',

  'b2-v-umgangssprache': 'party', 'b2-v-redewendungen': 'cafe', 'b2-v-beziehungen': 'cafe', 'b2-v-verben': 'street', 'b2-v-adjektive': 'office',
  'b2-v-konnektoren': 'home', 'b2-v-meeting': 'office', 'b2-v-technik': 'phone', 'b2-v-wohnen': 'home', 'b2-v-mobilitaet': 'station',
  'b2-v-arbeitswelt': 'office', 'b2-v-verben-praep': 'phone', 'b2-v-abstrakt': 'cafe', 'b2-v-persoenlichkeit': 'office', 'b2-v-kultur': 'party',
  'b2-v-bildung': 'station', 'b2-v-medizin': 'office', 'b2-v-gesundheit': 'outside', 'b2-v-nvv': 'office', 'b2-v-nachrichten': 'cafe',
  'b2-v-medien': 'home', 'b2-v-wirtschaft': 'street', 'b2-v-recht': 'phone', 'b2-v-umwelt': 'party', 'b2-v-gesellschaft': 'cafe',

  'a2-s-zoo': [1, 'outside'], 'a2-s-fruehstueck': [2, 'cafe'], 'a2-s-postkarte': [1, 'home'], 'a2-s-anzug': [3, 'party'], 'a2-s-sessel': [1, 'street'],
  'a2-s-cricket': [2, 'outside'], 'a2-s-tomaten': [1, 'office'], 'a2-s-stadttour': [1, 'street'], 'a2-s-ziege': [2, 'party'], 'a2-s-uni': [2, 'office'],

  'b1-s-lkw': [1, 'street'], 'b1-s-dieb': [0, 'home'], 'b1-s-flohmarkt': [1, 'outside'], 'b1-s-streik': [0, 'street'], 'b1-s-kochduell': [1, 'party'],
  'b1-s-hochzeit': [3, 'party'], 'b1-s-krimidinner': [2, 'cafe'], 'b1-s-haus': [3, 'office'], 'b1-s-schrank': [1, 'home'], 'b1-s-brief': [1, 'office'],
  'b1-s-film': [0, 'office'], 'b1-s-wette': [1, 'outside'], 'b1-s-konferenz': [1, 'party'], 'b1-s-bruecke': [2, 'outside'], 'b1-s-roman': [2, 'cafe'],
  'b1-s-insel': [1, 'outside'], 'b1-s-patient': [0, 'outside'], 'b1-s-praktikant': [1, 'office'], 'b1-s-panne': [0, 'street'], 'b1-s-erfindung': [1, 'home'],
  'b1-s-socken': [1, 'home'], 'b1-s-tante': [2, 'party'],
};

// Murmuring in the background of busy places: lines from B1 conversations, whose recordings exist;
// always the same few, so that they are on the phone after the first time. Written out here, because
// the conversations themselves are only loaded with their level.
export const CROWD = [
  'Da stimme ich dir auf jeden Fall zu.',
  'Und was wäre für dich der größte Vorteil?',
  'Meiner Meinung nach wäre die Luft viel besser.',
  'Ja, ich trenne den Müll und kaufe weniger Plastik.',
  'Und fährst du noch mit dem Auto?',
  'Selten. Ich nutze lieber öffentliche Verkehrsmittel.',
  'Seit zwei Jahren. Am Anfang war alles fremd.',
  'Hast du dich inzwischen an das Leben hier gewöhnt?',
  'Ja, aber manchmal vermisse ich meine Heimat.',
];
