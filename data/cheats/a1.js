// A1 cheat sheets. The format is explained in index.js.
const T = (bn, en) => ({ bn, en });
const q = (text, options, answer, bn, en) => ({ q: text, options, answer, explain: { bn, en } });
const NOM = 'Nominativ|কে?|who?'; const AKK = 'Akkusativ|কাকে? কী?|whom? what?'; const DAT = 'Dativ|কাকে? কার জন্য?|to or for whom?';
const PERSON = ['ich|আমি|I', 'du|তুমি|you', 'er / sie / es|সে / এটা|he / she / it', 'wir|আমরা|we', 'ihr|তোমরা|you all', 'sie / Sie|তারা / আপনি|they / you (formal)'];
const forms = (...cells) => PERSON.map((p, i) => [p, ...cells.map((c) => c[i])]);

export default [
  // ---------- who, whom, whose ----------
  {
    id: 'a1-pronomen', lvl: 'a1', group: 'wer', de: 'Personalpronomen', forms: 'ich · mich · mir', title: T('ব্যক্তিবাচক সর্বনাম: Nominativ, Akkusativ, Dativ', 'Personal pronouns: Nominativ, Akkusativ, Dativ'),
    tables: [{ heads: [NOM, AKK, DAT], c: ['nom', 'akk', 'dat'], rows: [
      ['', 'ich|আমি|I', 'mich|আমাকে|me', 'mir|আমাকে, আমার জন্য|to me'],
      ['', 'du|তুমি|you', 'dich|তোমাকে|you', 'dir|তোমাকে, তোমার জন্য|to you'],
      ['', 'er|সে (ছেলে)|he', 'ihn|তাকে (ছেলে)|him', 'ihm|তাকে, তার জন্য|to him'],
      ['', 'sie|সে (মেয়ে)|she', 'sie|তাকে (মেয়ে)|her', 'ihr|তাকে, তার জন্য|to her'],
      ['', 'es|এটা|it', 'es|এটাকে|it', 'ihm|এটাকে, এর জন্য|to it'],
      ['', 'wir|আমরা|we', 'uns|আমাদেরকে|us', 'uns|আমাদেরকে, আমাদের জন্য|to us'],
      ['', 'ihr|তোমরা|you all', 'euch|তোমাদেরকে|you all', 'euch|তোমাদেরকে, তোমাদের জন্য|to you all'],
      ['', 'sie|তারা|they', 'sie|তাদেরকে|them', 'ihnen|তাদেরকে, তাদের জন্য|to them'],
      ['', 'Sie|আপনি|you (formal)', 'Sie|আপনাকে|you (formal)', 'Ihnen|আপনাকে, আপনার জন্য|to you (formal)'],
    ] }],
    diff: T('**mich** আর **mir** দুটোই "আমাকে"। কোনটা বসবে তা ক্রিয়া ঠিক করে: sehen, kennen, lieben, anrufen → **mich**। helfen, danken, geben, gefallen → **mir**।', 'Both **mich** and **mir** can be "me". The verb decides: sehen, kennen, lieben, anrufen → **mich**. helfen, danken, geben, gefallen → **mir**.'),
    examples: [['[nom|Ich] rufe [akk|dich] morgen an.', 'আমি তোমাকে কাল ফোন করব।', 'I will call you tomorrow.'], ['Kennst [nom|du] [akk|ihn]?', 'তুমি কি তাকে চেনো?', 'Do you know him?'], ['Kannst [nom|du] [dat|mir] bitte helfen?', 'তুমি কি আমাকে একটু সাহায্য করতে পারো?', 'Can you help me, please?']],
    tip: T('শেষের অক্ষর দেখো: mi**ch**, di**ch** = Akkusativ। mi**r**, di**r**, ih**r** = Dativ।', 'Look at the last letters: mi**ch**, di**ch** = Akkusativ. mi**r**, di**r**, ih**r** = Dativ.'),
    quiz: [
      q('Ich liebe ___. {তুমি~you}', ['du', 'dich', 'dir'], 1, 'lieben-এর পরে Akkusativ: dich।', 'lieben takes the Akkusativ: dich.'),
      q('Kannst du ___ helfen? {আমি~I}', ['mir', 'mich', 'ich'], 0, 'helfen-এর পরে সবসময় Dativ: mir।', 'helfen always takes the Dativ: mir.'),
      q('Das ist Tom. Ich kenne ___ gut.', ['er', 'ihm', 'ihn'], 2, 'kennen + Akkusativ: er → ihn।', 'kennen + Akkusativ: er → ihn.'),
      q('Wir danken ___, Frau Krämer.', ['Sie', 'Ihnen', 'ihr'], 1, 'danken + Dativ, আপনি: Ihnen।', 'danken + Dativ, formal: Ihnen.'),
      q('Ruft ihr ___ morgen an? {আমরা~we}', ['uns', 'wir', 'euch'], 0, 'wir → uns, দুই Kasus-এই এক।', 'wir → uns, the same in both cases.'),
    ],
    more: { rules: ['kasus', 'akk', 'dativ'] }, find: /(?<=\s)(mich|dich|mir|dir)(?=[\s.,!?])/,
  },
  {
    id: 'a1-artikel', lvl: 'a1', group: 'wer', de: 'Bestimmter Artikel', forms: 'der · die · das', title: T('নির্দিষ্ট আর্টিকেল, চার Kasus-এ', 'Definite article in the four cases'),
    tables: [{ by: 'row', c: ['nom', 'akk', 'dat', 'gen'], heads: ['maskulin|der|der', 'feminin|die|die', 'neutral|das|das', 'Plural|বহুবচন|plural'], rows: [
      [NOM, 'der Mann|লোকটা|the man', 'die Frau|মহিলাটা|the woman', 'das Kind|বাচ্চাটা|the child', 'die Kinder|বাচ্চারা|the children'],
      [AKK, 'den Mann|লোকটাকে|the man', 'die Frau|মহিলাটাকে|the woman', 'das Kind|বাচ্চাটাকে|the child', 'die Kinder|বাচ্চাদেরকে|the children'],
      [DAT, 'dem Mann|লোকটাকে, তার জন্য|to the man', 'der Frau|মহিলাটাকে, তার জন্য|to the woman', 'dem Kind|বাচ্চাটাকে, তার জন্য|to the child', 'den Kindern|বাচ্চাদেরকে, তাদের জন্য|to the children'],
      ['Genitiv|কার?|whose?', 'des Mannes|লোকটার|the man’s', 'der Frau|মহিলাটার|the woman’s', 'des Kindes|বাচ্চাটার|the child’s', 'der Kinder|বাচ্চাদের|the children’s'],
    ] }],
    diff: T('Akkusativ-এ শুধু **der → den** বদলায়, বাকি সব একই থাকে। Genitiv (কার?) A1-এ চিনলেই চলে, কথায় বেশি শোনা যায় **von + Dativ**।', 'In the Akkusativ only **der → den** changes. The Genitiv is enough to recognise at A1; when speaking, **von + Dativ** is more common.'),
    examples: [['[nom|Der Mann] kauft [akk|den Tisch].', 'লোকটা টেবিলটা কেনে।', 'The man buys the table.'], ['Ich helfe [dat|der Frau].', 'আমি মহিলাটাকে সাহায্য করি।', 'I help the woman.'], ['Sie gibt [dat|dem Kind] [akk|den Apfel].', 'সে বাচ্চাটাকে আপেলটা দেয়।', 'She gives the child the apple.']],
    tip: T('Dativ-এর সুর: de**m**, de**r**, de**m**, de**n** + n। ছড়ার মতো পাঁচবার জোরে বলো।', 'The Dativ melody: de**m**, de**r**, de**m**, de**n** + n. Say it aloud five times like a rhyme.'),
    quiz: [
      q('Ich sehe ___ Mann.', ['der', 'den', 'dem'], 1, 'sehen + Akkusativ: der → den।', 'sehen + Akkusativ: der → den.'),
      q('Ich helfe ___ Kind.', ['dem', 'das', 'den'], 0, 'helfen + Dativ: das → dem।', 'helfen + Dativ: das → dem.'),
      q('___ Frau heißt Lina.', ['Der', 'Den', 'Die'], 2, 'কে? → Nominativ: die Frau।', 'Who? → Nominativ: die Frau.'),
      q('Wir kaufen ___ Auto.', ['das', 'dem', 'den'], 0, 'Akkusativ-এ das বদলায় না।', 'das does not change in the Akkusativ.'),
      q('Sie dankt ___ Kindern.', ['die', 'den', 'der'], 1, 'danken + Dativ বহুবচন: den Kindern।', 'danken + Dativ plural: den Kindern.'),
    ],
    more: { rules: ['kasus', 'genitiv'], topics: ['a2-g-dativ'] }, find: /(?<=\s)(den|dem) [A-ZÄÖÜ][a-zäöüß]+/,
  },
  {
    id: 'a1-ein-kein', lvl: 'a1', group: 'wer', de: 'Unbestimmter Artikel und Negativartikel', forms: 'ein · eine · kein', title: T('অনির্দিষ্ট আর না-বোধক আর্টিকেল', 'Indefinite and negative article'),
    tables: [
      { by: 'row', c: ['nom', 'akk', 'dat'], heads: ['maskulin|der|der', 'feminin|die|die', 'neutral|das|das'], rows: [
        [NOM, 'ein Tisch|একটা টেবিল|a table', 'eine Lampe|একটা বাতি|a lamp', 'ein Bett|একটা বিছানা|a bed'],
        [AKK, 'einen Tisch|একটা টেবিল|a table', 'eine Lampe|একটা বাতি|a lamp', 'ein Bett|একটা বিছানা|a bed'],
        [DAT, 'einem Tisch|একটা টেবিলে|a table', 'einer Lampe|একটা বাতিতে|a lamp', 'einem Bett|একটা বিছানায়|a bed'],
      ] },
      { title: T('না-বোধক: সামনে শুধু k বসাও', 'Negative: just add a k'), by: 'row', c: ['nom', 'akk', 'dat'], heads: ['maskulin|der|der', 'feminin|die|die', 'neutral|das|das', 'Plural|বহুবচন|plural'], rows: [
        [NOM, 'kein Tisch|কোনো টেবিল না|no table', 'keine Lampe|কোনো বাতি না|no lamp', 'kein Bett|কোনো বিছানা না|no bed', 'keine Stühle|কোনো চেয়ার না|no chairs'],
        [AKK, 'keinen Tisch|কোনো টেবিল না|no table', 'keine Lampe|কোনো বাতি না|no lamp', 'kein Bett|কোনো বিছানা না|no bed', 'keine Stühle|কোনো চেয়ার না|no chairs'],
        [DAT, 'keinem Tisch|কোনো টেবিলে না|no table', 'keiner Lampe|কোনো বাতিতে না|no lamp', 'keinem Bett|কোনো বিছানায় না|no bed', 'keinen Stühlen|কোনো চেয়ারে না|no chairs'],
      ] },
    ],
    diff: T('**ein** = যেকোনো একটা, প্রথমবার বলছ। **der/die/das** = কোনটা, দুজনেই জানো। বহুবচনে ein নেই: **Ich habe Kinder.**', '**ein** = any one, mentioned for the first time. **der/die/das** = we both know which one. There is no ein in the plural: **Ich habe Kinder.**'),
    examples: [['Ich brauche [akk|einen Tisch].', 'আমার একটা টেবিল দরকার।', 'I need a table.'], ['Das ist [nom|eine Lampe].', 'এটা একটা বাতি।', 'This is a lamp.'], ['Ich habe [akk|keine Zeit].', 'আমার সময় নেই।', 'I have no time.']],
    tip: T('ein**en** শুধু der-শব্দের Akkusativ-এ, ঠিক d**en**-এর মতো।', 'ein**en** appears only with der-words in the Akkusativ, just like d**en**.'),
    quiz: [
      q('Ich habe ___ Bruder.', ['ein', 'einen', 'eine'], 1, 'der Bruder, haben + Akkusativ: einen।', 'der Bruder, haben + Akkusativ: einen.'),
      q('Das ist ___ Katze.', ['eine', 'ein', 'einen'], 0, 'die Katze: eine।', 'die Katze: eine.'),
      q('Ich habe leider ___ Auto.', ['keinen', 'keine', 'kein'], 2, 'das Auto: kein।', 'das Auto: kein.'),
      q('Wir haben ___ Hunger.', ['kein', 'keine', 'keinen'], 2, 'der Hunger, Akkusativ: keinen।', 'der Hunger, Akkusativ: keinen.'),
      q('Hier sind ___ Stühle.', ['keine', 'kein', 'keinen'], 0, 'বহুবচন: keine।', 'Plural: keine.'),
    ],
    more: { rules: ['kasus', 'nicht'] }, find: /(?<=\s)(einen|keinen|keine) [A-ZÄÖÜ][a-zäöüß]+/,
  },
  {
    id: 'a1-possessiv', lvl: 'a1', group: 'wer', de: 'Possessivartikel', forms: 'mein · dein · sein', title: T('সম্বন্ধবাচক আর্টিকেল: কার জিনিস', 'Possessive articles: whose it is'),
    tables: [
      { heads: ['der / das|der Bruder, das Haus|der Bruder, das Haus', 'die / Plural|die Mutter, die Eltern|die Mutter, die Eltern'], c: ['', ''], rows: [
        ['ich|আমি|I', 'mein|আমার|my', 'meine|আমার|my'], ['du|তুমি|you', 'dein|তোমার|your', 'deine|তোমার|your'],
        ['er, es|সে (ছেলে), এটা|he, it', 'sein|তার (ছেলের)|his', 'seine|তার (ছেলের)|his'], ['sie|সে (মেয়ে)|she', 'ihr|তার (মেয়ের)|her', 'ihre|তার (মেয়ের)|her'],
        ['wir|আমরা|we', 'unser|আমাদের|our', 'unsere|আমাদের|our'], ['ihr|তোমরা|you all', 'euer|তোমাদের|your', 'eure|তোমাদের|your'],
        ['sie|তারা|they', 'ihr|তাদের|their', 'ihre|তাদের|their'], ['Sie|আপনি|you (formal)', 'Ihr|আপনার|your', 'Ihre|আপনার|your'],
      ] },
      { title: T('শেষটা ein-এর মতো বদলায়', 'The ending changes like ein'), by: 'row', c: ['nom', 'akk', 'dat'], heads: ['maskulin|der|der', 'feminin|die|die', 'neutral|das|das', 'Plural|বহুবচন|plural'], rows: [
        [NOM, 'mein Bruder|আমার ভাই|my brother', 'meine Mutter|আমার মা|my mother', 'mein Kind|আমার বাচ্চা|my child', 'meine Eltern|আমার বাবা-মা|my parents'],
        [AKK, 'meinen Bruder|আমার ভাইকে|my brother', 'meine Mutter|আমার মাকে|my mother', 'mein Kind|আমার বাচ্চাকে|my child', 'meine Eltern|আমার বাবা-মাকে|my parents'],
        [DAT, 'meinem Bruder|আমার ভাইকে, তার জন্য|to my brother', 'meiner Mutter|আমার মাকে, তার জন্য|to my mother', 'meinem Kind|আমার বাচ্চাকে, তার জন্য|to my child', 'meinen Eltern|আমার বাবা-মাকে, তাদের জন্য|to my parents'],
      ] },
    ],
    diff: T('বাংলায় "তার" একটাই, জার্মানে মালিক দেখো: মালিক ছেলে → **sein**, মালিক মেয়ে → **ihr**। Rafi und **seine** Mutter, Lina und **ihre** Mutter।', 'Look at the owner: a man → **sein**, a woman → **ihr**. Rafi und **seine** Mutter, Lina und **ihre** Mutter.'),
    examples: [['[nom|Mein Bruder] wohnt in Köln.', 'আমার ভাই কোলনে থাকে।', 'My brother lives in Cologne.'], ['Ich besuche [akk|meinen Bruder].', 'আমি আমার ভাইকে দেখতে যাই।', 'I visit my brother.'], ['Lina spricht mit [dat|ihrer Mutter].', 'লিনা তার মায়ের সাথে কথা বলে।', 'Lina is talking to her mother.']],
    tip: T('mein, dein, sein: ভেতরে **ein** লুকানো, তাই শেষটাও ein-এর মতো।', 'mein, dein, sein all contain **ein**, so they take the same endings.'),
    quiz: [
      q('Das ist Rafi, und das ist ___ Schwester.', ['ihre', 'seine', 'sein'], 1, 'মালিক Rafi (ছেলে), die Schwester: seine।', 'The owner is Rafi, die Schwester: seine.'),
      q('Lina und ___ Bruder', ['ihr', 'sein', 'ihre'], 0, 'মালিক Lina (মেয়ে), der Bruder: ihr।', 'The owner is Lina, der Bruder: ihr.'),
      q('Wo ist ___ Handy? {তুমি~you}', ['deine', 'dein', 'deinen'], 1, 'das Handy: dein।', 'das Handy: dein.'),
      q('Ich suche ___ Schlüssel. (der, ich)', ['mein', 'meine', 'meinen'], 2, 'suchen + Akkusativ, der: meinen।', 'suchen + Akkusativ, der: meinen.'),
      q('Wie ist ___ Name, bitte? {আপনি~formal}', ['Ihr', 'ihre', 'euer'], 0, 'আপনার: Ihr, বড় হাতের I।', 'Formal: Ihr with a capital I.'),
    ],
    more: { rules: ['kasus'] }, find: /(?<=\s)(meine[nmr]?|deine[nmr]?|seine[nmr]?) [A-ZÄÖÜ][a-zäöüß]+/,
  },
  {
    id: 'a1-verben-kasus', lvl: 'a1', group: 'wer', de: 'Verben mit Akkusativ und Dativ', forms: 'sehen + Akk · helfen + Dat', title: T('কোন ক্রিয়ার পরে কোন Kasus', 'Which verb takes which case'),
    tables: [
      { title: T('Akkusativ: বেশিরভাগ ক্রিয়া', 'Akkusativ: most verbs'), heads: ['Verb|ক্রিয়া|verb', 'Beispiel|উদাহরণ|example'], c: ['', 'akk'], rows: [
        ['', 'haben|থাকা|to have', 'Ich habe einen Hund.|আমার একটা কুকুর আছে।|I have a dog.'], ['', 'brauchen|দরকার হওয়া|to need', 'Ich brauche den Schlüssel.|আমার চাবিটা দরকার।|I need the key.'],
        ['', 'sehen|দেখা|to see', 'Siehst du den Bus?|বাসটা দেখছ?|Do you see the bus?'], ['', 'anrufen|ফোন করা|to call', 'Ruf mich an!|আমাকে ফোন করো!|Call me!'],
      ] },
      { title: T('Dativ: এই কটা মুখস্থ', 'Dativ: learn these few'), heads: ['Verb|ক্রিয়া|verb', 'Beispiel|উদাহরণ|example'], c: ['', 'dat'], rows: [
        ['', 'helfen|সাহায্য করা|to help', 'Ich helfe dir.|আমি তোমাকে সাহায্য করি।|I help you.'], ['', 'danken|ধন্যবাদ দেওয়া|to thank', 'Ich danke Ihnen.|আপনাকে ধন্যবাদ।|Thank you.'],
        ['', 'gefallen|ভালো লাগা|to please', 'Das gefällt mir.|এটা আমার ভালো লাগে।|I like it.'], ['', 'gehören|কারো হওয়া|to belong to', 'Das gehört mir.|এটা আমার।|That is mine.'],
        ['', 'schmecken|খেতে ভালো লাগা|to taste good', 'Schmeckt es dir?|তোমার ভালো লাগছে?|Do you like the taste?'],
      ] },
    ],
    diff: T('**geben, schenken, zeigen**-এ দুটোই থাকে: মানুষ **Dativ**, জিনিস **Akkusativ**। Ich gebe **dir** (মানুষ) **den Schlüssel** (জিনিস)।', '**geben, schenken, zeigen** take both: the person is **Dativ**, the thing **Akkusativ**. Ich gebe **dir** (person) **den Schlüssel** (thing).'),
    examples: [['Ich brauche [akk|einen Kaffee].', 'আমার একটা কফি দরকার।', 'I need a coffee.'], ['Die Wohnung gefällt [dat|mir].', 'বাসাটা আমার ভালো লাগে।', 'I like the flat.'], ['Er zeigt [dat|ihr] [akk|den Weg].', 'সে তাকে (মেয়েকে) রাস্তাটা দেখায়।', 'He shows her the way.']],
    tip: T('সন্দেহ হলে Akkusativ বলো, দশটার নয়টা ক্ষেত্রে ঠিক হবে। Dativ-এর ছোট তালিকাটা শুধু মুখস্থ রাখো।', 'If in doubt, use the Akkusativ: it is right most of the time. Just memorise the short Dativ list.'),
    quiz: [
      q('Der Film gefällt ___.', ['mich', 'mir', 'ich'], 1, 'gefallen + Dativ।', 'gefallen + Dativ.'),
      q('Ich brauche ___ Stift.', ['einen', 'einem', 'ein'], 0, 'brauchen + Akkusativ, der Stift।', 'brauchen + Akkusativ, der Stift.'),
      q('Das Buch gehört ___.', ['ihn', 'er', 'ihm'], 2, 'gehören + Dativ।', 'gehören + Dativ.'),
      q('Siehst du ___ ?', ['mir', 'mich', 'ich'], 1, 'sehen + Akkusativ।', 'sehen + Akkusativ.'),
      q('Ich schenke ___ Mutter Blumen.', ['meine', 'meinen', 'meiner'], 2, 'কাকে দিচ্ছি? মানুষ → Dativ: meiner Mutter।', 'The person receiving → Dativ: meiner Mutter.'),
    ],
    more: { rules: ['akk', 'dativ', 'datakk'] }, find: /(?<=^|\s)(gefällt|gefallen|gehört|helfen|hilft|hilfst|danke|danken|schmeckt) (es )?(mir|dir|ihm|ihr|Ihnen|uns)/,
  },
  // ---------- verbs ----------
  {
    id: 'a1-sein-haben', lvl: 'a1', group: 'verb', de: 'Hilfsverben: sein und haben', forms: 'ich bin, war · ich habe, hatte', title: T('সহায়ক ক্রিয়া: Präsens ও Präteritum', 'Auxiliary verbs: Präsens and Präteritum'),
    tables: [
      { title: T('এখন (Präsens)', 'Now (Präsens)'), heads: ['sein|হওয়া|to be', 'haben|থাকা (আমার আছে)|to have'], c: ['nom', 'akk'], rows: forms(['bin|আমি হই, আছি|am', 'bist|তুমি হও, আছ|are', 'ist|সে হয়, আছে|is', 'sind|আমরা হই, আছি|are', 'seid|তোমরা হও, আছ|are', 'sind|তারা হয়, আছে / আপনি হন, আছেন|are'], ['habe|আমার আছে|have', 'hast|তোমার আছে|have', 'hat|তার আছে|has', 'haben|আমাদের আছে|have', 'habt|তোমাদের আছে|have', 'haben|তাদের / আপনার আছে|have']) },
      { title: T('আগে (Präteritum)', 'Before (Präteritum)'), heads: ['war|ছিল|was', 'hatte|ছিল (আমার ছিল)|had'], c: ['nom', 'akk'], rows: forms(['war|আমি ছিলাম|was', 'warst|তুমি ছিলে|were', 'war|সে ছিল|was', 'waren|আমরা ছিলাম|were', 'wart|তোমরা ছিলে|were', 'waren|তারা ছিল / আপনি ছিলেন|were'], ['hatte|আমার ছিল|had', 'hattest|তোমার ছিল|had', 'hatte|তার ছিল|had', 'hatten|আমাদের ছিল|had', 'hattet|তোমাদের ছিল|had', 'hatten|তাদের / আপনার ছিল|had']) },
    ],
    diff: T('বাংলায় দুটোতেই "আছে" আসে। আমি কী বা কোথায় → **sein**: Ich **bin** hier। আমার কী আছে → **haben**: Ich **habe** Zeit। বয়সে **sein**: Ich **bin** 30। ক্ষুধায় **haben**: Ich **habe** Hunger।', 'What or where I am → **sein**: Ich **bin** hier. What I have → **haben**: Ich **habe** Zeit. Age uses **sein**: Ich **bin** 30. Hunger uses **haben**: Ich **habe** Hunger.'),
    examples: [['Ich [nom|bin] müde.', 'আমি ক্লান্ত।', 'I am tired.'], ['[akk|Hast] du morgen Zeit?', 'কাল তোমার সময় আছে?', 'Do you have time tomorrow?'], ['Gestern [nom|war] ich krank.', 'গতকাল আমি অসুস্থ ছিলাম।', 'I was ill yesterday.']],
    tip: T('"আমি ছিলাম"-এর জন্য মুখেও **war**, **hatte** বলে, Perfekt নয়।', 'For "I was" and "I had" people say **war** and **hatte**, also when speaking.'),
    quiz: [
      q('Ihr ___ sehr nett.', ['sind', 'seid', 'ist'], 1, 'ihr → seid।', 'ihr → seid.'),
      q('___ du Geschwister?', ['Hast', 'Bist', 'Hat'], 0, 'তোমার আছে? → haben: hast।', 'Do you have? → haben: hast.'),
      q('Ich ___ 28 Jahre alt.', ['habe', 'hatte', 'bin'], 2, 'বয়সে sein।', 'Age uses sein.'),
      q('Gestern ___ wir in Bonn.', ['sind', 'waren', 'war'], 1, 'gestern → waren।', 'gestern → waren.'),
      q('Er ___ Hunger.', ['ist', 'habt', 'hat'], 2, 'ক্ষুধায় haben: hat।', 'Hunger uses haben: hat.'),
    ],
    more: { topics: ['a2-g-praeteritum'], rules: ['praet'] }, find: /(?<=\s)(bin|bist|habe|hast|war)(?=\s)/,
  },
  {
    id: 'a1-praesens', lvl: 'a1', group: 'verb', de: 'Präsens', forms: '-e · -st · -t · -en', title: T('বর্তমান কাল: নিয়মিত ক্রিয়ার শেষ অংশ', 'Present tense: endings of regular verbs'),
    tables: [{ heads: ['Endung|শেষ অংশ|ending', 'kommen|আসা|to come', 'arbeiten|কাজ করা|to work'], c: ['akk', 'verb', 'verb'], rows: forms(['-e', '-st', '-t', '-en', '-t', '-en'],
      ['komme|আসি|come', 'kommst|আসো|come', 'kommt|আসে|comes', 'kommen|আসি|come', 'kommt|আসো|come', 'kommen|আসে / আসেন|come'], ['arbeite|কাজ করি|work', 'arbeitest|কাজ করো|work', 'arbeitet|কাজ করে|works', 'arbeiten|কাজ করি|work', 'arbeitet|কাজ করো|work', 'arbeiten|কাজ করে / করেন|work']) }],
    diff: T('মূল শব্দের শেষে **t** বা **d** থাকলে মাঝে একটা **e** ঢোকে, নইলে উচ্চারণ করা যায় না: du arbeit**e**st, er find**e**t।', 'If the stem ends in **t** or **d**, an **e** slips in so it can be pronounced: du arbeit**e**st, er find**e**t.'),
    examples: [['Ich [verb|komme] aus Bangladesch.', 'আমি বাংলাদেশ থেকে এসেছি।', 'I come from Bangladesh.'], ['Wo [verb|arbeitest] du?', 'তুমি কোথায় কাজ করো?', 'Where do you work?'], ['Wir [verb|wohnen] in Koblenz.', 'আমরা কোবলেনৎসে থাকি।', 'We live in Koblenz.']],
    tip: T('ছড়া: **e, st, t, en, t, en**। wir আর sie/Sie সবসময় মূল ক্রিয়ার মতোই।', 'Rhyme: **e, st, t, en, t, en**. wir and sie/Sie always look like the infinitive.'),
    quiz: [
      q('Er ___ in Bonn.', ['wohne', 'wohnt', 'wohnst'], 1, 'er → -t।', 'er → -t.'),
      q('Was ___ du?', ['machst', 'macht', 'mache'], 0, 'du → -st।', 'du → -st.'),
      q('Sie {আপনি~formal} ___ gut Deutsch.', ['lernt', 'lernst', 'lernen'], 2, 'Sie → -en।', 'Sie → -en.'),
      q('Lina ___ heute nicht.', ['arbeitt', 'arbeitet', 'arbeiten'], 1, 't-এর পরে e: arbeitet।', 'An e after the t: arbeitet.'),
      q('Ich ___ aus Dhaka.', ['kommen', 'kommt', 'komme'], 2, 'ich → -e।', 'ich → -e.'),
    ],
    find: /(?<=\s)(wohne|wohnt|komme|kommt|arbeite|arbeitet|kommst)(?=\s)/,
  },
  {
    id: 'a1-vokalwechsel', lvl: 'a1', group: 'verb', de: 'Verben mit Vokalwechsel', forms: 'du fährst · er isst', title: T('স্বর বদলানো ক্রিয়া', 'Verbs with a vowel change'),
    tables: [{ heads: ['ich|আমি|I', 'du|তুমি|you', 'er / sie|সে|he / she'], c: ['', 'verb', 'verb'], rows: [
      ['a → ä', 'fahre|যাই (গাড়িতে)|go', 'fährst|যাও|go', 'fährt|যায়|goes'], ['a → ä', 'schlafe|ঘুমাই|sleep', 'schläfst|ঘুমাও|sleep', 'schläft|ঘুমায়|sleeps'],
      ['e → i', 'esse|খাই|eat', 'isst|খাও|eat', 'isst|খায়|eats'], ['e → i', 'spreche|কথা বলি|speak', 'sprichst|কথা বলো|speak', 'spricht|কথা বলে|speaks'],
      ['e → i', 'gebe|দিই|give', 'gibst|দাও|give', 'gibt|দেয়|gives'], ['e → i', 'nehme|নিই|take', 'nimmst|নাও|take', 'nimmt|নেয়|takes'],
      ['e → ie', 'sehe|দেখি|see', 'siehst|দেখো|see', 'sieht|দেখে|sees'], ['e → ie', 'lese|পড়ি|read', 'liest|পড়ো|read', 'liest|পড়ে|reads'],
    ] }],
    diff: T('বদলায় শুধু **du** আর **er/sie/es**-এ। ich, wir, ihr, sie/Sie-তে মূল স্বরই থাকে: ihr **fahrt**, wir **essen**। আলাদা করে শেখো: wissen → ich **weiß**, du **weißt**, er **weiß**।', 'Only **du** and **er/sie/es** change. ich, wir, ihr and sie/Sie keep the vowel: ihr **fahrt**, wir **essen**. Learn separately: wissen → ich **weiß**, du **weißt**, er **weiß**.'),
    examples: [['[verb|Fährst] du mit dem Bus?', 'তুমি কি বাসে যাও?', 'Do you go by bus?'], ['Er [verb|isst] kein Fleisch.', 'সে মাংস খায় না।', 'He does not eat meat.'], ['Sie [verb|spricht] sehr schnell.', 'সে (মেয়ে) খুব দ্রুত কথা বলে।', 'She speaks very fast.']],
    tip: T('ছকে শুধু মাঝের দুই ঘর "জুতা" পরে: du আর er। বাকিরা খালি পায়ে।', 'Only du and er "wear the shoe"; everybody else stays barefoot.'),
    quiz: [
      q('Du ___ zu schnell.', ['fahrst', 'fährst', 'fährt'], 1, 'a → ä, du → -st।', 'a → ä, du → -st.'),
      q('Was ___ Rafi gern?', ['isst', 'esst', 'esse'], 0, 'e → i: er isst।', 'e → i: er isst.'),
      q('Ihr ___ gut Deutsch.', ['spricht', 'sprichst', 'sprecht'], 2, 'ihr-এ স্বর বদলায় না।', 'ihr keeps the vowel.'),
      q('Lina ___ ein Buch.', ['lest', 'lese', 'liest'], 2, 'e → ie: liest।', 'e → ie: liest.'),
      q('Ich ___ den Bus.', ['nehme', 'nimme', 'nimmt'], 0, 'ich-এ স্বর বদলায় না।', 'ich keeps the vowel.'),
    ],
    find: /(?<=\s)(fährt|fährst|isst|spricht|gibt|nimmt|sieht|liest|schläft)(?=[\s.,!?])/,
  },
  {
    id: 'a1-modalverben', lvl: 'a1', group: 'verb', de: 'Modalverben', forms: 'können · müssen · wollen', title: T('মোডাল ক্রিয়া: পারা, লাগা, চাওয়া', 'Modal verbs: can, must, want'),
    tables: [
      { heads: ['können|পারা|can', 'müssen|করতেই হওয়া|must', 'wollen|চাওয়া|want'], c: ['verb', 'verb', 'verb'], rows: forms(['kann|পারি|can', 'kannst|পারো|can', 'kann|পারে|can', 'können|পারি|can', 'könnt|পারো|can', 'können|পারে / পারেন|can'], ['muss|আমাকে করতেই হবে|must', 'musst|তোমাকে করতেই হবে|must', 'muss|তাকে করতেই হবে|must', 'müssen|আমাদের করতেই হবে|must', 'müsst|তোমাদের করতেই হবে|must', 'müssen|তাদের / আপনাকে করতেই হবে|must'], ['will|চাই|want', 'willst|চাও|want', 'will|চায়|wants', 'wollen|চাই|want', 'wollt|চাও|want', 'wollen|চায় / চান|want']) },
      { heads: ['dürfen|অনুমতি থাকা|may', 'sollen|করা উচিত (কেউ বলেছে)|should', 'möchten|চাওয়া (ভদ্রভাবে)|would like'], c: ['verb', 'verb', 'verb'], rows: forms(['darf|করতে পারি (অনুমতি আছে)|may', 'darfst|করতে পারো|may', 'darf|করতে পারে|may', 'dürfen|করতে পারি|may', 'dürft|করতে পারো|may', 'dürfen|করতে পারে / পারেন|may'], ['soll|আমাকে করতে বলা হয়েছে|should', 'sollst|তোমাকে করতে বলা হয়েছে|should', 'soll|তাকে করতে বলা হয়েছে|should', 'sollen|আমাদের করতে বলা হয়েছে|should', 'sollt|তোমাদের করতে বলা হয়েছে|should', 'sollen|তাদের / আপনাকে করতে বলা হয়েছে|should'], ['möchte|চাই|would like', 'möchtest|চাও|would like', 'möchte|চায়|would like', 'möchten|চাই|would like', 'möchtet|চাও|would like', 'möchten|চায় / চান|would like']) },
    ],
    diff: T('**können** = পারি (সামর্থ্য), **dürfen** = অনুমতি আছে। Du **musst nicht** = করতে হবে না। করা নিষেধ = Du **darfst nicht**।', '**können** = am able to, **dürfen** = am allowed to. Du **musst nicht** = you do not have to. Forbidden = Du **darfst nicht**.'),
    examples: [['Ich [verb|muss] heute [verb|arbeiten].', 'আজ আমাকে কাজ করতেই হবে।', 'I have to work today.'], ['[verb|Kannst] du mir [verb|helfen]?', 'তুমি কি আমাকে সাহায্য করতে পারো?', 'Can you help me?'], ['Ich [verb|möchte] einen Tee [verb|trinken].', 'আমি একটা চা খেতে চাই।', 'I would like to drink a tea.']],
    tip: T('ich আর er **সবসময় একই**, শেষে কোনো t নেই: ich kann, er kann। দ্বিতীয় ক্রিয়া মূল রূপে **একদম শেষে**।', 'ich and er are **always the same**, without a t: ich kann, er kann. The second verb goes **to the very end** in its basic form.'),
    quiz: [
      q('Er ___ gut kochen.', ['kannt', 'kann', 'könnt'], 1, 'er = ich: kann, t নেই।', 'er = ich: kann, no t.'),
      q('Hier ___ man nicht rauchen. {নিষেধ~forbidden}', ['darf', 'muss', 'will'], 0, 'নিষেধ: darf nicht।', 'Forbidden: darf nicht.'),
      q('Ich muss morgen früh ___.', ['stehe auf', 'aufgestanden', 'aufstehen'], 2, 'শেষে মূল ক্রিয়া।', 'The infinitive goes to the end.'),
      q('___ ihr mitkommen?', ['Willst', 'Wollt', 'Wollen'], 1, 'ihr → wollt।', 'ihr → wollt.'),
      q('Ich ___ bitte zahlen. {ভদ্রভাবে~politely}', ['möchte', 'möchtet', 'muss nicht'], 0, 'ভদ্রভাবে চাওয়া: möchte।', 'A polite wish: möchte.'),
    ],
    more: { topics: ['a2-g-modal'], rules: ['modal'] }, find: /(?<=\s)(kann|kannst|muss|musst|will|darf|möchte)(?=\s)/,
  },
  {
    id: 'a1-trennbar', lvl: 'a1', group: 'verb', de: 'Trennbare Verben', forms: 'anrufen → ich rufe an', title: T('যে ক্রিয়া দুই ভাগ হয়', 'Separable verbs'),
    tables: [{ heads: ['Verb|ক্রিয়া|verb', 'Satz|বাক্যে|in a sentence'], c: ['', 'verb'], rows: [
      ['an-', 'anrufen|ফোন করা|to call', 'Ich rufe dich an.|আমি তোমাকে ফোন করি।|I call you.'], ['auf-', 'aufstehen|ঘুম থেকে ওঠা|to get up', 'Ich stehe um sechs auf.|আমি ছয়টায় উঠি।|I get up at six.'],
      ['ein-', 'einkaufen|বাজার করা|to shop', 'Wir kaufen heute ein.|আমরা আজ বাজার করি।|We go shopping today.'], ['mit-', 'mitkommen|সাথে আসা|to come along', 'Kommst du mit?|তুমি কি সাথে আসবে?|Are you coming along?'],
      ['ab-', 'abfahren|ছেড়ে যাওয়া|to depart', 'Der Zug fährt gleich ab.|ট্রেন এখনই ছাড়বে।|The train leaves soon.'], ['aus-', 'ausmachen|বন্ধ করা|to switch off', 'Mach das Licht aus!|বাতি বন্ধ করো!|Switch off the light!'],
    ] }],
    diff: T('Modalverb থাকলে **জোড়া লেগেই** শেষে যায়: Ich **muss** dich **anrufen**। **be-, ver-, er-, ent-, ge-** কখনো আলাদা হয় না: Ich **verstehe** dich।', 'With a modal verb it stays **in one piece** at the end: Ich **muss** dich **anrufen**. **be-, ver-, er-, ent-, ge-** never split: Ich **verstehe** dich.'),
    examples: [['Wann [verb|stehst] du [verb|auf]?', 'তুমি কখন ওঠো?', 'When do you get up?'], ['Der Film [verb|fängt] um acht [verb|an].', 'ছবিটা আটটায় শুরু হয়।', 'The film starts at eight.'], ['Ich [verb|möchte] heute [verb|einkaufen].', 'আমি আজ বাজার করতে চাই।', 'I would like to go shopping today.']],
    tip: T('জোর যদি সামনের অংশে পড়ে (**AN**rufen), তাহলে ভাঙে। জোর পরে পড়লে (ver**STE**hen) ভাঙে না।', 'If the stress is on the prefix (**AN**rufen), it splits. If it comes later (ver**STE**hen), it does not.'),
    quiz: [
      q('Ich rufe dich morgen ___.', ['auf', 'an', 'ein'], 1, 'anrufen।', 'anrufen.'),
      q('Der Bus ___ um neun ___. (abfahren)', ['fährt … ab', 'abfährt … –', 'ab … fährt'], 0, 'ক্রিয়া ২ নম্বরে, ab শেষে।', 'The verb is second, ab goes last.'),
      q('Ich muss früh ___.', ['stehe auf', 'auf stehen', 'aufstehen'], 2, 'Modalverb-এর সাথে জোড়া থাকে।', 'In one piece with a modal verb.'),
      q('Was stimmt? {কোনটা ঠিক?~Which one is right?}', ['Ich stehe dich ver.', 'Ich verstehe dich.', 'Ich ver dich stehe.'], 1, 'ver- আলাদা হয় না।', 'ver- never splits.'),
      q('___ du heute mit?', ['Kommst', 'Mitkommst', 'Kommen'], 0, 'প্রশ্নে ক্রিয়া আগে, mit শেষে।', 'In a question the verb is first, mit last.'),
    ],
    more: { topics: ['a2-g-trennbar'], rules: ['trenn'] }, find: /(?<=^|\s)([Rr]ufe|[Rr]uf|ruft|steht|stehe|[Kk]ommst|kommt|macht|[Mm]ach|fängt|sieht) [^.,!?]*(?<=\s)(an|auf|mit|aus|zu)(?=[.!?])/,
  },
  {
    id: 'a1-perfekt', lvl: 'a1', group: 'verb', de: 'Perfekt', forms: 'ich habe gemacht', title: T('অতীত কাল, যেভাবে মুখে বলা হয়', 'The past tense used in speaking'),
    tables: [
      { heads: ['haben + …|বেশিরভাগ ক্রিয়া|most verbs', 'sein + …|এক জায়গা থেকে আরেক জায়গা|from A to B'], c: ['akk', 'dat'], rows: [
        ['ge…t', 'hat gemacht|করেছে|did', 'ist gereist|ভ্রমণ করেছে|travelled'], ['ge…t', 'hat gekauft|কিনেছে|bought', 'ist gelandet|নেমেছে (প্লেন)|landed'],
        ['ge…en', 'hat gegessen|খেয়েছে|ate', 'ist gegangen|গেছে (হেঁটে)|went'], ['ge…en', 'hat getrunken|পান করেছে|drank', 'ist gefahren|গেছে (গাড়িতে)|went (by car)'],
        ['ge…en', 'hat geschlafen|ঘুমিয়েছে|slept', 'ist gekommen|এসেছে|came'],
      ] },
    ],
    diff: T('নড়াচড়া (A → B) বা অবস্থা বদল হলে **sein**: gehen, fahren, kommen, aufstehen। দুটো ব্যতিক্রম: **ist geblieben** (থেকেছে), **ist gewesen** (ছিল)। বাকি সব **haben**।', 'Moving from A to B or changing state takes **sein**: gehen, fahren, kommen, aufstehen. Two exceptions: **ist geblieben** (stayed), **ist gewesen** (was). Everything else takes **haben**.'),
    examples: [['Ich [akk|habe] gestern viel [akk|gearbeitet].', 'গতকাল আমি অনেক কাজ করেছি।', 'I worked a lot yesterday.'], ['Wir [dat|sind] nach Köln [dat|gefahren].', 'আমরা কোলনে গিয়েছি।', 'We went to Cologne.'], ['[akk|Hast] du schon [akk|gegessen]?', 'তুমি কি খেয়েছ?', 'Have you eaten yet?']],
    tip: T('স্যান্ডউইচ ভাবো: **haben/sein** ২ নম্বরে, **ge…** একদম শেষে, বাকি সব মাঝখানে।', 'Think of a sandwich: **haben/sein** in second place, **ge…** at the very end, everything else in between.'),
    quiz: [
      q('Ich ___ Pizza gegessen.', ['bin', 'habe', 'hat'], 1, 'essen + haben।', 'essen + haben.'),
      q('Er ___ nach Hause gegangen.', ['ist', 'hat', 'sind'], 0, 'A → B: sein।', 'From A to B: sein.'),
      q('Was hast du gestern ___?', ['machen', 'machst', 'gemacht'], 2, 'machen → gemacht।', 'machen → gemacht.'),
      q('Wir haben Wasser ___.', ['getrinkt', 'getrunken', 'trinken'], 1, 'trinken → getrunken।', 'trinken → getrunken.'),
      q('Wann ___ du gekommen?', ['hast', 'habt', 'bist'], 2, 'kommen + sein।', 'kommen + sein.'),
    ],
    more: { topics: ['a2-g-perfekt'], rules: ['perfekt'] }, find: /(?<=\s)(habe|hat|bin|ist|haben|sind) [^.,!?]*\bge[a-zäöüß]+(t|en)(?=[.!?])/,
  },
  {
    id: 'a1-imperativ', lvl: 'a1', group: 'verb', de: 'Imperativ', forms: 'Komm! · Kommt! · Kommen Sie!', title: T('আদেশ আর অনুরোধ', 'Commands and requests'),
    tables: [{ heads: ['du|তুমি|you', 'ihr|তোমরা|you all', 'Sie|আপনি|formal'], c: ['nom', 'akk', 'dat'], rows: [
      ['kommen|আসা|to come', 'Komm!|এসো!|Come!', 'Kommt!|এসো সবাই!|Come!', 'Kommen Sie!|আসুন!|Come!'], ['warten|অপেক্ষা করা|to wait', 'Warte!|দাঁড়াও!|Wait!', 'Wartet!|দাঁড়াও সবাই!|Wait!', 'Warten Sie!|দাঁড়ান!|Wait!'],
      ['nehmen|নেওয়া|to take', 'Nimm!|নাও!|Take!', 'Nehmt!|নাও সবাই!|Take!', 'Nehmen Sie!|নিন!|Take!'], ['fahren|চালানো|to drive', 'Fahr!|চালাও!|Drive!', 'Fahrt!|চালাও সবাই!|Drive!', 'Fahren Sie!|চালান!|Drive!'],
      ['sein|হওয়া|to be', 'Sei ruhig!|চুপ থাকো!|Be quiet!', 'Seid ruhig!|চুপ থাকো সবাই!|Be quiet!', 'Seien Sie ruhig!|চুপ থাকুন!|Be quiet!'],
    ] }],
    diff: T('du-রূপে **-st** আর **du** দুটোই বাদ: du kommst → **Komm!** e → i থাকে (**Nimm!**), কিন্তু ä হয় না (**Fahr!**)। Sie-তে **Sie** থেকে যায়।', 'The du form drops both **-st** and **du**: du kommst → **Komm!** e → i stays (**Nimm!**), but there is no ä (**Fahr!**). The formal form keeps **Sie**.'),
    examples: [['[nom|Komm] bitte mal her!', 'একটু এদিকে এসো তো!', 'Come here, please!'], ['[dat|Nehmen Sie] bitte Platz!', 'দয়া করে বসুন!', 'Please have a seat!'], ['[nom|Ruf] mich morgen [nom|an]!', 'কাল আমাকে ফোন দিও!', 'Call me tomorrow!']],
    tip: T('শুধু "Komm!" শুনতে কড়া। **bitte** বা **mal** জুড়লেই নরম হয়: Komm **bitte mal**!', 'A bare "Komm!" sounds harsh. Add **bitte** or **mal** to soften it: Komm **bitte mal**!'),
    quiz: [
      q('(du) ___ bitte langsam!', ['Sprichst', 'Sprich', 'Spreche'], 1, 'e → i, -st বাদ।', 'e → i, drop -st.'),
      q('(Sie) ___ bitte hier!', ['Warten Sie', 'Warte', 'Sie warten'], 0, 'ক্রিয়া আগে, তারপর Sie।', 'The verb first, then Sie.'),
      q('(ihr) ___ leise!', ['Sei', 'Sind', 'Seid'], 2, 'ihr → Seid।', 'ihr → Seid.'),
      q('(du) ___ vorsichtig!', ['Fähr', 'Fahr', 'Fährst'], 1, 'এখানে ä হয় না।', 'No ä here.'),
      q('(du) ___ das Fenster zu!', ['Mach', 'Machst', 'Macht'], 0, 'du mach(st) → Mach!', 'du mach(st) → Mach!'),
    ],
    more: { topics: ['a2-g-imperativ'], rules: ['imp'] }, find: /(?<=^|[.!?] )(Komm|Kommen Sie|Warte|Nimm|Nehmen Sie|Ruf|Mach|Sag)( [^.?!]*)?!/,
  },
  // ---------- sentences ----------
  {
    id: 'a1-satzbau', lvl: 'a1', group: 'satz', de: 'Satzbau: Verbposition', forms: 'Das Verb steht auf Platz 2', title: T('বাক্য গঠন: ক্রিয়া কোথায় বসে', 'Word order: where the verb goes'),
    tables: [
      { title: T('সাধারণ বাক্য: ক্রিয়া ২ নম্বরে', 'Statement: the verb comes second'), heads: ['1|প্রথম|first', '2: Verb|ক্রিয়া|verb', 'Rest|বাকি|the rest'], c: ['', 'verb', ''], rows: [
        ['', 'Ich|আমি|I', 'lerne|শিখি|learn', 'heute Deutsch.|আজ জার্মান।|German today.'], ['', 'Heute|আজ|today', 'lerne|শিখি|learn', 'ich Deutsch.|আমি জার্মান।|I … German.'], ['', 'Wo|কোথায়|where', 'lernst|শেখো|learn', 'du Deutsch?|তুমি জার্মান?|do you … German?'],
      ] },
      { title: T('হ্যাঁ/না প্রশ্ন: ক্রিয়া ১ নম্বরে', 'Yes/no question: the verb comes first'), heads: ['1: Verb|ক্রিয়া|verb', '2|কর্তা|subject', 'Rest|বাকি|the rest'], c: ['verb', '', ''], rows: [
        ['', 'Lernst|শেখো|learn', 'du|তুমি|you', 'heute Deutsch?|আজ জার্মান?|German today?'], ['', 'Hast|আছে|have', 'du|তোমার|you', 'Zeit?|সময়?|time?'],
      ] },
      { title: T('দুই ক্রিয়া: একটা ২ নম্বরে, একটা শেষে', 'Two verbs: one second, one last'), heads: ['1|প্রথম|first', '2: Verb|ক্রিয়া|verb', 'Mitte|মাঝখান|middle', 'Ende|শেষ|end'], c: ['', 'verb', '', 'verb'], rows: [
        ['', 'Ich|আমি|I', 'muss|করতেই হবে|must', 'heute|আজ|today', 'arbeiten.|কাজ করা|work'], ['', 'Ich|আমি|I', 'habe|(Perfekt)|have', 'gestern|গতকাল|yesterday', 'gearbeitet.|কাজ করেছি|worked'],
      ] },
    ],
    diff: T('বাংলায় ক্রিয়া শেষে, জার্মানে **২ নম্বর জায়গায়**। "২ নম্বর" মানে দ্বিতীয় শব্দ নয়, দ্বিতীয় **অংশ**: **Am Montag** | **lerne** | ich।', 'The verb comes in **second place**. That means the second **part**, not the second word: **Am Montag** | **lerne** | ich.'),
    examples: [['Morgen [verb|fahre] ich nach Bonn.', 'কাল আমি বনে যাচ্ছি।', 'Tomorrow I am going to Bonn.'], ['[verb|Kommst] du aus Indien?', 'তুমি কি ভারত থেকে এসেছ?', 'Do you come from India?'], ['Ich [verb|kann] heute nicht [verb|kommen].', 'আমি আজ আসতে পারব না।', 'I cannot come today.']],
    tip: T('ক্রিয়া হলো ২ নম্বর চেয়ারের মালিক, কখনো চেয়ার ছাড়ে না। সময় সামনে এলে **ich** সরে পেছনে যায়।', 'The verb owns chair number 2 and never leaves it. If the time comes first, **ich** has to move behind the verb.'),
    quiz: [
      q('Was stimmt? {কোনটা ঠিক?~Which one is right?}', ['Heute ich arbeite.', 'Heute arbeite ich.', 'Heute ich arbeiten.'], 1, 'ক্রিয়া ২ নম্বরে।', 'The verb comes second.'),
      q('Was stimmt?', ['Hast du Zeit?', 'Du Zeit hast?', 'Zeit du hast?'], 0, 'হ্যাঁ/না প্রশ্নে ক্রিয়া আগে।', 'In a yes/no question the verb is first.'),
      q('Ich ___ morgen ___. (kommen, können)', ['kommen … kann', 'komme … kann', 'kann … kommen'], 2, 'kann ২ নম্বরে, kommen শেষে।', 'kann second, kommen last.'),
      q('Am Montag ___ keine Zeit.', ['ich habe', 'habe ich', 'ich haben'], 1, 'Am Montag = ১ নম্বর, তারপর ক্রিয়া।', 'Am Montag is place 1, then the verb.'),
      q('Wo ___?', ['wohnst du', 'du wohnst', 'du wohnen'], 0, 'W-শব্দ ১, ক্রিয়া ২।', 'W-word first, verb second.'),
    ],
    more: { rules: ['v2', 'inv', 'jn', 'wfrage', 'modal'] }, find: /(?<=^|[.!?] )(Heute|Morgen|Jetzt|Dann|Hier|Leider) [a-zäöüß]+ (ich|er|sie|wir|es|man)(?=\s)/,
  },
  {
    id: 'a1-w-fragen', lvl: 'a1', group: 'satz', de: 'W-Fragen', forms: 'wer · was · wo · wann', title: T('প্রশ্নবোধক শব্দ', 'Question words'),
    tables: [{ heads: ['Frage|প্রশ্ন|question'], c: ['verb'], rows: [
      ['Wer?|কে?|who?', 'Wer ist das?|এ কে?|Who is that?'], ['Was?|কী?|what?', 'Was machst du?|তুমি কী করছ?|What are you doing?'], ['Wo?|কোথায় (আছে)?|where?', 'Wo wohnst du?|তুমি কোথায় থাকো?|Where do you live?'],
      ['Wohin?|কোথায় (যাও)?|where to?', 'Wohin gehst du?|তুমি কোথায় যাচ্ছ?|Where are you going?'], ['Woher?|কোথা থেকে?|where from?', 'Woher kommst du?|তুমি কোথা থেকে এসেছ?|Where do you come from?'],
      ['Wann?|কখন?|when?', 'Wann kommst du?|তুমি কখন আসবে?|When are you coming?'], ['Wie?|কেমন? কীভাবে?|how?', 'Wie geht es dir?|তুমি কেমন আছ?|How are you?'], ['Warum?|কেন?|why?', 'Warum lernst du Deutsch?|তুমি জার্মান শেখো কেন?|Why are you learning German?'],
      ['Wie viel?|কত?|how much?', 'Wie viel kostet das?|এটার দাম কত?|How much is it?'], ['Welcher / Welche / Welches?|কোনটা?|which?', 'Welcher Bus fährt nach Köln?|কোন বাস কোলনে যায়?|Which bus goes to Cologne?'],
      ['Wen? (Akk.)|কাকে?|whom?', 'Wen rufst du an?|তুমি কাকে ফোন করছ?|Whom are you calling?'], ['Wem? (Dat.)|কাকে?|to whom?', 'Wem hilfst du?|তুমি কাকে সাহায্য করছ?|Whom are you helping?'],
    ] }],
    diff: T('বাংলায় "কোথায়" একটাই, জার্মানে তিনটা: থাকা → **wo**, যাওয়া → **wohin**, আসা → **woher**। আর ইংরেজি who নয়: **wer** = কে, **wo** = কোথায়।', 'German has three words for "where": being → **wo**, going → **wohin**, coming → **woher**. Careful: **wer** = who, **wo** = where.'),
    examples: [['[verb|Wo] arbeitest du?', 'তুমি কোথায় কাজ করো?', 'Where do you work?'], ['[verb|Wann] fährt der nächste Zug?', 'পরের ট্রেন কখন?', 'When does the next train leave?'], ['[verb|Wie lange] wohnst du schon hier?', 'তুমি কতদিন ধরে এখানে থাকো?', 'How long have you lived here?']],
    tip: T('W-শব্দ সবসময় **১**, ক্রিয়া **২**, তারপর মানুষ: **Wo – wohnst – du?**', 'The W-word is always **1**, the verb **2**, then the person: **Wo – wohnst – du?**'),
    quiz: [
      q('___ kommst du? – Aus Bangladesch.', ['Wo', 'Woher', 'Wohin'], 1, 'কোথা থেকে: woher।', 'Where from: woher.'),
      q('___ ist das? – Das ist Luca.', ['Wer', 'Wo', 'Was'], 0, 'মানুষ: wer।', 'A person: wer.'),
      q('___ kostet der Kaffee?', ['Wann', 'Wer', 'Wie viel'], 2, 'দাম: wie viel।', 'A price: wie viel.'),
      q('___ gehst du? – Ins Kino.', ['Wo', 'Wohin', 'Woher'], 1, 'কোথায় যাচ্ছ: wohin।', 'Going somewhere: wohin.'),
      q('___ kommst du nicht? – Ich bin krank.', ['Warum', 'Wann', 'Wie'], 0, 'কারণ: warum।', 'A reason: warum.'),
    ],
    more: { rules: ['wfrage'] }, find: /(?<=^|[.!?] )(Wo|Wer|Was|Wann|Woher|Wohin|Wie|Warum)(?= [^.!?]*\?)/,
  },
  {
    id: 'a1-nicht-kein', lvl: 'a1', group: 'satz', de: 'Negation', forms: 'nicht · kein', title: T('না-বোধক বাক্য', 'Negative sentences'),
    tables: [
      { heads: ['kein|নেই, কোনো … না|no, not a', 'nicht|না, নয়|not'], c: ['akk', 'nom'], rows: [
        ['Wann?|কখন?|when?', 'ein … / ohne Artikel|সামনে ein বা কিছুই নেই|with ein or no article', 'alles andere|বাকি সব|everything else'],
        ['Nomen|বিশেষ্য|noun', 'Ich habe kein Auto.|আমার গাড়ি নেই।|I have no car.', 'Das ist nicht mein Auto.|এটা আমার গাড়ি নয়।|That is not my car.'],
        ['Verb|ক্রিয়া|verb', '–', 'Ich schlafe nicht.|আমি ঘুমাই না।|I am not sleeping.'],
        ['Adjektiv|বিশেষণ|adjective', '–', 'Das ist nicht teuer.|এটা দামি নয়।|That is not expensive.'],
        ['Ort|জায়গা|place', '–', 'Ich wohne nicht in Bonn.|আমি বনে থাকি না।|I do not live in Bonn.'],
      ] },
    ],
    diff: T('নিজেকে জিজ্ঞেস করো: হ্যাঁ-বাক্যে কি **ein** ছিল, বা কিছুই ছিল না? তাহলে **kein**। **der, mein, ক্রিয়া, বিশেষণ** হলে **nicht**।', 'Ask yourself: did the positive sentence have **ein** or no article? Then **kein**. With **der, mein, a verb or an adjective** use **nicht**.'),
    examples: [['Ich trinke [akk|keinen] Kaffee.', 'আমি কফি খাই না।', 'I do not drink coffee.'], ['Ich verstehe das [nom|nicht].', 'আমি এটা বুঝতে পারছি না।', 'I do not understand that.'], ['Er kommt heute [nom|nicht] mit.', 'সে আজ সাথে আসছে না।', 'He is not coming along today.']],
    tip: T('**kein = k + ein**। ein বসতে পারলেই kein বসবে। আর nicht থাকে শেষের দিকে, তবে বিশেষণ আর জায়গার **ঠিক আগে**।', '**kein = k + ein**. If ein would fit, use kein. nicht stands near the end, but **right before** an adjective or a place.'),
    quiz: [
      q('Ich habe ___ Zeit.', ['nicht', 'keine', 'kein'], 1, 'Zeit-এর আর্টিকেল নেই, die: keine।', 'Zeit has no article, die: keine.'),
      q('Das Essen ist ___ gut.', ['nicht', 'kein', 'keine'], 0, 'বিশেষণ: nicht।', 'Adjective: nicht.'),
      q('Das ist ___ mein Schlüssel.', ['kein', 'keinen', 'nicht'], 2, 'mein-এর সাথে nicht।', 'With mein use nicht.'),
      q('Wir kommen heute ___.', ['kein', 'nicht', 'keine'], 1, 'ক্রিয়া: nicht।', 'Verb: nicht.'),
      q('Er isst ___ Fleisch.', ['kein', 'nicht', 'keinen'], 0, 'das Fleisch, আর্টিকেল ছাড়া: kein।', 'das Fleisch without an article: kein.'),
    ],
    more: { rules: ['nicht'] }, find: /(?<=\s)(nicht|kein|keine|keinen)(?=[\s.,!?])/,
  },
  {
    id: 'a1-konnektoren', lvl: 'a1', group: 'satz', de: 'Konnektoren', forms: 'und · aber · oder · denn', title: T('সংযোজক শব্দ: দুই বাক্য জোড়া দেওয়া', 'Connectors: joining two sentences'),
    tables: [{ heads: ['Beispiel|উদাহরণ|example'], c: [''], rows: [
      ['und|আর, এবং|and', 'Ich koche und du isst.|আমি রাঁধি আর তুমি খাও।|I cook and you eat.'], ['aber|কিন্তু|but', 'Ich bin müde, aber ich lerne.|আমি ক্লান্ত, কিন্তু শিখছি।|I am tired, but I am studying.'],
      ['oder|অথবা, নাকি|or', 'Kommst du oder bleibst du hier?|তুমি আসছ, নাকি এখানে থাকছ?|Are you coming or staying here?'], ['denn|কারণ|because', 'Ich komme nicht, denn ich bin krank.|আমি আসছি না, কারণ আমি অসুস্থ।|I am not coming because I am ill.'],
      ['sondern|বরং|but rather', 'Das ist kein Tee, sondern Kaffee.|এটা চা নয়, বরং কফি।|This is not tea but coffee.'],
    ] }],
    diff: T('**aber** = কিন্তু। **sondern** = বরং, শুধু **nicht/kein**-এর পরে, যখন ভুলটা ঠিক করছ। **denn** আর **weil** দুটোই "কারণ", তবে weil-এ ক্রিয়া শেষে যায় (A2)।', '**aber** = but. **sondern** = but rather, only after **nicht/kein** when you correct something. **denn** and **weil** both mean because, but weil sends the verb to the end (A2).'),
    examples: [['Ich habe Hunger, [verb|aber] ich habe kein Geld.', 'আমার খিদে পেয়েছে, কিন্তু টাকা নেই।', 'I am hungry, but I have no money.'], ['Möchtest du Tee [verb|oder] Kaffee?', 'তুমি চা খাবে, নাকি কফি?', 'Would you like tea or coffee?'], ['Ich lerne Deutsch, [verb|denn] ich wohne hier.', 'আমি জার্মান শিখি, কারণ আমি এখানে থাকি।', 'I am learning German because I live here.']],
    tip: T('পাঁচ বন্ধু: **A**ber, **D**enn, **U**nd, **S**ondern, **O**der = **ADUSO**। এদের পরে ক্রম বদলায় না: শব্দ + কর্তা + ক্রিয়া।', 'Five friends: **A**ber, **D**enn, **U**nd, **S**ondern, **O**der = **ADUSO**. They do not change the word order: word + subject + verb.'),
    quiz: [
      q('Ich bin krank, ___ ich arbeite.', ['oder', 'aber', 'denn'], 1, 'উল্টো কথা: aber।', 'A contrast: aber.'),
      q('Er bleibt zu Hause, ___ er ist müde.', ['denn', 'oder', 'sondern'], 0, 'কারণ: denn।', 'A reason: denn.'),
      q('Ich komme nicht heute, ___ morgen.', ['aber', 'und', 'sondern'], 2, 'nicht … sondern।', 'nicht … sondern.'),
      q('Was stimmt?', ['Ich bin müde, denn arbeite ich viel.', 'Ich bin müde, denn ich arbeite viel.', 'Ich bin müde, denn ich viel arbeite.'], 1, 'denn-এর পরে সাধারণ ক্রম।', 'Normal order after denn.'),
      q('Fährst du mit dem Bus ___ mit dem Zug?', ['oder', 'denn', 'aber'], 0, 'দুটোর একটা: oder।', 'One of two: oder.'),
    ],
    more: { rules: ['pos0', 'denn'] }, find: /(?<=, |\s)(aber|denn|oder|sondern)(?= (ich|er|sie|wir|das|es|kein|nur|du)\s)/,
  },
  // ---------- time, place, numbers ----------
  {
    id: 'a1-praepositionen', lvl: 'a1', group: 'wort', de: 'Präpositionen mit Akkusativ und Dativ', forms: 'für, ohne · mit, bei, zu', title: T('Akkusativ আর Dativ-এর অব্যয়', 'Prepositions with Akkusativ or Dativ'),
    tables: [
      { title: T('সবসময় Akkusativ', 'Always Akkusativ'), heads: ['Beispiel|উদাহরণ|example'], c: ['akk'], rows: [
        ['für|জন্য|for', 'für den Bruder|ভাইয়ের জন্য|for the brother'], ['ohne|ছাড়া|without', 'ohne einen Schirm|ছাতা ছাড়া|without an umbrella'], ['durch|মধ্য দিয়ে|through', 'durch den Park|পার্কের মধ্য দিয়ে|through the park'], ['gegen|বিরুদ্ধে|against', 'gegen den Regen|বৃষ্টির বিরুদ্ধে|against the rain'], ['um|চারপাশে; …টায়|around; at', 'um den Tisch|টেবিলের চারপাশে|around the table'],
      ] },
      { title: T('সবসময় Dativ', 'Always Dativ'), heads: ['Beispiel|উদাহরণ|example'], c: ['dat'], rows: [
        ['mit|সাথে, দিয়ে|with, by', 'mit dem Bus|বাসে করে|by bus'], ['bei|কাছে, ওখানে|at, near', 'bei meiner Tante|আমার খালার বাসায়|at my aunt’s'], ['zu|কাছে, দিকে|to', 'zum Arzt (zu dem)|ডাক্তারের কাছে|to the doctor'], ['von|থেকে, এর|from, of', 'vom Chef (von dem)|বসের কাছ থেকে|from the boss'],
        ['aus|ভেতর থেকে, (দেশ) থেকে|out of, from', 'aus dem Haus|বাসা থেকে|out of the house'], ['nach|পরে; (শহর) এ|after; to', 'nach der Arbeit|কাজের পরে|after work'], ['seit|থেকে (এখনও চলছে)|since, for', 'seit einem Jahr|এক বছর ধরে|for a year'],
      ] },
    ],
    diff: T('"কোথাও যাওয়া": শহর বা দেশ → **nach** Köln। মানুষ বা জায়গা → **zum** Arzt, **zur** Arbeit। নিজের বাসায় যাচ্ছি → **nach Hause**, বাসায় আছি → **zu Hause**।', 'Going somewhere: a city or country → **nach** Köln. A person or place → **zum** Arzt, **zur** Arbeit. Going home → **nach Hause**, being at home → **zu Hause**.'),
    examples: [['Das Geschenk ist für [akk|meinen Vater].', 'উপহারটা আমার বাবার জন্য।', 'The present is for my father.'], ['Ich fahre mit [dat|dem Zug].', 'আমি ট্রেনে করে যাই।', 'I go by train.'], ['Nach [dat|der Arbeit] gehe ich [dat|zum Arzt].', 'কাজের পরে আমি ডাক্তারের কাছে যাই।', 'After work I go to the doctor.']],
    tip: T('Akkusativ: **DOGFU** = durch, ohne, gegen, für, um। Dativ, গানের মতো: **aus, bei, mit, nach, seit, von, zu**।', 'Akkusativ: **DOGFU** = durch, ohne, gegen, für, um. Dativ, like a song: **aus, bei, mit, nach, seit, von, zu**.'),
    quiz: [
      q('Ich fahre mit ___ Bus.', ['den', 'dem', 'der'], 1, 'mit + Dativ: dem Bus।', 'mit + Dativ: dem Bus.'),
      q('Das ist für ___. (du)', ['dich', 'dir', 'du'], 0, 'für + Akkusativ: dich।', 'für + Akkusativ: dich.'),
      q('Ich gehe ___ Arzt.', ['nach', 'zur', 'zum'], 2, 'zu dem = zum।', 'zu dem = zum.'),
      q('Wir fliegen ___ Bangladesch.', ['nach', 'zu', 'bei'], 0, 'দেশ: nach।', 'A country: nach.'),
      q('Ich trinke Kaffee ohne ___ Zucker. (der)', ['dem', 'der', 'den'], 2, 'ohne + Akkusativ: den।', 'ohne + Akkusativ: den.'),
    ],
    more: { topics: ['a2-g-dativ'], rules: ['kasus'] }, find: /(?<=\s)(mit|für|bei|ohne|nach|zum|zur) (de[mrn]|meine[mrn]?|mir|dich|dir|Arzt|Arbeit|Hause)(?=[\s.,!?])/,
  },
  {
    id: 'a1-wo-wohin', lvl: 'a1', group: 'wort', de: 'Wechselpräpositionen', forms: 'Wo? im · Wohin? ins', title: T('দুই Kasus-এর অব্যয়: কোথায় আছে, কোথায় যাচ্ছে', 'Two-way prepositions: where it is, where it goes'),
    tables: [{ heads: ['Wohin?|কোথায় যাচ্ছে? → Akkusativ|where to? → Akkusativ', 'Wo?|কোথায় আছে? → Dativ|where? → Dativ'], c: ['akk', 'dat'], rows: [
      ['in|ভেতরে|in', 'ins Kino|সিনেমায় (যাই)|to the cinema', 'im Kino|সিনেমায় (আছি)|at the cinema'], ['an|গায়ে, ধারে|on, at', 'an die Wand|দেয়ালে (লাগাই)|onto the wall', 'an der Wand|দেয়ালে (আছে)|on the wall'],
      ['auf|উপরে (লেগে)|on', 'auf den Tisch|টেবিলের উপর (রাখি)|onto the table', 'auf dem Tisch|টেবিলের উপর (আছে)|on the table'], ['unter|নিচে|under', 'unter das Bett|খাটের নিচে (রাখি)|under the bed', 'unter dem Bett|খাটের নিচে (আছে)|under the bed'],
      ['über|উপরে (ফাঁক রেখে)|above', 'über den Tisch|টেবিলের উপরে (ঝোলাই)|above the table', 'über dem Tisch|টেবিলের উপরে (আছে)|above the table'], ['neben|পাশে|next to', 'neben die Tür|দরজার পাশে (রাখি)|next to the door', 'neben der Tür|দরজার পাশে (আছে)|next to the door'],
      ['vor|সামনে|in front of', 'vor das Haus|বাসার সামনে (যাই)|to the front of the house', 'vor dem Haus|বাসার সামনে (আছি)|in front of the house'], ['hinter|পেছনে|behind', 'hinter das Haus|বাসার পেছনে (যাই)|behind the house', 'hinter dem Haus|বাসার পেছনে (আছি)|behind the house'],
      ['zwischen|মাঝখানে|between', 'zwischen die Stühle|চেয়ারগুলোর মাঝে (রাখি)|between the chairs', 'zwischen den Stühlen|চেয়ারগুলোর মাঝে (আছে)|between the chairs'],
    ] }],
    diff: T('বাংলায় দুটোই "টেবিলের উপর"। জার্মানে দেখো: জিনিসটা কি **জায়গা বদলাচ্ছে**? হ্যাঁ → **Akkusativ**। না, ওখানেই আছে → **Dativ**। in das = **ins**, in dem = **im**, an dem = **am**।', 'Ask: is it **changing place**? Yes → **Akkusativ**. No, it is already there → **Dativ**. in das = **ins**, in dem = **im**, an dem = **am**.'),
    examples: [['Ich gehe [akk|ins Kino].', 'আমি সিনেমায় যাই।', 'I am going to the cinema.'], ['Ich bin [dat|im Kino].', 'আমি সিনেমায় আছি।', 'I am at the cinema.'], ['Das Buch liegt auf [dat|dem Tisch].', 'বইটা টেবিলের উপর আছে।', 'The book is on the table.']],
    tip: T('**A**kkusativ = **A**ktion (চলছে), **D**ativ = **D**a (ওখানেই আছে)।', '**A**kkusativ = **A**ction, **D**ativ = **D**a (there already).'),
    quiz: [
      q('Wir gehen ___ Park.', ['im', 'in den', 'in dem'], 1, 'যাচ্ছি → Akkusativ: der Park, in den।', 'Going → Akkusativ: in den Park.'),
      q('Die Katze schläft unter ___ Bett.', ['dem', 'das', 'den'], 0, 'আছে → Dativ: dem Bett।', 'Being there → Dativ: dem Bett.'),
      q('Ich bin ___ Büro.', ['ins', 'in das', 'im'], 2, 'আছি → im Büro।', 'Being there → im Büro.'),
      q('Leg das Handy auf ___ Tisch!', ['dem', 'den', 'der'], 1, 'রাখা, জায়গা বদলাচ্ছে → den Tisch।', 'It changes place → den Tisch.'),
      q('Das Bild hängt an ___ Wand.', ['der', 'die', 'den'], 0, 'ঝুলে আছে → Dativ: der Wand।', 'It is already hanging → Dativ: der Wand.'),
    ],
    more: { topics: ['a2-g-wechsel'], rules: ['wechsel'] }, find: /(?<=\s)(ins|im|auf dem|auf den|neben der|vor dem|in den|unter dem) [A-ZÄÖÜ][a-zäöüß]+/,
  },
  {
    id: 'a1-zeit', lvl: 'a1', group: 'wort', de: 'Zeitangaben', forms: 'um · am · im', title: T('সময়, দিন আর মাস বলা', 'Telling the time, days and months'),
    tables: [
      { title: T('কোন সময়ের আগে কী', 'Which word for which time'), heads: ['Beispiel|উদাহরণ|example'], c: ['verb'], rows: [
        ['um|ঘড়ির সময়|clock time', 'um acht Uhr|আটটায়|at eight'], ['am|দিন, তারিখ, দিনের ভাগ|day, date, part of day', 'am Montag, am Abend|সোমবারে, সন্ধ্যায়|on Monday, in the evening'], ['im|মাস, ঋতু|month, season', 'im Mai, im Sommer|মে মাসে, গ্রীষ্মে|in May, in summer'], ['von … bis|থেকে … পর্যন্ত|from … to', 'von neun bis fünf|নয়টা থেকে পাঁচটা|from nine to five'], ['ohne|কিছু লাগে না|no word', '2026 / nächste Woche|২০২৬ সালে / আগামী সপ্তাহে|in 2026 / next week'],
      ] },
      { title: T('ঘড়ি: অফিসে আর কথায়', 'The clock: official and spoken'), heads: ['offiziell|ট্রেন, রেডিও|trains, radio', 'im Alltag|মুখের কথা|everyday'], c: ['', 'nom'], rows: [
        ['14:00', 'vierzehn Uhr|দুপুর দুইটা|2 p.m.', 'zwei (Uhr)|দুইটা|two'], ['14:10', 'vierzehn Uhr zehn|দুইটা দশ|2.10 p.m.', 'zehn nach zwei|দুইটা বেজে দশ|ten past two'], ['14:15', 'vierzehn Uhr fünfzehn|দুইটা পনেরো|2.15 p.m.', 'Viertel nach zwei|সোয়া দুইটা|quarter past two'],
        ['14:30', 'vierzehn Uhr dreißig|দুইটা ত্রিশ|2.30 p.m.', 'halb drei|আড়াইটা|half past two'], ['14:45', 'vierzehn Uhr fünfundvierzig|দুইটা পঁয়তাল্লিশ|2.45 p.m.', 'Viertel vor drei|পৌনে তিনটা|quarter to three'],
      ] },
    ],
    diff: T('সাবধান: **halb drei** = আড়াইটা (২:৩০), সাড়ে তিনটা নয়! জার্মানরা **পরের** ঘণ্টার দিকে তাকায়: তিনটার অর্ধেক পথ।', 'Careful: **halb drei** = 2:30, not 3:30! Germans look at the **next** hour: half of the way to three.'),
    examples: [['Der Kurs beginnt [verb|um] neun Uhr.', 'কোর্স নয়টায় শুরু হয়।', 'The course starts at nine.'], ['[verb|Am] Samstag habe ich frei.', 'শনিবারে আমার ছুটি।', 'I am off on Saturday.'], ['Wir treffen uns [verb|um halb acht].', 'আমরা সাড়ে সাতটায় দেখা করব।', 'We meet at half past seven.']],
    tip: T('ছোট থেকে বড়: **um** (মিনিট) → **am** (দিন) → **im** (মাস)। একটা ব্যতিক্রম: **in der Nacht**।', 'From small to big: **um** (minutes) → **am** (day) → **im** (month). One exception: **in der Nacht**.'),
    quiz: [
      q('___ Freitag gehe ich schwimmen.', ['Um', 'Am', 'Im'], 1, 'দিন: am।', 'A day: am.'),
      q('Der Bus kommt ___ acht Uhr.', ['um', 'am', 'im'], 0, 'ঘড়ি: um।', 'Clock time: um.'),
      q('Ich habe ___ Mai Geburtstag.', ['am', 'um', 'im'], 2, 'মাস: im।', 'A month: im.'),
      q('halb vier = ?', ['4:30', '3:30', '3:45'], 1, 'চারটার অর্ধেক পথ: 3:30।', 'Half of the way to four: 3:30.'),
      q('8:45 = ?', ['Viertel vor neun', 'Viertel nach acht', 'halb neun'], 0, 'পৌনে নয়টা।', 'Quarter to nine.'),
    ],
    more: { rules: ['tekamolo'] }, find: /(?<=^|\s)([Uu]m (halb )?[a-zäöü]+( Uhr)?(?=[\s.,!?])|[Aa]m (Montag|Dienstag|Mittwoch|Donnerstag|Freitag|Samstag|Sonntag|Abend|Morgen)|im (Mai|Juni|Juli|August|September|Oktober|Winter|Sommer))/,
  },
  {
    id: 'a1-zahlen', lvl: 'a1', group: 'wort', de: 'Zahlen', forms: 'eins · zwei · drei', title: T('সংখ্যা ০ থেকে ১০০০', 'Numbers from 0 to 1000'),
    tables: [
      { title: T('০ থেকে ১৯', '0 to 19'), heads: ['0–6|০–৬|0–6', '7–12|৭–১২|7–12', '13–19|১৩–১৯|13–19'], c: ['nom', 'akk', 'dat'], rows: [
        ['', 'null|০ শূন্য|0', 'sieben|৭ সাত|7', 'dreizehn|১৩ তেরো|13'], ['', 'eins|১ এক|1', 'acht|৮ আট|8', 'vierzehn|১৪ চৌদ্দ|14'], ['', 'zwei|২ দুই|2', 'neun|৯ নয়|9', 'fünfzehn|১৫ পনেরো|15'],
        ['', 'drei|৩ তিন|3', 'zehn|১০ দশ|10', 'sechzehn|১৬ ষোলো|16'], ['', 'vier|৪ চার|4', 'elf|১১ এগারো|11', 'siebzehn|১৭ সতেরো|17'], ['', 'fünf|৫ পাঁচ|5', 'zwölf|১২ বারো|12', 'achtzehn|১৮ আঠারো|18'], ['', 'sechs|৬ ছয়|6', '', 'neunzehn|১৯ উনিশ|19'],
      ] },
      { title: T('দশক আর বড় সংখ্যা', 'Tens and bigger numbers'), heads: ['Zehner|দশক|tens', '1 + Zehner|উল্টো করে পড়ো|backwards', 'groß|বড়|big'], c: ['nom', 'akk', 'dat'], rows: [
        ['', 'zwanzig|২০ বিশ|20', 'einundzwanzig|২১ একুশ|21', 'hundert|১০০ একশ|100'], ['', 'dreißig|৩০ ত্রিশ|30', 'zweiunddreißig|৩২ বত্রিশ|32', 'hunderteins|১০১|101'], ['', 'vierzig|৪০ চল্লিশ|40', 'dreiundvierzig|৪৩ তেতাল্লিশ|43', 'zweihundert|২০০ দুইশ|200'],
        ['', 'fünfzig|৫০ পঞ্চাশ|50', 'vierundfünfzig|৫৪ চুয়ান্ন|54', 'fünfhundert|৫০০ পাঁচশ|500'], ['', 'sechzig|৬০ ষাট|60', 'fünfundsechzig|৬৫ পঁয়ষট্টি|65', 'tausend|১০০০ এক হাজার|1000'], ['', 'siebzig|৭০ সত্তর|70', 'sechsundsiebzig|৭৬ ছিয়াত্তর|76', ''], ['', 'achtzig|৮০ আশি|80', 'siebenundachtzig|৮৭ সাতাশি|87', ''], ['', 'neunzig|৯০ নব্বই|90', 'achtundneunzig|৯৮ আটানব্বই|98', ''],
      ] },
    ],
    diff: T('২১ থেকে ৯৯ **পেছন থেকে** পড়ো, বাংলার মতোই: একুশ = এক + বিশ = **ein-und-zwanzig**। ছোট হয়ে যায়: **ein**undzwanzig (eins নয়), **sech**zehn, **sech**zig, **sieb**zehn, **sieb**zig।', 'Read 21 to 99 **backwards**: one-and-twenty = **ein-und-zwanzig**. Shortened: **ein**undzwanzig (not eins), **sech**zehn, **sech**zig, **sieb**zehn, **sieb**zig.'),
    examples: [['Das kostet [akk|fünfundzwanzig] Euro.', 'এটার দাম পঁচিশ ইউরো।', 'That costs twenty-five euros.'], ['Ich bin [akk|zweiunddreißig] Jahre alt.', 'আমার বয়স বত্রিশ।', 'I am thirty-two years old.'], ['Meine Hausnummer ist [dat|siebzehn].', 'আমার বাসার নম্বর সতেরো।', 'My house number is seventeen.']],
    tip: T('**-zehn** = ১৩–১৯, **-zig** = দশক। শুধু drei**ß**ig-এ ß। ফোনে **zwei**-কে **zwo** বলে, যাতে drei-র সাথে না গোলায়।', '**-zehn** = the teens, **-zig** = the tens. Only drei**ß**ig has ß. On the phone people say **zwo** for zwei, so it is not confused with drei.'),
    quiz: [
      q('43 = ?', ['vierunddreißig', 'dreiundvierzig', 'vierzigdrei'], 1, 'তিন + চল্লিশ।', 'Three and forty.'),
      q('siebzehn = ?', ['17', '70', '7'], 0, '-zehn: 17।', '-zehn: 17.'),
      q('sechzig = ?', ['16', '6', '60'], 2, '-zig: 60।', '-zig: 60.'),
      q('fünfundsechzig = ?', ['56', '65', '605'], 1, 'পাঁচ + ষাট = 65।', 'Five and sixty = 65.'),
      q('30 = ?', ['dreißig', 'dreizig', 'dreizehn'], 0, 'শুধু 30-এ ß।', 'Only 30 has ß.'),
    ],
    find: /(?<=\s)(zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|zwölf|zwanzig|dreißig|hundert) [A-ZÄÖÜ][a-zäöüß]+/,
  },
  {
    id: 'a1-plural', lvl: 'a1', group: 'wort', de: 'Plural der Nomen', forms: 'der Tisch → die Tische', title: T('বিশেষ্যের বহুবচন', 'The plural of nouns'),
    tables: [{ heads: ['Singular|একটা|one', 'Plural|অনেকগুলো|many', 'Wann?|কখন?|when?'], c: ['nom', 'akk', ''], rows: [
      ['-e / ¨-e', 'der Tisch|টেবিল|table', 'die Tische|টেবিলগুলো|tables', 'oft der|প্রায়ই der|often der'], ['-n / -en', 'die Lampe|বাতি|lamp', 'die Lampen|বাতিগুলো|lamps', 'fast alle die|প্রায় সব die|nearly all die'],
      ['-er / ¨-er', 'das Kind|বাচ্চা|child', 'die Kinder|বাচ্চারা|children', 'oft das|প্রায়ই das|often das'], ['-s', 'das Auto|গাড়ি|car', 'die Autos|গাড়িগুলো|cars', 'fremde Wörter: -a, -o, -i|বিদেশি শব্দ|foreign words'],
      ['– / ¨', 'der Lehrer|শিক্ষক|teacher', 'die Lehrer|শিক্ষকেরা|teachers', '-er, -el, -en|-er, -el, -en এ শেষ|ends in -er, -el, -en'],
    ] }],
    diff: T('বহুবচনে আর্টিকেল **সবসময় die**, শব্দটা der, die বা das যা-ই হোক। Dativ-এ শেষে **-n** জোড়ে: mit den Kinder**n** (-s হলে নয়: mit den Autos)।', 'In the plural the article is **always die**, whatever it was before. The Dativ adds **-n**: mit den Kinder**n** (not after -s: mit den Autos).'),
    examples: [['Ich habe zwei [akk|Kinder].', 'আমার দুইটা বাচ্চা।', 'I have two children.'], ['[nom|Die Äpfel] sind süß.', 'আপেলগুলো মিষ্টি।', 'The apples are sweet.'], ['Wo sind [nom|die Schlüssel]?', 'চাবিগুলো কোথায়?', 'Where are the keys?']],
    tip: T('নতুন শব্দ তিনটা একসাথে শেখো, এক নিঃশ্বাসে: **der Tisch, die Tische**। শব্দ শেষে **-e** থাকলে (Lampe) প্রায় সবসময় **-n**।', 'Learn a new noun in one breath with its article and plural: **der Tisch, die Tische**. If it ends in **-e** (Lampe), the plural is almost always **-n**.'),
    quiz: [
      q('die Lampe → zwei ___', ['Lampe', 'Lampen', 'Lampes'], 1, '-e এ শেষ: + n।', 'Ends in -e: + n.'),
      q('das Kind → die ___', ['Kinder', 'Kinds', 'Kinden'], 0, 'das Kind, die Kinder।', 'das Kind, die Kinder.'),
      q('das Auto → drei ___', ['Auten', 'Autoer', 'Autos'], 2, 'o এ শেষ: + s।', 'Ends in o: + s.'),
      q('___ Tische sind neu.', ['Der', 'Die', 'Das'], 1, 'বহুবচনে সবসময় die।', 'Always die in the plural.'),
      q('der Lehrer → zwei ___', ['Lehrer', 'Lehrers', 'Lehreren'], 0, '-er এ শেষ, বদলায় না।', 'Ends in -er, no change.'),
    ],
    find: /(?<=\s)(zwei|drei|vier|fünf|alle|viele) [A-ZÄÖÜ][a-zäöüß]+(en|er|e|s|n)(?=[\s.,!?])/,
  },
  {
    id: 'a1-genus', lvl: 'a1', group: 'wort', de: 'Genus der Nomen', forms: '-ung → die · -chen → das', title: T('বিশেষ্যের লিঙ্গ: শেষ দেখে আর্টিকেল চেনা', 'Gender of nouns: guessing it from the ending'),
    tables: [
      { title: T('der (নীল)', 'der (blue)'), heads: ['Beispiel|উদাহরণ|example'], c: ['der'], rows: [
        ['-er (Person)|কাজের মানুষ|person', 'der Lehrer|শিক্ষক|teacher'], ['Tag, Monat|দিন, মাস, ঋতু|day, month, season', 'der Montag, der Mai|সোমবার, মে মাস|Monday, May'], ['-ig, -ling, -ismus', 'der Honig|মধু|honey'],
      ] },
      { title: T('die (গোলাপি)', 'die (pink)'), heads: ['Beispiel|উদাহরণ|example'], c: ['die'], rows: [
        ['-ung', 'die Wohnung|বাসা|flat'], ['-heit, -keit', 'die Krankheit|অসুখ|illness'], ['-schaft', 'die Freundschaft|বন্ধুত্ব|friendship'], ['-ion, -tät', 'die Information|তথ্য|information'], ['-in (Person)|মহিলা|woman', 'die Ärztin|মহিলা ডাক্তার|(woman) doctor'], ['-e (meistens)|বেশিরভাগ|mostly', 'die Lampe|বাতি|lamp'],
      ] },
      { title: T('das (সবুজ)', 'das (green)'), heads: ['Beispiel|উদাহরণ|example'], c: ['das'], rows: [
        ['-chen, -lein|ছোট্ট জিনিস|something small', 'das Mädchen|মেয়ে|girl'], ['-ment, -um', 'das Dokument|কাগজপত্র|document'], ['Verb als Nomen|ক্রিয়া থেকে|from a verb', 'das Essen|খাবার|food'],
      ] },
    ],
    diff: T('আর্টিকেলের সাথে ছেলে-মেয়ের সম্পর্ক কম: **das Mädchen** (মেয়ে) neutral, কারণ শেষে **-chen**। **-er** সবসময় der নয়: die Butter, das Zimmer।', 'The article has little to do with real gender: **das Mädchen** (girl) is neuter because of **-chen**. **-er** is not always der: die Butter, das Zimmer.'),
    examples: [['[die|Die Wohnung] ist klein.', 'বাসাটা ছোট।', 'The flat is small.'], ['[das|Das Mädchen] heißt Mia.', 'মেয়েটার নাম মিয়া।', 'The girl is called Mia.'], ['[der|Der Sommer] ist warm.', 'গ্রীষ্মকাল গরম।', 'Summer is warm.']],
    tip: T('রং দিয়ে মনে রাখো, এই অ্যাপের সব শব্দেই এক রং: **der নীল, die গোলাপি, das সবুজ**। দুই শব্দ জুড়লে **শেষেরটার** আর্টিকেল: das Haus + die Tür = **die** Haustür।', 'Remember the colours, the same everywhere in this app: **der blue, die pink, das green**. In a compound the **last** word decides: das Haus + die Tür = **die** Haustür.'),
    quiz: [
      q('___ Zeitung', ['der', 'die', 'das'], 1, '-ung → die।', '-ung → die.'),
      q('___ Brötchen', ['das', 'der', 'die'], 0, '-chen → das।', '-chen → das.'),
      q('___ Dienstag', ['die', 'das', 'der'], 2, 'দিন → der।', 'Days → der.'),
      q('___ Möglichkeit', ['der', 'die', 'das'], 1, '-keit → die।', '-keit → die.'),
      q('das Haus + der Schlüssel = ___ Hausschlüssel', ['das', 'die', 'der'], 2, 'শেষের শব্দ ঠিক করে।', 'The last word decides.'),
    ],
    find: /(?<=\s)(die|eine|der|das) [A-ZÄÖÜ][a-zäöüß]+(ung|heit|keit|chen)(?=[\s.,!?])/,
  },
];
