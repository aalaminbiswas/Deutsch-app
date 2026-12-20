// B2 reading texts.
const q = (q, options, answer, bn, en) => ({ q, options, answer, explain: bn ? { bn, en } : undefined });
const RF = ['Richtig', 'Falsch'];

export default [
  { id: 'b2-r-viertagewoche', de: 'Die Vier-Tage-Woche', title: { bn: 'চার দিনের কর্মসপ্তাহ (প্রতিবেদন)', en: 'The four-day week (report)' },
    text: 'Weniger arbeiten bei gleichem Lohn – was nach einem Traum klingt, wurde 2024 in Deutschland in einem Pilotprojekt getestet. Rund 45 Unternehmen aus unterschiedlichen Branchen nahmen teil; ihre Beschäftigten arbeiteten ein halbes Jahr lang nur vier Tage pro Woche.\n\nDie Ergebnisse fielen überwiegend positiv aus. Die meisten Teilnehmenden berichteten, sie seien weniger gestresst und schliefen besser. Zugleich sank die Zahl der Krankheitstage. Bemerkenswert ist, dass die Produktivität in vielen Betrieben nicht zurückging: Besprechungen wurden gekürzt, Abläufe digitalisiert und unnötige Aufgaben gestrichen.\n\nKritiker geben jedoch zu bedenken, dass sich das Modell nicht auf alle Bereiche übertragen lasse. In Krankenhäusern, Pflegeheimen oder im Einzelhandel müsse die Arbeit schließlich trotzdem erledigt werden – und dafür fehle schon heute Personal. Arbeitgeberverbände warnen zudem vor steigenden Kosten.\n\nOb sich die Vier-Tage-Woche durchsetzt, bleibt offen. Sicher ist nur: Die Frage, wie viel Arbeit ein gutes Leben verträgt, wird die Gesellschaft weiter beschäftigen.',
    questions: [
      q('Im Pilotprojekt bekamen die Beschäftigten weniger Lohn.', RF, 1, '"bei gleichem Lohn" = একই বেতনে।', '"bei gleichem Lohn".'),
      q('Was geschah mit den Krankheitstagen?', ['Sie stiegen.', 'Sie sanken.', 'Sie blieben gleich.'], 1, '"sank die Zahl der Krankheitstage"।', 'They decreased.'),
      q('Warum blieb die Produktivität oft gleich?', ['Weil die Beschäftigten länger arbeiteten', 'Weil Abläufe effizienter wurden', 'Weil neue Mitarbeiter eingestellt wurden'], 1, 'মিটিং ছোট, ডিজিটাল প্রক্রিয়া, অপ্রয়োজনীয় কাজ বাদ।', 'Shorter meetings, digital processes.'),
      q('Kritiker meinen, das Modell passe nicht für …', ['Büros', 'Pflege und Einzelhandel', 'Banken'], 1, 'হাসপাতাল, নার্সিং, খুচরা ব্যবসায় কর্মীর অভাব।', 'Care, retail – staff shortage.'),
      q('Der Text kommt zu einem eindeutigen Ergebnis, dass sich das Modell durchsetzen wird.', RF, 1, '"bleibt offen" = অনিশ্চিত।', '"bleibt offen" – undecided.'),
    ] },
  { id: 'b2-r-ki-schule', de: 'KI im Klassenzimmer – Fluch oder Segen?', title: { bn: 'ক্লাসরুমে কৃত্রিম বুদ্ধিমত্তা (মতামত)', en: 'AI in the classroom (opinions)' },
    text: 'Leserbriefe zum Artikel „Schüler schreiben Hausaufgaben mit KI"\n\nKatrin M., Lehrerin: Ein Verbot halte ich für sinnlos. Die Schüler nutzen KI ohnehin. Unsere Aufgabe ist es, ihnen beizubringen, die Antworten kritisch zu prüfen. Dafür brauchen wir aber Fortbildungen – und die fehlen bisher fast völlig.\n\nJonas, 17: Ehrlich gesagt nutze ich KI vor allem, um mir schwierige Themen erklären zu lassen. Das funktioniert oft besser als im Unterricht, weil ich so lange nachfragen kann, bis ich es verstehe.\n\nDr. Peter H., Bildungsforscher: Wer Texte nur noch generieren lässt, lernt nicht mehr, selbst zu formulieren und zu argumentieren. Ich plädiere dafür, dass wichtige Leistungen wieder stärker mündlich oder in der Schule geprüft werden.\n\nSabine R., Mutter: Mich beunruhigt, dass nicht alle Familien Zugang zu guten Programmen haben. Kostenpflichtige KI-Werkzeuge könnten die soziale Ungleichheit verstärken.',
    questions: [
      q('Katrin M. ist für ein KI-Verbot an Schulen.', RF, 1, '"Ein Verbot halte ich für sinnlos"।', 'She thinks a ban is pointless.'),
      q('Was fehlt laut Katrin M.?', ['Computer', 'Fortbildungen für Lehrkräfte', 'Interesse der Schüler'], 1, '"Fortbildungen … fehlen"।', 'Teacher training.'),
      q('Wofür nutzt Jonas KI hauptsächlich?', ['Um Hausaufgaben abzuschreiben', 'Um sich Themen erklären zu lassen', 'Zum Spielen'], 1, '"schwierige Themen erklären zu lassen"।', 'To get explanations.'),
      q('Dr. H. schlägt vor, …', ['mehr mündliche Prüfungen zu machen', 'KI im Unterricht zu fördern', 'Hausaufgaben zu verdoppeln'], 0, '"mündlich oder in der Schule geprüft"।', 'More oral/in-class exams.'),
      q('Sabine R. befürchtet mehr soziale Ungleichheit.', RF, 0, 'টাকা দিয়ে কেনা টুল → বৈষম্য।', 'Paid tools could increase inequality.'),
    ] },
  { id: 'b2-r-urban-gardening', de: 'Gemüse vom Dach', title: { bn: 'ছাদে সবজি চাষ (ফিচার)', en: 'Vegetables from the roof (feature)' },
    text: 'Zwischen Bürotürmen und Hauptverkehrsstraßen wachsen Tomaten, Kürbisse und Kräuter: Auf dem Dach eines ehemaligen Parkhauses in Frankfurt hat ein Verein einen Gemeinschaftsgarten angelegt. Jeder, der mitmachen möchte, kann ein Beet pachten – für symbolische zehn Euro im Jahr.\n\n„Anfangs haben uns viele belächelt", erzählt Gründerin Leyla Demir. „Heute stehen über 200 Menschen auf der Warteliste." Für sie geht es um mehr als frisches Gemüse. Der Garten sei ein Ort der Begegnung, an dem Menschen unterschiedlicher Herkunft ins Gespräch kämen. Rentner zeigen Studierenden, wie man Saatgut gewinnt; geflüchtete Familien bringen Pflanzen aus ihrer Heimat mit.\n\nAuch Stadtplaner sind inzwischen interessiert. Begrünte Dächer speichern Regenwasser, kühlen die Umgebung an heißen Tagen und bieten Insekten Lebensraum. Die Stadt prüft deshalb, ob weitere Flachdächer öffentlicher Gebäude genutzt werden können.',
    questions: [
      q('Der Garten befindet sich auf einem …', ['Bürohochhaus', 'früheren Parkhaus', 'Bahnhof'], 1, '"ehemaligen Parkhauses"।', 'A former car park.'),
      q('Ein Beet kostet im Jahr sehr viel Geld.', RF, 1, 'বছরে মাত্র ১০ ইউরো (symbolisch)।', 'Only €10 – symbolic.'),
      q('Für Leyla Demir ist der Garten vor allem auch …', ['eine Geldquelle', 'ein Treffpunkt für verschiedene Menschen', 'ein Forschungsprojekt'], 1, '"Ort der Begegnung"।', 'A place to meet.'),
      q('Welchen Vorteil haben begrünte Dächer laut Text NICHT?', ['Sie speichern Regenwasser.', 'Sie senken die Mieten.', 'Sie kühlen die Umgebung.'], 1, 'ভাড়া কমানোর কথা লেখায় নেই।', 'Lower rents are not mentioned.'),
    ] },
  { id: 'b2-r-homeoffice-recht', de: 'Ratgeber: Homeoffice im Ausland?', title: { bn: 'পরামর্শ: বিদেশ থেকে হোমঅফিস?', en: 'Guide: working remotely abroad?' },
    text: 'Immer mehr Beschäftigte träumen davon, einige Wochen vom Strand oder von der Familie im Heimatland aus zu arbeiten. Doch Vorsicht: Ein Recht darauf gibt es in Deutschland nicht. Wer im Ausland arbeiten möchte, braucht grundsätzlich die Zustimmung des Arbeitgebers.\n\nHinzu kommen rechtliche Fragen. Wer länger als 183 Tage im Jahr in einem anderen Land arbeitet, muss dort unter Umständen Steuern zahlen. Auch die Sozialversicherung kann betroffen sein. Außerhalb der EU ist die Lage oft noch komplizierter, weil teilweise ein Arbeitsvisum nötig ist.\n\nExperten raten daher, eine schriftliche Vereinbarung mit dem Arbeitgeber zu treffen, in der Dauer, Erreichbarkeit und Datenschutz geregelt sind. Viele Unternehmen erlauben inzwischen bis zu 20 Arbeitstage pro Jahr im EU-Ausland – Tendenz steigend.',
    questions: [
      q('Arbeitnehmer haben in Deutschland ein Recht auf Homeoffice im Ausland.', RF, 1, '"Ein Recht darauf gibt es … nicht"।', 'There is no such right.'),
      q('Ab wann können Steuern im anderen Land fällig werden?', ['Ab 20 Tagen', 'Ab mehr als 183 Tagen', 'Sofort'], 1, '১৮৩ দিনের বেশি।', 'More than 183 days.'),
      q('Was empfehlen Experten?', ['Einfach losfahren', 'Eine schriftliche Vereinbarung', 'Den Job wechseln'], 1, 'লিখিত চুক্তি।', 'A written agreement.'),
      q('Viele Firmen erlauben bis zu 20 Arbeitstage im EU-Ausland.', RF, 0, 'শেষ বাক্য।', 'Last sentence.'),
    ] },
];
