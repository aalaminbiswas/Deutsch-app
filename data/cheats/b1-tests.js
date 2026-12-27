// The big tests of the B1 cheat sheets. The format is explained in a1-tests.js.
export default {
  'b1-adjektiv': [
    ['der, die, das-এর পরে: Nominativ একজনে -e, der-শব্দের Akkusativ-এ -en।', 'After der, die, das: -e in the Nominativ singular, -en in the Akkusativ of der words.', [
      'Der ___ Job macht Spaß. | neue | neuer | neuen | neues', 'Die ___ Stadt gefällt mir. | neue | neuen | neuer | neues', 'Ich sehe den ___ Mann dort. | alten | alte | alter | altes', 'Wir kaufen das ___ Haus. | kleine | kleinen | kleines | kleiner', 'Er nimmt die ___ Jacke. | blaue | blauen | blauer | blaues',
    ]],
    ['Dativ, Genitiv আর বহুবচনে আর্টিকেল থাকলে সবসময় -en।', 'Dativ, Genitiv and plural after an article: always -en.', [
      'Ich fahre mit dem ___ Auto. | neuen | neue | neuer | neuem', 'Sie hilft der ___ Frau. | alten | alte | alter | altem', 'Die ___ Nachbarn sind nett. | neuen | neue | neuer | neues', 'Das ist die Adresse des ___ Büros. | neuen | neue | neues | neuer', 'Meine ___ Freunde kommen heute. | besten | beste | bester | bestes', 'Wir wohnen in einer ___ Straße. | ruhigen | ruhige | ruhiger | ruhiges',
    ]],
    ['ein কিছু না দেখালে বিশেষণ দেখায়: der → -er, das → -es, die → -e।', 'When ein shows nothing, the adjective does: der → -er, das → -es, die → -e.', [
      'Das ist ein ___ Hund. | großer | große | großes | großen', 'Sie hat ein ___ Zimmer. | helles | helle | heller | hellen', 'Ich habe eine ___ Frage. | kurze | kurzes | kurzer | kurzen', 'Mein ___ Bruder studiert. | jüngerer | jüngere | jüngeren | jüngeres', 'Er sucht einen ___ Job. | besseren | besserer | bessere | besseres', 'Das ist kein ___ Film. | guter | gute | gutes | guten',
    ]],
    ['আর্টিকেল না থাকলে বিশেষণ der, die, das-এর শেষ অক্ষর নেয়: der → -er, den → -en, dem → -em।', 'Without an article the adjective takes the last letter of der, die, das: der → -er, den → -en, dem → -em.', [
      '___ Kaffee hilft mir am Morgen. (der) | Guter | Gute | Gutes | Guten', 'Ich trinke gern ___ Kaffee. (der) | guten | guter | gutes | gutem', 'Kuchen mit ___ Kaffee schmeckt am besten. (der) | gutem | guter | guten | gute', '___ Milch steht im Kühlschrank. (die) | Frische | Frischer | Frisches | Frischen', 'Der Kuchen ist mit ___ Milch gemacht. (die) | frischer | frische | frisches | frischem', 'Trink ___ Wasser! (das) | kaltes | kalte | kalter | kaltem', 'Wasch das mit ___ Wasser! (das) | kaltem | kaltes | kalter | kalten', 'Hier wohnen ___ Leute. | nette | netten | netter | nettes', 'Ich arbeite mit ___ Leuten. | netten | nette | netter | nettem',
    ]],
  ],
  'b1-n-deklination': [
    ['কর্তা একজন → কিছু জোড়ে না: der Kollege, der Nachbar, der Herr, der Student।', 'The subject, one person → no ending: der Kollege, der Nachbar, der Herr, der Student.', [
      'Der ___ kommt aus Polen. | Kollege | Kollegen | Kolleges', 'Unser ___ hat einen Hund. | Nachbar | Nachbarn | Nachbaren', 'Der ___ dort wartet schon lange. | Herr | Herrn | Herren', 'Der ___ lernt für die Prüfung. | Student | Studenten | Studentes',
    ]],
    ['Akkusativ একজন → -n বা -en: den Kollegen, den Nachbarn, den Herrn, den Studenten।', 'Akkusativ, one person → -n or -en: den Kollegen, den Nachbarn, den Herrn, den Studenten.', [
      'Ich rufe den ___ an. | Kollegen | Kollege | Kolleges', 'Kennst du den ___? | Nachbarn | Nachbar | Nachbaren', 'Fragen Sie bitte ___ Meier! | Herrn | Herr | Herren', 'Sie sucht einen ___ als Mitbewohner. | Studenten | Student | Studentes', 'Der Arzt untersucht den ___. | Patienten | Patient | Patientes', 'Siehst du den ___? | Löwen | Löwe | Löwes',
    ]],
    ['Dativ একজন → আবারও -n বা -en।', 'Dativ, one person → again -n or -en.', [
      'Ich helfe dem ___. | Kollegen | Kollege | Kolleges', 'Wir sprechen mit dem ___. | Nachbarn | Nachbar | Nachbaren', 'Ich habe einen Termin bei ___ Weber. | Herrn | Herr | Herren', 'Der Lehrer dankt dem ___. | Jungen | Junge | Junges', 'Er spricht mit einem ___. | Polizisten | Polizist | Polizistes',
    ]],
    ['Genitiv-ও -n বা -en। শুধু Name, Gedanke-এ -ns।', 'The Genitiv also takes -n or -en. Only Name and Gedanke take -ns.', [
      'das Büro des ___ {সহকর্মীর~the colleague’s} | Kollegen | Kollege | Kolleges', 'der Garten des ___ {প্রতিবেশীর~the neighbour’s} | Nachbarn | Nachbar | Nachbarns', 'der Anfang des ___ {নামের~of the name} | Namens | Name | Namen',
    ]],
    ['সম্বোধনে Herr, "-কে" হলে Herrn, অনেকজন হলে Herren।', 'Addressing someone: Herr; Akkusativ and Dativ: Herrn; several: Herren.', [
      'Guten Morgen, ___ Schulz! | Herr | Herrn | Herren', 'Sehr geehrte Damen und ___! | Herren | Herrn | Herr', 'An ___ Schulz {চিঠির ঠিকানায়~the address on a letter} | Herrn | Herr | Herren',
    ]],
    ['শুধু কিছু der-শব্দ: মানুষ বা প্রাণী, শেষে -e, -ent, -ist …। সাধারণ শব্দে কিছু জোড়ে না।', 'Only some der words: people or animals in -e, -ent, -ist … Other nouns take no ending.', [
      'Ich kenne den ___. | Lehrer | Lehreren | Lehrern', 'Ich helfe einem ___. | Menschen | Mensch | Mensches', 'Das ist mein ___. | Bruder | Brudern | Bruders',
    ]],
  ],
  'b1-nominal': [
    ['der আর die-র পরে একজন: -e। der Bekannte, die Bekannte।', 'After der and die, one person: -e. der Bekannte, die Bekannte.', [
      'Der ___ heißt Karim. | Bekannte | Bekannter | Bekannten', 'Die ___ wohnt in Mainz. {একজন মহিলা~one woman} | Bekannte | Bekannter | Bekannten', 'Der ___ wartet im Zimmer. (krank) | Kranke | Kranker | Kranken',
    ]],
    ['ein পুরুষ → -er, eine মহিলা → -e।', 'ein, a man → -er; eine, a woman → -e.', [
      'Ein ___ hat mir den Job gegeben. | Bekannter | Bekannte | Bekanntes', 'Eine ___ von mir ist Ärztin. | Bekannte | Bekannter | Bekannten', 'Mein Chef ist ___. | Deutscher | Deutsche | Deutschen', 'Meine Lehrerin ist ___. | Deutsche | Deutscher | Deutschen', 'Sie ist mit einem ___ verheiratet. | Deutschen | Deutscher | Deutsche', 'Mein Onkel ist ein ___ von ihm. | Verwandter | Verwandte | Verwandtes', 'Er ist jetzt ___ bei der Stadt. (angestellt) | Angestellter | Angestellte | Angestellten',
    ]],
    ['বহুবচন: die, meine-র পরে -en, আর্টিকেল ছাড়া বা viele-র পরে -e।', 'Plural: -en after die and meine, -e without an article or after viele.', [
      'Die ___ trinken viel Kaffee. | Deutschen | Deutsche | Deutscher', 'Viele ___ waren auf der Feier. | Bekannte | Bekannten | Bekannter', 'Meine ___ leben in Sylhet. | Verwandten | Verwandte | Verwandter', 'Kinder zahlen fünf Euro, ___ zehn. | Erwachsene | Erwachsenen | Erwachsener',
    ]],
    ['Akkusativ আর Dativ-এ einen, dem, den-এর পরে -en।', 'In the Akkusativ and Dativ after einen, dem, den: -en.', [
      'Ich treffe einen alten ___. | Bekannten | Bekannter | Bekannte', 'Wir wohnen bei ___. | Verwandten | Verwandte | Verwandter', 'Die Schwester hilft dem ___. (krank) | Kranken | Kranke | Kranker',
    ]],
    ['etwas, nichts, viel → -es। alles → -e। আর বড় হাতের অক্ষর।', 'etwas, nichts, viel → -es. alles → -e. And a capital letter.', [
      'Hast du etwas ___ gehört? | Neues | Neue | neues | Neuen', 'Heute gibt es nichts ___. | Besonderes | Besondere | besonderes | Besonderen', 'Ich habe viel ___ über dich gehört. | Gutes | Gute | gutes | Guten', 'Alles ___ für die Prüfung! | Gute | Gutes | Guten | Guter', 'Ich möchte etwas ___ trinken. (kalt) | Kaltes | Kalte | Kalten | Kalter',
    ]],
  ],
  'b1-genitiv': [
    ['der আর das → des, শব্দের শেষে -s বা -es।', 'der and das → des, and the noun takes -s or -es.', [
      'Das ist das Büro ___ Chefs. | des | der | dem | den', 'Der Preis ___ Autos ist zu hoch. | des | der | das | dem', 'Die Farbe meines ___ ist schön. | Autos | Auto | Auten | Autoes', 'Am Ende des ___ bekomme ich Geld. | Monats | Monat | Monaten | Monate',
    ]],
    ['die আর বহুবচন → der, শব্দে কিছু জোড়ে না।', 'die and plural → der, nothing is added to the noun.', [
      'Das ist der Mann ___ Lehrerin. | der | des | die | den', 'Die Zimmer ___ Kinder sind klein. | der | des | die | den', 'Das ist das Haus meiner ___. | Eltern | Elterns | Eltere', 'der Mann → das Auto ___ | des Mannes | der Mann | des Mann | dem Mann', 'das Kind → der Name ___ | des Kindes | der Kindes | des Kind | dem Kind', 'die Leute → die Namen ___ | der Leute | des Leutes | den Leuten | die Leute',
    ]],
    ['ein, mein: der/das → eines, meines; die/বহুবচন → einer, meiner।', 'ein, mein: der/das → eines, meines; die/plural → einer, meiner.', [
      'Er ist der Sohn ___ Arztes. (ein) | eines | einer | einem | einen', 'Sie ist die Tochter ___ Freundin. (mein) | meiner | meines | meine | meinem', 'Das Zimmer ___ Bruders ist leer. (mein) | meines | meiner | meinem | meinen', 'Das ist die Meinung ___ Frau. (ein) | einer | eines | eine | einem', 'ein Mann → die Stimme ___ | eines Mannes | einer Mannes | einem Mann | eines Mann', 'ein Kind → das Bett ___ | eines Kindes | einer Kindes | einem Kind | eines Kind', 'meine Mutter → das Rezept ___ | meiner Mutter | meines Mutters | meine Mutter | meiner Mutters', 'Das sind Fragen ___ Leuten aus aller Welt. | von | der | des | den',
    ]],
    ['নাম হলে সামনে, শুধু -s, আর্টিকেল বা অ্যাপোস্ট্রফি ছাড়া।', 'A name goes first with just -s, no article and no apostrophe.', [
      'Das ist ___ Fahrrad. | Linas | Lina | Lina\'s | der Lina',
    ]],
    ['wegen = কারণে, trotz = সত্ত্বেও, während = চলাকালীন, statt = বদলে।', 'wegen = because of, trotz = in spite of, während = during, statt = instead of.', [
      '___ des Unfalls gibt es einen langen Stau. | Wegen | Trotz | Statt | Innerhalb', '___ der Kälte trägt er keine Jacke. | Trotz | Wegen | Statt | Innerhalb', '___ der Prüfung darf man nicht sprechen. | Während | Trotz | Statt | Außerhalb', '___ eines Autos kaufe ich ein Fahrrad. | Statt | Wegen | Während | Trotz', 'Wegen ___ Regens bleiben wir hier. | des | der | dem | den', 'Während ___ Pause trinke ich Tee. | der | des | die | den',
    ]],
    ['innerhalb = সময় বা জায়গার ভেতরে, außerhalb = বাইরে।', 'innerhalb = within a time or place, außerhalb = outside.', [
      'Sie müssen ___ einer Woche antworten. | innerhalb | außerhalb | trotz | wegen', 'Wir wohnen ___ der Stadt, in einem Dorf. | außerhalb | innerhalb | während | statt',
    ]],
  ],
  'b1-relativ': [
    ['সে নিজেই কর্তা → Nominativ: der, die, das, die।', 'It is the subject itself → Nominativ: der, die, das, die.', [
      'Der Mann, ___ dort sitzt, ist mein Vater. | der | den | dem | dessen', 'Die Frau, ___ hier arbeitet, ist nett. | die | der | das | den', 'Das Kind, ___ so laut lacht, heißt Mia. | das | die | der | dem', 'Die Leute, ___ oben wohnen, sind nie da. | die | der | denen | den',
    ]],
    ['sehen, kaufen, kennen … → Akkusativ। শুধু maskulin বদলায়: den।', 'sehen, kaufen, kennen … → Akkusativ. Only the masculine changes: den.', [
      'Der Film, ___ ich gesehen habe, war gut. | den | der | dem | das', 'Die Wohnung, ___ wir mieten, ist klein. | die | der | den | das', 'Das Buch, ___ du mir gegeben hast, ist spannend. | das | den | dem | die', 'Die Schuhe, ___ ich gekauft habe, sind zu klein. | die | den | der | denen',
    ]],
    ['helfen, danken, mit, bei, von → Dativ: dem, der, dem, denen।', 'helfen, danken, mit, bei, von → Dativ: dem, der, dem, denen.', [
      'Der Kollege, ___ ich helfe, ist neu. | dem | den | der | dessen', 'Die Freundin, mit ___ ich reise, heißt Sara. | der | die | dem | den', 'Das Kind, ___ der Ball gehört, weint. | dem | das | der | den', 'Die Freunde, bei ___ wir wohnen, kochen gut. | denen | die | den | deren',
    ]],
    ['যার → der আর das: dessen, die আর বহুবচন: deren।', 'whose → der and das: dessen, die and plural: deren.', [
      'Der Mann, ___ Auto kaputt ist, wartet hier. | dessen | deren | der | dem', 'Die Frau, ___ Sohn krank ist, ruft den Arzt. | deren | dessen | die | der', 'Das Kind, ___ Mutter arbeitet, bleibt bei Oma. | dessen | deren | das | dem', 'Die Nachbarn, ___ Hund bellt, sind weg. | deren | dessen | denen | die',
    ]],
    ['alles, etwas, nichts, das → was। জায়গা → wo।', 'alles, etwas, nichts, das → was. A place → wo.', [
      'Das ist alles, ___ ich habe. | was | das | wo | die', 'Gibt es etwas, ___ du nicht magst? | was | wo | dem | den', 'Das ist das Dorf, ___ ich geboren bin. | wo | was | das | den',
    ]],
    ['ক্রিয়া একদম শেষে।', 'The verb goes to the very end.', [
      'Das ist die Kollegin, die mir ___. | geholfen hat | hat geholfen | geholfen', 'Der Bus, der um acht ___, ist immer voll. | fährt | fahren | zu fahren',
    ]],
  ],
  'b1-reflexiv': [
    ['আর কোনো জিনিস নেই → Akkusativ: mich, dich, sich, uns, euch, sich।', 'No other object → Akkusativ: mich, dich, sich, uns, euch, sich.', [
      'Ich fühle ___ nicht gut. | mich | mir | sich | mein', 'Beeil ___, der Bus kommt! | dich | dir | sich | du', 'Lina freut ___ über die Blumen. | sich | sie | ihr | mich', 'Wir treffen ___ am Bahnhof. | uns | sich | wir | ihr', 'Wo habt ihr ___ kennengelernt? | euch | sich | uns | ihr', 'Meine Eltern freuen ___ auf uns. | sich | sie | ihnen | euch', 'Setzen Sie ___ bitte! | sich | Sie | Ihnen | euch',
    ]],
    ['সাথে আরেকটা জিনিস (die Hände, eine Jacke) → Dativ: mir, dir।', 'With another object (die Hände, eine Jacke) → Dativ: mir, dir.', [
      'Ich wasche ___ die Hände. | mir | mich | sich | mein', 'Putz ___ die Zähne! | dir | dich | sich | dein', 'Ich ziehe ___ eine Jacke an. | mir | mich | sich | ich', 'Kannst du ___ die Nummer merken? | dir | dich | sich | du', 'Ich kaufe ___ ein neues Handy. | mir | mich | sich | mein', 'Das kann ich ___ nicht leisten. | mir | mich | sich | ich',
    ]],
    ['auf = এখনও আসেনি, über = পেয়ে গেছ, um = চাকরি, für = আগ্রহ, bei = কার কাছে।', 'auf = still to come, über = already here, um = a job, für = interest, bei = to whom.', [
      'Ich freue mich ___ das Wochenende. Heute ist erst Montag. | auf | über | an | für', 'Danke! Ich freue mich sehr ___ dein Geschenk. | über | auf | für | um', 'Er bewirbt sich ___ eine Stelle. | um | nach | über | an', 'Interessierst du dich ___ Politik? | für | an | auf | über', 'Ich möchte mich ___ Chef beschweren. | beim | am | zum | im',
    ]],
    ['sich ঠিক ক্রিয়ার পরে; Perfekt সবসময় haben দিয়ে।', 'sich comes right after the verb; the Perfekt always takes haben.', [
      'Ich ___ mich sehr gefreut. | habe | bin | werde | war', 'Er hat ___. | sich beschwert | beschwert sich | sich beschweren',
    ]],
  ],
  'b1-indefinit': [
    ['man = সবাই, নিয়ম। ক্রিয়া সবসময় er-এর মতো।', 'man = people, a rule. The verb is always like er.', [
      'Hier darf ___ nicht rauchen. | man | jemand | niemanden | einen', 'In Deutschland ___ man früh zu Abend. | isst | essen | esst | esse', 'Wie ___ man das auf Deutsch? | sagt | sagen | sage | sagst', 'So viel Arbeit macht ___ krank. | einen | man | einem | jemand', 'Das kann ___ jeden Tag passieren. | einem | einen | man | niemand',
    ]],
    ['কর্তা: jemand, niemand।', 'The subject: jemand, niemand.', [
      '___ klopft an der Tür. | Jemand | Jemanden | Jemandem | Irgendwo', 'Ich rufe an, aber ___ geht ans Telefon. | niemand | niemanden | niemandem | nichts',
    ]],
    ['Akkusativ: -en। Dativ: -em।', 'Akkusativ: -en. Dativ: -em.', [
      'Suchen Sie ___? | jemanden | jemand | jemandem | niemand', 'Ich habe ___ gesehen, die Straße war leer. | niemanden | niemand | niemandem | jemandem', 'Kann ich mit ___ sprechen? | jemandem | jemanden | jemand | man', 'Sag es bitte ___! Es ist ein Geheimnis. | niemandem | niemanden | niemand | nirgendwo',
    ]],
    ['irgend- + wer (মানুষ), was (জিনিস), wo (জায়গা), wann (সময়), wie (উপায়)।', 'irgend- + wer (person), was (thing), wo (place), wann (time), wie (way).', [
      'Mein Schlüssel liegt ___ in der Wohnung. | irgendwo | irgendwann | irgendwer | irgendwas', 'Nicht heute, aber ___ möchte ich ein eigenes Haus haben. | irgendwann | irgendwo | irgendwer | irgendwas', 'Hast du Hunger? Wir kochen ___. | irgendwas | irgendwer | irgendwem | irgendwen', '___ hat mein Fahrrad genommen! | Irgendwer | Irgendwas | Irgendwann | Irgendwo', 'Keine Sorge, wir schaffen das ___. | irgendwie | irgendwer | irgendwas | irgendwo',
    ]],
    ['উল্টো: jemand → niemand, etwas → nichts, irgendwo → nirgendwo, irgendwann → nie।', 'Opposites: jemand → niemand, etwas → nichts, irgendwo → nirgendwo, irgendwann → nie.', [
      'Ich finde meine Brille ___. | nirgendwo | niemand | nichts | niemanden', 'Es ist dunkel, ich sehe ___. | nichts | niemand | nie wo | nirgends was', 'Er war noch ___ in Berlin. | nie | niemand | nichts | niemanden', 'Das ist ___ schwer! {একদম না~not at all} | gar nicht | gar nie | gar nichts', 'wer? wo? was? wann? wie? → irgendwer, irgendwo, irgendwas, irgendwann, ___ | irgendwie | irgendwohin | irgendjemand',
    ]],
  ],
  'b1-praeteritum': [
    ['নিয়মিত: মূল + te। ich আর er এক রূপ: machte।', 'Regular: stem + te. ich and er are the same: machte.', [
      'Ich ___ gestern Sport. (machen) | machte | machtet | macht | machten', 'Du ___ einen Fehler. (machen, {আগে~past}) | machtest | machtet | machst | machte', 'Wir ___ eine Pause. (machen, {আগে~past}) | machten | machtet | machen | machte', 'Ihr ___ viel Lärm. (machen, {আগে~past}) | machtet | machten | macht | machte', 'Er ___ zehn Jahre bei der Post. (arbeiten) | arbeitete | arbeitet | arbeiteten | arbeitte',
    ]],
    ['অনিয়মিত: স্বর বদলায়, ich আর er-এ কিছু জোড়ে না: ging।', 'Irregular: the vowel changes, no ending with ich and er: ging.', [
      'Er ___ allein nach Hause. (gehen) | ging | gingt | gehte | gingen', 'Du ___ ohne ein Wort. (gehen) | gingst | gehtest | ging | gingen', 'Wir ___ früh ins Bett. (gehen) | gingen | gingt | ging | gehten', 'Warum ___ ihr so spät? (gehen) | gingt | gingen | gingst | gehtet',
    ]],
    ['মিশ্র: স্বর বদলায় + te: denken → dachte, wissen → wusste, bringen → brachte।', 'Mixed: the vowel changes + te: denken → dachte, wissen → wusste, bringen → brachte.', [
      'Ich ___, du bist krank. (denken) | dachte | denkte | dacht | dachten', 'Du ___ nur an die Arbeit. (denken) | dachtest | dachtet | denktest | dachte', 'Wir ___ oft an euch. (denken) | dachten | dachte | denkten | dachtet', 'Ihr ___ wohl, das ist einfach. (denken) | dachtet | dachten | denktet | dachtest', 'wissen → er ___ | wusste | wisste | weißte', 'bringen → er ___ | brachte | bringte | brang',
    ]],
    ['এই রূপগুলো মুখস্থ, গল্প আর খবরে রোজ আসে।', 'Learn these forms by heart, stories and news are full of them.', [
      'kommen → er ___ | kam | kommte | kom', 'sehen → er ___ | sah | sehte | siehte', 'geben → er ___ | gab | gebte | gibte', 'finden → er ___ | fand | findete | fund', 'bleiben → er ___ | blieb | bleibte | blib', 'fahren → er ___ | fuhr | fahrte | fuhrte', 'sprechen → er ___ | sprach | sprechte | sprichte', 'schreiben → er ___ | schrieb | schreibte | schriebte', 'nehmen → er ___ | nahm | nehmte | nimmte', 'stehen → er ___ | stand | stehte | standte',
    ]],
    ['গল্প, খবর → Präteritum। মুখে → Perfekt; কিন্তু sein, haben, Modalverben মুখেও Präteritum।', 'Stories, news → Präteritum. Talking → Perfekt; but sein, haben and modal verbs are Präteritum in speech too.', [
      'Als Kind ___ ich nicht schwimmen. (können) | konnte | könnte | kannte | kann', 'Früher ___ es hier ein Kino. (geben) | gab | gibt | gebte | gaben', 'Gestern ___ wir viel Besuch. (haben) | hatten | hätten | hattet | habten',
    ]],
  ],
  'b1-plusquamperfekt': [
    ['haben-ক্রিয়া: hatte + Partizip II।', 'haben verbs: hatte + Partizip II.', [
      'Ich ___ schon gegessen, als er kam. | hatte | war | habe | hätte', 'Du ___ mir das nie erzählt. | hattest | warst | wurdest | hatte', 'Wir ___ das Haus gekauft, bevor die Preise stiegen. | hatten | waren | hattet | wurden', '___ ihr vorher schon Deutsch gelernt? | Hattet | Wart | Hatten | Werdet', 'Sie war traurig, weil sie die Prüfung nicht bestanden ___. | hatte | war | hätte | wurde',
    ]],
    ['sein-ক্রিয়া (যাওয়া, আসা, বদলানো): war + Partizip II।', 'sein verbs (going, coming, changing): war + Partizip II.', [
      'Er ___ schon nach Hause gegangen. | war | hatte | wurde | wird', 'Ich ___ gerade aufgestanden, als du anriefst. | war | hatte | wurde | werde', 'Du ___ schon eingeschlafen. | warst | hattest | wurdest | war', 'Wir ___ zu spät gekommen. | waren | hatten | wart | wurden', '___ ihr vorher schon einmal in Köln gewesen? | Wart | Hattet | Waren | Habt', 'Der Zug ___ schon abgefahren, als sie ankam. | war | hatte | wird | habe',
    ]],
    ['আগে ঘটেছে → Plusquamperfekt, পরে ঘটেছে → Präteritum।', 'What happened first → Plusquamperfekt, what came next → Präteritum.', [
      'Nachdem er gekocht hatte, ___ er. | aß | isst | gegessen | hat gegessen', 'Nachdem wir ___, gingen wir los. | gefrühstückt hatten | frühstücken | gefrühstückt waren', 'Ich fand den Schlüssel, den ich ___. | verloren hatte | verloren war | verliere', 'Er war müde, weil er schlecht ___. | geschlafen hatte | geschlafen war | schläft', 'Als ich ankam, ___ der Film schon angefangen. | hatte | war | wurde | hat',
    ]],
    ['Partizip II ঠিক Perfekt-এর মতো।', 'The Partizip II is the same as in the Perfekt.', [
      'Er hatte seinen Pass ___. (vergessen) | vergessen | vergaß | gevergessen | vergisst', 'Sie hatte lange ___. (warten) | gewartet | wartete | gewarten | warten', 'Der Laden hatte schon ___. (schließen) | geschlossen | geschließt | schloss | schließen', 'Wir waren schnell ___. (laufen) | gelaufen | gelauft | liefen | laufen',
    ]],
    ['Perfekt থেকে এক ধাপ পেছনে: habe → hatte, bin → war।', 'One step back from the Perfekt: habe → hatte, bin → war.', [
      'ich habe gelesen → ich ___ gelesen | hatte | war | hätte', 'er ist gefahren → er ___ gefahren | war | hatte | wurde', 'sie haben gewonnen → sie ___ gewonnen | hatten | waren | wurden',
    ]],
  ],
  'b1-futur': [
    ['werden: ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden।', 'werden: ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden.', [
      'Ich ___ dir helfen. | werde | wird | werdet | wirst', 'Du ___ das schaffen! | wirst | wirdst | wird | werdest', 'Es ___ morgen schneien. | wird | werden | wirst | wirdt', 'Wir ___ dich vermissen. | werden | werdet | wird | wirden', 'Ihr ___ die Stadt lieben. | werdet | werden | wirdet | wird', 'Meine Eltern ___ uns besuchen. | werden | werdet | wird | wirden', 'Wann ___ Sie uns antworten? | werden | werdet | wird | wirst',
    ]],
    ['Futur I = werden + Infinitiv, আর Infinitiv একদম শেষে।', 'Futur I = werden + Infinitiv, and the Infinitiv goes to the very end.', [
      'Ich werde dich nie ___. (vergessen) | vergessen | vergesse | zu vergessen | vergaß', 'Er wird bald ein Haus ___. | kaufen | gekauft | kauft | zu kaufen', 'Du wirst sehen, alles ___. | wird gut | gut wird | werden gut', 'Ich glaube, dass es morgen ___. | regnen wird | wird regnen | regnen werden', 'Futur I = werden + ___ | Infinitiv | Partizip II | zu + Infinitiv',
    ]],
    ['wohl, vielleicht, wahrscheinlich-এর সাথে werden মানে অনুমান।', 'With wohl, vielleicht, wahrscheinlich, werden shows a guess.', [
      'Er ist nicht da. Er wird wohl noch ___. | arbeiten | gearbeitet | arbeitet | zu arbeiten', 'Sie ___ wohl krank sein, sie war heute nicht im Kurs. | wird | werdet | wirst | wurde',
    ]],
    ['সময়ের শব্দ থাকলে Präsens-ই যথেষ্ট।', 'With a time word the Präsens is enough.', [
      'Wir ___ morgen nach Köln. (fahren, {সবচেয়ে সাধারণ~the most usual way}) | fahren | gefahren | zu fahren | fahre',
    ]],
    ['werden + Partizip II = Passiv; werden + বিশেষণ বা পেশা = হয়ে যাওয়া।', 'werden + Partizip II = passive; werden + adjective or job = to become.', [
      'Das Fahrrad wird gerade ___. | repariert | reparieren | reparierte | zu reparieren', 'Meine Tochter möchte Ärztin ___. | werden | wird | geworden | zu werden', 'Es ___ dunkel, wir gehen nach Hause. | wird | werden | wirst | worden',
    ]],
    ['ভবিষ্যৎ: werden। ইচ্ছা: wollen। ich will মানে "আমি চাই", "আমি করব" না।', 'Future: werden. A wish or plan: wollen. ich will means I want, not I will.', [
      '"Ich will gehen." heißt: ___ | {আমি যেতে চাই~I want to go} | {আমি যাব~I will go} | {আমি গিয়েছিলাম~I went}', '"Er wird schlafen." heißt: ___ | {সে ঘুমাবে~he will sleep} | {সে ঘুমাতে চায়~he wants to sleep} | {সে ঘুমিয়েছিল~he slept}', 'Ich verspreche dir, ich ___ pünktlich sein. | werde | würde | wurde | wird',
    ]],
  ],
  'b1-konjunktiv': [
    ['ich আর er একই: wäre, hätte, würde, könnte।', 'ich and er are the same: wäre, hätte, würde, könnte.', [
      'Ich ___ gern länger im Bett geblieben. | wäre | hätte | würde | war', 'Ich ___ gern einen Kaffee, bitte. | hätte | wäre | würde | hatte', 'Er ___ gern in Berlin leben. | würde | wäre | hätte | wurde', 'Vielleicht ___ sie dir morgen helfen. | könnte | hätte | wäre | konnte',
    ]],
    ['du: -st, ihr: -t, wir আর sie: -n।', 'du: -st, ihr: -t, wir and sie: -n.', [
      'Wenn du hier ___, wäre alles leichter. (sein) | wärst | wäre | wärt | warst', '___ du morgen Zeit für mich? (haben) | Hättest | Hättet | Hätte | Hätten', 'Was ___ du an meiner Stelle tun? | würdest | wärst | hättest | wurdest', '___ du bitte das Fenster schließen? | Könntest | Wärst | Hättest | Konntest', 'Wir ___ jetzt gern am Meer. | wären | hätten | würden | waren', 'Wir ___ gern die Speisekarte, bitte. | hätten | wären | würden | hatten', 'Mit mehr Geld ___ wir mehr reisen. | würden | wären | hätten | wurden', 'Wir ___ am Sonntag grillen, oder? | könnten | wären | hätten | könnte', 'Ihr ___ gute Eltern. | wärt | würdet | wärst | wäre', '___ ihr vielleicht einen Stift für mich? | Hättet | Wärt | Würdet | Hättest', 'Was ___ ihr mit einer Million machen? | würdet | wärt | hättet | würdest', '___ ihr bitte leiser sein? | Könntet | Wärt | Hättet | Könntest',
    ]],
    ['ভদ্র অনুরোধ: könnten, würden, hätten। পরামর্শ: sollte।', 'Polite requests: könnten, würden, hätten. Advice: sollte.', [
      '___ Sie mir bitte sagen, wo das Bad ist? | Könnten | Hätten | Wären | Sollten', 'Du hustest so viel. Du ___ zum Arzt gehen. | solltest | wärst | hättest | solltet',
    ]],
    ['সত্যি না হলে দুই পাশেই Konjunktiv II। অতীত হলে hätte বা wäre + Partizip II।', 'Not real → Konjunktiv II on both sides. Past → hätte or wäre + Partizip II.', [
      'Wenn ich Flügel ___, würde ich zu dir fliegen. | hätte | habe | wäre | würde', 'Wenn ich du ___, würde ich das nicht tun. | wäre | bin | hätte | würde', 'Ohne Stau ___ wir pünktlich gekommen. | wären | hätten | würden | waren', 'Du ___ mich fragen sollen! | hättest | wärst | würdest | hattest',
    ]],
  ],
  'b1-passiv': [
    ['Passiv = werden + Partizip II। werden কর্তার সাথে মেলে।', 'Passive = werden + Partizip II. werden agrees with the subject.', [
      'Hier ___ eine neue Schule gebaut. | wird | werden | ist | hat', 'Die Fenster ___ jede Woche geputzt. | werden | wird | sind | haben', 'Der Müll wird am Montag ___. (abholen) | abgeholt | abholen | abholt | geabholt', 'In Österreich wird auch Deutsch ___. (sprechen) | gesprochen | sprechen | gesprecht | spricht', 'Ich ___ oft gefragt, woher ich komme. | werde | bin | habe | wird', '___ du heute abgeholt? | Wirst | Werde | Hast | Wird',
    ]],
    ['অতীত: wurde + Partizip II।', 'Past: wurde + Partizip II.', [
      'Das Auto ___ gestern gestohlen. | wurde | würde | wird | worden', 'Die Häuser ___ 1950 gebaut. | wurden | wurde | werden | würden', 'Wann ___ du geboren? | wurdest | würdest | wirst | hast',
    ]],
    ['Perfekt: ist … Partizip II + worden (geworden না)।', 'Perfekt: ist … Partizip II + worden (not geworden).', [
      'Die Straße ist repariert ___. | worden | geworden | wurde | werden', 'Die Pakete ___ schon verschickt worden. | sind | haben | werden | ist', 'Ich bin nicht eingeladen ___. | worden | geworden | werden | wurde',
    ]],
    ['Modalverb: … Partizip II + werden, দুটোই শেষে।', 'Modal verb: … Partizip II + werden, both at the end.', [
      'Die Rechnung muss heute ___. | bezahlt werden | werden bezahlt | bezahlt worden | bezahlen werden', 'Das Formular ___ online ausgefüllt werden. | kann | wird | ist | hat', 'Hier darf nicht ___. | geraucht werden | rauchen werden | geraucht worden | werden geraucht',
    ]],
    ['কে করে: von + Dativ। যাকে করা হয়, সে হয় কর্তা (Nominativ)।', 'Who does it: von + Dativ. The one it is done to becomes the subject (Nominativ).', [
      'Das Buch wurde ___ einer Lehrerin geschrieben. | von | bei | mit | für', 'Der Patient wird von ___ Ärztin untersucht. | einer | eine | einem | einen', 'Aktiv: Sie wäscht den Wagen. Passiv: ___ Wagen wird gewaschen. | Der | Den | Dem | Des',
    ]],
    ['অবস্থা, কাজ শেষ: ist + Partizip II। কাজ চলছে: wird + Partizip II।', 'A state, the action is over: ist + Partizip II. The action is going on: wird + Partizip II.', [
      'Der Laden ___ seit gestern geschlossen. {অবস্থা~a state} | ist | wird | hat | wurde', 'Komm rein, die Tür ___ offen. | ist | wird | hat | wurde', 'Ruhe bitte! Hier ___ gerade gearbeitet. | wird | ist | hat | werden',
    ]],
  ],
  'b1-lassen': [
    ['ich lasse, du lässt, er lässt, wir lassen, ihr lasst, sie lassen।', 'ich lasse, du lässt, er lässt, wir lassen, ihr lasst, sie lassen.', [
      'Ich ___ mein Auto waschen. | lasse | lässt | lassen | lasst', '___ du dir die Haare schneiden? | Lässt | Lasst | Lasse | Lassen', 'Er ___ die Kinder draußen spielen. | lässt | lasst | lassen | lasse', 'Wir ___ das Dach reparieren. | lassen | lasst | lässt | lasse', 'Warum ___ ihr die Tür offen? | lasst | lässt | lassen | lasse', 'Meine Eltern ___ mich nicht allein reisen. | lassen | lasst | lässt | lasse',
    ]],
    ['Präteritum: ich ließ, du ließt, er ließ, wir ließen, ihr ließt, sie ließen।', 'Präteritum: ich ließ, du ließt, er ließ, wir ließen, ihr ließt, sie ließen.', [
      'Ich ___ gestern den Schlüssel im Büro. | ließ | ließen | lasste | lasse', 'Du ___ mich damals allein. | ließt | ließen | lasstest | ließ', 'Wir ___ damals alles stehen. | ließen | ließt | lassten | ließ',
    ]],
    ['lassen + Infinitiv, zu ছাড়া, Infinitiv শেষে।', 'lassen + infinitive without zu, the infinitive goes last.', [
      'Ich lasse mir einen Anzug ___. | machen | zu machen | gemacht | macht', 'Lass mich bitte ___! | ausreden | auszureden | ausgeredet | redest aus', 'Wir müssen den Herd reparieren ___. | lassen | gelassen | zu lassen | lasst',
    ]],
    ['অন্যকে দিয়ে করানো: lassen। নিজে করা: শুধু ক্রিয়া।', 'Someone else does it: lassen. You do it yourself: just the verb.', [
      'Ich ___. {নাপিত কাটে~the hairdresser does it} | lasse mir die Haare schneiden | schneide mir die Haare | habe mir die Haare geschnitten', 'Ich ___. {আমি নিজে করি~I do it myself} | repariere das Rad | lasse das Rad reparieren | will das Rad reparieren lassen', '"Sie lässt ihn schlafen." heißt hier: ___ | erlauben | aufhören | vergessen | mitnehmen',
    ]],
    ['Lass = এক বন্ধুকে, Lasst = কয়েকজনকে, Lassen Sie = আপনি।', 'Lass = to one friend, Lasst = to several friends, Lassen Sie = formal.', [
      '___ das, Karim! Das nervt! | Lass | Lasst | Lässt | Lassen', 'Kinder, ___ den Hund in Ruhe! | lasst | lass | lässt | lassen', 'Frau Weber, ___ Sie sich bitte Zeit! | lassen | lasst | lass | lässt',
    ]],
    ['Perfekt: সাথে আরেকটা ক্রিয়া থাকলে lassen, একা হলে gelassen।', 'Perfekt: with a second verb lassen, alone gelassen.', [
      'Ich habe meine Jacke im Zug ___. | gelassen | gelasst | geließ | gelässt', 'Er hat sein Handy reparieren ___. | lassen | gelassen | gelasst | ließ', 'Das lässt sich ___! {এটা করা যায়~it can be done} | machen | gemacht | zu machen | macht',
    ]],
  ],
  'b1-verben-praep': [
    ['auf + Akkusativ: warten auf, achten auf, sich freuen auf।', 'auf + Akkusativ: warten auf, achten auf, sich freuen auf.', [
      'Wir warten ___ den Arzt. | auf | für | an | über', 'Achten Sie bitte ___ die Stufe! | auf | an | über | für', 'Ich warte auf ___ Bus. | den | dem | der | das',
    ]],
    ['an + Akkusativ: denken an, sich erinnern an। teilnehmen an + Dativ।', 'an + Akkusativ: denken an, sich erinnern an. teilnehmen an + Dativ.', [
      'Ich denke oft ___ meine Familie. | an | auf | über | von', 'Kannst du dich ___ den Lehrer erinnern? | an | auf | über | um', 'Zehn Leute nehmen ___ dem Kurs teil. | an | in | bei | auf', 'Ich denke an ___. | dich | dir | du | dein',
    ]],
    ['um + Akkusativ: sich kümmern um, bitten um, sich bewerben um।', 'um + Akkusativ: sich kümmern um, bitten um, sich bewerben um.', [
      'Oma kümmert sich ___ das Baby. | um | für | über | an', 'Darf ich Sie ___ Hilfe bitten? | um | für | nach | über',
    ]],
    ['über + Akkusativ: sprechen über, sich ärgern über, lachen über।', 'über + Akkusativ: sprechen über, sich ärgern über, lachen über.', [
      'Wir müssen ___ das Geld sprechen. | über | an | auf | um', 'Alle lachen ___ den Witz. | über | auf | an | um',
    ]],
    ['für + Akkusativ: sich interessieren für, danken für।', 'für + Akkusativ: sich interessieren für, danken für.', [
      'Mein Sohn interessiert sich ___ Tiere. | für | an | auf | über', 'Danke ___ die Einladung! | für | über | auf | um',
    ]],
    ['von, vor, nach, zu, mit + Dativ।', 'von, vor, nach, zu, mit + Dativ.', [
      'Ich träume ___ einem Haus am Meer. | von | über | an | nach', 'Hast du Angst ___ Hunden? | vor | von | für | über', 'Jemand hat ___ dir gefragt. | nach | um | für | über', '___ meinen Aufgaben gehört auch das Telefon. | Zu | An | Nach | Für', 'Wann fängst du ___ der Arbeit an? | mit | von | auf | zu', 'Sie hat Angst vor ___ Prüfung. | der | die | den | das', 'Er fragt nach ___ Weg. | dem | den | der | das',
    ]],
    ['যে ক্রিয়া, তার নিজের preposition।', 'Each verb has its own preposition.', [
      'sich kümmern ___ | um | für | auf | nach', 'träumen ___ | von | nach | für | um', 'teilnehmen ___ | an | bei | auf | zu',
    ]],
  ],
  'b1-da-wo': [
    ['জিনিস: wo- দিয়ে প্রশ্ন, স্বরের আগে wor-: worauf, woran, worüber।', 'Things: ask with wo-, before a vowel wor-: worauf, woran, worüber.', [
      '___ wartest du? Auf den Bus. | Worauf | Worüber | Woran | Auf wen', '___ denkst du? An den Urlaub. | Woran | Worauf | An wen | Worüber', '___ lacht ihr? Über den Film. | Worüber | Woran | Über wen | Wofür', '___ interessierst du dich? Für Musik. | Wofür | Für wen | Worum | Woran', '___ fährst du zur Arbeit? Mit dem Rad. | Womit | Mit wem | Wovon | Worüber', '___ träumst du? Von einem Haus. | Wovon | Von wem | Womit | Wofür',
    ]],
    ['মানুষ: preposition + wen বা wem।', 'People: preposition + wen or wem.', [
      '___ wartest du? Auf meine Schwester. | Auf wen | Worauf | Auf wem | Auf wer', '___ denkst du? An Lina. | An wen | Woran | An wem | An wer', '___ redet ihr? Über den neuen Chef. | Über wen | Worüber | Über wem | Über wer', '___ ist das Geschenk? Für Oma. | Für wen | Wofür | Für wem | Für wer', '___ gehst du ins Kino? Mit Sara. | Mit wem | Womit | Mit wen | Mit wer', '___ hast du das gehört? Von Karim. | Von wem | Wovon | Von wen | Von wer',
    ]],
    ['জিনিসের বদলে da-, স্বরের আগে dar-: darauf, daran, darüber।', 'da- replaces a thing, before a vowel dar-: darauf, daran, darüber.', [
      'Der Urlaub? Ich freue mich schon ___! | darauf | auf ihn | daran | dafür', 'Der Termin? ___ habe ich gar nicht gedacht! | Daran | An ihn | Darauf | Davon', 'Das Problem? Wir haben lange ___ gesprochen. | darüber | über es | daran | dafür', 'Fußball? Ich interessiere mich nicht ___. | dafür | für ihn | daran | darfür', 'Mein neues Handy? Ich bin sehr zufrieden ___. | damit | mit ihm | davon | darmit', 'Der Kuchen ist lecker. Möchtest du ein Stück ___? | davon | von ihm | damit | darvon',
    ]],
    ['মানুষের বদলে: preposition + ihn, sie, ihm, ihr।', 'Instead of a person: preposition + ihn, sie, ihm, ihr.', [
      'Mein Bruder kommt. Ich warte ___. | auf ihn | darauf | auf ihm | auf er', 'Kennst du Lina? Ich denke oft ___. | an sie | daran | an ihr | an ihn', 'Das ist Karim. Ich arbeite ___. | mit ihm | damit | mit ihn | mit er', 'Sara ist weg. Ich habe nichts ___ gehört. | von ihr | davon | von sie | von ihm',
    ]],
    ['পরে dass বা zu-এর বাক্য এলে সামনে da-শব্দ থাকে।', 'If a dass clause or zu follows, the da- word announces it.', [
      'Ich freue mich ___, dass du kommst. | darauf | auf | worauf | auf das', 'Denk ___, die Tür zu schließen! | daran | an | woran | darüber',
    ]],
  ],
  'b1-partizip': [
    ['Partizip II বিশেষণ: কাজ শেষ, "করা হয়েছে এমন"। শেষে বিশেষণের অক্ষর।', 'Partizip II as an adjective: the action is over. Add the adjective ending.', [
      'Er hat ein ___ Bein. (brechen) | gebrochenes | brechendes | gebrochene | gebrochen', 'Das ___ Bein tut weh. (brechen) | gebrochene | gebrochenes | brechende | gebrochen', 'Ich esse ein ___ Ei. (kochen) | gekochtes | kochendes | gekochte | gekocht', 'Das ___ Wasser ist schon kalt. (kochen) | gekochte | kochende | gekochtes | gekocht', 'Er steht vor der ___ Tür. (schließen) | geschlossenen | schließenden | geschlossene | geschlossen', 'Die ___ Tür ist aus Holz. (schließen) | geschlossene | geschlossenen | schließende | geschlossen', 'Der ___ Schlüssel ist wieder da! (verlieren) | verlorene | verlierende | verlorener | verloren', 'Die ___ Bücher sind da. (bestellen) | bestellten | bestellenden | bestellte | bestellt', 'Sie kauft ein ___ Fahrrad. (reparieren) | repariertes | reparierendes | reparierte | repariert',
    ]],
    ['Partizip I = Infinitiv + d: কাজ এখন চলছে।', 'Partizip I = infinitive + d: the action is going on now.', [
      'Vorsicht mit dem ___ Wasser! {এখন ফুটছে~boiling now} (kochen) | kochenden | gekochten | kochende | kochend', 'Leg die Nudeln ins ___ Wasser! {এখন ফুটছে~boiling now} (kochen) | kochende | gekochte | kochenden | kochend', 'Weck das ___ Kind nicht! (schlafen) | schlafende | geschlafene | schlafendes | schlafend', 'Der ___ Schnee sieht schön aus. {এখন পড়ছে~falling now} (fallen) | fallende | gefallene | fallender | fallend', 'Der ___ Schnee liegt auf dem Dach. {আগে পড়েছে~already on the ground} (fallen) | gefallene | fallende | gefallener | gefallen', 'Alle hören dem ___ Mann zu. (singen) | singenden | gesungenen | singende | singend',
    ]],
    ['ক্রিয়ার পরে একা থাকলে কোনো অক্ষর জোড়ে না।', 'Alone after the verb there is no ending.', [
      'Mein Bein ist ___. (brechen) | gebrochen | gebrochenes | gebrochene | brechend', 'Der Laden ist leider schon ___. (schließen) | geschlossen | geschlossener | geschlossene | schließend', 'Das Fahrrad ist wieder ___. (reparieren) | repariert | repariertes | reparierte | reparierend',
    ]],
    ['Partizip II: ge- … -t বা ge- … -en; be-, ver- আর -ieren-এ ge- নেই।', 'Partizip II: ge- … -t or ge- … -en; no ge- with be-, ver- and -ieren.', [
      'verlieren → ___ | verloren | geverloren | verliert', 'bestellen → ___ | bestellt | gebestellt | bestellen', 'kochen → ___ | gekocht | gekochen | kocht', 'schließen → ___ | geschlossen | geschließt | schlossen',
    ]],
  ],
  'b1-kausal': [
    ['weil, da → ক্রিয়া শেষে। কারণ বলে।', 'weil, da → verb at the end. They give the reason.', [
      'Ich lerne Deutsch, ___ ich in Koblenz lebe. | weil | denn | deshalb | trotzdem', 'Sie bleibt im Bett, weil sie Fieber ___. | hat | habe | haben | gehabt', 'Er ist müde, weil er schlecht ___. | geschlafen hat | hat geschlafen | geschlafen | schlafen hat', '___ es stark regnete, blieben wir zu Hause. | Da | Denn | Deshalb | Trotzdem',
    ]],
    ['denn → গোনে না, তারপর সাধারণ ক্রম: কর্তা, ক্রিয়া।', 'denn → does not count, then normal order: subject, verb.', [
      'Ich nehme den Bus, ___ mein Auto ist kaputt. | denn | weil | deshalb | obwohl', 'Er kommt nicht, denn ___. | er ist krank | ist er krank | er krank ist',
    ]],
    ['deshalb → ফল, ক্রিয়া ঠিক পরে।', 'deshalb → the result, the verb comes right after it.', [
      'Mein Auto ist kaputt, ___ nehme ich den Bus. | deshalb | weil | denn | obwohl', 'Ich habe Hunger, deshalb ___. | koche ich | ich koche | ich kochen', 'Der Zug hatte Verspätung. ___ kam ich zu spät. | Deshalb | Weil | Obwohl | Denn',
    ]],
    ['obwohl → বাধা সত্ত্বেও, ক্রিয়া শেষে।', 'obwohl → in spite of an obstacle, verb at the end.', [
      'Er geht schwimmen, ___ das Wasser kalt ist. | obwohl | trotzdem | deshalb | denn', '___ sie wenig Geld hat, reist sie viel. | Obwohl | Trotzdem | Deshalb | Denn', 'Er isst noch ein Stück, obwohl er satt ___. | ist | sein | sind | hat',
    ]],
    ['trotzdem → তবুও, ক্রিয়া ঠিক পরে।', 'trotzdem → nevertheless, the verb comes right after it.', [
      'Das Wasser ist kalt, ___ geht er schwimmen. | trotzdem | obwohl | weil | denn', 'Ich war müde, trotzdem ___. | habe ich gelernt | ich habe gelernt | ich gelernt habe', 'Die Wohnung ist klein. ___ fühlen wir uns hier wohl. | Trotzdem | Obwohl | Weil | Denn',
    ]],
    ['উপবাক্য আগে এলে তারপরেই মূল বাক্যের ক্রিয়া।', 'If the clause comes first, the main verb follows right after it.', [
      'Weil ich krank bin, ___ zu Hause. | bleibe ich | ich bleibe | bleiben ich', 'Obwohl es spät ist, ___ noch. | arbeitet sie | sie arbeitet | sie arbeiten',
    ]],
    ['কারণ নাকি ফল? weil আর denn কারণের আগে, deshalb ফলের আগে।', 'Reason or result? weil and denn stand before the reason, deshalb before the result.', [
      'Ich ziehe um. {কারণ: ভাড়া বেশি~reason: the rent is too high} → Ich ziehe um, ___ | weil die Miete zu hoch ist | deshalb ist die Miete zu hoch | obwohl die Miete zu hoch ist', 'Es ist glatt. {ফল: আস্তে চালাও~result: drive slowly} → Es ist glatt, ___ | deshalb fahre ich langsam | weil ich langsam fahre | obwohl ich langsam fahre', 'Warum lachst du? ___ | Weil du so lustig bist! | Deshalb bist du so lustig! | Obwohl du so lustig bist!',
    ]],
  ],
  'b1-temporal': [
    ['অতীতে একবার বা একটা সময়কাল: als।', 'Once in the past or one period: als.', [
      '___ ich ein Kind war, hatten wir keinen Fernseher. | Als | Wenn | Wann | Bis', 'Ich war sehr froh, ___ ich den Brief bekam. | als | wenn | wann | ob',
    ]],
    ['বারবার, এখন বা ভবিষ্যতে: wenn। প্রশ্নে: wann।', 'Every time, now or in the future: wenn. In questions: wann.', [
      'Immer ___ ich Zeit hatte, besuchte ich Oma. | wenn | als | wann | bis', '___ du morgen ankommst, hole ich dich ab. | Wenn | Als | Wann | Seit', '___ beginnt der Kurs? | Wann | Wenn | Als | Bis',
    ]],
    ['bevor = আগে, nachdem = পরে (এক ধাপ পেছনের কাল)।', 'bevor = before, nachdem = after (with the tense one step back).', [
      '___ du gehst, mach bitte das Licht aus! | Bevor | Nachdem | Seit | Als', 'Lies alles genau, ___ du unterschreibst! | bevor | nachdem | seitdem | als', '___ wir gegessen hatten, tranken wir Tee. | Nachdem | Während | Seit | Ob', 'Nachdem er ___, rief er mich an. | angekommen war | ankommt | ankommen war',
    ]],
    ['während = একই সময়ে।', 'während = at the same time.', [
      '___ ich dusche, macht er Frühstück. | Während | Nachdem | Als | Ob', 'Man darf nicht telefonieren, ___ man Auto fährt. | während | seitdem | nachdem | als',
    ]],
    ['seit, seitdem = তখন থেকে এখনও। বর্তমান কাল।', 'seit, seitdem = since then and still today. Use the present tense.', [
      '___ ich in Deutschland lebe, trinke ich viel Kaffee. | Seit | Bis | Als | Bevor', 'Es geht mir besser, ___ ich Sport mache. | seitdem | nachdem | ob | als',
    ]],
    ['bis = যতক্ষণ না, sobald = হওয়ার সাথে সাথে।', 'bis = until, sobald = as soon as.', [
      'Warte hier, ___ ich zurückkomme! | bis | seit | als | nachdem', 'Es dauert noch eine Stunde, ___ das Essen fertig ist. | bis | seit | als | nachdem', 'Ich schreibe dir sofort, ___ ich im Hotel bin. | sobald | seit | als | ob',
    ]],
    ['উপবাক্যে ক্রিয়া শেষে, তারপরেই মূল ক্রিয়া।', 'The verb goes to the end of the clause, then the main verb follows.', [
      'Als ich nach Hause ___, war niemand da. | kam | komme | ich kam | gekommen', 'Wenn ich fertig bin, ___ dich an. | rufe ich | ich rufe | anrufe ich', 'Bevor wir essen, ___ die Hände. | waschen wir uns | wir waschen uns | uns waschen wir',
    ]],
    ['als আর wenn: অতীতে একবার? als। প্রতিবার? wenn।', 'als and wenn: once in the past? als. Every time? wenn.', [
      'Jedes Mal, ___ es klingelte, bellte der Hund. | wenn | als | wann | bis', '___ ich dich zum ersten Mal sah, habe ich gelacht. | Als | Wenn | Wann | Seit',
    ]],
  ],
  'b1-kondition': [
    ['wenn = হলে, সম্ভব। দুই পাশেই সাধারণ কাল।', 'wenn = if, it is possible. Normal tense on both sides.', [
      '___ es morgen schön ist, gehen wir an den Rhein. | Wenn | Ob | Sonst | Als', 'Wenn du willst, ___ ich mit. | komme | kam | gekommen | kommen', 'Wenn du nicht ___, wirst du die Prüfung nicht bestehen. | lernst | lernen | gelernt | würdest lernen',
    ]],
    ['falls = যদি কোনোভাবে হয়, হয়তো হবে না।', 'falls = in case, perhaps it will not happen.', [
      '___ jemand anruft, ich bin im Garten. | Falls | Sonst | Ob | Als', 'Nimm etwas zu essen mit, ___ du Hunger bekommst. | falls | sonst | ob | denn', 'Falls Sie Fragen ___, rufen Sie uns an. | haben | hat | habt | gehabt',
    ]],
    ['sonst = নইলে, ক্রিয়া ঠিক পরে।', 'sonst = otherwise, the verb comes right after it.', [
      'Zieh dich warm an, ___ wirst du krank! | sonst | falls | wenn | ob', 'Ich brauche einen Wecker, sonst ___ zu lange. | schlafe ich | ich schlafe | ich schlafen',
    ]],
    ['সত্যি না, এখন: দুই পাশে Konjunktiv II।', 'Not real, now: Konjunktiv II on both sides.', [
      'Wenn ich ein Auto hätte, ___ ich dich abholen. | würde | werde | wurde | wäre', 'Wenn ich mehr Zeit ___, würde ich Gitarre lernen. | hätte | habe | hatte | wäre', 'Wenn das Zimmer nicht so teuer ___, würde ich es nehmen. | wäre | ist | war | hätte', 'Was würdest du tun, wenn du im Lotto ___? | gewinnen würdest | gewonnen | gewinnst du | gewinnen',
    ]],
    ['সত্যি না, অতীত: hätte বা wäre + Partizip II।', 'Not real, past: hätte or wäre + Partizip II.', [
      'Wenn ich das gewusst ___, wäre ich nicht gekommen. | hätte | wäre | würde | habe', 'Wenn du früher aufgestanden ___, hättest du den Bus bekommen. | wärst | hättest | würdest | bist',
    ]],
    ['wenn ছাড়া: ক্রিয়া ১ নম্বরে।', 'Without wenn: the verb goes to position 1.', [
      '___ du Lust, komm einfach mit! | Hast | Wenn | Falls | Sonst', '___ es regnen, nehmen wir ein Taxi. | Sollte | Wenn | Falls | Sonst',
    ]],
    ['ob = কি না, wenn = যদি।', 'ob = whether, wenn = if (condition).', [
      'Ich weiß nicht, ___ er heute kommt. | ob | wenn | falls | sonst', 'Ich freue mich, ___ er heute kommt. | wenn | ob | sonst | als',
    ]],
    ['কতটা সম্ভব, শুনে বোঝো।', 'Hear how likely it is.', [
      '"Wenn ich Zeit habe, komme ich." → ___ | {হয়তো আসব~I may come} | {আসতে পারব না~I cannot come} | {আসিনি~I did not come}', '"Wenn ich Zeit hätte, würde ich kommen." → ___ | {সময় নেই, আসব না~no time, I will not come} | {হয়তো আসব~I may come} | {এসেছিলাম~I came}',
    ]],
  ],
  'b1-infinitiv': [
    ['Lust, Zeit, Angst haben আর es ist + বিশেষণ → zu।', 'Lust, Zeit, Angst haben and es ist + adjective → zu.', [
      'Hast du Lust, heute Abend ___? | zu tanzen | tanzen | getanzt | tanzt', 'Ich habe keine Zeit, ___. | zu kochen | kochen | gekocht | koche', 'Es ist schwer, eine Wohnung ___. | zu finden | finden | gefunden | findet', 'Es ist verboten, hier ___. | zu parken | parken | geparkt | parkt',
    ]],
    ['versuchen, vergessen, anfangen, hoffen, versprechen → zu।', 'versuchen, vergessen, anfangen, hoffen, versprechen → zu.', [
      'Er hat vergessen, die Tür ___. | zu schließen | schließen | geschlossen | schließt', 'Ich hoffe, bald gut Deutsch ___. | zu sprechen | sprechen | gesprochen | spreche', 'Sie hat angefangen, Gitarre ___. | zu lernen | lernen | gelernt | lernt',
    ]],
    ['Modalverben, gehen, lernen, lassen, sehen, hören → zu ছাড়া।', 'Modal verbs, gehen, lernen, lassen, sehen, hören → without zu.', [
      'Ich muss heute lange ___. | arbeiten | zu arbeiten | gearbeitet | arbeite', 'Wir gehen jetzt ___. | einkaufen | einzukaufen | eingekauft | zu einkaufen', 'Hörst du die Vögel ___? | singen | zu singen | gesungen | singt', 'Mein Kind lernt gerade ___. | schwimmen | zu schwimmen | geschwommen | schwimmt',
    ]],
    ['Trennbar ক্রিয়া: zu মাঝখানে, এক শব্দ।', 'Separable verbs: zu goes in the middle, one word.', [
      'Vergiss nicht, mich ___! (anrufen) | anzurufen | zu anrufen | anrufen | angerufen', 'Ich habe keine Lust, so früh ___. (aufstehen) | aufzustehen | zu aufstehen | aufstehen | aufstehen zu', 'Es ist wichtig, das Formular ___. (ausfüllen) | auszufüllen | zu ausfüllen | ausfüllen | ausgefüllt',
    ]],
    ['nicht brauchen … zu = দরকার নেই।', 'nicht brauchen … zu = not need to.', [
      'Sie brauchen nicht ___. | zu warten | warten | gewartet | wartet', 'Du ___ keine Angst zu haben. | brauchst | musst | sollst | darfst', 'Ich muss nicht kochen. = Ich ___ nicht zu kochen. | brauche | muss | will | kann',
    ]],
    ['একই মানুষ → zu, আলাদা মানুষ → dass।', 'The same person → zu, different people → dass.', [
      'Ich hoffe, ___. {তুমি আসবে~you will come} | dass du kommst | zu kommen | du zu kommen', 'Ich hoffe, ___. {আমি পাস করব~I will pass} | die Prüfung zu bestehen | die Prüfung bestehen | dass die Prüfung bestehen', 'Er hat mir versprochen, pünktlich ___. | zu sein | sein | ist | gewesen',
    ]],
  ],
  'b1-final': [
    ['একই মানুষ: um … zu + Infinitiv।', 'The same person: um … zu + infinitive.', [
      'Ich gehe zur Bank, ___ Geld zu holen. | um | damit | dass | weil', 'Er lernt viel, um die Prüfung ___. | zu bestehen | bestehen | besteht | bestanden', 'Ich stehe früh auf, um den Zug nicht ___. | zu verpassen | verpassen | verpasst | verpasse', 'Sie macht das Fenster auf, um frische Luft ___. (hereinlassen) | hereinzulassen | zu hereinlassen | hereinlassen | hereingelassen',
    ]],
    ['আলাদা মানুষ বা কর্তা: damit, ক্রিয়া শেষে।', 'A different person or subject: damit, verb at the end.', [
      'Ich schreibe es auf, ___ du es nicht vergisst. | damit | um | ohne | statt', 'Sprich bitte lauter, ___ alle dich hören! | damit | um | statt | ohne', 'Wir sparen, damit unsere Kinder ___. | studieren können | können studieren | zu studieren | studieren zu können', 'Ich mache leise, damit das Baby ___. | nicht aufwacht | nicht aufzuwachen | wacht nicht auf',
    ]],
    ['ohne … zu = না করে।', 'ohne … zu = without doing.', [
      'Er ging, ___ sich zu verabschieden. | ohne | damit | dass | weil', 'Man kann nicht reisen, ohne Geld ___. | auszugeben | ausgeben | zu ausgeben | ausgegeben', 'Sie hat unterschrieben, ohne den Vertrag ___. | zu lesen | lesen | gelesen | liest',
    ]],
    ['statt … zu = না করে তার বদলে।', 'statt … zu = instead of doing.', [
      '___ zu helfen, sitzt er auf dem Sofa. | Statt | Damit | Dass | Weil', 'Statt zu ___, bestellen wir heute eine Pizza. | kochen | gekocht | kocht | koche',
    ]],
    ['ছোট করে: zum + ক্রিয়া থেকে বানানো বিশেষ্য (বড় হাতের অক্ষর)।', 'Short: zum + a noun made from the verb (capital letter).', [
      'Ich brauche einen Stift zum ___. | Schreiben | schreiben | geschrieben | zu schreiben', 'Hast du etwas ___ Trinken? | zum | um | damit | zur',
    ]],
    ['Wozu? প্রশ্নের উত্তর লক্ষ্য: um … zu বা damit। Warum?-এর উত্তর কারণ: weil।', 'Wozu? asks for the goal: um … zu or damit. Warum? asks for the reason: weil.', [
      'Wozu lernst du Deutsch? ___ | Um hier zu arbeiten. | Weil hier zu arbeiten. | Ohne hier zu arbeiten.', 'Ich lerne, ___ ich morgen eine Prüfung habe. | weil | um | damit | ohne', 'Ich lerne, ___ die Prüfung zu schaffen. | um | weil | damit | denn',
    ]],
    ['দুই বাক্যের কর্তা মিলিয়ে দেখো।', 'Compare the subjects of the two parts.', [
      'Ich rufe dich an, damit ___. {তুমি জানো~you know} | du Bescheid weißt | Bescheid zu wissen | du weißt Bescheid', 'Ich rufe an, um ___. {আমি জানব~I find out} | den Termin zu erfahren | ich den Termin erfahre | den Termin erfahren',
    ]],
  ],
  'b1-folge': [
    ['sodass = ফল, এক শব্দ, ক্রিয়া শেষে।', 'sodass = the result, one word, verb at the end.', [
      'Der Zug fiel aus, ___ ich ein Taxi nehmen musste. | sodass | damit | indem | um', 'Es regnete stark, sodass wir nass ___. | wurden | werden zu | geworden | wir wurden', 'Die Musik war laut, ___ niemand schlafen konnte. | sodass | damit | indem | um',
    ]],
    ['so + বিশেষণ, dass = এতটাই যে।', 'so + adjective, dass = so … that.', [
      'Der Kaffee ist ___ heiß, dass ich ihn nicht trinken kann. | so | zu | sehr | dadurch', 'Sie sprach so leise, ___ ich nichts verstand. | dass | als | damit | indem', 'Ich war so müde, dass ich im Bus ___. | eingeschlafen bin | bin eingeschlafen | einschlafen | eingeschlafen habe', 'Es gab ___ viel Essen, dass etwas übrig blieb. | so | zu | sehr | sodass',
    ]],
    ['zu + বিশেষণ, um … zu = এত বেশি যে হয় না।', 'zu + adjective, um … zu = too … to.', [
      'Er ist ___ jung, um Auto zu fahren. | zu | so | sehr | sodass', 'Es ist zu spät, um noch ___. | anzurufen | anrufen | zu anrufen | angerufen', 'Die Tasche ist zu klein, ___ alles einzupacken. | um | dass | damit | sodass',
    ]],
    ['indem = এই কাজটা করে (কীভাবে?), ক্রিয়া শেষে।', 'indem = by doing (how?), verb at the end.', [
      'Man bleibt gesund, ___ man sich viel bewegt. | indem | sodass | damit | um', 'Du kannst Geld sparen, ___ du selbst kochst. | indem | sodass | damit | bis', 'Ich lerne Wörter, indem ich sie laut ___. | sage | sagen | zu sagen | ich sage',
    ]],
    ['dadurch, dass = এর মাধ্যমে।', 'dadurch, dass = through the fact that.', [
      'Er wurde ___ bekannt, dass er ein Buch schrieb. | dadurch | damit | darauf | sodass', 'Dadurch, ___ wir umgezogen sind, habe ich einen kurzen Weg. | dass | damit | indem | um',
    ]],
    ['damit = চাই (লক্ষ্য), sodass = হয়ে গেছে (ফল)।', 'damit = I want it (goal), sodass = it happened (result).', [
      'Ich mache das Licht an, ___ du besser siehst. {আমি চাই~I want it} | damit | sodass | indem | um', 'Das Licht ging aus, ___ wir nichts mehr sahen. {হয়ে গেল~it just happened} | sodass | damit | indem | um',
    ]],
    ['প্রশ্ন দেখে শব্দ: Wie sehr? → so … dass। Wie? → indem। Wodurch? → dadurch, dass।', 'The question shows the word: Wie sehr? → so … dass. Wie? → indem. Wodurch? → dadurch, dass.', [
      'Wie sehr hast du gelacht? ___ | So sehr, dass ich weinte. | Sodass ich weinte. | Indem ich weinte.', 'Wie hast du das gelernt? ___ | Indem ich viel geübt habe. | Sodass ich viel geübt habe. | Damit ich viel geübt habe.', 'Wodurch spart er? Dadurch, dass er mit dem Rad ___. | fährt | fahren | er fährt | zu fahren',
    ]],
  ],
  'b1-zweiteilig': [
    ['sowohl … als auch = এটাও, ওটাও।', 'sowohl … als auch = both … and.', [
      'Sie spricht ___ Deutsch als auch Türkisch. | sowohl | weder | entweder | zwar', 'Ich mag sowohl Fisch ___ Fleisch. | als auch | noch | oder | sondern auch',
    ]],
    ['nicht nur …, sondern auch = শুধু এটা না, ওটাও।', 'nicht nur …, sondern auch = not only … but also.', [
      'Er ist nicht nur nett, ___ lustig. | sondern auch | als auch | aber auch nicht | noch', 'Das Handy ist ___ schön, sondern auch praktisch. | nicht nur | nicht einmal | sowohl | zwar',
    ]],
    ['weder … noch = এটাও না, ওটাও না। nicht লাগে না।', 'weder … noch = neither … nor, without nicht.', [
      'Heute habe ich ___ gefrühstückt noch zu Mittag gegessen. | weder | sowohl | entweder | zwar', 'Er hat weder angerufen ___ geschrieben. | noch | oder | und | auch', 'Ich trinke weder Bier ___ Wein. | noch | oder nicht | und | sondern',
    ]],
    ['entweder … oder = হয় এটা, নয় ওটা।', 'entweder … oder = either … or.', [
      'Wir treffen uns ___ am Freitag oder am Samstag. | entweder | weder | sowohl | zwar', 'Entweder kommst du mit, ___ du bleibst allein hier. | oder | noch | und | aber',
    ]],
    ['zwar …, aber = ঠিক আছে, কিন্তু।', 'zwar …, aber = it is true …, but.', [
      'Die Wohnung ist zwar klein, ___ gemütlich. | aber | sondern | noch | als auch', 'Ich habe ___ Hunger, aber keine Zeit. | zwar | weder | entweder | nicht nur',
    ]],
    ['einerseits …, andererseits = একদিকে, অন্যদিকে।', 'einerseits …, andererseits = on the one hand, on the other hand.', [
      '___ will ich umziehen, andererseits mag ich meine Nachbarn. | Einerseits | Entweder | Sowohl | Weder', 'Einerseits verdient er gut, ___ arbeitet er zu viel. | andererseits | sondern auch | desto | als auch',
    ]],
    ['je + তুলনা … ক্রিয়া শেষে, desto + তুলনা + ক্রিয়া।', 'je + comparative … verb at the end, desto + comparative + verb.', [
      'Je mehr du übst, ___ besser wirst du. | desto | je | als | so', '___ älter ich werde, desto ruhiger bin ich. | Je | Desto | So | Als', 'Je länger ich hier ___, desto mehr mag ich die Stadt. | lebe | leben | ich lebe | gelebt', 'Je weniger ich schlafe, desto ___. | müder bin ich | ich bin müder | bin ich müder', 'Je ___ das Auto ist, desto teurer ist es. | größer | groß | am größten | große',
    ]],
    ['অর্থ দেখে যোজক বাছো।', 'Choose the connector by the meaning.', [
      'Ich habe ___. {দুটোই নেই~I have neither} | weder Zeit noch Lust | sowohl Zeit als auch Lust | entweder Zeit oder Lust', 'Du kannst ___. {একটা বেছে নাও~choose one} | entweder Tee oder Kaffee haben | sowohl Tee als auch Kaffee haben | weder Tee noch Kaffee haben', 'Er kann ___. {দুটোই পারে~he can do both} | sowohl singen als auch tanzen | weder singen noch tanzen | entweder singen oder tanzen',
    ]],
  ],
  'b1-indirekt': [
    ['wo, wann, wie, warum প্রশ্ন: সেই শব্দটাই যোজক।', 'Questions with wo, wann, wie, warum: that word joins the sentences.', [
      'Können Sie mir sagen, ___ die Post ist? | wo | ob | dass | wenn', 'Wissen Sie, ___ das Museum öffnet? {সময়~the time} | wann | wo | dass | als', 'Weißt du, ___ sie traurig ist? {কারণ~the reason} | warum | dass | wenn | als', 'Ich möchte wissen, ___ das kostet. | wie viel | ob | dass | wie viele',
    ]],
    ['ja/nein প্রশ্ন: ob।', 'Yes/no questions: ob.', [
      'Kommt sie? → Ich weiß nicht, ___ sie kommt. | ob | wenn | dass | was', 'Könnten Sie mir sagen, ___ der Platz frei ist? | ob | dass | wenn | als', 'Frag ihn bitte, ___ er Milch gekauft hat! | ob | wenn | dass | als',
    ]],
    ['ক্রিয়া একদম শেষে।', 'The verb goes to the very end.', [
      'Ich weiß nicht, wo er ___. | wohnt | wohnen | er wohnt | gewohnt', 'Können Sie mir sagen, wann der nächste Bus ___? | fährt | fahren | der fährt | zu fahren', 'Wissen Sie, wie das ___? | funktioniert | funktionieren | das funktioniert | zu funktionieren', 'Weißt du, ob die Bank am Samstag ___? | offen ist | ist offen | offen sind', 'Weißt du, wo ich meine Brille ___? | hingelegt habe | habe hingelegt | hinlegen habe', 'Ich möchte wissen, wann ich ___. | anfangen kann | kann anfangen | anzufangen kann',
    ]],
    ['ob = কি না, dass = যে (নিশ্চিত), wenn = যদি।', 'ob = whether, dass = that (a fact), wenn = if (condition).', [
      'Ich weiß, ___ er in Bonn wohnt. {নিশ্চিত~I am sure} | dass | ob | wenn | was', 'Ich bin nicht sicher, ___ er in Bonn wohnt. | ob | dass | wenn | als', 'Ruf mich an, ___ du Hilfe brauchst! | wenn | ob | dass | was',
    ]],
    ['সরাসরি প্রশ্ন থেকে ভদ্র প্রশ্ন।', 'From the direct question to the polite one.', [
      'Wie heißt er? → Weißt du, ___? | wie er heißt | wie heißt er | ob er wie heißt', 'Ist das Essen scharf? → Können Sie mir sagen, ___? | ob das Essen scharf ist | ist das Essen scharf | ob ist das Essen scharf', 'Was hat er gesagt? → Ich weiß nicht, ___. | was er gesagt hat | was hat er gesagt | dass er was gesagt hat', 'Wo sind die Toiletten? → Könnten Sie mir sagen, ___? | wo die Toiletten sind | wo sind die Toiletten | wo die Toiletten ist',
    ]],
  ],
  'b1-wortstellung': [
    ['Te vor Lo: সময় আগে, জায়গা পরে।', 'Te before Lo: time first, place later.', [
      'Ich fahre ___. | heute nach Bonn | nach Bonn heute | nach heute Bonn', 'Wir treffen uns ___. | um acht am Bahnhof | am Bahnhof um acht | um am Bahnhof acht', 'Er war ___. | gestern Abend zu Hause | zu Hause gestern Abend | gestern zu Hause Abend',
    ]],
    ['Te · Ka · Mo · Lo: কখন, কেন, কীভাবে, কোথায়।', 'Te · Ka · Mo · Lo: when, why, how, where.', [
      'Ich fahre heute ___ zur Arbeit. | mit dem Rad | zu dem Rad | am Rad', 'Sie geht ___. | jeden Tag zu Fuß zur Schule | zur Schule zu Fuß jeden Tag | zu Fuß zur Schule jeden Tag', 'Wir bleiben ___ zu Hause. | heute wegen des Regens | wegen heute des Regens | des Regens wegen heute', 'Er lief ___ nach Hause. | ganz schnell | schnell ganz | ganz schnelle', 'Das Kind hat gestern ___ laut geschrien. {কারণ~the reason} | aus Angst | nach Angst | bei Angst', 'Te, Ka, Mo, Lo: "mit dem Bus" ist ___ | Mo | Te | Ka | Lo', 'Te, Ka, Mo, Lo: "wegen des Regens" ist ___ | Ka | Te | Mo | Lo',
    ]],
    ['দুটো বিশেষ্য: Dativ আগে, Akkusativ পরে।', 'Two nouns: Dativ first, Akkusativ second.', [
      'Ich schenke ___. | meinem Vater ein Buch | ein Buch meinem Vater | meinen Vater einem Buch', 'Er zeigt ___. | der Frau den Weg | den Weg der Frau | die Frau dem Weg',
    ]],
    ['সর্বনাম বিশেষ্যের আগে।', 'A pronoun goes before a noun.', [
      'Den Ball? Ich gebe ___. | ihn dem Kind | dem Kind ihn | ihm das Kind', 'Meine Mutter ist krank. Ich koche ___. | ihr eine Suppe | eine Suppe ihr | sie eine Suppe',
    ]],
    ['দুটো সর্বনাম: Akkusativ আগে: es dir, ihn mir, sie ihm।', 'Two pronouns: Akkusativ first: es dir, ihn mir, sie ihm.', [
      'Das Foto? Ich schicke ___ heute. | es dir | dir es | dich es', 'Der Schlüssel? Kannst du ___ geben? | ihn mir | mir ihn | mich ihm', 'Die Jacke? Ich habe ___ schon gebracht. | sie ihm | ihm sie | ihn ihr',
    ]],
    ['১ নম্বরে যেটাই থাকুক, ক্রিয়া ২ নম্বরে।', 'Whatever comes first, the verb stays in position 2.', [
      'Morgen ___ mit dem Zug nach Köln. | fahre ich | ich fahre | fahren ich', 'Wegen des Regens ___ das Spiel aus. | fällt | es fällt | fallen', 'Heute Abend ___. | gehen wir ins Kino | wir gehen ins Kino | ins Kino wir gehen', 'Ich gehe ___. {কখন? কোথায়?~when? where?} | heute zur Arbeit | zur Arbeit heute | zur heute Arbeit',
    ]],
  ],
  'b1-steigerung': [
    ['তুলনা: -er। am … -sten = সবচেয়ে।', 'Comparing: -er. am … -sten = the most.', [
      'Das Rad ist schnell, aber das Auto ist ___. | schneller | mehr schnell | am schneller | schnellste', 'Das Flugzeug ist ___. {সবচেয়ে~the most} | am schnellsten | am schneller | schnellsten | am schnellste',
    ]],
    ['ছোট শব্দে প্রায়ই ফোঁটা: größer, höher, näher, älter।', 'Short words often get dots: größer, höher, näher, älter.', [
      'groß → ___ → am größten | größer | großer | mehr groß', 'hoch → ___ → am höchsten | höher | hocher | höcher', 'nah → näher → ___ | am nächsten | am nähsten | am nahsten', 'teuer → ___ → am teuersten | teurer | teurerer | mehr teuer', 'Mein Bruder ist zwei Jahre ___ als ich. | älter | alter | am ältesten | ältere', 'Der Berg da ist ___ von allen. | am höchsten | am hochsten | höher | hoch',
    ]],
    ['অনিয়মিত: gut, besser, am besten; viel, mehr, am meisten; gern, lieber, am liebsten।', 'Irregular: gut, besser, am besten; viel, mehr, am meisten; gern, lieber, am liebsten.', [
      'Dein Kuchen ist ___ als meiner. | besser | guter | gut | am besten', 'Von allen Fächern mag ich Musik ___. | am liebsten | am gernsten | lieber | gern', 'Ich trinke ___ Tee als Kaffee. | lieber | gerner | gern | am liebsten', 'Er verdient ___ als ich. | mehr | vieler | viel | am meisten', 'Wer hat ___ Geld? Karim, Lina oder Tom? | am meisten | am vielsten | mehr als | viele', 'viel → ___ → am meisten | mehr | vieler | viels', 'gern → lieber → ___ | am liebsten | am gernsten | am lieberen', 'gut → besser → ___ | am besten | am gutesten | am bessersten',
    ]],
    ['বিশেষ্যের আগে: -er বা -st + বিশেষণের অক্ষর।', 'Before a noun: -er or -st + the adjective ending.', [
      'Wir suchen ein ___ Zimmer. (groß) | größeres | größer | größere | größerer', 'Ich habe eine ___ Idee. (gut) | bessere | besser | besseres | besserer', 'Gibt es hier einen ___ Laden? (billig) | billigeren | billigerer | billiger | billigere', 'Das ist ein ___ Laden. (billig) | billigerer | billiger | billigere | billigeren', 'Das ist das ___ Zimmer im Haus. (groß) | größte | größtes | am größten | größten', 'Das war die ___ Idee! (gut) | beste | besten | bester | am besten', 'Der ___ Laden ist um die Ecke. (billig) | billigste | billigster | billigsten | am billigsten',
    ]],
    ['সমান: so … wie। আলাদা: als।', 'The same: so … wie. Different: als.', [
      'Ich bin so groß ___ mein Vater. | wie | als | dass | denn', 'Heute ist es kälter ___ gestern. | als | wie | dass | so', 'Das Handy ist nicht so teuer, ___ ich dachte. | wie | als | dass | denn',
    ]],
  ],
  'b1-partikeln': [
    ['mal = একটু, অনুরোধ হালকা করে। denn = প্রশ্নে আগ্রহ।', 'mal = just, makes a request friendly. denn = interest in a question.', [
      'Zeig ___ dein neues Handy! | mal | denn | wohl | eigentlich', 'Komm ___ bitte kurz her! | mal | denn | eigentlich | wohl', 'Was ist ___ passiert? | denn | mal | ja | halt', 'Warum weinst du ___? | denn | mal | ja | bitte',
    ]],
    ['doch = উৎসাহ, "আরে … না"। একা Doch = না-এর উল্টো।', 'doch = encouraging. Doch alone contradicts a no.', [
      'Nimm ___ noch ein Stück Kuchen! | doch | denn | wohl | eigentlich', 'Du magst keinen Fisch, oder? ___, sehr gern! | Doch | Ja | Nein | Denn', 'Hast du denn keine Zeit? ___, klar! | Doch | Nein | Ja | Mal', 'Hast du Zeit? ___, klar! | Ja | Doch | Nein | Denn',
    ]],
    ['ja = দুজনেই জানি, বা অবাক।', 'ja = we both know it, or surprise.', [
      'Es schneit ___! Schau mal aus dem Fenster! {অবাক~surprised} | ja | denn | mal | eben mal', 'Wir kennen uns ___ schon lange. {দুজনেই জানি~we both know it} | ja | denn | mal | bitte',
    ]],
    ['eigentlich = আসলে, নতুন কথা শুরু।', 'eigentlich = actually, a new topic.', [
      'Wie alt bist du ___? {হঠাৎ মনে হলো~it just came to your mind} | eigentlich | halt | mal | wohl', '___ wollte ich heute kochen, aber ich bin zu müde. | Eigentlich | Denn | Halt | Mal',
    ]],
    ['halt, eben = কী আর করা, এমনই।', 'halt, eben = that is just how it is.', [
      'Der Bus ist weg. Dann gehen wir ___ zu Fuß. | halt | denn | bitte', 'So ist das Leben ___. {বদলানো যায় না~you cannot change it} | eben | denn | mal | bitte',
    ]],
    ['wohl = মনে হয়, অনুমান। schon = হয়ে যাবে, চিন্তা নেই।', 'wohl = probably, a guess. schon = do not worry.', [
      'Er geht nicht ans Telefon. Er ist ___ in der Arbeit. | wohl | denn | mal | bitte', 'Mach dir keine Sorgen, du schaffst das ___! | schon | denn | mal | eigentlich',
    ]],
    ['ভাবটা চেনো।', 'Recognise the feeling.', [
      '"Das ist halt so." ___ | {কিছু করার নেই~nothing can be done} | {আমি খুব খুশি~I am very happy} | {আমি জানি না~I do not know}', '"Setz dich doch!" ___ | {বসতে উৎসাহ দেওয়া~inviting someone to sit down} | {বসতে মানা করা~telling someone not to sit down} | {বসেছে কি না জানতে চাওয়া~asking if someone is sitting}', '"Er ist wohl krank." ___ | {মনে হয় অসুস্থ~he is probably ill} | {নিশ্চিত অসুস্থ~he is definitely ill} | {এখন সুস্থ~he is well now}', '"Du bist ja schon da!" ___ | {অবাক~surprised} | {রাগ~angry} | {দুঃখ~sad}',
    ]],
    ['denn: প্রশ্নে = ভাব, দুই বাক্যের মাঝে = কারণ।', 'denn: in a question = a feeling, between two sentences = because.', [
      'Ich gehe ins Bett, ___ ich bin müde. | denn | mal | halt | weil',
    ]],
  ],
};
