// B2 listening dialogues.
const q = (q, options, answer, bn, en) => ({ q, options, answer, explain: bn ? { bn, en } : undefined });
const RF = ['Richtig', 'Falsch'];

export default [
  { id: 'b2-l-interview-pflege', de: 'Interview: Pflegekraft aus dem Ausland', title: { bn: 'সাক্ষাৎকার: বিদেশি নার্স', en: 'Interview: nurse from abroad' },
    lines: [
      { s: 'Moderatorin', t: 'Frau Rahman, Sie arbeiten seit drei Jahren als Pflegefachkraft in Mainz. Wie war der Anfang?' },
      { s: 'Frau Rahman', t: 'Ehrlich gesagt ziemlich hart. Fachlich war ich gut vorbereitet, aber die Sprache im Alltag war etwas ganz anderes als im Kurs. Die Patienten sprechen Dialekt, und die Dokumentation ist sehr umfangreich.' },
      { s: 'Moderatorin', t: 'Wie lange hat die Anerkennung Ihres Abschlusses gedauert?' },
      { s: 'Frau Rahman', t: 'Fast vierzehn Monate. In dieser Zeit durfte ich nur als Pflegehelferin arbeiten und habe entsprechend weniger verdient.' },
      { s: 'Moderatorin', t: 'Was hat Ihnen am meisten geholfen?' },
      { s: 'Frau Rahman', t: 'Eine Kollegin, die mich als Mentorin begleitet hat. Sie hat mir nicht nur Fachbegriffe erklärt, sondern auch, wie das Team tickt. Das kann kein Kurs ersetzen.' },
      { s: 'Moderatorin', t: 'Würden Sie den Schritt wieder machen?' },
      { s: 'Frau Rahman', t: 'Auf jeden Fall. Aber ich wünsche mir, dass die Verfahren schneller werden. Viele gut ausgebildete Leute geben in der Wartezeit auf.' },
    ],
    questions: [
      q('Am Anfang hatte Frau Rahman vor allem fachliche Probleme.', RF, 1, 'সমস্যা ছিল ভাষা (ডায়ালেক্ট, ডকুমেন্টেশন)।', 'The problem was language, not expertise.'),
      q('Wie lange dauerte die Anerkennung?', ['Vier Monate', 'Etwa vierzehn Monate', 'Drei Jahre'], 1, '"Fast vierzehn Monate"।', 'Almost 14 months.'),
      q('Was hat ihr am meisten geholfen?', ['Ein Sprachkurs', 'Eine Mentorin', 'Ihr Chef'], 1, 'একজন সহকর্মী মেন্টর।', 'A colleague as mentor.'),
      q('Was kritisiert sie?', ['Die niedrigen Löhne', 'Die langen Anerkennungsverfahren', 'Die Arbeitszeiten'], 1, '"Verfahren schneller werden"।', 'Slow procedures.'),
    ] },
  { id: 'b2-l-vortrag-schlaf', de: 'Vortrag: Warum wir zu wenig schlafen', title: { bn: 'বক্তৃতা: আমরা কেন কম ঘুমাই', en: 'Lecture: why we sleep too little' },
    lines: [
      { s: 'Referent', t: 'Meine Damen und Herren, laut aktuellen Studien schläft jeder dritte Erwachsene in Deutschland regelmäßig weniger als sechs Stunden. Die Folgen werden häufig unterschätzt.' },
      { s: 'Referent', t: 'Wer dauerhaft zu wenig schläft, kann sich schlechter konzentrieren, wird häufiger krank und hat ein höheres Risiko für Herz-Kreislauf-Erkrankungen.' },
      { s: 'Referent', t: 'Eine Hauptursache ist das Smartphone. Das blaue Licht des Bildschirms hemmt die Produktion des Schlafhormons Melatonin. Mindestens eine Stunde vor dem Schlafengehen sollte man das Handy daher weglegen.' },
      { s: 'Referent', t: 'Außerdem empfehle ich feste Schlafenszeiten – auch am Wochenende – und ein kühles, dunkles Schlafzimmer, idealerweise mit etwa achtzehn Grad.' },
      { s: 'Referent', t: 'Und noch etwas: Ein kurzer Mittagsschlaf von zwanzig Minuten kann sehr erholsam sein. Wer aber länger schläft, fühlt sich danach oft müder als vorher.' },
    ],
    questions: [
      q('Wie viele Erwachsene schlafen weniger als sechs Stunden?', ['Jeder zweite', 'Jeder dritte', 'Jeder zehnte'], 1, '"jeder dritte Erwachsene"।', 'One in three.'),
      q('Blaues Licht fördert die Produktion von Melatonin.', RF, 1, '"hemmt" = বাধা দেয়।', '"hemmt" = inhibits.'),
      q('Welche Temperatur empfiehlt der Referent im Schlafzimmer?', ['Etwa 18 Grad', 'Etwa 22 Grad', 'Etwa 15 Grad'], 0, '"etwa achtzehn Grad"।', 'About 18 °C.'),
      q('Ein langer Mittagsschlaf ist besonders erholsam.', RF, 1, '২০ মিনিট ভালো; বেশি হলে আরও ক্লান্ত লাগে।', 'Only 20 minutes is good.'),
    ] },
  { id: 'b2-l-diskussion-auto', de: 'Diskussion: Autofreie Innenstadt', title: { bn: 'আলোচনা: গাড়িমুক্ত শহরকেন্দ্র', en: 'Discussion: car-free city centre' },
    lines: [
      { s: 'Moderator', t: 'Die Stadt plant, die Innenstadt ab 2027 für Autos zu sperren. Herr Becker, Sie vertreten die Einzelhändler.' },
      { s: 'Herr Becker', t: 'Wir sind nicht grundsätzlich dagegen. Aber wenn Kunden aus dem Umland nicht mehr bequem anreisen können, fahren sie ins Einkaufszentrum auf der grünen Wiese. Wir fordern deshalb günstige Park-and-ride-Plätze und einen besseren Busverkehr – und zwar bevor die Sperrung kommt.' },
      { s: 'Moderator', t: 'Frau Okafor, Sie engagieren sich in einer Bürgerinitiative.' },
      { s: 'Frau Okafor', t: 'Städte wie Kopenhagen zeigen, dass weniger Autos mehr Lebensqualität bedeuten. Die Luft wird besser, es ist leiser, und Familien halten sich wieder gern in der Stadt auf. Studien belegen sogar, dass Fußgänger häufiger einkaufen als Autofahrer.' },
      { s: 'Herr Becker', t: 'Häufiger vielleicht, aber kleinere Mengen. Das ist für einen Möbelhändler ein Unterschied.' },
      { s: 'Frau Okafor', t: 'Dafür gibt es Lieferdienste. Ich denke, ein Kompromiss wäre eine Testphase von einem Jahr.' },
    ],
    questions: [
      q('Herr Becker lehnt die autofreie Innenstadt völlig ab.', RF, 1, '"nicht grundsätzlich dagegen"।', 'Not fundamentally against.'),
      q('Was fordert Herr Becker?', ['Mehr Parkhäuser in der Innenstadt', 'Park-and-ride und besseren Busverkehr', 'Keine Sperrung'], 1, 'Park-and-ride ও বাস — সিদ্ধান্তের আগে।', 'P+R and buses first.'),
      q('Frau Okafor nennt als Beispiel …', ['Amsterdam', 'Kopenhagen', 'Wien'], 1, 'কোপেনহেগেন।', 'Copenhagen.'),
      q('Welchen Kompromiss schlägt Frau Okafor vor?', ['Eine einjährige Testphase', 'Sperrung nur am Wochenende', 'Höhere Parkgebühren'], 0, 'এক বছরের পরীক্ষামূলক সময়।', 'A one-year trial.'),
    ] },
  { id: 'b2-l-mailbox', de: 'Nachricht auf der Mailbox', title: { bn: 'ভয়েসমেইল: চাকরির ইন্টারভিউ', en: 'Voicemail: job interview' },
    lines: [
      { s: 'Frau Lange', t: 'Guten Tag, Herr Hossain, hier spricht Andrea Lange von der Personalabteilung der Firma Techno Systems. Vielen Dank für Ihre Bewerbung als Elektroniker. Wir würden Sie gern zu einem Vorstellungsgespräch einladen.' },
      { s: 'Frau Lange', t: 'Leider müssen wir den ursprünglich genannten Termin am Dienstag verschieben. Wäre Ihnen Donnerstag, der 14., um 10:30 Uhr recht? Das Gespräch findet nicht in der Zentrale statt, sondern in unserem Werk in Neuwied.' },
      { s: 'Frau Lange', t: 'Bitte bringen Sie Ihre Zeugnisse im Original mit. Fahrtkosten werden Ihnen erstattet. Rufen Sie mich bitte bis Montag zurück unter 0261 48 39 22. Vielen Dank und bis bald.' },
    ],
    questions: [
      q('Der Termin am Dienstag bleibt bestehen.', RF, 1, 'Dienstag-এর টার্মিন বদলানো হয়েছে।', 'The Tuesday appointment is postponed.'),
      q('Wo findet das Gespräch statt?', ['In der Zentrale', 'Im Werk in Neuwied', 'Online'], 1, '"in unserem Werk in Neuwied"।', 'In the Neuwied plant.'),
      q('Was soll Herr Hossain mitbringen?', ['Originalzeugnisse', 'Ein Foto', 'Seinen Pass'], 0, '"Zeugnisse im Original"।', 'Original certificates.'),
      q('Die Firma bezahlt die Fahrtkosten.', RF, 0, '"werden … erstattet"।', 'Travel costs are reimbursed.'),
    ] },
];
