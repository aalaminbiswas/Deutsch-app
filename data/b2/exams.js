// B2 mock exams following the Goethe-Zertifikat B2 and telc Deutsch B2 structure.
const q = (q, options, answer, bn, en) => ({ q, options, answer, explain: { bn, en } });
const RF = ['Richtig', 'Falsch'];
const I = (bn, en) => ({ bn, en });

export default [
  {
    id: 'b2-goethe-1', provider: 'goethe', de: 'Goethe-Zertifikat B2 · Modelltest 1',
    sections: [
      { id: 'lesen', name: 'Lesen', minutes: 65, parts: [
        { title: 'Teil 1 · Meinungen zuordnen', instr: I('চারজনের মতামত পড়ো। কোন বক্তব্য কার?', 'Read four opinions. Who says what?'),
          text: 'Thema: Sollten Supermärkte sonntags öffnen dürfen?\nA) Merve, Verkäuferin: Ich arbeite schon samstags bis 22 Uhr. Der Sonntag ist der einzige Tag, an dem ich Zeit für meine Kinder habe.\nB) Thomas, Pendler: Unter der Woche schaffe ich es oft nicht vor Ladenschluss. Ein paar Stunden am Sonntag wären eine echte Erleichterung.\nC) Pfarrer Klein: Ein gemeinsamer Ruhetag hält eine Gesellschaft zusammen. Nicht alles darf sich dem Konsum unterordnen.\nD) Lena, Studentin: Ich würde sonntags gern jobben – die Zuschläge sind gut. Aber nur freiwillig, niemand sollte gezwungen werden.',
          questions: [
            q('Wer betont die Bedeutung des Sonntags für das gesellschaftliche Miteinander?', ['A', 'C', 'D'], 1, 'Pfarrer Klein: "hält eine Gesellschaft zusammen"।', 'C: holds society together.'),
            q('Wer hätte persönlich einen finanziellen Vorteil?', ['B', 'C', 'D'], 2, 'Lena: "die Zuschläge sind gut"।', 'D: good bonuses.'),
            q('Wer hat Probleme, rechtzeitig einzukaufen?', ['A', 'B', 'D'], 1, 'Thomas: Ladenschluss-এর আগে পারেন না।', 'B can\'t make it before closing.'),
            q('Wer fürchtet weniger Zeit mit der Familie?', ['A', 'C', 'D'], 0, 'Merve: বাচ্চাদের জন্য একমাত্র দিন।', 'A: only day with her kids.'),
          ] },
        { title: 'Teil 2 · Zeitungsartikel', instr: I('প্রবন্ধটা পড়ে সঠিক উত্তর বেছে নাও।', 'Read the article and choose the answer.'),
          text: 'Die stille Revolution der Lastenräder\nNoch vor zehn Jahren galten Lastenräder als Spielzeug für Öko-Enthusiasten. Heute prägen sie das Stadtbild: Eltern transportieren ihre Kinder, Handwerker ihr Werkzeug, Paketdienste ihre Sendungen. Allein 2023 wurden in Deutschland über 200.000 Lastenräder verkauft, mehr als die Hälfte davon mit Elektromotor.\nDen Durchbruch verdanken die Räder vor allem kommunalen Förderprogrammen, die bis zu einem Drittel des Kaufpreises übernehmen. Für Logistikunternehmen rechnen sie sich ohnehin: In dicht bebauten Vierteln sind sie schneller als Transporter, weil sie nicht im Stau stehen und keinen Parkplatz suchen müssen.\nProbleme bereitet allerdings die Infrastruktur. Viele Radwege sind zu schmal, Abstellplätze fehlen. Verkehrsplaner fordern deshalb, Parkplätze für Autos in Stellflächen für Lastenräder umzuwandeln – ein Vorschlag, der in vielen Stadträten für heftige Debatten sorgt.',
          questions: [
            q('Früher wurden Lastenräder …', ['vor allem von Firmen genutzt', 'nicht ernst genommen', 'staatlich verboten'], 1, '"galten als Spielzeug" = গুরুত্ব পেত না।', 'Seen as a toy.'),
            q('Was war entscheidend für den Erfolg?', ['Niedrigere Produktionskosten', 'Finanzielle Förderung durch Städte', 'Werbung im Fernsehen'], 1, '"kommunalen Förderprogrammen"।', 'Municipal subsidies.'),
            q('Warum lohnen sich Lastenräder für Paketdienste?', ['Sie sind in der Stadt schneller.', 'Sie transportieren mehr als Transporter.', 'Die Fahrer verdienen weniger.'], 0, 'যানজট ও পার্কিং সমস্যা নেই।', 'No traffic jams, no parking search.'),
            q('Der Vorschlag der Verkehrsplaner ist unumstritten.', RF, 1, '"heftige Debatten"।', 'It causes heated debates.'),
          ] },
        { title: 'Teil 3 · Lückentext (Textzusammenhang)', instr: I('সঠিক বাক্যটা ফাঁকা জায়গায় বসাও।', 'Choose the sentence that fits the gap.'),
          text: 'Immer mehr Menschen leihen sich Dinge, statt sie zu kaufen. (1) ___ In sogenannten „Leihläden" kann man gegen eine kleine Gebühr Bohrmaschinen, Zelte oder Nähmaschinen ausleihen. (2) ___ Eine Bohrmaschine wird im Durchschnitt nämlich nur 13 Minuten in ihrem ganzen Leben benutzt.',
          questions: [
            q('Lücke (1):', ['Der Trend nennt sich „Sharing Economy".', 'Kaufen ist heute billiger als je zuvor.', 'Deshalb schließen viele Läden.'], 0, 'পরের বাক্য ধারণাটা ব্যাখ্যা করছে।', 'Introduces the concept explained next.'),
            q('Lücke (2):', ['Das ist leider sehr teuer.', 'Das spart Geld und Ressourcen.', 'Die Geräte sind oft kaputt.'], 1, 'পরের বাক্যের "nämlich" কারণ দেখায় → সম্পদ বাঁচানো।', '"nämlich" explains the saving.'),
          ] },
        { title: 'Teil 4 · Sprachgebrauch (Übung)', instr: I('ঠিক শব্দটা বেছে নাও।', 'Choose the correct word.'),
          text: 'Aus einem Bericht: ___(1) der hohen Kosten entschied sich die Stadt für das Projekt. Die Bürger, ___(2) Meinung vorher eingeholt worden war, reagierten positiv. Der Bau soll bis Ende 2027 abgeschlossen ___(3).',
          questions: [
            q('(1)', ['Trotz', 'Wegen', 'Während'], 0, 'খরচ বেশি হওয়া সত্ত্বেও → Trotz + Genitiv।', 'Despite → trotz + Gen.'),
            q('(2)', ['deren', 'denen', 'die'], 0, 'Bürger (Plural) এর মতামত → Genitiv-Relativpronomen deren।', 'Genitive relative pronoun plural: deren.'),
            q('(3)', ['werden', 'sein', 'haben'], 1, 'Zustandspassiv: abgeschlossen sein।', 'State passive: abgeschlossen sein.'),
          ] },
        { title: 'Teil 5 · Hausordnung / Regeln', instr: I('নিয়মগুলো পড়ে ঠিক উত্তর বেছে নাও।', 'Read the rules and choose.'),
          text: 'Nutzungsordnung Coworking-Space „Werkbank"\n§1 Die Räume sind für Mitglieder rund um die Uhr zugänglich; Gäste nur werktags 8–18 Uhr in Begleitung eines Mitglieds.\n§2 Telefonate sind ausschließlich in den Telefonkabinen gestattet.\n§3 Besprechungsräume müssen mindestens 24 Stunden im Voraus gebucht werden. Bei Nichterscheinen wird eine Gebühr von 15 € fällig.\n§4 Die Kündigung der Mitgliedschaft ist mit einer Frist von einem Monat zum Monatsende möglich.',
          questions: [
            q('Ein Gast darf am Samstag allein in den Coworking-Space.', RF, 1, 'অতিথি শুধু কর্মদিবসে, সদস্যের সাথে।', 'Guests only weekdays, accompanied.'),
            q('Wo darf man telefonieren?', ['Überall', 'Nur in den Telefonkabinen', 'Nur in Besprechungsräumen'], 1, '§2।', '§2.'),
            q('Wer einen gebuchten Raum nicht nutzt, …', ['muss 15 € zahlen', 'verliert die Mitgliedschaft', 'bekommt eine Warnung'], 0, '§3।', '§3.'),
          ] },
      ] },
      { id: 'hoeren', name: 'Hören', minutes: 40, parts: [
        { title: 'Teil 1 · Kurze Texte', instr: I('শোনো ও উত্তর দাও।', 'Listen and answer.'),
          audio: [{ s: 'Ansage', t: 'Liebe Fahrgäste, aufgrund einer Signalstörung fällt der RE 5 nach Koblenz heute aus. Bitte nutzen Sie den Ersatzbus ab Gleis 1, Bahnhofsvorplatz. Die Fahrzeit verlängert sich um etwa 25 Minuten.' }],
          questions: [
            q('Warum fällt der Zug aus?', ['Wegen eines Streiks', 'Wegen einer Signalstörung', 'Wegen Bauarbeiten'], 1, '"Signalstörung"।', 'Signal failure.'),
            q('Wo fährt der Ersatzbus ab?', ['Am Busbahnhof', 'Am Bahnhofsvorplatz', 'An Gleis 5'], 1, '"Bahnhofsvorplatz" = স্টেশনের সামনের চত্বর।', 'In front of the station.'),
          ] },
        { title: 'Teil 2 · Interview', instr: I('সাক্ষাৎকার শোনো।', 'Listen to the interview.'),
          audio: [{ s: 'Moderator', t: 'Frau Dr. Yilmaz, Sie erforschen, wie Mehrsprachigkeit das Gehirn beeinflusst. Was haben Sie herausgefunden?' }, { s: 'Dr. Yilmaz', t: 'Mehrsprachige Menschen wechseln im Alltag ständig zwischen Sprachen. Das trainiert die sogenannten exekutiven Funktionen – also die Fähigkeit, sich zu konzentrieren und Unwichtiges auszublenden.' }, { s: 'Moderator', t: 'Heißt das, Mehrsprachige sind intelligenter?' }, { s: 'Dr. Yilmaz', t: 'Nein, das wäre ein Missverständnis. Es geht um bestimmte Fähigkeiten, nicht um Intelligenz insgesamt. Interessant ist aber, dass Demenz bei Mehrsprachigen im Durchschnitt vier bis fünf Jahre später auftritt.' }, { s: 'Moderator', t: 'Lohnt es sich also, im Erwachsenenalter noch eine Sprache zu lernen?' }, { s: 'Dr. Yilmaz', t: 'Unbedingt. Das Gehirn bleibt ein Leben lang lernfähig – es braucht nur etwas mehr Geduld.' }],
          questions: [
            q('Mehrsprachigkeit trainiert laut Dr. Yilmaz …', ['das Gedächtnis für Zahlen', 'die Konzentrationsfähigkeit', 'die Kreativität'], 1, 'exekutive Funktionen = মনোযোগ ধরে রাখা।', 'Concentration (executive functions).'),
            q('Mehrsprachige Menschen sind generell intelligenter.', RF, 1, '"das wäre ein Missverständnis"।', 'That\'s a misconception.'),
            q('Bei Mehrsprachigen tritt Demenz …', ['häufiger auf', 'später auf', 'nie auf'], 1, '৪–৫ বছর পরে।', '4–5 years later.'),
            q('Was sagt sie über Erwachsene?', ['Sie können keine Sprachen mehr lernen.', 'Sie brauchen mehr Geduld.', 'Sie lernen schneller als Kinder.'], 1, '"etwas mehr Geduld"।', 'A bit more patience.'),
          ] },
        { title: 'Teil 3 · Gespräch', instr: I('কথোপকথন শোনো। কে কী বলে?', 'Listen. Who says what?'),
          audio: [{ s: 'Jana', t: 'Hast du schon gehört? Die Firma will ab nächstem Jahr nur noch an drei Tagen Präsenz im Büro.' }, { s: 'Malik', t: 'Ja, und ehrlich gesagt finde ich das gut. Ich spare mir zwei Stunden Pendeln am Tag.' }, { s: 'Jana', t: 'Für dich vielleicht. Aber ich wohne in einer kleinen Wohnung mit zwei Kindern, da kann ich mich zu Hause kaum konzentrieren.' }, { s: 'Malik', t: 'Verstehe. Vielleicht könnte die Firma dir einen Platz in einem Coworking-Space bezahlen?' }, { s: 'Jana', t: 'Das wäre eine Idee. Ich spreche nächste Woche mit dem Betriebsrat.' }],
          questions: [
            q('Malik findet die neue Regelung positiv.', RF, 0, 'যাতায়াতের সময় বাঁচে।', 'He saves commuting time.'),
            q('Warum ist Jana skeptisch?', ['Sie hat keinen Computer.', 'Sie kann zu Hause schlecht arbeiten.', 'Sie wohnt sehr nah am Büro.'], 1, 'ছোট বাসা, দুই বাচ্চা।', 'Small flat, two children.'),
            q('Was will Jana tun?', ['Kündigen', 'Mit dem Betriebsrat sprechen', 'Umziehen'], 1, '"spreche … mit dem Betriebsrat"।', 'Talk to the works council.'),
          ] },
        { title: 'Teil 4 · Vortrag', instr: I('বক্তৃতা শোনো।', 'Listen to the talk.'),
          audio: [{ s: 'Referentin', t: 'Guten Tag. Mein Thema heute ist Lebensmittelverschwendung. In Deutschland landen pro Kopf und Jahr rund 78 Kilogramm Lebensmittel im Müll – und zwar nicht in erster Linie im Handel, sondern in privaten Haushalten. Ein Grund ist das Mindesthaltbarkeitsdatum: Viele verwechseln es mit einem Verfallsdatum. Dabei sind die meisten Produkte auch danach noch genießbar. Mein Rat: Erst schauen, riechen, probieren – und dann entscheiden.' }],
          questions: [
            q('Wo wird am meisten verschwendet?', ['Im Handel', 'In Restaurants', 'In privaten Haushalten'], 2, 'বাসাবাড়িতে সবচেয়ে বেশি।', 'Private households.'),
            q('Produkte nach dem Mindesthaltbarkeitsdatum sind meistens ungenießbar.', RF, 1, '"auch danach noch genießbar"।', 'Usually still edible.'),
          ] },
      ] },
      { id: 'schreiben', name: 'Schreiben', minutes: 75, parts: [
        { title: 'Teil 1 · Forumsbeitrag (ca. 150 Wörter, 50 Min.)', instr: I('চারটা পয়েন্ট সহ ফোরামে মতামত লেখো।', 'Write a forum post covering four points.'),
          check: 'opinion', task: 'Thema im Online-Forum: „Sollten Smartphones an Schulen komplett verboten werden?"\n– Äußern Sie Ihre Meinung.\n– Nennen Sie Gründe dafür.\n– Nennen Sie andere Formen der Mediennutzung in der Schule und ihre Vorteile.\n– Nennen Sie Argumente gegen ein Verbot.',
          model: 'Meiner Meinung nach sollten Smartphones während des Unterrichts verboten sein, aber nicht auf dem ganzen Schulgelände.\n\nDafür spricht vor allem, dass Handys stark ablenken. Wer ständig Nachrichten liest, kann sich nicht auf den Unterricht konzentrieren. Hinzu kommt, dass Cybermobbing oft in Pausen über soziale Netzwerke stattfindet.\n\nAndererseits kann man digitale Medien sinnvoll einsetzen, etwa Tablets für Recherchen oder Lern-Apps für Vokabeln. Diese Geräte werden von der Schule kontrolliert und bieten trotzdem die Vorteile der Digitalisierung.\n\nGegen ein komplettes Verbot spricht, dass Schüler den verantwortungsvollen Umgang mit dem Smartphone lernen müssen – und das geht nicht, wenn man es einfach verbietet. Außerdem möchten Eltern ihre Kinder im Notfall erreichen können.\n\nDaher plädiere ich für klare Regeln statt eines Totalverbots.' },
        { title: 'Teil 2 · Formelle Nachricht (ca. 100 Wörter, 25 Min.)', instr: I('অফিসিয়াল বার্তা লেখো।', 'Write a formal message.'),
          check: 'formal', task: 'Sie haben sich für einen Abendkurs an der Volkshochschule angemeldet, können aber wegen eines neuen Schichtplans nicht mehr teilnehmen. Schreiben Sie an die Kursleiterin Frau Peters: Entschuldigung, Grund, Bitte um Wechsel in einen anderen Kurs oder Rückerstattung.',
          model: 'Sehr geehrte Frau Peters,\n\nleider muss ich Ihnen mitteilen, dass ich ab nächster Woche nicht mehr am Abendkurs „Deutsch B2" teilnehmen kann. Dafür bitte ich um Entschuldigung.\n\nMein Arbeitgeber hat einen neuen Schichtplan eingeführt, sodass ich nun dienstags und donnerstags bis 21 Uhr arbeiten muss.\n\nWäre es möglich, in einen Vormittags- oder Wochenendkurs zu wechseln? Falls das nicht geht, würde ich Sie bitten, mir die restliche Kursgebühr zu erstatten.\n\nFür Ihr Verständnis bedanke ich mich im Voraus.\n\nMit freundlichen Grüßen\nAmin Rahman' },
      ] },
      { id: 'sprechen', name: 'Sprechen', minutes: 15, parts: [
        { title: 'Teil 1 · Vortrag halten (ca. 4 Min.)', instr: I('একটা বিষয়ে বক্তৃতা দাও।', 'Give a talk on a topic.'),
          task: 'Thema: „Wohnen in der Stadt oder auf dem Land?" – Möglichkeiten beschreiben, eine genauer erläutern (Vor- und Nachteile), bewerten, Meinung begründen.',
          model: 'In meinem Vortrag geht es darum, wo man besser wohnt: in der Stadt oder auf dem Land. Es gibt verschiedene Möglichkeiten, zum Beispiel in der Innenstadt, im Vorort oder in einem Dorf. Ich möchte näher auf das Leben auf dem Land eingehen. Ein Vorteil ist, dass die Mieten günstiger sind und man mehr Natur und Ruhe hat. Ein Nachteil ist jedoch die schlechte Infrastruktur: Busse fahren selten, und Ärzte oder Geschäfte sind weit weg. Wenn ich die Möglichkeiten vergleiche, finde ich den Vorort am besten, weil man dort ruhig wohnt und trotzdem schnell in der Stadt ist. Zusammenfassend lässt sich sagen, dass es von der Lebensphase abhängt. Vielen Dank.' },
        { title: 'Teil 2 · Diskussion (ca. 5 Min.)', instr: I('পার্টনারের সাথে আলোচনা করো।', 'Discuss with your partner.'),
          task: 'Diskutieren Sie: „Sollte jeder junge Mensch ein Jahr im Ausland verbringen?"',
          model: 'A: Ich finde, ein Auslandsjahr sollte für alle möglich sein. Man lernt eine Sprache und wird selbstständiger.\nB: Das sehe ich etwas anders. Nicht alle Familien können sich das leisten.\nA: Da ist etwas dran. Aber es gibt Stipendien, zum Beispiel Erasmus.\nB: Das stimmt, allerdings bekommen die nicht alle. Außerdem haben manche junge Leute Verpflichtungen zu Hause.\nA: Ein Kompromiss könnte sein, dass Schulen kürzere Austauschprogramme anbieten.\nB: Damit wäre ich einverstanden. Wir sind uns also einig: Auslandserfahrung ist wertvoll, darf aber keine Pflicht sein.' },
      ] },
    ],
  },
  {
    id: 'b2-telc-1', provider: 'telc', de: 'telc Deutsch B2 · Modelltest 1',
    sections: [
      { id: 'lesen', name: 'Leseverstehen + Sprachbausteine', minutes: 90, parts: [
        { title: 'Leseverstehen Teil 1 · Überschriften', instr: I('কোন শিরোনাম কোন টেক্সটের?', 'Which headline fits?'),
          text: 'Text 1: Ab sofort können Bürgerinnen und Bürger ihren Personalausweis online beantragen. Nur zur Abholung muss man noch persönlich ins Bürgeramt.\nText 2: Eine neue Studie zeigt, dass Kinder, die regelmäßig vorgelesen bekommen, später deutlich bessere Leistungen in der Schule erzielen.',
          questions: [
            q('Überschrift für Text 1:', ['Bürgeramt schließt endgültig', 'Ausweis jetzt digital beantragen', 'Neue Gebühren für Ausweise'], 1, 'অনলাইনে আবেদন।', 'Apply online.'),
            q('Überschrift für Text 2:', ['Vorlesen fördert den Schulerfolg', 'Kinder lesen zu wenig', 'Bibliotheken bauen ab'], 0, 'পড়ে শোনানো → স্কুলে ভালো ফল।', 'Reading aloud → better school results.'),
          ] },
        { title: 'Leseverstehen Teil 2 · Detailverständnis', instr: I('লেখাটা পড়ে উত্তর দাও।', 'Read and answer.'),
          text: 'Der Pflegeberuf steckt in der Krise: Bis 2035 könnten in Deutschland rund 500.000 Pflegekräfte fehlen. Zwar wurden die Gehälter in den letzten Jahren angehoben, doch viele Beschäftigte klagen weiterhin über Personalmangel, Überstunden und fehlende Wertschätzung. Rund ein Drittel denkt darüber nach, den Beruf zu verlassen. Fachleute sehen die Lösung nicht allein in höheren Löhnen, sondern vor allem in verlässlichen Dienstplänen und weniger Bürokratie.',
          questions: [
            q('Was ist mit den Gehältern passiert?', ['Sie sind gesunken.', 'Sie wurden erhöht.', 'Sie blieben gleich.'], 1, '"angehoben" = বাড়ানো হয়েছে।', 'They were raised.'),
            q('Fachleute meinen, höhere Löhne allein lösen das Problem.', RF, 1, '"nicht allein in höheren Löhnen"।', 'Not wages alone.'),
            q('Welche Lösung nennen Fachleute?', ['Verlässliche Dienstpläne', 'Mehr Überstunden', 'Kürzere Ausbildung'], 0, 'নির্ভরযোগ্য শিফট-পরিকল্পনা।', 'Reliable rosters.'),
          ] },
        { group: 'Sprachbausteine', title: 'Sprachbausteine Teil 1', instr: I('ফাঁকা জায়গায় ঠিক শব্দ বসাও।', 'Fill the gap with the right word.'),
          text: 'Sehr geehrte Damen und Herren,\nich beziehe mich ___(1) Ihre Anzeige vom 12. Mai. ___(2) ich seit fünf Jahren als Elektroniker arbeite, verfüge ich über umfangreiche Erfahrung. Über eine Einladung zu einem Gespräch ___(3) ich mich sehr freuen.',
          questions: [
            q('(1)', ['auf', 'an', 'für'], 0, 'sich beziehen auf + Akk.', 'sich beziehen auf.'),
            q('(2)', ['Obwohl', 'Da', 'Damit'], 1, 'কারণ বোঝাতে Da।', 'Da = since (reason).'),
            q('(3)', ['werde', 'würde', 'wäre'], 1, 'ভদ্রতা: würde mich freuen।', 'Polite: würde.'),
          ] },
        { group: 'Sprachbausteine', title: 'Sprachbausteine Teil 2', instr: I('ঠিক শব্দ বেছে নাও।', 'Choose the right word.'),
          text: 'Je früher man mit dem Sparen beginnt, ___(1) mehr profitiert man vom Zinseszins. ___(2) vieler Warnungen sparen junge Menschen jedoch oft zu wenig.',
          questions: [
            q('(1)', ['desto', 'als', 'so'], 0, 'je … desto।', 'je … desto.'),
            q('(2)', ['Wegen', 'Trotz', 'Statt'], 1, 'সতর্কতা সত্ত্বেও → Trotz।', 'Despite → trotz.'),
          ] },
      ] },
      { id: 'hoeren', name: 'Hörverstehen', minutes: 20, parts: [
        { title: 'Teil 1 · Globalverstehen', instr: I('শোনো: বক্তা কী বলতে চান?', 'Listen: what is the main point?'),
          audio: [{ s: 'Sprecher', t: 'Ich habe jahrelang jeden Tag eine Stunde mit dem Auto zur Arbeit gebraucht. Seit ich mit dem E-Bike fahre, bin ich zwar nur zehn Minuten schneller, aber ich komme entspannt an und brauche kein Fitnessstudio mehr.' }],
          questions: [
            q('Was ist für den Sprecher der wichtigste Vorteil?', ['Er spart viel Zeit.', 'Er fühlt sich besser und bewegt sich.', 'Er spart Geld für Benzin.'], 1, 'আরামে পৌঁছান, জিম লাগে না।', 'Relaxed and active.'),
          ] },
        { title: 'Teil 2 · Detailverstehen', instr: I('রেডিও সাক্ষাৎকার শোনো।', 'Listen to the radio interview.'),
          audio: [{ s: 'Reporterin', t: 'Herr Nowak, Ihr Start-up repariert Smartphones zu Hause bei den Kunden. Wie funktioniert das?' }, { s: 'Herr Nowak', t: 'Man bucht online einen Termin, und innerhalb von 24 Stunden kommt ein Techniker vorbei. Die meisten Reparaturen, etwa ein neues Display, dauern nur 30 Minuten.' }, { s: 'Reporterin', t: 'Und wenn etwas nicht klappt?' }, { s: 'Herr Nowak', t: 'Dann zahlt der Kunde nichts. Auf jede Reparatur geben wir außerdem zwölf Monate Garantie.' }],
          questions: [
            q('Wie schnell kommt ein Techniker?', ['Innerhalb von 24 Stunden', 'Nach einer Woche', 'Sofort'], 0, '"innerhalb von 24 Stunden"।', 'Within 24 hours.'),
            q('Wenn die Reparatur misslingt, muss der Kunde die Hälfte zahlen.', RF, 1, '"zahlt der Kunde nichts"।', 'The customer pays nothing.'),
            q('Wie lange gilt die Garantie?', ['6 Monate', '12 Monate', '24 Monate'], 1, '১২ মাস।', '12 months.'),
          ] },
      ] },
      { id: 'schreiben', name: 'Schriftlicher Ausdruck', minutes: 30, parts: [
        { title: 'Aufgabe A · Beschwerde', instr: I('অন্তত ৪টা পয়েন্ট নিয়ে অভিযোগের চিঠি লেখো।', 'Write a complaint covering at least 4 points.'),
          check: 'complaint', task: 'Sie haben eine Sprachreise nach Berlin gebucht. Vieles entsprach nicht der Beschreibung im Katalog (Unterkunft, Kursgröße, Ausflüge). Schreiben Sie an den Reiseveranstalter:\n– Grund für Ihr Schreiben\n– Was nicht in Ordnung war\n– Wie Sie sich gefühlt haben\n– Was Sie erwarten\n– Frist für eine Antwort',
          model: 'Sehr geehrte Damen und Herren,\n\nvom 1. bis 14. August habe ich an Ihrer Sprachreise „Deutsch intensiv in Berlin" teilgenommen. Leider muss ich mich über mehrere Punkte beschweren.\n\nIm Katalog war ein Einzelzimmer in Zentrumsnähe versprochen. Tatsächlich musste ich mir ein Zimmer am Stadtrand mit einer anderen Person teilen. Außerdem saßen im Kurs 22 statt der angekündigten maximal 12 Teilnehmer, sodass kaum Zeit zum Sprechen blieb. Zwei der drei Ausflüge fielen ohne Begründung aus.\n\nIch war sehr enttäuscht, da ich für diese Reise lange gespart hatte.\n\nIch erwarte daher eine Erstattung von mindestens 40 % des Reisepreises. Bitte teilen Sie mir bis zum 15. September mit, wie Sie die Angelegenheit regeln möchten.\n\nMit freundlichen Grüßen\nAmin Rahman' },
      ] },
      { id: 'sprechen', name: 'Mündlicher Ausdruck', minutes: 15, parts: [
        { title: 'Teil 1 · Präsentation', instr: I('একটা বিষয়ে ছোট উপস্থাপনা।', 'Short presentation.'),
          task: 'Präsentieren Sie kurz einen Artikel zum Thema „Immer mehr Menschen arbeiten nach der Rente weiter" und sagen Sie Ihre Meinung.',
          model: 'Mein Artikel beschäftigt sich damit, dass immer mehr Rentnerinnen und Rentner weiterarbeiten. Laut dem Text tun das manche aus finanziellen Gründen, andere, weil sie aktiv bleiben möchten. Ich finde es gut, wenn ältere Menschen freiwillig arbeiten und ihre Erfahrung weitergeben. Problematisch ist es aber, wenn die Rente nicht zum Leben reicht. In meinem Heimatland Bangladesch arbeiten viele ältere Menschen, weil es kaum Renten gibt.' },
        { title: 'Teil 2 · Diskussion', instr: I('পার্টনারের সাথে আলোচনা।', 'Discuss with your partner.'),
          task: 'Diskutieren Sie: „Sollte der öffentliche Nahverkehr kostenlos sein?"',
          model: 'A: Ich bin dafür. Dann würden mehr Menschen das Auto stehen lassen.\nB: Das mag sein, aber wer soll das bezahlen? Die Steuern müssten steigen.\nA: Dafür sparen wir Kosten für Umweltschäden und Straßen.\nB: Ich bezweifle, dass das reicht. Vielleicht wäre ein günstiges Monatsticket ein guter Kompromiss.\nA: Einverstanden – so wie das Deutschlandticket.' },
        { title: 'Teil 3 · Problemlösung', instr: I('একসাথে সমাধান খোঁজো।', 'Solve a problem together.'),
          task: 'Ein Kollege verlässt nach 20 Jahren die Firma. Planen Sie gemeinsam die Abschiedsfeier: Ort, Zeit, Geschenk, Rede, Budget.',
          model: 'A: Ich schlage vor, wir feiern in der Kantine, das kostet nichts.\nB: Gute Idee. Am besten am Freitag nach der Arbeit, um 16 Uhr.\nA: Was schenken wir ihm? Er wandert gern.\nB: Wie wäre es mit einem Gutschein für ein Wochenende im Schwarzwald?\nA: Super. Jeder gibt 15 Euro. Wer hält die Rede?\nB: Die Chefin, und ich sage ein paar persönliche Worte.\nA: Also halten wir fest: Freitag, 16 Uhr, Kantine, Gutschein, Rede von der Chefin.' },
      ] },
    ],
  },
];
