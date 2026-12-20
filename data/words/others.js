// Nouns and adjectives for the daily word trainer.
// Noun: N(Singular with article, Plural, en, bn, level, [examples], [word family])
// Adjective: A(word, comparative, superlative, en, bn, level, [examples], [family])
// Example: [Deutsch, বাংলা, English]
const N = (de, pl, en, bn, lvl, ex, fam) => ({ t: 'n', id: de, de, pl, en, bn, lvl, ex, fam });
const A = (de, comp, sup, en, bn, lvl, ex, fam) => ({ t: 'a', id: de, de, comp, sup, en, bn, lvl, ex, fam });

export const NOUNS = [
  N('der Termin', 'die Termine', 'appointment', 'অ্যাপয়েন্টমেন্ট', 'a2', [
    ['Ich habe morgen einen Termin beim Arzt.', 'কাল আমার ডাক্তারের অ্যাপয়েন্টমেন্ট আছে।', 'I have a doctor\'s appointment tomorrow.'],
    ['Können wir den Termin verschieben?', 'আমরা কি অ্যাপয়েন্টমেন্টটা পেছাতে পারি?', 'Can we postpone the appointment?'],
  ], ['der Arzttermin', 'terminieren', 'der Terminkalender']),
  N('die Wohnung', 'die Wohnungen', 'flat, apartment', 'ফ্ল্যাট', 'a2', [
    ['Unsere Wohnung hat drei Zimmer.', 'আমাদের ফ্ল্যাটে তিনটা রুম।', 'Our flat has three rooms.'],
    ['Wir suchen eine günstige Wohnung.', 'আমরা একটা সস্তা ফ্ল্যাট খুঁজছি।', 'We are looking for an affordable flat.'],
  ], ['wohnen', 'der Wohnort', 'die Mietwohnung']),
  N('die Arbeit', 'die Arbeiten', 'work, job', 'কাজ', 'a2', [
    ['Nach der Arbeit gehe ich einkaufen.', 'কাজের পরে আমি বাজারে যাই।', 'After work I go shopping.'],
    ['Die Arbeit macht mir Spaß.', 'কাজটা আমার ভালো লাগে।', 'I enjoy the work.'],
  ], ['arbeiten', 'arbeitslos', 'die Hausarbeit']),
  N('der Bahnhof', 'die Bahnhöfe', 'train station', 'রেলস্টেশন', 'a2', [
    ['Wir treffen uns am Bahnhof.', 'আমরা স্টেশনে দেখা করব।', 'We\'ll meet at the station.'],
    ['Wie komme ich zum Hauptbahnhof?', 'প্রধান স্টেশনে কীভাবে যাব?', 'How do I get to the main station?'],
  ], ['die Bahn', 'der Hauptbahnhof', 'der Bahnsteig']),
  N('die Erfahrung', 'die Erfahrungen', 'experience', 'অভিজ্ঞতা', 'b1', [
    ['Ich habe drei Jahre Erfahrung als Koch.', 'রাঁধুনি হিসেবে আমার তিন বছরের অভিজ্ঞতা আছে।', 'I have three years of experience as a cook.'],
    ['Das war eine gute Erfahrung.', 'এটা একটা ভালো অভিজ্ঞতা ছিল।', 'That was a good experience.'],
  ], ['erfahren', 'erfahren (Adj.)', 'die Berufserfahrung']),
  N('das Geschenk', 'die Geschenke', 'present, gift', 'উপহার', 'a2', [
    ['Das ist ein Geschenk für dich.', 'এটা তোমার জন্য উপহার।', 'This is a present for you.'],
    ['Ich muss noch ein Geschenk kaufen.', 'আমাকে আরও একটা উপহার কিনতে হবে।', 'I still have to buy a present.'],
  ], ['schenken', 'die Geschenkidee']),
  N('der Schlüssel', 'die Schlüssel', 'key', 'চাবি', 'a2', [
    ['Wo ist mein Schlüssel?', 'আমার চাবিটা কোথায়?', 'Where is my key?'],
    ['Der Vermieter gibt uns die Schlüssel.', 'বাড়িওয়ালা আমাদের চাবি দেন।', 'The landlord gives us the keys.'],
  ], ['schließen', 'der Hausschlüssel', 'das Schloss']),
  N('die Rechnung', 'die Rechnungen', 'bill, invoice', 'বিল', 'a2', [
    ['Die Rechnung, bitte!', 'বিলটা দিন, প্লিজ!', 'The bill, please!'],
    ['Ich muss die Stromrechnung bezahlen.', 'আমাকে বিদ্যুৎ বিল দিতে হবে।', 'I have to pay the electricity bill.'],
  ], ['rechnen', 'der Rechner']),
  N('die Gesundheit', '–', 'health', 'স্বাস্থ্য', 'a2', [
    ['Gesundheit ist wichtiger als Geld.', 'টাকার চেয়ে স্বাস্থ্য বেশি জরুরি।', 'Health is more important than money.'],
    ['Gesundheit! – Danke!', '(হাঁচির পরে) Gesundheit! – ধন্যবাদ!', 'Bless you! – Thanks!'],
  ], ['gesund', 'ungesund', 'gesundheitlich']),
  N('der Vertrag', 'die Verträge', 'contract', 'চুক্তি', 'b1', [
    ['Ich unterschreibe den Mietvertrag.', 'আমি ভাড়ার চুক্তিতে সই করছি।', 'I\'m signing the rental contract.'],
    ['Mein Arbeitsvertrag ist befristet.', 'আমার চাকরির চুক্তি মেয়াদি।', 'My employment contract is fixed-term.'],
  ], ['vertragen', 'der Mietvertrag', 'der Arbeitsvertrag']),
  N('die Erlaubnis', 'die Erlaubnisse', 'permission, permit', 'অনুমতি', 'b1', [
    ['Ich brauche eine Arbeitserlaubnis.', 'আমার কাজের অনুমতি দরকার।', 'I need a work permit.'],
    ['Du brauchst die Erlaubnis deiner Eltern.', 'তোমার বাবা-মায়ের অনুমতি লাগবে।', 'You need your parents\' permission.'],
  ], ['erlauben', 'die Aufenthaltserlaubnis', 'erlaubt']),
  N('die Ausbildung', 'die Ausbildungen', 'vocational training', 'পেশাগত প্রশিক্ষণ', 'a2', [
    ['Sie macht eine Ausbildung zur Krankenpflegerin.', 'সে নার্সিং-এর Ausbildung করছে।', 'She is training to be a nurse.'],
    ['Die Ausbildung dauert drei Jahre.', 'Ausbildung তিন বছর লাগে।', 'The training takes three years.'],
  ], ['ausbilden', 'der Auszubildende (Azubi)', 'der Ausbilder']),
  N('die Krankenkasse', 'die Krankenkassen', 'health insurance', 'স্বাস্থ্যবীমা প্রতিষ্ঠান', 'a2', [
    ['Bei welcher Krankenkasse sind Sie?', 'আপনি কোন স্বাস্থ্যবীমায় আছেন?', 'Which health insurance are you with?'],
    ['Die Krankenkasse bezahlt die Behandlung.', 'বীমা চিকিৎসার খরচ দেয়।', 'The health insurance pays for the treatment.'],
  ], ['krank', 'die Kasse', 'die Versicherung']),
  N('die Umwelt', '–', 'environment', 'পরিবেশ', 'b1', [
    ['Wir müssen die Umwelt schützen.', 'আমাদের পরিবেশ রক্ষা করতে হবে।', 'We must protect the environment.'],
    ['Radfahren ist gut für die Umwelt.', 'সাইকেল চালানো পরিবেশের জন্য ভালো।', 'Cycling is good for the environment.'],
  ], ['umweltfreundlich', 'der Umweltschutz']),
  N('die Meinung', 'die Meinungen', 'opinion', 'মতামত', 'b1', [
    ['Meiner Meinung nach ist das richtig.', 'আমার মতে এটা ঠিক।', 'In my opinion this is right.'],
    ['Was ist deine Meinung?', 'তোমার মত কী?', 'What is your opinion?'],
  ], ['meinen', 'die Meinungsfreiheit']),
  N('der Vorteil', 'die Vorteile', 'advantage', 'সুবিধা', 'b1', [
    ['Ein Vorteil ist, dass es billig ist.', 'একটা সুবিধা হলো এটা সস্তা।', 'One advantage is that it is cheap.'],
    ['Das hat Vor- und Nachteile.', 'এর সুবিধা-অসুবিধা দুটোই আছে।', 'That has pros and cons.'],
  ], ['der Nachteil', 'vorteilhaft']),
  N('die Möglichkeit', 'die Möglichkeiten', 'possibility, option', 'সম্ভাবনা / সুযোগ', 'b1', [
    ['Gibt es eine Möglichkeit, online zu bezahlen?', 'অনলাইনে টাকা দেওয়ার কোনো উপায় আছে?', 'Is there a way to pay online?'],
    ['Hier hast du viele Möglichkeiten.', 'এখানে তোমার অনেক সুযোগ আছে।', 'Here you have many options.'],
  ], ['möglich', 'unmöglich', 'ermöglichen']),
  N('die Zukunft', '–', 'future', 'ভবিষ্যৎ', 'b1', [
    ['In Zukunft möchte ich als Ingenieur arbeiten.', 'ভবিষ্যতে আমি ইঞ্জিনিয়ার হিসেবে কাজ করতে চাই।', 'In the future I want to work as an engineer.'],
    ['Niemand kennt die Zukunft.', 'কেউ ভবিষ্যৎ জানে না।', 'Nobody knows the future.'],
  ], ['zukünftig', 'kommen']),
  N('der Kunde', 'die Kunden', 'customer', 'গ্রাহক', 'b1', [
    ['Der Kunde ist König.', 'গ্রাহকই রাজা।', 'The customer is king.'],
    ['Ich spreche jeden Tag mit vielen Kunden.', 'আমি প্রতিদিন অনেক গ্রাহকের সাথে কথা বলি।', 'I talk to many customers every day.'],
  ], ['die Kundin', 'der Kundenservice', 'die Kundschaft']),
  N('die Nachricht', 'die Nachrichten', 'message; news (pl.)', 'বার্তা; খবর', 'a2', [
    ['Ich habe dir eine Nachricht geschickt.', 'আমি তোমাকে একটা মেসেজ পাঠিয়েছি।', 'I sent you a message.'],
    ['Abends sehe ich die Nachrichten.', 'সন্ধ্যায় আমি খবর দেখি।', 'In the evening I watch the news.'],
  ], ['benachrichtigen', 'die Sprachnachricht']),
];

export const ADJECTIVES = [
  A('wichtig', 'wichtiger', 'am wichtigsten', 'important', 'গুরুত্বপূর্ণ', 'a2', [
    ['Das ist sehr wichtig für mich.', 'এটা আমার জন্য খুব গুরুত্বপূর্ণ।', 'This is very important to me.'],
    ['Am wichtigsten ist die Gesundheit.', 'সবচেয়ে জরুরি হলো স্বাস্থ্য।', 'Health is the most important thing.'],
  ], ['die Wichtigkeit', 'unwichtig']),
  A('schnell', 'schneller', 'am schnellsten', 'fast', 'দ্রুত', 'a2', [
    ['Der ICE ist schneller als der Regionalzug.', 'ICE লোকাল ট্রেনের চেয়ে দ্রুত।', 'The ICE is faster than the regional train.'],
    ['Komm schnell!', 'তাড়াতাড়ি এসো!', 'Come quickly!'],
  ], ['die Schnelligkeit', 'der Schnellimbiss']),
  A('teuer', 'teurer', 'am teuersten', 'expensive', 'দামি', 'a2', [
    ['Die Wohnungen in München sind sehr teuer.', 'মিউনিখে ফ্ল্যাট খুব দামি।', 'Flats in Munich are very expensive.'],
    ['Das Handy ist teurer als ich dachte.', 'মোবাইলটা আমার ভাবনার চেয়ে দামি।', 'The phone is more expensive than I thought.'],
  ], ['die Teuerung', 'billig ↔ teuer']),
  A('gesund', 'gesünder', 'am gesündesten', 'healthy', 'সুস্থ / স্বাস্থ্যকর', 'a2', [
    ['Gemüse ist gesund.', 'সবজি স্বাস্থ্যকর।', 'Vegetables are healthy.'],
    ['Er lebt jetzt gesünder.', 'সে এখন আরও স্বাস্থ্যকরভাবে জীবন যাপন করে।', 'He lives more healthily now.'],
  ], ['die Gesundheit', 'ungesund']),
  A('freundlich', 'freundlicher', 'am freundlichsten', 'friendly', 'বন্ধুসুলভ / ভদ্র', 'a2', [
    ['Die Nachbarn sind sehr freundlich.', 'প্রতিবেশীরা খুব বন্ধুসুলভ।', 'The neighbours are very friendly.'],
    ['Mit freundlichen Grüßen', 'বিনীত (চিঠির শেষে)', 'Kind regards'],
  ], ['der Freund', 'unfreundlich', 'die Freundlichkeit']),
  A('müde', 'müder', 'am müdesten', 'tired', 'ক্লান্ত', 'a2', [
    ['Nach der Nachtschicht bin ich sehr müde.', 'নাইট শিফটের পরে আমি খুব ক্লান্ত থাকি।', 'After the night shift I am very tired.'],
    ['Du siehst müde aus.', 'তোমাকে ক্লান্ত দেখাচ্ছে।', 'You look tired.'],
  ], ['die Müdigkeit']),
  A('pünktlich', 'pünktlicher', 'am pünktlichsten', 'punctual, on time', 'সময়মতো', 'a2', [
    ['In Deutschland muss man pünktlich sein.', 'জার্মানিতে সময়মতো থাকতে হয়।', 'In Germany you have to be punctual.'],
    ['Der Zug kommt heute pünktlich.', 'ট্রেনটা আজ সময়মতো আসছে।', 'The train is on time today.'],
  ], ['die Pünktlichkeit', 'unpünktlich', 'der Punkt']),
  A('schwierig', 'schwieriger', 'am schwierigsten', 'difficult', 'কঠিন', 'a2', [
    ['Die deutsche Grammatik ist schwierig.', 'জার্মান গ্রামার কঠিন।', 'German grammar is difficult.'],
    ['Das war die schwierigste Prüfung.', 'এটাই ছিল সবচেয়ে কঠিন পরীক্ষা।', 'That was the most difficult exam.'],
  ], ['die Schwierigkeit', 'schwer', 'einfach ↔ schwierig']),
  A('zufrieden', 'zufriedener', 'am zufriedensten', 'satisfied', 'সন্তুষ্ট', 'b1', [
    ['Ich bin mit meiner Arbeit zufrieden.', 'আমি আমার কাজে সন্তুষ্ট।', 'I am satisfied with my job.'],
    ['Die Kunden waren sehr zufrieden.', 'গ্রাহকরা খুব সন্তুষ্ট ছিলেন।', 'The customers were very satisfied.'],
  ], ['die Zufriedenheit', 'unzufrieden']),
  A('notwendig', '–', '–', 'necessary', 'প্রয়োজনীয়', 'b1', [
    ['Ist eine Anmeldung notwendig?', 'নিবন্ধন কি প্রয়োজনীয়?', 'Is registration necessary?'],
    ['Das ist nicht notwendig.', 'এর দরকার নেই।', 'That is not necessary.'],
  ], ['die Not', 'die Notwendigkeit', 'nötig']),
  A('selbstständig', 'selbstständiger', 'am selbstständigsten', 'independent; self-employed', 'স্বাধীন; নিজের ব্যবসা', 'b1', [
    ['Mein Onkel ist selbstständig, er hat einen Laden.', 'আমার চাচা নিজের ব্যবসা করেন, তার একটা দোকান আছে।', 'My uncle is self-employed; he has a shop.'],
    ['Sie arbeitet sehr selbstständig.', 'সে খুব স্বাধীনভাবে কাজ করে।', 'She works very independently.'],
  ], ['die Selbstständigkeit', 'selbst']),
  A('ehrlich', 'ehrlicher', 'am ehrlichsten', 'honest', 'সৎ', 'b1', [
    ['Ehrlich gesagt, ich habe keine Lust.', 'সত্যি বলতে, আমার ইচ্ছে নেই।', 'Honestly, I don\'t feel like it.'],
    ['Er ist ein ehrlicher Mensch.', 'সে একজন সৎ মানুষ।', 'He is an honest person.'],
  ], ['die Ehrlichkeit', 'unehrlich']),
];
