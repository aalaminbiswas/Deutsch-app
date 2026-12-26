// A2 grammar topics. Each: explanation (bn/en), table, examples, tip, exercises.
const q = (q, options, answer, bn, en) => ({ q, options, answer, explain: { bn, en } });
const ex = (de, bn, en) => ({ de, bn, en });

export default [
  {
    id: 'a2-g-perfekt', de: 'Das Perfekt', title: { bn: 'অতীত কাল: Perfekt', en: 'Past tense: Perfekt' },
    explain: {
      bn: 'কথ্য জার্মানে অতীতের কথা বলতে সবচেয়ে বেশি **Perfekt** ব্যবহার হয়। গঠন: **haben/sein** (বর্তমান রূপ, ২য় স্থানে) + বাক্যের শেষে **Partizip II**।\n\nচলাচল (gehen, fahren, fliegen, kommen) বা অবস্থার পরিবর্তন (aufstehen, einschlafen, sterben) বোঝালে **sein**, আর বাকি প্রায় সব ক্রিয়ায় **haben**। bleiben আর sein-ও sein নেয়।\n\nPartizip II: নিয়মিত ক্রিয়া **ge- … -t** (machen → gemacht), অনিয়মিত ক্রিয়া **ge- … -en** (sehen → gesehen)। আলাদা হওয়া উপসর্গে ge মাঝে বসে (einkaufen → eingekauft)।',
      en: 'In spoken German the **Perfekt** is the main past tense. Form: **haben/sein** (present tense, position 2) + **Partizip II** at the end.\n\nVerbs of movement (gehen, fahren, fliegen, kommen) or change of state (aufstehen, einschlafen, sterben) take **sein**; almost all others take **haben**. bleiben and sein also take sein.\n\nPartizip II: regular verbs **ge- … -t** (machen → gemacht), irregular verbs **ge- … -en** (sehen → gesehen). With separable prefixes, ge goes in the middle (einkaufen → eingekauft).',
    },
    table: { head: ['Infinitiv', 'Hilfsverb', 'Partizip II'], rows: [['machen', 'hat', 'gemacht'], ['arbeiten', 'hat', 'gearbeitet'], ['essen', 'hat', 'gegessen'], ['schreiben', 'hat', 'geschrieben'], ['fahren', 'ist', 'gefahren'], ['aufstehen', 'ist', 'aufgestanden'], ['einkaufen', 'hat', 'eingekauft'], ['besuchen', 'hat', 'besucht'], ['studieren', 'hat', 'studiert'], ['bleiben', 'ist', 'geblieben']] },
    examples: [
      ex('Ich habe gestern Pizza gegessen.', 'আমি গতকাল পিৎজা খেয়েছি।', 'I ate pizza yesterday.'),
      ex('Wir sind am Wochenende nach Berlin gefahren.', 'আমরা সপ্তাহান্তে বার্লিনে গিয়েছিলাম।', 'We went to Berlin at the weekend.'),
      ex('Hast du schon eingekauft?', 'তুমি কি এর মধ্যে বাজার করেছ?', 'Have you already done the shopping?'),
      ex('Sie hat in Köln Informatik studiert.', 'সে কোলোনে ইনফরমেটিক্স পড়েছে।', 'She studied computer science in Cologne.'),
    ],
    tip: { bn: '-ieren দিয়ে শেষ হওয়া ক্রিয়া আর be-, ver-, er-, ent- উপসর্গওয়ালা ক্রিয়ায় ge- লাগে না: studiert, besucht, verstanden।', en: 'Verbs ending in -ieren and verbs with be-, ver-, er-, ent- take no ge-: studiert, besucht, verstanden.' },
    exercises: [
      q('Ich ___ um 7 Uhr aufgestanden.', ['habe', 'bin', 'hat'], 1, 'aufstehen অবস্থার পরিবর্তন, তাই sein → bin।', 'aufstehen is a change of state, so sein → bin.'),
      q('Er hat das Buch ___.', ['gelest', 'gelesen', 'lesen'], 1, 'lesen অনিয়মিত: gelesen।', 'lesen is irregular: gelesen.'),
      q('Wir ___ den Film schon gesehen.', ['sind', 'haben', 'hat'], 1, 'sehen চলাচল নয়, তাই haben।', 'sehen is not movement, so haben.'),
      q('Hast du deine Oma ___?', ['gebesucht', 'besucht', 'besuchen'], 1, 'be- উপসর্গে ge- লাগে না।', 'No ge- with the prefix be-.'),
      q('Sie ___ zwei Wochen in Spanien geblieben.', ['hat', 'ist', 'haben'], 1, 'bleiben সবসময় sein নেয়।', 'bleiben always takes sein.'),
      q('Wann hast du ___?', ['eingekauft', 'geeinkauft', 'einkaufte'], 0, 'আলাদা উপসর্গ: ein + ge + kauft।', 'Separable prefix: ein + ge + kauft.'),
    ],
  },
  {
    id: 'a2-g-praeteritum', de: 'Präteritum: sein, haben, Modalverben', title: { bn: 'Präteritum: war, hatte, konnte…', en: 'Simple past of sein, haben, modals' },
    explain: {
      bn: 'কথা বলার সময়ও **sein**, **haben** আর **Modalverben**-এর অতীত সাধারণত **Präteritum** দিয়ে বলা হয়, Perfekt দিয়ে নয়।\n\n"Ich habe Zeit gehabt" এর চেয়ে "Ich **hatte** Zeit" বেশি স্বাভাবিক। Modalverb-এর Präteritum-এ উমলাউট চলে যায়: können → konnte, müssen → musste।\n\nich আর er/sie/es-এর রূপ একই হয়: ich war, er war।',
      en: 'Even in speech, the past of **sein**, **haben** and the **modal verbs** is normally expressed with the **Präteritum**, not the Perfekt.\n\n"Ich **hatte** Zeit" is more natural than "Ich habe Zeit gehabt". Modals lose their umlaut: können → konnte, müssen → musste.\n\nThe ich and er/sie/es forms are identical: ich war, er war.',
    },
    table: { head: ['', 'sein', 'haben', 'können', 'müssen', 'wollen'], rows: [['ich', 'war', 'hatte', 'konnte', 'musste', 'wollte'], ['du', 'warst', 'hattest', 'konntest', 'musstest', 'wolltest'], ['er/sie/es', 'war', 'hatte', 'konnte', 'musste', 'wollte'], ['wir', 'waren', 'hatten', 'konnten', 'mussten', 'wollten'], ['ihr', 'wart', 'hattet', 'konntet', 'musstet', 'wolltet'], ['sie/Sie', 'waren', 'hatten', 'konnten', 'mussten', 'wollten']] },
    examples: [
      ex('Gestern war ich krank.', 'গতকাল আমি অসুস্থ ছিলাম।', 'Yesterday I was ill.'),
      ex('Wir hatten keine Zeit.', 'আমাদের সময় ছিল না।', 'We had no time.'),
      ex('Ich musste lange warten.', 'আমাকে অনেকক্ষণ অপেক্ষা করতে হয়েছিল।', 'I had to wait a long time.'),
      ex('Als Kind konnte er gut schwimmen.', 'ছোটবেলায় সে ভালো সাঁতার কাটতে পারত।', 'As a child he could swim well.'),
    ],
    tip: { bn: 'dürfen → durfte, sollen → sollte, mögen → mochte।', en: 'dürfen → durfte, sollen → sollte, mögen → mochte.' },
    exercises: [
      q('Letzte Woche ___ ich in Hamburg.', ['bin', 'war', 'warst'], 1, 'ich + sein Präteritum = war।', 'ich + sein in Präteritum = war.'),
      q('___ du gestern Zeit?', ['Hattest', 'Hatte', 'Hast gehabt'], 0, 'du + haben = hattest।', 'du + haben = hattest.'),
      q('Letzten Sonntag ___ wir arbeiten.', ['mussten', 'müssten', 'musste'], 0, 'wir + müssen = mussten (উমলাউট ছাড়া)।', 'wir + müssen = mussten (no umlaut).'),
      q('Das Wetter ___ schön.', ['waren', 'war', 'wart'], 1, 'das Wetter = es → war।', 'das Wetter = es → war.'),
      q('Gestern ___ ihr nicht kommen.', ['konntet', 'konnten', 'könnt'], 0, 'ihr + können Präteritum = konntet।', 'ihr + können past = konntet.'),
    ],
  },
  {
    id: 'a2-g-modal', de: 'Modalverben', title: { bn: 'Modal ক্রিয়া: können, müssen, dürfen…', en: 'Modal verbs' },
    explain: {
      bn: 'Modalverb মূল ক্রিয়ার সাথে "পারা, হবে, চাওয়া, অনুমতি" ইত্যাদি অর্থ যোগ করে। **Modalverb ২য় স্থানে**, আর **মূল ক্রিয়া Infinitiv হয়ে বাক্যের শেষে** যায়।\n\n**können** পারা · **müssen** করতেই হবে · **dürfen** অনুমতি আছে · **sollen** কেউ বলেছে করতে · **wollen** চাওয়া (দৃঢ়ভাবে) · **möchten** চাই (ভদ্রভাবে)।\n\nich আর er/sie/es-এ কোনো -e বা -t লাগে না: ich kann, er kann।',
      en: 'Modal verbs add meanings like ability, necessity, wish or permission. **The modal is in position 2**, and **the main verb goes to the end in the infinitive**.\n\n**können** can · **müssen** must · **dürfen** may/allowed · **sollen** should (someone says so) · **wollen** want · **möchten** would like (polite).\n\nich and er/sie/es have no ending: ich kann, er kann.',
    },
    table: { head: ['', 'können', 'müssen', 'dürfen', 'sollen', 'wollen', 'möchten'], rows: [['ich', 'kann', 'muss', 'darf', 'soll', 'will', 'möchte'], ['du', 'kannst', 'musst', 'darfst', 'sollst', 'willst', 'möchtest'], ['er/sie/es', 'kann', 'muss', 'darf', 'soll', 'will', 'möchte'], ['wir', 'können', 'müssen', 'dürfen', 'sollen', 'wollen', 'möchten'], ['ihr', 'könnt', 'müsst', 'dürft', 'sollt', 'wollt', 'möchtet'], ['sie/Sie', 'können', 'müssen', 'dürfen', 'sollen', 'wollen', 'möchten']] },
    examples: [
      ex('Ich kann heute nicht kommen.', 'আমি আজ আসতে পারব না।', 'I can\'t come today.'),
      ex('Hier darf man nicht rauchen.', 'এখানে ধূমপান নিষেধ।', 'Smoking is not allowed here.'),
      ex('Der Arzt sagt, ich soll mehr schlafen.', 'ডাক্তার বলেছেন আমার আরও ঘুমানো উচিত।', 'The doctor says I should sleep more.'),
      ex('Möchten Sie einen Kaffee trinken?', 'আপনি কি এক কাপ কফি খাবেন?', 'Would you like a coffee?'),
    ],
    tip: { bn: '"nicht müssen" মানে "দরকার নেই", নিষেধ নয়! নিষেধ বোঝাতে "nicht dürfen"।', en: '"nicht müssen" means "don\'t have to", not "must not". For prohibition use "nicht dürfen".' },
    exercises: [
      q('Du ___ hier nicht parken. Das ist verboten.', ['musst', 'darfst', 'möchtest'], 1, 'নিষেধ = nicht dürfen।', 'Prohibition = nicht dürfen.'),
      q('Ich ___ gut Deutsch sprechen.', ['kann', 'kannst', 'können'], 0, 'ich kann (কোনো ending নেই)।', 'ich kann (no ending).'),
      q('Schlaf ruhig lange! Du ___ morgen nicht arbeiten.', ['darfst', 'musst', 'sollst'], 1, 'nicht müssen = দরকার নেই।', 'nicht müssen = don\'t have to.'),
      q('Er will ein neues Auto ___.', ['kauft', 'kaufen', 'gekauft'], 1, 'মূল ক্রিয়া Infinitiv হয়ে শেষে।', 'Main verb in the infinitive at the end.'),
      q('___ ihr mitkommen?', ['Wollt', 'Willst', 'Wollen'], 0, 'ihr + wollen = wollt।', 'ihr + wollen = wollt.'),
    ],
  },
  {
    id: 'a2-g-dativ', de: 'Der Dativ', title: { bn: 'Dativ: কাকে / কার জন্য', en: 'The dative case' },
    explain: {
      bn: '**Dativ** সাধারণত সেই ব্যক্তিকে দেখায় যে কিছু পায় বা যার উপকার হয় (প্রশ্ন: **Wem?**)। যেমন: Ich gebe **dem Mann** das Buch।\n\nকিছু ক্রিয়া সবসময় Dativ নেয়: **helfen, danken, gefallen, gehören, gratulieren, antworten, schmecken, passen**।\n\nকিছু প্রিপোজিশনের পরে সবসময় Dativ: **aus, bei, mit, nach, seit, von, zu, gegenüber**।\n\nবহুবচনে Dativ-এ বিশেষ্যের শেষে **-n** যোগ হয়: mit den Kinder**n**।',
      en: 'The **dative** usually marks the person who receives something or benefits (question: **Wem?**). E.g.: Ich gebe **dem Mann** das Buch.\n\nSome verbs always take the dative: **helfen, danken, gefallen, gehören, gratulieren, antworten, schmecken, passen**.\n\nSome prepositions always take the dative: **aus, bei, mit, nach, seit, von, zu, gegenüber**.\n\nIn the dative plural the noun adds **-n**: mit den Kinder**n**.',
    },
    table: { head: ['', 'maskulin', 'feminin', 'neutral', 'Plural'], rows: [['Nominativ', 'der / ein', 'die / eine', 'das / ein', 'die / –'], ['Akkusativ', 'den / einen', 'die / eine', 'das / ein', 'die / –'], ['Dativ', 'dem / einem', 'der / einer', 'dem / einem', 'den / – (+n)'], ['Pronomen (Dat.)', 'mir, dir, ihm', 'ihr', 'ihm', 'uns, euch, ihnen, Ihnen']] },
    examples: [
      ex('Ich helfe meiner Mutter.', 'আমি আমার মাকে সাহায্য করি।', 'I help my mother.'),
      ex('Das Kleid gefällt mir.', 'জামাটা আমার পছন্দ হয়েছে।', 'I like the dress.'),
      ex('Ich fahre mit dem Bus zur Arbeit.', 'আমি বাসে করে কাজে যাই।', 'I take the bus to work.'),
      ex('Seit einem Jahr wohne ich in Bonn.', 'এক বছর ধরে আমি বনে থাকি।', 'I have lived in Bonn for a year.'),
    ],
    tip: { bn: 'zu + dem = zum, zu + der = zur, bei + dem = beim, von + dem = vom।', en: 'zu + dem = zum, zu + der = zur, bei + dem = beim, von + dem = vom.' },
    exercises: [
      q('Ich gehe heute ___ Arzt.', ['zum', 'zur', 'zu den'], 0, 'der Arzt → zu + dem = zum।', 'der Arzt → zu + dem = zum.'),
      q('Kannst du ___ helfen?', ['mich', 'mir', 'ich'], 1, 'helfen Dativ নেয় → mir।', 'helfen takes the dative → mir.'),
      q('Das Auto gehört ___ Frau.', ['die', 'der', 'den'], 1, 'gehören + Dativ, feminin → der।', 'gehören + dative, feminine → der.'),
      q('Wir spielen mit ___ Kindern.', ['die', 'den', 'dem'], 1, 'Plural Dativ → den + -n।', 'Dative plural → den + -n.'),
      q('Wie gefällt ___ die Stadt? (Sie)', ['Sie', 'Ihnen', 'Ihr'], 1, 'Sie-এর Dativ = Ihnen।', 'Dative of Sie = Ihnen.'),
      q('Er kommt ___ der Türkei.', ['aus', 'von', 'nach'], 0, 'দেশ থেকে আসা = aus।', 'Coming from a country = aus.'),
    ],
  },
  {
    id: 'a2-g-wechsel', de: 'Wechselpräpositionen', title: { bn: 'Wo? না Wohin? (Dativ/Akkusativ)', en: 'Two-way prepositions' },
    explain: {
      bn: 'নয়টি প্রিপোজিশন কখনো Dativ, কখনো Akkusativ নেয়: **an, auf, hinter, in, neben, über, unter, vor, zwischen**।\n\n**Wo?** (অবস্থান, নড়াচড়া নেই) → **Dativ**: Das Buch liegt auf **dem** Tisch।\n**Wohin?** (দিক বা গতি) → **Akkusativ**: Ich lege das Buch auf **den** Tisch।\n\nজোড়া ক্রিয়া মনে রাখো: **liegen/legen, stehen/stellen, sitzen/setzen, hängen/hängen**। প্রথমটা Wo (Dativ), দ্বিতীয়টা Wohin (Akkusativ)।',
      en: 'Nine prepositions take either the dative or the accusative: **an, auf, hinter, in, neben, über, unter, vor, zwischen**.\n\n**Wo?** (location, no movement) → **dative**: Das Buch liegt auf **dem** Tisch.\n**Wohin?** (direction/movement) → **accusative**: Ich lege das Buch auf **den** Tisch.\n\nVerb pairs: **liegen/legen, stehen/stellen, sitzen/setzen, hängen/hängen**. The first is Wo (dative), the second Wohin (accusative).',
    },
    table: { head: ['Frage', 'Kasus', 'Beispiel'], rows: [['Wo?', 'Dativ', 'Ich bin im (in dem) Kino.'], ['Wohin?', 'Akkusativ', 'Ich gehe ins (in das) Kino.'], ['Wo?', 'Dativ', 'Das Bild hängt an der Wand.'], ['Wohin?', 'Akkusativ', 'Ich hänge das Bild an die Wand.']] },
    examples: [
      ex('Die Katze schläft unter dem Bett.', 'বিড়ালটা খাটের নিচে ঘুমাচ্ছে।', 'The cat is sleeping under the bed.'),
      ex('Ich stelle die Flasche in den Kühlschrank.', 'আমি বোতলটা ফ্রিজে রাখছি।', 'I put the bottle in the fridge.'),
      ex('Wir sitzen im Garten.', 'আমরা বাগানে বসে আছি।', 'We are sitting in the garden.'),
      ex('Setz dich neben mich!', 'আমার পাশে বসো!', 'Sit next to me!'),
    ],
    tip: { bn: 'in + dem = im, in + das = ins, an + dem = am, an + das = ans।', en: 'in + dem = im, in + das = ins, an + dem = am, an + das = ans.' },
    exercises: [
      q('Ich gehe heute Abend ___ Kino.', ['im', 'ins', 'in der'], 1, 'Wohin? → Akkusativ: in das = ins।', 'Wohin? → accusative: in das = ins.'),
      q('Das Handy liegt auf ___ Tisch.', ['den', 'dem', 'der'], 1, 'liegen = Wo? → Dativ: dem।', 'liegen = Wo? → dative: dem.'),
      q('Ich hänge die Lampe über ___ Tisch.', ['den', 'dem', 'des'], 0, 'hängen (কেউ ঝোলাচ্ছে) = Wohin? → den।', 'hängen (action) = Wohin? → den.'),
      q('Er ___ das Glas auf den Tisch.', ['steht', 'stellt', 'liegt'], 1, 'গতি/কাজ → stellen।', 'Action/movement → stellen.'),
      q('Wir wohnen ___ Stadtzentrum.', ['ins', 'im', 'in den'], 1, 'Wo? → in dem = im।', 'Wo? → in dem = im.'),
    ],
  },
  {
    id: 'a2-g-nebensatz', de: 'Nebensätze: weil, dass, wenn', title: { bn: 'উপবাক্য: weil, dass, wenn', en: 'Subordinate clauses' },
    explain: {
      bn: '**weil** (কারণ), **dass** (যে), **wenn** (যদি / যখন) দিয়ে উপবাক্য শুরু হলে **ক্রিয়া একদম শেষে** চলে যায়।\n\nIch lerne Deutsch, **weil** ich in Deutschland **arbeite**।\n\nউপবাক্য যদি আগে আসে, তাহলে মূল বাক্য ক্রিয়া দিয়ে শুরু হয়: **Wenn** ich Zeit **habe**, **komme** ich।\n\n**denn**-ও কারণ বোঝায়, কিন্তু এর পরে সাধারণ ক্রম থাকে: …, denn ich **arbeite** in Deutschland।',
      en: 'When a clause starts with **weil** (because), **dass** (that), **wenn** (if/when), **the verb goes to the very end**.\n\nIch lerne Deutsch, **weil** ich in Deutschland **arbeite**.\n\nIf the subordinate clause comes first, the main clause starts with the verb: **Wenn** ich Zeit **habe**, **komme** ich.\n\n**denn** also means because, but keeps normal word order: …, denn ich **arbeite** in Deutschland.',
    },
    table: { head: ['Konnektor', 'Bedeutung', 'Verbposition'], rows: [['weil', 'because', 'Ende'], ['dass', 'that', 'Ende'], ['wenn', 'if / whenever', 'Ende'], ['ob', 'whether', 'Ende'], ['denn', 'because', 'Position 2'], ['deshalb', 'therefore', 'direkt danach']] },
    examples: [
      ex('Ich bleibe zu Hause, weil ich krank bin.', 'আমি বাসায় থাকছি, কারণ আমি অসুস্থ।', 'I am staying home because I am ill.'),
      ex('Ich glaube, dass er heute kommt.', 'আমার মনে হয় সে আজ আসবে।', 'I think that he is coming today.'),
      ex('Wenn es regnet, nehme ich den Bus.', 'বৃষ্টি হলে আমি বাসে যাই।', 'When it rains, I take the bus.'),
      ex('Weißt du, ob der Laden heute offen ist?', 'জানো কি দোকানটা আজ খোলা কিনা?', 'Do you know whether the shop is open today?'),
    ],
    tip: { bn: 'Modalverb বা Perfekt থাকলে কনজুগেট করা ক্রিয়াটাই একদম শেষে: …, weil ich arbeiten **muss** / …, weil ich krank gewesen **bin**।', en: 'With a modal or Perfekt, the conjugated verb is last: …, weil ich arbeiten **muss** / …, weil ich krank gewesen **bin**.' },
    exercises: [
      q('Ich komme nicht, weil ich keine Zeit ___.', ['habe', 'hatte haben', 'haben'], 0, 'weil → ক্রিয়া শেষে: habe।', 'weil → verb at the end: habe.'),
      q('Er sagt, ___ er müde ist.', ['weil', 'dass', 'denn'], 1, '"বলে যে" = dass।', '"says that" = dass.'),
      q('___ ich Zeit habe, besuche ich dich.', ['Wenn', 'Denn', 'Dass'], 0, 'শর্ত = wenn।', 'Condition = wenn.'),
      q('Ich lerne viel, denn ich ___ die Prüfung bestehen.', ['will', 'wollen', 'will bestehen'], 0, 'denn-এর পরে সাধারণ ক্রম: ক্রিয়া ২য় স্থানে।', 'After denn: normal order, verb in position 2.'),
      q('Wenn das Wetter schön ist, ___ wir ins Schwimmbad.', ['wir gehen', 'gehen', 'gehen wir'], 1, 'উপবাক্যের পরে মূল বাক্য ক্রিয়া দিয়ে শুরু: gehen wir।', 'After the clause the main clause starts with the verb.'),
    ],
  },
  {
    id: 'a2-g-komparativ', de: 'Komparativ und Superlativ', title: { bn: 'তুলনা: größer, am größten', en: 'Comparative and superlative' },
    explain: {
      bn: '**Komparativ**: বিশেষণ + **-er** (schnell → schneller)। তুলনায় **als**: Berlin ist größer **als** Bonn।\n\n**Superlativ**: **am** + বিশেষণ + **-sten** (am schnellsten)।\n\nসমান হলে: **so … wie**: Er ist so alt wie ich।\n\nছোট এক-সিলেবলের অনেক শব্দে উমলাউট হয়: alt → älter, jung → jünger, groß → größer।',
      en: '**Comparative**: adjective + **-er** (schnell → schneller). Use **als**: Berlin ist größer **als** Bonn.\n\n**Superlative**: **am** + adjective + **-sten** (am schnellsten).\n\nEquality: **so … wie**: Er ist so alt wie ich.\n\nMany short words take an umlaut: alt → älter, jung → jünger, groß → größer.',
    },
    table: { head: ['Positiv', 'Komparativ', 'Superlativ'], rows: [['klein', 'kleiner', 'am kleinsten'], ['alt', 'älter', 'am ältesten'], ['groß', 'größer', 'am größten'], ['gut', 'besser', 'am besten'], ['viel', 'mehr', 'am meisten'], ['gern', 'lieber', 'am liebsten'], ['hoch', 'höher', 'am höchsten']] },
    examples: [
      ex('Der Zug ist schneller als der Bus.', 'ট্রেন বাসের চেয়ে দ্রুত।', 'The train is faster than the bus.'),
      ex('Ich trinke lieber Tee als Kaffee.', 'আমি কফির চেয়ে চা বেশি পছন্দ করি।', 'I prefer tea to coffee.'),
      ex('Am liebsten esse ich Reis mit Fisch.', 'সবচেয়ে বেশি পছন্দ মাছ-ভাত।', 'Most of all I like rice with fish.'),
      ex('Meine Schwester ist so groß wie ich.', 'আমার বোন আমার মতোই লম্বা।', 'My sister is as tall as me.'),
    ],
    tip: { bn: 'অনিয়মিত তিনটা আগে মুখস্থ করো: gut–besser–am besten, viel–mehr–am meisten, gern–lieber–am liebsten।', en: 'Learn the three irregular ones first: gut–besser–am besten, viel–mehr–am meisten, gern–lieber–am liebsten.' },
    exercises: [
      q('Mein Bruder ist ___ als ich.', ['alter', 'älter', 'am ältesten'], 1, 'alt → älter (উমলাউট)।', 'alt → älter (umlaut).'),
      q('Dieses Handy ist teurer ___ das andere.', ['wie', 'als', 'dann'], 1, 'Komparativ + als।', 'Comparative + als.'),
      q('Ich spiele ___ Fußball.', ['am liebsten', 'am gernsten', 'gerner'], 0, 'gern → am liebsten।', 'gern → am liebsten.'),
      q('Das Wetter ist heute ___ als gestern.', ['gut', 'guter', 'besser'], 2, 'gut → besser।', 'gut → besser.'),
      q('Anna ist so alt ___ Tom.', ['als', 'wie', 'so'], 1, 'সমান হলে so … wie।', 'Equality: so … wie.'),
    ],
  },
  {
    id: 'a2-g-reflexiv', de: 'Reflexive Verben', title: { bn: 'নিজের দিকে ফেরা ক্রিয়া: sich freuen', en: 'Reflexive verbs' },
    explain: {
      bn: 'কিছু ক্রিয়ার সাথে **sich** (নিজেকে) লাগে: **sich freuen, sich waschen, sich anziehen, sich treffen, sich interessieren für, sich ärgern**।\n\nsich পুরুষ অনুযায়ী বদলায়: ich **mich**, du **dich**, er/sie/es **sich**, wir **uns**, ihr **euch**, sie/Sie **sich**।\n\n**sich freuen auf** = সামনের কিছুর জন্য আনন্দ (অপেক্ষা), **sich freuen über** = যা ঘটেছে তাতে আনন্দ।',
      en: 'Some verbs need **sich** (oneself): **sich freuen, sich waschen, sich anziehen, sich treffen, sich interessieren für, sich ärgern**.\n\nThe pronoun changes: ich **mich**, du **dich**, er/sie/es **sich**, wir **uns**, ihr **euch**, sie/Sie **sich**.\n\n**sich freuen auf** = look forward to; **sich freuen über** = be happy about (something that happened).',
    },
    table: { head: ['Person', 'sich freuen'], rows: [['ich', 'freue mich'], ['du', 'freust dich'], ['er/sie/es', 'freut sich'], ['wir', 'freuen uns'], ['ihr', 'freut euch'], ['sie/Sie', 'freuen sich']] },
    examples: [
      ex('Ich freue mich auf das Wochenende.', 'আমি সপ্তাহান্তের অপেক্ষায় আছি।', 'I am looking forward to the weekend.'),
      ex('Wir treffen uns um acht vor dem Kino.', 'আমরা আটটায় সিনেমা হলের সামনে দেখা করব।', 'We meet at eight in front of the cinema.'),
      ex('Interessierst du dich für Fußball?', 'তোমার কি ফুটবলে আগ্রহ আছে?', 'Are you interested in football?'),
      ex('Er zieht sich schnell an.', 'সে তাড়াতাড়ি জামা পরে নেয়।', 'He gets dressed quickly.'),
    ],
    tip: { bn: 'শরীরের অংশ থাকলে Dativ: Ich wasche **mir** die Hände।', en: 'With a body part use the dative: Ich wasche **mir** die Hände.' },
    exercises: [
      q('Ich freue ___ auf den Urlaub.', ['mich', 'mir', 'sich'], 0, 'ich → mich।', 'ich → mich.'),
      q('Wir treffen ___ morgen.', ['sich', 'uns', 'euch'], 1, 'wir → uns।', 'wir → uns.'),
      q('Interessiert ihr ___ für Musik?', ['euch', 'sich', 'uns'], 0, 'ihr → euch।', 'ihr → euch.'),
      q('Sie freut sich ___ das Geschenk. (Sie hat es schon bekommen.)', ['auf', 'über', 'für'], 1, 'পেয়ে গেছে → über।', 'Already received → über.'),
      q('Du musst ___ beeilen!', ['dich', 'dir', 'sich'], 0, 'du → dich।', 'du → dich.'),
    ],
  },
  {
    id: 'a2-g-adjektiv', de: 'Adjektivdeklination', title: { bn: 'বিশেষণের শেষাংশ: der gute / ein guter', en: 'Adjective endings' },
    explain: {
      bn: 'বিশেষ্যের আগে বিশেষণ বসলে শেষে ending লাগে।\n\n**নির্দিষ্ট আর্টিকেল (der/die/das)-এর পরে**: প্রায় সব জায়গায় **-e** বা **-en**। Nominativ একবচনে আর feminin/neutral Akkusativ-এ **-e**, বাকি সব **-en**।\n\n**অনির্দিষ্ট আর্টিকেল (ein/kein/mein)-এর পরে**: আর্টিকেল যদি লিঙ্গ না দেখায়, বিশেষণটা দেখায়: ein gut**er** Mann (der), ein gut**es** Kind (das), eine gut**e** Frau (die)।\n\nবিশেষণ ক্রিয়ার পরে বসলে কোনো ending নেই: Der Mann ist **gut**।',
      en: 'An adjective before a noun needs an ending.\n\n**After the definite article (der/die/das)**: almost always **-e** or **-en**. Nominative singular and feminine/neuter accusative take **-e**; everything else **-en**.\n\n**After the indefinite article (ein/kein/mein)**: when the article doesn\'t show the gender, the adjective does: ein gut**er** Mann (der), ein gut**es** Kind (das), eine gut**e** Frau (die).\n\nAfter a verb there is no ending: Der Mann ist **gut**.',
    },
    table: { head: ['', 'maskulin', 'feminin', 'neutral', 'Plural'], rows: [['Nom.', 'der neue Tisch / ein neuer Tisch', 'die neue Lampe / eine neue Lampe', 'das neue Bett / ein neues Bett', 'die neuen Stühle / keine neuen Stühle'], ['Akk.', 'den neuen Tisch / einen neuen Tisch', 'die neue Lampe / eine neue Lampe', 'das neue Bett / ein neues Bett', 'die neuen Stühle'], ['Dat.', 'dem neuen Tisch / einem neuen Tisch', 'der neuen Lampe / einer neuen Lampe', 'dem neuen Bett / einem neuen Bett', 'den neuen Stühlen']] },
    examples: [
      ex('Ich habe eine kleine Wohnung.', 'আমার একটা ছোট ফ্ল্যাট আছে।', 'I have a small flat.'),
      ex('Der rote Pullover ist sehr schön.', 'লাল সোয়েটারটা খুব সুন্দর।', 'The red jumper is very nice.'),
      ex('Er kauft einen neuen Computer.', 'সে একটা নতুন কম্পিউটার কিনছে।', 'He is buying a new computer.'),
      ex('Wir wohnen in einem alten Haus.', 'আমরা একটা পুরোনো বাড়িতে থাকি।', 'We live in an old house.'),
    ],
    tip: { bn: 'Dativ আর বহুবচনে (আর্টিকেল থাকলে) সবসময় -en। এটা মনে রাখলে অর্ধেক কাজ শেষ!', en: 'In the dative and plural (with an article) it\'s always -en. Remember that and half the work is done!' },
    exercises: [
      q('Das ist ein ___ Auto.', ['schnelle', 'schnelles', 'schnellen'], 1, 'ein + das → -es।', 'ein + das → -es.'),
      q('Ich suche den ___ Schlüssel.', ['kleine', 'kleinen', 'kleiner'], 1, 'Akkusativ maskulin → -en।', 'Accusative masculine → -en.'),
      q('Sie trägt eine ___ Jacke.', ['warme', 'warmen', 'warmer'], 0, 'eine + feminin Akk. → -e।', 'eine + feminine acc. → -e.'),
      q('Mit dem ___ Fahrrad fahre ich zur Uni.', ['alte', 'alten', 'altes'], 1, 'Dativ → -en।', 'Dative → -en.'),
      q('Das ist ein ___ Lehrer.', ['guter', 'gute', 'guten'], 0, 'ein + der (Nom.) → -er।', 'ein + der (nom.) → -er.'),
    ],
  },
  {
    id: 'a2-g-konj2', de: 'Höfliche Bitten: würde, könnte, hätte gern', title: { bn: 'ভদ্রভাবে অনুরোধ: Konjunktiv II', en: 'Polite requests' },
    explain: {
      bn: 'ভদ্রভাবে কিছু চাইতে বা অনুরোধ করতে **Konjunktiv II** ব্যবহার হয়।\n\n**Könnten Sie** mir helfen? (আপনি কি আমাকে সাহায্য করতে পারবেন?)\n**Ich hätte gern** ein Brötchen. (আমি একটা রুটি নিতে চাই।)\n**Würden Sie** bitte das Fenster schließen?\n\nইচ্ছা বা স্বপ্ন বলতেও: Ich **würde** gern nach Japan **reisen**। **Wenn** ich Zeit **hätte**, …',
      en: 'Use **Konjunktiv II** for polite requests and wishes.\n\n**Könnten Sie** mir helfen? (Could you help me?)\n**Ich hätte gern** ein Brötchen. (I\'d like a bread roll.)\n**Würden Sie** bitte das Fenster schließen?\n\nAlso for wishes: Ich **würde** gern nach Japan **reisen**. **Wenn** ich Zeit **hätte**, …',
    },
    table: { head: ['', 'werden → würde', 'haben → hätte', 'können → könnte', 'sein → wäre'], rows: [['ich', 'würde', 'hätte', 'könnte', 'wäre'], ['du', 'würdest', 'hättest', 'könntest', 'wärst'], ['er/sie/es', 'würde', 'hätte', 'könnte', 'wäre'], ['wir', 'würden', 'hätten', 'könnten', 'wären'], ['Sie', 'würden', 'hätten', 'könnten', 'wären']] },
    examples: [
      ex('Könnten Sie das bitte wiederholen?', 'আপনি কি দয়া করে আবার বলতে পারবেন?', 'Could you repeat that, please?'),
      ex('Ich hätte gern einen Termin.', 'আমি একটা অ্যাপয়েন্টমেন্ট চাই।', 'I would like an appointment.'),
      ex('Ich würde gern am Wochenende wandern.', 'সপ্তাহান্তে আমি হাইকিং করতে চাই।', 'I would like to go hiking at the weekend.'),
      ex('Das wäre toll!', 'সেটা দারুণ হবে!', 'That would be great!'),
    ],
    tip: { bn: 'পরীক্ষার Sprechen অংশে অনুরোধ করতে "Könnten Sie …?" আর "Ich hätte gern …" খুব কাজে লাগে।', en: 'In the speaking exam "Könnten Sie …?" and "Ich hätte gern …" are very useful.' },
    exercises: [
      q('___ Sie mir bitte das Salz geben? (sehr höflich)', ['Können', 'Könnten', 'Konnten'], 1, 'ভদ্র অনুরোধ → Könnten।', 'Polite request → Könnten.'),
      q('Ich ___ gern einen Kaffee.', ['hätte', 'hatte', 'habe gern'], 0, 'hätte gern = চাই (ভদ্রভাবে)।', 'hätte gern = I\'d like.'),
      q('Wir ___ gern mehr reisen.', ['würden', 'werden', 'wurden'], 0, 'ইচ্ছা → würden + Infinitiv।', 'Wish → würden + infinitive.'),
      q('Kommst du morgen mit? Das ___ schön!', ['wäre', 'war', 'würde'], 0, 'sein → wäre।', 'sein → wäre.'),
      q('Wenn ich reich ___, würde ich ein Haus kaufen.', ['bin', 'wäre', 'war'], 1, 'অবাস্তব শর্ত → wäre।', 'Unreal condition → wäre.'),
    ],
  },
  {
    id: 'a2-g-trennbar', de: 'Trennbare Verben', title: { bn: 'আলাদা হওয়া ক্রিয়া: aufstehen', en: 'Separable verbs' },
    explain: {
      bn: 'কিছু ক্রিয়ার সামনের অংশ (উপসর্গ) বাক্যে আলাদা হয়ে **শেষে** চলে যায়: **an**rufen → Ich rufe dich **an**।\n\nসাধারণ আলাদা উপসর্গ: **ab, an, auf, aus, ein, mit, nach, vor, zu, zurück, fern, weg**।\n\n**be-, ver-, er-, ent-, ge-, zer-** কখনো আলাদা হয় না: verstehen → Ich verstehe।\n\nModalverb বা উপবাক্যে আবার একসাথে থাকে: Ich muss früh **aufstehen**। …, weil ich früh **aufstehe**।',
      en: 'With some verbs the prefix separates and goes to the **end**: **an**rufen → Ich rufe dich **an**.\n\nCommon separable prefixes: **ab, an, auf, aus, ein, mit, nach, vor, zu, zurück, fern, weg**.\n\n**be-, ver-, er-, ent-, ge-, zer-** never separate: verstehen → Ich verstehe.\n\nWith a modal or in a subordinate clause they stay together: Ich muss früh **aufstehen**. …, weil ich früh **aufstehe**.',
    },
    table: { head: ['Infinitiv', 'Präsens', 'Perfekt'], rows: [['aufstehen', 'Ich stehe um 6 auf.', 'Ich bin um 6 aufgestanden.'], ['einkaufen', 'Er kauft im Supermarkt ein.', 'Er hat eingekauft.'], ['anrufen', 'Sie ruft ihre Mutter an.', 'Sie hat angerufen.'], ['fernsehen', 'Wir sehen abends fern.', 'Wir haben ferngesehen.'], ['mitkommen', 'Kommst du mit?', 'Bist du mitgekommen?']] },
    examples: [
      ex('Der Zug fährt um 9 Uhr ab.', 'ট্রেন ৯টায় ছাড়ে।', 'The train leaves at 9.'),
      ex('Mach bitte das Licht aus!', 'দয়া করে লাইটটা বন্ধ করো!', 'Please switch off the light!'),
      ex('Ich lade dich zu meiner Party ein.', 'আমি তোমাকে আমার পার্টিতে দাওয়াত দিচ্ছি।', 'I invite you to my party.'),
    ],
    tip: { bn: 'উচ্চারণে আলাদা উপসর্গে জোর পড়ে: ÁNrufen, কিন্তু verSTEhen।', en: 'Separable prefixes are stressed: ÁNrufen, but verSTEhen.' },
    exercises: [
      q('Ich ___ dich morgen ___.', ['rufe … an', 'anrufe … –', 'rufe an … –'], 0, 'উপসর্গ শেষে যায়।', 'The prefix goes to the end.'),
      q('Wann ___ du heute ___?', ['stehst … auf', 'aufstehst … –', 'stehst … ab'], 0, 'aufstehen → stehst … auf।', 'aufstehen → stehst … auf.'),
      q('Ich muss heute noch ___.', ['kaufe ein', 'einkaufen', 'ein kaufen'], 1, 'Modalverb থাকলে একসাথে Infinitiv।', 'With a modal: infinitive, together.'),
      q('Ich ___ die Frage nicht.', ['stehe … ver', 'verstehe', 'verstehe … –'], 1, 'ver- আলাদা হয় না।', 'ver- never separates.'),
    ],
  },
  {
    id: 'a2-g-imperativ', de: 'Der Imperativ', title: { bn: 'আদেশ/অনুরোধ: Komm! Kommen Sie!', en: 'The imperative' },
    explain: {
      bn: 'আদেশ, নির্দেশ বা পরামর্শ দিতে **Imperativ**।\n\n**du**: du-রূপ থেকে -st বাদ: du kommst → **Komm!** (du নেই)\n**ihr**: ihr-রূপ, ihr ছাড়া: **Kommt!**\n**Sie**: ক্রিয়া + Sie: **Kommen Sie!**\n\ne → i/ie পরিবর্তন du-তে থাকে: nehmen → **Nimm!**, lesen → **Lies!** কিন্তু a → ä থাকে না: fahren → **Fahr!**\n\n**bitte** যোগ করলে ভদ্র হয়: Komm bitte pünktlich!',
      en: 'Use the **imperative** for commands, instructions and advice.\n\n**du**: du-form without -st and without du: du kommst → **Komm!**\n**ihr**: ihr-form without ihr: **Kommt!**\n**Sie**: verb + Sie: **Kommen Sie!**\n\nThe e → i/ie change stays: nehmen → **Nimm!**, lesen → **Lies!** But a → ä does not: fahren → **Fahr!**\n\nAdd **bitte** to be polite: Komm bitte pünktlich!',
    },
    table: { head: ['Infinitiv', 'du', 'ihr', 'Sie'], rows: [['kommen', 'Komm!', 'Kommt!', 'Kommen Sie!'], ['nehmen', 'Nimm!', 'Nehmt!', 'Nehmen Sie!'], ['fahren', 'Fahr!', 'Fahrt!', 'Fahren Sie!'], ['sein', 'Sei!', 'Seid!', 'Seien Sie!'], ['anrufen', 'Ruf an!', 'Ruft an!', 'Rufen Sie an!']] },
    examples: [
      ex('Nimm bitte einen Regenschirm mit!', 'দয়া করে একটা ছাতা নিয়ে যাও!', 'Please take an umbrella!'),
      ex('Seien Sie bitte leise!', 'দয়া করে চুপ থাকুন!', 'Please be quiet!'),
      ex('Ruf mich später an!', 'পরে আমাকে ফোন করো!', 'Call me later!'),
    ],
    tip: { bn: 'ডাক্তারের পরামর্শ: Trinken Sie viel Wasser! Bleiben Sie im Bett!', en: 'Doctor\'s advice: Trinken Sie viel Wasser! Bleiben Sie im Bett!' },
    exercises: [
      q('(du, lesen) ___ den Text!', ['Lese', 'Lies', 'Liest'], 1, 'e → ie থাকে: Lies!', 'e → ie stays: Lies!'),
      q('(Sie, warten) ___ bitte hier!', ['Wartet', 'Warten Sie', 'Warte'], 1, 'Sie-রূপ: Warten Sie!', 'Sie-form: Warten Sie!'),
      q('(du, sein) ___ nicht traurig!', ['Bist', 'Sei', 'Seid'], 1, 'sein → Sei!', 'sein → Sei!'),
      q('(ihr, kommen) ___ pünktlich!', ['Kommt', 'Kommen', 'Komm'], 0, 'ihr → Kommt!', 'ihr → Kommt!'),
    ],
  },
];
