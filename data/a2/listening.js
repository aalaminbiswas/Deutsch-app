// A2 listening (Hören): dialogues read by the device voice, then questions.
const q = (q, options, answer, bn, en) => ({ q, options, answer, explain: bn ? { bn, en } : undefined });
const RF = ['Richtig', 'Falsch'];

export default [
  { id: 'a2-l-arzt', de: 'Termin beim Arzt', title: { bn: 'ডাক্তারের অ্যাপয়েন্টমেন্ট', en: 'Doctor\'s appointment' },
    lines: [
      { s: 'A', t: 'Praxis Dr. Weber, guten Tag. Was kann ich für Sie tun?' },
      { s: 'B', t: 'Guten Tag, hier ist Ahmed Karim. Ich brauche bitte einen Termin. Ich habe seit drei Tagen Halsschmerzen und Fieber.' },
      { s: 'A', t: 'Oh, das tut mir leid. Heute ist leider alles voll. Können Sie morgen früh um halb neun kommen?' },
      { s: 'B', t: 'Morgen um halb neun muss ich arbeiten. Geht es auch später?' },
      { s: 'A', t: 'Ja, um Viertel nach zwei ist noch ein Termin frei.' },
      { s: 'B', t: 'Das passt gut. Muss ich etwas mitbringen?' },
      { s: 'A', t: 'Bitte bringen Sie Ihre Versichertenkarte mit. Bis morgen, Herr Karim.' },
    ],
    questions: [
      q('Herr Karim ist seit drei Tagen krank.', RF, 0, '"seit drei Tagen Halsschmerzen"।', '"seit drei Tagen".'),
      q('Wann ist der Termin?', ['Morgen um 8.30 Uhr', 'Morgen um 14.15 Uhr', 'Heute um 14.15 Uhr'], 1, 'Viertel nach zwei = 14:15।', 'Viertel nach zwei = 14:15.'),
      q('Was soll er mitbringen?', ['Seinen Pass', 'Die Versichertenkarte', 'Ein Rezept'], 1, '"Versichertenkarte" = স্বাস্থ্যবীমার কার্ড।', 'Health insurance card.'),
    ] },
  { id: 'a2-l-bahnhof', de: 'Durchsagen am Bahnhof', title: { bn: 'স্টেশনের ঘোষণা', en: 'Station announcements' },
    lines: [
      { s: 'Ansage', t: 'Achtung an Gleis 4: Der Regionalexpress nach Mainz, planmäßige Abfahrt 10 Uhr 12, hat heute circa 15 Minuten Verspätung.' },
      { s: 'Ansage', t: 'Information zu Ihrer Verbindung: Fahrgäste nach Bonn steigen bitte in Köln Hauptbahnhof um. Der Anschlusszug wartet auf Gleis 7.' },
      { s: 'Ansage', t: 'Der Intercity nach Hamburg fährt heute ausnahmsweise von Gleis 2 statt Gleis 5 ab.' },
    ],
    questions: [
      q('Der Zug nach Mainz fährt pünktlich.', RF, 1, '১৫ মিনিট দেরি আছে।', '15 minutes delay.'),
      q('Wo müssen Fahrgäste nach Bonn umsteigen?', ['In Mainz', 'In Köln', 'In Hamburg'], 1, '"in Köln Hauptbahnhof um"।', '"in Köln Hauptbahnhof".'),
      q('Von welchem Gleis fährt der Zug nach Hamburg?', ['Gleis 2', 'Gleis 5', 'Gleis 7'], 0, '"von Gleis 2 statt Gleis 5"।', '"Gleis 2 statt Gleis 5".'),
    ] },
  { id: 'a2-l-einkaufen', de: 'Im Bekleidungsgeschäft', title: { bn: 'জামাকাপড়ের দোকানে', en: 'In a clothes shop' },
    lines: [
      { s: 'Verkäuferin', t: 'Guten Tag! Kann ich Ihnen helfen?' },
      { s: 'Kunde', t: 'Ja, ich suche eine warme Jacke für den Winter.' },
      { s: 'Verkäuferin', t: 'Welche Größe haben Sie?' },
      { s: 'Kunde', t: 'Größe L, glaube ich. Haben Sie die Jacke auch in Blau?' },
      { s: 'Verkäuferin', t: 'In Blau haben wir sie leider nur in M. Aber in Schwarz gibt es sie in L.' },
      { s: 'Kunde', t: 'Dann probiere ich die schwarze an. … Sie passt perfekt. Was kostet sie?' },
      { s: 'Verkäuferin', t: 'Sie kostet 89 Euro, aber diese Woche gibt es 20 Prozent Rabatt.' },
    ],
    questions: [
      q('Welche Farbe hat die Jacke, die der Kunde anprobiert?', ['Blau', 'Schwarz', 'Grau'], 1, 'নীল L মাপে নেই, তাই কালো।', 'Blue is not in L, so black.'),
      q('Die Jacke passt nicht.', RF, 1, '"Sie passt perfekt"।', '"Sie passt perfekt".'),
      q('Wie viel zahlt der Kunde diese Woche ungefähr?', ['89 Euro', 'etwa 71 Euro', '20 Euro'], 1, '89 € থেকে ২০% ছাড় ≈ 71 €।', '89 € minus 20 % ≈ 71 €.'),
    ] },
  { id: 'a2-l-verabredung', de: 'Eine Verabredung', title: { bn: 'দেখা করার প্ল্যান', en: 'Making plans' },
    lines: [
      { s: 'Mia', t: 'Hallo Jonas, hast du am Samstag Zeit? Wollen wir ins Kino gehen?' },
      { s: 'Jonas', t: 'Am Samstag kann ich leider nicht, da besuche ich meine Eltern. Aber am Sonntag habe ich Zeit.' },
      { s: 'Mia', t: 'Sonntag ist auch gut. Der Film beginnt um acht. Sollen wir vorher etwas essen?' },
      { s: 'Jonas', t: 'Gute Idee! Treffen wir uns um sechs vor dem Restaurant am Marktplatz?' },
      { s: 'Mia', t: 'Perfekt. Ich reserviere die Kinokarten online.' },
    ],
    questions: [
      q('Warum hat Jonas am Samstag keine Zeit?', ['Er muss arbeiten.', 'Er besucht seine Eltern.', 'Er ist krank.'], 1, '"da besuche ich meine Eltern"।', '"besuche ich meine Eltern".'),
      q('Wann treffen sie sich?', ['Am Sonntag um 18 Uhr', 'Am Sonntag um 20 Uhr', 'Am Samstag um 18 Uhr'], 0, 'রবিবার ছয়টায় রেস্টুরেন্টের সামনে।', 'Sunday at six in front of the restaurant.'),
      q('Wer kauft die Kinokarten?', ['Jonas', 'Mia', 'Niemand'], 1, '"Ich reserviere die Kinokarten" — Mia বলছে।', 'Mia says it.'),
    ] },
  { id: 'a2-l-anrufbeantworter', de: 'Nachricht auf dem Anrufbeantworter', title: { bn: 'ভয়েস মেসেজ', en: 'Voicemail message' },
    lines: [
      { s: 'Frau Becker', t: 'Guten Tag, Herr Hossain, hier spricht Becker von der Autowerkstatt Müller. Ihr Auto ist fertig. Wir haben die Bremsen repariert und das Öl gewechselt. Die Rechnung beträgt 340 Euro. Sie können das Auto heute bis 18 Uhr oder morgen ab 8 Uhr abholen. Bitte bringen Sie den Schlüssel für die Garage mit. Auf Wiederhören!' },
    ],
    questions: [
      q('Was hat die Werkstatt repariert?', ['Die Bremsen', 'Das Licht', 'Den Motor'], 0, '"die Bremsen repariert"।', '"die Bremsen repariert".'),
      q('Herr Hossain kann das Auto heute um 19 Uhr abholen.', RF, 1, 'আজ শুধু ১৮টা পর্যন্ত।', 'Today only until 18 h.'),
      q('Wie viel kostet die Reparatur?', ['314 Euro', '340 Euro', '430 Euro'], 1, '"dreihundertvierzig" = 340।', '340 euros.'),
    ] },
];
