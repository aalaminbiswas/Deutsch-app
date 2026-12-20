// B1 reading texts.
const q = (q, options, answer, bn, en) => ({ q, options, answer, explain: bn ? { bn, en } : undefined });
const RF = ['Richtig', 'Falsch'];

export default [
  { id: 'b1-r-homeoffice', de: 'Arbeiten von zu Hause', title: { bn: 'বাসা থেকে কাজ (পত্রিকার লেখা)', en: 'Working from home (article)' },
    text: 'Seit einigen Jahren arbeiten in Deutschland immer mehr Menschen im Homeoffice. Laut einer Umfrage verbringt etwa ein Viertel der Beschäftigten mindestens einen Tag pro Woche am Schreibtisch zu Hause.\n\nDie Vorteile liegen auf der Hand: Man spart Zeit, weil der Weg zur Arbeit wegfällt, und kann Familie und Beruf besser verbinden. Viele Arbeitnehmer berichten außerdem, dass sie zu Hause konzentrierter arbeiten, weil sie nicht ständig von Kollegen gestört werden.\n\nEs gibt aber auch Nachteile. Manche Menschen fühlen sich einsam, weil der persönliche Kontakt fehlt. Andere haben Schwierigkeiten, Arbeit und Freizeit zu trennen, und arbeiten abends länger als im Büro. Experten empfehlen deshalb feste Arbeitszeiten und einen eigenen Arbeitsplatz in der Wohnung.\n\nDie meisten Firmen setzen inzwischen auf ein Mischmodell: einige Tage im Büro, einige Tage zu Hause.',
    questions: [
      q('Etwa 25 % der Beschäftigten arbeiten mindestens einen Tag pro Woche zu Hause.', RF, 0, '"ein Viertel" = ২৫%।', '"ein Viertel" = 25 %.'),
      q('Ein Vorteil des Homeoffice ist laut Text …', ['ein höheres Gehalt', 'weniger Störungen', 'mehr Kontakt zu Kollegen'], 1, '"nicht ständig von Kollegen gestört"।', '"nicht ständig gestört".'),
      q('Manche Menschen arbeiten zu Hause länger als im Büro.', RF, 0, '"arbeiten abends länger als im Büro"।', 'Stated in paragraph 3.'),
      q('Was empfehlen Experten?', ['Nur noch im Büro arbeiten', 'Feste Arbeitszeiten und einen eigenen Arbeitsplatz', 'Abends mehr arbeiten'], 1, 'শেষ অনুচ্ছেদের আগের বাক্য দেখো।', 'See paragraph 3.'),
      q('Die meisten Firmen …', ['verbieten Homeoffice', 'kombinieren Büro und Homeoffice', 'arbeiten nur online'], 1, 'Mischmodell = মিশ্র পদ্ধতি।', 'Mischmodell = hybrid model.'),
    ] },
  { id: 'b1-r-forum', de: 'Forum: Sollen Kinder ein Handy haben?', title: { bn: 'ফোরাম: বাচ্চাদের কি মোবাইল থাকা উচিত?', en: 'Forum: should children have a phone?' },
    text: 'Martina (38): Meine Tochter ist zehn und hat seit einem Jahr ein Smartphone. Für mich ist das wichtig, weil sie allein mit dem Bus zur Schule fährt. So kann sie mich anrufen, wenn etwas passiert. Wir haben aber klare Regeln: Nach 20 Uhr bleibt das Handy in der Küche.\n\nKarl (45): Ich bin dagegen. Kinder unter 14 brauchen kein Smartphone. Sie sollten lieber draußen spielen und echte Freunde treffen. Ein einfaches Handy ohne Internet reicht völlig, wenn man erreichbar sein will.\n\nAylin (29): Ich arbeite als Lehrerin und sehe beide Seiten. Viele Schüler sind abgelenkt und schlafen zu wenig, weil sie nachts chatten. Andererseits lernen sie mit Apps auch viel. Wichtig ist, dass die Eltern mit den Kindern sprechen und gemeinsam Regeln festlegen.',
    questions: [
      q('Martina findet, ihre Tochter sollte kein Smartphone haben.', RF, 1, 'Martina পক্ষে, নিরাপত্তার জন্য।', 'Martina is in favour, for safety.'),
      q('Was schlägt Karl vor?', ['Ein Handy ohne Internet', 'Ein Smartphone ab 10 Jahren', 'Gar kein Telefon'], 0, '"Ein einfaches Handy ohne Internet reicht"।', '"Ein einfaches Handy ohne Internet".'),
      q('Wer hat eine neutrale Meinung?', ['Martina', 'Karl', 'Aylin'], 2, 'Aylin "sieht beide Seiten"।', 'Aylin sees both sides.'),
      q('Laut Aylin schlafen manche Schüler zu wenig.', RF, 0, '"schlafen zu wenig, weil sie nachts chatten"।', 'Stated.'),
    ] },
  { id: 'b1-r-hausordnung', de: 'Auszug aus einer Hausordnung', title: { bn: 'বাড়ির নিয়মাবলি', en: 'House rules (extract)' },
    text: '§ 1 Ruhezeiten: Mittagsruhe von 13 bis 15 Uhr, Nachtruhe von 22 bis 6 Uhr. In dieser Zeit sind laute Musik und Bohren nicht erlaubt.\n§ 2 Treppenhaus: Das Treppenhaus wird abwechselnd von allen Mietparteien gereinigt. Der Putzplan hängt im Erdgeschoss. Fahrräder und Kinderwagen dürfen nicht im Treppenhaus stehen.\n§ 3 Müll: Müll muss getrennt werden (Papier, Gelber Sack, Bio, Restmüll). Sperrmüll muss bei der Stadt angemeldet werden.\n§ 4 Grillen: Grillen auf dem Balkon ist nur mit Elektrogrill erlaubt.\n§ 5 Haustiere: Kleine Tiere (z. B. Fische, Hamster) sind erlaubt. Für Hunde und Katzen braucht man die Zustimmung der Hausverwaltung.',
    questions: [
      q('Um 14 Uhr darf man in der Wohnung bohren.', RF, 1, '১৩–১৫টা Mittagsruhe।', '13–15 h is quiet time.'),
      q('Wo darf man das Fahrrad nicht abstellen?', ['Im Keller', 'Im Treppenhaus', 'Im Hof'], 1, '§ 2।', '§ 2.'),
      q('Auf dem Balkon darf man mit Holzkohle grillen.', RF, 1, 'শুধু ইলেকট্রিক গ্রিল।', 'Electric grill only.'),
      q('Sie möchten eine Katze haben. Was müssen Sie tun?', ['Nichts', 'Die Hausverwaltung fragen', 'Die Stadt informieren'], 1, 'Zustimmung der Hausverwaltung লাগবে।', 'Need the management\'s consent.'),
    ] },
  { id: 'b1-r-ehrenamt', de: 'Engagement im Ehrenamt', title: { bn: 'স্বেচ্ছাসেবী কাজ', en: 'Volunteering' },
    text: 'Fast 30 Millionen Menschen in Deutschland engagieren sich ehrenamtlich – also freiwillig und ohne Bezahlung. Sie trainieren Kinder im Sportverein, helfen bei der Tafel, wo Lebensmittel an arme Menschen verteilt werden, oder besuchen ältere Menschen im Altenheim.\n\nTariq Hussain kam 2019 aus Pakistan nach Deutschland. „Am Anfang kannte ich niemanden", erzählt er. „Dann hat mir eine Nachbarin vom Fahrradprojekt erzählt." Heute repariert Tariq jeden Samstag zusammen mit anderen Freiwilligen alte Fahrräder, die dann an Geflüchtete verschenkt werden.\n\n„Durch das Ehrenamt habe ich viele Freunde gefunden und mein Deutsch ist viel besser geworden", sagt er. Vor kurzem hat er sogar eine Ausbildung als Zweiradmechaniker begonnen – sein Chef hat ihn im Projekt kennengelernt.',
    questions: [
      q('Ehrenamtliche bekommen Geld für ihre Arbeit.', RF, 1, '"ohne Bezahlung"।', '"ohne Bezahlung".'),
      q('Was macht die Tafel?', ['Sie verteilt Lebensmittel an arme Menschen.', 'Sie trainiert Kinder.', 'Sie repariert Fahrräder.'], 0, 'প্রথম অনুচ্ছেদ।', 'Paragraph 1.'),
      q('Wie hat Tariq vom Projekt erfahren?', ['Im Internet', 'Von einer Nachbarin', 'Im Deutschkurs'], 1, '"eine Nachbarin hat mir … erzählt"।', 'From a neighbour.'),
      q('Wie hat Tariq seine Ausbildungsstelle gefunden?', ['Über eine Anzeige', 'Durch das Fahrradprojekt', 'Über das Jobcenter'], 1, 'Chef তাকে প্রজেক্টে চিনেছেন।', 'His boss met him in the project.'),
    ] },
];
