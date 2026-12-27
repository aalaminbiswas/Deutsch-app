// B1 cheat sheets. The format is explained in index.js.
const T = (bn, en) => ({ bn, en });
const q = (text, options, answer, bn, en) => ({ q: text, options, answer, explain: { bn, en } });
const NOM = 'Nominativ|কে?|who?'; const AKK = 'Akkusativ|কাকে? কী?|whom? what?'; const DAT = 'Dativ|কাকে? কার সাথে?|to whom? with whom?'; const GEN = 'Genitiv|কার?|whose?';
const GENUS = ['maskulin|der|der', 'feminin|die|die', 'neutral|das|das', 'Plural|বহুবচন|plural'];
const CASES = { by: 'row', c: ['nom', 'akk', 'dat', 'gen'], heads: GENUS };
const EX = 'Beispiel|উদাহরণ|example';

export default [
  // ---------- nouns, pronouns, cases ----------
  {
    id: 'b1-adjektiv', lvl: 'b1', group: 'wer', de: 'Adjektivdeklination', forms: 'der neue Job · ein neuer Job', title: T('বিশেষণের শেষ অক্ষর, তিন রকম', 'Adjective endings, all three kinds'),
    tables: [
      { ...CASES, title: T('১. der, die, das-এর পরে: -e অথবা -en', '1. After der, die, das: -e or -en'), rows: [
        [NOM, 'der neue Job|নতুন চাকরিটা|the new job', 'die neue Stadt|নতুন শহরটা|the new city', 'das neue Haus|নতুন বাড়িটা|the new house', 'die neuen Freunde|নতুন বন্ধুরা|the new friends'],
        [AKK, 'den neuen Job|নতুন চাকরিটা|the new job', 'die neue Stadt|নতুন শহরটা|the new city', 'das neue Haus|নতুন বাড়িটা|the new house', 'die neuen Freunde|নতুন বন্ধুদেরকে|the new friends'],
        [DAT, 'dem neuen Job|নতুন চাকরিটায়|the new job', 'der neuen Stadt|নতুন শহরটায়|the new city', 'dem neuen Haus|নতুন বাড়িটায়|the new house', 'den neuen Freunden|নতুন বন্ধুদের (সাথে)|the new friends'],
        [GEN, 'des neuen Jobs|নতুন চাকরিটার|of the new job', 'der neuen Stadt|নতুন শহরটার|of the new city', 'des neuen Hauses|নতুন বাড়িটার|of the new house', 'der neuen Freunde|নতুন বন্ধুদের|of the new friends'],
      ] },
      { ...CASES, c: ['nom', 'akk', 'dat'], title: T('২. ein, kein, mein-এর পরে: ein কিছু না দেখালে বিশেষণ দেখায়', '2. After ein, kein, mein: the adjective shows what ein does not'), rows: [
        [NOM, 'ein neuer Job|একটা নতুন চাকরি|a new job', 'eine neue Stadt|একটা নতুন শহর|a new city', 'ein neues Haus|একটা নতুন বাড়ি|a new house', 'meine neuen Freunde|আমার নতুন বন্ধুরা|my new friends'],
        [AKK, 'einen neuen Job|একটা নতুন চাকরি|a new job', 'eine neue Stadt|একটা নতুন শহর|a new city', 'ein neues Haus|একটা নতুন বাড়ি|a new house', 'meine neuen Freunde|আমার নতুন বন্ধুদেরকে|my new friends'],
        [DAT, 'einem neuen Job|একটা নতুন চাকরিতে|a new job', 'einer neuen Stadt|একটা নতুন শহরে|a new city', 'einem neuen Haus|একটা নতুন বাড়িতে|a new house', 'meinen neuen Freunden|আমার নতুন বন্ধুদের (সাথে)|my new friends'],
      ] },
      { ...CASES, c: ['nom', 'akk', 'dat'], title: T('৩. আর্টিকেল ছাড়া: বিশেষণ নিজেই der, die, das-এর অক্ষর নেয়', '3. Without an article: the adjective takes the letters of der, die, das'), rows: [
        [NOM, 'guter Kaffee|ভালো কফি|good coffee', 'frische Milch|তাজা দুধ|fresh milk', 'kaltes Wasser|ঠান্ডা পানি|cold water', 'nette Leute|ভালো মানুষ|nice people'],
        [AKK, 'guten Kaffee|ভালো কফি|good coffee', 'frische Milch|তাজা দুধ|fresh milk', 'kaltes Wasser|ঠান্ডা পানি|cold water', 'nette Leute|ভালো মানুষকে|nice people'],
        [DAT, 'gutem Kaffee|ভালো কফি (দিয়ে)|good coffee', 'frischer Milch|তাজা দুধ (দিয়ে)|fresh milk', 'kaltem Wasser|ঠান্ডা পানি (দিয়ে)|cold water', 'netten Leuten|ভালো মানুষের (সাথে)|nice people'],
      ] },
    ],
    diff: T('একটা কথাই মনে রাখো: **der, die, das-এর শেষ অক্ষরটা একবার দেখাতেই হবে।** der neu**e** Job: der দেখিয়ে দিয়েছে, তাই শুধু -e। ein neu**er** Job: ein দেখায়নি, তাই বিশেষণ -er নেয়।', 'Just one idea: **the last letter of der, die, das has to be seen once.** der neu**e** Job: der has shown it, so only -e. ein neu**er** Job: ein has not, so the adjective takes -er.'),
    examples: [['Ich suche [akk|eine neue Wohnung].', 'আমি একটা নতুন বাসা খুঁজছি।', 'I am looking for a new flat.'], ['[nom|Mein neuer Chef] ist sehr nett.', 'আমার নতুন বস খুব ভালো।', 'My new boss is very nice.'], ['Wir wohnen in [dat|einem kleinen Dorf].', 'আমরা একটা ছোট গ্রামে থাকি।', 'We live in a small village.']],
    tip: T('Dativ, Genitiv আর বহুবচনে আর্টিকেল থাকলে **সবসময় -en**। অর্ধেক টেবিল এখানেই শেষ!', 'Dativ, Genitiv and plural after an article: **always -en**. That is half of the table done!'),
    quiz: [
      q('Das ist ein ___ Film.', ['guter', 'gute', 'guten'], 0, 'der Film, ein কিছু দেখায় না: guter।', 'der Film, ein shows nothing: guter.'),
      q('Ich habe den ___ Film gesehen.', ['neue', 'neuen', 'neuer'], 1, 'Akkusativ maskulin: den neuen।', 'Akkusativ masculine: den neuen.'),
      q('Sie trägt ein ___ Kleid.', ['rote', 'roten', 'rotes'], 2, 'das Kleid: ein rotes Kleid।', 'das Kleid: ein rotes Kleid.'),
      q('Ich trinke gern ___ Tee.', ['schwarzer', 'schwarzen', 'schwarze'], 1, 'den Tee, আর্টিকেল নেই: schwarzen।', 'den Tee, no article: schwarzen.'),
      q('Wir helfen den ___ Nachbarn.', ['alten', 'alte', 'alter'], 0, 'Dativ বহুবচন: সবসময় -en।', 'Dativ plural: always -en.'),
    ],
    more: { rules: ['adj', 'kasus'], topics: ['a2-g-adjektiv', 'b1-g-ndekl'] }, find: /(?<=\s)(eine[nmr]?|den|dem) [a-zäöüß]+en? [A-ZÄÖÜ][a-zäöüß]+/,
  },
  {
    id: 'b1-n-deklination', lvl: 'b1', group: 'wer', de: 'n-Deklination', forms: 'der Kollege → den Kollegen', title: T('যে পুরুষবাচক শব্দে -n জোড়ে', 'Masculine nouns that add -n'),
    tables: [
      { by: 'row', c: ['nom', 'akk', 'dat', 'gen'], heads: ['Kollege|সহকর্মী|colleague', 'Nachbar|প্রতিবেশী|neighbour', 'Herr|জনাব, ভদ্রলোক|Mr, gentleman', 'Student|ছাত্র|student'], rows: [
        [NOM, 'der Kollege|সহকর্মী|the colleague', 'der Nachbar|প্রতিবেশী|the neighbour', 'der Herr|ভদ্রলোক|the gentleman', 'der Student|ছাত্রটা|the student'],
        [AKK, 'den Kollegen|সহকর্মীকে|the colleague', 'den Nachbarn|প্রতিবেশীকে|the neighbour', 'den Herrn|ভদ্রলোককে|the gentleman', 'den Studenten|ছাত্রটাকে|the student'],
        [DAT, 'dem Kollegen|সহকর্মীকে, তার (সাথে)|the colleague', 'dem Nachbarn|প্রতিবেশীকে, তার (সাথে)|the neighbour', 'dem Herrn|ভদ্রলোককে, তার (সাথে)|the gentleman', 'dem Studenten|ছাত্রটাকে, তার (সাথে)|the student'],
        [GEN, 'des Kollegen|সহকর্মীর|the colleague’s', 'des Nachbarn|প্রতিবেশীর|the neighbour’s', 'des Herrn|ভদ্রলোকের|the gentleman’s', 'des Studenten|ছাত্রটার|the student’s'],
      ] },
      { title: T('কোন শব্দগুলো?', 'Which nouns?'), heads: ['Regel|নিয়ম|rule', 'Beispiele|উদাহরণ|examples'], c: ['', 'akk'], rows: [
        ['', '-e (Person, Tier)|মানুষ বা প্রাণী, শেষে -e|a person or animal ending in -e', 'der Junge, der Kunde, der Löwe|ছেলে, ক্রেতা, সিংহ|boy, customer, lion'],
        ['', '-ent, -ant, -ist, -at|বিদেশি শেষ, মানুষ|foreign endings, people', 'der Patient, der Polizist, der Soldat|রোগী, পুলিশ, সৈনিক|patient, police officer, soldier'],
        ['', 'ohne Endung|শেষ দেখে বোঝা যায় না|no special ending', 'der Mensch, der Herr, der Nachbar|মানুষ, জনাব, প্রতিবেশী|human being, Mr, neighbour'],
        ['', 'Name, Gedanke|এগুলোর Genitiv-এ -ns|Genitiv with -ns', 'des Namens, des Gedankens|নামের, ভাবনার|of the name, of the thought'],
      ] },
    ],
    diff: T('**den Kollegen** একজন, **die Kollegen** অনেকজন। শব্দটা একই, আর্টিকেল দেখে বোঝো। Herr-এ একজন হলে **Herrn**, অনেক হলে **Herren**।', '**den Kollegen** is one, **die Kollegen** are many. The noun looks the same, the article tells you. Herr: one is **Herrn**, many are **Herren**.'),
    examples: [['Ich frage [akk|den Nachbarn].', 'আমি প্রতিবেশীকে জিজ্ঞেস করি।', 'I ask the neighbour.'], ['Kennen Sie [akk|Herrn Yilmaz]?', 'আপনি কি হের ইলমাজকে চেনেন?', 'Do you know Mr Yilmaz?'], ['Ich arbeite mit [dat|einem netten Kollegen] zusammen.', 'আমি একজন ভালো সহকর্মীর সাথে কাজ করি।', 'I work with a nice colleague.']],
    tip: T('শুধু **der** শব্দ, আর প্রায় সবই মানুষ বা প্রাণী। Nominativ একজন ছাড়া সব জায়গায় -(e)n।', 'Only **der** words, and nearly all are people or animals. Everywhere -(e)n except in the Nominativ singular.'),
    quiz: [
      q('Ich helfe einem ___.', ['Kunde', 'Kunden', 'Kundes'], 1, 'der Kunde, Dativ: dem Kunden।', 'der Kunde, Dativ: dem Kunden.'),
      q('Guten Tag, ___ Weber!', ['Herren', 'Herrn', 'Herr'], 2, 'সম্বোধন Nominativ: Herr Weber।', 'Addressing someone is Nominativ: Herr Weber.'),
      q('Der ___ wohnt oben.', ['Student', 'Studenten', 'Studentes'], 0, 'কর্তা, একজন: der Student।', 'Subject, one person: der Student.'),
      q('Siehst du den ___ dort?', ['Junge', 'Jungen', 'Junges'], 1, 'Akkusativ: den Jungen।', 'Akkusativ: den Jungen.'),
      q('Das ist das Auto meines ___.', ['Nachbar', 'Nachbarns', 'Nachbarn'], 2, 'Genitiv-এও -n: meines Nachbarn।', 'Also -n in the Genitiv: meines Nachbarn.'),
    ],
    more: { rules: ['ndekl'], topics: ['b1-g-ndekl'] }, find: /(?<=\s)(den|dem|einen|einem) (Kollegen|Nachbarn|Kunden|Herrn|Jungen|Menschen)|Herrn [A-Z][a-zäöüß]+/,
  },
  {
    id: 'b1-nominal', lvl: 'b1', group: 'wer', de: 'Nominalisierte Adjektive', forms: 'der Bekannte · etwas Neues', title: T('বিশেষণ যখন বিশেষ্য হয়', 'Adjectives used as nouns'),
    tables: [
      { title: T('মানুষ: শেষটা বিশেষণের মতোই বদলায়', 'People: the ending changes as with any adjective'), heads: ['Mann|ছেলে, পুরুষ|man', 'Frau|মেয়ে, মহিলা|woman', 'Plural|বহুবচন|plural'], c: ['', '', ''], rows: [
        ['', 'der Bekannte|পরিচিত লোকটা|the acquaintance (m)', 'die Bekannte|পরিচিত মহিলাটা|the acquaintance (f)', 'die Bekannten|পরিচিতরা|the acquaintances'],
        ['', 'ein Bekannter|একজন পরিচিত লোক|an acquaintance (m)', 'eine Bekannte|একজন পরিচিত মহিলা|an acquaintance (f)', 'viele Bekannte|অনেক পরিচিত মানুষ|many acquaintances'],
        ['', 'ein Deutscher|একজন জার্মান (পুরুষ)|a German man', 'eine Deutsche|একজন জার্মান (মহিলা)|a German woman', 'die Deutschen|জার্মানরা|the Germans'],
        ['', 'mit einem Verwandten|এক আত্মীয়ের সাথে (পুরুষ)|with a relative (m)', 'mit einer Verwandten|এক আত্মীয়ার সাথে|with a relative (f)', 'mit meinen Verwandten|আমার আত্মীয়দের সাথে|with my relatives'],
      ] },
      { title: T('জিনিস: etwas, nichts, viel, alles', 'Things: etwas, nichts, viel, alles'), heads: ['Wort davor|আগের শব্দ|word before', EX], c: ['', 'nom'], rows: [
        ['', 'etwas|কিছু একটা|something', 'etwas Neues|নতুন কিছু|something new'], ['', 'nichts|কিছুই না|nothing', 'nichts Besonderes|বিশেষ কিছু না|nothing special'],
        ['', 'viel|অনেক|a lot', 'viel Gutes|অনেক ভালো কিছু|a lot of good things'], ['', 'alles|সবকিছু|everything', 'alles Gute|সব ভালো হোক, শুভেচ্ছা|all the best'],
      ] },
    ],
    diff: T('**ein Bekannter** (ein কিছু দেখায় না, তাই -er), কিন্তু **der Bekannte**। etwas, nichts, viel-এর পরে **-es**, শুধু alles-এর পরে **-e**: etwas Gut**es**, alles Gut**e**।', '**ein Bekannter** (ein shows nothing, so -er), but **der Bekannte**. After etwas, nichts, viel **-es**, only after alles **-e**: etwas Gut**es**, alles Gut**e**.'),
    examples: [['Gestern habe ich [akk|einen Bekannten] getroffen.', 'গতকাল এক পরিচিত লোকের সাথে দেখা হয়েছে।', 'Yesterday I met an acquaintance.'], ['Gibt es [akk|etwas Neues]?', 'নতুন কিছু আছে?', 'Is there any news?'], ['Ich wünsche dir [akk|alles Gute]!', 'তোমার সব ভালো হোক!', 'I wish you all the best!']],
    tip: T('মনে মনে Mann বা Frau বসাও: ein bekannter (Mann) → ein Bekannter। শেষটা ঠিক, শুধু অক্ষরটা বড়।', 'Think of Mann or Frau after it: ein bekannter (Mann) → ein Bekannter. Same ending, just a capital letter.'),
    quiz: [
      q('Mein Nachbar ist ___.', ['Deutsche', 'Deutscher', 'Deutschen'], 1, 'পুরুষ, আর্টিকেল নেই: Deutscher।', 'A man, no article: Deutscher.'),
      q('Ich habe nichts ___ gehört.', ['Neues', 'Neue', 'Neuen'], 0, 'nichts-এর পরে -es।', 'nichts takes -es.'),
      q('Alles ___ zum Geburtstag!', ['Gutes', 'Guter', 'Gute'], 2, 'alles-এর পরে -e।', 'alles takes -e.'),
      q('Sie wohnt bei ihren ___.', ['Verwandte', 'Verwandten', 'Verwandter'], 1, 'Dativ বহুবচন: -en।', 'Dativ plural: -en.'),
      q('Eine ___ hat mir geholfen.', ['Bekannte', 'Bekannter', 'Bekannten'], 0, 'মহিলা, eine: Bekannte।', 'A woman, eine: Bekannte.'),
    ],
    more: { rules: ['nomenadj'], topics: ['b1-g-nomen'] }, find: /(?<=\s)(etwas|nichts|viel) [A-ZÄÖÜ][a-zäöüß]+es(?=[\s.,!?])|(?<=\s)Bekannte[nr]?(?=[\s.,!?])/,
  },
  {
    id: 'b1-genitiv', lvl: 'b1', group: 'wer', de: 'Genitiv und Präpositionen mit Genitiv', forms: 'wegen · trotz · während', title: T('কার, আর কারণ-সময় বোঝানো Präposition', 'Whose, and prepositions with the Genitiv'),
    tables: [
      { by: 'row', c: ['gen', 'gen', 'gen'], heads: GENUS, rows: [
        ['bestimmt|নির্দিষ্ট|definite', 'des Mannes|লোকটার|the man’s', 'der Frau|মহিলাটার|the woman’s', 'des Kindes|বাচ্চাটার|the child’s', 'der Leute|মানুষগুলোর|the people’s'],
        ['ein|একটা|a', 'eines Mannes|একজন লোকের|a man’s', 'einer Frau|একজন মহিলার|a woman’s', 'eines Kindes|একটা বাচ্চার|a child’s', 'von Leuten|মানুষের|of people'],
        ['mein|আমার|my', 'meines Chefs|আমার বসের|my boss’s', 'meiner Mutter|আমার মায়ের|my mother’s', 'meines Autos|আমার গাড়ির|my car’s', 'meiner Eltern|আমার বাবা-মায়ের|my parents’'],
      ] },
      { title: T('Genitiv চায় এমন Präposition', 'Prepositions with the Genitiv'), heads: ['Präposition|অর্থ|meaning', EX], c: ['', 'gen'], rows: [
        ['', 'wegen|কারণে|because of', 'wegen des Regens|বৃষ্টির কারণে|because of the rain'], ['', 'trotz|সত্ত্বেও|in spite of', 'trotz der Kälte|ঠান্ডা সত্ত্বেও|in spite of the cold'],
        ['', 'während|চলাকালীন|during', 'während der Pause|বিরতির সময়|during the break'], ['', 'statt|বদলে|instead of', 'statt eines Autos|একটা গাড়ির বদলে|instead of a car'],
        ['', 'innerhalb|ভেতরে, মধ্যে|within', 'innerhalb einer Woche|এক সপ্তাহের মধ্যে|within a week'], ['', 'außerhalb|বাইরে|outside', 'außerhalb der Stadt|শহরের বাইরে|outside the city'],
      ] },
    ],
    diff: T('**wegen** = এই কারণে, **trotz** = এটা থাকলেও। Wegen des Regens bleibe ich zu Hause. **Trotz** des Regens gehe ich spazieren.', '**wegen** = for this reason, **trotz** = although it is so. Wegen des Regens bleibe ich zu Hause. **Trotz** des Regens gehe ich spazieren.'),
    examples: [['Das ist das Büro [gen|meines Chefs].', 'এটা আমার বসের অফিস।', 'This is my boss’s office.'], ['Wegen [gen|des Wetters] fahren wir nicht.', 'আবহাওয়ার কারণে আমরা যাচ্ছি না।', 'We are not going because of the weather.'], ['Während [gen|der Arbeit] habe ich mein Handy aus.', 'কাজের সময় আমার ফোন বন্ধ থাকে।', 'During work my phone is off.']],
    tip: T('der আর das → **des + -(e)s**: দুই জায়গায় s! die আর বহুবচন → **der**, শব্দে কিছু জোড়ে না। মুখে শুনবে "wegen dem Regen", পরীক্ষায় লিখবে wegen des Regens।', 'der and das → **des + -(e)s**: s twice! die and plural → **der**, nothing added to the noun. You will hear "wegen dem Regen", but write wegen des Regens in the exam.'),
    quiz: [
      q('Das ist die Tasche ___ Mutter.', ['meine', 'meiner', 'meines'], 1, 'die Mutter, Genitiv: meiner।', 'die Mutter, Genitiv: meiner.'),
      q('___ des Staus kam ich zu spät.', ['Wegen', 'Trotz', 'Statt'], 0, 'যানজটই কারণ: wegen।', 'The traffic jam is the reason: wegen.'),
      q('Während ___ Films schläft er immer ein.', ['der', 'dem', 'des'], 2, 'der Film, Genitiv: des Films।', 'der Film, Genitiv: des Films.'),
      q('___ des schlechten Wetters gingen wir schwimmen.', ['Wegen', 'Trotz', 'Innerhalb'], 1, 'খারাপ আবহাওয়া থাকলেও: trotz।', 'In spite of the bad weather: trotz.'),
      q('Der Name des ___ ist Ben.', ['Kindes', 'Kind', 'Kinder'], 0, 'des + -es: des Kindes।', 'des + -es: des Kindes.'),
    ],
    more: { rules: ['genitiv'], topics: ['b1-g-genitiv'] }, find: /(?<![A-Za-zäöü])([Ww]egen|[Tt]rotz|[Ww]ährend) (des|der|meine[sr]|eine[sr])/,
  },
  {
    id: 'b1-relativ', lvl: 'b1', group: 'wer', de: 'Relativpronomen und Relativsätze', forms: 'der · den · dem · dessen · was · wo', title: T('যে, যাকে, যার: কোনটার কথা বলছি', 'Who, which, whose: saying which one'),
    tables: [
      { ...CASES, rows: [
        [NOM, 'der|যে|who, which', 'die|যে|who, which', 'das|যে, যেটা|who, which', 'die|যারা, যেগুলো|who, which'],
        [AKK, 'den|যাকে, যেটা|whom, which', 'die|যাকে, যেটা|whom, which', 'das|যাকে, যেটা|whom, which', 'die|যাদেরকে, যেগুলো|whom, which'],
        [DAT, 'dem|যাকে, যার (সাথে)|to whom, whom', 'der|যাকে, যার (সাথে)|to whom, whom', 'dem|যাকে, যার (সাথে)|to whom, whom', 'denen|যাদেরকে, যাদের (সাথে)|to whom, whom'],
        [GEN, 'dessen|যার|whose', 'deren|যার|whose', 'dessen|যার|whose', 'deren|যাদের|whose'],
      ] },
      { title: T('was আর wo', 'was and wo'), heads: ['Wort|শব্দ|word', EX], c: ['', ''], rows: [
        ['', 'was|যা (alles, etwas, nichts, das-এর পরে)|that (after alles, etwas, nichts, das)', 'alles, was ich brauche|আমার যা যা দরকার|everything that I need'],
        ['', 'wo|যেখানে (জায়গার পরে)|where (after a place)', 'die Stadt, wo ich wohne|যে শহরে আমি থাকি|the city where I live'],
      ] },
    ],
    diff: T('**লিঙ্গ আসে আগের শব্দ থেকে, Kasus আসে নিজের বাক্য থেকে।** der Mann, **der** dort steht (সে দাঁড়ায়) · der Mann, **den** ich kenne (আমি তাকে চিনি) · der Mann, **dem** ich helfe (আমি তাকে সাহায্য করি)।', '**The gender comes from the word before, the case from its own clause.** der Mann, **der** dort steht (he stands) · der Mann, **den** ich kenne (I know him) · der Mann, **dem** ich helfe (I help him).'),
    examples: [['Das ist der Kollege, [nom|der] mir geholfen hat.', 'এ সেই সহকর্মী, যে আমাকে সাহায্য করেছে।', 'This is the colleague who helped me.'], ['Der Film, [akk|den] wir gesehen haben, war toll.', 'আমরা যে সিনেমাটা দেখেছি, দারুণ ছিল।', 'The film that we saw was great.'], ['Die Leute, mit [dat|denen] ich arbeite, sind nett.', 'যাদের সাথে আমি কাজ করি, তারা ভালো।', 'The people I work with are nice.']],
    tip: T('রূপগুলো der, die, das-এর মতোই। আলাদা শুধু তিনটা: **denen, dessen, deren**। আর ক্রিয়া যায় **একদম শেষে**।', 'The forms are the same as der, die, das. Only these differ: **denen, dessen, deren**. And the verb goes to the **very end**.'),
    quiz: [
      q('Der Mann, ___ dort steht, ist mein Chef.', ['den', 'der', 'dem'], 1, 'সে দাঁড়িয়ে আছে, কর্তা: der।', 'He is standing, the subject: der.'),
      q('Die Tasche, ___ ich gekauft habe, war teuer.', ['die', 'der', 'das'], 0, 'die Tasche, Akkusativ: die।', 'die Tasche, Akkusativ: die.'),
      q('Das ist die Frau, ___ ich geholfen habe.', ['die', 'den', 'der'], 2, 'helfen + Dativ, die Frau → der।', 'helfen + Dativ, die Frau → der.'),
      q('Das ist alles, ___ ich weiß.', ['das', 'was', 'wo'], 1, 'alles-এর পরে was।', 'was after alles.'),
      q('Der Nachbar, ___ Hund immer bellt, zieht um.', ['dessen', 'deren', 'der'], 0, 'যার কুকুর, der Nachbar → dessen।', 'whose dog, der Nachbar → dessen.'),
    ],
    more: { rules: ['relativ', 'werwas'], topics: ['b1-g-relativ', 'b1-g-waswo'] }, find: /(?<=[a-zäöüß], )((mit|von|bei|für|auf) )?(die|das|den|dem|der|denen) (ich|du|er|sie|wir|man|Sie|Rafi|Tom|Lina|mich|mir|dir|dich) [^,.!?]+(?=[,.!?])|(alles|etwas|nichts), was [^,.!?]+/,
  },
  {
    id: 'b1-reflexiv', lvl: 'b1', group: 'wer', de: 'Reflexive Verben und Reflexivpronomen', forms: 'ich freue mich · ich wasche mir die Hände', title: T('নিজেকে, নিজের: sich দিয়ে ক্রিয়া', 'Myself, yourself: verbs with sich'),
    tables: [
      { heads: [AKK, 'Dativ|নিজের জন্য, নিজের কিছু|for oneself, one’s own'], c: ['akk', 'dat'], rows: [
        ['ich|আমি|I', 'mich|নিজেকে (আমি)|myself', 'mir|নিজের (আমি)|(to) myself'], ['du|তুমি|you', 'dich|নিজেকে (তুমি)|yourself', 'dir|নিজের (তুমি)|(to) yourself'],
        ['er / sie / es|সে / এটা|he / she / it', 'sich|নিজেকে (সে)|himself, herself', 'sich|নিজের (সে)|(to) himself, herself'], ['wir|আমরা|we', 'uns|নিজেদেরকে (আমরা)|ourselves', 'uns|নিজেদের (আমরা)|(to) ourselves'],
        ['ihr|তোমরা|you all', 'euch|নিজেদেরকে (তোমরা)|yourselves', 'euch|নিজেদের (তোমরা)|(to) yourselves'], ['sie / Sie|তারা / আপনি|they / you (formal)', 'sich|নিজেদেরকে, নিজেকে|themselves, yourself', 'sich|নিজেদের, নিজের|(to) themselves, yourself'],
      ] },
      { title: T('রোজ লাগে এমন ক্রিয়া', 'Verbs you need every day'), heads: ['Verb|ক্রিয়া|verb', EX], c: ['', ''], rows: [
        ['', 'sich freuen über|কিছু পেয়ে খুশি হওয়া|to be happy about', 'Ich freue mich über das Geschenk.|উপহারটা পেয়ে আমি খুশি।|I am happy about the present.'],
        ['', 'sich freuen auf|সামনের কিছুর অপেক্ষায় খুশি থাকা|to look forward to', 'Ich freue mich auf den Urlaub.|ছুটির অপেক্ষায় আছি।|I am looking forward to the holiday.'],
        ['', 'sich fühlen|বোধ করা|to feel', 'Ich fühle mich heute besser.|আজ আমার ভালো লাগছে।|I feel better today.'],
        ['', 'sich bewerben um|আবেদন করা|to apply for', 'Sie bewirbt sich um eine Stelle.|সে একটা চাকরির আবেদন করছে।|She is applying for a job.'],
        ['', 'sich beschweren|অভিযোগ করা|to complain', 'Er beschwert sich beim Chef.|সে বসের কাছে অভিযোগ করছে।|He is complaining to the boss.'],
        ['', 'sich etwas merken|মনে রাখা|to remember, memorise', 'Ich merke mir die Nummer.|আমি নম্বরটা মনে রাখি।|I memorise the number.'],
      ] },
    ],
    diff: T('বাক্যে **আরেকটা জিনিস** থাকলে Dativ: Ich wasche **mich**. (নিজেকে) · Ich wasche **mir** die Hände. (হাত)। পার্থক্য শুধু ich আর du-তে দেখা যায়, বাকি সব একই।', 'If there is **another object**, use the Dativ: Ich wasche **mich**. (myself) · Ich wasche **mir** die Hände. (my hands). You only see it with ich and du, all others are the same.'),
    examples: [['Ich freue [akk|mich] auf das Wochenende.', 'আমি সপ্তাহান্তের অপেক্ষায় আছি।', 'I am looking forward to the weekend.'], ['Hast du [dat|dir] die Zähne geputzt?', 'তুমি কি দাঁত মেজেছ?', 'Have you brushed your teeth?'], ['Wir treffen [akk|uns] um acht.', 'আমাদের আটটায় দেখা হচ্ছে।', 'We are meeting at eight.']],
    tip: T('**auf** = সামনে (তারিখ আসছে), **über** = হাতে পেয়ে গেছ। sich শুধু er, sie, es, sie, Sie-তে।', '**auf** = it is still coming, **über** = you already have it. sich only with er, sie, es, sie, Sie.'),
    quiz: [
      q('Ich interessiere ___ für Musik.', ['mich', 'mir', 'sich'], 0, 'আর কোনো object নেই: mich।', 'No other object: mich.'),
      q('Zieh ___ eine Jacke an!', ['dich', 'dir', 'sich'], 1, 'eine Jacke আছে, তাই Dativ: dir।', 'There is eine Jacke, so Dativ: dir.'),
      q('Er beeilt ___ nie.', ['ihn', 'ihm', 'sich'], 2, 'er → sich।', 'er → sich.'),
      q('Ich freue mich ___ deinen Besuch nächste Woche.', ['auf', 'über', 'für'], 0, 'এখনও আসেনি: auf।', 'It is still coming: auf.'),
      q('Habt ihr ___ schon entschieden?', ['sich', 'euch', 'uns'], 1, 'ihr → euch।', 'ihr → euch.'),
    ],
    more: { rules: ['reflex'], topics: ['a2-g-reflexiv'] }, find: /(?<=\s)(sich)(?=[\s.,!?])/,
  },
  {
    id: 'b1-indefinit', lvl: 'b1', group: 'wer', de: 'Indefinitpronomen', forms: 'man · jemand · niemand · irgend-', title: T('কেউ, কেউ না, যেকোনো একটা', 'Someone, no one, some … or other'),
    tables: [
      { by: 'row', c: ['nom', 'akk', 'dat'], heads: ['man|মানুষ, যে কেউ|one, people', 'jemand|কেউ একজন|someone', 'niemand|কেউ না|no one'], rows: [
        [NOM, 'man|মানুষ, যে কেউ|one, people', 'jemand|কেউ একজন|someone', 'niemand|কেউ না|no one'],
        [AKK, 'einen|মানুষকে|one', 'jemanden|কাউকে|someone', 'niemanden|কাউকে না|no one'],
        [DAT, 'einem|মানুষকে, তার জন্য|(to) one', 'jemandem|কাউকে, কারও (সাথে)|(to) someone', 'niemandem|কাউকে না, কারও (সাথে) না|(to) no one'],
      ] },
      { title: T('irgend-: ঠিক জানি না কোনটা', 'irgend-: I do not know exactly which'), heads: ['Frage|প্রশ্ন|question', 'irgend-|কোনো একটা|some, any', 'Gegenteil|উল্টো|opposite'], c: ['', 'nom', ''], rows: [
        ['', 'wer?|কে?|who?', 'irgendwer|কেউ একজন|someone or other', 'niemand|কেউ না|no one'], ['', 'was?|কী?|what?', 'irgendwas|কিছু একটা|something or other', 'nichts|কিছু না|nothing'],
        ['', 'wo?|কোথায়?|where?', 'irgendwo|কোথাও একটা|somewhere', 'nirgendwo|কোথাও না|nowhere'], ['', 'wann?|কখন?|when?', 'irgendwann|কোনো এক সময়|some day', 'nie|কখনও না|never'],
        ['', 'wie?|কীভাবে?|how?', 'irgendwie|কোনোভাবে|somehow', 'gar nicht|একদম না|not at all'],
      ] },
    ],
    diff: T('**jemand** = একজন মানুষ, কে জানি না। **man** = সব মানুষ, নিয়ম: Hier darf **man** nicht rauchen. **irgendjemand** = যে-ই হোক, কিছু যায় আসে না।', '**jemand** = one person, I do not know who. **man** = people in general, a rule: Hier darf **man** nicht rauchen. **irgendjemand** = anyone at all, it does not matter.'),
    examples: [['[nom|Jemand] hat für dich angerufen.', 'কেউ একজন তোমাকে ফোন করেছিল।', 'Someone called for you.'], ['Ich kenne hier [akk|niemanden].', 'আমি এখানে কাউকে চিনি না।', 'I do not know anyone here.'], ['Wir sehen uns [nom|irgendwann] wieder.', 'কোনো এক সময় আমাদের আবার দেখা হবে।', 'We will meet again some day.']],
    tip: T('শেষটা er-এর মতো: jemand**en** (ihn → -n), jemand**em** (ihm → -m)। না বোঝাতে সামনে **n** বসে: jemand → **n**iemand, irgendwo → **n**irgendwo।', 'The endings follow er: jemand**en** (ihn → -n), jemand**em** (ihm → -m). For "no" put an **n** in front: jemand → **n**iemand, irgendwo → **n**irgendwo.'),
    quiz: [
      q('Hast du ___ gesehen?', ['jemand', 'jemanden', 'jemandem'], 1, 'sehen + Akkusativ: jemanden।', 'sehen + Akkusativ: jemanden.'),
      q('Hier darf ___ nicht parken.', ['man', 'jemand', 'einen'], 0, 'সবার জন্য নিয়ম: man।', 'A rule for everybody: man.'),
      q('Ich habe mit ___ gesprochen.', ['niemand', 'niemanden', 'niemandem'], 2, 'mit + Dativ: niemandem।', 'mit + Dativ: niemandem.'),
      q('Der Schlüssel muss ___ hier sein.', ['irgendwann', 'irgendwo', 'irgendwer'], 1, 'জায়গা: irgendwo।', 'A place: irgendwo.'),
      q('___ möchte ich nach Japan reisen.', ['Irgendwann', 'Irgendwer', 'Irgendwas'], 0, 'সময়: irgendwann।', 'Time: irgendwann.'),
    ],
    more: { rules: ['irgend'], topics: ['b1-g-irgend'] }, find: /(?<![A-Za-zäöü])([Jj]emand(en|em)?|[Nn]iemand(en|em)?|[Ii]rgend[a-z]+)/,
  },
  // ---------- verbs ----------
  {
    id: 'b1-praeteritum', lvl: 'b1', group: 'verb', de: 'Präteritum', forms: 'machte · ging · dachte', title: T('লেখার অতীত কাল', 'The past tense for writing'),
    tables: [
      { heads: ['regelmäßig|নিয়মিত: -te|regular: -te', 'unregelmäßig|অনিয়মিত: স্বর বদলায়|irregular: vowel changes', 'gemischt|মিশ্র: স্বর বদলায় + -te|mixed: vowel changes + -te'], c: ['verb', 'verb', 'verb'], rows: [
        ['ich|আমি|I', 'machte|করেছিলাম|made, did', 'ging|গিয়েছিলাম|went', 'dachte|ভেবেছিলাম|thought'], ['du|তুমি|you', 'machtest|করেছিলে|made, did', 'gingst|গিয়েছিলে|went', 'dachtest|ভেবেছিলে|thought'],
        ['er / sie / es|সে / এটা|he / she / it', 'machte|করেছিল|made, did', 'ging|গিয়েছিল|went', 'dachte|ভেবেছিল|thought'], ['wir|আমরা|we', 'machten|করেছিলাম|made, did', 'gingen|গিয়েছিলাম|went', 'dachten|ভেবেছিলাম|thought'],
        ['ihr|তোমরা|you all', 'machtet|করেছিলে|made, did', 'gingt|গিয়েছিলে|went', 'dachtet|ভেবেছিলে|thought'], ['sie / Sie|তারা / আপনি|they / you (formal)', 'machten|করেছিল, করেছিলেন|made, did', 'gingen|গিয়েছিল, গিয়েছিলেন|went', 'dachten|ভেবেছিল, ভেবেছিলেন|thought'],
      ] },
      { title: T('সবচেয়ে দরকারি অনিয়মিত রূপ (er)', 'The most useful irregular forms (er)'), heads: ['Infinitiv|মূল রূপ|infinitive', 'Präteritum|অতীত|past', 'Infinitiv|মূল রূপ|infinitive', 'Präteritum|অতীত|past'], c: ['', 'verb', '', 'verb'], rows: [
        ['', 'kommen|আসা|to come', 'kam|এসেছিল|came', 'finden|পাওয়া|to find', 'fand|পেয়েছিল|found'], ['', 'sehen|দেখা|to see', 'sah|দেখেছিল|saw', 'bleiben|থাকা|to stay', 'blieb|থেকেছিল|stayed'],
        ['', 'geben|দেওয়া|to give', 'gab|দিয়েছিল|gave', 'fahren|গাড়িতে যাওয়া|to go, drive', 'fuhr|গাড়িতে গিয়েছিল|went, drove'], ['', 'sprechen|কথা বলা|to speak', 'sprach|কথা বলেছিল|spoke', 'schreiben|লেখা|to write', 'schrieb|লিখেছিল|wrote'],
        ['', 'nehmen|নেওয়া|to take', 'nahm|নিয়েছিল|took', 'stehen|দাঁড়ানো|to stand', 'stand|দাঁড়িয়েছিল|stood'], ['', 'wissen|জানা|to know', 'wusste|জানত|knew', 'bringen|আনা|to bring', 'brachte|এনেছিল|brought'],
      ] },
    ],
    diff: T('অর্থ একই, জায়গা আলাদা। **Perfekt** = মুখে আর মেসেজে: Ich **bin** nach Hause **gegangen**. **Präteritum** = গল্প, খবর, চিঠি: Er **ging** nach Hause. শুধু **sein, haben, Modalverben, es gab** মুখেও Präteritum-এ চলে।', 'Same meaning, different place. **Perfekt** = talking and messages: Ich **bin** nach Hause **gegangen**. **Präteritum** = stories, news, letters: Er **ging** nach Hause. Only **sein, haben, modal verbs, es gab** are also spoken in the Präteritum.'),
    examples: [['Er [verb|kam] spät nach Hause.', 'সে দেরিতে বাসায় এসেছিল।', 'He came home late.'], ['Wir [verb|warteten] eine Stunde auf den Bus.', 'আমরা বাসের জন্য এক ঘণ্টা অপেক্ষা করেছিলাম।', 'We waited an hour for the bus.'], ['Es [verb|gab] keine Karten mehr.', 'আর কোনো টিকিট ছিল না।', 'There were no tickets left.']],
    tip: T('ich আর er **সবসময় এক রূপ**, শেষে কখনও -t না: ich ging, er ging। শেষে -t বা -d থাকলে মাঝে e: arbeite**te**, warte**te**।', 'ich and er **always have the same form**, never with -t: ich ging, er ging. Stems in -t or -d add an e: arbeite**te**, warte**te**.'),
    quiz: [
      q('Gestern ___ er sehr müde.', ['war', 'wart', 'ist'], 0, 'sein: er war।', 'sein: er war.'),
      q('Sie ___ einen Brief.', ['schreibte', 'schrieb', 'schriebt'], 1, 'অনিয়মিত: schrieb।', 'Irregular: schrieb.'),
      q('Früher ___ ich in einer Fabrik.', ['arbeitet', 'arbeite', 'arbeitete'], 2, 'নিয়মিত, -t-এর পরে e: arbeitete।', 'Regular, e after -t: arbeitete.'),
      q('Wir ___ die Antwort nicht.', ['wussten', 'wissten', 'wusstet'], 0, 'wissen → wusste, wir wussten।', 'wissen → wusste, wir wussten.'),
      q('Der Zug ___ um neun Uhr ab.', ['fahrte', 'fuhr', 'fuhrt'], 1, 'fahren → fuhr, er-এ -t নেই।', 'fahren → fuhr, no -t with er.'),
    ],
    more: { rules: ['praet'], topics: ['b1-g-praeteritum'] }, find: /(?<=\s)(kam|ging|sah|gab|fand|blieb|dachte|wusste|stand|nahm|sagte|machte)(?=[\s.,!?])/,
  },
  {
    id: 'b1-plusquamperfekt', lvl: 'b1', group: 'verb', de: 'Plusquamperfekt', forms: 'ich hatte gegessen · ich war gegangen', title: T('অতীতেরও আগের অতীত', 'What had happened before'),
    tables: [
      { heads: ['mit haben|haben দিয়ে|with haben', 'mit sein|sein দিয়ে (যাওয়া, বদলানো)|with sein (moving, changing)'], c: ['verb', 'verb'], rows: [
        ['ich|আমি|I', 'ich hatte gegessen|আমি খেয়ে ফেলেছিলাম|I had eaten', 'ich war gegangen|আমি চলে গিয়েছিলাম|I had gone'], ['du|তুমি|you', 'du hattest gegessen|তুমি খেয়ে ফেলেছিলে|you had eaten', 'du warst gegangen|তুমি চলে গিয়েছিলে|you had gone'],
        ['er / sie / es|সে / এটা|he / she / it', 'er hatte gegessen|সে খেয়ে ফেলেছিল|he had eaten', 'er war gegangen|সে চলে গিয়েছিল|he had gone'], ['wir|আমরা|we', 'wir hatten gegessen|আমরা খেয়ে ফেলেছিলাম|we had eaten', 'wir waren gegangen|আমরা চলে গিয়েছিলাম|we had gone'],
        ['ihr|তোমরা|you all', 'ihr hattet gegessen|তোমরা খেয়ে ফেলেছিলে|you had eaten', 'ihr wart gegangen|তোমরা চলে গিয়েছিলে|you had gone'], ['sie / Sie|তারা / আপনি|they / you (formal)', 'sie hatten gegessen|তারা খেয়ে ফেলেছিল|they had eaten', 'sie waren gegangen|তারা চলে গিয়েছিল|they had gone'],
      ] },
      { title: T('কোনটা আগে, কোনটা পরে', 'What came first, what came next'), heads: ['zuerst|আগে ঘটেছে|first', 'danach|পরে ঘটেছে|afterwards'], c: ['verb', ''], rows: [
        ['', 'Nachdem ich gegessen hatte,|আমি খেয়ে ফেলার পরে|After I had eaten,', 'ging ich spazieren.|হাঁটতে গেলাম।|I went for a walk.'],
        ['', 'Der Bus war schon abgefahren,|বাসটা আগেই ছেড়ে গিয়েছিল|The bus had already left', 'als wir ankamen.|আমরা যখন পৌঁছালাম।|when we arrived.'],
      ] },
    ],
    diff: T('**Perfekt**: ich **habe** gegessen (আমি খেয়েছি)। **Plusquamperfekt**: ich **hatte** gegessen (অন্য একটা ঘটনার আগেই খেয়ে ফেলেছিলাম)। একা একা আসে না, দুটো অতীত ঘটনা লাগে।', '**Perfekt**: ich **habe** gegessen (I have eaten). **Plusquamperfekt**: ich **hatte** gegessen (I had eaten before something else happened). It needs two events in the past.'),
    examples: [['Der Film [verb|hatte] schon [verb|angefangen], als wir kamen.', 'আমরা আসার আগেই সিনেমা শুরু হয়ে গিয়েছিল।', 'The film had already started when we came.'], ['Nachdem er [verb|angerufen hatte], fuhr sie los.', 'সে ফোন করার পরে মেয়েটা রওনা দিল।', 'After he had called, she set off.'], ['Ich [verb|war] noch nie [verb|geflogen].', 'আমি তার আগে কখনও প্লেনে চড়িনি।', 'I had never flown before.']],
    tip: T('Perfekt বানাও, তারপর habe → **hatte**, bin → **war**। ব্যস! **nachdem** দেখলেই এই কালটা ভাবো।', 'Build the Perfekt, then habe → **hatte**, bin → **war**. Done! When you see **nachdem**, think of this tense.'),
    quiz: [
      q('Nachdem wir gegessen ___, gingen wir los.', ['haben', 'hatten', 'waren'], 1, 'gegessen + haben, আগে ঘটেছে: hatten।', 'gegessen + haben, it happened first: hatten.'),
      q('Der Zug ___ schon abgefahren.', ['war', 'hatte', 'wurde'], 0, 'abfahren + sein: war।', 'abfahren + sein: war.'),
      q('Ich war müde, weil ich schlecht geschlafen ___.', ['hatte', 'war', 'hätte'], 0, 'schlafen + haben: hatte।', 'schlafen + haben: hatte.'),
      q('Als sie kam, ___ wir schon gegangen.', ['hatten', 'wurden', 'waren'], 2, 'gehen + sein: waren।', 'gehen + sein: waren.'),
      q('Er hatte den Schlüssel ___.', ['vergisst', 'vergaß', 'vergessen'], 2, 'hatte + Partizip II: vergessen।', 'hatte + Partizip II: vergessen.'),
    ],
    more: { rules: ['plusquam', 'nebenvor'], topics: ['b1-g-plusquam'] }, find: /(?<=\s)(hatte[nst]?|war(en)?) (?!.*geboren)([^,.!?]* )?([a-zäöüß]*ge[a-zäöüß]+(t|en)|(ver|be|er)[a-zäöüß]+(t|en))(?=[,.!?])/,
  },
  {
    id: 'b1-futur', lvl: 'b1', group: 'verb', de: 'Futur I und werden', forms: 'ich werde anrufen', title: T('ভবিষ্যৎ, কথা দেওয়া, অনুমান; werden-এর তিন কাজ', 'Future, promises, guesses; the three jobs of werden'),
    tables: [
      { heads: ['werden|হবে (সাহায্যকারী)|will', EX], c: ['verb', ''], rows: [
        ['ich|আমি|I', 'werde|করব|will', 'Ich werde dich anrufen.|আমি তোমাকে ফোন করব।|I will call you.'], ['du|তুমি|you', 'wirst|করবে|will', 'Du wirst es schaffen.|তুমি পারবে।|You will make it.'],
        ['er / sie / es|সে / এটা|he / she / it', 'wird|করবে|will', 'Es wird morgen regnen.|কাল বৃষ্টি হবে।|It will rain tomorrow.'], ['wir|আমরা|we', 'werden|করব|will', 'Wir werden bald umziehen.|আমরা শিগগিরই বাসা বদলাব।|We will move soon.'],
        ['ihr|তোমরা|you all', 'werdet|করবে|will', 'Ihr werdet euch freuen.|তোমরা খুশি হবে।|You will be pleased.'], ['sie / Sie|তারা / আপনি|they / you (formal)', 'werden|করবে, করবেন|will', 'Sie werden von uns hören.|আপনি আমাদের খবর পাবেন।|You will hear from us.'],
      ] },
      { title: T('werden-এর তিন কাজ', 'The three jobs of werden'), heads: ['werden + …|সাথে কী আছে|with what', 'Bedeutung|অর্থ|meaning', EX], c: ['verb', '', ''], rows: [
        ['', 'werden + Infinitiv|মূল ক্রিয়া|infinitive', 'Zukunft, Vermutung|ভবিষ্যৎ, অনুমান|future, guess', 'Er wird wohl schlafen.|সে মনে হয় ঘুমাচ্ছে।|He is probably asleep.'],
        ['', 'werden + Partizip II|ge- রূপ|past participle', 'das ist Passiv|কে করছে জরুরি না|who does it is not important', 'Das Auto wird repariert.|গাড়িটা সারানো হচ্ছে।|The car is being repaired.'],
        ['', 'werden + Adjektiv, Nomen|বিশেষণ, বিশেষ্য|adjective, noun', 'eine Veränderung|বদলে যাওয়া|to become', 'Er wird Arzt.|সে ডাক্তার হবে।|He is going to be a doctor.'],
      ] },
    ],
    diff: T('সময় বলা থাকলে **Präsens**-ই যথেষ্ট: Morgen **fahre** ich nach Köln. **werden** লাগে কথা দিতে (Ich **werde** dir helfen!) আর অনুমানে (Er **wird** wohl krank sein)।', 'With a time word the **Präsens** is enough: Morgen **fahre** ich nach Köln. Use **werden** for promises (Ich **werde** dir helfen!) and guesses (Er **wird** wohl krank sein).'),
    examples: [['Ich [verb|werde] mich darum [verb|kümmern].', 'আমি ব্যাপারটা দেখব।', 'I will take care of it.'], ['Das [verb|wird] schon [verb|klappen].', 'হয়ে যাবে, চিন্তা কোরো না।', 'It will work out.'], ['Sie [verb|wird] wohl im Stau [verb|stehen].', 'সে মনে হয় যানজটে আটকে আছে।', 'She is probably stuck in traffic.']],
    tip: T('ich **will** = আমি চাই! আমি করব = ich **werde**। ইংরেজির will-এর ফাঁদে পোড়ো না।', 'ich **will** means I want! I will = ich **werde**. Do not fall into the English trap.'),
    quiz: [
      q('Ich ___ dir morgen helfen, versprochen!', ['werde', 'wird', 'wurde'], 0, 'কথা দেওয়া: ich werde।', 'A promise: ich werde.'),
      q('Du ___ das bestimmt schaffen.', ['werdest', 'wirst', 'wirdst'], 1, 'du wirst।', 'du wirst.'),
      q('Es ist acht. Er ___ wohl noch arbeiten.', ['werde', 'worden', 'wird'], 2, 'অনুমান: er wird wohl।', 'A guess: er wird wohl.'),
      q('Wir werden dich nie ___.', ['vergessen', 'vergisst', 'zu vergessen'], 0, 'werden + Infinitiv, zu ছাড়া।', 'werden + infinitive, without zu.'),
      q('Im Herbst ___ die Blätter gelb.', ['wird', 'werden', 'werdet'], 1, 'বদলে যাওয়া, বহুবচন: werden।', 'A change, plural: werden.'),
    ],
    more: { rules: ['futur', 'passiv'], topics: ['b1-g-futur'] }, find: /(?<![A-Za-zäöü])([Ww]erde|[Ww]irst|[Ww]ird|[Ww]erdet) .*[a-zäöüß]+en(?=[.!?])/,
  },
  {
    id: 'b1-konjunktiv', lvl: 'b1', group: 'verb', de: 'Konjunktiv II', forms: 'wäre · hätte · würde · könnte', title: T('ইচ্ছা, ভদ্র কথা, পরামর্শ, "যদি হতো"', 'Wishes, politeness, advice, "if it were"'),
    tables: [
      { heads: ['sein|হওয়া|to be', 'haben|থাকা|to have', 'werden|অন্য সব ক্রিয়ার জন্য|for all other verbs', 'können|পারা|can'], c: ['verb', 'verb', 'verb', 'verb'], rows: [
        ['ich|আমি|I', 'wäre|হতাম|would be', 'hätte|থাকত (আমার)|would have', 'würde|করতাম|would', 'könnte|পারতাম|could'], ['du|তুমি|you', 'wärst|হতে|would be', 'hättest|থাকত (তোমার)|would have', 'würdest|করতে|would', 'könntest|পারতে|could'],
        ['er / sie / es|সে / এটা|he / she / it', 'wäre|হতো|would be', 'hätte|থাকত (তার)|would have', 'würde|করত|would', 'könnte|পারত|could'], ['wir|আমরা|we', 'wären|হতাম|would be', 'hätten|থাকত (আমাদের)|would have', 'würden|করতাম|would', 'könnten|পারতাম|could'],
        ['ihr|তোমরা|you all', 'wärt|হতে|would be', 'hättet|থাকত (তোমাদের)|would have', 'würdet|করতে|would', 'könntet|পারতে|could'], ['sie / Sie|তারা / আপনি|they / you (formal)', 'wären|হতো, হতেন|would be', 'hätten|থাকত (তাদের, আপনার)|would have', 'würden|করত, করতেন|would', 'könnten|পারত, পারতেন|could'],
      ] },
      { title: T('কখন লাগে', 'When you need it'), heads: ['Wofür?|কী কাজে?|what for?', EX], c: ['', 'verb'], rows: [
        ['', 'höflich fragen|ভদ্রভাবে চাওয়া|asking politely', 'Könnten Sie mir helfen?|আমাকে একটু সাহায্য করতে পারবেন?|Could you help me?'],
        ['', 'einen Rat geben|পরামর্শ দেওয়া|giving advice', 'Du solltest zum Arzt gehen.|তোমার ডাক্তারের কাছে যাওয়া উচিত।|You should see a doctor.'],
        ['', 'sich etwas wünschen|কিছু চাওয়া, ইচ্ছা|wishing', 'Ich hätte gern mehr Zeit.|আমার আরও সময় থাকলে ভালো হতো।|I would like to have more time.'],
        ['', 'etwas ist nicht so|যদি হতো, কিন্তু না|if it were so, but it is not', 'Wenn ich reich wäre, würde ich reisen.|আমি ধনী হলে ঘুরে বেড়াতাম।|If I were rich, I would travel.'],
        ['', 'vorbei, leider|হয়ে গেছে, আফসোস|too late, regret', 'Ich hätte dich angerufen.|আমি তোমাকে ফোন করতাম।|I would have called you.'],
      ] },
    ],
    diff: T('**hatte** = আমার ছিল, **hätte** = আমার থাকলে (নেই!)। **war** = ছিল, **wäre** = হতো। **konnte** = পেরেছিলাম, **könnte** = পারতাম। দুটো ফোঁটা মানেই "সত্যি না"।', '**hatte** = I had, **hätte** = I would have (but I do not!). **war** = was, **wäre** = would be. **konnte** = was able to, **könnte** = could. The two dots mean "not real".'),
    examples: [['Wenn ich Zeit [verb|hätte], [verb|würde] ich mitkommen.', 'আমার সময় থাকলে আমি সাথে যেতাম।', 'If I had time, I would come along.'], ['An deiner Stelle [verb|würde] ich mit ihm reden.', 'তোমার জায়গায় আমি হলে তার সাথে কথা বলতাম।', 'If I were you, I would talk to him.'], ['[verb|Könnten] Sie das bitte wiederholen?', 'কথাটা কি আরেকবার বলবেন?', 'Could you repeat that, please?']],
    tip: T('sein, haben আর Modalverben নিজের রূপ নেয়, **বাকি সব ক্রিয়া würde + Infinitiv**। শিখতে হবে শুধু wäre, hätte, würde, könnte, müsste, sollte।', 'sein, haben and modal verbs have their own form, **all other verbs take würde + infinitive**. Just learn wäre, hätte, würde, könnte, müsste, sollte.'),
    quiz: [
      q('Wenn ich du ___, würde ich ja sagen.', ['wäre', 'war', 'bin'], 0, 'সত্যি না: wäre।', 'Not real: wäre.'),
      q('Ich ___ gern einen Kaffee, bitte.', ['hatte', 'hätte', 'würde'], 1, 'ভদ্রভাবে চাওয়া: hätte gern।', 'Ordering politely: hätte gern.'),
      q('Was ___ du an meiner Stelle machen?', ['wärst', 'hättest', 'würdest'], 2, 'würde + Infinitiv (machen)।', 'würde + infinitive (machen).'),
      q('___ Sie mir bitte das Formular schicken?', ['Könnten', 'Wären', 'Hätten'], 0, 'ভদ্র অনুরোধ + Infinitiv: Könnten।', 'Polite request + infinitive: Könnten.'),
      q('Du ___ weniger arbeiten. Du siehst müde aus.', ['solltest', 'wärst', 'hättest'], 0, 'পরামর্শ: solltest।', 'Advice: solltest.'),
    ],
    more: { rules: ['konj2', 'irreal', 'haettesollen'], topics: ['b1-g-konj2'] }, find: /(?<![A-Za-zäöü])([Ww]äre[nt]?|[Hh]ätte[nt]?|[Ww]ürde[nt]?|[Kk]önnte[nt]?|solltest)(?=[\s.,!?])/,
  },
  {
    id: 'b1-passiv', lvl: 'b1', group: 'verb', de: 'Passiv', forms: 'wird gebaut · wurde gebaut', title: T('কী হচ্ছে জরুরি, কে করছে না', 'What is done matters, not who does it'),
    tables: [
      { by: 'row', c: ['verb', 'verb', 'verb', 'verb'], heads: ['Beispiel|উদাহরণ|example', 'so geht es|কীভাবে বানায়|how to build it'], rows: [
        ['Präsens|এখন|now', 'Das Haus wird gebaut.|বাড়িটা বানানো হচ্ছে।|The house is being built.', 'wird + Partizip II|এখন wird|now: wird'],
        ['Präteritum|আগে (লেখা)|past (written)', 'Das Haus wurde gebaut.|বাড়িটা বানানো হয়েছিল।|The house was built.', 'wurde + Partizip II|আগে wurde|past: wurde'],
        ['Perfekt|আগে (মুখে)|past (spoken)', 'Das Haus ist gebaut worden.|বাড়িটা বানানো হয়েছে।|The house has been built.', 'ist + Partizip II + worden|শেষে worden, ge- ছাড়া|worden at the end, without ge-'],
        ['Modalverb|muss, kann, darf|modal verb', 'Das Haus muss gebaut werden.|বাড়িটা বানাতে হবে।|The house has to be built.', 'muss + Partizip II + werden|শেষে werden|werden at the end'],
      ] },
      { title: T('Aktiv থেকে Passiv', 'From active to passive'), heads: ['Aktiv|কে করছে|who does it', 'Passiv|কী হচ্ছে|what is done'], c: ['', 'verb'], rows: [
        ['', 'Der Mechaniker repariert den Wagen.|মিস্ত্রি গাড়িটা সারাচ্ছে।|The mechanic is repairing the car.', 'Der Wagen wird repariert.|গাড়িটা সারানো হচ্ছে।|The car is being repaired.'],
        ['', 'Eine Ärztin untersucht mich.|একজন ডাক্তার আমাকে দেখছেন।|A doctor is examining me.', 'Ich werde von einer Ärztin untersucht.|আমাকে একজন ডাক্তার দেখছেন।|I am being examined by a doctor.'],
        ['', 'Man spricht hier Deutsch.|এখানে সবাই জার্মান বলে।|People speak German here.', 'Hier wird Deutsch gesprochen.|এখানে জার্মান বলা হয়।|German is spoken here.'],
      ] },
    ],
    diff: T('**wird** gebaut = কাজ চলছে। **ist** gebaut = কাজ শেষ, এখন এই অবস্থা। Die Tür **wird** geschlossen (বন্ধ করা হচ্ছে), die Tür **ist** geschlossen (বন্ধ আছে)।', '**wird** gebaut = it is being done. **ist** gebaut = it is finished, this is how it is now. Die Tür **wird** geschlossen (someone is closing it), die Tür **ist** geschlossen (it is shut).'),
    examples: [['Die Straße [verb|wird] heute [verb|gesperrt].', 'রাস্তাটা আজ বন্ধ করা হচ্ছে।', 'The road is being closed today.'], ['Mein Fahrrad [verb|wurde] gestern [verb|gestohlen].', 'গতকাল আমার সাইকেল চুরি হয়েছে।', 'My bike was stolen yesterday.'], ['Das Formular [verb|muss] bis Freitag [verb|abgegeben werden].', 'ফর্মটা শুক্রবারের মধ্যে জমা দিতে হবে।', 'The form has to be handed in by Friday.']],
    tip: T('Aktiv-এর **den Wagen** (Akkusativ) Passiv-এ হয়ে যায় **der Wagen** (Nominativ)। কে করছে বলতে চাইলে: **von + Dativ**।', 'The active **den Wagen** (Akkusativ) becomes **der Wagen** (Nominativ). To say who does it: **von + Dativ**.'),
    quiz: [
      q('Hier ___ ein neues Kino gebaut.', ['wird', 'werden', 'hat'], 0, 'কাজ চলছে: wird gebaut।', 'It is going on: wird gebaut.'),
      q('Das Paket ___ gestern geliefert.', ['wird', 'wurde', 'worden'], 1, 'gestern: wurde।', 'gestern: wurde.'),
      q('Der Brief ist schon geschrieben ___.', ['geworden', 'werden', 'worden'], 2, 'Passiv Perfekt: worden, ge- ছাড়া।', 'Passive Perfekt: worden, without ge-.'),
      q('Die Rechnung muss heute ___ werden.', ['bezahlen', 'bezahlt', 'zahlt'], 1, 'Modalverb + Partizip II + werden।', 'Modal verb + Partizip II + werden.'),
      q('Ich wurde ___ meinem Chef eingeladen.', ['von', 'mit', 'für'], 0, 'কে করেছে: von + Dativ।', 'Who did it: von + Dativ.'),
    ],
    more: { rules: ['passiv', 'passiversatz'], topics: ['b1-g-passiv'] }, find: /(?<=\s)(wird|wurden?|werden) ([^,.!?]* )?[a-zäöüß]*(ge[a-zäöüß]+t|gesperrt|gebaut|geschlossen|gestohlen|gegessen)(?=[,.!?])/,
  },
  {
    id: 'b1-lassen', lvl: 'b1', group: 'verb', de: 'Das Verb lassen', forms: 'Ich lasse mein Auto reparieren', title: T('করানো, করতে দেওয়া, রেখে আসা', 'Having it done, letting, leaving'),
    tables: [
      { heads: ['Präsens|এখন|now', 'Präteritum|আগে|past'], c: ['verb', 'verb'], rows: [
        ['ich|আমি|I', 'lasse|করাই|have (it done)', 'ließ|করিয়েছিলাম|had (it done)'], ['du|তুমি|you', 'lässt|করাও|have (it done)', 'ließt|করিয়েছিলে|had (it done)'],
        ['er / sie / es|সে / এটা|he / she / it', 'lässt|করায়|has (it done)', 'ließ|করিয়েছিল|had (it done)'], ['wir|আমরা|we', 'lassen|করাই|have (it done)', 'ließen|করিয়েছিলাম|had (it done)'],
        ['ihr|তোমরা|you all', 'lasst|করাও|have (it done)', 'ließt|করিয়েছিলে|had (it done)'], ['sie / Sie|তারা / আপনি|they / you (formal)', 'lassen|করায়, করান|have (it done)', 'ließen|করিয়েছিল, করিয়েছিলেন|had (it done)'],
      ] },
      { title: T('চারটা অর্থ', 'Four meanings'), heads: ['Bedeutung|অর্থ|meaning', EX], c: ['', 'verb'], rows: [
        ['', 'andere machen es|অন্যকে দিয়ে করানো|to have it done', 'Ich lasse mein Handy reparieren.|আমি ফোনটা সারাতে দিচ্ছি।|I am having my phone repaired.'],
        ['', 'erlauben|করতে দেওয়া|to let, allow', 'Sie lässt ihn schlafen.|সে তাকে ঘুমাতে দেয়।|She lets him sleep.'],
        ['', 'nicht mitnehmen|রেখে আসা|to leave behind', 'Lass die Tasche hier!|ব্যাগটা এখানে রাখো!|Leave the bag here!'],
        ['', 'aufhören|বাদ দেওয়া|to stop', 'Lass das!|এটা বন্ধ করো!|Stop that!'],
      ] },
    ],
    diff: T('Ich **repariere** das Rad = আমি নিজে সারাই। Ich **lasse** das Rad **reparieren** = অন্য কেউ সারায়। বাংলায় যেমন "কাটা" আর "কাটানো": Haare schneiden, Haare schneiden **lassen**।', 'Ich **repariere** das Rad = I do it myself. Ich **lasse** das Rad **reparieren** = somebody else does it. Like cutting hair and having it cut: Haare schneiden, Haare schneiden **lassen**.'),
    examples: [['Ich [verb|lasse] mir die Haare [verb|schneiden].', 'আমি চুল কাটাচ্ছি।', 'I am having my hair cut.'], ['[verb|Lass] uns ins Kino [verb|gehen]!', 'চলো সিনেমায় যাই!', 'Let’s go to the cinema!'], ['Ich habe meinen Schlüssel im Büro [verb|gelassen].', 'আমি চাবিটা অফিসে ফেলে এসেছি।', 'I left my key at the office.']],
    tip: T('lassen-এর পরের ক্রিয়ায় **zu বসে না**, ঠিক Modalverb-এর মতো। Perfekt-এ দুটো Infinitiv: Ich habe das Auto reparieren **lassen**।', 'The verb after lassen has **no zu**, just like after a modal verb. In the Perfekt there are two infinitives: Ich habe das Auto reparieren **lassen**.'),
    quiz: [
      q('Er ___ sein Auto waschen.', ['lasst', 'lässt', 'lasse'], 1, 'er lässt, a → ä।', 'er lässt, a → ä.'),
      q('Wir lassen die Küche ___.', ['renovieren', 'zu renovieren', 'renoviert'], 0, 'lassen + Infinitiv, zu ছাড়া।', 'lassen + infinitive, without zu.'),
      q('___ mich bitte in Ruhe!', ['Lassen', 'Lässt', 'Lass'], 2, 'du-কে আদেশ: Lass!', 'An order to du: Lass!'),
      q('Ich habe das Handy reparieren ___.', ['gelassen', 'lassen', 'ließ'], 1, 'দুটো Infinitiv: reparieren lassen।', 'Two infinitives: reparieren lassen.'),
      q('Ich habe meine Jacke im Bus ___.', ['gelassen', 'lasst', 'lässt'], 0, 'একা থাকলে Partizip II: gelassen।', 'On its own: Partizip II gelassen.'),
    ],
    more: { rules: ['lassen'], topics: ['b1-g-lassen'] }, find: /(?<![A-Za-zäöü])([Ll]ass|[Ll]asse|[Ll]ässt|[Ll]assen|[Ll]asst|ließ)(?=[\s.,!?])/,
  },
  {
    id: 'b1-verben-praep', lvl: 'b1', group: 'verb', de: 'Verben mit Präpositionen', forms: 'warten auf · denken an · träumen von', title: T('ক্রিয়ার সাথে বাঁধা Präposition', 'Verbs with a fixed preposition'),
    tables: [
      { title: T('+ Akkusativ', '+ Akkusativ'), heads: ['Verb|ক্রিয়া|verb', EX], c: ['', 'akk'], rows: [
        ['', 'warten auf|অপেক্ষা করা|to wait for', 'Ich warte auf den Bus.|আমি বাসের অপেক্ষায় আছি।|I am waiting for the bus.'], ['', 'denken an|কারও কথা ভাবা|to think of', 'Ich denke an dich.|আমি তোমার কথা ভাবি।|I am thinking of you.'],
        ['', 'sich kümmern um|দেখাশোনা করা|to take care of', 'Er kümmert sich um die Kinder.|সে বাচ্চাদের দেখাশোনা করে।|He takes care of the children.'], ['', 'sprechen über|কিছু নিয়ে কথা বলা|to talk about', 'Wir sprechen über das Problem.|আমরা সমস্যাটা নিয়ে কথা বলছি।|We are talking about the problem.'],
        ['', 'bitten um|চাওয়া, অনুরোধ করা|to ask for', 'Ich bitte Sie um einen Termin.|আপনার কাছে একটা সময় চাইছি।|I am asking you for an appointment.'], ['', 'sich interessieren für|আগ্রহ থাকা|to be interested in', 'Sie interessiert sich für Technik.|তার প্রযুক্তিতে আগ্রহ আছে।|She is interested in technology.'],
        ['', 'sich erinnern an|মনে পড়া|to remember', 'Erinnerst du dich an mich?|আমার কথা তোমার মনে আছে?|Do you remember me?'], ['', 'achten auf|খেয়াল রাখা|to pay attention to', 'Achte auf den Preis!|দামটা খেয়াল করো!|Pay attention to the price!'],
      ] },
      { title: T('+ Dativ', '+ Dativ'), heads: ['Verb|ক্রিয়া|verb', EX], c: ['', 'dat'], rows: [
        ['', 'träumen von|স্বপ্ন দেখা|to dream of', 'Ich träume von einem Haus.|আমি একটা বাড়ির স্বপ্ন দেখি।|I dream of a house.'], ['', 'teilnehmen an|অংশ নেওয়া|to take part in', 'Er nimmt an dem Kurs teil.|সে কোর্সটাতে অংশ নিচ্ছে।|He is taking part in the course.'],
        ['', 'Angst haben vor|ভয় পাওয়া|to be afraid of', 'Sie hat Angst vor der Prüfung.|সে পরীক্ষাকে ভয় পায়।|She is afraid of the exam.'], ['', 'fragen nach|কিছুর কথা জিজ্ঞেস করা|to ask about', 'Er fragt nach dem Weg.|সে রাস্তা জিজ্ঞেস করছে।|He is asking the way.'],
        ['', 'gehören zu|কিছুর অংশ হওয়া|to belong to, be part of', 'Das gehört zu meiner Arbeit.|এটা আমার কাজের অংশ।|That is part of my job.'], ['', 'anfangen mit|শুরু করা|to start with', 'Wir fangen mit der Übung an.|আমরা অনুশীলনটা দিয়ে শুরু করি।|We start with the exercise.'],
      ] },
    ],
    diff: T('**fragen nach** = কিছু জানতে চাওয়া (Er fragt nach dem Preis)। **bitten um** = কিছু পেতে চাওয়া (Er bittet um Hilfe)। বাংলায় দুটোই "চাওয়া" হতে পারে।', '**fragen nach** = to want to know (Er fragt nach dem Preis). **bitten um** = to want to get (Er bittet um Hilfe). English uses "ask" for both.'),
    examples: [['Ich warte seit einer Stunde [akk|auf dich].', 'আমি এক ঘণ্টা ধরে তোমার অপেক্ষায় আছি।', 'I have been waiting for you for an hour.'], ['Kannst du dich bitte [akk|um das Essen] kümmern?', 'খাবারের দিকটা কি তুমি একটু দেখবে?', 'Can you take care of the food, please?'], ['Hast du Angst [dat|vor Hunden]?', 'তুমি কি কুকুর ভয় পাও?', 'Are you afraid of dogs?']],
    tip: T('ক্রিয়াটা একা শিখো না, **তিনটা একসাথে**: warten – auf – den Bus। auf আর über ক্রিয়ার সাথে প্রায় সবসময় **Akkusativ**, mit, von, zu, nach, vor **Dativ**।', 'Never learn the verb alone, but **three things together**: warten – auf – den Bus. auf and über after a verb nearly always take the **Akkusativ**, mit, von, zu, nach, vor the **Dativ**.'),
    quiz: [
      q('Ich denke oft ___ meine Familie.', ['an', 'auf', 'von'], 0, 'denken an + Akkusativ।', 'denken an + Akkusativ.'),
      q('Wartest du auf ___?', ['mir', 'mich', 'ich'], 1, 'warten auf + Akkusativ: mich।', 'warten auf + Akkusativ: mich.'),
      q('Er träumt ___ einer Weltreise.', ['auf', 'über', 'von'], 2, 'träumen von + Dativ।', 'träumen von + Dativ.'),
      q('Darf ich Sie ___ einen Gefallen bitten?', ['um', 'für', 'nach'], 0, 'bitten um + Akkusativ।', 'bitten um + Akkusativ.'),
      q('Wir nehmen an ___ Treffen teil.', ['das', 'dem', 'den'], 1, 'teilnehmen an + Dativ: dem।', 'teilnehmen an + Dativ: dem.'),
    ],
    more: { rules: ['verbprep', 'dawo'], topics: ['b1-g-praepverb', 'a2-g-verbpraep'] }, find: /(?<=\s)(warte[nt]?|wartet) .*auf (?=\S)|(?<=\s)(denke[nt]?|denkt) .*an (?=\S)|kümmer[a-z]* .*um (?=\S)/,
  },
  {
    id: 'b1-da-wo', lvl: 'b1', group: 'verb', de: 'Pronominaladverbien', forms: 'darauf · worauf?', title: T('এটার জন্য, কীসের জন্য: da(r)- আর wo(r)-', 'For it, for what: da(r)- and wo(r)-'),
    tables: [
      { title: T('জিনিস হলে da- আর wo-, মানুষ হলে Präposition + সর্বনাম', 'Things take da- and wo-, people take preposition + pronoun'), heads: ['Frage: Sache|কীসের …?|about a thing', 'Antwort: Sache|ওটার …|it, that', 'Frage: Person|কার …?|about a person', 'Antwort: Person|তার …|him, her'], c: ['', 'verb', '', 'verb'], rows: [
        ['auf', 'worauf?|কীসের জন্য?|for what?', 'darauf|ওটার জন্য|for it', 'auf wen?|কার জন্য?|for whom?', 'auf ihn|তার জন্য|for him'], ['an', 'woran?|কীসের কথা?|of what?', 'daran|ওটার কথা|of it', 'an wen?|কার কথা?|of whom?', 'an sie|তার কথা (মেয়ে)|of her'],
        ['über', 'worüber?|কী নিয়ে?|about what?', 'darüber|ওটা নিয়ে|about it', 'über wen?|কাকে নিয়ে?|about whom?', 'über ihn|তাকে নিয়ে|about him'], ['für', 'wofür?|কীসের জন্য?|for what?', 'dafür|ওটার জন্য|for it', 'für wen?|কার জন্য?|for whom?', 'für sie|তার জন্য (মেয়ে)|for her'],
        ['mit', 'womit?|কী দিয়ে?|with what?', 'damit|ওটা দিয়ে|with it', 'mit wem?|কার সাথে?|with whom?', 'mit ihm|তার সাথে|with him'], ['von', 'wovon?|কীসের?|of what?', 'davon|ওটার|of it', 'von wem?|কার?|of whom?', 'von ihr|তার (মেয়ে)|of her'],
      ] },
      { title: T('সামনে থেকে ইঙ্গিত: dass বা zu আসছে', 'Pointing ahead: dass or zu follows'), heads: ['Beispiel mit dass|dass দিয়ে|with dass', 'Beispiel mit zu|zu দিয়ে|with zu'], c: ['', ''], rows: [
        ['', 'Ich freue mich darauf, dass du kommst.|তুমি আসবে ভেবে আমি খুশি।|I am looking forward to you coming.', 'Ich freue mich darauf, dich zu sehen.|তোমাকে দেখব ভেবে আমি খুশি।|I am looking forward to seeing you.'],
      ] },
    ],
    diff: T('**Worauf** wartest du? Auf den Bus. (জিনিস) · **Auf wen** wartest du? Auf meinen Bruder. (মানুষ) · বাসটার জন্য: Ich warte **darauf**. ভাইয়ের জন্য: Ich warte **auf ihn**.', '**Worauf** wartest du? Auf den Bus. (thing) · **Auf wen** wartest du? Auf meinen Bruder. (person) · For the bus: Ich warte **darauf**. For the brother: Ich warte **auf ihn**.'),
    examples: [['[akk|Worüber] sprecht ihr?', 'তোমরা কী নিয়ে কথা বলছ?', 'What are you talking about?'], ['Ich interessiere mich nicht [akk|dafür].', 'ওটাতে আমার আগ্রহ নেই।', 'I am not interested in it.'], ['[dat|Mit wem] hast du telefoniert?', 'তুমি কার সাথে ফোনে কথা বলেছ?', 'Who did you talk to on the phone?']],
    tip: T('Präposition স্বরবর্ণ দিয়ে শুরু হলে মাঝে **r**: da**r**auf, wo**r**an, da**r**über। নইলে সোজা: dafür, womit।', 'If the preposition starts with a vowel, put an **r** in between: da**r**auf, wo**r**an, da**r**über. Otherwise simply: dafür, womit.'),
    quiz: [
      q('___ wartest du? Auf den Zug.', ['Auf wen', 'Worauf', 'Wofür'], 1, 'ট্রেন জিনিস: worauf।', 'The train is a thing: worauf.'),
      q('Das ist Anna. Ich denke oft ___.', ['daran', 'an sie', 'woran'], 1, 'মানুষ: an sie।', 'A person: an sie.'),
      q('Das Spiel war toll. Wir reden noch ___.', ['darüber', 'über ihn', 'worüber'], 0, 'জিনিস: darüber।', 'A thing: darüber.'),
      q('___ fährst du in Urlaub? Mit Freunden.', ['Womit', 'Damit', 'Mit wem'], 2, 'মানুষ: mit wem।', 'People: mit wem.'),
      q('Ich freue mich ___, dass du da bist.', ['darüber', 'worüber', 'über'], 0, 'dass-এর আগে ইঙ্গিত: darüber।', 'Pointing to dass: darüber.'),
    ],
    more: { rules: ['dawo', 'verbprep'], topics: ['b1-g-praepverb'] }, find: /(?<![A-Za-zäöü])([Dd]a(rauf|ran|rüber|für|von|rum)|[Ww]o(rauf|ran|rüber|für|mit|von|rum))(?=[\s.,!?])/,
  },
  {
    id: 'b1-partizip', lvl: 'b1', group: 'verb', de: 'Partizip II als Adjektiv', forms: 'das gebrochene Bein', title: T('ভাঙা পা, ভাজা মাছ: ক্রিয়া থেকে বিশেষণ', 'The broken leg: an adjective made from a verb'),
    tables: [
      { title: T('ক্রিয়া → Partizip II → বিশেষণ', 'Verb → Partizip II → adjective'), heads: ['Infinitiv|মূল রূপ|infinitive', 'Partizip II|ge- রূপ|past participle', 'vor dem Nomen|বিশেষ্যের আগে|before the noun'], c: ['', 'verb', 'nom'], rows: [
        ['', 'brechen|ভাঙা (কাজ)|to break', 'gebrochen|ভাঙা|broken', 'das gebrochene Bein|ভাঙা পা|the broken leg'], ['', 'kochen|সিদ্ধ করা|to boil, cook', 'gekocht|সিদ্ধ|boiled', 'ein gekochtes Ei|একটা সিদ্ধ ডিম|a boiled egg'],
        ['', 'schließen|বন্ধ করা|to close', 'geschlossen|বন্ধ|closed', 'die geschlossene Tür|বন্ধ দরজাটা|the closed door'], ['', 'verlieren|হারানো|to lose', 'verloren|হারানো (জিনিস)|lost', 'der verlorene Schlüssel|হারানো চাবিটা|the lost key'],
        ['', 'bestellen|অর্ডার করা|to order', 'bestellt|অর্ডার করা (জিনিস)|ordered', 'die bestellten Bücher|অর্ডার করা বইগুলো|the ordered books'], ['', 'reparieren|সারানো|to repair', 'repariert|সারানো (জিনিস)|repaired', 'ein repariertes Fahrrad|একটা সারানো সাইকেল|a repaired bike'],
      ] },
      { title: T('কোনটা ব্যবহার হয়েছে, কোনটা চলছে', 'Finished or still going on'), heads: ['Partizip II|শেষ হয়ে গেছে|finished', 'Partizip I: -end|এখন চলছে|going on now'], c: ['verb', ''], rows: [
        ['', 'das gekochte Wasser|ফোটানো পানি|boiled water', 'das kochende Wasser|ফুটন্ত পানি|boiling water'], ['', 'der gefallene Schnee|পড়ে যাওয়া বরফ|the fallen snow', 'der fallende Schnee|পড়তে থাকা বরফ|the falling snow'],
      ] },
    ],
    diff: T('ক্রিয়ার **Partizip II** শেষে বিশেষণের অক্ষর নেয়: gekocht → das gekocht**e** Ei, ein gekocht**es** Ei। একা থাকলে কিছু জোড়ে না: Das Ei ist **gekocht**.', 'The **Partizip II** takes adjective endings: gekocht → das gekocht**e** Ei, ein gekocht**es** Ei. On its own it stays as it is: Das Ei ist **gekocht**.'),
    examples: [['Ich suche mein [akk|gestohlenes] Handy.', 'আমি আমার চুরি যাওয়া ফোনটা খুঁজছি।', 'I am looking for my stolen phone.'], ['Bitte schicken Sie das [akk|ausgefüllte] Formular zurück.', 'পূরণ করা ফর্মটা ফেরত পাঠাবেন।', 'Please send back the completed form.'], ['Er liegt mit einem [dat|gebrochenen] Bein im Bett.', 'সে ভাঙা পা নিয়ে বিছানায় শুয়ে আছে।', 'He is in bed with a broken leg.']],
    tip: T('দুই ধাপ: ১. Partizip II বানাও (Perfekt-এর মতো), ২. শেষে বিশেষণের অক্ষর লাগাও। gebraten → gebratene Nudeln।', 'Two steps: 1. build the Partizip II (as in the Perfekt), 2. add the adjective ending. gebraten → gebratene Nudeln.'),
    quiz: [
      q('Der Arzt sieht das ___ Bein.', ['gebrochene', 'gebrochen', 'brechende'], 0, 'das + -e: das gebrochene Bein।', 'das + -e: das gebrochene Bein.'),
      q('Ich esse ein ___ Ei.', ['gekochte', 'gekochtes', 'kochen'], 1, 'das Ei, ein: gekochtes।', 'das Ei, ein: gekochtes.'),
      q('Das Geschäft ist heute ___.', ['geschlossene', 'schließend', 'geschlossen'], 2, 'একা, ist-এর পরে: কিছু জোড়ে না।', 'On its own after ist: no ending.'),
      q('Wo sind die ___ Schuhe?', ['gekauften', 'gekauft', 'kaufenden'], 0, 'die (বহুবচন) + -en।', 'die (plural) + -en.'),
      q('Vorsicht, ___ Wasser!', ['gekochtes', 'kochendes', 'kochen'], 1, 'এখনই ফুটছে: kochendes।', 'It is boiling right now: kochendes.'),
    ],
    more: { rules: ['partizip', 'partattr'], topics: ['b1-g-partizip'] }, find: /(?<=\s)(ge[a-zäöüß]+(te|ene)[nmrs]?|verlorene[nmrs]?) (?=[A-ZÄÖÜ])/,
  },
  // ---------- joining sentences ----------
  {
    id: 'b1-kausal', lvl: 'b1', group: 'satz', de: 'Kausal- und Konzessivsätze', forms: 'weil · da · deshalb · obwohl · trotzdem', title: T('কারণ আর "তবুও": ক্রিয়া কোথায় বসে', 'Reasons and "although": where the verb goes'),
    tables: [
      { heads: ['Wort|শব্দ|word', 'Verb|ক্রিয়ার জায়গা|place of the verb', EX], c: ['nom', 'verb', ''], rows: [
        ['', 'weil|কারণ|because', 'Verb ganz am Ende|একদম শেষে|at the very end', 'Ich bleibe hier, weil ich krank bin.|আমি অসুস্থ বলে এখানে থাকছি।|I am staying here because I am ill.'],
        ['', 'da|যেহেতু (প্রায়ই শুরুতে)|as, since (often first)', 'Verb ganz am Ende|একদম শেষে|at the very end', 'Da ich krank bin, bleibe ich hier.|যেহেতু আমি অসুস্থ, এখানে থাকছি।|As I am ill, I am staying here.'],
        ['', 'denn|কারণ|because', 'Verb auf Platz 2|২ নম্বরে, denn গোনে না|position 2, denn is not counted', 'Ich bleibe hier, denn ich bin krank.|আমি এখানে থাকছি, কারণ আমি অসুস্থ।|I am staying here because I am ill.'],
        ['', 'deshalb|তাই|that is why', 'Verb direkt danach|ঠিক পরেই|right after it', 'Ich bin krank, deshalb bleibe ich hier.|আমি অসুস্থ, তাই এখানে থাকছি।|I am ill, that is why I am staying here.'],
        ['', 'obwohl|যদিও|although', 'Verb ganz am Ende|একদম শেষে|at the very end', 'Ich arbeite, obwohl ich krank bin.|আমি অসুস্থ, তবু কাজ করছি।|I am working although I am ill.'],
        ['', 'trotzdem|তবুও|nevertheless', 'Verb direkt danach|ঠিক পরেই|right after it', 'Ich bin krank, trotzdem arbeite ich.|আমি অসুস্থ, তবুও কাজ করছি।|I am ill, but I am working anyway.'],
      ] },
    ],
    diff: T('**weil** দাঁড়ায় **কারণের** আগে, **deshalb** দাঁড়ায় **ফলের** আগে। ঠিক তেমনই **obwohl** বাধার আগে, **trotzdem** ফলের আগে।', '**weil** stands before the **reason**, **deshalb** before the **result**. In the same way **obwohl** stands before the obstacle, **trotzdem** before the result.'),
    examples: [['Ich lerne Deutsch, [nom|weil] ich hier arbeiten [verb|möchte].', 'আমি এখানে কাজ করতে চাই বলে জার্মান শিখছি।', 'I am learning German because I want to work here.'], ['Es regnet, [nom|trotzdem] [verb|gehen] wir spazieren.', 'বৃষ্টি হচ্ছে, তবুও আমরা হাঁটতে যাচ্ছি।', 'It is raining, but we are going for a walk anyway.'], ['[nom|Obwohl] er müde [verb|ist], [verb|kocht] er noch.', 'সে ক্লান্ত, তবু এখনও রান্না করছে।', 'Although he is tired, he is still cooking.']],
    tip: T('তিন দল: **denn** = কিছু বদলায় না। **weil, da, obwohl** = ক্রিয়াকে শেষে পাঠায়। **deshalb, trotzdem** = ক্রিয়াকে পাশে টানে।', 'Three teams: **denn** changes nothing. **weil, da, obwohl** send the verb to the end. **deshalb, trotzdem** pull the verb next to them.'),
    quiz: [
      q('Er geht zur Arbeit, ___ er Fieber hat.', ['weil', 'obwohl', 'trotzdem'], 1, 'জ্বর তবু যাচ্ছে, ক্রিয়া শেষে: obwohl।', 'He has a fever and still goes, verb at the end: obwohl.'),
      q('Der Bus kam nicht, ___ bin ich gelaufen.', ['weil', 'denn', 'deshalb'], 2, 'ফল + ক্রিয়া পাশে: deshalb।', 'Result + verb right after: deshalb.'),
      q('Ich komme nicht, denn ich ___ keine Zeit.', ['habe', 'hat', 'haben'], 0, 'ich habe; denn-এর পরে সাধারণ ক্রম।', 'ich habe; normal order after denn.'),
      q('Es ist teuer, ___ kaufe ich es.', ['obwohl', 'trotzdem', 'weil'], 1, 'ক্রিয়া ঠিক পরেই: trotzdem।', 'The verb comes right after: trotzdem.'),
      q('___ ich kein Auto habe, fahre ich mit dem Bus.', ['Denn', 'Deshalb', 'Da'], 2, 'কারণ আগে, ক্রিয়া শেষে: da।', 'Reason first, verb at the end: da.'),
    ],
    more: { rules: ['neben', 'nebenvor', 'obwohl', 'deshalb', 'denn'], topics: ['b1-g-da', 'b1-g-konnektoren'] }, find: /(?<![A-Za-zäöü])(weil|[Oo]bwohl|[Dd]eshalb|[Tt]rotzdem)(?=\s)/,
  },
  {
    id: 'b1-temporal', lvl: 'b1', group: 'satz', de: 'Temporalsätze', forms: 'als · wenn · bevor · nachdem · während · seit · bis', title: T('কখন: যখন, আগে, পরে, যতক্ষণ', 'When, before, after, while, since, until'),
    tables: [
      { heads: ['Wort|শব্দ|word', EX], c: ['nom', ''], rows: [
        ['', 'als|যখন (অতীতে একবার)|when (once in the past)', 'Als ich klein war, wohnte ich in Dhaka.|ছোটবেলায় আমি ঢাকায় থাকতাম।|When I was little, I lived in Dhaka.'],
        ['', 'wenn|যখন (এখন, ভবিষ্যৎ, প্রতিবার)|when (now, future, every time)', 'Wenn ich nach Hause komme, koche ich.|বাসায় ফিরলে আমি রান্না করি।|When I get home, I cook.'],
        ['', 'bevor|আগে|before', 'Ruf an, bevor du losfährst!|রওনা দেওয়ার আগে ফোন কোরো!|Call before you set off!'],
        ['', 'nachdem|পরে|after', 'Nachdem ich gegessen hatte, schlief ich.|খাওয়ার পরে আমি ঘুমালাম।|After I had eaten, I slept.'],
        ['', 'während|চলাকালীন, যখন|while', 'Während ich koche, höre ich Musik.|রান্না করতে করতে আমি গান শুনি।|While I am cooking, I listen to music.'],
        ['', 'seit / seitdem|তখন থেকে|since', 'Seit ich hier wohne, bin ich glücklich.|এখানে থাকা শুরু করার পর থেকে আমি সুখী।|Since I have been living here, I have been happy.'],
        ['', 'bis|যতক্ষণ না|until', 'Warte, bis ich fertig bin!|আমার শেষ হওয়া পর্যন্ত অপেক্ষা করো!|Wait until I am ready!'],
        ['', 'sobald|হওয়ার সাথে সাথে|as soon as', 'Sobald ich etwas weiß, rufe ich an.|কিছু জানলেই ফোন করব।|As soon as I know something, I will call.'],
      ] },
    ],
    diff: T('**als** = অতীতে একবার বা একটা সময়কাল: Als ich 20 war … **wenn** = বারবার, এখন বা ভবিষ্যতে: Immer wenn es regnete … প্রশ্নে **wann**: Wann kommst du?', '**als** = once in the past, or one period: Als ich 20 war … **wenn** = every time, now or in the future: Immer wenn es regnete … In questions **wann**: Wann kommst du?'),
    examples: [['[nom|Als] ich ankam, [verb|regnete] es.', 'আমি যখন পৌঁছালাম, বৃষ্টি হচ্ছিল।', 'When I arrived, it was raining.'], ['Putz dir die Zähne, [nom|bevor] du ins Bett [verb|gehst]!', 'ঘুমাতে যাওয়ার আগে দাঁত মাজো!', 'Brush your teeth before you go to bed!'], ['[nom|Sobald] ich Zeit [verb|habe], [verb|melde] ich mich.', 'সময় পেলেই আমি যোগাযোগ করব।', 'As soon as I have time, I will get in touch.']],
    tip: T('উপবাক্য আগে এলে মাঝে **ক্রিয়া, ক্রিয়া** পাশাপাশি: Wenn ich nach Hause **komme, koche** ich. কমার দুই পাশে দুটো ক্রিয়া!', 'If the clause comes first, two verbs meet at the comma: Wenn ich nach Hause **komme, koche** ich.'),
    quiz: [
      q('___ ich 18 war, machte ich den Führerschein.', ['Wenn', 'Als', 'Wann'], 1, 'অতীতে একবার: als।', 'Once in the past: als.'),
      q('Immer ___ er lacht, lache ich auch.', ['wenn', 'als', 'wann'], 0, 'প্রতিবার: wenn।', 'Every time: wenn.'),
      q('Wasch dir die Hände, ___ du isst!', ['nachdem', 'seit', 'bevor'], 2, 'খাওয়ার আগে: bevor।', 'Before eating: bevor.'),
      q('___ sie telefoniert, spielt das Kind leise.', ['Während', 'Bis', 'Als'], 0, 'একই সময়ে, এখন: während।', 'At the same time, now: während.'),
      q('Ich bleibe hier, ___ der Regen aufhört.', ['seit', 'bis', 'nachdem'], 1, 'যতক্ষণ না থামে: bis।', 'Until it stops: bis.'),
    ],
    more: { rules: ['nebenvor', 'neben'], topics: ['b1-g-temporal'] }, find: /(?<![A-Za-zäöü])([Bb]evor|[Nn]achdem|[Ss]eitdem|[Ss]obald|Als|Wenn|Während|bis) (ich|du|er|sie|wir|es|ihr|der|die|das|Rafi)(?=\s)/,
  },
  {
    id: 'b1-kondition', lvl: 'b1', group: 'satz', de: 'Konditionalsätze', forms: 'wenn · falls · sonst', title: T('যদি হয়, যদি হতো', 'If it happens, if it were so'),
    tables: [
      { heads: ['Wie sicher?|কতটা সম্ভব?|how likely?', EX], c: ['', ''], rows: [
        ['', 'gut möglich: wenn|হতেই পারে|quite possible', 'Wenn es regnet, bleiben wir zu Hause.|বৃষ্টি হলে আমরা বাসায় থাকব।|If it rains, we will stay at home.'],
        ['', 'vielleicht: falls|যদি কোনোভাবে হয়|perhaps: in case', 'Falls du Hilfe brauchst, ruf mich an.|সাহায্য লাগলে আমাকে ফোন কোরো।|In case you need help, call me.'],
        ['', 'nicht real: Konjunktiv II|সত্যি না|not real', 'Wenn ich Zeit hätte, würde ich kommen.|সময় থাকলে আমি আসতাম।|If I had time, I would come.'],
        ['', 'zu spät: hätte, wäre|দেরি হয়ে গেছে|too late', 'Wenn ich Zeit gehabt hätte, wäre ich gekommen.|সময় থাকলে আমি আসতাম (কিন্তু আসিনি)।|If I had had time, I would have come.'],
        ['', 'sonst|নইলে|otherwise', 'Beeil dich, sonst kommen wir zu spät!|তাড়াতাড়ি করো, নইলে দেরি হবে!|Hurry up, otherwise we will be late!'],
        ['', 'ohne wenn: Verb zuerst|wenn ছাড়া, ক্রিয়া আগে|without wenn: verb first', 'Hast du Zeit, komm vorbei!|সময় থাকলে চলে এসো!|If you have time, drop in!'],
      ] },
    ],
    diff: T('**wenn** = যদি **এবং** যখন। যখন বোঝাচ্ছ না, সেটা পরিষ্কার করতে **falls** বলো: Falls er kommt … (আসতেও পারে, না-ও পারে)।', '**wenn** means if **and** when. To make clear that you mean if, say **falls**: Falls er kommt … (he may come or not).'),
    examples: [['[nom|Wenn] du [verb|willst], [verb|helfe] ich dir.', 'তুমি চাইলে আমি তোমাকে সাহায্য করব।', 'If you like, I will help you.'], ['[nom|Falls] der Zug ausfällt, [verb|nehmen] wir den Bus.', 'ট্রেন বাতিল হলে আমরা বাসে যাব।', 'If the train is cancelled, we will take the bus.'], ['Nimm einen Schirm mit, [nom|sonst] [verb|wirst] du nass!', 'ছাতা নিয়ে যাও, নইলে ভিজে যাবে!', 'Take an umbrella, otherwise you will get wet!']],
    tip: T('সত্যি না হলে **দুই পাশেই** Konjunktiv II: Wenn ich … **hätte**, **würde** ich … শুধু এক পাশে দিলে ভুল।', 'If it is not real, use Konjunktiv II on **both sides**: Wenn ich … **hätte**, **würde** ich … One side alone is wrong.'),
    quiz: [
      q('___ du Fragen hast, melde dich.', ['Falls', 'Sonst', 'Ob'], 0, 'যদি থাকে: falls।', 'In case: falls.'),
      q('Wenn ich reich wäre, ___ ich nicht mehr arbeiten.', ['werde', 'würde', 'wurde'], 1, 'সত্যি না, দুই পাশে Konjunktiv II।', 'Not real, Konjunktiv II on both sides.'),
      q('Wir müssen los, ___ verpassen wir den Bus.', ['wenn', 'falls', 'sonst'], 2, 'নইলে: sonst, ক্রিয়া ঠিক পরে।', 'Otherwise: sonst, verb right after.'),
      q('Wenn das Wetter schön ist, ___ wir grillen.', ['wollen', 'wollten', 'gewollt'], 0, 'সম্ভব, সাধারণ রূপ: wollen।', 'Possible, normal form: wollen.'),
      q('Wenn du mich gefragt ___, hätte ich geholfen.', ['hast', 'hättest', 'wärst'], 1, 'দেরি হয়ে গেছে: gefragt hättest।', 'Too late: gefragt hättest.'),
    ],
    more: { rules: ['irreal', 'nebenvor'], topics: ['b1-g-falls', 'b1-g-konj2'] }, find: /(?<![A-Za-zäöü])([Ff]alls|[Ss]onst|Wenn)(?=\s)/,
  },
  {
    id: 'b1-infinitiv', lvl: 'b1', group: 'satz', de: 'Infinitiv mit zu', forms: 'Ich habe Lust zu tanzen', title: T('কখন zu বসে, কখন বসে না', 'When to use zu and when not'),
    tables: [
      { title: T('zu লাগে', 'With zu'), heads: ['danach kommt zu|এগুলোর পরে zu|zu comes after these', EX], c: ['', 'verb'], rows: [
        ['', 'Lust, Zeit, Angst haben|ইচ্ছা, সময়, ভয় থাকা|to feel like, have time, be afraid', 'Ich habe Lust, ins Kino zu gehen.|আমার সিনেমায় যেতে ইচ্ছা করছে।|I feel like going to the cinema.'],
        ['', 'es ist schön, wichtig, schwer|ভালো, জরুরি, কঠিন|it is nice, important, hard', 'Es ist wichtig, genug zu schlafen.|যথেষ্ট ঘুমানো জরুরি।|It is important to sleep enough.'],
        ['', 'versuchen, vergessen, anfangen|চেষ্টা, ভুলে যাওয়া, শুরু|to try, forget, start', 'Ich versuche, dich anzurufen.|আমি তোমাকে ফোন করার চেষ্টা করছি।|I am trying to call you.'],
        ['', 'hoffen, planen, versprechen|আশা, পরিকল্পনা, কথা দেওয়া|to hope, plan, promise', 'Ich hoffe, dich bald zu sehen.|আশা করি শিগগির তোমার সাথে দেখা হবে।|I hope to see you soon.'],
        ['', 'nicht brauchen|দরকার নেই|not need to', 'Du brauchst nicht zu warten.|তোমার অপেক্ষা করার দরকার নেই।|You do not need to wait.'],
      ] },
      { title: T('zu লাগে না', 'Without zu'), heads: ['danach kein zu|এগুলোর পরে zu নেই|no zu after these', EX], c: ['', ''], rows: [
        ['', 'können, müssen, wollen …|Modalverben|modal verbs', 'Ich muss heute arbeiten.|আজ আমাকে কাজ করতে হবে।|I have to work today.'],
        ['', 'gehen, bleiben, lernen|যাওয়া, থাকা, শেখা|to go, stay, learn', 'Wir gehen am Samstag tanzen.|আমরা শনিবার নাচতে যাব।|We are going dancing on Saturday.'],
        ['', 'lassen, sehen, hören|করানো, দেখা, শোনা|to have done, see, hear', 'Ich höre sie singen.|আমি তাকে গাইতে শুনি।|I hear her singing.'],
      ] },
    ],
    diff: T('**একই মানুষ** দুই কাজেই → zu: Ich hoffe, **zu kommen**. **আলাদা মানুষ** → dass: Ich hoffe, **dass du kommst**.', '**The same person** does both → zu: Ich hoffe, **zu kommen**. **Different people** → dass: Ich hoffe, **dass du kommst**.'),
    examples: [['Hast du Zeit, mir [verb|zu helfen]?', 'আমাকে সাহায্য করার সময় আছে তোমার?', 'Do you have time to help me?'], ['Vergiss nicht, das Licht [verb|auszumachen]!', 'বাতি নেভাতে ভুলো না!', 'Do not forget to turn off the light!'], ['Du brauchst mich nicht [verb|abzuholen].', 'আমাকে নিতে আসার দরকার নেই।', 'You do not need to pick me up.']],
    tip: T('Trennbar ক্রিয়ায় zu **মাঝখানে** ঢোকে, এক শব্দ: an**zu**rufen, auf**zu**stehen, ein**zu**kaufen।', 'With separable verbs zu goes **in the middle**, one word: an**zu**rufen, auf**zu**stehen, ein**zu**kaufen.'),
    quiz: [
      q('Ich habe keine Lust ___.', ['zu kochen', 'kochen', 'gekocht'], 0, 'Lust haben + zu।', 'Lust haben + zu.'),
      q('Er versucht, früh ___.', ['zu aufstehen', 'aufstehen', 'aufzustehen'], 2, 'trennbar: aufzustehen।', 'separable: aufzustehen.'),
      q('Wir müssen jetzt ___.', ['zu gehen', 'gehen', 'gegangen'], 1, 'Modalverb: zu নেই।', 'Modal verb: no zu.'),
      q('Du brauchst das nicht ___.', ['zu machen', 'machen zu', 'gemacht'], 0, 'nicht brauchen + zu।', 'nicht brauchen + zu.'),
      q('Ich gehe heute Abend ___.', ['zu schwimmen', 'schwimmen', 'geschwommen'], 1, 'gehen + Infinitiv, zu ছাড়া।', 'gehen + infinitive, without zu.'),
    ],
    more: { rules: ['zuinf', 'brauchen'], topics: ['b1-g-zu', 'b1-g-brauchen'] }, find: /(?<=\s)(zu [a-zäöüß]+en|(an|auf|aus|ein|mit|ab|vor)zu[a-zäöüß]+en)(?=[.!?])/,
  },
  {
    id: 'b1-final', lvl: 'b1', group: 'satz', de: 'Finalsätze und Infinitivsätze', forms: 'um … zu · damit · ohne … zu · statt … zu', title: T('উদ্দেশ্য, না করে, বদলে', 'In order to, without doing, instead of doing'),
    tables: [
      { heads: ['Wort|শব্দ|word', EX], c: ['nom', ''], rows: [
        ['', 'um … zu|করার জন্য (একই মানুষ)|in order to (same person)', 'Ich lerne, um die Prüfung zu bestehen.|পরীক্ষায় পাস করার জন্য আমি পড়ি।|I study to pass the exam.'],
        ['', 'damit|যাতে (আলাদা মানুষ)|so that (another person)', 'Ich spreche langsam, damit du mich verstehst.|আমি আস্তে বলি, যাতে তুমি বোঝো।|I speak slowly so that you understand me.'],
        ['', 'ohne … zu|না করে|without doing', 'Er ging, ohne etwas zu sagen.|সে কিছু না বলে চলে গেল।|He left without saying anything.'],
        ['', 'statt … zu|না করে তার বদলে|instead of doing', 'Er spielt, statt zu lernen.|সে পড়ার বদলে খেলছে।|He is playing instead of studying.'],
        ['', 'zum + Nomen|জন্য (ছোট করে)|for (short)', 'Ich brauche eine Brille zum Lesen.|পড়ার জন্য আমার চশমা লাগে।|I need glasses for reading.'],
      ] },
    ],
    diff: T('**weil** বলে কারণ (পেছনে তাকাও), **um … zu** বলে লক্ষ্য (সামনে তাকাও)। Ich lerne, **weil** ich morgen eine Prüfung habe. Ich lerne, **um** sie **zu** bestehen.', '**weil** gives the reason (looking back), **um … zu** the goal (looking ahead). Ich lerne, **weil** ich morgen eine Prüfung habe. Ich lerne, **um** sie **zu** bestehen.'),
    examples: [['Ich rufe an, [nom|um] einen Termin [verb|zu machen].', 'একটা সময় ঠিক করতে ফোন করছি।', 'I am calling to make an appointment.'], ['Mach das Fenster zu, [nom|damit] es nicht kalt [verb|wird]!', 'জানালা বন্ধ করো, যাতে ঠান্ডা না হয়!', 'Close the window so that it does not get cold!'], ['Sie hat bezahlt, [nom|ohne] mich [verb|zu fragen].', 'সে আমাকে জিজ্ঞেস না করেই দাম দিয়ে দিয়েছে।', 'She paid without asking me.']],
    tip: T('**um** নিজের পরে কখনও ich বা du রাখে না। কর্তা বলতে হলে **damit** নাও।', '**um** is never followed by ich or du as a subject. If you have to name the subject, take **damit**.'),
    quiz: [
      q('Ich fahre in die Stadt, ___ Schuhe zu kaufen.', ['damit', 'um', 'weil'], 1, 'একই মানুষ + zu: um।', 'Same person + zu: um.'),
      q('Ich erkläre es noch einmal, ___ alle es verstehen.', ['damit', 'um', 'ohne'], 0, 'আলাদা কর্তা (alle): damit।', 'Another subject (alle): damit.'),
      q('Er ging vorbei, ___ zu grüßen.', ['damit', 'weil', 'ohne'], 2, 'সালাম না দিয়ে: ohne … zu।', 'Without greeting: ohne … zu.'),
      q('Hilf mir lieber, ___ nur zuzusehen!', ['statt', 'damit', 'um'], 0, 'তাকিয়ে থাকার বদলে: statt … zu।', 'Instead of watching: statt … zu.'),
      q('Sie spart, um ein Auto ___.', ['kaufen', 'zu kaufen', 'kauft'], 1, 'um … zu + Infinitiv।', 'um … zu + infinitive.'),
    ],
    more: { rules: ['umzu', 'ohnezu'], topics: ['b1-g-zu', 'b1-g-ohnezu'] }, find: /(?<=, )(um|ohne|statt) ([^,.!?]* )?(zu [a-zäöüß]+n|[a-zäöüß]+zu[a-zäöüß]+en)(?=[,.!?])/,
  },
  {
    id: 'b1-folge', lvl: 'b1', group: 'satz', de: 'Konsekutiv- und Modalsätze', forms: 'sodass · so … dass · indem', title: T('ফল কী হলো, কীভাবে করা যায়', 'What the result is, how it is done'),
    tables: [
      { heads: ['Wort|শব্দ|word', 'antwortet auf|কোন প্রশ্নের উত্তর|answers the question', EX], c: ['nom', '', ''], rows: [
        ['', 'sodass|যার ফলে|so that (result)', 'Mit welcher Folge?|ফল কী হলো?|What was the result?', 'Der Bus kam spät, sodass ich zu spät war.|বাস দেরিতে এল, ফলে আমার দেরি হলো।|The bus came late, so I was late.'],
        ['', 'so … dass|এতটাই যে|so … that', 'Wie sehr?|কতটা?|How much?', 'Ich war so müde, dass ich einschlief.|এত ক্লান্ত ছিলাম যে ঘুমিয়ে পড়লাম।|I was so tired that I fell asleep.'],
        ['', 'zu … um zu|এত বেশি যে পারা যায় না|too … to', 'Warum geht es nicht?|কেন হয় না?|Why is it not possible?', 'Ich bin zu müde, um zu kochen.|আমি এত ক্লান্ত যে রাঁধতে পারব না।|I am too tired to cook.'],
        ['', 'indem|করে, এই উপায়ে|by doing', 'Wie macht man das?|কীভাবে?|How do you do it?', 'Man lernt Deutsch, indem man viel spricht.|অনেক কথা বলে জার্মান শেখা যায়।|You learn German by speaking a lot.'],
        ['', 'dadurch, dass|এর মাধ্যমে|by, through the fact that', 'Wodurch?|কীসের মাধ্যমে?|By what means?', 'Er spart dadurch, dass er selbst kocht.|নিজে রান্না করে সে টাকা বাঁচায়।|He saves money by cooking himself.'],
      ] },
    ],
    diff: T('**damit** = ইচ্ছা করে (লক্ষ্য), **sodass** = হয়ে গেছে (ফল)। Ich spreche laut, **damit** alle mich hören (চাই)। Es war laut, **sodass** ich nichts hörte (হয়ে গেল)।', '**damit** = on purpose (goal), **sodass** = it just happened (result). Ich spreche laut, **damit** alle mich hören (I want it). Es war laut, **sodass** ich nichts hörte (it happened).'),
    examples: [['Der Film war [nom|so] langweilig, [nom|dass] wir gegangen [verb|sind].', 'সিনেমাটা এত একঘেয়ে ছিল যে আমরা চলে গেছি।', 'The film was so boring that we left.'], ['Du sparst Strom, [nom|indem] du das Licht [verb|ausmachst].', 'বাতি নিভিয়ে তুমি বিদ্যুৎ বাঁচাও।', 'You save electricity by turning off the light.'], ['Ich hatte kein Netz, [nom|sodass] ich nicht anrufen [verb|konnte].', 'নেটওয়ার্ক ছিল না, তাই ফোন করতে পারিনি।', 'I had no signal, so I could not call.']],
    tip: T('**so** + বিশেষণ + কমা + **dass**। বিশেষণ না থাকলে এক শব্দ: **, sodass**। সবগুলোতেই ক্রিয়া শেষে।', '**so** + adjective + comma + **dass**. Without an adjective it is one word: **, sodass**. The verb is always at the end.'),
    quiz: [
      q('Es war ___ kalt, dass der See zufror.', ['zu', 'so', 'sehr'], 1, 'so … dass।', 'so … dass.'),
      q('Du wirst fit, ___ du jeden Tag läufst.', ['indem', 'sodass', 'obwohl'], 0, 'কীভাবে? indem।', 'How? indem.'),
      q('Der Strom fiel aus, ___ wir im Dunkeln saßen.', ['damit', 'indem', 'sodass'], 2, 'ফল, কেউ চায়নি: sodass।', 'A result nobody wanted: sodass.'),
      q('Der Koffer ist ___ schwer, um ihn zu tragen.', ['zu', 'so', 'sehr'], 0, 'zu … um … zu।', 'zu … um … zu.'),
      q('Er war so nervös, dass er alles ___.', ['vergaß', 'vergessen', 'zu vergessen'], 0, 'dass-বাক্যে ক্রিয়া শেষে: vergaß।', 'In a dass clause the verb is at the end: vergaß.'),
    ],
    more: { rules: ['sodass', 'indem'], topics: ['b1-g-sodass', 'b1-g-indem'] }, find: /(?<![A-Za-zäöü])(sodass|indem|so [a-zäöüß]+, dass)(?=\s)/,
  },
  {
    id: 'b1-zweiteilig', lvl: 'b1', group: 'satz', de: 'Zweiteilige Konnektoren', forms: 'nicht nur … sondern auch · je … desto', title: T('দুই ভাগের যোজক', 'Connectors in two parts'),
    tables: [
      { heads: ['Konnektor|যোজক|connector', EX], c: ['nom', ''], rows: [
        ['', 'sowohl … als auch|এটাও, ওটাও|both … and', 'Er spricht sowohl Deutsch als auch Englisch.|সে জার্মানও বলে, ইংরেজিও বলে।|He speaks both German and English.'],
        ['', 'nicht nur …, sondern auch|শুধু এটা না, ওটাও|not only … but also', 'Sie kocht nicht nur, sondern backt auch.|সে শুধু রাঁধে না, বেকও করে।|She not only cooks but also bakes.'],
        ['', 'weder … noch|এটাও না, ওটাও না|neither … nor', 'Ich habe weder Zeit noch Geld.|আমার সময়ও নেই, টাকাও নেই।|I have neither time nor money.'],
        ['', 'entweder … oder|হয় এটা, নয় ওটা|either … or', 'Wir fahren entweder heute oder morgen.|আমরা হয় আজ যাব, নয় কাল।|We are going either today or tomorrow.'],
        ['', 'zwar …, aber|ঠিক আছে, কিন্তু|it is true …, but', 'Das ist zwar teuer, aber gut.|দাম বেশি ঠিকই, কিন্তু ভালো।|It is expensive, but good.'],
        ['', 'einerseits …, andererseits|একদিকে, অন্যদিকে|on the one hand, on the other hand', 'Einerseits mag ich die Stadt, andererseits ist sie laut.|একদিকে শহরটা আমার ভালো লাগে, অন্যদিকে এখানে আওয়াজ বেশি।|On the one hand I like the city, on the other hand it is loud.'],
        ['', 'je …, desto|যত, তত|the … the', 'Je mehr ich übe, desto besser spreche ich.|যত অনুশীলন করি, তত ভালো বলি।|The more I practise, the better I speak.'],
      ] },
    ],
    diff: T('**sowohl … als auch** আর **nicht nur … sondern auch** দুটোই "দুটোই"; দ্বিতীয়টা জোর দেয়: এমনকি ওটাও! উল্টোটা **weder … noch**, এখানে আর nicht বা kein লাগে না।', '**sowohl … als auch** and **nicht nur … sondern auch** both mean both; the second one stresses the surprise. The opposite is **weder … noch**, with no extra nicht or kein.'),
    examples: [['Die Wohnung ist [nom|nicht nur] hell, [nom|sondern auch] günstig.', 'বাসাটায় শুধু আলো আসে তা না, ভাড়াও কম।', 'The flat is not only bright but also cheap.'], ['[nom|Je] früher du [verb|kommst], [nom|desto] besser ist es.', 'তুমি যত আগে আসবে, তত ভালো।', 'The earlier you come, the better.'], ['Ich trinke [nom|weder] Kaffee [nom|noch] Tee.', 'আমি কফিও খাই না, চা-ও না।', 'I drink neither coffee nor tea.']],
    tip: T('**je** + তুলনা + ক্রিয়া **শেষে**, **desto** + তুলনা + ক্রিয়া **ঠিক পরে**: Je mehr ich **übe**, desto besser **spreche** ich।', '**je** + comparative + verb at the **end**, **desto** + comparative + verb **right after**: Je mehr ich **übe**, desto besser **spreche** ich.'),
    quiz: [
      q('Ich esse weder Fleisch ___ Fisch.', ['oder', 'noch', 'und'], 1, 'weder … noch।', 'weder … noch.'),
      q('Er ist zwar klein, ___ stark.', ['aber', 'sondern', 'und'], 0, 'zwar … aber।', 'zwar … aber.'),
      q('Je länger ich warte, ___ nervöser werde ich.', ['je', 'als', 'desto'], 2, 'je … desto।', 'je … desto.'),
      q('Sie spricht ___ Bengalisch als auch Hindi.', ['sowohl', 'entweder', 'weder'], 0, 'sowohl … als auch।', 'sowohl … als auch.'),
      q('Du kannst ___ hier essen oder etwas mitnehmen.', ['weder', 'entweder', 'zwar'], 1, 'entweder … oder।', 'entweder … oder.'),
    ],
    more: { rules: ['zweiteilig', 'jedesto'], topics: ['b1-g-konnektoren'] }, find: /(?<![A-Za-zäöü])(sowohl|weder|[Ee]ntweder|zwar [^.!?]+, aber|[Jj]e [a-zäöüß]+er|nicht nur)(?=\s)/,
  },
  {
    id: 'b1-indirekt', lvl: 'b1', group: 'satz', de: 'Indirekte Fragen', forms: 'Können Sie mir sagen, wo … ist?', title: T('ভদ্র প্রশ্ন: ob, wo, wann, ক্রিয়া শেষে', 'Polite questions: ob, wo, wann, verb at the end'),
    tables: [
      { heads: ['direkt|সরাসরি|direct', 'indirekt|ভদ্রভাবে|polite'], c: ['', 'verb'], rows: [
        ['', 'Wo ist der Bahnhof?|স্টেশন কোথায়?|Where is the station?', 'Können Sie mir sagen, wo der Bahnhof ist?|বলতে পারবেন, স্টেশনটা কোথায়?|Can you tell me where the station is?'],
        ['', 'Wann kommt der Zug?|ট্রেন কখন আসে?|When does the train come?', 'Wissen Sie, wann der Zug kommt?|জানেন, ট্রেনটা কখন আসে?|Do you know when the train comes?'],
        ['', 'Haben Sie noch Karten?|এখনও টিকিট আছে?|Do you still have tickets?', 'Ich möchte wissen, ob Sie noch Karten haben.|জানতে চাই, এখনও টিকিট আছে কি না।|I would like to know if you still have tickets.'],
        ['', 'Hat er angerufen?|সে কি ফোন করেছে?|Did he call?', 'Weißt du, ob er angerufen hat?|তুমি কি জানো, সে ফোন করেছে কি না?|Do you know if he called?'],
      ] },
      { title: T('শুরু করার বাক্য', 'Useful beginnings'), heads: ['Einleitung|শুরু|beginning', 'Satzzeichen|শেষে কী চিহ্ন|punctuation'], c: ['nom', ''], rows: [
        ['', 'Könnten Sie mir sagen, …|একটু বলতে পারবেন, …|Could you tell me …', 'am Ende: Fragezeichen (?)|শেষে প্রশ্নচিহ্ন|question mark at the end'],
        ['', 'Ich würde gern wissen, …|আমি জানতে চাই, …|I would like to know …', 'am Ende: Punkt (.)|শেষে দাঁড়ি|full stop at the end'],
        ['', 'Ich bin nicht sicher, …|আমি নিশ্চিত না, …|I am not sure …', 'am Ende: Punkt (.)|শেষে দাঁড়ি|full stop at the end'],
      ] },
    ],
    diff: T('প্রশ্নে wo, wann, wie, warum **থাকলে** সেটাই যোজক। উত্তর ja বা nein হলে **ob**। **ob** = কি না, **wenn** = যদি: Ich weiß nicht, **ob** er kommt.', 'If the question has wo, wann, wie, warum, that word joins the sentences. If the answer is ja or nein, use **ob**. **ob** = whether, **wenn** = if (condition): Ich weiß nicht, **ob** er kommt.'),
    examples: [['Können Sie mir sagen, [nom|wie viel] das [verb|kostet]?', 'বলতে পারবেন, এটার দাম কত?', 'Can you tell me how much this costs?'], ['Ich weiß nicht, [nom|ob] ich morgen Zeit [verb|habe].', 'কাল আমার সময় হবে কি না জানি না।', 'I do not know if I have time tomorrow.'], ['Weißt du noch, [nom|wo] wir geparkt [verb|haben]?', 'মনে আছে, আমরা কোথায় গাড়ি রেখেছি?', 'Do you remember where we parked?']],
    tip: T('অফিসে, ফোনে, পরীক্ষায় সরাসরি প্রশ্নের বদলে "Könnten Sie mir sagen, …" দিয়ে শুরু করো। ক্রিয়াটা শুধু **শেষে ঠেলে দাও**।', 'In offices, on the phone and in the exam, start with "Könnten Sie mir sagen, …". Then just push the verb **to the end**.'),
    quiz: [
      q('Wissen Sie, ___ hier ein Arzt ist?', ['dass', 'ob', 'wenn'], 1, 'ja/nein প্রশ্ন: ob।', 'A yes/no question: ob.'),
      q('Können Sie mir sagen, wo die Toilette ___?', ['ist', 'sein', 'sind'], 0, 'die Toilette ist, ক্রিয়া শেষে।', 'die Toilette ist, verb at the end.'),
      q('Ich weiß nicht, ___ der Kurs beginnt.', ['als', 'dass', 'wann'], 2, 'কখন: wann।', 'When, a question of time: wann.'),
      q('Weißt du, warum ___?', ['kommt er nicht', 'er nicht kommt', 'nicht er kommt'], 1, 'ক্রিয়া একদম শেষে।', 'The verb goes to the very end.'),
      q('Ich frage ihn, ___ er mitkommt.', ['ob', 'wenn', 'als'], 0, 'আসবে কি না: ob।', 'Whether he is coming: ob.'),
    ],
    more: { rules: ['indirekt', 'neben'], topics: ['b1-g-indirekt', 'a2-g-indirekt'] }, find: /(?<=(wei(ß|ßt)|[Ww]issen|sagen)( du| Sie| nicht| ich)?, )(ob|wo|wann|wie|warum|was)(?=\s)/,
  },
  {
    id: 'b1-wortstellung', lvl: 'b1', group: 'satz', de: 'Wortstellung im Mittelfeld', forms: 'TeKaMoLo: wann · warum · wie · wo', title: T('বাক্যের মাঝখানে কোনটা আগে', 'What comes first in the middle of the sentence'),
    tables: [
      { title: T('TeKaMoLo', 'TeKaMoLo'), heads: ['Te: wann?|কখন?|when?', 'Ka: warum?|কেন?|why?', 'Mo: wie?|কীভাবে?|how?', 'Lo: wo? wohin?|কোথায়?|where (to)?'], c: ['nom', 'akk', 'dat', 'gen'], rows: [
        ['Ich fahre|আমি যাই|I go', 'heute|আজ|today', 'wegen des Regens|বৃষ্টির কারণে|because of the rain', 'mit dem Bus|বাসে করে|by bus', 'zur Arbeit.|কাজে।|to work.'],
        ['Sie ist|সে|she', 'gestern Abend|গতকাল সন্ধ্যায়|yesterday evening', 'aus Angst|ভয়ে|out of fear', 'ganz schnell|খুব তাড়াতাড়ি|very quickly', 'nach Hause gelaufen.|বাসায় দৌড়ে গেছে।|ran home.'],
      ] },
      { title: T('Dativ আর Akkusativ: কোনটা আগে', 'Dativ and Akkusativ: which first'), heads: ['Regel|নিয়ম|rule', EX], c: ['', ''], rows: [
        ['', 'zwei Nomen: Dativ zuerst|দুটো বিশেষ্য: Dativ আগে|two nouns: Dativ first', 'Ich gebe dem Kind den Ball.|আমি বাচ্চাটাকে বলটা দিই।|I give the child the ball.'],
        ['', 'Pronomen vor Nomen|সর্বনাম আগে|pronoun before noun', 'Ich gebe ihn dem Kind.|আমি ওটা বাচ্চাটাকে দিই।|I give it to the child.'],
        ['', 'zwei Pronomen: Akkusativ zuerst|দুটো সর্বনাম: Akkusativ আগে|two pronouns: Akkusativ first', 'Ich gebe ihn ihm.|আমি ওটা তাকে দিই।|I give it to him.'],
      ] },
    ],
    diff: T('বাংলা আর জার্মানের মাঝখানটা কাছাকাছি: আমি **আজ বাসে কাজে** যাই = Ich fahre **heute mit dem Bus zur Arbeit**. ইংরেজিতে উল্টো (to work by bus today), ইংরেজি থেকে অনুবাদ কোরো না!', 'English is the other way round: I go **to work by bus today** = Ich fahre **heute mit dem Bus zur Arbeit**. Start with the time and finish with the place.'),
    examples: [['Ich fahre [nom|morgen] [dat|mit dem Zug] [gen|nach Köln].', 'আমি কাল ট্রেনে কোলন যাব।', 'I am going to Cologne by train tomorrow.'], ['Wir haben [nom|am Samstag] [dat|gemütlich] [gen|zu Hause] gegessen.', 'শনিবার আমরা আরাম করে বাসায় খেয়েছি।', 'On Saturday we had a cosy meal at home.'], ['Kannst du [akk|es] [dat|mir] bitte geben?', 'ওটা কি আমাকে একটু দেবে?', 'Can you give it to me, please?']],
    tip: T('মনে রাখো **সময় আগে, জায়গা শেষে**। চারটা একসাথে কমই লাগে। যেটায় জোর দিতে চাও, সেটা ১ নম্বরে তোলো: **Morgen** fahre ich mit dem Zug nach Köln।', 'Remember **time first, place last**. You rarely need all four. Move what you want to stress to position 1: **Morgen** fahre ich mit dem Zug nach Köln.'),
    quiz: [
      q('Ich gehe ___.', ['heute ins Kino', 'ins Kino heute'], 0, 'সময় আগে, জায়গা পরে।', 'Time before place.'),
      q('Wir fahren ___ nach Rom.', ['mit dem Auto im Sommer', 'im Sommer mit dem Auto'], 1, 'Te (im Sommer) আগে, Mo (mit dem Auto) পরে।', 'Te (im Sommer) before Mo (mit dem Auto).'),
      q('Ich schenke ___.', ['meiner Mutter Blumen', 'Blumen meiner Mutter'], 0, 'দুটো বিশেষ্য: Dativ আগে।', 'Two nouns: Dativ first.'),
      q('Das Buch? Ich gebe ___ morgen.', ['dir es', 'es dir'], 1, 'দুটো সর্বনাম: Akkusativ আগে।', 'Two pronouns: Akkusativ first.'),
      q('Er arbeitet ___.', ['seit Mai in Bonn', 'in Bonn seit Mai'], 0, 'সময় আগে, জায়গা পরে।', 'Time before place.'),
    ],
    more: { rules: ['tekamolo', 'datakk', 'pron'] }, find: /(?<=\s)(heute|morgen|gestern|jeden Tag) (mit|zu|zur|zum|ins?|im|nach) [^,.]+(?=[.!?])/,
  },
  // ---------- comparing, little words ----------
  {
    id: 'b1-steigerung', lvl: 'b1', group: 'wort', de: 'Komparativ und Superlativ', forms: 'größer · am größten · das größte Zimmer', title: T('তুলনা, বিশেষ্যের আগেও', 'Comparing, also in front of a noun'),
    tables: [
      { heads: ['Grundform|সাধারণ|basic form', 'Komparativ|আরও|more', 'Superlativ|সবচেয়ে|most'], c: ['', 'akk', 'verb'], rows: [
        ['', 'schnell|দ্রুত|fast', 'schneller|আরও দ্রুত|faster', 'am schnellsten|সবচেয়ে দ্রুত|fastest'], ['', 'groß|বড়|big', 'größer|আরও বড়|bigger', 'am größten|সবচেয়ে বড়|biggest'],
        ['', 'teuer|দামি|expensive', 'teurer|আরও দামি|more expensive', 'am teuersten|সবচেয়ে দামি|most expensive'], ['', 'gut|ভালো|good', 'besser|আরও ভালো|better', 'am besten|সবচেয়ে ভালো|best'],
        ['', 'viel|অনেক|much', 'mehr|আরও বেশি|more', 'am meisten|সবচেয়ে বেশি|most'], ['', 'gern|পছন্দ করে|gladly', 'lieber|বেশি পছন্দ করে|rather', 'am liebsten|সবচেয়ে পছন্দ করে|most of all'],
        ['', 'hoch|উঁচু|high', 'höher|আরও উঁচু|higher', 'am höchsten|সবচেয়ে উঁচু|highest'], ['', 'nah|কাছে|near', 'näher|আরও কাছে|nearer', 'am nächsten|সবচেয়ে কাছে|nearest'],
      ] },
      { title: T('বিশেষ্যের আগে: সাথে বিশেষণের অক্ষরও লাগে', 'Before a noun: add the adjective ending too'), heads: ['Komparativ + Nomen|আরও … + বিশেষ্য|comparative + noun', 'Superlativ + Nomen|সবচেয়ে … + বিশেষ্য|superlative + noun'], c: ['akk', 'verb'], rows: [
        ['', 'ein größeres Zimmer|একটা আরও বড় রুম|a bigger room', 'das größte Zimmer|সবচেয়ে বড় রুমটা|the biggest room'], ['', 'eine bessere Idee|একটা আরও ভালো বুদ্ধি|a better idea', 'die beste Idee|সবচেয়ে ভালো বুদ্ধিটা|the best idea'],
        ['', 'ein billigerer Laden|একটা আরও সস্তা দোকান|a cheaper shop', 'der billigste Laden|সবচেয়ে সস্তা দোকানটা|the cheapest shop'],
      ] },
    ],
    diff: T('সমান হলে **so … wie**: Er ist so groß **wie** ich. আলাদা হলে **als**: Er ist größer **als** ich. mehr আর weniger-এ কখনও অক্ষর জোড়ে না: **mehr** Geld।', 'The same: **so … wie**: Er ist so groß **wie** ich. Different: **als**: Er ist größer **als** ich. mehr and weniger never take an ending: **mehr** Geld.'),
    examples: [['Mein Bruder ist [akk|älter] als ich.', 'আমার ভাই আমার চেয়ে বড়।', 'My brother is older than me.'], ['Wir brauchen [akk|eine größere] Wohnung.', 'আমাদের আরও বড় একটা বাসা দরকার।', 'We need a bigger flat.'], ['Das ist [verb|das beste] Restaurant der Stadt.', 'এটা শহরের সেরা রেস্তোরাঁ।', 'This is the best restaurant in town.']],
    tip: T('am … **-sten** একা দাঁড়ায় (Er läuft am schnellsten), der, die, das … **-ste** বিশেষ্যের সাথে (der schnellste Läufer)। ছোট শব্দে প্রায়ই ফোঁটা: alt → **ä**lter, groß → gr**ö**ßer, jung → j**ü**nger।', 'am … **-sten** stands alone (Er läuft am schnellsten), der, die, das … **-ste** goes with a noun (der schnellste Läufer). Short words often get dots: alt → **ä**lter, groß → gr**ö**ßer, jung → j**ü**nger.'),
    quiz: [
      q('Köln ist größer ___ Bonn.', ['wie', 'als', 'dass'], 1, 'আলাদা: als।', 'Different: als.'),
      q('Ich suche ein ___ Zimmer.', ['größeres', 'größer', 'größere'], 0, 'das Zimmer, ein: größeres।', 'das Zimmer, ein: größeres.'),
      q('Das ist der ___ Tag meines Lebens!', ['schönster', 'schönsten', 'schönste'], 2, 'der + -ste: der schönste Tag।', 'der + -ste: der schönste Tag.'),
      q('Sie ist so alt ___ ich.', ['wie', 'als', 'dann'], 0, 'সমান: so … wie।', 'The same: so … wie.'),
      q('Tee trinke ich ___.', ['lieber am', 'am liebsten', 'der liebste'], 1, 'gern → am liebsten।', 'gern → am liebsten.'),
    ],
    more: { rules: ['komp', 'jedesto'], topics: ['b1-g-steigerung', 'a2-g-komparativ'] }, find: /(?<=\s)(am [a-zäöüß]+sten|[a-zäöüß]+er als|besser|lieber)(?=[\s.,!?])/,
  },
  {
    id: 'b1-partikeln', lvl: 'b1', group: 'wort', de: 'Modalpartikeln', forms: 'doch · mal · ja · denn · eigentlich', title: T('মুখের জার্মানের ছোট শব্দ', 'The little words of spoken German'),
    tables: [
      { heads: ['Partikel|ছোট শব্দ|little word', 'Gefühl|কী ভাব আনে|what it adds', EX], c: ['nom', '', ''], rows: [
        ['', 'mal|একটু, একবার|just', 'locker, freundlich|হালকা, বন্ধুর মতো অনুরোধ|casual, friendly request', 'Komm mal bitte her!|একটু এদিকে এসো তো!|Just come here, please!'],
        ['', 'doch|তো, না কেন|do, come on', 'ermuntern|উৎসাহ দেওয়া|encouraging', 'Setz dich doch!|আরে বসো না!|Do sit down!'],
        ['', 'denn|তাহলে, আচ্ছা (শুধু প্রশ্নে)|then (only in questions)', 'echtes Interesse|সত্যি জানতে চাওয়া|real interest', 'Was machst du denn hier?|আরে, তুমি এখানে কী করছ?|What are you doing here?'],
        ['', 'ja|তো (দুজনেই জানি)|as we know; surprise', 'bekannt, überrascht|জানা কথা, অবাক|known, surprised', 'Du bist ja schon da!|আরে, তুমি তো এসেই গেছ!|You are here already!'],
        ['', 'eigentlich|আসলে|actually', 'neues Thema|কথার মোড় ঘোরানো|changing the topic', 'Was machst du eigentlich beruflich?|আচ্ছা, তুমি আসলে কী কাজ করো?|What do you actually do for a living?'],
        ['', 'halt / eben|কী আর করা, এমনই|that is just how it is', 'man kann nichts ändern|বদলানোর কিছু নেই|nothing can be done', 'Das ist halt so.|এটা এমনই।|That is just the way it is.'],
        ['', 'wohl|মনে হয়|probably', 'Vermutung|অনুমান|a guess', 'Er ist wohl noch im Büro.|সে মনে হয় এখনও অফিসে।|He is probably still at the office.'],
        ['', 'schon|ঠিকই, চিন্তা নেই|all right, do not worry', 'beruhigen|ভরসা দেওয়া|reassuring', 'Das klappt schon!|হয়ে যাবে, চিন্তা কোরো না!|It will be fine!'],
      ] },
    ],
    diff: T('**denn** দুইটা: প্রশ্নে = ভাব (Wo bist du **denn**?), দুই বাক্যের মাঝে = কারণ (…, **denn** ich bin müde)। **doch** একা = না-এর উল্টো: Kommst du nicht? **Doch!** (আসছি তো!)', 'There are two **denn**: in a question it adds a feeling (Wo bist du **denn**?), between two sentences it means because (…, **denn** ich bin müde). **Doch** alone contradicts a no: Kommst du nicht? **Doch!** (Yes, I am!)'),
    examples: [['Warte [nom|mal] kurz!', 'একটু দাঁড়াও তো!', 'Wait a moment!'], ['Wie heißt du [nom|denn]?', 'তোমার নাম কী?', 'So what is your name?'], ['Probier es [nom|doch] einfach aus!', 'একবার চেষ্টা করেই দেখো না!', 'Just try it!']],
    tip: T('বাদ দিলেও বাক্য ঠিক থাকে, শুধু শুনতে রোবটের মতো লাগে। শুরু করো দুটো দিয়ে: অনুরোধে **mal**, প্রশ্নে **denn**। কখনও ১ নম্বর জায়গায় বসে না।', 'The sentence is right without them, it just sounds like a robot. Start with two: **mal** in requests, **denn** in questions. They never stand in position 1.'),
    quiz: [
      q('Wo warst du ___ gestern?', ['denn', 'doch', 'halt'], 0, 'প্রশ্নে আগ্রহ: denn।', 'Interest in a question: denn.'),
      q('Kannst du mir ___ kurz helfen?', ['ja', 'mal', 'denn'], 1, 'হালকা অনুরোধ: mal।', 'A casual request: mal.'),
      q('Hast du keinen Hunger? ___, ich habe großen Hunger!', ['Ja', 'Nein', 'Doch'], 2, 'না-প্রশ্নের উল্টো: Doch!', 'Contradicting a negative question: Doch!'),
      q('Keine Angst, das wird ___ klappen!', ['schon', 'denn', 'mal'], 0, 'ভরসা দেওয়া: schon।', 'Reassuring: schon.'),
      q('Es ist dunkel. Sie schlafen ___ schon.', ['denn', 'wohl', 'mal'], 1, 'অনুমান: wohl।', 'A guess: wohl.'),
    ],
    more: { rules: ['kurz'] }, find: /(?<=\s)(mal|denn|eigentlich|wohl|halt)(?=[\s.,!?])/,
  },
];
