// More B1 grammar: the smaller topics that the telc and Goethe B1 courses also teach.
const q = (q, options, answer, bn, en) => ({ q, options, answer, explain: { bn, en } });
const ex = (de, bn, en) => ({ de, bn, en });

export default [
  {
    id: 'b1-g-nomen', de: 'Adjektive als Nomen: der Bekannte, etwas Neues', title: { bn: 'বিশেষণ থেকে বিশেষ্য', en: 'Adjectives used as nouns' },
    explain: {
      bn: 'বিশেষণের পরে বিশেষ্য না থাকলে বিশেষণটাই বিশেষ্য হয়ে যায়। তখন **বড় হাতের অক্ষরে** লেখা হয়, কিন্তু শেষাংশ বিশেষণের মতোই থাকে।\n\n**মানুষ:** der bekannte Mann → **der Bekannte**, ein bekannter Mann → **ein Bekannter**, eine **Bekannte**।\n\n**জিনিস:** **etwas, nichts, viel, wenig**-এর পরে **-es**: etwas **Neues**, nichts **Besonderes**। **alles**-এর পরে **-e**: alles **Gute**।',
      en: 'When the noun after an adjective is left out, the adjective becomes the noun. It gets a **capital letter** but keeps its adjective ending.\n\n**People:** der bekannte Mann → **der Bekannte**, ein bekannter Mann → **ein Bekannter**, eine **Bekannte**.\n\n**Things:** after **etwas, nichts, viel, wenig** add **-es**: etwas **Neues**, nichts **Besonderes**. After **alles** add **-e**: alles **Gute**.',
    },
    table: { head: ['', 'mask.', 'fem.', 'Plural'], rows: [['der/die', 'der Bekannte', 'die Bekannte', 'die Bekannten'], ['ein/eine', 'ein Bekannter', 'eine Bekannte', 'Bekannte'], ['Sache', 'etwas Neues', 'nichts Besonderes', 'alles Gute']] },
    examples: [ex('Gibt es etwas Neues?', 'নতুন কিছু আছে?', 'Is there anything new?'), ex('Ein Bekannter von mir sucht eine Wohnung.', 'আমার এক পরিচিত লোক বাসা খুঁজছে।', 'An acquaintance of mine is looking for a flat.'), ex('Ich wünsche dir alles Gute!', 'তোমার জন্য শুভকামনা!', 'I wish you all the best!')],
    tip: { bn: 'ভাবো পেছনে Mann, Frau বা Leute লুকিয়ে আছে, শেষাংশ সহজ হয়ে যাবে।', en: 'Imagine Mann, Frau or Leute behind it and the ending is easy.' },
    exercises: [
      q('Ich möchte etwas ___ essen.', ['warmes', 'Warmes', 'Warme'], 1, 'etwas-এর পরে বড় হাতের অক্ষর + -es।', 'After etwas: capital letter + -es.'),
      q('Ein ___ hat mir geholfen.', ['Bekannte', 'Bekannter', 'Bekannten'], 1, 'ein bekannter Mann → ein Bekannter।', 'ein bekannter Mann → ein Bekannter.'),
      q('Alles ___ zum Geburtstag!', ['Gutes', 'Gute', 'gut'], 1, 'alles → -e: alles Gute।', 'alles → -e: alles Gute.'),
      q('Die ___ sprechen gern über das Wetter.', ['Deutschen', 'Deutsche', 'Deutscher'], 0, 'die + বহুবচন → -en।', 'die + plural → -en.'),
    ],
  },
  {
    id: 'b1-g-irgend', de: 'jemand, niemand, irgend-', title: { bn: 'কেউ, কেউ না, কোনো একটা', en: 'Someone, no one, some … or other' },
    explain: {
      bn: '**jemand** = কেউ একজন, **niemand** = কেউ না।\nAkkusativ: jemand**en**, niemand**en**। Dativ: jemand**em**, niemand**em**।\n\n**irgend-** মানে কোনটা সেটা জানা নেই বা জরুরি নয়: **irgendwo** (কোথাও), **irgendwann** (কোনো একসময়), **irgendwie** (কোনোভাবে), **irgendetwas** (কিছু একটা), **irgendein** (কোনো একটা)।\n\nনা-বাচক: **nirgends** / **nirgendwo** (কোথাও না)।',
      en: '**jemand** = someone, **niemand** = no one.\nAccusative: jemand**en**, niemand**en**. Dative: jemand**em**, niemand**em**.\n\n**irgend-** means that it is not known or does not matter which: **irgendwo** (somewhere), **irgendwann** (sometime), **irgendwie** (somehow), **irgendetwas** (something), **irgendein** (some … or other).\n\nNegative: **nirgends** / **nirgendwo** (nowhere).',
    },
    table: { head: ['', 'jemand', 'niemand'], rows: [['Nom.', 'jemand', 'niemand'], ['Akk.', 'jemanden', 'niemanden'], ['Dat.', 'jemandem', 'niemandem']] },
    examples: [ex('Kennst du jemanden in Koblenz?', 'কোবলেনৎসে কাউকে চেনো?', 'Do you know anyone in Koblenz?'), ex('Mein Schlüssel liegt irgendwo in der Küche.', 'আমার চাবি রান্নাঘরের কোথাও আছে।', 'My key is somewhere in the kitchen.'), ex('Ich habe mit niemandem gesprochen.', 'আমি কারও সাথে কথা বলিনি।', "I haven't spoken to anyone.")],
    tip: { bn: 'শেষাংশ den আর dem-এর মতো: jemand-en, jemand-em।', en: 'The endings are those of den and dem: jemand-en, jemand-em.' },
    exercises: [
      q('Ich habe dort ___ gesehen.', ['niemand', 'niemanden', 'niemandem'], 1, 'sehen-এর কর্ম → Akkusativ।', 'Object of sehen → accusative.'),
      q('Hat ___ angerufen?', ['jemand', 'jemanden', 'jemandem'], 0, 'কে ফোন করেছে? কর্তা → jemand।', 'Who called? Subject → jemand.'),
      q('Ich möchte ___ einmal nach Japan reisen.', ['irgendwo', 'irgendwann', 'irgendwer'], 1, 'সময় → irgendwann।', 'Time → irgendwann.'),
      q('Kannst du mit ___ tauschen?', ['jemand', 'jemanden', 'jemandem'], 2, 'mit + Dativ → jemandem।', 'mit + dative → jemandem.'),
    ],
  },
  {
    id: 'b1-g-steigerung', de: 'Komparativ und Superlativ vor dem Nomen', title: { bn: 'বিশেষ্যের আগে তুলনা: ein größeres Zimmer', en: 'Comparing in front of a noun' },
    explain: {
      bn: 'বিশেষ্যের আগে তুলনার রূপেও **বিশেষণের শেষাংশ** লাগে।\n\n**Komparativ:** বিশেষণ + **-er** + শেষাংশ → ein günstig**er**es Angebot, eine größ**er**e Wohnung।\n**Superlativ:** বিশেষণ + **-(e)st** + শেষাংশ → das günstig**st**e Angebot, die größ**t**e Wohnung।\n\nঅনিয়মিত: gut → **besser-**, **best-**; viel → **mehr** (শেষাংশ ছাড়া), **meist-**; hoch → **höher-**, **höchst-**।',
      en: 'In front of a noun the comparative and superlative also take **adjective endings**.\n\n**Comparative:** adjective + **-er** + ending → ein günstig**er**es Angebot, eine größ**er**e Wohnung.\n**Superlative:** adjective + **-(e)st** + ending → das günstig**st**e Angebot, die größ**t**e Wohnung.\n\nIrregular: gut → **besser-**, **best-**; viel → **mehr** (no ending), **meist-**; hoch → **höher-**, **höchst-**.',
    },
    table: { head: ['', 'Komparativ', 'Superlativ'], rows: [['der Preis', 'ein höherer Preis', 'der höchste Preis'], ['die Wohnung', 'eine größere Wohnung', 'die größte Wohnung'], ['das Angebot', 'ein besseres Angebot', 'das beste Angebot'], ['Plural', 'billigere Tickets', 'die billigsten Tickets']] },
    examples: [ex('Ich suche eine größere Wohnung.', 'আমি আরও বড় বাসা খুঁজছি।', 'I am looking for a bigger flat.'), ex('Das ist das beste Angebot.', 'এটাই সেরা অফার।', 'That is the best offer.'), ex('Haben Sie auch billigere Tickets?', 'আরও সস্তা টিকিট আছে?', 'Do you have cheaper tickets too?')],
    tip: { bn: 'আগে তুলনার রূপ বানাও (größer), তারপর সাধারণ শেষাংশ লাগাও (größer-e)।', en: 'First build the comparative (größer), then add the normal ending (größer-e).' },
    exercises: [
      q('Wir brauchen ein ___ Auto.', ['größer', 'größeres', 'größere'], 1, 'ein + neutral → -es: größeres।', 'ein + neuter → -es: größeres.'),
      q('Das ist der ___ Tag des Jahres.', ['kürzeste', 'kürzester', 'am kürzesten'], 0, 'der + Nominativ → -e।', 'der + nominative → -e.'),
      q('Ich möchte einen ___ Vertrag.', ['besser', 'besserer', 'besseren'], 2, 'einen + Akkusativ → -en।', 'einen + accusative → -en.'),
      q('Hast du ___ Zeit als ich?', ['mehr', 'mehre', 'meiste'], 0, 'mehr কখনো বদলায় না।', 'mehr never changes.'),
    ],
  },
  {
    id: 'b1-g-futur', de: 'Futur I: werden + Infinitiv', title: { bn: 'ভবিষ্যৎ, প্রতিশ্রুতি ও অনুমান', en: 'Future, promises and guesses' },
    explain: {
      bn: 'গঠন: **werden** (২ নম্বর জায়গায়) + **Infinitiv** (শেষে): Ich **werde** dich **anrufen**।\n\nকখন লাগে:\n**প্রতিশ্রুতি/পরিকল্পনা:** Ich **werde** pünktlich **sein**।\n**ভবিষ্যদ্বাণী:** Es **wird** morgen **regnen**।\n**অনুমান** (wohl, wahrscheinlich): Er **wird** wohl krank **sein**।\n\nসময়ের শব্দ থাকলে কথা বলায় সাধারণত **Präsens** যথেষ্ট: Morgen **fahre** ich nach Köln।',
      en: 'Form: **werden** (position 2) + **infinitive** (at the end): Ich **werde** dich **anrufen**.\n\nUse it for:\n**Promises and plans:** Ich **werde** pünktlich **sein**.\n**Predictions:** Es **wird** morgen **regnen**.\n**Guesses** (wohl, wahrscheinlich): Er **wird** wohl krank **sein**.\n\nWith a time word the **present** is usually enough in speech: Morgen **fahre** ich nach Köln.',
    },
    table: { head: ['Person', 'werden', 'Infinitiv'], rows: [['ich', 'werde', 'kommen'], ['du', 'wirst', 'kommen'], ['er/sie/es', 'wird', 'kommen'], ['wir', 'werden', 'kommen'], ['ihr', 'werdet', 'kommen'], ['sie/Sie', 'werden', 'kommen']] },
    examples: [ex('Ich werde dir morgen helfen.', 'আমি কাল তোমাকে সাহায্য করব।', 'I will help you tomorrow.'), ex('Das wird bestimmt klappen.', 'এটা নিশ্চয়ই হয়ে যাবে।', 'That will surely work out.'), ex('Sie wird wohl noch im Büro sein.', 'সে সম্ভবত এখনো অফিসে আছে।', 'She is probably still at the office.')],
    tip: { bn: 'werden + Infinitiv = ভবিষ্যৎ, werden + Partizip II = Passiv।', en: 'werden + infinitive = future, werden + Partizip II = passive.' },
    exercises: [
      q('Du ___ das schaffen!', ['werdest', 'wirst', 'wird'], 1, 'du → wirst।', 'du → wirst.'),
      q('Wir werden dich nie ___.', ['vergessen', 'vergisst', 'zu vergessen'], 0, 'Infinitiv, zu ছাড়া।', 'Infinitive without zu.'),
      q('Er ist nicht da. Er ___ wohl krank sein.', ['will', 'wird', 'würde'], 1, 'অনুমান → wird wohl।', 'A guess → wird wohl.'),
      q('Welcher Satz ist Futur?', ['Das Auto wird repariert.', 'Er wird das Auto reparieren.', 'Er wird müde.'], 1, 'werden + Infinitiv শেষে।', 'werden + infinitive at the end.'),
    ],
  },
  {
    id: 'b1-g-falls', de: 'Bedingungen: falls und wenn', title: { bn: 'যদি এমন হয়: falls', en: 'In case: falls' },
    explain: {
      bn: '**falls** = যদি (হতেও পারে, না-ও পারে)। ক্রিয়া শেষে: **Falls** es **regnet**, bleiben wir zu Hause।\n\n**wenn** দিয়েও শর্ত বলা যায়, কিন্তু wenn-এর আরেক মানে "যখন"। **falls** শুধু শর্ত, তাই স্পষ্ট।\n\nউপবাক্য আগে এলে মূল বাক্য **ক্রিয়া দিয়ে** শুরু হয়: Falls du Zeit hast, **komm** vorbei!',
      en: '**falls** = if, in case (it may or may not happen). Verb last: **Falls** es **regnet**, bleiben wir zu Hause.\n\n**wenn** can also express a condition, but it can mean "when" too. **falls** is only a condition, so it is clear.\n\nIf the subordinate clause comes first, the main clause starts **with the verb**: Falls du Zeit hast, **komm** vorbei!',
    },
    table: { head: ['', 'Beispiel', 'Bedeutung'], rows: [['falls', 'Falls er anruft, sag mir Bescheid.', 'in case he calls'], ['wenn', 'Wenn er anruft, sag mir Bescheid.', 'if / when he calls'], ['als', 'Als er anrief, war ich im Bad.', 'when he called (past)']] },
    examples: [ex('Falls du Lust hast, komm doch mit!', 'ইচ্ছা হলে চলে এসো আমাদের সাথে!', 'If you feel like it, come along!'), ex('Nimm einen Schirm mit, falls es regnet.', 'বৃষ্টি হতে পারে, ছাতা নিয়ে যাও।', 'Take an umbrella in case it rains.'), ex('Falls das Konzert ausfällt, gehen wir ins Kino.', 'কনসার্ট বাতিল হলে আমরা সিনেমায় যাব।', 'If the concert is cancelled, we will go to the cinema.')],
    tip: { bn: 'নিশ্চিত ঘটবে এমন কিছুতে falls চলে না: "Wenn der Sommer kommt", falls নয়।', en: 'Never use falls for something certain: "Wenn der Sommer kommt", not falls.' },
    exercises: [
      q('___ du Hilfe brauchst, ruf mich an.', ['Ob', 'Falls', 'Als'], 1, 'শর্ত → falls।', 'Condition → falls.'),
      q('Falls ich später ___, fangt ohne mich an.', ['komme', 'ich komme', 'kommen'], 0, 'ক্রিয়া শেষে: komme।', 'Verb last: komme.'),
      q('___ der Sommer kommt, fahren wir ans Meer.', ['Falls', 'Wenn', 'Ob'], 1, 'গ্রীষ্ম নিশ্চিত আসবে → wenn।', 'Summer is certain to come → wenn.'),
      q('Falls der Zug ausfällt, ___ den Bus.', ['wir nehmen', 'nehmen wir', 'nehmen'], 1, 'উপবাক্যের পরে ক্রিয়া আগে।', 'After the clause the verb comes first.'),
    ],
  },
  {
    id: 'b1-g-lassen', de: 'Das Verb lassen', title: { bn: 'করানো, করতে দেওয়া, রেখে আসা', en: 'Having something done, letting, leaving' },
    explain: {
      bn: '**১. অন্যকে দিয়ে করানো:** Ich **lasse** mein Auto **reparieren**। (নিজে করি না, মেকানিক করে)\n**২. করতে দেওয়া:** Die Eltern **lassen** ihn **mitkommen**।\n**৩. রেখে আসা:** Ich **lasse** den Schlüssel hier।\n\nঅন্য ক্রিয়াটা শেষে Infinitiv হয়ে বসে, **zu ছাড়া**।\n\n**Perfekt:** আরেকটা ক্রিয়া থাকলে **lassen** নিজেই Infinitiv থাকে: Ich habe das Auto **reparieren lassen**। একা থাকলে: Ich habe den Schlüssel hier **gelassen**।',
      en: '**1. Having something done:** Ich **lasse** mein Auto **reparieren**. (I don\'t do it, the mechanic does)\n**2. Allowing:** Die Eltern **lassen** ihn **mitkommen**.\n**3. Leaving something:** Ich **lasse** den Schlüssel hier.\n\nThe other verb goes to the end as an infinitive, **without zu**.\n\n**Perfekt:** with another verb, **lassen** stays an infinitive: Ich habe das Auto **reparieren lassen**. On its own: Ich habe den Schlüssel hier **gelassen**.',
    },
    table: { head: ['Person', 'lassen', 'Beispiel'], rows: [['ich', 'lasse', 'Ich lasse mir die Haare schneiden.'], ['du', 'lässt', 'Lässt du mich rein?'], ['er/sie/es', 'lässt', 'Sie lässt das Fahrrad reparieren.'], ['wir', 'lassen', 'Wir lassen die Heizung prüfen.'], ['ihr', 'lasst', 'Lasst ihr den Hund allein?'], ['Perfekt', 'habe … lassen', 'Ich habe es reparieren lassen.']] },
    examples: [ex('Ich lasse morgen mein Fahrrad reparieren.', 'কাল আমি সাইকেলটা মেরামত করাব।', 'I am having my bike repaired tomorrow.'), ex('Lass mich bitte kurz überlegen.', 'আমাকে একটু ভাবতে দাও।', 'Let me think for a moment, please.'), ex('Wir haben die Heizung prüfen lassen.', 'আমরা হিটিং পরীক্ষা করিয়েছি।', 'We had the heating checked.')],
    tip: { bn: 'বাংলার "করা" আর "করানো"-র পার্থক্যটাই reparieren আর reparieren lassen।', en: 'reparieren = repair it yourself; reparieren lassen = have it repaired.' },
    exercises: [
      q('Sie ___ ihr Handy reparieren.', ['lasst', 'lässt', 'lassen'], 1, 'sie (একজন) → lässt।', 'sie (she) → lässt.'),
      q('Ich lasse mir die Haare ___.', ['schneiden', 'zu schneiden', 'geschnitten'], 0, 'lassen + Infinitiv, zu ছাড়া।', 'lassen + infinitive without zu.'),
      q('Wir haben die Waschmaschine reparieren ___.', ['gelassen', 'lassen', 'gelasst'], 1, 'আরেকটা ক্রিয়া আছে → lassen।', 'With another verb → lassen.'),
      q('Ich habe meine Jacke im Bus ___.', ['lassen', 'gelassen', 'gelasst'], 1, 'একা → gelassen।', 'On its own → gelassen.'),
    ],
  },
  {
    id: 'b1-g-brauchen', de: 'nicht brauchen … zu', title: { bn: 'দরকার নেই: nicht brauchen … zu', en: "Don't need to: nicht brauchen … zu" },
    explain: {
      bn: '**nicht müssen** = দরকার নেই। একই কথা **nicht brauchen … zu** দিয়েও বলা যায়:\nDu **musst nicht** kommen। = Du **brauchst nicht zu** kommen।\n\nzu + Infinitiv যায় শেষে। আলাদা হওয়া ক্রিয়ায় zu মাঝে: an**zu**rufen।\n\nএটা শুধু **nicht, kein** বা **nur**-এর সাথে চলে: Sie **brauchen nur** hier **zu** unterschreiben।\n\nসাবধান: **nicht dürfen** = নিষেধ, দরকার নেই নয়।',
      en: '**nicht müssen** = it is not necessary. **nicht brauchen … zu** says the same:\nDu **musst nicht** kommen. = Du **brauchst nicht zu** kommen.\n\nzu + infinitive goes to the end. With separable verbs zu is in the middle: an**zu**rufen.\n\nIt only works with **nicht, kein** or **nur**: Sie **brauchen nur** hier **zu** unterschreiben.\n\nCareful: **nicht dürfen** = not allowed.',
    },
    table: { head: ['', 'Beispiel', 'Bedeutung'], rows: [['müssen', 'Du musst warten.', 'necessary'], ['nicht müssen', 'Du musst nicht warten.', 'not necessary'], ['nicht brauchen zu', 'Du brauchst nicht zu warten.', 'not necessary'], ['nicht dürfen', 'Du darfst hier nicht warten.', 'forbidden']] },
    examples: [ex('Sie brauchen keinen Termin zu machen.', 'আপনার অ্যাপয়েন্টমেন্ট নেওয়ার দরকার নেই।', "You don't need to make an appointment."), ex('Du brauchst keine Angst zu haben.', 'তোমার ভয় পাওয়ার কিছু নেই।', "You don't need to be afraid."), ex('Sie brauchen nur hier zu unterschreiben.', 'আপনাকে শুধু এখানে সই করতে হবে।', 'You only need to sign here.')],
    tip: { bn: '"Du brauchst nicht zu …" কাউকে আশ্বস্ত করার সুন্দর উপায়।', en: '"Du brauchst nicht zu …" is a friendly way to reassure someone.' },
    exercises: [
      q('Du brauchst mich nicht ___.', ['abholen', 'abzuholen', 'zu abholen'], 1, 'আলাদা হওয়া ক্রিয়া: ab-zu-holen।', 'Separable verb: ab-zu-holen.'),
      q('Sie ___ nur das Formular auszufüllen.', ['müssen', 'brauchen', 'dürfen'], 1, 'zu আছে → brauchen।', 'There is zu → brauchen.'),
      q('„Du brauchst nicht zu kommen" bedeutet:', ['Du darfst nicht kommen.', 'Du musst nicht kommen.', 'Du kannst nicht kommen.'], 1, 'দরকার নেই = nicht müssen।', 'Not necessary = nicht müssen.'),
      q('Hier ___ man nicht rauchen. Es ist verboten.', ['braucht', 'muss', 'darf'], 2, 'নিষেধ → nicht dürfen।', 'Forbidden → nicht dürfen.'),
    ],
  },
  {
    id: 'b1-g-sodass', de: 'Folgen: sodass, so … dass', title: { bn: 'এতটাই যে: so … dass', en: 'So that, so … that' },
    explain: {
      bn: 'দুটোই **ফলাফল** বলে, ক্রিয়া শেষে।\n\n**sodass:** Der Zug kam zu spät, **sodass** ich den Termin **verpasst habe**। (ফলে)\n**so + বিশেষণ …, dass:** Ich war **so** müde, **dass** ich sofort **eingeschlafen bin**। (এতটাই যে)\n\n**damit**-এর সাথে গুলিও না: damit = উদ্দেশ্য (চাই), sodass = ফল (হয়ে গেছে)।\n\nফলাফলের বাক্য সবসময় **পরে** আসে।',
      en: 'Both give a **result**; the verb goes last.\n\n**sodass:** Der Zug kam zu spät, **sodass** ich den Termin **verpasst habe**. (with the result that)\n**so + adjective …, dass:** Ich war **so** müde, **dass** ich sofort **eingeschlafen bin**. (so tired that)\n\nDo not mix it up with **damit**: damit = purpose (wanted), sodass = result (it happened).\n\nThe result always comes **second**.',
    },
    table: { head: ['', 'Beispiel'], rows: [['sodass', 'Es war laut, sodass ich nicht schlafen konnte.'], ['so … dass', 'Es war so laut, dass ich nicht schlafen konnte.'], ['damit (Ziel)', 'Ich schließe das Fenster, damit ich schlafen kann.']] },
    examples: [ex('Ich war so nervös, dass ich alles vergessen habe.', 'এত নার্ভাস ছিলাম যে সব ভুলে গেছি।', 'I was so nervous that I forgot everything.'), ex('Er war krank, sodass er nicht kommen konnte.', 'সে অসুস্থ ছিল, ফলে আসতে পারেনি।', 'He was ill, so he could not come.'), ex('Sie hat sich so gefreut, dass sie geweint hat.', 'সে এত খুশি হয়েছিল যে কেঁদে ফেলেছে।', 'She was so happy that she cried.')],
    tip: { bn: 'অনুভূতির কথা বলতে "so … dass" দারুণ: so glücklich, dass …', en: '"so … dass" is great for feelings: so glücklich, dass …' },
    exercises: [
      q('Der Film war ___ langweilig, dass ich eingeschlafen bin.', ['sehr', 'so', 'zu'], 1, 'dass-এর আগে so।', 'Before dass comes so.'),
      q('Es hat stark geregnet, ___ das Spiel ausgefallen ist.', ['damit', 'sodass', 'obwohl'], 1, 'ফলাফল → sodass।', 'Result → sodass.'),
      q('Ich rufe dich an, ___ du es nicht vergisst.', ['damit', 'sodass', 'weil'], 0, 'উদ্দেশ্য → damit।', 'Purpose → damit.'),
      q('Ich war so müde, dass ich nichts ___.', ['habe gegessen', 'gegessen habe', 'gegessen'], 1, 'haben একদম শেষে।', 'haben goes last.'),
    ],
  },
  {
    id: 'b1-g-waswo', de: 'Relativsätze mit was und wo', title: { bn: 'যা, যেখানে: was, wo', en: 'Relative clauses with was and wo' },
    explain: {
      bn: '**was** আসে **alles, etwas, nichts, das, vieles**-এর পরে: Das ist **alles, was** ich weiß।\nপুরো বাক্যের কথা বলতেও **was**: Er hat gelogen, **was** mich sehr ärgert।\n\n**wo** আসে জায়গার পরে: die Stadt, **wo** ich wohne (= in der ich wohne)। দেশ বা শহরের নামের পরে শুধু **wo**: Koblenz, **wo** ich wohne।\n\nক্রিয়া শেষে।',
      en: '**was** follows **alles, etwas, nichts, das, vieles**: Das ist **alles, was** ich weiß.\nIt can also refer to the whole sentence: Er hat gelogen, **was** mich sehr ärgert.\n\n**wo** follows places: die Stadt, **wo** ich wohne (= in der ich wohne). After names of towns and countries only **wo**: Koblenz, **wo** ich wohne.\n\nThe verb goes last.',
    },
    table: { head: ['Vor dem Komma', 'Pronomen', 'Beispiel'], rows: [['alles, etwas, nichts', 'was', 'Das ist alles, was ich habe.'], ['ganzer Satz', 'was', 'Sie hilft immer, was ich toll finde.'], ['Ort', 'wo', 'Dort, wo ich arbeite, ist es ruhig.'], ['Person / Sache', 'der, die, das', 'Der Chef, der sehr streng ist, …']] },
    examples: [ex('Das ist alles, was ich weiß.', 'এটুকুই আমি জানি।', "That's all I know."), ex('Er kommt immer zu spät, was mich ärgert.', 'সে সবসময় দেরি করে, যেটা আমাকে বিরক্ত করে।', 'He is always late, which annoys me.'), ex('Das ist das Hotel, wo Rafi arbeitet.', 'এই হোটেলেই Rafi কাজ করে।', 'This is the hotel where Rafi works.')],
    tip: { bn: '"…, was ich gut finde" দিয়ে যেকোনো কথায় মতামত জুড়ে দেওয়া যায়।', en: 'Add your opinion to anything with "…, was ich gut finde".' },
    exercises: [
      q('Es gibt nichts, ___ er nicht kann.', ['das', 'was', 'wo'], 1, 'nichts-এর পরে was।', 'After nichts comes was.'),
      q('Bonn, ___ meine Tante wohnt, liegt am Rhein.', ['was', 'die', 'wo'], 2, 'শহরের নাম → wo।', 'Name of a town → wo.'),
      q('Sie hat die Prüfung bestanden, ___ mich sehr freut.', ['was', 'die', 'das'], 0, 'পুরো বাক্য → was।', 'The whole sentence → was.'),
      q('Das ist die Frau, ___ mir geholfen hat.', ['was', 'die', 'wo'], 1, 'মানুষ → die।', 'A person → die.'),
    ],
  },
  {
    id: 'b1-g-ohnezu', de: 'statt … zu, ohne … zu', title: { bn: 'না করে, এর বদলে', en: 'Without doing, instead of doing' },
    explain: {
      bn: '**ohne … zu** = না করে: Er geht, **ohne** etwas **zu sagen**।\n**(an)statt … zu** = এর বদলে: **Statt zu lernen**, sieht er fern।\n\num … zu-র মতোই গঠন: zu + Infinitiv শেষে, কর্তা আবার বলতে হয় না। আলাদা হওয়া ক্রিয়ায় zu মাঝে: ohne an**zu**rufen।\n\n**ohne**-র সাথে আর nicht বা nichts লাগে না।',
      en: '**ohne … zu** = without doing: Er geht, **ohne** etwas **zu sagen**.\n**(an)statt … zu** = instead of doing: **Statt zu lernen**, sieht er fern.\n\nBuilt like um … zu: zu + infinitive at the end, and the subject is not repeated. With separable verbs zu is in the middle: ohne an**zu**rufen.\n\nWith **ohne** you need no extra nicht or nichts.',
    },
    table: { head: ['Struktur', 'Bedeutung', 'Beispiel'], rows: [['um … zu', 'purpose', 'Er kommt, um zu helfen.'], ['ohne … zu', 'without', 'Er kommt, ohne zu helfen.'], ['statt … zu', 'instead of', 'Statt zu helfen, schläft er.']] },
    examples: [ex('Er ist gegangen, ohne zu bezahlen.', 'সে টাকা না দিয়েই চলে গেছে।', 'He left without paying.'), ex('Statt zu kochen, bestellen wir Pizza.', 'রান্না না করে আমরা পিৎজা অর্ডার দিই।', 'Instead of cooking we order pizza.'), ex('Sie half mir, ohne Fragen zu stellen.', 'কোনো প্রশ্ন না করেই সে আমাকে সাহায্য করল।', 'She helped me without asking questions.')],
    tip: { bn: 'বাংলার "না বলে, না খেয়ে, না দেখে" মানেই ohne … zu।', en: 'English "without doing" = ohne … zu.' },
    exercises: [
      q('Er fährt los, ohne in den Spiegel ___.', ['schauen', 'zu schauen', 'schaut'], 1, 'ohne … zu + Infinitiv।', 'ohne … zu + infinitive.'),
      q('___ mit dem Auto zu fahren, nehme ich das Rad.', ['Ohne', 'Um', 'Statt'], 2, 'এর বদলে → statt।', 'Instead → statt.'),
      q('Sie ging nach Hause, ohne mich ___.', ['anzurufen', 'zu anrufen', 'anrufen'], 0, 'an-zu-rufen।', 'an-zu-rufen.'),
      q('Ich lerne, ___ die Prüfung zu bestehen.', ['ohne', 'um', 'statt'], 1, 'উদ্দেশ্য → um।', 'Purpose → um.'),
    ],
  },
  {
    id: 'b1-g-da', de: 'Gründe: da, weil, denn', title: { bn: 'কারণ বলা: da', en: 'Giving reasons: da' },
    explain: {
      bn: '**da** = যেহেতু। weil-এর মতোই ক্রিয়া শেষে, তবে বেশি দেখা যায় **লেখায়** আর সাধারণত **বাক্যের শুরুতে**: **Da** ich krank **bin**, kann ich nicht kommen।\n\n**weil** = কারণ, কথায় সবচেয়ে বেশি: …, **weil** ich krank **bin**।\n**denn** = কারণ, কিন্তু সাধারণ শব্দক্রম: …, **denn** ich **bin** krank।\n\nwarum? প্রশ্নের উত্তরে **weil**, da নয়।',
      en: '**da** = as, since. Like weil the verb goes last, but it is more common in **writing** and usually **starts the sentence**: **Da** ich krank **bin**, kann ich nicht kommen.\n\n**weil** = because, the usual word in speech: …, **weil** ich krank **bin**.\n**denn** = because, with normal word order: …, **denn** ich **bin** krank.\n\nAnswer a warum question with **weil**, not da.',
    },
    table: { head: ['', 'Verb', 'Beispiel'], rows: [['da', 'am Ende', 'Da es spät ist, gehe ich.'], ['weil', 'am Ende', 'Ich gehe, weil es spät ist.'], ['denn', 'Position 2', 'Ich gehe, denn es ist spät.'], ['deshalb', 'direkt danach', 'Es ist spät, deshalb gehe ich.']] },
    examples: [ex('Da ich arbeiten muss, komme ich später.', 'যেহেতু কাজ করতে হবে, আমি পরে আসব।', 'As I have to work, I will come later.'), ex('Da der Bus nicht kam, ging er zu Fuß.', 'বাস না আসায় সে হেঁটে গেল।', 'As the bus did not come, he walked.'), ex('Ich bleibe hier, denn ich bin müde.', 'আমি এখানেই থাকি, কারণ আমি ক্লান্ত।', 'I am staying here because I am tired.')],
    tip: { bn: 'অফিসিয়াল চিঠিতে "Da ich leider …" দিয়ে শুরু করলে সুন্দর শোনায়।', en: 'In formal letters "Da ich leider …" makes a good start.' },
    exercises: [
      q('___ ich kein Auto habe, fahre ich mit dem Bus.', ['Denn', 'Da', 'Deshalb'], 1, 'ক্রিয়া শেষে, বাক্যের শুরুতে → da।', 'Verb last, start of the sentence → da.'),
      q('Ich komme nicht, denn ich ___.', ['krank bin', 'bin krank', 'krank'], 1, 'denn → সাধারণ শব্দক্রম।', 'denn → normal word order.'),
      q('Warum lernst du? – ___ ich hier arbeiten will.', ['Da', 'Denn', 'Weil'], 2, 'warum → weil।', 'warum → weil.'),
      q('Da das Wetter schön ist, ___ spazieren.', ['wir gehen', 'gehen wir', 'gehen'], 1, 'উপবাক্যের পরে ক্রিয়া আগে।', 'After the clause the verb comes first.'),
    ],
  },
  {
    id: 'b1-g-partizip', de: 'Partizip II als Adjektiv', title: { bn: 'das gebrochene Bein: Partizip II বিশেষণ হিসেবে', en: 'Partizip II as an adjective' },
    explain: {
      bn: 'বিশেষ্যের আগে **Partizip II** বিশেষণের কাজ করে আর **বিশেষণের শেষাংশ** নেয়:\ndie Tür, die geschlossen ist → die **geschlossene** Tür।\nein Auto, das repariert wurde → ein **repariertes** Auto।\n\nমানে: কাজটা **হয়ে গেছে**।\n\nবিশেষ্যের পরে শেষাংশ লাগে না: Die Tür ist **geschlossen**।',
      en: 'In front of a noun the **Partizip II** works as an adjective and takes **adjective endings**:\ndie Tür, die geschlossen ist → die **geschlossene** Tür.\nein Auto, das repariert wurde → ein **repariertes** Auto.\n\nIt means that the action is **done**.\n\nAfter the noun there is no ending: Die Tür ist **geschlossen**.',
    },
    table: { head: ['Verb', 'Partizip II', 'vor dem Nomen'], rows: [['brechen', 'gebrochen', 'der gebrochene Arm'], ['verletzen', 'verletzt', 'die verletzte Hand'], ['kochen', 'gekocht', 'ein gekochtes Ei'], ['benutzen', 'benutzt', 'benutzte Gläser']] },
    examples: [ex('Der Arzt untersucht die verletzte Hand.', 'ডাক্তার আহত হাতটা পরীক্ষা করেন।', 'The doctor examines the injured hand.'), ex('Ich kaufe gern gebrauchte Bücher.', 'আমি পুরোনো বই কিনতে পছন্দ করি।', 'I like buying second-hand books.'), ex('Bitte schicken Sie uns das ausgefüllte Formular.', 'পূরণ করা ফর্মটা আমাদের পাঠিয়ে দিন।', 'Please send us the completed form.')],
    tip: { bn: 'চিঠি আর ফর্মে খুব দেখা যায়: das ausgefüllte Formular, der unterschriebene Vertrag।', en: 'Very common in letters and forms: das ausgefüllte Formular, der unterschriebene Vertrag.' },
    exercises: [
      q('Ich esse zum Frühstück ein ___ Ei.', ['gekocht', 'gekochtes', 'gekochte'], 1, 'ein + neutral → -es।', 'ein + neuter → -es.'),
      q('Er hat einen ___ Arm.', ['gebrochenen', 'gebrochener', 'gebrochen'], 0, 'einen + Akkusativ → -en।', 'einen + accusative → -en.'),
      q('Das Fenster ist ___.', ['geöffnete', 'geöffnet', 'geöffnetes'], 1, 'বিশেষ্যের পরে, শেষাংশ নেই।', 'After the noun: no ending.'),
      q('Die ___ Tasche liegt im Fundbüro.', ['verlorene', 'verlierende', 'verloren'], 0, 'die + Nominativ → -e।', 'die + nominative → -e.'),
    ],
  },
  {
    id: 'b1-g-indem', de: 'Art und Weise: indem', title: { bn: 'কীভাবে? indem দিয়ে উত্তর', en: 'How? By doing: indem' },
    explain: {
      bn: '**indem** বলে **কীভাবে** কিছু করা হয়: Ich lerne Wörter, **indem** ich sie **aufschreibe**। (লিখে লিখে শিখি)\n\nক্রিয়া শেষে। কর্তা দুই অংশেই বলতে হয়।\n\nপ্রশ্ন: **Wie?** / **Wodurch?**\n\nএকই কথা ছোট করে: **durch** + বিশেষ্য: **durch** Übung।',
      en: '**indem** says **how** something is done: Ich lerne Wörter, **indem** ich sie **aufschreibe**. (by writing them down)\n\nThe verb goes last. Both parts need their subject.\n\nQuestion: **Wie?** / **Wodurch?**\n\nThe short form: **durch** + noun: **durch** Übung.',
    },
    table: { head: ['', 'Frage', 'Beispiel'], rows: [['indem', 'Wie?', 'Man spart Strom, indem man das Licht ausmacht.'], ['um … zu', 'Wozu?', 'Man macht das Licht aus, um Strom zu sparen.'], ['weil', 'Warum?', 'Ich mache das Licht aus, weil Strom teuer ist.']] },
    examples: [ex('Ich lerne Deutsch, indem ich Podcasts höre.', 'আমি পডকাস্ট শুনে জার্মান শিখি।', 'I learn German by listening to podcasts.'), ex('Man hilft anderen, indem man zuhört.', 'মন দিয়ে শুনলেও অন্যকে সাহায্য করা হয়।', 'You help others by listening.'), ex('Er spart Geld, indem er selbst kocht.', 'সে নিজে রান্না করে টাকা বাঁচায়।', 'He saves money by cooking for himself.')],
    tip: { bn: 'বাংলার "করে করে" বা "-এর মাধ্যমে" মানেই indem।', en: 'English "by doing" = indem.' },
    exercises: [
      q('Sie schützt ihr Konto, ___ sie ein starkes Passwort benutzt.', ['damit', 'indem', 'obwohl'], 1, 'কীভাবে? → indem।', 'How? → indem.'),
      q('Man bleibt gesund, indem man ___.', ['sich viel bewegt', 'bewegt sich viel', 'sich bewegen viel'], 0, 'ক্রিয়া শেষে।', 'Verb last.'),
      q('Ich mache Fotos, ___ mich zu erinnern.', ['indem', 'um', 'weil'], 1, 'উদ্দেশ্য, zu আছে → um।', 'Purpose, with zu → um.'),
      q('___ ich langsam lese, verstehe ich mehr.', ['Indem', 'Damit', 'Ob'], 0, 'কীভাবে বেশি বুঝি? → indem।', 'How do I understand more? → indem.'),
    ],
  },
];
