// B1 mock exams following the Goethe-Zertifikat B1 and telc Deutsch B1 (Zertifikat Deutsch) structure.
const q = (q, options, answer, bn, en) => ({ q, options, answer, explain: { bn, en } });
const RF = ['Richtig', 'Falsch'];
const JN = ['Ja', 'Nein'];
const I = (bn, en) => ({ bn, en });

export default [
  {
    id: 'b1-goethe-1', provider: 'goethe', de: 'Goethe-Zertifikat B1 · Kurztest',
    sections: [
      { id: 'lesen', name: 'Lesen', minutes: 65, parts: [
        { title: 'Teil 1 · Blog', instr: I('ব্লগটা পড়ো। বাক্যগুলো ঠিক না ভুল?', 'Read the blog. True or false?'),
          text: 'Liebe Leserinnen und Leser, letzten Monat habe ich etwas gemacht, wovon ich schon lange geträumt habe: Ich bin mit dem Fahrrad von Köln nach Basel gefahren – immer am Rhein entlang. Insgesamt waren es fast 500 Kilometer in acht Tagen. Übernachtet habe ich meistens auf Campingplätzen, nur zweimal in einer Jugendherberge, weil es so stark geregnet hat. Das Schönste waren die vielen Menschen, die ich unterwegs getroffen habe. In Koblenz hat mich sogar eine Familie zum Abendessen eingeladen! Nächstes Jahr möchte ich die Donau entlangfahren.',
          questions: [
            q('Der Autor ist in acht Tagen nach Basel gefahren.', RF, 0, '"fast 500 Kilometer in acht Tagen"।', 'Stated.'),
            q('Er hat jede Nacht auf einem Campingplatz geschlafen.', RF, 1, 'দুই রাত Jugendherberge-এ।', 'Twice in a youth hostel.'),
            q('In Koblenz hat er bei einer Familie gegessen.', RF, 0, 'নিমন্ত্রণ পেয়েছিল।', 'He was invited to dinner.'),
          ] },
        { title: 'Teil 2 · Zeitungsartikel', instr: I('লেখাটা পড়ে সঠিক উত্তর বেছে নাও।', 'Read the article and choose the answer.'),
          text: 'Mehr Jobs für Menschen über 50\nLange hatten ältere Arbeitnehmer in Deutschland schlechte Chancen auf dem Arbeitsmarkt. Das ändert sich gerade: Weil Fachkräfte fehlen, stellen viele Unternehmen wieder gezielt Menschen über 50 ein. „Ältere Mitarbeiter haben viel Erfahrung und sind oft sehr zuverlässig", sagt Personalchefin Monika Brandt. Ihre Firma bietet sogar spezielle Computerkurse für neue Mitarbeiter über 50 an. Kritiker meinen allerdings, dass die Gehälter für ältere Bewerber oft niedriger sind als früher.',
          questions: [
            q('Warum stellen Firmen wieder ältere Menschen ein?', ['Weil sie billiger sind', 'Weil Fachkräfte fehlen', 'Weil der Staat Geld zahlt'], 1, '"Weil Fachkräfte fehlen"।', 'Because of a skills shortage.'),
            q('Was bietet die Firma von Frau Brandt an?', ['Computerkurse', 'Höhere Gehälter', 'Kürzere Arbeitszeiten'], 0, 'বিশেষ কম্পিউটার কোর্স।', 'Special computer courses.'),
            q('Was kritisieren manche?', ['Die Kurse sind zu teuer.', 'Ältere bekommen oft weniger Geld.', 'Es gibt zu wenige Stellen.'], 1, 'শেষ বাক্য।', 'Last sentence.'),
          ] },
        { title: 'Teil 3 · Anzeigen zuordnen', instr: I('কোন বিজ্ঞাপন কার জন্য? (মানানসই না থাকলে "0")', 'Which ad fits whom? ("0" if none)'),
          text: 'a) Abendkurs „Buchhaltung für Einsteiger", dienstags 18–21 Uhr, IHK Koblenz\nb) Babysitter-Börse: Studentinnen betreuen Ihre Kinder – auch am Wochenende\nc) Sprachtandem: Deutsch gegen Arabisch, Türkisch, Bengali … – kostenlos, Treffpunkt Stadtbibliothek\nd) Fahrschule Mobil: Führerschein in 4 Wochen, Unterricht auch auf Englisch\ne) Repair-Café: Jeden 1. Samstag im Monat reparieren wir Ihre Elektrogeräte gratis',
          questions: [
            q('Rana möchte ihr Deutsch verbessern und hat wenig Geld.', ['a', 'c', 'e'], 1, 'Sprachtandem, kostenlos।', 'Free language tandem.'),
            q('Herr Kim möchte Autofahren lernen, spricht aber noch wenig Deutsch.', ['b', 'd', '0'], 1, 'ইংরেজিতে ক্লাস।', 'Lessons in English.'),
            q('Familie Weber sucht jemanden, der am Sonntag auf die Kinder aufpasst.', ['b', 'e', '0'], 0, 'Babysitter, Wochenende।', 'Babysitters at weekends.'),
            q('Petra sucht einen Yogakurs am Morgen.', ['a', 'c', '0'], 2, 'কোনো বিজ্ঞাপনে যোগা নেই।', 'No yoga ad.'),
          ] },
        { title: 'Teil 4 · Meinungen', instr: I('কে নিষেধাজ্ঞার পক্ষে (Ja), কে বিপক্ষে (Nein)?', 'Is the person in favour (Ja) or against (Nein)?'),
          text: 'Thema: Sollte man Autos in der Innenstadt verbieten?\nLukas: Die Luft in der Stadt wäre viel besser. Mit Bus und Rad kommt man überall hin.\nSevim: Ich wohne außerhalb und muss täglich einkaufen. Ohne Auto geht das nicht.\nHerr Ott: Als Ladenbesitzer habe ich Angst, dass meine Kunden wegbleiben.\nNora: Ich finde, die Straßen gehören den Menschen, nicht den Autos!',
          questions: [
            q('Lukas', JN, 0, 'পক্ষে: বাতাস ভালো হবে।', 'In favour.'),
            q('Sevim', JN, 1, 'বিপক্ষে: গাড়ি ছাড়া চলে না।', 'Against.'),
            q('Herr Ott', JN, 1, 'বিপক্ষে: গ্রাহক কমবে।', 'Against.'),
            q('Nora', JN, 0, 'পক্ষে।', 'In favour.'),
          ] },
        { title: 'Teil 5 · Regeln / Hausordnung', instr: I('নিয়মগুলো পড়ে উত্তর দাও।', 'Read the rules and answer.'),
          text: 'Benutzungsordnung Fitnessstudio „Aktiv": Das Studio ist täglich von 6 bis 23 Uhr geöffnet. Bitte bringen Sie immer ein Handtuch mit. Saubere Sportschuhe sind Pflicht. Die Kurse sind im Mitgliedsbeitrag enthalten, für Kurse mit wenigen Plätzen (z. B. Spinning) ist eine Anmeldung an der Theke nötig. Der Mitgliedsausweis ist nicht übertragbar. Für verlorene Wertsachen übernehmen wir keine Haftung.',
          questions: [
            q('Für einen Spinningkurs muss man …', ['extra bezahlen', 'sich an der Theke anmelden', 'nichts tun'], 1, 'কম আসনের কোর্সে Anmeldung।', 'Register at the desk.'),
            q('Man darf seinen Ausweis einem Freund geben.', RF, 1, '"nicht übertragbar"।', 'Not transferable.'),
          ] },
      ] },
      { id: 'hoeren', name: 'Hören', minutes: 40, parts: [
        { title: 'Teil 1 · Kurze Texte', instr: I('ছোট টেক্সট শোনো (দুইবার)।', 'Listen to short texts (twice).'),
          audio: [{ s: 'Ansage', t: 'Hier ist die Mailbox von Dr. Krämer. Unsere Praxis bleibt wegen einer Fortbildung bis einschließlich Mittwoch geschlossen. In dringenden Fällen wenden Sie sich bitte an die Praxis Dr. Sommer in der Bahnhofstraße.' },
                  { s: 'Verkehr', t: 'Und nun die Verkehrsmeldungen: Auf der A 61 zwischen Koblenz und Bingen gibt es nach einem Unfall zehn Kilometer Stau. Bitte nutzen Sie die Umleitung über die B 9.' }],
          questions: [
            q('Die Praxis Dr. Krämer ist am Donnerstag wieder geöffnet.', RF, 0, 'বুধবার পর্যন্ত বন্ধ।', 'Closed until Wednesday inclusive.'),
            q('Was sollen Autofahrer auf der A 61 tun?', ['Langsamer fahren', 'Über die B 9 fahren', 'Auf der Autobahn warten'], 1, 'Umleitung über die B 9।', 'Take the B 9 detour.'),
          ] },
        { title: 'Teil 2 · Führung', instr: I('শহর ভ্রমণের গাইডের কথা শোনো।', 'Listen to the city tour guide.'),
          audio: [{ s: 'Führerin', t: 'Herzlich willkommen am Deutschen Eck in Koblenz! Hier fließt die Mosel in den Rhein. Das große Denkmal, das Sie sehen, zeigt Kaiser Wilhelm den Ersten. Es wurde im Zweiten Weltkrieg zerstört und erst 1993 wieder aufgebaut. Gleich fahren wir mit der Seilbahn hinauf zur Festung Ehrenbreitstein. Die Fahrt dauert etwa zehn Minuten. Oben haben Sie eine Stunde Zeit, dann treffen wir uns am Eingang des Museums.' }],
          questions: [
            q('Wann wurde das Denkmal wieder aufgebaut?', ['1945', '1993', '2003'], 1, '"erst 1993"।', '1993.'),
            q('Wie kommt die Gruppe zur Festung?', ['Zu Fuß', 'Mit dem Schiff', 'Mit der Seilbahn'], 2, 'Seilbahn = ক্যাবল কার।', 'Cable car.'),
            q('Wo trifft sich die Gruppe später?', ['Am Deutschen Eck', 'Am Museumseingang', 'An der Seilbahn'], 1, 'শেষ বাক্য।', 'Last sentence.'),
          ] },
        { title: 'Teil 3 · Gespräch', instr: I('দুই বন্ধুর কথা শোনো। ঠিক না ভুল?', 'Listen to two friends. True or false?'),
          audio: [{ s: 'Mira', t: 'Hey Tobias, wie war dein erster Tag in der neuen Firma?' }, { s: 'Tobias', t: 'Ganz gut, aber anstrengend. Ich musste schon um sieben anfangen, und die Kollegen haben mir so viel erklärt.' }, { s: 'Mira', t: 'Und dein Chef?' }, { s: 'Tobias', t: 'Der ist sehr nett. Er hat gesagt, dass ich nach der Probezeit auch zwei Tage pro Woche von zu Hause arbeiten darf.' }],
          questions: [
            q('Tobias fand den ersten Tag anstrengend.', RF, 0, '"anstrengend"।', 'Stated.'),
            q('Tobias darf sofort im Homeoffice arbeiten.', RF, 1, 'Probezeit-এর পরে।', 'Only after probation.'),
          ] },
        { title: 'Teil 4 · Diskussion', instr: I('রেডিও আলোচনা শোনো। কে কী বলেছে?', 'Listen to the radio discussion. Who said what?'),
          audio: [{ s: 'Moderator', t: 'Thema heute: Sollten Schulen Hausaufgaben abschaffen? Frau Klein, Sie sind Lehrerin.' }, { s: 'Frau Klein', t: 'Ich finde Hausaufgaben wichtig, weil die Kinder das Gelernte wiederholen müssen. Aber sie sollten nicht länger als dreißig Minuten dauern.' }, { s: 'Herr Yilmaz', t: 'Als Vater sehe ich das anders. Meine Kinder sind bis vier in der Schule. Danach brauchen sie Freizeit, Sport und Zeit mit der Familie.' }],
          questions: [
            q('Wer meint, Hausaufgaben sollten kurz sein?', ['Frau Klein', 'Herr Yilmaz', 'Der Moderator'], 0, 'সর্বোচ্চ ৩০ মিনিট।', 'Max 30 minutes.'),
            q('Wer ist gegen Hausaufgaben?', ['Frau Klein', 'Herr Yilmaz'], 1, 'বাচ্চাদের অবসর দরকার।', 'Children need free time.'),
          ] },
      ] },
      { id: 'schreiben', name: 'Schreiben', minutes: 60, parts: [
        { title: 'Teil 1 · E-Mail an einen Freund (ca. 80 Wörter)', instr: I('তিনটা পয়েন্ট সহ ইমেইল লেখো।', 'Write an email covering three points.'),
          check: 'email', task: 'Sie haben letztes Wochenende an einem Kochkurs teilgenommen. Schreiben Sie Ihrer Freundin Lea:\n– Beschreiben Sie: Was haben Sie gekocht?\n– Begründen Sie: Warum hat es Ihnen (nicht) gefallen?\n– Machen Sie einen Vorschlag für ein gemeinsames Kochen.',
          model: 'Liebe Lea,\nstell dir vor, letztes Wochenende habe ich einen italienischen Kochkurs gemacht! Wir haben zuerst frische Nudeln gemacht und danach eine Tomatensoße und ein Tiramisu gekocht. Der Kurs hat mir sehr gut gefallen, weil der Koch alles langsam erklärt hat und die Gruppe sehr nett war. Außerdem war das Essen am Ende wirklich lecker! Hast du Lust, nächsten Samstag zusammen bei mir zu kochen? Dann zeige ich dir, wie man Nudeln selbst macht.\nLiebe Grüße\nAmin' },
        { title: 'Teil 2 · Meinung im Forum (ca. 80 Wörter)', instr: I('ফোরামে নিজের মত লেখো।', 'Write your opinion in a forum.'),
          check: 'opinion', task: 'Thema der Sendung: „Sollte das Studium in Deutschland für alle kostenlos bleiben?" Im Gästebuch steht: „Wer studiert, verdient später mehr – also soll er auch zahlen." Schreiben Sie Ihre Meinung.',
          model: 'Ich bin der Meinung, dass das Studium kostenlos bleiben sollte. Natürlich verdienen viele Akademiker später mehr Geld, aber sie zahlen dann auch mehr Steuern. Wenn das Studium Geld kostet, können Kinder aus armen Familien oft nicht studieren. Das finde ich ungerecht. In meinem Heimatland sind private Universitäten sehr teuer, deshalb studieren dort vor allem Kinder reicher Eltern. Bildung sollte für alle offen sein.' },
        { title: 'Teil 3 · Formelle Nachricht (ca. 40 Wörter)', instr: I('ছোট formal বার্তা লেখো।', 'Write a short formal message.'),
          check: 'formal', task: 'Sie können am Elternabend in der Schule Ihres Sohnes nicht teilnehmen. Schreiben Sie an die Klassenlehrerin Frau Berger: Entschuldigung, Grund, Bitte um Informationen.',
          model: 'Sehr geehrte Frau Berger,\nleider kann ich am Dienstag nicht zum Elternabend kommen, weil ich bis 20 Uhr arbeiten muss. Könnten Sie mir bitte die wichtigsten Informationen per E-Mail schicken? Vielen Dank im Voraus.\nMit freundlichen Grüßen\nAmin Rahman' },
      ] },
      { id: 'sprechen', name: 'Sprechen', minutes: 15, parts: [
        { title: 'Teil 1 · Gemeinsam etwas planen', instr: I('পার্টনারের সাথে পরিকল্পনা করো।', 'Plan with your partner.'),
          task: 'Ihre Deutschlehrerin hat Geburtstag. Planen Sie eine Überraschung: Wann? Wo? Geschenk? Wer bringt was mit?',
          model: 'A: Frau Müller hat am Freitag Geburtstag. Wollen wir eine Überraschung planen?\nB: Ja, gern! Wie wäre es, wenn wir vor dem Unterricht den Raum schmücken?\nA: Gute Idee. Ich kann Luftballons mitbringen. Was schenken wir ihr?\nB: Sie liest doch gern. Vielleicht einen Buchgutschein?\nA: Perfekt. Jeder gibt fünf Euro. Und wer backt einen Kuchen?\nB: Das mache ich. Dann treffen wir uns am Freitag um Viertel vor neun.' },
        { title: 'Teil 2 · Präsentation', instr: I('৩–৪ মিনিটের প্রেজেন্টেশন।', '3–4 minute presentation.'),
          task: 'Thema: „Allein oder in der Gruppe reisen?" – Persönliche Erfahrung · Situation im Heimatland · Vor- und Nachteile · Ihre Meinung',
          model: 'Mein Thema ist „Allein oder in der Gruppe reisen?". Ich bin schon allein und in Gruppen gereist. Allein war ich zum Beispiel in Prag – ich konnte alles selbst entscheiden. In Bangladesch reisen die meisten Menschen mit der Familie oder mit Freunden, allein reisen ist eher selten. Ein Vorteil der Gruppenreise ist, dass man nie allein ist und Kosten teilen kann. Ein Nachteil ist, dass man Kompromisse machen muss. Ich persönlich reise am liebsten mit ein oder zwei guten Freunden. Vielen Dank fürs Zuhören!' },
        { title: 'Teil 3 · Über das Thema sprechen', instr: I('পার্টনারের প্রেজেন্টেশন নিয়ে প্রশ্ন করো/উত্তর দাও।', 'Ask/answer questions about the presentation.'),
          task: 'Stellen Sie Ihrem Partner eine Frage zu seiner Präsentation und beantworten Sie seine Frage.',
          model: 'Frage: Du hast gesagt, dass du am liebsten mit Freunden reist. Was machst du, wenn ihr euch nicht einigen könnt?\nAntwort: Gute Frage! Dann machen wir für ein paar Stunden getrennt Programm und treffen uns am Abend wieder zum Essen.' },
      ] },
    ],
  },
  {
    id: 'b1-telc-1', provider: 'telc', de: 'telc Deutsch B1 · Kurztest',
    sections: [
      { id: 'lesen', name: 'Leseverstehen + Sprachbausteine', minutes: 90, parts: [
        { title: 'Leseverstehen Teil 1 · Überschriften', instr: I('কোন শিরোনাম কোন টেক্সটের?', 'Which headline fits the text?'),
          text: 'Text 1: Ab Montag fahren die Busse der Linie 8 wieder nach normalem Fahrplan. Die Bauarbeiten in der Hauptstraße sind beendet.\nText 2: Die Stadt sucht freiwillige Helfer, die einmal pro Woche mit Kindern aus Flüchtlingsfamilien Hausaufgaben machen.',
          questions: [
            q('Überschrift für Text 1:', ['Neue Buslinie eröffnet', 'Linie 8 fährt wieder normal', 'Hauptstraße gesperrt'], 1, 'নির্মাণকাজ শেষ, বাস স্বাভাবিক।', 'Back to normal timetable.'),
            q('Überschrift für Text 2:', ['Hausaufgabenhilfe: Ehrenamtliche gesucht', 'Neue Schule für Flüchtlinge', 'Stadt bezahlt Nachhilfe'], 0, 'স্বেচ্ছাসেবক খোঁজা হচ্ছে।', 'Volunteers wanted.'),
          ] },
        { title: 'Leseverstehen Teil 2 · Detailverständnis', instr: I('লেখাটা পড়ে সঠিক উত্তর বেছে নাও।', 'Read and choose the correct answer.'),
          text: 'Immer mehr Supermärkte verkaufen Lebensmittel, deren Haltbarkeitsdatum bald abläuft, zu günstigen Preisen. Andere spenden sie an die Tafel. Trotzdem werden in Deutschland jedes Jahr rund elf Millionen Tonnen Lebensmittel weggeworfen – der größte Teil davon in privaten Haushalten. Experten raten, nur das zu kaufen, was man wirklich braucht, und Reste kreativ zu verwerten.',
          questions: [
            q('Wo werden die meisten Lebensmittel weggeworfen?', ['In Supermärkten', 'In privaten Haushalten', 'In Restaurants'], 1, '"der größte Teil davon in privaten Haushalten"।', 'Private households.'),
            q('Was raten Experten?', ['Mehr im Supermarkt kaufen', 'Gezielt einkaufen und Reste nutzen', 'Nur Bio kaufen'], 1, 'শেষ বাক্য।', 'Last sentence.'),
          ] },
        { title: 'Leseverstehen Teil 3 · Anzeigen', instr: I('কোন বিজ্ঞাপন মানানসই?', 'Which ad fits?'),
          text: 'A) Nachhilfe in Deutsch und Englisch, 15 €/Std., auch online\nB) Gebrauchte Waschmaschine, 2 Jahre alt, 120 €, Selbstabholung\nC) Umzugshelfer mit Transporter, Wochenende möglich, faire Preise',
          questions: [q('Sie ziehen am Samstag um und brauchen Hilfe.', ['A', 'B', 'C'], 2, 'Umzugshelfer = C।', 'Moving help = C.')] },
        { group: 'Sprachbausteine', title: 'Sprachbausteine Teil 1 · Grammatik', instr: I('চিঠির ফাঁকা জায়গায় সঠিক শব্দ বসাও।', 'Fill the gaps in the letter.'),
          text: 'Liebe Anna,\nvielen Dank für deine Einladung! Ich freue mich sehr (1) ___ deine Hochzeit. Leider weiß ich noch nicht, (2) ___ ich am Freitag frei bekomme. Ich frage morgen meinen Chef, (3) ___ ich dir dann sofort Bescheid geben kann.',
          questions: [
            q('(1)', ['über', 'auf', 'für'], 1, 'ভবিষ্যতের অপেক্ষা → sich freuen auf।', 'Looking forward → auf.'),
            q('(2)', ['ob', 'dass', 'wenn'], 0, 'জানি না কিনা → ob।', 'Whether → ob.'),
            q('(3)', ['deshalb', 'damit', 'weil'], 1, 'উদ্দেশ্য, ভিন্ন বাক্যাংশ → damit।', 'Purpose → damit.'),
          ] },
        { group: 'Sprachbausteine', title: 'Sprachbausteine Teil 2 · Wortschatz', instr: I('প্রতিটা ফাঁকে তালিকা থেকে সঠিক শব্দ।', 'Choose the right word for each gap.'),
          text: 'Sehr geehrte Damen und Herren,\nich interessiere mich für die (1) ___ als Verkäuferin, die Sie in der Zeitung ausgeschrieben haben. Ich habe bereits drei Jahre (2) ___ im Einzelhandel.',
          questions: [
            q('(1)', ['Stelle', 'Kündigung', 'Abteilung'], 0, 'চাকরির পদ = Stelle।', 'Job position = Stelle.'),
            q('(2)', ['Erfahrung', 'Erlebnis', 'Erholung'], 0, 'অভিজ্ঞতা = Erfahrung।', 'Experience = Erfahrung.'),
          ] },
      ] },
      { id: 'hoeren', name: 'Hörverstehen', minutes: 30, parts: [
        { title: 'Teil 1 · Globalverstehen', instr: I('ছোট টেক্সট শুনে মূল কথা বোঝো।', 'Understand the main idea.'),
          audio: [{ s: 'Sprecherin', t: 'Ich habe jahrelang in einem Büro gearbeitet. Letztes Jahr habe ich gekündigt und mein eigenes Café eröffnet. Ich verdiene weniger, aber ich bin viel glücklicher.' }],
          questions: [q('Die Sprecherin ist mit ihrer Entscheidung zufrieden.', RF, 0, '"viel glücklicher"।', '"viel glücklicher".')] },
        { title: 'Teil 2 · Detailverstehen', instr: I('রেডিও সাক্ষাৎকারের খুঁটিনাটি।', 'Radio interview details.'),
          audio: [{ s: 'Reporter', t: 'Herr Lang, Sie leiten das Projekt „Grüne Dächer". Worum geht es?' }, { s: 'Herr Lang', t: 'Wir bepflanzen die Dächer von Schulen mit Gras und Blumen. Das kühlt die Gebäude im Sommer und ist gut für Bienen. Bisher haben wir zwölf Schulen geschafft, bis Ende des Jahres sollen es zwanzig sein.' }],
          questions: [
            q('Wie viele Schulen haben schon grüne Dächer?', ['12', '20', '2'], 0, 'এখন পর্যন্ত ১২টা।', '12 so far.'),
            q('Grüne Dächer machen Gebäude im Sommer wärmer.', RF, 1, 'ঠান্ডা রাখে (kühlt)।', 'They cool the building.'),
          ] },
        { title: 'Teil 3 · Selektives Verstehen', instr: I('ঘোষণা থেকে নির্দিষ্ট তথ্য খোঁজো।', 'Pick out specific information.'),
          audio: [{ s: 'Ansage', t: 'Information für alle Teilnehmer des Integrationskurses: Der Unterricht am Freitag findet nicht in Raum 204, sondern in Raum 310 statt.' }],
          questions: [q('In welchem Raum ist der Kurs am Freitag?', ['204', '310', '301'], 1, 'Raum 310।', 'Room 310.')] },
      ] },
      { id: 'schreiben', name: 'Schriftlicher Ausdruck', minutes: 30, parts: [
        { title: 'Brief (4 Leitpunkte)', instr: I('চারটা পয়েন্টসহ চিঠি লেখো। telc-এ চিঠির ধরন (ব্যক্তিগত/অফিসিয়াল) বেছে নেওয়া যায়।', 'Write a letter covering four points.'),
          check: 'telc', task: 'Sie haben in einer Anzeige gelesen, dass eine Sprachschule Deutschkurse am Wochenende anbietet. Schreiben Sie an die Sprachschule:\n– Grund für Ihr Schreiben\n– Ihre Deutschkenntnisse\n– Fragen zu Kurszeiten und Preis\n– Prüfungsvorbereitung',
          model: 'Sehr geehrte Damen und Herren,\nich habe Ihre Anzeige in der Rhein-Zeitung gelesen und interessiere mich für einen Deutschkurs am Wochenende, weil ich unter der Woche arbeite.\nIch lerne seit zwei Jahren Deutsch und habe im letzten Jahr die A2-Prüfung bestanden. Jetzt möchte ich mein Deutsch auf B1-Niveau verbessern.\nKönnten Sie mir bitte mitteilen, wann der nächste Kurs beginnt und wie viel er kostet? Außerdem würde ich gern wissen, ob man im Kurs auch auf die telc-B1-Prüfung vorbereitet wird.\nIch freue mich auf Ihre Antwort.\nMit freundlichen Grüßen\nAmin Rahman' },
      ] },
      { id: 'sprechen', name: 'Mündlicher Ausdruck', minutes: 15, parts: [
        { title: 'Teil 1 · Kontaktaufnahme', instr: I('পার্টনারের সাথে পরিচিত হও।', 'Get to know your partner.'),
          task: 'Sprechen Sie über: Name, Herkunft, Wohnort, Familie, Arbeit/Ausbildung, Sprachen, Hobbys, Pläne.',
          model: 'Hallo, ich heiße Amin. Ich komme aus Bangladesch und lebe seit drei Jahren in Koblenz. Ich arbeite im Moment in einem Lager, aber im Herbst möchte ich eine Ausbildung als Elektriker beginnen. In meiner Freizeit spiele ich Cricket. Und du? Was machst du beruflich?' },
        { title: 'Teil 2 · Gespräch über ein Thema', instr: I('ছোট লেখার বিষয় নিয়ে আলোচনা।', 'Discuss the topic of a short text.'),
          task: 'Thema: „Immer mehr Menschen kaufen online ein." Berichten Sie und sprechen Sie über Ihre Erfahrungen und Meinung.',
          model: 'In meinem Text geht es darum, dass immer mehr Menschen online einkaufen, weil es bequem ist. Ich kaufe Kleidung und Elektronik auch oft online, aber Lebensmittel kaufe ich lieber im Supermarkt. Ein Problem ist, dass kleine Geschäfte in der Stadt deshalb schließen müssen. Wie siehst du das?' },
        { title: 'Teil 3 · Gemeinsam etwas planen', instr: I('একসাথে কিছু পরিকল্পনা করো।', 'Plan something together.'),
          task: 'Sie wollen zusammen mit Ihrem Partner ein Fest für Ihren Deutschkurs organisieren. Planen Sie: Ort, Datum, Essen und Getränke, Musik, Kosten.',
          model: 'A: Wo sollen wir feiern? Ich schlage den Kursraum vor.\nB: Gute Idee, das kostet nichts. Wann? Am letzten Kurstag?\nA: Ja, am 28. Juni. Jeder bringt etwas zu essen aus seinem Land mit.\nB: Super! Ich kümmere mich um die Musik.\nA: Und Getränke kaufen wir zusammen, jeder zahlt drei Euro.\nB: Einverstanden.' },
      ] },
    ],
  },
];
