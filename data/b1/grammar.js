// B1 grammar topics.
const q = (q, options, answer, bn, en) => ({ q, options, answer, explain: { bn, en } });
const ex = (de, bn, en) => ({ de, bn, en });

export default [
  {
    id: 'b1-g-temporal', de: 'Temporale Nebensätze: als, wenn, bevor, nachdem, während', title: { bn: 'সময়বাচক উপবাক্য', en: 'Time clauses' },
    explain: {
      bn: '**als** = অতীতে একবার ঘটেছে (Als ich Kind war, …)।\n**wenn** = বর্তমান/ভবিষ্যৎ, অথবা অতীতে বারবার (Immer wenn ich …)।\n**bevor** = আগে, **nachdem** = পরে, **während** = চলাকালীন, **seitdem** = তখন থেকে, **bis** = যতক্ষণ না।\n\n**nachdem**-এর সাথে কালের নিয়ম: মূল বাক্য Präsens হলে উপবাক্য Perfekt; মূল বাক্য অতীত হলে উপবাক্য **Plusquamperfekt**।\n\nসব উপবাক্যে কনজুগেট ক্রিয়া শেষে।',
      en: '**als** = a single event in the past (Als ich Kind war, …).\n**wenn** = present/future, or repeated in the past (Immer wenn ich …).\n**bevor** = before, **nachdem** = after, **während** = while, **seitdem** = since, **bis** = until.\n\nTense rule with **nachdem**: main clause in present → subclause in Perfekt; main clause in past → subclause in **Plusquamperfekt**.\n\nThe conjugated verb goes to the end.',
    },
    table: { head: ['Konnektor', 'Bedeutung', 'Beispiel'], rows: [['als', 'when (once, past)', 'Als ich nach Deutschland kam, sprach ich kein Deutsch.'], ['wenn', 'when/whenever', 'Wenn ich müde bin, trinke ich Kaffee.'], ['bevor', 'before', 'Bevor ich esse, wasche ich mir die Hände.'], ['nachdem', 'after', 'Nachdem ich gegessen hatte, ging ich spazieren.'], ['während', 'while', 'Während er kocht, höre ich Musik.'], ['seit(dem)', 'since', 'Seitdem ich hier wohne, fahre ich Rad.'], ['bis', 'until', 'Warte, bis ich zurückkomme.']] },
    examples: [
      ex('Als ich 18 war, habe ich mein Abitur gemacht.', 'যখন আমার ১৮ বছর ছিল, তখন উচ্চমাধ্যমিক পাস করেছি।', 'When I was 18, I finished school.'),
      ex('Immer wenn es regnet, bleibe ich zu Hause.', 'যখনই বৃষ্টি হয়, আমি বাসায় থাকি।', 'Whenever it rains, I stay at home.'),
      ex('Nachdem er die Prüfung bestanden hatte, feierte er mit Freunden.', 'পরীক্ষায় পাস করার পর সে বন্ধুদের সাথে উদযাপন করল।', 'After he had passed the exam, he celebrated with friends.'),
    ],
    tip: { bn: 'প্রশ্ন করো: অতীতে একবারই? → als। নইলে → wenn।', en: 'Ask: once in the past? → als. Otherwise → wenn.' },
    exercises: [
      q('___ ich ein Kind war, wohnte ich in Sylhet.', ['Wenn', 'Als', 'Wann'], 1, 'অতীতে একটা সময় → als।', 'One period in the past → als.'),
      q('___ ich Zeit habe, lese ich ein Buch.', ['Als', 'Wenn', 'Nachdem'], 1, 'বর্তমান/বারবার → wenn।', 'Present/repeated → wenn.'),
      q('Nachdem wir gegessen ___, gingen wir ins Kino.', ['haben', 'hatten', 'sind'], 1, 'মূল বাক্য অতীত → Plusquamperfekt: hatten।', 'Main clause past → Plusquamperfekt.'),
      q('___ du telefonierst, koche ich das Essen.', ['Während', 'Nachdem', 'Als'], 0, 'একই সময়ে → während।', 'At the same time → während.'),
      q('Ich putze die Wohnung, ___ die Gäste kommen.', ['nachdem', 'bevor', 'seitdem'], 1, 'অতিথি আসার আগে → bevor।', 'Before the guests come → bevor.'),
    ],
  },
  {
    id: 'b1-g-relativ', de: 'Relativsätze', title: { bn: 'Relativ উপবাক্য: der, die, das…', en: 'Relative clauses' },
    explain: {
      bn: 'Relativsatz দিয়ে কোনো বিশেষ্য সম্পর্কে বাড়তি তথ্য দেওয়া হয়: Das ist der Mann, **der** neben mir wohnt।\n\nRelativpronomen-এর **লিঙ্গ ও বচন** আসে মূল শব্দ থেকে, আর **Kasus** আসে উপবাক্যে তার ভূমিকা থেকে।\n\nRelativpronomen প্রায় আর্টিকেলের মতোই; শুধু Dativ বহুবচনে **denen** আর Genitiv-এ **dessen/deren**।\n\nপ্রিপোজিশন থাকলে সেটা সামনে বসে: die Stadt, **in der** ich wohne।',
      en: 'A relative clause adds information about a noun: Das ist der Mann, **der** neben mir wohnt.\n\nThe pronoun takes **gender and number** from the noun, and **case** from its role in the clause.\n\nPronouns look like articles, except dative plural **denen** and genitive **dessen/deren**.\n\nA preposition goes in front: die Stadt, **in der** ich wohne.',
    },
    table: { head: ['', 'mask.', 'fem.', 'neutr.', 'Plural'], rows: [['Nom.', 'der', 'die', 'das', 'die'], ['Akk.', 'den', 'die', 'das', 'die'], ['Dat.', 'dem', 'der', 'dem', 'denen'], ['Gen.', 'dessen', 'deren', 'dessen', 'deren']] },
    examples: [
      ex('Das ist die Kollegin, die mir immer hilft.', 'এই সেই সহকর্মী, যে আমাকে সবসময় সাহায্য করে।', 'This is the colleague who always helps me.'),
      ex('Der Film, den wir gestern gesehen haben, war toll.', 'গতকাল যে ছবিটা দেখেছি, সেটা দারুণ ছিল।', 'The film we watched yesterday was great.'),
      ex('Die Freunde, mit denen ich Fußball spiele, kommen aus Syrien.', 'যে বন্ধুদের সাথে ফুটবল খেলি, তারা সিরিয়ার।', 'The friends I play football with are from Syria.'),
      ex('Das ist der Nachbar, dessen Auto immer vor meiner Tür steht.', 'এই সেই প্রতিবেশী, যার গাড়ি সবসময় আমার দরজার সামনে থাকে।', 'That is the neighbour whose car is always in front of my door.'),
    ],
    tip: { bn: 'দুই ধাপে ভাবো: (১) মূল শব্দটা der/die/das? (২) উপবাক্যে সেটা কর্তা (Nom.), কর্ম (Akk.) নাকি Dativ?', en: 'Two steps: (1) is the noun der/die/das? (2) is it subject, object or dative in the clause?' },
    exercises: [
      q('Das ist der Laptop, ___ ich gekauft habe.', ['der', 'den', 'dem'], 1, 'kaufen-এর কর্ম → Akk. মাস্কুলিন: den।', 'Object of kaufen → accusative: den.'),
      q('Die Frau, ___ dort steht, ist meine Lehrerin.', ['die', 'der', 'den'], 0, 'কর্তা, feminin → die।', 'Subject, feminine → die.'),
      q('Die Kinder, mit ___ ich spiele, sind laut.', ['die', 'denen', 'den'], 1, 'mit + Dativ Plural → denen।', 'mit + dative plural → denen.'),
      q('Das Haus, in ___ wir wohnen, ist alt.', ['dem', 'das', 'den'], 0, 'in (Wo?) + Dativ neutral → dem।', 'in (where) + dative neuter → dem.'),
      q('Das ist der Mann, ___ Frau Ärztin ist.', ['der', 'dessen', 'deren'], 1, 'যার (মাস্কুলিন) → dessen।', 'Whose (masculine) → dessen.'),
    ],
  },
  {
    id: 'b1-g-passiv', de: 'Das Passiv', title: { bn: 'কর্মবাচ্য: Passiv', en: 'The passive voice' },
    explain: {
      bn: 'কে কাজটা করছে তার চেয়ে **কাজটাই** গুরুত্বপূর্ণ হলে Passiv ব্যবহার হয়।\n\n**Präsens:** werden + Partizip II → Das Auto **wird repariert**।\n**Präteritum:** wurde + Partizip II → Das Haus **wurde** 1900 **gebaut**।\n**Perfekt:** sein + Partizip II + **worden** → Der Brief **ist geschickt worden**।\n**Modalverb:** Das Formular **muss ausgefüllt werden**।\n\nকে করেছে বলতে চাইলে: **von** + Dativ (von dem Mechaniker)।',
      en: 'Use the passive when the **action** matters more than who does it.\n\n**Present:** werden + Partizip II → Das Auto **wird repariert**.\n**Simple past:** wurde + Partizip II → Das Haus **wurde** 1900 **gebaut**.\n**Perfekt:** sein + Partizip II + **worden** → Der Brief **ist geschickt worden**.\n**With a modal:** Das Formular **muss ausgefüllt werden**.\n\nTo name the agent: **von** + dative.',
    },
    table: { head: ['Zeit', 'Aktiv', 'Passiv'], rows: [['Präsens', 'Man repariert das Auto.', 'Das Auto wird repariert.'], ['Präteritum', 'Man baute die Brücke.', 'Die Brücke wurde gebaut.'], ['Perfekt', 'Man hat den Brief geschickt.', 'Der Brief ist geschickt worden.'], ['Modal', 'Man muss das Formular ausfüllen.', 'Das Formular muss ausgefüllt werden.']] },
    examples: [
      ex('In Deutschland wird viel Brot gegessen.', 'জার্মানিতে প্রচুর রুটি খাওয়া হয়।', 'A lot of bread is eaten in Germany.'),
      ex('Der Kölner Dom wurde 1880 fertiggestellt.', 'কোলোন ক্যাথিড্রাল ১৮৮০ সালে শেষ হয়েছিল।', 'Cologne Cathedral was completed in 1880.'),
      ex('Die Rechnung muss bis Freitag bezahlt werden.', 'শুক্রবারের মধ্যে বিল পরিশোধ করতে হবে।', 'The bill must be paid by Friday.'),
    ],
    tip: { bn: 'Passiv Perfekt-এ "geworden" নয়, "worden"!', en: 'Passive Perfekt uses "worden", not "geworden"!' },
    exercises: [
      q('Die Fenster ___ jeden Monat geputzt.', ['wird', 'werden', 'wurde'], 1, 'die Fenster (বহুবচন) → werden।', 'Plural subject → werden.'),
      q('Das Paket ___ gestern geliefert.', ['wird', 'wurde', 'ist'], 1, 'gestern → Präteritum: wurde।', 'gestern → wurde.'),
      q('Der Patient ist sofort operiert ___.', ['geworden', 'worden', 'werden'], 1, 'Passiv Perfekt → worden।', 'Passive Perfekt → worden.'),
      q('Die Hausaufgaben müssen gemacht ___.', ['werden', 'worden', 'wurden'], 0, 'Modal + Partizip + werden।', 'Modal + participle + werden.'),
      q('Das Essen wird ___ meiner Mutter gekocht.', ['durch', 'von', 'für'], 1, 'কর্তা → von + Dativ।', 'Agent → von + dative.'),
    ],
  },
  {
    id: 'b1-g-praeteritum', de: 'Präteritum (alle Verben)', title: { bn: 'লেখার অতীত কাল: Präteritum', en: 'Simple past for all verbs' },
    explain: {
      bn: 'গল্প, খবর, রিপোর্ট আর লেখায় অতীতের জন্য **Präteritum** বেশি ব্যবহার হয়।\n\n**নিয়মিত ক্রিয়া:** stem + **-te** → machen → mach**te**, arbeiten → arbeit**ete**।\n**অনিয়মিত ক্রিয়া:** stem বদলে যায়: gehen → **ging**, kommen → **kam**, sehen → **sah**, schreiben → **schrieb**।\n\nich আর er/sie/es-এর রূপ সবসময় এক: ich ging, er ging।',
      en: 'Stories, news, reports and writing mostly use the **Präteritum**.\n\n**Regular verbs:** stem + **-te** → mach**te**, arbeit**ete**.\n**Irregular verbs:** the stem changes: gehen → **ging**, kommen → **kam**, sehen → **sah**, schreiben → **schrieb**.\n\nich and er/sie/es forms are always the same.',
    },
    table: { head: ['Infinitiv', 'Präteritum', 'Infinitiv', 'Präteritum'], rows: [['gehen', 'ging', 'finden', 'fand'], ['kommen', 'kam', 'bleiben', 'blieb'], ['sehen', 'sah', 'fahren', 'fuhr'], ['geben', 'gab', 'nehmen', 'nahm'], ['sprechen', 'sprach', 'schreiben', 'schrieb'], ['denken', 'dachte', 'wissen', 'wusste'], ['bringen', 'brachte', 'stehen', 'stand']] },
    examples: [
      ex('Im Jahr 2020 kam ich nach Deutschland.', '২০২০ সালে আমি জার্মানিতে এসেছিলাম।', 'In 2020 I came to Germany.'),
      ex('Sie öffnete die Tür und sah einen Brief.', 'সে দরজা খুলল আর একটা চিঠি দেখল।', 'She opened the door and saw a letter.'),
      ex('Wir fuhren nach Hamburg und blieben drei Tage.', 'আমরা হামবুর্গ গেলাম আর তিন দিন থাকলাম।', 'We went to Hamburg and stayed three days.'),
    ],
    tip: { bn: 'ক্রিয়ারূপ টেবিলে (Verben) প্রতিটা ক্রিয়ার Präteritum দেখতে পারো।', en: 'See every verb\'s Präteritum in the verb tables.' },
    exercises: [
      q('Gestern ___ ich einen alten Freund.', ['traf', 'treffte', 'trefft'], 0, 'treffen → traf।', 'treffen → traf.'),
      q('Wir ___ den ganzen Tag.', ['arbeitet', 'arbeiteten', 'arbeitten'], 1, 'arbeit + ete + n।', 'arbeit + ete + n.'),
      q('Er ___ mir einen Brief.', ['schrieb', 'schreibte', 'schrieben'], 0, 'schreiben → schrieb।', 'schreiben → schrieb.'),
      q('Ich ___ nicht, was ich sagen sollte.', ['wisste', 'wusste', 'weißte'], 1, 'wissen → wusste।', 'wissen → wusste.'),
      q('Das Kind ___ den ganzen Tag im Bett.', ['lag', 'liegte', 'lagte'], 0, 'liegen → lag।', 'liegen → lag.'),
    ],
  },
  {
    id: 'b1-g-plusquam', de: 'Plusquamperfekt', title: { bn: 'অতীতের আগের অতীত', en: 'Past perfect' },
    explain: {
      bn: 'অতীতের দুইটা ঘটনার মধ্যে **যেটা আগে ঘটেছিল** সেটা Plusquamperfekt দিয়ে বলা হয়।\n\nগঠন: **hatte/war** + Partizip II।\n\nIch **hatte** schon **gegessen**, als er kam। (সে আসার আগেই আমি খেয়ে ফেলেছিলাম)\n\nhaben না sein, তা Perfekt-এর নিয়মের মতোই।',
      en: 'For two past events, the **earlier** one is in the Plusquamperfekt.\n\nForm: **hatte/war** + Partizip II.\n\nIch **hatte** schon **gegessen**, als er kam.\n\nhaben vs. sein follows the Perfekt rules.',
    },
    table: { head: ['Person', 'machen', 'gehen'], rows: [['ich', 'hatte gemacht', 'war gegangen'], ['du', 'hattest gemacht', 'warst gegangen'], ['er/sie/es', 'hatte gemacht', 'war gegangen'], ['wir', 'hatten gemacht', 'waren gegangen'], ['ihr', 'hattet gemacht', 'wart gegangen'], ['sie/Sie', 'hatten gemacht', 'waren gegangen']] },
    examples: [
      ex('Als ich am Bahnhof ankam, war der Zug schon abgefahren.', 'আমি স্টেশনে পৌঁছানোর আগেই ট্রেন ছেড়ে গিয়েছিল।', 'When I arrived, the train had already left.'),
      ex('Sie war müde, weil sie schlecht geschlafen hatte.', 'সে ক্লান্ত ছিল, কারণ ভালো ঘুম হয়নি।', 'She was tired because she had slept badly.'),
    ],
    tip: { bn: 'nachdem + Plusquamperfekt, তারপর মূল বাক্য Präteritum — খুব কমন পরীক্ষার কাঠামো।', en: 'nachdem + Plusquamperfekt, then main clause in Präteritum — a common exam pattern.' },
    exercises: [
      q('Ich ___ den Film schon gesehen.', ['hatte', 'war', 'habe gehabt'], 0, 'sehen → haben → hatte।', 'sehen takes haben → hatte.'),
      q('Er ___ schon nach Hause gegangen.', ['hatte', 'war', 'wurde'], 1, 'gehen → sein → war।', 'gehen takes sein → war.'),
      q('Nachdem sie die Wohnung ___, zog sie ein.', ['gefunden hatte', 'gefunden hat', 'fand'], 0, 'আগের ঘটনা → Plusquamperfekt।', 'Earlier event → Plusquamperfekt.'),
    ],
  },
  {
    id: 'b1-g-konj2', de: 'Konjunktiv II: Wünsche, Ratschläge, irreale Bedingungen', title: { bn: 'ইচ্ছা, পরামর্শ ও অবাস্তব শর্ত', en: 'Konjunktiv II' },
    explain: {
      bn: '**ইচ্ছা:** Wenn ich doch mehr Zeit **hätte**! / Ich **würde** gern Arzt **werden**।\n**পরামর্শ:** Du **solltest** mehr schlafen। An deiner Stelle **würde** ich …\n**অবাস্তব শর্ত:** Wenn ich reich **wäre**, **würde** ich ein Haus **kaufen**।\n**অতীতের অবাস্তব:** Wenn ich das **gewusst hätte**, **wäre** ich **gekommen**। (hätte/wäre + Partizip II)\n\nবেশিরভাগ ক্রিয়ায় **würde + Infinitiv**; কিন্তু haben, sein, Modalverb আর কিছু সাধারণ ক্রিয়ার নিজস্ব রূপ: hätte, wäre, könnte, müsste, sollte, dürfte, wüsste, käme, ginge।',
      en: '**Wishes:** Wenn ich doch mehr Zeit **hätte**! / Ich **würde** gern Arzt **werden**.\n**Advice:** Du **solltest** mehr schlafen. An deiner Stelle **würde** ich …\n**Unreal conditions:** Wenn ich reich **wäre**, **würde** ich ein Haus **kaufen**.\n**Past unreal:** Wenn ich das **gewusst hätte**, **wäre** ich **gekommen**.\n\nMost verbs use **würde + infinitive**; haben, sein, modals and a few common verbs have own forms: hätte, wäre, könnte, müsste, sollte, dürfte, wüsste, käme, ginge.',
    },
    table: { head: ['Funktion', 'Beispiel'], rows: [['Wunsch', 'Ich hätte gern mehr Freizeit.'], ['Ratschlag', 'Du solltest zum Arzt gehen.'], ['höfliche Bitte', 'Könnten Sie mir helfen?'], ['irreal (Gegenwart)', 'Wenn ich Zeit hätte, würde ich kommen.'], ['irreal (Vergangenheit)', 'Wenn ich Zeit gehabt hätte, wäre ich gekommen.']] },
    examples: [
      ex('An deiner Stelle würde ich die Stelle annehmen.', 'তোমার জায়গায় আমি হলে চাকরিটা নিতাম।', 'If I were you, I would accept the job.'),
      ex('Wenn der Bus pünktlich gewesen wäre, hätte ich den Termin geschafft.', 'বাস ঠিক সময়ে এলে আমি অ্যাপয়েন্টমেন্টে পৌঁছাতে পারতাম।', 'If the bus had been on time, I would have made the appointment.'),
      ex('Du solltest mehr Wasser trinken.', 'তোমার আরও পানি খাওয়া উচিত।', 'You should drink more water.'),
    ],
    tip: { bn: 'Schreiben B1 Teil 3 আর Sprechen-এ পরামর্শ দিতে "Ich würde …" আর "Du solltest …" অনেক নম্বর আনে।', en: '"Ich würde …" and "Du solltest …" score well when giving advice in the exam.' },
    exercises: [
      q('Wenn ich mehr Geld ___, würde ich reisen.', ['habe', 'hätte', 'hatte'], 1, 'অবাস্তব শর্ত → hätte।', 'Unreal → hätte.'),
      q('Du siehst müde aus. Du ___ weniger arbeiten. (Rat)', ['solltest', 'sollst', 'sollte'], 0, 'পরামর্শ, du → solltest।', 'Advice, du → solltest.'),
      q('Wenn ich das gewusst ___, wäre ich gekommen.', ['hätte', 'wäre', 'würde'], 0, 'wissen haben নেয় → hätte gewusst।', 'wissen takes haben → hätte gewusst.'),
      q('Ich ___ gern in Berlin wohnen.', ['werde', 'würde', 'wurde'], 1, 'ইচ্ছা → würde gern।', 'Wish → würde gern.'),
      q('Wenn er früher losgefahren ___, hätte er den Zug bekommen.', ['hätte', 'wäre', 'war'], 1, 'losfahren sein নেয় → wäre।', 'losfahren takes sein → wäre.'),
    ],
  },
  {
    id: 'b1-g-zu', de: 'Infinitiv mit zu · um … zu · damit', title: { bn: 'zu সহ Infinitiv, উদ্দেশ্য: um…zu / damit', en: 'Infinitive with zu, purpose clauses' },
    explain: {
      bn: 'কিছু ক্রিয়া, বিশেষণ ও বাক্যাংশের পরে **zu + Infinitiv** আসে: Ich habe keine Lust, heute **zu kochen**। Es ist wichtig, pünktlich **zu sein**।\n\nসাধারণ: **anfangen, aufhören, vergessen, versuchen, vorhaben, Lust/Zeit haben, es ist wichtig/schwer/schön**।\n\nআলাদা হওয়া ক্রিয়ায় zu মাঝে বসে: an**zu**rufen।\n\n**উদ্দেশ্য:** একই কর্তা → **um … zu**: Ich lerne Deutsch, **um** in Deutschland **zu arbeiten**। ভিন্ন কর্তা → **damit**: Ich spreche langsam, **damit** du mich **verstehst**।',
      en: 'After certain verbs, adjectives and phrases comes **zu + infinitive**: Ich habe keine Lust, heute **zu kochen**. Es ist wichtig, pünktlich **zu sein**.\n\nCommon: **anfangen, aufhören, vergessen, versuchen, vorhaben, Lust/Zeit haben, es ist wichtig/schwer/schön**.\n\nWith separable verbs zu goes in the middle: an**zu**rufen.\n\n**Purpose:** same subject → **um … zu**; different subject → **damit**.',
    },
    table: { head: ['Struktur', 'Beispiel'], rows: [['Verb + zu', 'Ich versuche, mehr Deutsch zu sprechen.'], ['es ist + Adj. + zu', 'Es ist schwer, eine Wohnung zu finden.'], ['trennbar', 'Vergiss nicht, mich anzurufen!'], ['um … zu', 'Ich spare Geld, um ein Auto zu kaufen.'], ['damit', 'Ich erkläre es dir, damit du es verstehst.']] },
    examples: [
      ex('Ich habe vor, nächstes Jahr eine Ausbildung zu machen.', 'আগামী বছর আমি একটা Ausbildung করার পরিকল্পনা করছি।', 'I plan to start vocational training next year.'),
      ex('Er geht früh schlafen, um morgen fit zu sein.', 'কাল ফিট থাকার জন্য সে তাড়াতাড়ি ঘুমায়।', 'He goes to bed early to be fit tomorrow.'),
      ex('Die Mutter kocht, damit die Kinder etwas Warmes essen.', 'মা রান্না করেন, যাতে বাচ্চারা গরম কিছু খায়।', 'The mother cooks so that the children eat something warm.'),
    ],
    tip: { bn: 'Modalverb-এর পরে কখনো zu নয়: Ich muss arbeiten (❌ zu arbeiten)।', en: 'Never zu after modals: Ich muss arbeiten.' },
    exercises: [
      q('Ich habe keine Zeit, ins Kino ___.', ['gehen', 'zu gehen', 'zu geht'], 1, 'Zeit haben + zu + Infinitiv।', 'Zeit haben + zu + infinitive.'),
      q('Vergiss nicht, das Licht ___!', ['auszumachen', 'zu ausmachen', 'ausmachen zu'], 0, 'আলাদা ক্রিয়া: aus + zu + machen।', 'Separable: aus + zu + machen.'),
      q('Ich lerne viel, ___ die Prüfung zu bestehen.', ['damit', 'um', 'dass'], 1, 'একই কর্তা → um … zu।', 'Same subject → um … zu.'),
      q('Ich gebe dir mein Auto, ___ du zur Arbeit fahren kannst.', ['um', 'damit', 'zu'], 1, 'ভিন্ন কর্তা → damit।', 'Different subject → damit.'),
      q('Ich kann heute nicht ___.', ['kommen', 'zu kommen', 'kommt'], 0, 'Modalverb → zu নয়।', 'After a modal → no zu.'),
    ],
  },
  {
    id: 'b1-g-praepverb', de: 'Verben mit Präpositionen · da(r)- und wo(r)-', title: { bn: 'প্রিপোজিশনসহ ক্রিয়া, darauf/worauf', en: 'Verbs with prepositions' },
    explain: {
      bn: 'অনেক ক্রিয়ার সাথে নির্দিষ্ট প্রিপোজিশন থাকে, এগুলো একসাথে মুখস্থ করতে হয়: **warten auf** + Akk., **sich interessieren für** + Akk., **denken an** + Akk., **sprechen über** + Akk., **teilnehmen an** + Dat., **sich kümmern um** + Akk., **träumen von** + Dat., **Angst haben vor** + Dat.\n\nজিনিসের ক্ষেত্রে প্রশ্ন: **wo(r) + প্রিপোজিশন** → **Worauf** wartest du? উত্তরে বদলি: **da(r) + প্রিপোজিশন** → Ich warte **darauf**।\n\nমানুষের ক্ষেত্রে: **Auf wen** wartest du? – **Auf ihn**।',
      en: 'Many verbs have fixed prepositions to learn together: **warten auf**, **sich interessieren für**, **denken an**, **sprechen über**, **teilnehmen an** (dat.), **sich kümmern um**, **träumen von**, **Angst haben vor** (dat.).\n\nFor things, ask with **wo(r) + preposition** → **Worauf** wartest du? Replace with **da(r) + preposition** → Ich warte **darauf**.\n\nFor people: **Auf wen** wartest du? – **Auf ihn**.',
    },
    table: { head: ['Verb', 'Frage (Sache)', 'Antwort'], rows: [['warten auf', 'Worauf?', 'darauf'], ['sich freuen über', 'Worüber?', 'darüber'], ['sich interessieren für', 'Wofür?', 'dafür'], ['denken an', 'Woran?', 'daran'], ['träumen von', 'Wovon?', 'davon'], ['sich kümmern um', 'Worum?', 'darum'], ['Angst haben vor', 'Wovor?', 'davor']] },
    examples: [
      ex('Ich warte auf den Bus. – Worauf wartest du? – Darauf.', 'আমি বাসের জন্য অপেক্ষা করছি।', 'I\'m waiting for the bus.'),
      ex('Wir haben lange über das Problem gesprochen.', 'আমরা সমস্যাটা নিয়ে অনেকক্ষণ কথা বলেছি।', 'We talked about the problem for a long time.'),
      ex('Sie kümmert sich um ihre kranke Mutter.', 'সে তার অসুস্থ মায়ের দেখাশোনা করে।', 'She takes care of her sick mother.'),
    ],
    tip: { bn: 'প্রিপোজিশন স্বরবর্ণ দিয়ে শুরু হলে মাঝে r: dar-auf, wor-über; নইলে শুধু da/wo: da-für, wo-mit।', en: 'If the preposition starts with a vowel add r: dar-auf, wor-über; otherwise da-für, wo-mit.' },
    exercises: [
      q('Ich interessiere mich ___ Politik.', ['an', 'für', 'über'], 1, 'sich interessieren für।', 'sich interessieren für.'),
      q('___ denkst du? – An meinen Urlaub.', ['Woran', 'Worauf', 'Wofür'], 0, 'denken an → woran।', 'denken an → woran.'),
      q('Freust du dich auf die Ferien? – Ja, ich freue mich sehr ___.', ['dafür', 'darauf', 'davon'], 1, 'auf → darauf।', 'auf → darauf.'),
      q('Er nimmt ___ einem Deutschkurs teil.', ['an', 'bei', 'in'], 0, 'teilnehmen an + Dativ।', 'teilnehmen an + dative.'),
      q('Hast du Angst ___ der Prüfung?', ['vor', 'für', 'über'], 0, 'Angst haben vor + Dativ।', 'Angst haben vor + dative.'),
    ],
  },
  {
    id: 'b1-g-genitiv', de: 'Genitiv & Präpositionen (wegen, trotz, während)', title: { bn: 'Genitiv: কার / কারণে', en: 'Genitive case' },
    explain: {
      bn: '**Genitiv** মালিকানা দেখায়: das Auto **des Mannes**, die Tasche **der Frau**।\n\nমাস্কুলিন ও নিউট্রালে আর্টিকেল **des** আর বিশেষ্যে **-s/-es** যোগ হয়। ফেমিনিন ও বহুবচনে **der**।\n\nলেখার ভাষায় কিছু প্রিপোজিশনের পরে Genitiv: **wegen** (কারণে), **trotz** (সত্ত্বেও), **während** (চলাকালীন), **statt** (বদলে), **innerhalb/außerhalb**।\n\nকথ্য ভাষায় প্রায়ই von + Dativ বা wegen + Dativ শোনা যায়।',
      en: 'The **genitive** shows possession: das Auto **des Mannes**, die Tasche **der Frau**.\n\nMasculine/neuter: article **des** and noun **-s/-es**. Feminine/plural: **der**.\n\nIn written German some prepositions take the genitive: **wegen** (because of), **trotz** (despite), **während** (during), **statt** (instead of), **innerhalb/außerhalb**.\n\nIn speech von + dative is common.',
    },
    table: { head: ['', 'mask.', 'fem.', 'neutr.', 'Plural'], rows: [['Genitiv', 'des Mannes / eines Mannes', 'der Frau / einer Frau', 'des Kindes / eines Kindes', 'der Kinder'], ['mein-', 'meines Vaters', 'meiner Mutter', 'meines Autos', 'meiner Eltern']] },
    examples: [
      ex('Wegen des Regens fällt das Spiel aus.', 'বৃষ্টির কারণে খেলা বাতিল।', 'Because of the rain the game is cancelled.'),
      ex('Trotz der Kälte gehen wir spazieren.', 'ঠান্ডা সত্ত্বেও আমরা হাঁটতে যাচ্ছি।', 'Despite the cold we go for a walk.'),
      ex('Während des Urlaubs habe ich viel gelesen.', 'ছুটির সময় আমি অনেক পড়েছি।', 'During the holiday I read a lot.'),
    ],
    tip: { bn: 'নাম হলে শুধু -s: Annas Buch, Peters Auto (অ্যাপোস্ট্রফি নেই)।', en: 'With names just add -s: Annas Buch (no apostrophe).' },
    exercises: [
      q('Das ist das Auto ___ Nachbarn.', ['dem', 'des', 'der'], 1, 'der Nachbar → des Nachbarn (n-Deklination)।', 'der Nachbar → des Nachbarn.'),
      q('___ des Streiks fahren keine Züge.', ['Trotz', 'Wegen', 'Statt'], 1, 'কারণ → wegen।', 'Cause → wegen.'),
      q('Die Farbe ___ Jacke gefällt mir.', ['der', 'des', 'die'], 0, 'die Jacke → der Jacke।', 'die Jacke → der Jacke.'),
      q('___ des schlechten Wetters sind wir gewandert.', ['Wegen', 'Trotz', 'Statt'], 1, 'খারাপ আবহাওয়া সত্ত্বেও → trotz।', 'Despite → trotz.'),
    ],
  },
  {
    id: 'b1-g-konnektoren', de: 'Konnektoren: obwohl, trotzdem, deshalb, zweiteilige Konnektoren', title: { bn: 'যুক্তি জোড়ার শব্দ', en: 'Connectors' },
    explain: {
      bn: '**obwohl** (যদিও) → উপবাক্য, ক্রিয়া শেষে: Obwohl ich müde bin, lerne ich।\n**trotzdem** (তবুও), **deshalb/deswegen/darum** (সেজন্য), **dann, danach, außerdem** → এগুলোর পরে **সরাসরি ক্রিয়া**: Ich bin müde, **trotzdem lerne** ich।\n\n**দুই অংশের Konnektor:**\n**sowohl … als auch** (দুটোই), **weder … noch** (কোনোটাই না), **entweder … oder** (হয় এটা নয় ওটা), **nicht nur … sondern auch** (শুধু এটা নয়, ওটাও), **zwar … aber** (যদিও … কিন্তু), **je … desto** (যত … তত)।',
      en: '**obwohl** (although) → subordinate clause, verb last.\n**trotzdem** (nevertheless), **deshalb/deswegen/darum** (therefore), **dann, danach, außerdem** → followed **directly by the verb**.\n\n**Two-part connectors:** **sowohl … als auch** (both), **weder … noch** (neither … nor), **entweder … oder** (either … or), **nicht nur … sondern auch**, **zwar … aber**, **je … desto** (the more … the more).',
    },
    table: { head: ['Konnektor', 'Wortstellung', 'Beispiel'], rows: [['obwohl', 'Verb am Ende', 'Obwohl es regnet, gehe ich joggen.'], ['trotzdem', 'Verb danach', 'Es regnet, trotzdem gehe ich joggen.'], ['deshalb', 'Verb danach', 'Ich bin krank, deshalb bleibe ich zu Hause.'], ['weder … noch', '–', 'Ich trinke weder Kaffee noch Tee.'], ['je … desto', 'je: Ende / desto: Verb danach', 'Je mehr ich übe, desto besser spreche ich.']] },
    examples: [
      ex('Obwohl die Wohnung teuer ist, mieten wir sie.', 'যদিও ফ্ল্যাটটা দামি, তবু আমরা ভাড়া নিচ্ছি।', 'Although the flat is expensive, we are renting it.'),
      ex('Sie spricht nicht nur Deutsch, sondern auch Französisch.', 'সে শুধু জার্মান নয়, ফরাসিও বলে।', 'She speaks not only German but also French.'),
      ex('Je früher du anfängst, desto schneller bist du fertig.', 'যত আগে শুরু করবে, তত তাড়াতাড়ি শেষ হবে।', 'The sooner you start, the sooner you finish.'),
    ],
    tip: { bn: 'Schreiben-এ বিভিন্ন Konnektor ব্যবহার করলে "Kohärenz"-এ বেশি নম্বর পাবে।', en: 'Using varied connectors scores higher for coherence in Schreiben.' },
    exercises: [
      q('___ er krank ist, geht er zur Arbeit.', ['Trotzdem', 'Obwohl', 'Deshalb'], 1, 'উপবাক্য, ক্রিয়া শেষে → obwohl।', 'Subordinate clause → obwohl.'),
      q('Ich habe viel gelernt, ___ habe ich die Prüfung bestanden.', ['deshalb', 'obwohl', 'weil'], 0, 'ফলাফল → deshalb + ক্রিয়া।', 'Result → deshalb + verb.'),
      q('Ich esse ___ Fleisch ___ Fisch. Ich bin Vegetarier.', ['entweder … oder', 'weder … noch', 'sowohl … als auch'], 1, 'কোনোটাই না → weder … noch।', 'Neither … nor.'),
      q('Je mehr ich lese, ___ verstehe ich.', ['desto mehr', 'umso viel', 'als mehr'], 0, 'je … desto।', 'je … desto.'),
      q('Es ist kalt, ___ gehen wir schwimmen.', ['obwohl', 'trotzdem', 'weil'], 1, 'বিপরীত ফল + ক্রিয়া সরাসরি → trotzdem।', 'Contrast + verb directly → trotzdem.'),
    ],
  },
  {
    id: 'b1-g-indirekt', de: 'Indirekte Fragen', title: { bn: 'পরোক্ষ প্রশ্ন: Können Sie mir sagen, …?', en: 'Indirect questions' },
    explain: {
      bn: 'ভদ্রভাবে প্রশ্ন করতে পরোক্ষ প্রশ্ন ব্যবহার হয়: **Können Sie mir sagen, wann der Zug abfährt?**\n\nW-প্রশ্ন হলে প্রশ্নশব্দ (wann, wo, wie viel…) উপবাক্য শুরু করে; হ্যাঁ/না প্রশ্ন হলে **ob**। দুটোতেই **ক্রিয়া শেষে**।\n\nশুরুর বাক্যাংশ: Können Sie mir sagen, … / Wissen Sie, … / Ich möchte wissen, … / Ich frage mich, …',
      en: 'Indirect questions are polite: **Können Sie mir sagen, wann der Zug abfährt?**\n\nW-questions keep the question word; yes/no questions use **ob**. In both the **verb goes last**.\n\nIntros: Können Sie mir sagen, … / Wissen Sie, … / Ich möchte wissen, … / Ich frage mich, …',
    },
    table: { head: ['Direkt', 'Indirekt'], rows: [['Wo ist die Post?', 'Wissen Sie, wo die Post ist?'], ['Wann beginnt der Kurs?', 'Können Sie mir sagen, wann der Kurs beginnt?'], ['Ist das Zimmer noch frei?', 'Ich möchte wissen, ob das Zimmer noch frei ist.'], ['Muss ich etwas mitbringen?', 'Können Sie mir sagen, ob ich etwas mitbringen muss?']] },
    examples: [
      ex('Könnten Sie mir sagen, wie viel die Miete kostet?', 'ভাড়া কত বলতে পারবেন?', 'Could you tell me how much the rent is?'),
      ex('Ich möchte wissen, ob ich den Termin verschieben kann.', 'আমি জানতে চাই অ্যাপয়েন্টমেন্টটা পেছানো যাবে কিনা।', 'I\'d like to know whether I can postpone the appointment.'),
    ],
    tip: { bn: 'formal ইমেইলে (Schreiben B1 Teil 3/telc Brief) পরোক্ষ প্রশ্ন খুব কাজে লাগে।', en: 'Indirect questions are perfect for formal emails in the exam.' },
    exercises: [
      q('Wissen Sie, wo der Bahnhof ___?', ['ist', 'ist er', 'sein'], 0, 'ক্রিয়া শেষে: ist।', 'Verb last: ist.'),
      q('Ich möchte wissen, ___ der Kurs noch Plätze hat.', ['wenn', 'ob', 'dass'], 1, 'হ্যাঁ/না প্রশ্ন → ob।', 'Yes/no → ob.'),
      q('Können Sie mir sagen, wann ___?', ['beginnt der Film', 'der Film beginnt', 'der Film beginnen'], 1, 'ক্রিয়া শেষে।', 'Verb at the end.'),
    ],
  },
  {
    id: 'b1-g-ndekl', de: 'n-Deklination & Adjektive ohne Artikel', title: { bn: 'n-Deklination ও আর্টিকেল ছাড়া বিশেষণ', en: 'Weak nouns & adjectives without article' },
    explain: {
      bn: '**n-Deklination:** কিছু মাস্কুলিন বিশেষ্য Nominativ ছাড়া সব জায়গায় **-n/-en** নেয়: der Kollege → den Kolleg**en**, dem Kolleg**en**। যেমন: **der Kunde, der Junge, der Nachbar, der Mensch, der Student, der Herr (Herrn), der Name (Namens)**।\n\n**আর্টিকেল ছাড়া বিশেষণ:** বিশেষণ নিজেই আর্টিকেলের ending নেয়: frisch**er** Kaffee (der), kalt**e** Milch (die), frisch**es** Brot (das), mit frisch**em** Obst (Dat.)।',
      en: '**Weak nouns:** some masculine nouns add **-n/-en** in every case except nominative: der Kollege → den Kolleg**en**. E.g. **der Kunde, der Junge, der Nachbar, der Mensch, der Student, der Herr (Herrn)**.\n\n**Adjectives without article:** the adjective takes the article ending itself: frisch**er** Kaffee, kalt**e** Milch, frisch**es** Brot, mit frisch**em** Obst.',
    },
    table: { head: ['Kasus', 'n-Deklination', 'ohne Artikel (mask.)'], rows: [['Nom.', 'der Kunde', 'guter Wein'], ['Akk.', 'den Kunden', 'guten Wein'], ['Dat.', 'dem Kunden', 'gutem Wein'], ['Gen.', 'des Kunden', 'guten Weines']] },
    examples: [
      ex('Ich habe meinen Nachbarn um Hilfe gebeten.', 'আমি প্রতিবেশীর কাছে সাহায্য চেয়েছি।', 'I asked my neighbour for help.'),
      ex('Sehr geehrter Herr Becker, …', 'সম্মানিত জনাব বেকার, …', 'Dear Mr Becker, …'),
      ex('Ich trinke gern heißen Tee mit frischer Milch.', 'আমি তাজা দুধ দিয়ে গরম চা খেতে ভালোবাসি।', 'I like hot tea with fresh milk.'),
    ],
    tip: { bn: 'চিঠিতে: "Sehr geehrter Herr …" কিন্তু "an Herrn …" (Akk./Dat.)।', en: 'In letters: "Sehr geehrter Herr …" but "an Herrn …".' },
    exercises: [
      q('Ich spreche mit dem ___.', ['Kunde', 'Kunden', 'Kundes'], 1, 'n-Deklination: Dativ → Kunden।', 'Weak noun dative → Kunden.'),
      q('Kennst du den ___ dort?', ['Junge', 'Jungen', 'Jung'], 1, 'Akk. → Jungen।', 'Accusative → Jungen.'),
      q('Ich esse gern ___ Brot.', ['frisches', 'frische', 'frischen'], 0, 'das Brot, আর্টিকেল ছাড়া → -es।', 'das Brot without article → -es.'),
      q('Mit ___ Grüßen', ['freundliche', 'freundlichen', 'freundlichem'], 1, 'Dativ বহুবচন → -en।', 'Dative plural → -en.'),
    ],
  },
];
