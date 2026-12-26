// A2 mock exams following the Goethe-Zertifikat A2 and telc Deutsch A2 structure
// (same sections, parts, task types and section times; fewer items per part).
const q = (q, options, answer, bn, en) => ({ q, options, answer, explain: { bn, en } });
const RF = ['Richtig', 'Falsch'];
const I = (bn, en) => ({ bn, en });

export default [
  {
    id: 'a2-goethe-1', provider: 'goethe', de: 'Goethe-Zertifikat A2 · Modelltest 1',
    sections: [
      { id: 'lesen', name: 'Lesen', minutes: 30, parts: [
        { title: 'Teil 1 · Zeitungstext', instr: I('পত্রিকার লেখাটা পড়ো। প্রতিটা প্রশ্নের সঠিক উত্তর বেছে নাও।', 'Read the newspaper text and choose the correct answer.'),
          text: 'Neues Café im Stadtpark\n\nSeit dem 1. Mai hat der Stadtpark in Koblenz ein neues Café. Das „Parkcafé Grün" gehört dem Ehepaar Meyer. Sie haben vorher zehn Jahre in einem Hotel in Österreich gearbeitet. Im Café gibt es Kuchen, kleine Speisen und Eis – alles bio. Das Café ist täglich von 10 bis 19 Uhr geöffnet, nur montags ist Ruhetag. Am Wochenende spielt oft eine Band. Für Kinder gibt es einen kleinen Spielplatz direkt neben der Terrasse.',
          questions: [
            q('Das Ehepaar Meyer hat früher …', ['in einem Café gearbeitet', 'in einem Hotel gearbeitet', 'im Stadtpark gearbeitet'], 1, '"zehn Jahre in einem Hotel in Österreich gearbeitet"।', '"in einem Hotel in Österreich gearbeitet".'),
            q('Am Montag ist das Café …', ['von 10 bis 19 Uhr offen', 'geschlossen', 'nur für Kinder offen'], 1, 'Ruhetag = বন্ধের দিন।', 'Ruhetag = closing day.'),
            q('Am Wochenende gibt es oft …', ['Musik', 'einen Markt', 'Kinderkino'], 0, '"spielt oft eine Band" = সংগীত।', '"spielt oft eine Band" = music.'),
          ] },
        { title: 'Teil 2 · Informationstafel', instr: I('তুমি একটা ডিপার্টমেন্টাল স্টোরে আছ। কোন তলায় যাবে?', 'You are in a department store. Which floor do you go to?'),
          text: 'Kaufhaus Zentral – Wegweiser\nUG: Lebensmittel, Getränke, Bäckerei\nEG: Kosmetik, Schmuck, Taschen, Information\n1. Stock: Damenmode, Schuhe\n2. Stock: Herrenmode, Sportbekleidung\n3. Stock: Spielwaren, Kindermode, Schreibwaren\n4. Stock: Elektronik, Handys, Haushaltsgeräte, Restaurant',
          questions: [
            q('Sie möchten ein Ladekabel für Ihr Handy kaufen.', ['EG', '2. Stock', '4. Stock'], 2, 'Handys/Elektronik → 4. Stock।', 'Phones/electronics → 4th floor.'),
            q('Sie brauchen Hefte für Ihre Tochter.', ['3. Stock', 'UG', '1. Stock'], 0, 'Schreibwaren = খাতা-কলম → 3. Stock।', 'Schreibwaren → 3rd floor.'),
            q('Sie möchten Brot kaufen.', ['EG', 'UG', '4. Stock'], 1, 'Bäckerei → UG (নিচতলার নিচে)।', 'Bäckerei → basement.'),
            q('Sie suchen eine Sporthose für sich (Mann).', ['1. Stock', '2. Stock', '3. Stock'], 1, 'Herrenmode, Sportbekleidung → 2. Stock।', 'Men\'s/sportswear → 2nd floor.'),
          ] },
        { title: 'Teil 3 · E-Mail', instr: I('ইমেইলটা পড়ো আর সঠিক উত্তর বেছে নাও।', 'Read the email and choose the correct answer.'),
          text: 'Hallo Daniel,\n\ndanke für deine Nachricht! Leider kann ich am Samstag nicht mit zum Fußballspiel kommen. Meine Cousine heiratet und ich muss schon am Freitag nach Hamburg fahren. Ich komme erst am Montagmorgen zurück. Hast du vielleicht am nächsten Wochenende Zeit? Dann können wir zusammen ins Stadion gehen – ich kaufe die Karten! Übrigens: Ich habe jetzt eine neue Handynummer: 0157 4455667.\n\nLiebe Grüße\nPaul',
          questions: [
            q('Warum kann Paul nicht zum Fußballspiel?', ['Er muss arbeiten.', 'Er fährt zu einer Hochzeit.', 'Er ist krank.'], 1, 'heiraten = বিয়ে করা → Hochzeit।', 'heiraten → wedding.'),
            q('Wann kommt Paul zurück?', ['Am Sonntag', 'Am Montag', 'Am Freitag'], 1, '"erst am Montagmorgen"।', '"erst am Montagmorgen".'),
            q('Was macht Paul nächstes Wochenende?', ['Er kauft die Karten.', 'Er fährt nach Hamburg.', 'Er spielt Fußball.'], 0, '"ich kaufe die Karten"।', '"ich kaufe die Karten".'),
          ] },
        { title: 'Teil 4 · Anzeigen', instr: I('কোন বিজ্ঞাপনটা কার জন্য মানানসই?', 'Which ad fits which person?'),
          text: 'a) Sprachcafé: Jeden Donnerstag 19 Uhr, Deutsch sprechen mit Muttersprachlern. Kostenlos!\nb) Computerkurs für Anfänger: Samstag 10–13 Uhr, 6 Wochen, 90 €.\nc) Nachhilfe Mathe für Schüler der Klassen 5–10, Tel. 0261 33445.\nd) Fahrradwerkstatt: Wir reparieren Ihr Rad schnell und günstig. Mo–Fr 9–18 Uhr.\ne) Kochkurs „Indische Küche": Freitagabend, 4 Termine, 60 € inkl. Lebensmittel.',
          questions: [
            q('Samira möchte nach der Arbeit kostenlos ihr Deutsch verbessern.', ['a', 'b', 'e'], 0, 'Sprachcafé, kostenlos।', 'Sprachcafé, free.'),
            q('Herr Klein möchte lernen, wie man E-Mails schreibt und im Internet sucht. Er hat nur am Wochenende Zeit.', ['b', 'c', 'd'], 0, 'Computerkurs am Samstag।', 'Computer course on Saturday.'),
            q('Frau Lang sucht Hilfe für ihren Sohn (Klasse 7), er hat Probleme in Mathe.', ['a', 'c', 'e'], 1, 'Nachhilfe Mathe।', 'Maths tutoring.'),
          ] },
      ] },
      { id: 'hoeren', name: 'Hören', minutes: 30, parts: [
        { title: 'Teil 1 · Ansagen', instr: I('ছোট ঘোষণা শোনো (প্রতিটা দুইবার শোনা যায়)। সঠিক উত্তর বেছে নাও।', 'Listen to short announcements (you may play them twice) and choose the answer.'),
          audio: [{ s: 'Ansage', t: 'Liebe Kundinnen und Kunden, heute haben wir ein besonderes Angebot: Alle Wintermäntel kosten heute nur die Hälfte. Sie finden sie im ersten Stock. Das Angebot gilt nur heute bis 20 Uhr.' },
                  { s: 'Ansage', t: 'Hallo Frau Okafor, hier ist die Praxis Dr. Lenz. Ihr Termin am Donnerstag muss leider ausfallen. Können Sie stattdessen am Freitag um 10 Uhr kommen? Bitte rufen Sie uns zurück.' }],
          questions: [
            q('Was ist heute billiger?', ['Schuhe', 'Wintermäntel', 'Pullover'], 1, '"Alle Wintermäntel kosten heute nur die Hälfte"।', 'Winter coats are half price.'),
            q('Der neue Termin von Frau Okafor ist …', ['am Donnerstag', 'am Freitag um 10 Uhr', 'am Freitag um 12 Uhr'], 1, '"am Freitag um 10 Uhr"।', '"am Freitag um 10 Uhr".'),
          ] },
        { title: 'Teil 2 · Gespräch', instr: I('দুইজনের কথা শোনো। কে কোন দিন কী করবে?', 'Listen to the conversation. What does Tim do on which day?'),
          audio: [{ s: 'Lisa', t: 'Tim, was machst du nächste Woche? Hast du Zeit zum Lernen?' },
                  { s: 'Tim', t: 'Hm, am Montag gehe ich zum Zahnarzt. Am Dienstag spiele ich Basketball. Am Mittwoch habe ich frei, da können wir lernen.' },
                  { s: 'Lisa', t: 'Und am Donnerstag?' },
                  { s: 'Tim', t: 'Am Donnerstag besuche ich meine Oma im Krankenhaus.' }],
          questions: [
            q('Was macht Tim am Montag?', ['Basketball', 'Zahnarzt', 'Lernen'], 1, '"am Montag gehe ich zum Zahnarzt"।', 'Monday: dentist.'),
            q('Wann können Lisa und Tim lernen?', ['Am Dienstag', 'Am Mittwoch', 'Am Donnerstag'], 1, '"Am Mittwoch habe ich frei"।', 'Wednesday he is free.'),
            q('Was macht Tim am Donnerstag?', ['Er besucht seine Oma.', 'Er geht ins Krankenhaus zur Arbeit.', 'Er spielt Basketball.'], 0, 'দাদির সাথে দেখা করতে হাসপাতালে।', 'Visiting his grandma in hospital.'),
          ] },
        { title: 'Teil 3 · Kurze Gespräche', instr: I('ছোট কথোপকথন শুনে উত্তর দাও।', 'Listen to short conversations and answer.'),
          audio: [{ s: 'Frau', t: 'Entschuldigung, wie komme ich zum Rathaus?' },
                  { s: 'Mann', t: 'Gehen Sie hier geradeaus bis zur Ampel, dann nach rechts. Das Rathaus ist neben der Post.' }],
          questions: [
            q('Wo ist das Rathaus?', ['Neben der Post', 'Gegenüber der Ampel', 'Hinter dem Bahnhof'], 0, '"neben der Post"।', '"neben der Post".'),
            q('Wie geht die Frau an der Ampel?', ['Links', 'Rechts', 'Geradeaus'], 1, '"dann nach rechts"।', '"dann nach rechts".'),
          ] },
        { title: 'Teil 4 · Interview', instr: I('রেডিও সাক্ষাৎকার শোনো। ঠিক না ভুল?', 'Listen to the radio interview. True or false?'),
          audio: [{ s: 'Moderatorin', t: 'Herr Demir, Sie haben vor drei Jahren ein Restaurant eröffnet. Wie läuft es?' },
                  { s: 'Herr Demir', t: 'Sehr gut, danke. Am Anfang war es schwer, weil ich wenige Gäste hatte. Heute kommen viele Stammgäste. Meine Frau kocht und ich arbeite im Service. Wir haben jetzt auch zwei Angestellte.' },
                  { s: 'Moderatorin', t: 'Haben Sie auch Urlaub?' },
                  { s: 'Herr Demir', t: 'Ja, im August schließen wir drei Wochen und fliegen in die Türkei zu unserer Familie.' }],
          questions: [
            q('Herr Demir hat das Restaurant seit drei Jahren.', RF, 0, '"vor drei Jahren eröffnet"।', '"vor drei Jahren eröffnet".'),
            q('Herr Demir kocht im Restaurant.', RF, 1, 'তার স্ত্রী রান্না করেন, তিনি সার্ভিসে।', 'His wife cooks; he does the service.'),
            q('Im August ist das Restaurant geschlossen.', RF, 0, '"im August schließen wir drei Wochen"।', '"im August schließen wir".'),
          ] },
      ] },
      { id: 'schreiben', name: 'Schreiben', minutes: 30, parts: [
        { title: 'Teil 1 · SMS', instr: I('২০–৩০ শব্দে SMS লেখো। নিজের লেখা নমুনার সাথে মিলিয়ে দেখো।', 'Write a text message (20–30 words) and compare with the model.'),
          check: 'note', task: 'Sie sind krank und können heute nicht zum Deutschkurs kommen. Schreiben Sie Ihrer Kurskollegin Julia eine SMS:\n– Warum kommen Sie nicht?\n– Bitten Sie Julia um die Hausaufgaben.\n– Wann sehen Sie sich wieder?',
          model: 'Hallo Julia,\nich bin krank und kann heute leider nicht zum Kurs kommen. Ich habe Fieber. Kannst du mir bitte die Hausaufgaben schicken? Am Donnerstag bin ich wieder da.\nDanke und liebe Grüße\nAmin' },
        { title: 'Teil 2 · E-Mail', instr: I('৩০–৪০ শব্দে ইমেইল লেখো।', 'Write an email (30–40 words).'),
          check: 'request', task: 'Ihr Vermieter, Herr Wolf, möchte am Montag um 10 Uhr die Heizung in Ihrer Wohnung reparieren lassen. Sie haben keine Zeit. Schreiben Sie Herrn Wolf:\n– Danken Sie für die Information.\n– Warum haben Sie am Montag keine Zeit?\n– Schlagen Sie einen anderen Termin vor.',
          model: 'Sehr geehrter Herr Wolf,\nvielen Dank für Ihre Information. Leider bin ich am Montag nicht zu Hause, weil ich bis 16 Uhr arbeiten muss. Geht es auch am Dienstag ab 17 Uhr oder am Samstagvormittag?\nMit freundlichen Grüßen\nAmin Rahman' },
      ] },
      { id: 'sprechen', name: 'Sprechen', minutes: 15, parts: [
        { title: 'Teil 1 · Fragen zur Person', instr: I('কার্ডের শব্দ দিয়ে প্রশ্ন করো আর উত্তর দাও। জোরে বলে অনুশীলন করো।', 'Ask and answer questions using the cards. Practise out loud.'),
          task: 'Karten: Sprachen? – Wohnung? – Lieblingsessen? – Wochenende?',
          model: 'Welche Sprachen sprichst du? – Ich spreche Bengalisch, Englisch und Deutsch.\nWie ist deine Wohnung? – Meine Wohnung ist klein, aber gemütlich. Sie hat zwei Zimmer.\nWas ist dein Lieblingsessen? – Mein Lieblingsessen ist Biryani.\nWas machst du am Wochenende? – Am Wochenende gehe ich oft spazieren oder treffe Freunde.' },
        { title: 'Teil 2 · Über sich sprechen', instr: I('কার্ডের বিষয় নিয়ে ৫–৬ বাক্য বলো।', 'Talk about the topic on the card (5–6 sentences).'),
          task: 'Thema: Essen und Trinken – Was essen Sie zum Frühstück? Kochen Sie gern? Wo essen Sie mittags? Was essen Sie nicht gern?',
          model: 'Zum Frühstück esse ich meistens Brot mit Ei und trinke Tee. Ich koche sehr gern, am liebsten Reis mit Curry. Mittags esse ich in der Kantine bei der Arbeit. Am Wochenende kochen wir zu Hause zusammen. Ich esse nicht gern rohen Fisch und Käse mag ich auch nicht so sehr.' },
        { title: 'Teil 3 · Gemeinsam etwas planen', instr: I('পার্টনারের সাথে একটা সময় ঠিক করো।', 'Agree on a time with your partner.'),
          task: 'Sie möchten zusammen mit Ihrem Partner einen Kuchen für eine Kursparty backen. Finden Sie am Freitag einen Termin. Ihr Kalender: 8–12 Uhr Arbeit, 13 Uhr Mittagessen mit Kollegen, 15–16 Uhr Arzttermin, 19 Uhr Kino.',
          model: 'A: Wann hast du am Freitag Zeit? Am Vormittag?\nB: Nein, da arbeite ich bis zwölf. Geht es um eins?\nA: Um eins esse ich mit Kollegen. Wie ist es um halb drei?\nB: Da habe ich leider einen Arzttermin. Aber ab vier habe ich Zeit.\nA: Gut, dann backen wir um halb fünf bei mir. Um sieben gehe ich ins Kino.\nB: Super, abgemacht!' },
      ] },
    ],
  },
  {
    id: 'a2-telc-1', provider: 'telc', de: 'telc Deutsch A2 · Modelltest 1',
    sections: [
      { id: 'hoeren', name: 'Hören', minutes: 20, parts: [
        { title: 'Teil 1 · Gespräche', instr: I('কথোপকথন শোনো আর সঠিক উত্তর বেছে নাও।', 'Listen and choose the right answer.'),
          audio: [{ s: 'Mann', t: 'Wann fährt der nächste Bus zum Krankenhaus?' }, { s: 'Frau', t: 'Die Linie 3 fährt alle zwanzig Minuten. Der nächste kommt um 14 Uhr 40.' }],
          questions: [q('Wann kommt der nächste Bus?', ['14.20 Uhr', '14.40 Uhr', '15.00 Uhr'], 1, '"um 14 Uhr 40"।', '"um 14 Uhr 40".')] },
        { title: 'Teil 2 · Ansagen', instr: I('ঘোষণা শুনে ঠিক/ভুল বলো।', 'Listen to the announcement: true or false?'),
          audio: [{ s: 'Ansage', t: 'Liebe Fahrgäste, wegen Bauarbeiten fährt die Straßenbahn Linie 5 heute nur bis zum Marktplatz. Bitte nehmen Sie ab dort den Bus.' }],
          questions: [q('Die Straßenbahn fährt heute bis zur Endstation.', RF, 1, 'শুধু Marktplatz পর্যন্ত।', 'Only to Marktplatz.'), q('Ab dem Marktplatz fahren die Fahrgäste mit dem Bus.', RF, 0, '"nehmen Sie ab dort den Bus"।', '"nehmen Sie ab dort den Bus".')] },
        { title: 'Teil 3 · Telefonnachricht', instr: I('ফোনের মেসেজ শোনো।', 'Listen to the phone message.'),
          audio: [{ s: 'Frau Klein', t: 'Hallo Sabine, hier ist Petra. Unser Yogakurs am Mittwoch fällt aus, die Lehrerin ist krank. Wir machen den Kurs nächste Woche am Donnerstag um 18 Uhr. Tschüss!' }],
          questions: [q('Wann ist der neue Termin?', ['Mittwoch', 'Donnerstag 18 Uhr', 'Donnerstag 8 Uhr'], 1, '"nächste Woche am Donnerstag um 18 Uhr"।', 'Thursday 6 pm next week.')] },
      ] },
      { id: 'lesen', name: 'Lesen', minutes: 30, parts: [
        { title: 'Teil 1 · Informationen suchen', instr: I('তথ্যগুলো পড়ে সঠিক উত্তর খুঁজে বের করো।', 'Read and find the information.'),
          text: 'Volkshochschule Koblenz – Kurse im Herbst\n• Deutsch B1 Intensiv: Mo–Fr 9–12 Uhr, ab 2. Oktober, 280 €\n• Bewerbungstraining: Samstag, 14. Oktober, 10–16 Uhr, 25 €\n• Yoga für Anfänger: Dienstag 18.30 Uhr, 10 Termine, 70 €\n• Fahrrad selbst reparieren: Sonntag 11 Uhr, kostenlos, Anmeldung nötig',
          questions: [
            q('Sie möchten lernen, wie man eine Bewerbung schreibt. Wann gehen Sie?', ['Am 2. Oktober', 'Am 14. Oktober', 'Jeden Dienstag'], 1, 'Bewerbungstraining = 14. Oktober।', 'Bewerbungstraining on 14 October.'),
            q('Welcher Kurs kostet nichts?', ['Yoga', 'Fahrrad reparieren', 'Deutsch B1'], 1, '"kostenlos" = বিনামূল্যে।', '"kostenlos" = free.'),
          ] },
        { title: 'Teil 2 · Brief', instr: I('চিঠিটা পড়ে উত্তর দাও।', 'Read the letter and answer.'),
          text: 'Liebe Nachbarn,\nam Samstag, 20. Mai, feiern wir unser Hoffest! Ab 15 Uhr gibt es Kaffee und Kuchen im Hof, um 18 Uhr grillen wir. Bitte bringen Sie einen Salat oder ein Getränk mit. Für Kinder gibt es Spiele. Wenn es regnet, feiern wir im Keller.\nIhre Hausgemeinschaft',
          questions: [
            q('Um 18 Uhr gibt es …', ['Kaffee und Kuchen', 'Grillen', 'Spiele für Kinder'], 1, '"um 18 Uhr grillen wir"।', '"um 18 Uhr grillen wir".'),
            q('Bei Regen fällt das Fest aus.', RF, 1, 'বৃষ্টি হলে Keller-এ (বেসমেন্টে) হবে।', 'If it rains, it moves to the basement.'),
          ] },
        { title: 'Teil 3 · Anzeigen', instr: I('কোন বিজ্ঞাপন মানানসই?', 'Which ad fits?'),
          text: 'A) 2-Zimmer-Wohnung, 55 m², Balkon, 620 € warm, ab sofort.\nB) WG-Zimmer für Studentin, 14 m², 350 €.\nC) Haus mit Garten für Familie, 4 Zimmer, 1.400 €.',
          questions: [q('Familie Hossain (2 Kinder) sucht etwas mit Garten.', ['A', 'B', 'C'], 2, 'বাগানসহ পরিবারের জন্য বাড়ি = C।', 'House with garden = C.')] },
      ] },
      { id: 'schreiben', name: 'Schreiben', minutes: 20, parts: [
        { title: 'Teil 1 · Formular', instr: I('ফর্মের মতো নিজের তথ্য লেখো (নাম, ঠিকানা, জন্মতারিখ, কোর্স)।', 'Fill in your details like a form (name, address, birth date, course).'),
          task: 'Anmeldung Sprachkurs – Name, Vorname / Straße, Hausnummer / PLZ, Wohnort / Geburtsdatum / Kurs (z. B. Deutsch B1 Intensiv) / Zahlung: bar oder Überweisung?',
          model: 'Name, Vorname: Rahman, Amin\nStraße, Hausnummer: Löhrstraße 25\nPLZ, Wohnort: 56068 Koblenz\nGeburtsdatum: 12.03.1995\nKurs: Deutsch B1 Intensiv\nZahlung: Überweisung' },
        { title: 'Teil 2 · Kurze Mitteilung', instr: I('ছোট ইমেইল লেখো (চারটা পয়েন্ট)।', 'Write a short email (four points).'),
          check: 'telc', task: 'Sie können am Hoffest Ihrer Nachbarn nicht teilnehmen. Schreiben Sie: Dank – Grund – Glückwunsch/gute Wünsche – Vorschlag für ein Treffen.',
          model: 'Liebe Nachbarn,\nvielen Dank für die Einladung zum Hoffest! Leider kann ich am Samstag nicht kommen, denn ich arbeite bis 22 Uhr. Ich wünsche Ihnen viel Spaß und gutes Wetter! Vielleicht können wir bald zusammen einen Kaffee trinken?\nViele Grüße\nAmin Rahman (2. Stock)' },
      ] },
      { id: 'sprechen', name: 'Sprechen', minutes: 15, parts: [
        { title: 'Teil 1 · Kontaktaufnahme', instr: I('নিজের পরিচয় দাও আর পার্টনারকে প্রশ্ন করো।', 'Introduce yourself and ask your partner questions.'),
          task: 'Name? – Woher? – Wohnort? – Familie? – Beruf? – Sprachen? – Hobbys?',
          model: 'Ich heiße Amin Rahman. Ich komme aus Bangladesch und wohne jetzt in Koblenz. Ich bin verheiratet, aber wir haben noch keine Kinder. Ich arbeite in einem Lager. Ich spreche Bengalisch, Englisch und ein bisschen Deutsch. Mein Hobby ist Kochen. Und du? Woher kommst du?' },
        { title: 'Teil 2 · Über den Alltag sprechen', instr: I('বিষয় নিয়ে প্রশ্ন করো ও উত্তর দাও।', 'Ask and answer about the topic.'),
          task: 'Thema: Einkaufen – Wo? Wann? Was? Mit wem? Online?',
          model: 'Ich kaufe meistens am Samstag im Supermarkt ein, weil ich unter der Woche arbeite. Ich kaufe Reis, Gemüse und Hähnchen. Oft gehe ich mit meiner Frau. Kleidung kaufe ich manchmal online, das ist praktisch.' },
        { title: 'Teil 3 · Etwas aushandeln', instr: I('পার্টনারের সাথে একসাথে পরিকল্পনা করো।', 'Plan something together with your partner.'),
          task: 'Sie möchten zusammen einen Ausflug an den Rhein machen. Besprechen Sie: Wann? Wie fahren Sie? Was nehmen Sie mit? Was machen Sie dort?',
          model: 'A: Wollen wir am Sonntag an den Rhein fahren?\nB: Gute Idee! Fahren wir mit dem Fahrrad?\nA: Das ist zu weit für mich. Lieber mit dem Zug.\nB: Okay. Ich bringe Brötchen und Obst mit.\nA: Und ich nehme Getränke mit. Wir können am Ufer spazieren gehen und ein Picknick machen.\nB: Super, dann treffen wir uns um zehn am Bahnhof.' },
      ] },
    ],
  },
];
