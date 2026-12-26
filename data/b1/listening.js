// B1 listening dialogues.
const q = (q, options, answer, bn, en) => ({ q, options, answer, explain: bn ? { bn, en } : undefined });
const RF = ['Richtig', 'Falsch'];

export default [
  { id: 'b1-l-wohnung', de: 'Anruf beim Vermieter', title: { bn: 'বাড়িওয়ালাকে ফোন', en: 'Calling the landlord' },
    lines: [
      { s: 'Herr Schulz', t: 'Schulz, guten Tag.' },
      { s: 'Frau Ahmed', t: 'Guten Tag, Herr Schulz, hier ist Nadia Ahmed aus der Goethestraße 12, dritter Stock. Ich rufe an, weil bei uns seit gestern die Heizung nicht funktioniert.' },
      { s: 'Herr Schulz', t: 'Oh, das ist ärgerlich. Ist die ganze Wohnung kalt?' },
      { s: 'Frau Ahmed', t: 'Ja, nur im Badezimmer geht der Heizkörper noch. Wir haben ein kleines Baby, deshalb ist das wirklich dringend.' },
      { s: 'Herr Schulz', t: 'Verstehe. Ich rufe sofort den Handwerker an. Er kann wahrscheinlich morgen Vormittag kommen. Sind Sie zu Hause?' },
      { s: 'Frau Ahmed', t: 'Morgen früh muss ich arbeiten, aber mein Mann ist da.' },
      { s: 'Herr Schulz', t: 'Gut. Und bis dahin bringe ich Ihnen heute Abend einen elektrischen Heizlüfter vorbei.' },
    ],
    questions: [
      q('Seit wann funktioniert die Heizung nicht?', ['Seit heute', 'Seit gestern', 'Seit einer Woche'], 1, '"seit gestern"।', '"seit gestern".'),
      q('Im Badezimmer ist es auch kalt.', RF, 1, 'বাথরুমের হিটার চলছে।', 'The bathroom radiator still works.'),
      q('Wer ist morgen zu Hause, wenn der Handwerker kommt?', ['Frau Ahmed', 'Ihr Mann', 'Herr Schulz'], 1, '"mein Mann ist da"।', '"mein Mann ist da".'),
      q('Was bringt Herr Schulz heute Abend?', ['Einen Heizlüfter', 'Einen neuen Heizkörper', 'Decken'], 0, '"elektrischen Heizlüfter"।', 'An electric heater.'),
    ] },
  { id: 'b1-l-radio', de: 'Radiosendung: Tipps gegen Stress', title: { bn: 'রেডিও: স্ট্রেস কমানোর টিপস', en: 'Radio: tips against stress' },
    lines: [
      { s: 'Moderator', t: 'Willkommen zu „Gesund leben". Heute sprechen wir mit der Psychologin Dr. Anna Berg über Stress im Alltag. Frau Berg, warum sind so viele Menschen gestresst?' },
      { s: 'Dr. Berg', t: 'Viele Menschen haben das Gefühl, immer erreichbar sein zu müssen. Sie lesen abends noch berufliche E-Mails und kommen nie richtig zur Ruhe.' },
      { s: 'Moderator', t: 'Was raten Sie unseren Hörern?' },
      { s: 'Dr. Berg', t: 'Erstens: Machen Sie regelmäßig kurze Pausen, am besten an der frischen Luft. Zweitens: Schalten Sie das Handy eine Stunde vor dem Schlafen aus. Und drittens: Bewegung hilft enorm, schon zwanzig Minuten Spazierengehen am Tag reichen.' },
      { s: 'Moderator', t: 'Und wenn das alles nicht hilft?' },
      { s: 'Dr. Berg', t: 'Dann sollte man nicht zu lange warten und mit dem Hausarzt sprechen.' },
    ],
    questions: [
      q('Ein Grund für Stress ist laut Dr. Berg, dass viele denken, sie müssen immer erreichbar sein.', RF, 0, 'প্রথম উত্তর।', 'Her first answer.'),
      q('Wann soll man das Handy ausschalten?', ['Beim Essen', 'Eine Stunde vor dem Schlafen', 'Während der Arbeit'], 1, '"eine Stunde vor dem Schlafen"।', 'One hour before sleep.'),
      q('Wie viel Bewegung empfiehlt sie mindestens?', ['10 Minuten', '20 Minuten', '1 Stunde'], 1, '"zwanzig Minuten Spazierengehen"।', '20 minutes.'),
    ] },
  { id: 'b1-l-ansagen', de: 'Ansagen im Kaufhaus und am Flughafen', title: { bn: 'ডিপার্টমেন্টাল স্টোর ও বিমানবন্দরের ঘোষণা', en: 'Announcements' },
    lines: [
      { s: 'Ansage', t: 'Liebe Kundinnen und Kunden, unser Haus schließt in fünfzehn Minuten. Bitte begeben Sie sich zu den Kassen im Erdgeschoss. Die Kassen im zweiten Stock sind bereits geschlossen.' },
      { s: 'Ansage', t: 'Passagiere des Fluges LH 412 nach Istanbul: Ihr Flug startet heute nicht von Gate B 14, sondern von Gate C 3. Das Boarding beginnt um 17 Uhr 20.' },
      { s: 'Ansage', t: 'Der kleine Jonas, vier Jahre alt, sucht seine Eltern. Er wartet an der Information im ersten Stock.' },
    ],
    questions: [
      q('Wo kann man noch bezahlen?', ['Im Erdgeschoss', 'Im zweiten Stock', 'Im ersten Stock'], 0, '"Kassen im Erdgeschoss"।', 'Ground floor tills.'),
      q('Von welchem Gate startet der Flug nach Istanbul?', ['B 14', 'C 3', 'C 14'], 1, '"sondern von Gate C 3"।', 'Gate C 3.'),
      q('Jonas wartet …', ['an der Kasse', 'an der Information im ersten Stock', 'am Gate'], 1, 'শেষ ঘোষণা।', 'Last announcement.'),
    ] },
  { id: 'b1-l-planen', de: 'Gemeinsam eine Feier planen', title: { bn: 'একসাথে বিদায়ী পার্টির পরিকল্পনা', en: 'Planning a farewell party' },
    lines: [
      { s: 'Sara', t: 'Du, Felix, unsere Kollegin Frau Lange geht nächsten Monat in Rente. Wollen wir für sie eine kleine Feier organisieren?' },
      { s: 'Felix', t: 'Gute Idee! Wo sollen wir feiern? Im Büro oder in einem Restaurant?' },
      { s: 'Sara', t: 'Im Restaurant ist es schöner, aber das ist teuer. Ich würde vorschlagen, wir feiern im Konferenzraum und bestellen Essen beim Italiener.' },
      { s: 'Felix', t: 'Einverstanden. Und was schenken wir ihr? Sie reist doch so gern.' },
      { s: 'Sara', t: 'Genau! Wie wäre es mit einem Gutschein für eine Städtereise? Alle Kollegen könnten zehn Euro geben.' },
      { s: 'Felix', t: 'Super. Ich sammle das Geld und du kümmerst dich um das Essen, okay?' },
    ],
    questions: [
      q('Wo findet die Feier statt?', ['Im Restaurant', 'Im Konferenzraum', 'Bei Frau Lange zu Hause'], 1, 'খরচ বাঁচাতে Konferenzraum।', 'In the conference room.'),
      q('Was schenken sie Frau Lange?', ['Blumen', 'Einen Reisegutschein', 'Ein Buch'], 1, '"Gutschein für eine Städtereise"।', 'A city-trip voucher.'),
      q('Felix kümmert sich um das Essen.', RF, 1, 'Felix টাকা তুলবে, Sara খাবার দেখবে।', 'Felix collects money; Sara handles food.'),
    ] },
];
