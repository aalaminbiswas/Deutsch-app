// The big test of every A1 cheat sheet. Format: see parseTest in js/big-test.js.
//   sheet id: [[why (Bengali), why (English), [question, ...]], ...]      the reason is shown after an answer
//   'Ich bin ___ Büro. | im | ins | in das' to be chosen; the first option is the right one, no other may fit the sentence
//   Every question here has options: the learner does not want to type these short forms again and again.
//   {বাংলা~English} inside a question follows the language of the explanations
// Every short form in the tables of a sheet has to appear in its test (tests/big-test.test.mjs).
export default {
  'a1-pronomen': [
    ['কে করছে? কর্তা → Nominativ: ich, du, er, sie, es, wir, ihr, sie, Sie।', 'Who does it? The subject → Nominativ: ich, du, er, sie, es, wir, ihr, sie, Sie.', [
      '___ heiße Rafi. | Ich | Mich | Mir | Du', '___ bist sehr nett. | Du | Dich | Dir | Ihr', 'Das ist Rafi. ___ kommt aus Bangladesch. | Er | Ihn | Ihm | Ich', 'Das ist Lina. ___ wohnt in Bonn. | Sie | Ihr | Er | Ihnen', 'Das Auto ist neu. ___ ist rot. | Es | Er | Sie | Ihm',
      'Lina und ich sind Freunde. ___ wohnen in Koblenz. | Wir | Uns | Ihr | Ich', 'Tom und Mia, ___ seid zu spät! | ihr | euch | du | wir', 'Meine Eltern sind da. ___ trinken Tee. | Sie | Ihnen | Ihr | Er', 'Herr Krämer, sind ___ müde? | Sie | du | ihr | Ihnen',
    ]],
    ['sehen, kennen, lieben, anrufen, besuchen, hören, lesen → Akkusativ: mich, dich, ihn, sie, es, uns, euch, sie, Sie।', 'sehen, kennen, lieben, anrufen, besuchen, hören, lesen → Akkusativ: mich, dich, ihn, sie, es, uns, euch, sie, Sie.', [
      'Kannst du ___ morgen anrufen? (ich) | mich | mir | ich | mein', 'Ich liebe ___. (du) | dich | dir | du | dein', 'Das ist Tom. Kennst du ___? | ihn | ihm | er | sie', 'Das ist Lina. Ich rufe ___ heute an. | sie | ihr | ihn | ihnen', 'Das Buch ist gut. Ich lese ___ gern. | es | ihn | ihm | sie',
      'Wir sind hier! Siehst du ___? | uns | wir | ihr | unser', 'Wo seid ihr? Ich höre ___ nicht. | euch | ihr | euer | ihnen', 'Meine Eltern wohnen in Dhaka. Ich besuche ___ bald. | sie | ihnen | ihr | euch', 'Frau Krämer, ich rufe ___ morgen an. | Sie | Ihnen | Ihr | dir',
    ]],
    ['helfen, danken, geben, schenken, gefallen, es geht → মানুষটা Dativ: mir, dir, ihm, ihr, ihm, uns, euch, ihnen, Ihnen।', 'helfen, danken, geben, schenken, gefallen, es geht → the person is Dativ: mir, dir, ihm, ihr, ihm, uns, euch, ihnen, Ihnen.', [
      'Kannst du ___ bitte helfen? (ich) | mir | mich | ich | mein', 'Ich danke ___. (du) | dir | dich | du | dein', 'Tom ist krank. Ich helfe ___. | ihm | ihn | er | ihr', 'Lina hat Geburtstag. Ich schenke ___ Blumen. | ihr | sie | ihm | ihnen', 'Das Kind hat Durst. Ich gebe ___ Wasser. | ihm | es | ihn | ihr',
      'Wir haben eine Frage. Hilfst du ___? | uns | wir | euch | unser', 'Ihr seid so nett. Ich danke ___. | euch | ihr | euer | dich', 'Die Kinder haben Hunger. Ich gebe ___ Brot. | ihnen | sie | ihr | ihn', 'Frau Krämer, wie geht es ___? | Ihnen | Sie | Ihr | dich', 'Die Wohnung gefällt ___. | mir | mich | ich',
    ]],
    ['কোন Kasus হবে তা ক্রিয়া ঠিক করে।', 'The verb decides the case.', ['kennen + ___ | Akkusativ | Dativ', 'helfen + ___ | Dativ | Akkusativ']],
  ],
  'a1-artikel': [
    ['কর্তা (কে? কী?) → Nominativ: der, die, das, বহুবচনে die।', 'The subject (who? what?) → Nominativ: der, die, das, plural die.', [
      '___ Mann heißt Tom. | Der | Den | Die | Dem', '___ Frau heißt Lina. | Die | Der | Das | Den', '___ Kind schläft. | Das | Der | Die | Dem', '___ Kinder spielen. {বহুবচন~plural} | Die | Der | Das | Den',
    ]],
    ['sehen, kennen, suchen, kaufen, besuchen → Akkusativ। শুধু der → den বদলায়।', 'sehen, kennen, suchen, kaufen, besuchen → Akkusativ. Only der → den changes.', [
      'Ich sehe ___ Mann. | den | der | dem | das', 'Kennst du ___ Frau? | die | der | das | den', 'Sie sucht ___ Kind. | das | dem | der | den', 'Wir besuchen ___ Kinder. {বহুবচন~plural} | die | der | den | dem', 'Er kauft ___ Tisch. (der Tisch) | den | der | dem | das', 'Lina kauft ___ Auto. (das Auto) | das | dem | der | den', 'Ich trinke ___ Kaffee. (der Kaffee) | den | der | dem | das',
    ]],
    ['helfen, danken, geben (মানুষকে) → Dativ: dem, der, dem, den + n।', 'helfen, danken, geben (the person) → Dativ: dem, der, dem, den + n.', [
      'Ich helfe ___ Mann. | dem | den | der | das', 'Ich danke ___ Frau. | der | die | dem | das', 'Sie gibt ___ Kind den Apfel. | dem | den | der | das', 'Wir helfen ___ Kindern. {বহুবচন~plural} | den | die | dem | der', 'Ich gebe den ___ Brot. (die Kinder) | Kindern | Kinder | Kind | Kinds', 'Sie gibt dem Kind ___ Apfel. (der Apfel) | den | der | dem | das', 'Er zeigt ___ Frau den Weg. | der | die | dem | das',
    ]],
    ['কার? → Genitiv: des (+ s/es), der, des (+ s/es), der।', 'Whose? → Genitiv: des (+ s/es), der, des (+ s/es), der.', [
      'das Auto ___ {লোকটার~the man’s} | des Mannes | dem Mann | den Mann', 'der Name ___ {মহিলাটার~the woman’s} | der Frau | die Frau | den Frau', 'das Bett ___ {বাচ্চাটার~the child’s} | des Kindes | das Kind | dem Kind', 'die Schule ___ {বাচ্চাদের~the children’s} | der Kinder | den Kindern | die Kinder',
    ]],
    ['Akkusativ-এ শুধু maskulin বদলায়, Dativ-এ সবগুলো।', 'In the Akkusativ only the masculine changes, in the Dativ all of them.', [
      'Akkusativ: der → ___ | den | dem | der | des', 'Dativ: die (feminin) → ___ | der | dem | den | die', 'Dativ: das → ___ | dem | der | den | das', '{মুখে "কার" বলতে বেশি শোনা যায়~When speaking, "whose" is mostly said with}: das Auto ___ | von dem Mann | den Mann | der Mann',
    ]],
  ],
  'a1-ein-kein': [
    ['Nominativ (এটা একটা …): der → ein, die → eine, das → ein।', 'Nominativ (this is a …): der → ein, die → eine, das → ein.', [
      'Das ist ___ Tisch. (der) | ein | eine | einen | einem', 'Das ist ___ Lampe. (die) | eine | ein | einen | einer', 'Das ist ___ Bett. (das) | ein | eine | einen | einem',
    ]],
    ['Akkusativ (haben, brauchen, kaufen): der → einen। eine আর ein বদলায় না।', 'Akkusativ (haben, brauchen, kaufen): der → einen. eine and ein stay the same.', [
      'Ich brauche ___ Tisch. (der) | einen | ein | eine | einem', 'Ich kaufe ___ Lampe. (die) | eine | ein | einen | einer', 'Wir brauchen ___ Bett. (das) | ein | eine | einen | einem', 'Ich habe ___ Bruder. (der) | einen | ein | eine | einem', 'Hast du ___ Schwester? (die) | eine | ein | einen | einer', 'Er sucht ___ Zimmer. (das) | ein | eine | einen | einem',
    ]],
    ['Dativ (mit, von, an …): einem, einer, einem।', 'Dativ (mit, von, an …): einem, einer, einem.', [
      'Wir sitzen an ___ Tisch. (der) | einem | ein | einen | einer', 'ein Zimmer mit ___ Lampe (die) | einer | eine | einem | einen', 'ein Zimmer mit ___ Bett (das) | einem | ein | einen | einer',
    ]],
    ['না-বোধক: k + ein, শেষটা একই।', 'Negative: k + ein, with the same ending.', [
      'Das ist ___ Tisch. {টেবিল নয়~not a table} | kein | keine | keinen | keinem', 'Das ist ___ Lampe. {বাতি নয়~not a lamp} | keine | kein | keinen | keiner', 'Das ist ___ Bett. {বিছানা নয়~not a bed} | kein | keine | keinen | keinem', 'Ich habe ___ Tisch. {টেবিল নেই~no table} | keinen | kein | keine | keinem', 'Wir haben ___ Lampe. {বাতি নেই~no lamp} | keine | kein | keinen | keiner', 'Er hat ___ Bett. {বিছানা নেই~no bed} | kein | keine | keinen | keinem',
      'Sie sitzt an ___ Tisch. {কোনো টেবিলে না~at no table} | keinem | kein | keinen | keiner', 'Es liegt unter ___ Lampe. {কোনো বাতির নিচে না~under no lamp} | keiner | keine | keinem | keinen', 'Er schläft in ___ Bett. {কোনো বিছানায় না~in no bed} | keinem | kein | keinen | keiner', 'Ich habe ___ Hunger. {der, খিদে নেই~der, not hungry} | keinen | kein | keine | keinem', 'Ich habe ___ Zeit. {die, সময় নেই~die, no time} | keine | kein | keinen | keiner',
    ]],
    ['বহুবচনে ein নেই, কিন্তু keine আছে; Dativ-এ keinen + n।', 'There is no ein in the plural, but there is keine; in the Dativ keinen + n.', [
      'Hier sind ___ Stühle. {একটাও না~none} | keine | kein | keinen | keiner', 'Ich brauche ___ Stühle. {একটাও না~none} | keine | kein | keinen | keiner', 'Wir sitzen auf ___ Stühlen. {কোনো চেয়ারে না~on no chairs} | keinen | kein | keine | keinem', '{আমার বাচ্চা আছে (অনেকগুলো)।~I have children.} | Ich habe Kinder. | Ich habe eine Kinder. | Ich habe einen Kinder.',
    ]],
    ['ein = যেকোনো একটা, প্রথমবার। der/die/das = দুজনেই জানি কোনটা।', 'ein = any one, for the first time. der/die/das = we both know which one.', ['Ich habe eine Katze. ___ Katze heißt Mimi. | Die | Eine | Keine']],
  ],
  'a1-possessiv': [
    ['মালিক দেখো: ich → mein, du → dein, er/es → sein, sie → ihr, wir → unser, ihr → euer, sie → ihr, Sie → Ihr। der আর das-এ শেষে কিছু নেই।', 'Look at the owner: ich → mein, du → dein, er/es → sein, sie → ihr, wir → unser, ihr → euer, sie → ihr, Sie → Ihr. No ending with der and das.', [
      'Das ist ___ Bruder. (ich) | mein | meine | meinen | dein', 'Wo ist ___ Handy? (du) | dein | deine | mein | deinen', 'Rafi sucht einen Job. ___ Bruder hilft. {রাফির ভাই~Rafi’s brother} | Sein | Ihr | Seine | Dein', 'Lina ist da, und ___ Bruder auch. {লিনার ভাই~Lina’s brother} | ihr | sein | ihre | ihren', 'Das ist ___ Haus. (wir) | unser | unsere | euer | unseren', 'Tom und Mia, wo ist ___ Auto? (ihr) | euer | eure | unser | euren', 'Rafi und Lina sind da. ___ Auto ist neu. {তাদের~their} | Ihr | Sein | Unser | Ihre', 'Wie ist ___ Name, bitte? (Sie) | Ihr | Ihre | dein | Ihren',
    ]],
    ['die-শব্দ আর বহুবচনে শেষে -e জোড়ে। euer → eure (একটা e পড়ে যায়)।', 'With die words and in the plural add -e. euer → eure (one e drops out).', [
      'Das ist ___ Mutter. (ich) | meine | mein | meinen | meiner', 'Wo wohnt ___ Mutter? (du) | deine | dein | deinen | deiner', 'Das ist Rafi, und das ist ___ Schwester. {রাফির~Rafi’s} | seine | sein | ihre | seinen', 'Das ist Lina, und das ist ___ Schwester. {লিনার~Lina’s} | ihre | seine | ihr | ihren', 'Das sind ___ Eltern. (wir) | unsere | unser | unseren | unserer', 'Wo sind ___ Eltern? (ihr) | eure | euer | eurer | euren', 'Rafi und Lina suchen ___ Schlüssel. {তাদের, বহুবচন~their, plural} | ihre | ihr | seine | ihrer', 'Frau Krämer, ist das ___ Tasche? (die Tasche) | Ihre | Ihr | Ihren | Ihrer',
    ]],
    ['শেষটা ein-এর মতো। Akkusativ: শুধু der-শব্দে -en।', 'Endings like ein. Akkusativ: -en only with der words.', [
      'Ich besuche ___ Bruder. (ich) | meinen | mein | meine | meinem', 'Ich besuche ___ Mutter. (ich) | meine | mein | meinen | meiner', 'Ich suche ___ Kind. (ich) | mein | meine | meinen | meinem', 'Ich rufe ___ Eltern an. (ich) | meine | mein | meinen | meiner', 'Er sucht ___ Schlüssel. {নিজের, der Schlüssel~his own, der Schlüssel} | seinen | sein | seinem | seiner',
    ]],
    ['Dativ (mit, helfen, danken): -em, -er, -em, বহুবচনে -en।', 'Dativ (mit, helfen, danken): -em, -er, -em, plural -en.', [
      'Ich helfe ___ Bruder. (ich) | meinem | mein | meinen | meiner', 'Ich danke ___ Mutter. (ich) | meiner | meine | meinem | meinen', 'Ich spiele mit ___ Kind. (ich) | meinem | mein | meinen | meiner', 'Ich wohne bei ___ Eltern. (ich) | meinen | mein | meine | meinem', 'Lina spricht mit ___ Mutter. {লিনার~Lina’s} | ihrer | ihre | seiner | ihrem',
    ]],
    ['মালিক ছেলে → sein, মালিক মেয়ে → ihr।', 'The owner is a man → sein, a woman → ihr.', ['Lina und ___ Mann | ihr | sein | ihre', 'Rafi und ___ Frau | seine | ihre | sein']],
  ],
  'a1-verben-kasus': [
    ['haben, brauchen, sehen, anrufen: বেশিরভাগ ক্রিয়ার মতো Akkusativ।', 'haben, brauchen, sehen, anrufen: Akkusativ, like most verbs.', [
      'Ich habe ___ Hund. (ein, der) | einen | ein | eine | einem', 'Ich brauche ___ Schlüssel. (der) | den | der | dem | das', 'Siehst du ___ Bus? (der) | den | der | dem | das', 'Ruf ___ an! (ich) | mich | mir | ich | mein', 'Ich brauche ___ Lampe. (ein, die) | eine | ein | einen | einer', 'Siehst du ___? {Tom-কে~Tom} | ihn | ihm | er | sie', 'Ich rufe ___ morgen an. (du) | dich | dir | du | dein',
    ]],
    ['helfen, danken, gefallen, gehören, schmecken → Dativ। এই পাঁচটা মুখস্থ।', 'helfen, danken, gefallen, gehören, schmecken → Dativ. Learn these five by heart.', [
      'Ich helfe ___. (du) | dir | dich | du | dein', 'Ich danke ___. (Sie) | Ihnen | Sie | Ihr | dich', 'Das gefällt ___. (ich) | mir | mich | ich | mein', 'Das gehört ___. (ich) | mir | mich | ich | mein', 'Schmeckt es ___? (du) | dir | dich | du | dein', 'Das Buch gehört ___. (er) | ihm | ihn | er | ihr', 'Der Film gefällt ___. {লিনার~Lina likes it} | ihr | sie | ihm | ihnen', 'Hilfst du ___? (wir) | uns | wir | euch | unser', 'Ich helfe ___ Mann. (der) | dem | den | der | das',
    ]],
    ['geben, schenken, zeigen: মানুষ Dativ, জিনিস Akkusativ।', 'geben, schenken, zeigen: the person is Dativ, the thing Akkusativ.', [
      'Ich gebe ___ den Schlüssel. (du) | dir | dich | du | dein', 'Ich gebe dir ___ Schlüssel. (der) | den | der | dem | das', 'Er zeigt ___ den Weg. {লিনাকে~to Lina} | ihr | sie | ihm | ihnen', 'Sie schenkt ___ Bruder ein Buch. (mein, der) | meinem | mein | meinen | meiner', 'Ich schenke meiner Mutter ___ Tasche. (ein, die) | eine | ein | einen | einer',
    ]],
    ['কোন ক্রিয়া কোন Kasus চায়?', 'Which verb takes which case?', [
      'gehören + ___ | Dativ | Akkusativ', 'brauchen + ___ | Akkusativ | Dativ', 'danken + ___ | Dativ | Akkusativ', 'anrufen + ___ | Akkusativ | Dativ', 'schmecken + ___ | Dativ | Akkusativ', 'sehen + ___ | Akkusativ | Dativ', 'haben + ___ | Akkusativ | Dativ', 'gefallen + ___ | Dativ | Akkusativ', 'helfen + ___ | Dativ | Akkusativ',
    ]],
  ],
  'a1-sein-haben': [
    ['sein এখন: ich bin, du bist, er ist, wir sind, ihr seid, sie/Sie sind।', 'sein now: ich bin, du bist, er ist, wir sind, ihr seid, sie/Sie sind.', [
      'Ich ___ müde. (sein) | bin | bist | ist | sind', 'Du ___ sehr nett. (sein) | bist | bin | ist | seid', 'Lina ___ zu Hause. (sein) | ist | bin | bist | sind', 'Wir ___ in Koblenz. (sein) | sind | ist | seid | bin', 'Ihr ___ zu spät. (sein) | seid | sind | bist | ist', '___ Sie Frau Krämer? (sein) | Sind | Ist | Seid | Bin',
    ]],
    ['haben এখন: ich habe, du hast, er hat, wir haben, ihr habt, sie/Sie haben।', 'haben now: ich habe, du hast, er hat, wir haben, ihr habt, sie/Sie haben.', [
      'Ich ___ zwei Kinder. (haben) | habe | hast | hat | haben', '___ du morgen Zeit? (haben) | Hast | Habe | Hat | Habt', 'Er ___ ein Auto. (haben) | hat | habe | hast | habt', 'Wir ___ einen Hund. (haben) | haben | habe | hat | habt', '___ ihr Geschwister? (haben) | Habt | Haben | Hast | Hat', 'Meine Eltern ___ ein Haus. (haben) | haben | habe | hat | habt',
    ]],
    ['sein আগে: ich war, du warst, er war, wir waren, ihr wart, sie/Sie waren।', 'sein before: ich war, du warst, er war, wir waren, ihr wart, sie/Sie waren.', [
      'Gestern ___ ich krank. (sein) | war | warst | waren | wart', 'Wo ___ du gestern? (sein) | warst | war | waren | wart', 'Der Film ___ gut. {গতকাল~yesterday} (sein) | war | warst | waren | wart', 'Gestern ___ wir in Bonn. (sein) | waren | war | warst | wart', '___ ihr gestern zu Hause? (sein) | Wart | War | Warst | Waren', 'Die Kinder ___ gestern müde. (sein) | waren | war | warst | wart',
    ]],
    ['haben আগে: ich hatte, du hattest, er hatte, wir hatten, ihr hattet, sie/Sie hatten।', 'haben before: ich hatte, du hattest, er hatte, wir hatten, ihr hattet, sie/Sie hatten.', [
      'Gestern ___ ich keine Zeit. (haben) | hatte | hattest | hatten | hattet', '___ du gestern Besuch? (haben) | Hattest | Hatte | Hatten | Hattet', 'Tom ___ gestern Geburtstag. (haben) | hatte | hattest | hatten | hattet', 'Gestern ___ wir Hunger. (haben) | hatten | hatte | hattest | hattet', '___ ihr gestern Kurs? (haben) | Hattet | Hatte | Hattest | Hatten', 'Früher ___ meine Eltern einen Garten. (haben) | hatten | hatte | hattest | hattet',
    ]],
    ['বয়স আর অবস্থা → sein। কী আছে, খিদে, তৃষ্ণা, সময় → haben।', 'Age and how you are → sein. What you own, hunger, thirst, time → haben.', [
      'Ich ___ 30 Jahre alt. | bin | habe | hat', 'Ich ___ Hunger. | habe | bin | ist', 'Er ___ Durst. | hat | ist | habt', 'Sie ___ krank. {লিনা~Lina} | ist | hat | habe', '{মুখে "আমি ছিলাম"~When speaking, "I was"}: | Ich war | Ich hatte | Ich bin',
    ]],
  ],
  'a1-praesens': [
    ['ছড়া: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en।', 'Rhyme: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en.', [
      'Ich ___ aus Bangladesch. (kommen) | komme | kommst | kommt | kommen', 'Woher ___ du? (kommen) | kommst | komme | kommt | kommen', 'Rafi ___ aus Dhaka. (kommen) | kommt | komme | kommst | kommen', 'Wir ___ morgen. (kommen) | kommen | komme | kommst | kommt', 'Wann ___ ihr? (kommen) | kommt | komme | kommst | kommen', 'Woher ___ Sie? (kommen) | kommen | komme | kommst | kommt',
      'Ich ___ Deutsch. (lernen) | lerne | lernst | lernt | lernen', 'Was ___ du heute? (machen) | machst | mache | macht | machen', 'Lina ___ in Bonn. (wohnen) | wohnt | wohne | wohnst | wohnen', 'Wir ___ Kaffee. (trinken) | trinken | trinke | trinkst | trinkt', '___ ihr gern Musik? (hören) | Hört | Höre | Hörst | Hören', 'Meine Eltern ___ in Dhaka. (wohnen) | wohnen | wohne | wohnst | wohnt', 'Es ___ zehn Euro. (kosten: + e) | kostet | kostt | koste | kosten',
    ]],
    ['মূল শব্দের শেষে t বা d → মাঝে একটা e: du arbeitest, er arbeitet, ihr arbeitet।', 'Stem ending in t or d → an extra e: du arbeitest, er arbeitet, ihr arbeitet.', [
      'Ich ___ im Büro. (arbeiten) | arbeite | arbeitest | arbeitet | arbeiten', 'Wo ___ du? (arbeiten) | arbeitest | arbeitst | arbeitet | arbeiten', 'Lina ___ heute nicht. (arbeiten) | arbeitet | arbeitt | arbeitest | arbeiten', 'Wir ___ zusammen. (arbeiten) | arbeiten | arbeite | arbeitest | arbeitet', '___ ihr am Samstag? (arbeiten) | Arbeitet | Arbeitt | Arbeitest | Arbeiten', '___ Sie hier? (arbeiten) | Arbeiten | Arbeite | Arbeitest | Arbeitet', 'Er ___ den Schlüssel nicht. (finden) | findet | findt | findest | finden', 'Du ___ sehr gut. (antworten) | antwortest | antwortst | antwortet | antworte', 'Tom ___ auf den Bus. (warten) | wartet | wartt | wartest | warten',
    ]],
    ['শেষ অংশ দেখলেই বোঝা যায় কে করছে।', 'The ending tells you who does it.', [
      '___ wohnst hier. | Du | Ich | Er', '___ lerne Deutsch. | Ich | Er | Wir', 'du: {শেষ অংশ~ending} | -st | -t | -en', 'er, sie, es: {শেষ অংশ~ending} | -t | -st | -en', 'wir: {শেষ অংশ~ending} | -en | -t | -e',
    ]],
  ],
  'a1-vokalwechsel': [
    ['a → ä শুধু du আর er/sie/es-এ: fahre, fährst, fährt · schlafe, schläfst, schläft।', 'a → ä only with du and er/sie/es: fahre, fährst, fährt · schlafe, schläfst, schläft.', [
      'Ich ___ mit dem Bus. (fahren) | fahre | fähre | fährst | fahren', '___ du nach Köln? (fahren) | Fährst | Fahrst | Fährt | Fahre', 'Er ___ zu schnell. (fahren) | fährt | fahrt | fährst | fahre', 'Ich ___ bis acht. (schlafen) | schlafe | schläfe | schläfst | schlafen', 'Du ___ zu lange. (schlafen) | schläfst | schlafst | schläft | schlafe', 'Das Kind ___. (schlafen) | schläft | schlaft | schläfst | schlafe',
    ]],
    ['e → i শুধু du আর er/sie/es-এ: isst, isst · sprichst, spricht · gibst, gibt · nimmst, nimmt (mm!)।', 'e → i only with du and er/sie/es: isst, isst · sprichst, spricht · gibst, gibt · nimmst, nimmt (mm!).', [
      'Ich ___ kein Fleisch. (essen) | esse | isse | isst | essen', 'Was ___ du gern? (essen) | isst | esst | esse | essen', 'Rafi ___ Reis. (essen) | isst | esst | esse | essen', 'Ich ___ Bengali. (sprechen) | spreche | spriche | sprichst | sprechen', '___ du Deutsch? (sprechen) | Sprichst | Sprechst | Spricht | Spreche', 'Sie ___ sehr schnell. {লিনা~Lina} (sprechen) | spricht | sprecht | sprichst | spreche',
      'Ich ___ dir das Buch. (geben) | gebe | gibe | gibst | geben', '___ du mir das Salz? (geben) | Gibst | Gebst | Gibt | Gebe', 'Er ___ mir Geld. (geben) | gibt | gebt | gibst | gebe', 'Ich ___ den Bus. (nehmen) | nehme | nimme | nimmst | nehmen', '___ du Zucker? (nehmen) | Nimmst | Nehmst | Nimst | Nimmt', 'Lina ___ ein Taxi. (nehmen) | nimmt | nehmt | nimt | nimmst',
    ]],
    ['e → ie শুধু du আর er/sie/es-এ: siehst, sieht · liest, liest।', 'e → ie only with du and er/sie/es: siehst, sieht · liest, liest.', [
      'Ich ___ dich nicht. (sehen) | sehe | siehe | siehst | sehen', '___ du den Bus? (sehen) | Siehst | Sehst | Sieht | Sehe', 'Er ___ einen Film. (sehen) | sieht | seht | siehst | sehe', 'Ich ___ gern. (lesen) | lese | liese | liest | lesen', 'Was ___ du? (lesen) | liest | lest | lese | lesen', 'Lina ___ ein Buch. (lesen) | liest | lest | lese | lesen',
    ]],
    ['wir, ihr, sie/Sie-তে স্বর বদলায় না।', 'wir, ihr and sie/Sie keep the vowel.', [
      'Ihr ___ nach Bonn. (fahren) | fahrt | fährt | fährst | fahren', 'Wir ___ um acht. (essen) | essen | isst | esst | esse', 'Ihr ___ gut Deutsch. (sprechen) | sprecht | spricht | sprichst | sprechen', 'Was ___ ihr? (lesen) | lest | liest | lese | lesen',
    ]],
    ['wissen আলাদা: ich weiß, du weißt, er weiß।', 'wissen is special: ich weiß, du weißt, er weiß.', ['Ich ___ es nicht. (wissen) | weiß | weißt | wisst | wissen', '___ du das? (wissen) | Weißt | Weiß | Wisst | Wissen', 'Er ___ alles. (wissen) | weiß | weißt | wisst | wissen']],
  ],
  'a1-modalverben': [
    ['können = পারা: kann, kannst, kann, können, könnt, können।', 'können = can: kann, kannst, kann, können, könnt, können.', ['Ich ___ gut kochen. (können) | kann | kannst | können | könnt', '___ du schwimmen? (können) | Kannst | Kann | Können | Könnt', 'Wir ___ morgen kommen. (können) | können | kann | kannst | könnt', '___ ihr mir helfen? (können) | Könnt | Kann | Kannst | Können']],
    ['müssen = করতেই হবে: muss, musst, muss, müssen, müsst, müssen।', 'müssen = must: muss, musst, muss, müssen, müsst, müssen.', ['Er ___ heute arbeiten. (müssen) | muss | musst | müssen | müsst', 'Du ___ jetzt gehen. (müssen) | musst | muss | müssen | müsst', 'Wir ___ einkaufen. (müssen) | müssen | muss | musst | müsst', 'Ihr ___ leise sein. (müssen) | müsst | muss | musst | müssen']],
    ['wollen = চাওয়া: will, willst, will, wollen, wollt, wollen।', 'wollen = want: will, willst, will, wollen, wollt, wollen.', ['Ich ___ Deutsch lernen. (wollen) | will | willst | wollen | wollt', '___ du mitkommen? (wollen) | Willst | Will | Wollen | Wollt', 'Meine Eltern ___ uns besuchen. (wollen) | wollen | will | willst | wollt', '___ ihr Pizza essen? (wollen) | Wollt | Will | Willst | Wollen']],
    ['dürfen = অনুমতি আছে: darf, darfst, darf, dürfen, dürft, dürfen।', 'dürfen = may: darf, darfst, darf, dürfen, dürft, dürfen.', ['___ ich hier sitzen? (dürfen) | Darf | Darfst | Dürfen | Dürft', 'Du ___ hier parken. (dürfen) | darfst | darf | dürfen | dürft', 'Wir ___ hier spielen. (dürfen) | dürfen | darf | darfst | dürft', 'Ihr ___ jetzt gehen. (dürfen) | dürft | darf | darfst | dürfen']],
    ['sollen = কেউ করতে বলেছে: soll, sollst, soll, sollen, sollt, sollen।', 'sollen = somebody told you to: soll, sollst, soll, sollen, sollt, sollen.', ['Ich ___ viel Wasser trinken. (sollen) | soll | sollst | sollen | sollt', 'Du ___ Mama anrufen. (sollen) | sollst | soll | sollen | sollt', 'Wir ___ um acht da sein. (sollen) | sollen | soll | sollst | sollt', 'Ihr ___ warten. (sollen) | sollt | soll | sollst | sollen']],
    ['möchten = ভদ্রভাবে চাওয়া: möchte, möchtest, möchte, möchten, möchtet, möchten।', 'möchten = would like: möchte, möchtest, möchte, möchten, möchtet, möchten.', ['Ich ___ einen Tee, bitte. (möchten) | möchte | möchtest | möchten | möchtet', 'Was ___ du trinken? (möchten) | möchtest | möchte | möchten | möchtet', 'Was ___ Sie essen? (möchten) | möchten | möchte | möchtest | möchtet', '___ ihr auch Kaffee? (möchten) | Möchtet | Möchte | Möchtest | Möchten']],
    ['ich আর er একই, t নেই। দ্বিতীয় ক্রিয়া মূল রূপে একদম শেষে।', 'ich and er are the same, no t. The second verb goes to the very end in its basic form.', [
      'Lina ___ gut Deutsch sprechen. | kann | kannt | könnt', 'Tom ___ nach Hause gehen. | will | willt | wollt', 'Ich ___. | muss heute arbeiten | muss arbeiten heute | heute muss arbeite', 'ich · einen Kaffee · möchte · trinken → Ich ___. | möchte einen Kaffee trinken | möchte trinken einen Kaffee | einen Kaffee möchte trinken',
    ]],
    ['musst nicht = করতে হবে না। darfst nicht = নিষেধ।', 'musst nicht = do not have to. darfst nicht = forbidden.', ['Du ___ hier nicht rauchen. {নিষেধ~forbidden} | darfst | musst | willst', 'Morgen ist frei. Du ___ nicht arbeiten. {করতে হবে না~you do not have to} | musst | darfst | kannst']],
  ],
  'a1-trennbar': [
    ['ক্রিয়া ২ নম্বরে, সামনের অংশটা একদম শেষে।', 'The verb comes second, the prefix goes to the very end.', [
      'Ich rufe dich morgen ___. (anrufen) | an | auf | aus | ab', 'Ich stehe um sechs ___. (aufstehen) | auf | an | aus | ab', 'Wir kaufen heute ___. (einkaufen) | ein | an | aus | mit', 'Kommst du ___? (mitkommen) | mit | an | auf | ab', 'Der Zug fährt gleich ___. (abfahren) | ab | an | auf | aus', 'Mach das Licht ___! (ausmachen) | aus | an | auf | ab', 'Der Film fängt um acht ___. (anfangen) | an | auf | aus | ab',
      'Ich ___ dich heute an. (anrufen) | rufe | anrufe | rufen | ruft', 'Wann ___ du auf? (aufstehen) | stehst | aufstehst | stehe | steht', 'Lina ___ im Supermarkt ein. (einkaufen) | kauft | einkauft | kaufst | kaufen', 'Tom ___ heute mit. (mitkommen) | kommt | mitkommt | kommst | komme', 'Der Bus ___ um neun ab. (abfahren) | fährt | abfährt | fahrt | fährst', 'Ich ___ das Licht aus. (ausmachen) | mache | ausmache | machst | macht',
      'Ich ___. (anrufen, dich) | rufe dich an | anrufe dich | dich rufe an | rufe an dich', 'Wir ___. (aufstehen, um sieben) | stehen um sieben auf | aufstehen um sieben | stehen auf um sieben | um sieben stehen auf', 'Der Zug ___. | fährt um zehn ab | abfährt um zehn | fährt ab um zehn',
    ]],
    ['Modalverb থাকলে জোড়া লেগেই শেষে যায়।', 'With a modal verb it stays in one piece at the end.', [
      'Ich muss dich ___. {ফোন করা~to call} | anrufen | rufen an | anrufe | angerufen', 'Ich will morgen früh ___. {ঘুম থেকে ওঠা~to get up} | aufstehen | stehen auf | aufstehe | aufgestanden', 'Wir müssen heute ___. {বাজার করা~to shop} | einkaufen | kaufen ein | einkaufe | eingekauft', 'Möchtest du ___? {সাথে আসা~to come along} | mitkommen | kommen mit | mitkomme | mitgekommen', 'Der Bus muss jetzt ___. {ছেড়ে যাওয়া~to depart} | abfahren | fahren ab | abfährt | abgefahren', 'Kannst du das Licht ___? {বন্ধ করা~to switch off} | ausmachen | machen aus | ausmache | ausgemacht',
    ]],
    ['be-, ver-, er-, ent-, ge- কখনো আলাদা হয় না।', 'be-, ver-, er-, ent- and ge- never split.', [
      'Ich ___. (verstehen, dich) | verstehe dich | stehe dich ver | dich verstehe | verstehen dich', 'Ich ___ die Rechnung. (bezahlen) | bezahle | bezahlst | bezahlt | bezahlen', 'Er ___ seine Oma. (besuchen) | besucht | besuche | besuchst | besuchen', '{কোনটা ভাঙে?~Which one splits?} | aufmachen | bekommen | verstehen', '{কোনটা ভাঙে না?~Which one does not split?} | erzählen | einkaufen | ausmachen',
    ]],
  ],
  'a1-perfekt': [
    ['ge…t: মূল অংশ + ge আর t। machen → gemacht, kaufen → gekauft।', 'ge…t: the stem with ge and t. machen → gemacht, kaufen → gekauft.', [
      'Was hast du gestern ___? (machen) | gemacht | gemachen | macht | machen', 'Ich habe Brot ___. (kaufen) | gekauft | gekaufen | kauft | kaufen', 'Wir sind viel ___. (reisen) | gereist | gereisen | reist | reisen', 'Das Flugzeug ist ___. (landen) | gelandet | gelanden | landet | landen', 'Ich habe gestern viel ___. (arbeiten) | gearbeitet | gearbeiten | arbeitet | arbeiten', 'Wir haben Deutsch ___. (lernen) | gelernt | gelernen | lernt | lernen',
    ]],
    ['ge…en: এগুলো মুখস্থ। gegessen, getrunken, geschlafen, gegangen, gefahren, gekommen।', 'ge…en: learn these by heart. gegessen, getrunken, geschlafen, gegangen, gefahren, gekommen.', [
      'Hast du schon ___? (essen) | gegessen | gegesst | geessen | essen', 'Wir haben Tee ___. (trinken) | getrunken | getrinkt | getrunkt | trinken', 'Ich habe gut ___. (schlafen) | geschlafen | geschlaft | geschläft | schlafen', 'Er ist nach Hause ___. (gehen) | gegangen | gegeht | gegangt | gehen', 'Wir sind nach Köln ___. (fahren) | gefahren | gefahrt | gefährt | fahren', 'Lina ist gestern ___. (kommen) | gekommen | gekommt | gekamen | kommen',
    ]],
    ['বেশিরভাগ ক্রিয়া haben নেয়।', 'Most verbs take haben.', ['Ich ___ Pizza gegessen. | habe | bin | hat | hast', 'Er ___ das gemacht. | hat | ist | habe | hast', 'Wir ___ gut geschlafen. | haben | sind | hat | habt', '___ du Kaffee getrunken? | Hast | Bist | Hat | Habe', 'Sie ___ ein Auto gekauft. {লিনা~Lina} | hat | ist | habe | hast']],
    ['A → B বা অবস্থা বদল → sein। আর bleiben, sein-ও sein নেয়।', 'From A to B or a change of state → sein. bleiben and sein also take sein.', [
      'Ich ___ nach Bonn gefahren. | bin | habe | ist | hat', '___ du zu Fuß gegangen? | Bist | Hast | Ist | Seid', 'Er ___ um acht gekommen. | ist | hat | bin | sind', 'Wir ___ nach Bangladesch gereist. | sind | haben | ist | seid', 'Das Flugzeug ___ gelandet. | ist | hat | bin | sind', 'Ich ___ früh aufgestanden. | bin | habe | hat', 'Wir ___ zu Hause geblieben. | sind | haben | hat', 'Er ___ krank gewesen. | ist | hat | habe',
    ]],
    ['স্যান্ডউইচ: haben/sein ২ নম্বরে, ge… একদম শেষে।', 'A sandwich: haben/sein second, ge… at the very end.', ['ich · gestern · habe · gearbeitet → Ich ___. | habe gestern gearbeitet | habe gearbeitet gestern | gestern habe gearbeitet', 'Wir ___. | sind nach Köln gefahren | sind gefahren nach Köln | nach Köln sind gefahren']],
  ],
  'a1-imperativ': [
    ['du-রূপ: -st আর du দুটোই বাদ। e → i থাকে (Nimm!), কিন্তু ä হয় না (Fahr!)। sein → Sei!', 'du form: drop -st and du. e → i stays (Nimm!), but no ä (Fahr!). sein → Sei!', [
      '(du) ___ bitte her! (kommen) | Komm | Kommst | Kommt | Kommen', '(du) ___ einen Moment! (warten) | Warte | Wartest | Wartet | Warten', '(du) ___ das Brot! (nehmen) | Nimm | Nehm | Nimmst | Nehmt', '(du) ___ langsam! (fahren) | Fahr | Fähr | Fährst | Fahrt', '(du) ___ ruhig! (sein) | Sei | Bist | Seid | Sein', '(du) ___ bitte langsam! (sprechen) | Sprich | Sprech | Sprichst | Sprecht', '(du) ___ das Fenster zu! (machen) | Mach | Machst | Macht | Machen', '(du) ___ vorsichtig! | Fahr | Fähr | Fährst',
    ]],
    ['ihr-রূপ: ক্রিয়া একই থাকে (kommt), শুধু ihr বাদ। sein → Seid!', 'ihr form: the verb stays the same (kommt), just drop ihr. sein → Seid!', [
      '(ihr) ___ bitte her! (kommen) | Kommt | Komm | Kommst | Kommen', '(ihr) ___ einen Moment! (warten) | Wartet | Warte | Wartest | Warten', '(ihr) ___ das Brot! (nehmen) | Nehmt | Nimm | Nimmt | Nehmen', '(ihr) ___ langsam! (fahren) | Fahrt | Fahr | Fährt | Fahren', '(ihr) ___ ruhig! (sein) | Seid | Sei | Sind | Seien', '(ihr) ___ die Tür zu! (machen) | Macht | Mach | Machst | Machen',
    ]],
    ['Sie-রূপ: মূল ক্রিয়া + Sie। sein → Seien Sie!', 'Sie form: the infinitive + Sie. sein → Seien Sie!', [
      '(Sie) ___ bitte her! (kommen + Sie) | Kommen Sie | Sie kommen | Kommt Sie | Komm Sie', '(Sie) ___ bitte hier! (warten + Sie) | Warten Sie | Sie warten | Wartet Sie | Warte Sie', '(Sie) ___ bitte Platz! (nehmen + Sie) | Nehmen Sie | Sie nehmen | Nehmt Sie | Nimm Sie', '(Sie) ___ bitte langsam! (fahren + Sie) | Fahren Sie | Sie fahren | Fahrt Sie | Fahr Sie', '(Sie) ___ bitte ruhig! (sein + Sie) | Seien Sie | Sind Sie | Sein Sie | Seid Sie', '(Sie) ___! | Kommen Sie bitte | Sie kommen bitte | Kommt Sie bitte',
    ]],
    ['bitte বা mal জুড়লে নরম শোনায়। ভাঙা ক্রিয়ায় সামনের অংশ শেষে।', 'bitte or mal makes it softer. With a separable verb the prefix goes last.', [
      '{কোনটা সবচেয়ে ভদ্র?~Which one is the most polite?} | Komm bitte mal! | Komm! | Komm jetzt!', '(du) Ruf mich morgen ___! (anrufen) | an | auf | aus | ab', '{ডাক্তারকে বলছ (Sie):~You say to a doctor (Sie):} | Warten Sie bitte! | Warte bitte! | Wartet bitte!',
    ]],
  ],
  'a1-satzbau': [
    ['সাধারণ বাক্যে ক্রিয়া ২ নম্বর জায়গায়। সময় সামনে এলে কর্তা ক্রিয়ার পরে যায়।', 'In a statement the verb comes second. If the time comes first, the subject goes behind the verb.', [
      'ich · Deutsch · lerne · heute → Heute ___. | lerne ich Deutsch | ich lerne Deutsch | ich Deutsch lerne', 'ich · heute · lerne · Deutsch → Ich ___. | lerne heute Deutsch | heute lerne Deutsch | heute Deutsch lerne', 'ich · nach Bonn · fahre → Morgen ___. | fahre ich nach Bonn | ich fahre nach Bonn | ich nach Bonn fahre', 'keine Zeit · ich · habe → Am Montag ___. | habe ich keine Zeit | ich habe keine Zeit | ich keine Zeit habe', 'wir · Pizza · essen → Heute Abend ___. | essen wir Pizza | wir essen Pizza | wir Pizza essen',
      'Heute ___. | arbeite ich | ich arbeite | ich arbeiten', 'Morgen ___ nicht. | kommt Lina | Lina kommt | kommen Lina', 'Am Samstag ___ Fußball. | spielt er | er spielt | spielen er', '"Am Montag lerne ich": {ক্রিয়া কত নম্বর জায়গায়?~which place is the verb in?} | 2 | 1 | 3',
    ]],
    ['W-প্রশ্ন: W-শব্দ ১, ক্রিয়া ২, তারপর কর্তা।', 'W-question: W-word first, verb second, then the subject.', [
      'du · Deutsch · lernst → Wo ___? | lernst du Deutsch | du lernst Deutsch | du Deutsch lernst', 'du · wohnst → Wo ___? | wohnst du | du wohnst | wohnt du', 'der Kurs · beginnt → Wann ___? | beginnt der Kurs | der Kurs beginnt | beginnen der Kurs', 'Was ___? | machst du heute | du machst heute | heute du machst',
    ]],
    ['হ্যাঁ/না প্রশ্নে ক্রিয়া ১ নম্বরে।', 'In a yes/no question the verb comes first.', [
      'du · Zeit · hast → ___? | Hast du Zeit | Du Zeit hast | Zeit du hast', 'du · heute Deutsch · lernst → ___? | Lernst du heute Deutsch | Du heute Deutsch lernst | Heute du lernst Deutsch', 'Sie · aus Indien · kommen → ___? | Kommen Sie aus Indien | Sie aus Indien kommen | Aus Indien Sie kommen', '{কোনটা ঠিক?~Which one is right?} | Wohnst du in Bonn? | Du in Bonn wohnst? | In Bonn du wohnst?',
    ]],
    ['দুই ক্রিয়া: একটা ২ নম্বরে, অন্যটা একদম শেষে।', 'Two verbs: one second, the other at the very end.', [
      'heute · muss · arbeiten → Ich ___. | muss heute arbeiten | muss arbeiten heute | heute muss arbeiten', 'gestern · gearbeitet · habe → Ich ___. | habe gestern gearbeitet | habe gearbeitet gestern | gestern habe gearbeitet', 'nicht · kann · kommen → Ich ___. | kann nicht kommen | kann kommen nicht | nicht kann kommen', 'Er ___. | will morgen kommen | will kommen morgen | morgen will kommen', 'Wir ___. | haben gestern Tee getrunken | haben getrunken gestern Tee | gestern haben Tee getrunken', 'du · mir · kannst · helfen → ___? | Kannst du mir helfen | Du mir helfen kannst | Kannst du helfen mir',
    ]],
  ],
  'a1-w-fragen': [
    ['wer = কে, was = কী।', 'wer = who, was = what.', ['___ ist das? – Das ist Luca. | Wer | Was | Wo | Wen', '___ machst du? – Ich koche. | Was | Wer | Wen | Wem', '___ wohnt hier? – Familie Krämer. | Wer | Wen | Wem | Wo', '___ trinkst du? – Einen Tee. | Was | Wer | Wen | Wem']],
    ['থাকা → wo, যাওয়া → wohin, আসা → woher।', 'Being → wo, going → wohin, coming → woher.', ['___ wohnst du? – In Koblenz. | Wo | Wohin | Woher | Wer', '___ gehst du? – Ins Kino. | Wohin | Wo | Woher | Wer', '___ kommst du? – Aus Bangladesch. | Woher | Wo | Wohin | Wer', '___ ist mein Schlüssel? – Auf dem Tisch. | Wo | Wohin | Woher | Wer', '___ fährt der Bus? – Nach Köln. | Wohin | Wo | Woher | Wer', '___ kommt Lina? – Aus Polen. | Woher | Wo | Wohin | Wer']],
    ['wann = কখন, warum = কেন, wie = কেমন বা কীভাবে।', 'wann = when, warum = why, wie = how.', ['___ kommst du? – Um acht. | Wann | Wo | Warum | Wer', '___ geht es dir? – Gut, danke. | Wie | Was | Wer | Wo', '___ lernst du Deutsch? – Ich wohne hier. | Warum | Wann | Wer', '___ beginnt der Kurs? – Am Montag. | Wann | Wo | Wie | Warum', '___ heißt du? – Rafi. | Wie | Was | Wer | Wo', '___ kommst du nicht? – Ich bin krank. | Warum | Wann | Wie | Wer']],
    ['wie viel = কত, wie lange = কতদিন, wie viele = কয়টা।', 'wie viel = how much, wie lange = how long, wie viele = how many.', ['Wie ___ kostet das? – Zwei Euro. | viel | viele | lange | alt', '___ kostet der Kaffee? | Wie viel | Wie lange | Wie alt', 'Wie ___ wohnst du schon hier? – Ein Jahr. | lange | viel | viele | alt']],
    ['কোনটা? der → welcher, die → welche, das → welches।', 'Which? der → welcher, die → welche, das → welches.', ['___ Bus fährt nach Köln? (der Bus) | Welcher | Welche | Welches | Welchen', '___ Lampe ist neu? (die Lampe) | Welche | Welcher | Welches | Welchen', '___ Auto ist das? (das Auto) | Welches | Welcher | Welche | Welchem']],
    ['কাকে? Akkusativ → wen (anrufen, sehen), Dativ → wem (helfen, danken)।', 'Whom? Akkusativ → wen (anrufen, sehen), Dativ → wem (helfen, danken).', ['___ rufst du an? – Meinen Bruder. | Wen | Wer | Wem | Wo', '___ hilfst du? – Meiner Mutter. | Wem | Wer | Wen | Wo', '___ siehst du? – Den Lehrer. | Wen | Wer | Wem | Wo', '___ gehört das Buch? – Mir. | Wem | Wer | Wen | Wo']],
  ],
  'a1-nicht-kein': [
    ['হ্যাঁ-বাক্যে ein ছিল বা আর্টিকেল ছিল না → kein, শেষটা ein-এর মতো।', 'The positive sentence had ein or no article → kein, with the endings of ein.', [
      'Ich habe ___ Auto. (das) | kein | keine | keinen | nicht', 'Ich trinke ___ Kaffee. (der) | keinen | kein | keine | keinem', 'Ich habe ___ Zeit. (die) | keine | kein | keinen | nicht', 'Er isst ___ Fleisch. (das) | kein | keine | keinen | keiner', 'Wir haben ___ Kinder. {বহুবচন~plural} | keine | kein | keinen | nicht', 'Sie hat ___ Bruder. (der) | keinen | kein | keine | nicht', 'Das ist ___ Tee. (der) | kein | keine | keinen | keiner', 'Ich habe ___ Geld. (das) | kein | keine | keinen | nicht', 'Ich habe ___ Hunger. (der) | keinen | kein | keine | nicht',
    ]],
    ['ক্রিয়া, বিশেষণ, জায়গা, der/mein-এর সাথে → nicht।', 'With a verb, an adjective, a place, der or mein → nicht.', [
      'Ich schlafe ___. | nicht | kein | keine', 'Das ist ___ teuer. | nicht | kein | keinen', 'Ich wohne ___ in Bonn. | nicht | kein | keine', 'Das ist ___ mein Auto. | nicht | kein | keinen', 'Er kommt heute ___. | nicht | keinen | kein', 'Ich kenne den Mann ___. | nicht | kein | keinen', 'Das Essen ist ___ gut. | nicht | keine | kein',
    ]],
    ['আগে ভাবো: ein বসত? তাহলে kein, নইলে nicht।', 'Think first: would ein fit? Then kein, otherwise nicht.', [
      'Hast du ein Handy? – Nein, ich habe ___ Handy. | kein | keine | keinen | nicht', 'Ist das dein Schlüssel? – Nein, das ist ___ mein Schlüssel. | nicht | kein | keine | keinen', 'Arbeitest du heute? – Nein, ich arbeite heute ___. | nicht | kein | keine | keinen', 'Hast du Geschwister? – Nein, ich habe ___ Geschwister. | keine | kein | keinen | nicht', 'Bist du müde? – Nein, ich bin ___ müde. | nicht | kein | keine | keinen', 'Brauchst du einen Stift? – Nein, ich brauche ___ Stift. | keinen | kein | keine | nicht',
    ]],
    ['nicht থাকে শেষের দিকে, তবে বিশেষণ আর জায়গার ঠিক আগে।', 'nicht stands near the end, but right before an adjective or a place.', [
      '{কোনটা ঠিক?~Which one is right?} | Ich verstehe das nicht. | Ich nicht verstehe das. | Nicht ich verstehe das.', '{কোনটা ঠিক?~Which one is right?} | Das Zimmer ist nicht groß. | Das Zimmer nicht ist groß. | Das Zimmer ist groß nicht.', 'müde · ich · nicht · bin → Ich ___. | bin nicht müde | nicht bin müde | bin müde nicht', 'in Köln · nicht · wohnt → Er ___. | wohnt nicht in Köln | nicht wohnt in Köln | wohnt in Köln nicht',
    ]],
  ],
  'a1-konnektoren': [
    ['und = আর, যোগ করা।', 'und = and, adding something.', ['Ich koche ___ du isst. {আর~and} | und | aber | oder | denn', 'Ich heiße Rafi ___ ich komme aus Bangladesch. {আর~and} | und | aber | oder | denn']],
    ['aber = কিন্তু, উল্টো কথা।', 'aber = but, a contrast.', ['Ich bin müde, ___ ich lerne. {কিন্তু~but} | aber | und | oder | denn', 'Die Wohnung ist schön, ___ sie ist teuer. {কিন্তু~but} | aber | und | oder | denn', 'Ich habe Hunger, ___ ich habe kein Geld. | aber | denn | oder']],
    ['oder = অথবা, নাকি।', 'oder = or.', ['Kommst du ___ bleibst du hier? {নাকি~or} | oder | und | aber | denn', 'Möchtest du Tee ___ Kaffee? {নাকি~or} | oder | und | aber | denn', 'Fährst du mit dem Bus ___ mit dem Zug? | oder | denn | sondern']],
    ['denn = কারণ। পরে সাধারণ ক্রম: denn + কর্তা + ক্রিয়া।', 'denn = because. Normal order after it: denn + subject + verb.', ['Ich komme nicht, ___ ich bin krank. {কারণ~because} | denn | aber | oder | sondern', 'Ich lerne Deutsch, ___ ich wohne hier. {কারণ~because} | denn | aber | oder | sondern', 'Er bleibt zu Hause, ___ er ist müde. | denn | oder | sondern', 'Er isst viel, ___. | denn er hat Hunger | denn hat er Hunger | denn er Hunger hat', 'krank · ich · bin → Ich komme nicht, denn ___. | ich bin krank | bin ich krank | ich krank bin']],
    ['sondern = বরং, শুধু nicht/kein-এর পরে, ভুলটা ঠিক করতে।', 'sondern = but rather, only after nicht/kein, to correct something.', ['Das ist kein Tee, ___ Kaffee. {বরং~but rather} | sondern | denn | oder | und', 'Ich komme nicht heute, ___ morgen. {বরং~but rather} | sondern | denn | oder | und', 'Er wohnt nicht in Bonn, ___ in Köln. | sondern | aber | denn', 'Sie ist nicht Ärztin, ___ Lehrerin. | sondern | aber | oder']],
    ['ADUSO (aber, denn, und, sondern, oder)-এর পরে ক্রম বদলায় না: কর্তা, তারপর ক্রিয়া।', 'ADUSO (aber, denn, und, sondern, oder) do not change the order: subject, then verb.', ['Ich bin müde, aber ___. | ich arbeite | arbeite ich | ich arbeiten', 'du · isst → Ich koche und ___. | du isst | isst du | du essen', 'ich · lerne → Ich bin müde, aber ___. | ich lerne | lerne ich | ich lernen', 'ADUSO: {কোনটা এতে নেই?~which one is not in it?} | weil | denn | oder']],
  ],
  'a1-praepositionen': [
    ['DOGFU: durch, ohne, gegen, für, um → সবসময় Akkusativ।', 'DOGFU: durch, ohne, gegen, für, um → always Akkusativ.', [
      'Das Geschenk ist für ___ Bruder. (der) | den | der | dem | das', 'Ich gehe ohne ___ Schirm. (ein, der) | einen | ein | eine | einem', 'Wir gehen durch ___ Park. (der) | den | der | dem | das', 'Das hilft gegen ___ Regen. (der) | den | der | dem | das', 'Wir sitzen um ___ Tisch. (der) | den | der | dem | das', 'Das ist für ___. (du) | dich | dir | du | dein', 'Ich gehe nicht ohne ___. {লিনাকে ছাড়া~without Lina} | sie | ihr | ihn | ihnen', 'Das ist für ___ Kinder. {বহুবচন~plural} | die | den | der | das',
    ]],
    ['aus, bei, mit, nach, seit, von, zu → সবসময় Dativ।', 'aus, bei, mit, nach, seit, von, zu → always Dativ.', [
      'Ich fahre mit ___ Bus. (der) | dem | den | der | das', 'Ich wohne bei ___ Tante. (mein, die) | meiner | meine | meinem | meinen', 'Er kommt aus ___ Haus. (das) | dem | das | den | der', 'Nach ___ Arbeit bin ich müde. (die) | der | die | dem | den', 'Ich lerne seit ___ Jahr Deutsch. (ein, das) | einem | ein | einen | einer', 'Ich spreche mit ___. (er) | ihm | ihn | er | ihr', 'Kommst du zu ___? (ich) | mir | mich | ich | mein', 'Ich spiele mit ___ Kindern. {বহুবচন~plural} | den | die | dem | der',
    ]],
    ['জোড়া লাগে: zu dem = zum, zu der = zur, von dem = vom, bei dem = beim।', 'They merge: zu dem = zum, zu der = zur, von dem = vom, bei dem = beim.', ['Ich gehe ___ Arzt. (zu dem) | zum | zur | zu | beim', 'Ich fahre ___ Arbeit. (zu der) | zur | zum | zu | vom', 'Der Brief ist ___ Chef. (von dem) | vom | von | beim | zum']],
    ['শহর আর দেশ → nach। মানুষ বা জায়গা → zu। বাসায় যাচ্ছি: nach Hause, বাসায় আছি: zu Hause।', 'Cities and countries → nach. People and places → zu. Going home: nach Hause, being at home: zu Hause.', ['Wir fliegen ___ Bangladesch. | nach | zu | bei | in', 'Ich gehe jetzt ___ Hause. | nach | zu | bei', 'Ich bin ___ Hause. | zu | nach | bei', 'Ich fahre ___ Köln. | nach | zu | zum']],
    ['কোন অব্যয় মানে কী।', 'What each preposition means.', ['Kaffee ___ Zucker, bitte. {ছাড়া~without} | ohne | mit | für | aus', 'Ich komme ___ Bangladesch. {থেকে~from} | aus | nach | mit | bei', 'Das Geschenk ist ___ dich. {জন্য~for} | für | gegen | mit | seit', 'Ich wohne ___ zwei Jahren hier. {ধরে~for (still going on)} | seit | um | nach | aus', 'Ich fahre ___ dem Zug. {দিয়ে~by} | mit | bei | aus | zu', 'Der Kurs beginnt ___ neun Uhr. {…টায়~at} | um | am | im | seit', 'Wir gehen ___ den Park. {মধ্য দিয়ে~through} | durch | ohne | gegen | um', 'mit, bei, von + ___ | Dativ | Akkusativ', 'für, ohne, gegen + ___ | Akkusativ | Dativ']],
  ],
  'a1-wo-wohin': [
    ['জায়গা বদলাচ্ছে (Wohin?) → Akkusativ: den, die, das। in das = ins।', 'It changes place (Wohin?) → Akkusativ: den, die, das. in das = ins.', [
      'Wir gehen ___ Kino. (in das) | ins | im | in | am', 'Ich hänge das Bild an ___ Wand. (die) | die | der | den | dem', 'Leg das Buch auf ___ Tisch! (der) | den | der | dem | das', 'Stell die Schuhe unter ___ Bett! (das) | das | dem | der | den', 'Ich hänge die Lampe über ___ Tisch. (der) | den | der | dem | das', 'Stell den Stuhl neben ___ Tür! (die) | die | der | den | dem', 'Fahr das Auto vor ___ Haus! (das) | das | dem | der | den', 'Das Kind läuft hinter ___ Haus. {ওদিকে যাচ্ছে~it goes there} (das) | das | dem | der | den', 'Stell den Tisch zwischen ___ Stühle! {বহুবচন~plural} | die | der | den | dem', 'Ich gehe in ___ Park. (der) | den | der | dem | das',
    ]],
    ['ওখানেই আছে (Wo?) → Dativ: dem, der, dem, den + n। in dem = im, an dem = am।', 'It is there already (Wo?) → Dativ: dem, der, dem, den + n. in dem = im, an dem = am.', [
      'Ich bin ___ Kino. (in dem) | im | ins | in | am', 'Das Bild hängt an ___ Wand. (die) | der | die | dem | den', 'Das Buch liegt auf ___ Tisch. (der) | dem | den | der | das', 'Die Katze schläft unter ___ Bett. (das) | dem | das | den | der', 'Die Lampe hängt über ___ Tisch. (der) | dem | den | der | das', 'Der Stuhl steht neben ___ Tür. (die) | der | die | dem | den', 'Das Auto steht vor ___ Haus. (das) | dem | das | den | der', 'Der Garten ist hinter ___ Haus. (das) | dem | das | den | der', 'Der Tisch steht zwischen ___ Stühlen. {বহুবচন~plural} | den | die | dem | der', 'Ich warte ___ Bahnhof. (an dem) | am | an | im | ans',
    ]],
    ['ভাবো: জিনিসটা কি নড়ছে, নাকি ওখানেই আছে?', 'Think: is it moving there, or is it there already?', [
      'Ich gehe ___. | ins Büro | im Büro | in dem Büro', 'Ich arbeite ___. | im Büro | ins Büro | in das Büro', 'Wohin? + ___ | Akkusativ | Dativ', 'Wo? + ___ | Dativ | Akkusativ',
    ]],
    ['অব্যয়ের মানে: in ভেতরে, an গায়ে, auf উপরে, unter নিচে, über উপরে (ফাঁক), neben পাশে, vor সামনে, hinter পেছনে, zwischen মাঝখানে।', 'Meanings: in in, an on (touching the side), auf on top, unter under, über above, neben next to, vor in front of, hinter behind, zwischen between.', [
      'Die Schuhe sind ___ dem Bett. {নিচে~under} | unter | über | auf | neben', 'Lina sitzt ___ mir. {পাশে~next to} | neben | vor | hinter | zwischen', 'Der Garten ist ___ dem Haus. {পেছনে~behind} | hinter | vor | neben | über', 'Das Auto steht ___ dem Haus. {সামনে~in front of} | vor | hinter | neben | unter', 'Bonn liegt ___ Köln und Koblenz. {মাঝখানে~between} | zwischen | neben | hinter | vor', 'Das Handy liegt ___ dem Tisch. {উপরে, লেগে~on top} | auf | unter | über | neben',
    ]],
  ],
  'a1-zeit': [
    ['um = ঘড়ির সময়, am = দিন, তারিখ, দিনের ভাগ, im = মাস আর ঋতু। ব্যতিক্রম: in der Nacht।', 'um = clock time, am = day, date, part of the day, im = month and season. Exception: in der Nacht.', [
      'Der Kurs beginnt ___ acht Uhr. | um | am | im | in', '___ Montag habe ich frei. | Am | Um | Im | In', 'Ich habe ___ Mai Geburtstag. | im | am | um | in', '___ Sommer ist es warm. | Im | Am | Um | In', '___ Abend koche ich. | Am | Um | Im | In', 'Wir treffen uns ___ halb acht. | um | am | im | in', 'Ich komme ___ 3. Oktober. | am | um | im | in', '___ der Nacht schlafe ich. | In | Am | Im | Um', '___ Winter ist es kalt. | Im | Am | Um | In', '___ Wochenende schlafe ich lange. | Am | Um | Im | In',
    ]],
    ['von … bis = থেকে … পর্যন্ত। সাল আর nächste Woche-র আগে কিছু লাগে না।', 'von … bis = from … to. No word before a year or nächste Woche.', [
      'Ich arbeite ___ neun bis fünf. | von | um | am | zu', 'Ich arbeite von neun ___ fünf. | bis | zu | nach | um', 'Ich bin ___ nach Deutschland gekommen. | 2026 | in 2026 | am 2026', 'Ich komme ___. | nächste Woche | in nächste Woche | am nächste Woche',
    ]],
    ['ট্রেন আর রেডিও: ঘণ্টা + Uhr + মিনিট।', 'Trains and radio: hour + Uhr + minutes.', [
      '14:00 = ___ Uhr {ট্রেনে~on trains} | vierzehn | vier | vierzig | dreizehn', '14:10 = vierzehn Uhr ___ | zehn | elf | zwölf | zwanzig', '14:15 = vierzehn Uhr ___ | fünfzehn | fünf | fünfzig | Viertel', '14:30 = vierzehn Uhr ___ | dreißig | drei | dreizehn | halb', '14:45 = vierzehn Uhr ___ | fünfundvierzig | vierundfünfzig | fünfzehn | vierzig',
    ]],
    ['মুখের কথা: nach = বেজে, vor = বাকি, Viertel = ১৫ মিনিট। halb drei = 2:30, পরের ঘণ্টার অর্ধেক পথ।', 'Everyday: nach = past, vor = to, Viertel = 15 minutes. halb drei = 2:30, half of the way to the next hour.', [
      '2:00 = ___ Uhr | zwei | drei | zwölf | zwanzig', '2:10 = ___ {মুখের কথা~everyday} | zehn nach zwei | zehn vor zwei | zwei nach zehn | halb zwei', '2:15 = ___ {মুখের কথা~everyday} | Viertel nach zwei | Viertel vor zwei | Viertel nach drei | halb zwei', '2:30 = ___ {মুখের কথা~everyday} | halb drei | halb zwei | halb vier | Viertel nach zwei', '2:45 = ___ {মুখের কথা~everyday} | Viertel vor drei | Viertel nach drei | Viertel vor zwei | halb drei', 'halb acht = | 7:30 | 8:30 | 7:45', 'Viertel vor sechs = | 5:45 | 6:15 | 6:45', '6:30 = ___ {মুখের কথা~everyday} | halb sieben | halb sechs | halb acht | Viertel nach sechs', '9:15 = ___ {মুখের কথা~everyday} | Viertel nach neun | Viertel vor neun | Viertel nach zehn | halb neun', 'zehn vor vier = | 3:50 | 4:10 | 4:50', 'halb eins = | 12:30 | 1:30 | 11:30',
    ]],
  ],
  'a1-zahlen': [
    ['০ থেকে ১২ মুখস্থ।', 'Learn 0 to 12 by heart.', ['0 = ___ | null | eins | neun | zehn', '1 = ___ | eins | zwei | drei | elf', '2 = ___ | zwei | drei | zwölf | zehn', '3 = ___ | drei | zwei | vier | dreizehn', '4 = ___ | vier | fünf | drei | sieben', '5 = ___ | fünf | vier | elf | zwölf', '6 = ___ | sechs | sieben | acht | sechzig', '7 = ___ | sieben | sechs | neun | siebzig', '8 = ___ | acht | neun | sechs | achtzig', '9 = ___ | neun | null | acht | neunzig', '10 = ___ | zehn | zwei | elf | zwanzig', '11 = ___ | elf | zwölf | zehn | einzehn', '12 = ___ | zwölf | elf | zwanzig | zweizehn']],
    ['১৩ থেকে ১৯: সংখ্যা + zehn। ছোট হয়: sechzehn (s নেই), siebzehn (en নেই)।', '13 to 19: number + zehn. Shortened: sechzehn (no s), siebzehn (no en).', ['13 = ___ | dreizehn | dreißig | drei | vierzehn', '14 = ___ | vierzehn | vierzig | vier | fünfzehn', '15 = ___ | fünfzehn | fünfzig | fünf | vierzehn', '16 = ___ | sechzehn | sechszehn | sechzig | siebzehn', '17 = ___ | siebzehn | siebenzehn | siebzig | sechzehn', '18 = ___ | achtzehn | achtzig | acht | neunzehn', '19 = ___ | neunzehn | neunzig | neun | achtzehn']],
    ['দশক: -zig। আলাদা: zwanzig, dreißig (ß), sechzig, siebzig।', 'Tens: -zig. Special: zwanzig, dreißig (ß), sechzig, siebzig.', ['20 = ___ | zwanzig | zweizig | zwölf | zweizehn', '30 = ___ | dreißig | dreizig | dreizehn | dreihundert', '40 = ___ | vierzig | vierzehn | fünfzig | vierhundert', '50 = ___ | fünfzig | fünfzehn | vierzig | fünfhundert', '60 = ___ | sechzig | sechszig | sechzehn | siebzig', '70 = ___ | siebzig | siebenzig | siebzehn | sechzig', '80 = ___ | achtzig | achtzehn | neunzig | achthundert', '90 = ___ | neunzig | neunzehn | achtzig | neunhundert']],
    ['২১ থেকে ৯৯ পেছন থেকে: একক + und + দশক। ein, eins নয়।', '21 to 99 backwards: ones + und + tens. ein, not eins.', ['21 = ___ | einundzwanzig | einsundzwanzig | zwanzigeins | zweiundzehn', '32 = ___ | zweiunddreißig | dreiundzwanzig | dreißigzwei | zweiunddreizehn', '43 = ___ | dreiundvierzig | vierunddreißig | vierzigdrei | dreizehnvierzig', '54 = ___ | vierundfünfzig | fünfundvierzig | fünfzigvier | vierzehnfünfzig', '65 = ___ | fünfundsechzig | sechsundfünfzig | sechzigfünf | fünfundsechzehn', '76 = ___ | sechsundsiebzig | siebenundsechzig | siebzigsechs | sechzehnsiebzig', '87 = ___ | siebenundachtzig | achtundsiebzig | achtzigsieben | siebzehnachtzig', '98 = ___ | achtundneunzig | neunundachtzig | neunzigacht | achtundneunzehn', 'neunundzwanzig = | 29 | 92 | 209', 'fünfunddreißig = | 35 | 53 | 305']],
    ['বড় সংখ্যা: আগে শতক, তারপর বাকিটা।', 'Big numbers: the hundreds first, then the rest.', ['100 = ___ | hundert | zehn | tausend | zehnzig', '101 = ___ | hunderteins | hundertelf | hundertzehn | einshundert', '200 = ___ | zweihundert | hundertzwei | zwanzig | zweitausend', '500 = ___ | fünfhundert | hundertfünf | fünfzig | fünftausend', '1000 = ___ | tausend | hundert | zehntausend | hunderttausend', 'dreihundertvierzig = | 340 | 314 | 430']],
  ],
  'a1-plural': [
    ['অনেক der-শব্দ: -e, কখনো a → ä, u → ü।', 'Many der words: -e, sometimes a → ä, u → ü.', ['der Tisch → die ___ | Tische | Tischer | Tischs | Tischen', 'der Stuhl → die ___ (u → ü) | Stühle | Stuhle | Stuhls | Stühler', 'der Tag → zwei ___ | Tage | Täge | Tager | Tags']],
    ['প্রায় সব die-শব্দ: -n বা -en।', 'Nearly all die words: -n or -en.', ['die Lampe → die ___ | Lampen | Lampe | Lampes | Lamper', 'die Wohnung → zwei ___ | Wohnungen | Wohnunge | Wohnungs | Wohnunger', 'die Tasche → drei ___ | Taschen | Tasche | Tasches | Tascher', 'die Frau → zwei ___ | Frauen | Fraue | Fraus | Fräuer', 'die Katze → viele ___ | Katzen | Katze | Katzes | Kätzer']],
    ['অনেক das-শব্দ: -er, সাথে a → ä, u → ü।', 'Many das words: -er, with a → ä, u → ü.', ['das Kind → die ___ | Kinder | Kinde | Kinds | Kinden', 'das Haus → zwei ___ (au → äu) | Häuser | Hause | Hauser | Hausen', 'das Buch → drei ___ (u → ü) | Bücher | Buche | Bucher | Buchen', 'das Bild → viele ___ | Bilder | Bilde | Bilds | Bilden']],
    ['-a, -o, -i এ শেষ বা বিদেশি শব্দ: -s।', 'Ending in -a, -o, -i or foreign: -s.', ['das Auto → die ___ | Autos | Auto | Autoen | Autoer', 'das Foto → zwei ___ | Fotos | Foto | Fotoen | Fotoer', 'das Handy → drei ___ | Handys | Handy | Handyen | Handyer', 'die Oma → zwei ___ | Omas | Oma | Omaen | Omaer']],
    ['-er, -el, -en এ শেষ: বদলায় না, বড়জোর একটা ¨।', 'Ending in -er, -el, -en: no change, at most a ¨.', ['der Lehrer → die ___ | Lehrer | Lehrers | Lehreren | Lehrere', 'der Schlüssel → zwei ___ | Schlüssel | Schlüssels | Schlüsselen | Schlüssele', 'das Zimmer → drei ___ | Zimmer | Zimmers | Zimmeren | Zimmere', 'der Apfel → viele ___ (a → ä) | Äpfel | Apfel | Apfels | Äpfels']],
    ['বহুবচনে আর্টিকেল সবসময় die, Dativ-এ den + n (-s হলে n নয়)।', 'The plural article is always die, in the Dativ den + n (no n after -s).', ['___ Kinder spielen. | Die | Der | Das | Den', '___ Autos sind teuer. | Die | Das | Der', 'Ich spiele mit den ___. (Kinder) | Kindern | Kinder | Kind | Kinds', 'Ich helfe ___ Kindern. | den | die | dem | der', 'mit den ___ {গাড়িগুলো~the cars} | Autos | Autosn | Auton']],
    ['ধরন চিনতে শব্দের শেষটা দেখো।', 'Look at the end of the word to find the type.', ['{শেষে~Ending in} -e (Lampe) → | + n | + s | + er', '{শেষে~Ending in} -o (Foto) → | + s | + en | + er', '{শেষে~Ending in} -er (Lehrer) → | – | + s | + n', 'der Tisch → {অনেকগুলো~more than one}: | die Tische | der Tische | die Tischen']],
  ],
  'a1-genus': [
    ['der: -er (কাজের মানুষ), দিন, মাস, ঋতু, -ig, -ling, -ismus।', 'der: -er (person), days, months, seasons, -ig, -ling, -ismus.', ['___ Lehrer | der | die | das', '___ Montag | der | die | das', '___ Mai | der | die | das', '___ Honig | der | die | das', '___ Sommer | der | die | das', '___ Verkäufer | der | die | das', '___ Frühling | der | die | das', '___ Tourismus | der | die | das']],
    ['die: -ung, -heit, -keit, -schaft, -ion, -tät, -in (মহিলা), আর বেশিরভাগ -e।', 'die: -ung, -heit, -keit, -schaft, -ion, -tät, -in (woman), and most words in -e.', ['___ Wohnung | die | der | das', '___ Krankheit | die | der | das', '___ Möglichkeit | die | der | das', '___ Freundschaft | die | der | das', '___ Information | die | der | das', '___ Universität | die | der | das', '___ Ärztin | die | der | das', '___ Lampe | die | der | das', '___ Rechnung | die | der | das', '___ Lehrerin | die | der | das']],
    ['das: -chen, -lein, -ment, -um, আর ক্রিয়া থেকে বানানো শব্দ (das Essen)।', 'das: -chen, -lein, -ment, -um, and nouns made from verbs (das Essen).', ['___ Mädchen | das | der | die', '___ Dokument | das | der | die', '___ Essen | das | der | die', '___ Brötchen | das | der | die', '___ Museum | das | der | die', '___ Büchlein | das | der | die', '___ Schwimmen | das | der | die']],
    ['জোড়া শব্দে শেষের শব্দটা আর্টিকেল ঠিক করে।', 'In a compound the last word decides.', ['das Haus + die Tür = ___ Haustür | die | der | das', 'das Haus + der Schlüssel = ___ Hausschlüssel | der | die | das', 'die Hand + das Tuch = ___ Handtuch | das | der | die', 'die Arbeit + der Tag = ___ Arbeitstag | der | die | das']],
    ['-er সবসময় der নয়: das Zimmer, die Butter। আর das Mädchen neutral, কারণ -chen।', '-er is not always der: das Zimmer, die Butter. And das Mädchen is neuter because of -chen.', ['___ Zimmer | das | der | die', '___ Butter | die | der | das', '-ung → | die | der | das', '-chen → | das | die | der', '{দিন আর মাস~Days and months} → | der | die | das']],
  ],
};
