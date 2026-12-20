// A2 reading texts (Lesen) with exam-style questions.
const q = (q, options, answer, bn, en) => ({ q, options, answer, explain: bn ? { bn, en } : undefined });
const RF = ['Richtig', 'Falsch'];

export default [
  { id: 'a2-r-email', de: 'Eine E-Mail von Lena', title: { bn: 'লেনার ইমেইল (নতুন বাসা)', en: "Lena's email (new flat)" },
    text: 'Liebe Sara,\n\nwie geht es dir? Ich bin jetzt endlich in Köln! Die ersten Wochen waren sehr anstrengend, aber jetzt habe ich alles eingerichtet. Meine neue Wohnung ist klein, aber sehr hell und sie hat einen Balkon. Leider ist sie im vierten Stock und es gibt keinen Aufzug.\n\nMeine Arbeit gefällt mir gut. Die Kollegen sind nett und ich fahre jeden Morgen mit dem Fahrrad ins Büro – nur 15 Minuten!\n\nAm Samstag, den 14. Juni, mache ich eine kleine Party. Hast du Zeit? Die Party beginnt um 19 Uhr. Du kannst gern bei mir übernachten. Bring bitte einen Salat mit, ich mache Pizza.\n\nViele Grüße\nLena',
    questions: [
      q('Lenas Wohnung ist groß und dunkel.', RF, 1, '"klein, aber sehr hell" — ছোট কিন্তু আলোকিত।', '"klein, aber sehr hell" — small but bright.'),
      q('Im Haus gibt es keinen Aufzug.', RF, 0, '"es gibt keinen Aufzug" লেখা আছে।', 'The text says "es gibt keinen Aufzug".'),
      q('Wie fährt Lena zur Arbeit?', ['Mit dem Bus', 'Mit dem Fahrrad', 'Zu Fuß'], 1, '"mit dem Fahrrad ins Büro"।', '"mit dem Fahrrad ins Büro".'),
      q('Was soll Sara mitbringen?', ['Pizza', 'Einen Salat', 'Getränke'], 1, '"Bring bitte einen Salat mit"।', '"Bring bitte einen Salat mit".'),
      q('Sara kann bei Lena schlafen.', RF, 0, '"Du kannst gern bei mir übernachten" — রাতে থাকতে পারবে।', '"übernachten" = stay overnight.'),
    ] },
  { id: 'a2-r-anzeigen', de: 'Kleinanzeigen', title: { bn: 'ছোট বিজ্ঞাপন', en: 'Small ads' },
    text: 'A) Zimmer frei! Möbliertes Zimmer (16 m²) in WG, 5 Minuten zur Uni. 380 € warm. Nur für Nichtraucher. Ab 1. Oktober. Tel. 0176 2233445\n\nB) Verkaufe Kinderfahrrad, 3 Jahre alt, sehr guter Zustand, 45 €. Nur Abholung, am Wochenende. kinderrad@mail.de\n\nC) Suche Babysitterin für unsere Tochter (4 Jahre), zweimal pro Woche nachmittags, 12 € pro Stunde. Deutschkenntnisse wichtig. Familie Braun, 0221 778899\n\nD) Deutschkurs A2 an der Volkshochschule: Montag und Mittwoch, 18–20 Uhr, Beginn 6. September, 12 Wochen, 160 €. Anmeldung online oder im Büro.',
    questions: [
      q('Sie rauchen und suchen ein Zimmer. Passt Anzeige A?', ['Ja', 'Nein'], 1, '"Nur für Nichtraucher"।', '"Nur für Nichtraucher" (non-smokers only).'),
      q('Wie viel kostet das Zimmer?', ['380 € ohne Nebenkosten', '380 € mit Nebenkosten', '16 €'], 1, '"warm" মানে হিটিং ইত্যাদি সহ।', '"warm" means including utilities.'),
      q('Das Fahrrad kann man …', ['per Post bekommen', 'am Wochenende abholen', 'nur am Montag kaufen'], 1, '"Nur Abholung, am Wochenende"।', '"Nur Abholung, am Wochenende".'),
      q('Familie Braun sucht jemanden …', ['jeden Tag', 'zweimal pro Woche', 'am Wochenende'], 1, '"zweimal pro Woche nachmittags"।', '"zweimal pro Woche".'),
      q('Der Deutschkurs findet abends statt.', RF, 0, '18–20 Uhr = সন্ধ্যা।', '18–20 Uhr = evening.'),
    ] },
  { id: 'a2-r-blog', de: 'Mein Wochenende (Blog)', title: { bn: 'আমার সপ্তাহান্ত (ব্লগ)', en: 'My weekend (blog)' },
    text: 'Hallo zusammen! Letztes Wochenende war wirklich toll. Am Freitagabend bin ich mit meinen Kollegen essen gegangen. Wir waren in einem neuen indischen Restaurant – das Essen war lecker, aber ziemlich scharf!\n\nAm Samstag hat es den ganzen Tag geregnet. Deshalb bin ich zu Hause geblieben, habe meine Wohnung geputzt und am Abend einen Film gesehen.\n\nAm Sonntag war das Wetter endlich schön. Ich bin mit meiner Freundin an den Rhein gefahren. Wir haben ein Picknick gemacht und sind drei Stunden gewandert. Am Abend war ich sehr müde, aber glücklich.\n\nUnd ihr? Was habt ihr am Wochenende gemacht? Schreibt mir in den Kommentaren!',
    questions: [
      q('Am Freitag war der Autor …', ['im Kino', 'im Restaurant', 'zu Hause'], 1, '"essen gegangen … indischen Restaurant"।', 'He went to an Indian restaurant.'),
      q('Das Essen war nicht scharf.', RF, 1, '"ziemlich scharf" — বেশ ঝাল।', '"ziemlich scharf" — quite spicy.'),
      q('Warum ist er am Samstag zu Hause geblieben?', ['Er war krank.', 'Es hat geregnet.', 'Er musste arbeiten.'], 1, '"Deshalb" আগের বাক্যের কারণ দেখায়: বৃষ্টি।', '"Deshalb" refers to the rain.'),
      q('Am Sonntag sind sie …', ['geschwommen', 'gewandert', 'einkaufen gegangen'], 1, '"drei Stunden gewandert"।', '"drei Stunden gewandert".'),
    ] },
  { id: 'a2-r-schild', de: 'Informationen im Alltag', title: { bn: 'দৈনন্দিন নোটিশ ও সাইনবোর্ড', en: 'Everyday notices' },
    text: '1) Hausverwaltung: Liebe Mieterinnen und Mieter, am Dienstag, 8. März, wird von 9 bis 13 Uhr das Wasser abgestellt. Bitte füllen Sie vorher Wasser in Flaschen. Vielen Dank für Ihr Verständnis!\n\n2) Arztpraxis Dr. Yilmaz: Die Praxis ist vom 20. bis 31. Juli wegen Urlaub geschlossen. Vertretung: Dr. Schmitt, Bahnhofstraße 12.\n\n3) Supermarkt: Ab sofort neue Öffnungszeiten: Mo–Fr 7–22 Uhr, Sa 7–20 Uhr. Sonntags geschlossen.\n\n4) Bibliothek: Bücher kann man jetzt auch online verlängern. Sie brauchen nur Ihre Ausweisnummer und Ihr Passwort.',
    questions: [
      q('Am 8. März gibt es am Nachmittag kein Wasser.', RF, 1, 'শুধু ৯টা থেকে ১৩টা, অর্থাৎ সকালে।', 'Only 9–13 h, i.e. morning.'),
      q('Sie sind am 25. Juli krank. Wohin gehen Sie?', ['Zu Dr. Yilmaz', 'Zu Dr. Schmitt', 'Ins Krankenhaus'], 1, 'Dr. Yilmaz ছুটিতে, Vertretung = Dr. Schmitt।', 'Dr. Yilmaz is on holiday; the substitute is Dr. Schmitt.'),
      q('Am Samstag um 21 Uhr ist der Supermarkt …', ['offen', 'geschlossen'], 1, 'শনিবার ২০টা পর্যন্ত।', 'Saturday only until 20 h.'),
      q('Was braucht man für die Online-Verlängerung?', ['Ausweisnummer und Passwort', 'Eine E-Mail-Adresse', 'Den Bibliotheksausweis mitbringen'], 0, 'লেখায় আছে।', 'Stated in the notice.'),
    ] },
  { id: 'a2-r-arbeit', de: 'Ein Arbeitstag in der Pflege', title: { bn: 'নার্সিং-এ একটা কর্মদিবস', en: 'A day working in care' },
    text: 'Mein Name ist Rahim, ich bin 29 Jahre alt und komme aus Bangladesch. Seit zwei Jahren lebe ich in Deutschland und mache eine Ausbildung als Pflegefachmann in einem Krankenhaus in Koblenz.\n\nMeine Arbeit beginnt meistens um 6 Uhr morgens. Zuerst bekomme ich Informationen von der Nachtschicht. Dann helfe ich den Patienten beim Waschen und bringe das Frühstück. Später messe ich Blutdruck und Fieber.\n\nDie Arbeit ist manchmal stressig, besonders am Wochenende, aber sie macht mir viel Spaß. Ich mag den Kontakt mit den Menschen. Zweimal pro Woche gehe ich in die Berufsschule. Dort lerne ich die Theorie. Am Anfang war die Sprache schwer, aber jetzt verstehe ich fast alles.',
    questions: [
      q('Rahim lebt seit zwei Jahren in Deutschland.', RF, 0, '"Seit zwei Jahren lebe ich in Deutschland"।', 'Stated in the first paragraph.'),
      q('Was macht Rahim zuerst bei der Arbeit?', ['Er bringt das Frühstück.', 'Er bekommt Informationen von der Nachtschicht.', 'Er misst Fieber.'], 1, '"Zuerst …" শব্দটা খেয়াল করো।', 'Look for "Zuerst".'),
      q('Rahim findet die Arbeit langweilig.', RF, 1, '"sie macht mir viel Spaß"।', '"sie macht mir viel Spaß".'),
      q('Wie oft geht er in die Berufsschule?', ['Jeden Tag', 'Zweimal pro Woche', 'Am Wochenende'], 1, '"Zweimal pro Woche"।', '"Zweimal pro Woche".'),
    ] },
];
