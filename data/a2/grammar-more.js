// More A2 grammar topics. Each is taught in a side story (data/path.js). Format: grammar.js.
const q = (q, options, answer, bn, en) => ({ q, options, answer, explain: { bn, en } });
const ex = (de, bn, en) => ({ de, bn, en });

export default [
  {
    id: 'a2-g-possessiv', de: 'Possessivartikel: mein, dein, sein, ihr', title: { bn: 'কার জিনিস? mein, dein, sein, ihr', en: 'Whose? mein, dein, sein, ihr' },
    explain: {
      bn: 'কার জিনিস, সেটা **Possessivartikel** বলে।\n\nদুটো প্রশ্ন করো:\n**১. মালিক কে?** ich → **mein**, du → **dein**, er/es → **sein**, sie → **ihr**, wir → **unser**, ihr → **euer**, sie/Sie → **ihr/Ihr**\n**২. জিনিসটা কী?** সেটার লিঙ্গ আর Kasus ঠিক করে শেষাংশ, একদম **ein / kein** এর মতো: mein Bruder, mein**e** Schwester, mein**en** Bruder, mit mein**em** Bruder.\n\nবাংলায় „তার“ একটাই, জার্মানে দুটো: Rafi (er) → **seine** Tasche, Mia (sie) → **ihre** Tasche।',
      en: '**Possessive articles** say whose something is.\n\nAsk two questions:\n**1. Who owns it?** ich → **mein**, du → **dein**, er/es → **sein**, sie → **ihr**, wir → **unser**, ihr → **euer**, sie/Sie → **ihr/Ihr**\n**2. What is owned?** Its gender and case decide the ending, just like **ein / kein**: mein Bruder, mein**e** Schwester, mein**en** Bruder, mit mein**em** Bruder.\n\nA man owns it → **sein**, a woman owns it → **ihr**: Rafi and **seine** Tasche, Mia and **ihre** Tasche.',
    },
    table: { head: ['', 'maskulin', 'feminin', 'neutral', 'Plural'], rows: [['Nominativ', 'mein Bruder', 'meine Oma', 'mein Kind', 'meine Eltern'], ['Akkusativ', 'meinen Bruder', 'meine Oma', 'mein Kind', 'meine Eltern'], ['Dativ', 'meinem Bruder', 'meiner Oma', 'meinem Kind', 'meinen Eltern']] },
    examples: [
      ex('Mia sucht ihre Maus.', 'মিয়া তার ইঁদুরটা খুঁজছে।', 'Mia is looking for her mouse.'),
      ex('Luca vergisst oft seinen Schlüssel.', 'লুকা প্রায়ই তার চাবি ভুলে যায়।', 'Luca often forgets his key.'),
      ex('Wo wohnen eure Eltern?', 'তোমাদের বাবা-মা কোথায় থাকেন?', 'Where do your parents live?'),
      ex('Ich fahre mit meinem Bruder in den Zoo.', 'আমি আমার ভাইয়ের সাথে চিড়িয়াখানায় যাচ্ছি।', 'I am going to the zoo with my brother.'),
    ],
    tip: { bn: 'euer-এর সাথে শেষাংশ এলে মাঝের e পড়ে যায়: euer Hund, কিন্তু eure Katze, euren Hund।', en: 'euer drops its second e before an ending: euer Hund, but eure Katze, euren Hund.' },
    exercises: [
      q('Lina ruft ___ Mutter an.', ['seine', 'ihre', 'ihr'], 1, 'Lina = sie → ihr-, die Mutter → -e।', 'Lina = sie → ihr-, die Mutter → -e.'),
      q('Tom sucht ___ Handy.', ['sein', 'ihr', 'seinen'], 0, 'Tom = er → sein, das Handy → শেষাংশ নেই।', 'Tom = er → sein, das Handy → no ending.'),
      q('Ich besuche ___ Onkel.', ['mein', 'meinen', 'meinem'], 1, 'কাকে? Akkusativ, der Onkel → meinen।', 'Whom? Akkusativ, der Onkel → meinen.'),
      q('Frau Lang, ist das ___ Tasche?', ['deine', 'eure', 'Ihre'], 2, 'Sie বললে → Ihr-, বড় হাতের I।', 'With Sie → Ihr-, with a capital I.'),
      q('Kinder, wo sind ___ Schuhe?', ['eure', 'euer', 'Ihre'], 0, 'Kinder = ihr → euer, বহুবচনে eure।', 'Kinder = ihr → euer, plural eure.'),
    ],
  },
  {
    id: 'a2-g-negation', de: 'Nein sagen: nicht oder kein?', title: { bn: '„না“ বলা: nicht নাকি kein?', en: 'Saying no: nicht or kein?' },
    explain: {
      bn: '**kein** বিশেষ্যকে „না“ করে। ein থাকলে বা কোনো আর্টিকেল না থাকলে: Ich habe **ein** Ei → Ich habe **kein** Ei. Ich trinke Milch → Ich trinke **keine** Milch.\n\n**nicht** বাকি সবকিছুর জন্য: ক্রিয়া, বিশেষণ, জায়গা, আর der/die/das, mein, dein ওয়ালা বিশেষ্য।\n\n**nicht কোথায় বসে?**\nসাধারণত শেষে: Ich kenne den Mann **nicht**.\nকিন্তু বিশেষণ, জায়গা, আর শেষের ক্রিয়ার **আগে**: Das ist **nicht** gut. Er wohnt **nicht** in Bonn. Ich kann **nicht** kochen.',
      en: '**kein** negates a noun with ein or with no article: Ich habe **ein** Ei → Ich habe **kein** Ei. Ich trinke Milch → Ich trinke **keine** Milch.\n\n**nicht** is for everything else: verbs, adjectives, places, and nouns with der/die/das, mein, dein.\n\n**Where does nicht go?**\nUsually at the end: Ich kenne den Mann **nicht**.\nBut **before** adjectives, places and the second verb: Das ist **nicht** gut. Er wohnt **nicht** in Bonn. Ich kann **nicht** kochen.',
    },
    table: { head: ['Ja', 'Nein', 'nicht / kein'], rows: [['Ich habe einen Löffel.', 'Ich habe keinen Löffel.', 'ein → kein'], ['Ich esse Fleisch.', 'Ich esse kein Fleisch.', '(ohne Artikel) → kein'], ['Ich finde die Gabel.', 'Ich finde die Gabel nicht.', 'die → nicht'], ['Der Kaffee ist heiß.', 'Der Kaffee ist nicht heiß.', 'Adjektiv → nicht'], ['Ich wohne hier.', 'Ich wohne nicht hier.', 'Ort → nicht']] },
    examples: [
      ex('Wir haben keine Eier mehr.', 'আমাদের আর ডিম নেই।', 'We have no eggs left.'),
      ex('Ich mag den Käse nicht.', 'পনিরটা আমার ভালো লাগে না।', 'I do not like the cheese.'),
      ex('Das Café ist sonntags nicht offen.', 'ক্যাফেটা রবিবার খোলা থাকে না।', 'The café is not open on Sundays.'),
      ex('Luca kann heute nicht kommen.', 'লুকা আজ আসতে পারছে না।', 'Luca cannot come today.'),
    ],
    tip: { bn: 'আর নেই = kein … mehr / nicht mehr: Ich habe kein Geld mehr. Er wohnt nicht mehr hier.', en: 'No longer = kein … mehr / nicht mehr: Ich habe kein Geld mehr. Er wohnt nicht mehr hier.' },
    exercises: [
      q('Ich habe ___ Hunger.', ['nicht', 'keinen', 'kein'], 1, 'আর্টিকেল ছাড়া বিশেষ্য, der Hunger, Akkusativ → keinen।', 'Noun without article, der Hunger, Akkusativ → keinen.'),
      q('Die Suppe ist ___ warm.', ['keine', 'nicht', 'nichts'], 1, 'বিশেষণ → nicht।', 'Adjective → nicht.'),
      q('Das ist ___ mein Glas.', ['kein', 'nicht', 'keinen'], 1, 'mein থাকলে → nicht।', 'With mein → nicht.'),
      q('Wir trinken ___ Bier.', ['nicht', 'kein', 'keine'], 1, 'das Bier, আর্টিকেল নেই → kein।', 'das Bier, no article → kein.'),
      q('Was ist richtig?', ['Ich kann nicht schlafen.', 'Ich nicht kann schlafen.', 'Ich kann schlafen nicht.'], 0, 'nicht দ্বিতীয় ক্রিয়ার আগে।', 'nicht goes before the second verb.'),
    ],
  },
  {
    id: 'a2-g-zeit', de: 'Zeitangaben: am, um, im, seit, vor', title: { bn: 'কখন? am, um, im, seit, vor', en: 'When? am, um, im, seit, vor' },
    explain: {
      bn: '**um** + ঘড়ির সময়: um acht Uhr\n**am** + দিন, তারিখ, দিনের ভাগ: am Montag, am 3. Mai, am Abend (কিন্তু **in der Nacht**)\n**im** + মাস, ঋতু: im Mai, im Winter\n**বছর**: শুধু সংখ্যা, 1989, বা im Jahr 1989\n\n**seit** + Dativ: আগে শুরু, এখনো চলছে, ক্রিয়া **বর্তমানে**: Ich wohne seit einem Jahr hier.\n**vor** + Dativ: এত আগে, শেষ হয়ে গেছে: vor einem Jahr\n**in** + Dativ: এত পরে: in einer Woche\n**ab** = থেকে (শুরু), **bis** = পর্যন্ত, **von … bis** = থেকে … পর্যন্ত',
      en: '**um** + clock time: um acht Uhr\n**am** + days, dates, parts of the day: am Montag, am 3. Mai, am Abend (but **in der Nacht**)\n**im** + months and seasons: im Mai, im Winter\n**years**: just the number, 1989, or im Jahr 1989\n\n**seit** + Dativ: started earlier and still going on, verb in the **present**: Ich wohne seit einem Jahr hier.\n**vor** + Dativ: ago, it is over: vor einem Jahr\n**in** + Dativ: from now: in einer Woche\n**ab** = from, starting, **bis** = until, **von … bis** = from … to',
    },
    table: { head: ['Wort', 'Wofür?', 'Beispiel'], rows: [['um', 'Uhrzeit', 'um halb neun'], ['am', 'Tag, Datum', 'am Freitag'], ['im', 'Monat, Jahreszeit', 'im August'], ['seit', 'von früher bis jetzt', 'seit zwei Jahren'], ['vor', 'früher, vorbei', 'vor zwei Jahren'], ['in', 'später', 'in zwei Wochen'], ['von … bis', 'Anfang und Ende', 'von acht bis zehn']] },
    examples: [
      ex('Die Bücherei öffnet um neun Uhr.', 'লাইব্রেরি নয়টায় খোলে।', 'The library opens at nine.'),
      ex('Am Donnerstag ist Sprechstunde.', 'বৃহস্পতিবার দেখা করার সময়।', 'There are office hours on Thursday.'),
      ex('Ich lerne seit einem Jahr Deutsch.', 'আমি এক বছর ধরে জার্মান শিখছি।', 'I have been learning German for a year.'),
      ex('Vor zwei Wochen habe ich das Buch gefunden.', 'দুই সপ্তাহ আগে আমি বইটা পেয়েছি।', 'I found the book two weeks ago.'),
    ],
    tip: { bn: 'seit আর vor গুলিয়ে ফেলো না: seit = ধরে (এখনো চলছে), vor = আগে (শেষ)।', en: 'Do not mix them up: seit = for, since (still true), vor = ago (over).' },
    exercises: [
      q('Der Kurs beginnt ___ 9 Uhr.', ['am', 'um', 'im'], 1, 'ঘড়ির সময় → um।', 'Clock time → um.'),
      q('Ich habe ___ Juli Urlaub.', ['am', 'um', 'im'], 2, 'মাস → im।', 'Month → im.'),
      q('Er wohnt ___ drei Jahren in Bonn und bleibt dort.', ['vor', 'seit', 'in'], 1, 'এখনো থাকে → seit।', 'He still lives there → seit.'),
      q('Wir haben ___ fünf Jahren geheiratet.', ['vor', 'seit', 'ab'], 0, 'শেষ হওয়া ঘটনা → vor।', 'A finished event → vor.'),
      q('Der Laden ist von 8 ___ 20 Uhr offen.', ['ab', 'bis', 'um'], 1, 'von … bis।', 'von … bis.'),
    ],
  },
  {
    id: 'a2-g-welcher', de: 'Welcher? Dieser! Jeder und alle', title: { bn: 'কোনটা? এইটা! welcher, dieser, jeder', en: 'Which one? This one! welcher, dieser, jeder' },
    explain: {
      bn: '**welcher?** = কোনটা? **dieser** = এইটা, **jeder** = প্রত্যেকটা, **alle** = সব (বহুবচন)।\n\nশেষাংশ **der / die / das** এর মতোই:\nd**er** Anzug → welch**er**, dies**er**, jed**er** Anzug\nd**ie** Jacke → welch**e**, dies**e**, jed**e** Jacke\nd**as** Hemd → welch**es**, dies**es**, jed**es** Hemd\nAkkusativ: d**en** Anzug → welch**en**, dies**en** Anzug\n\n**Welcher** না **Was für ein**? welcher: কয়েকটার মধ্যে কোনটা। Was für ein: কী ধরনের।',
      en: '**welcher?** = which?, **dieser** = this, **jeder** = every, **alle** = all (plural).\n\nThe endings follow **der / die / das**:\nd**er** Anzug → welch**er**, dies**er**, jed**er** Anzug\nd**ie** Jacke → welch**e**, dies**e**, jed**e** Jacke\nd**as** Hemd → welch**es**, dies**es**, jed**es** Hemd\nAkkusativ: d**en** Anzug → welch**en**, dies**en** Anzug\n\n**Welcher** or **Was für ein**? welcher: which one of these. Was für ein: what kind of.',
    },
    table: { head: ['', 'maskulin', 'feminin', 'neutral', 'Plural'], rows: [['Nominativ', 'dieser', 'diese', 'dieses', 'diese'], ['Akkusativ', 'diesen', 'diese', 'dieses', 'diese'], ['Dativ', 'diesem', 'dieser', 'diesem', 'diesen']] },
    examples: [
      ex('Welcher Anzug gefällt dir?', 'কোন স্যুটটা তোমার ভালো লাগে?', 'Which suit do you like?'),
      ex('Ich nehme diesen Mantel.', 'আমি এই কোটটা নেব।', 'I will take this coat.'),
      ex('Dieses Hemd ist mir zu eng.', 'এই শার্টটা আমার জন্য বেশি আঁটসাঁট।', 'This shirt is too tight for me.'),
      ex('Luca geht jeden Samstag tanzen.', 'লুকা প্রতি শনিবার নাচতে যায়।', 'Luca goes dancing every Saturday.'),
    ],
    tip: { bn: 'দোকানে আঙুল দিয়ে দেখালে শুধু der hier, die da বললেও চলে: Ich nehme den hier!', en: 'When you point at something in a shop, der hier or die da is enough: Ich nehme den hier!' },
    exercises: [
      q('___ Jacke möchten Sie?', ['Welcher', 'Welche', 'Welches'], 1, 'die Jacke → welche।', 'die Jacke → welche.'),
      q('Ich finde ___ Rock schön.', ['dieser', 'dieses', 'diesen'], 2, 'der Rock, Akkusativ → diesen।', 'der Rock, Akkusativ → diesen.'),
      q('___ Kind bekommt ein Eis.', ['Jeder', 'Jedes', 'Alle'], 1, 'das Kind → jedes।', 'das Kind → jedes.'),
      q('___ Gäste tanzen.', ['Jede', 'Alle', 'Jeder'], 1, 'বহুবচন → alle।', 'Plural → alle.'),
      q('Mit ___ Bus fährst du?', ['welchem', 'welchen', 'welcher'], 0, 'mit + Dativ, der Bus → welchem।', 'mit + Dativ, der Bus → welchem.'),
    ],
  },
  {
    id: 'a2-g-praep', de: 'Präpositionen: ohne mich, mit mir', title: { bn: 'für, ohne, durch … আর mit, bei, zu …', en: 'Prepositions: ohne mich, mit mir' },
    explain: {
      bn: 'কিছু প্রিপোজিশনের পরে সবসময় একই Kasus, জায়গা বদলাক বা না বদলাক।\n\n**সবসময় Akkusativ:** **für, ohne, durch, gegen, um**\nfür **den** Freund, ohne **mich**, durch **die** Tür, gegen **den** Baum, um **das** Haus\n\n**সবসময় Dativ:** **mit, bei, von, zu, aus, nach, seit**\nmit **dem** Freund, bei **mir**, von **der** Oma, zu**m** Arzt, aus **dem** Haus\n\nমানুষ হলে: für **mich, dich, ihn, sie, uns, euch, Sie**, কিন্তু mit **mir, dir, ihm, ihr, uns, euch, Ihnen**।',
      en: 'After some prepositions the case is always the same, whether something moves or not.\n\n**Always Akkusativ:** **für, ohne, durch, gegen, um**\nfür **den** Freund, ohne **mich**, durch **die** Tür, gegen **den** Baum, um **das** Haus\n\n**Always Dativ:** **mit, bei, von, zu, aus, nach, seit**\nmit **dem** Freund, bei **mir**, von **der** Oma, zu**m** Arzt, aus **dem** Haus\n\nWith people: für **mich, dich, ihn, sie, uns, euch, Sie**, but mit **mir, dir, ihm, ihr, uns, euch, Ihnen**.',
    },
    table: { head: ['Akkusativ', 'Beispiel', 'Dativ', 'Beispiel'], rows: [['für', 'für meinen Vater', 'mit', 'mit meinem Vater'], ['ohne', 'ohne dich', 'bei', 'bei dir'], ['durch', 'durch den Park', 'zu', 'zum Park'], ['gegen', 'gegen die Wand', 'von', 'von der Wand'], ['um', 'um den Tisch', 'aus', 'aus dem Haus']] },
    examples: [
      ex('Der Sessel passt nicht durch die Tür.', 'আরামকেদারাটা দরজা দিয়ে ঢোকে না।', 'The armchair does not fit through the door.'),
      ex('Ohne dich schaffe ich das nicht.', 'তোমাকে ছাড়া আমি এটা পারব না।', 'I cannot do it without you.'),
      ex('Rafi trägt den Tisch mit seinem Freund.', 'রাফি তার বন্ধুর সাথে টেবিলটা বয়ে নেয়।', 'Rafi carries the table with his friend.'),
      ex('Ist der Brief für mich?', 'চিঠিটা কি আমার জন্য?', 'Is the letter for me?'),
    ],
    tip: { bn: 'মনে রাখার কৌশল: Akkusativ-এর পাঁচটা FUDGO: für, um, durch, gegen, ohne। বাকিগুলো Dativ।', en: 'Remember the five Akkusativ ones as FUDGO: für, um, durch, gegen, ohne. The others here take Dativ.' },
    exercises: [
      q('Das Geschenk ist für ___.', ['dir', 'dich', 'du'], 1, 'für + Akkusativ → dich।', 'für + Akkusativ → dich.'),
      q('Kommst du mit ___?', ['mich', 'mir', 'ich'], 1, 'mit + Dativ → mir।', 'mit + Dativ → mir.'),
      q('Wir laufen durch ___ Wald.', ['dem', 'der', 'den'], 2, 'durch + Akkusativ, der Wald → den।', 'durch + Akkusativ, der Wald → den.'),
      q('Er wohnt bei ___ Eltern.', ['seine', 'seinen', 'seiner'], 1, 'bei + Dativ, বহুবচন → seinen।', 'bei + Dativ, plural → seinen.'),
      q('Rafi läuft um ___ Haus.', ['dem', 'das', 'der'], 1, 'um + Akkusativ, das Haus → das।', 'um + Akkusativ, das Haus → das.'),
    ],
  },
  {
    id: 'a2-g-verbpraep', de: 'Verben mit Präposition: warten auf', title: { bn: 'ক্রিয়া + প্রিপোজিশন: warten auf', en: 'Verbs with a preposition: warten auf' },
    explain: {
      bn: 'কিছু ক্রিয়ার সাথে একটা নির্দিষ্ট প্রিপোজিশন জোড়া। বাংলা দিয়ে আন্দাজ করা যায় না, জোড়া হিসেবে মুখস্থ করো:\n\n**Akkusativ:** warten **auf**, sich freuen **auf** (সামনে আসছে), sich freuen **über** (এখন পাওয়া), denken **an**, sich interessieren **für**, sprechen **über**\n**Dativ:** sprechen **mit**, Angst haben **vor**, träumen **von**, telefonieren **mit**\n\n**প্রশ্ন:**\nজিনিস → **wo(r)** + প্রিপোজিশন: **Worauf** wartest du? – Auf den Bus.\nমানুষ → প্রিপোজিশন + **wen / wem**: **Auf wen** wartest du? – Auf Luca.',
      en: 'Some verbs come with a fixed preposition. You cannot guess it, so learn the pair:\n\n**Akkusativ:** warten **auf**, sich freuen **auf** (it is coming), sich freuen **über** (you have it), denken **an**, sich interessieren **für**, sprechen **über**\n**Dativ:** sprechen **mit**, Angst haben **vor**, träumen **von**, telefonieren **mit**\n\n**Questions:**\nthings → **wo(r)** + preposition: **Worauf** wartest du? – Auf den Bus.\npeople → preposition + **wen / wem**: **Auf wen** wartest du? – Auf Luca.',
    },
    table: { head: ['Verb', 'Ding?', 'Person?'], rows: [['warten auf + Akk.', 'Worauf?', 'Auf wen?'], ['sich freuen auf + Akk.', 'Worauf?', 'Auf wen?'], ['denken an + Akk.', 'Woran?', 'An wen?'], ['sich interessieren für + Akk.', 'Wofür?', 'Für wen?'], ['sprechen über + Akk.', 'Worüber?', 'Über wen?'], ['Angst haben vor + Dat.', 'Wovor?', 'Vor wem?']] },
    examples: [
      ex('Wir warten auf den Bus.', 'আমরা বাসের জন্য অপেক্ষা করছি।', 'We are waiting for the bus.'),
      ex('Ich freue mich auf das Spiel am Samstag.', 'শনিবারের খেলাটার জন্য আমি খুশিমনে অপেক্ষা করছি।', 'I am looking forward to the match on Saturday.'),
      ex('Interessierst du dich für Sport?', 'তোমার কি খেলাধুলায় আগ্রহ আছে?', 'Are you interested in sport?'),
      ex('Worüber sprecht ihr?', 'তোমরা কী নিয়ে কথা বলছ?', 'What are you talking about?'),
    ],
    tip: { bn: 'প্রিপোজিশন স্বরবর্ণ দিয়ে শুরু হলে মাঝে r: worauf, woran, worüber। নইলে নয়: wofür, wovor, womit।', en: 'If the preposition starts with a vowel, add an r: worauf, woran, worüber. Otherwise not: wofür, wovor, womit.' },
    exercises: [
      q('Ich warte ___ meinen Freund.', ['für', 'auf', 'an'], 1, 'warten auf।', 'warten auf.'),
      q('___ denkst du? – An meine Prüfung.', ['Woran', 'Worauf', 'An wen'], 0, 'denken an, জিনিস → woran।', 'denken an, a thing → woran.'),
      q('Hast du Angst ___ Hunden?', ['von', 'für', 'vor'], 2, 'Angst haben vor।', 'Angst haben vor.'),
      q('___ wartest du? – Auf Yuna.', ['Worauf', 'Auf wen', 'Wen'], 1, 'মানুষ → auf wen।', 'A person → auf wen.'),
      q('Sie interessiert sich ___ Musik.', ['für', 'auf', 'über'], 0, 'sich interessieren für।', 'sich interessieren für.'),
    ],
  },
  {
    id: 'a2-g-pronomen', de: 'Pronomen: mich oder mir?', title: { bn: 'mich নাকি mir? ihn নাকি ihm?', en: 'mich or mir? ihn or ihm?' },
    explain: {
      bn: '**Akkusativ** (wen/was?): mich, dich, ihn, sie, es, uns, euch, sie/Sie\n**Dativ** (wem?): mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen\n\nঅনেক ক্রিয়ায় দুটোই লাগে: **কাকে (Dativ) + কী (Akkusativ)**: geben, zeigen, bringen, schenken, erklären, schicken।\n\n**ক্রম:**\nদুটোই বিশেষ্য: আগে কাকে, পরে কী: Ich gebe **dem Arzt** **die Karte**.\nসর্বনাম আগে আসে: Ich gebe **ihm** die Karte.\nদুটোই সর্বনাম: আগে কী, পরে কাকে: Ich gebe **sie** **ihm**.',
      en: '**Akkusativ** (whom/what?): mich, dich, ihn, sie, es, uns, euch, sie/Sie\n**Dativ** (to whom?): mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen\n\nMany verbs take both: **to whom (Dativ) + what (Akkusativ)**: geben, zeigen, bringen, schenken, erklären, schicken.\n\n**Order:**\nTwo nouns: first to whom, then what: Ich gebe **dem Arzt** **die Karte**.\nA pronoun comes first: Ich gebe **ihm** die Karte.\nTwo pronouns: first what, then to whom: Ich gebe **sie** **ihm**.',
    },
    table: { head: ['wer?', 'wen? (Akk.)', 'wem? (Dat.)'], rows: [['ich', 'mich', 'mir'], ['du', 'dich', 'dir'], ['er', 'ihn', 'ihm'], ['sie', 'sie', 'ihr'], ['es', 'es', 'ihm'], ['wir', 'uns', 'uns'], ['ihr', 'euch', 'euch'], ['sie / Sie', 'sie / Sie', 'ihnen / Ihnen']] },
    examples: [
      ex('Der Arzt untersucht ihn.', 'ডাক্তার তাকে পরীক্ষা করেন।', 'The doctor examines him.'),
      ex('Birte bringt ihm eine Suppe.', 'বির্টে তার জন্য একটা স্যুপ আনে।', 'Birte brings him a soup.'),
      ex('Können Sie mir das Rezept geben?', 'আপনি কি আমাকে রেসিপিটা দিতে পারেন?', 'Can you give me the recipe?'),
      ex('Ich zeige es Ihnen morgen.', 'আমি কাল আপনাকে ওটা দেখাব।', 'I will show it to you tomorrow.'),
    ],
    tip: { bn: 'r দিয়ে শেষ = Dativ: mir, dir, ihr। ch দিয়ে শেষ = Akkusativ: mich, dich।', en: 'Ends in r = Dativ: mir, dir, ihr. Ends in ch = Akkusativ: mich, dich.' },
    exercises: [
      q('Kannst du ___ das Salz geben?', ['mich', 'mir', 'ich'], 1, 'কাকে দেবে? → Dativ mir।', 'To whom? → Dativ mir.'),
      q('Ich rufe ___ morgen an.', ['dich', 'dir', 'du'], 0, 'anrufen + Akkusativ → dich।', 'anrufen + Akkusativ → dich.'),
      q('Das ist Tom. Kennst du ___?', ['er', 'ihm', 'ihn'], 2, 'kennen + Akkusativ → ihn।', 'kennen + Akkusativ → ihn.'),
      q('Frau Lang hat Geburtstag. Wir schenken ___ Blumen.', ['sie', 'ihr', 'ihm'], 1, 'কাকে? sie → ihr।', 'To whom? sie → ihr.'),
      q('Wo ist mein Handy? – Ich habe ___ gegeben.', ['es dir', 'dir es', 'es dich'], 0, 'দুটো সর্বনাম: আগে কী (es), পরে কাকে (dir)।', 'Two pronouns: first what (es), then to whom (dir).'),
    ],
  },
  {
    id: 'a2-g-indirekt', de: 'Indirekte Fragen: Wissen Sie, wo …?', title: { bn: 'প্রশ্নের ভেতরে প্রশ্ন: wo …, ob …', en: 'Indirect questions: wo …, ob …' },
    explain: {
      bn: 'রাস্তায় অচেনা কাউকে সরাসরি প্রশ্ন একটু রুক্ষ শোনায়। **Wissen Sie, …** বা **Können Sie mir sagen, …** দিয়ে শুরু করলে অনেক ভদ্র।\n\nতখন আসল প্রশ্নটা উপবাক্য হয়ে যায়, আর **ক্রিয়া চলে যায় একদম শেষে**:\nWo **ist** der Turm? → Wissen Sie, wo der Turm **ist**?\n\nপ্রশ্নে W-শব্দ থাকলে সেটাই থাকে: wo, wann, wie, warum।\nহ্যাঁ/না প্রশ্ন হলে **ob** (কি না): **Fährt** der Bus heute? → Wissen Sie, **ob** der Bus heute **fährt**?',
      en: 'A direct question to a stranger can sound a little rough. **Wissen Sie, …** or **Können Sie mir sagen, …** makes it polite.\n\nThe real question then becomes a subordinate clause, and **the verb goes to the very end**:\nWo **ist** der Turm? → Wissen Sie, wo der Turm **ist**?\n\nA W-word stays: wo, wann, wie, warum.\nA yes/no question gets **ob** (whether): **Fährt** der Bus heute? → Wissen Sie, **ob** der Bus heute **fährt**?',
    },
    table: { head: ['Direkt', 'Indirekt'], rows: [['Wo ist der Bahnhof?', 'Wissen Sie, wo der Bahnhof ist?'], ['Wann fährt der Bus?', 'Können Sie mir sagen, wann der Bus fährt?'], ['Hat das Museum offen?', 'Ich weiß nicht, ob das Museum offen hat.'], ['Kommt er mit?', 'Ich frage ihn, ob er mitkommt.']] },
    examples: [
      ex('Wissen Sie, wo das Zentrum ist?', 'আপনি কি জানেন শহরের কেন্দ্র কোথায়?', 'Do you know where the centre is?'),
      ex('Können Sie mir sagen, wann der nächste Bus fährt?', 'আমাকে বলতে পারেন, পরের বাস কখন ছাড়ে?', 'Can you tell me when the next bus leaves?'),
      ex('Ich weiß nicht, ob das stimmt.', 'আমি জানি না এটা ঠিক কি না।', 'I do not know if that is right.'),
      ex('Weißt du, wie viel das kostet?', 'তুমি কি জানো এটার দাম কত?', 'Do you know how much that costs?'),
    ],
    tip: { bn: 'বাংলার „কি না“ = ob: সে আসবে কি না জানি না → Ich weiß nicht, ob er kommt. wenn নয়!', en: 'English "if" has two translations: "I do not know if he is coming" = ob, never wenn.' },
    exercises: [
      q('Wissen Sie, wo hier eine Tankstelle ___?', ['ist', 'sein', 'hat'], 0, 'ক্রিয়া শেষে: ist।', 'Verb at the end: ist.'),
      q('Ich weiß nicht, ___ er heute kommt.', ['wenn', 'ob', 'dass er'], 1, 'হ্যাঁ/না → ob।', 'Yes/no → ob.'),
      q('Was ist richtig?', ['Weißt du, wann kommt er?', 'Weißt du, wann er kommt?', 'Weißt du, kommt er wann?'], 1, 'উপবাক্যে ক্রিয়া শেষে।', 'In the subordinate clause the verb goes last.'),
      q('Können Sie mir sagen, ___ der Film dauert?', ['ob lange', 'wie lange', 'lange'], 1, 'কতক্ষণ → wie lange।', 'How long → wie lange.'),
      q('Fragst du sie, ob sie ___?', ['kommt mit', 'mitkommt', 'mit kommt sie'], 1, 'আলাদা হওয়া ক্রিয়া শেষে জোড়া লাগে।', 'At the end a separable verb is one word.'),
    ],
  },
  {
    id: 'a2-g-verbinden', de: 'Sätze verbinden: denn, deshalb, trotzdem', title: { bn: 'বাক্য জোড়া: denn, deshalb, trotzdem, sonst', en: 'Linking sentences: denn, deshalb, trotzdem' },
    explain: {
      bn: '**দল ১: und, aber, oder, denn, sondern** গোনায় ধরে না। পরে সাধারণ ক্রম: Ich bleibe hier, **denn** ich **bin** müde.\n\n**দল ২: deshalb (তাই), trotzdem (তবুও), dann (তারপর), sonst (নইলে)** ১ নম্বর জায়গা নেয়। তাই পরেই **ক্রিয়া**, তারপর কে: Ich bin müde. **Deshalb** **bleibe** ich hier.\n\n**কারণ না ফল?**\ndenn + কারণ: Ich nehme den Schirm, denn **es regnet**.\ndeshalb + ফল: Es regnet, deshalb **nehme ich den Schirm**.\ntrotzdem + উল্টো ফল: Es regnet, trotzdem **gehe ich raus**.\nsonst + বিপদ: Nimm den Schirm, sonst **wirst du nass**!',
      en: '**Group 1: und, aber, oder, denn, sondern** do not count. Normal order follows: Ich bleibe hier, **denn** ich **bin** müde.\n\n**Group 2: deshalb (so), trotzdem (still), dann (then), sonst (or else)** take position 1. So the **verb** comes next, then the subject: Ich bin müde. **Deshalb** **bleibe** ich hier.\n\n**Reason or result?**\ndenn + reason: Ich nehme den Schirm, denn **es regnet**.\ndeshalb + result: Es regnet, deshalb **nehme ich den Schirm**.\ntrotzdem + unexpected result: Es regnet, trotzdem **gehe ich raus**.\nsonst + what would happen: Nimm den Schirm, sonst **wirst du nass**!',
    },
    table: { head: ['Wort', 'Position 1', 'Verb', 'Rest'], rows: [['denn', 'ich', 'bin', 'müde'], ['aber', 'ich', 'habe', 'keine Zeit'], ['–', 'Deshalb', 'bleibe', 'ich hier'], ['–', 'Trotzdem', 'komme', 'ich mit'], ['–', 'Sonst', 'ist', 'es zu spät']] },
    examples: [
      ex('Rosa hat Hunger, deshalb frisst sie die Karte.', 'রোজার খিদে পেয়েছে, তাই সে মানচিত্রটা খায়।', 'Rosa is hungry, so she eats the map.'),
      ex('Es ist kalt, trotzdem schlafen wir draußen.', 'ঠান্ডা, তবুও আমরা বাইরে ঘুমাই।', 'It is cold, but we still sleep outside.'),
      ex('Wir nehmen ein Taxi, denn der Bus ist weg.', 'আমরা ট্যাক্সি নিচ্ছি, কারণ বাস চলে গেছে।', 'We are taking a taxi because the bus has gone.'),
      ex('Mach die Tür zu, sonst läuft die Ziege weg!', 'দরজা বন্ধ করো, নইলে ছাগলটা পালাবে!', 'Close the door or the goat will run away!'),
    ],
    tip: { bn: 'darum আর deswegen = deshalb। তিনটাই একইভাবে চলে।', en: 'darum and deswegen mean the same as deshalb and work the same way.' },
    exercises: [
      q('Ich bin krank, ___ bleibe ich im Bett.', ['denn', 'deshalb', 'weil'], 1, 'ফল, আর পরেই ক্রিয়া → deshalb।', 'Result, verb next → deshalb.'),
      q('Ich bleibe im Bett, ___ ich bin krank.', ['denn', 'deshalb', 'trotzdem'], 0, 'কারণ, সাধারণ ক্রম → denn।', 'Reason, normal order → denn.'),
      q('Das Auto ist alt, trotzdem ___ gut.', ['es fährt', 'fährt es', 'es gut fährt'], 1, 'trotzdem ১ নম্বরে, তাই ক্রিয়া আগে।', 'trotzdem is in position 1, so the verb comes first.'),
      q('Beeil dich, ___ verpassen wir den Zug!', ['sonst', 'denn', 'aber'], 0, 'নইলে → sonst।', 'Or else → sonst.'),
      q('Es regnet, ___ wir gehen spazieren.', ['trotzdem', 'aber', 'deshalb'], 1, 'পরে সাধারণ ক্রম (wir gehen) → aber।', 'Normal order follows (wir gehen) → aber.'),
    ],
  },
  {
    id: 'a2-g-relativ', de: 'Relativsätze: Das ist der Mann, der …', title: { bn: 'যে লোকটা …: der, die, das, den', en: 'The man who …: der, die, das, den' },
    explain: {
      bn: '**Relativsatz** একটা মানুষ বা জিনিস নিয়ে আরও কিছু বলে: „যে লোকটা …“, „যে মেশিনটা …“।\n\nDas ist der Professor. Er lacht viel. → Das ist der Professor, **der** viel **lacht**.\n\n**১.** কমা, তারপর **der / die / das**, আগের শব্দের লিঙ্গ অনুযায়ী।\n**২.** ক্রিয়া একদম **শেষে**।\n**৩.** শব্দটা যদি „কাকে/কী“ হয়, তাহলে Akkusativ। শুধু পুরুষলিঙ্গ বদলায়: der → **den**\nDas ist der Test. Ich habe **ihn** gemacht. → Das ist der Test, **den** ich gemacht habe.\n\nবহুবচন সবসময় **die**: die Leute, **die** hier arbeiten।',
      en: 'A **relative clause** says more about a person or thing: "the man who …", "the machine that …".\n\nDas ist der Professor. Er lacht viel. → Das ist der Professor, **der** viel **lacht**.\n\n**1.** A comma, then **der / die / das** with the gender of the noun before.\n**2.** The verb goes **last**.\n**3.** If it is the object, use Akkusativ. Only the masculine changes: der → **den**\nDas ist der Test. Ich habe **ihn** gemacht. → Das ist der Test, **den** ich gemacht habe.\n\nThe plural is always **die**: die Leute, **die** hier arbeiten.',
    },
    table: { head: ['', 'maskulin', 'feminin', 'neutral', 'Plural'], rows: [['wer? (Nom.)', 'der', 'die', 'das', 'die'], ['wen? was? (Akk.)', 'den', 'die', 'das', 'die']] },
    examples: [
      ex('Das ist die Lehrerin, die mir hilft.', 'ইনি সেই শিক্ষিকা, যিনি আমাকে সাহায্য করেন।', 'That is the teacher who helps me.'),
      ex('Ich suche einen Kurs, der abends stattfindet.', 'আমি এমন একটা কোর্স খুঁজছি, যেটা সন্ধ্যায় হয়।', 'I am looking for a course that takes place in the evening.'),
      ex('Der Test, den ich gemacht habe, war schwer.', 'যে পরীক্ষাটা আমি দিয়েছি, সেটা কঠিন ছিল।', 'The test that I took was hard.'),
      ex('Das ist das Buch, das ich brauche.', 'এটাই সেই বই, যেটা আমার দরকার।', 'That is the book I need.'),
    ],
    tip: { bn: 'শব্দের নাম না জানলে এভাবেই বুঝিয়ে বলো: Wie heißt das Ding, das man zum Kochen braucht?', en: 'This is how you describe a word you do not know: Wie heißt das Ding, das man zum Kochen braucht?' },
    exercises: [
      q('Das ist der Mann, ___ hier arbeitet.', ['der', 'den', 'das'], 0, 'der Mann, কে কাজ করে → der।', 'der Mann, he does the work → der.'),
      q('Der Film, ___ ich gesehen habe, war lustig.', ['der', 'den', 'dem'], 1, 'কী দেখেছি? Akkusativ → den।', 'What did I see? Akkusativ → den.'),
      q('Kennst du die Frau, ___ dort steht?', ['der', 'die', 'das'], 1, 'die Frau → die।', 'die Frau → die.'),
      q('Was ist richtig?', ['Das ist das Handy, das ich gekauft habe.', 'Das ist das Handy, das ich habe gekauft.', 'Das ist das Handy, was ich habe gekauft.'], 0, 'haben একদম শেষে।', 'haben goes to the very end.'),
      q('Die Leute, ___ hier wohnen, sind nett.', ['den', 'die', 'das'], 1, 'বহুবচন → die।', 'Plural → die.'),
    ],
  },
];
