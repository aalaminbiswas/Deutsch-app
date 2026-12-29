// The big tests of the sheets in a1-more.js. Format: a1-tests.js.
export default {
  'a1-ja-nein': [
    ['হ্যাঁ-না প্রশ্নে ক্রিয়া সবার আগে।', 'In a yes/no question the verb comes first.', [
      '___ du aus Bangladesch? | Kommst | Du kommst | Woher | Kommt', '___ Sie Deutsch? | Sprechen | Sie sprechen | Sprichst | Spricht', '___ er heute zu Hause? | Ist | Er ist | Sind | Bist', '___ ihr Hunger? | Habt | Ihr habt | Hast | Haben', '___ das Ihr Auto? | Ist | Das ist | Sind | Was', '___ Lina in Bonn? | Wohnt | Lina wohnt | Wohnst | Wo',
    ]],
    ['দুইটা ক্রিয়া: প্রথমটা আগে, দ্বিতীয়টা শেষে।', 'Two verbs: the first one at the front, the second one at the end.', [
      '___ du schwimmen? | Kannst | Du kannst | Kann | Können', 'Kannst du mir bitte ___? | helfen | hilfst | hilft', '___ ich hier rauchen? | Darf | Ich darf | Darfst | Dürfen', 'Möchten Sie etwas ___? | trinken | trinkt | trinke',
    ]],
    ['প্রশ্নে কোনো "না" নেই: ja বা nein।', 'There is no "not" in the question: ja or nein.', [
      'Hast du Zeit? – ___, ich habe Zeit. | Ja | Doch | Nein', 'Trinken Sie Kaffee? – ___, ich trinke nur Tee. | Nein | Ja | Doch', 'Ist das dein Bruder? – ___, das ist Tom, mein Bruder. | Ja | Nein | Doch', 'Wohnst du allein? – ___, ich wohne mit Freunden zusammen. | Nein | Doch | Ja',
    ]],
    ['প্রশ্নে nicht বা kein আছে। উল্টোটা বললে doch, একমত হলে nein।', 'The question has nicht or kein. The opposite is doch, agreeing is nein.', [
      'Hast du keinen Hunger? – ___, ich habe großen Hunger! | Doch | Ja | Nein', 'Kommst du nicht mit? – ___, ich bin zu müde. | Nein | Doch | Ja', 'Ist er nicht da? – ___, er ist in der Küche. | Doch | Ja | Nein', 'Sprichst du kein Deutsch? – ___, ein bisschen. | Doch | Ja | Nein', 'Hast du kein Auto? – ___, ich fahre immer Bus. | Nein | Doch | Ja', 'Isst du nicht gern Fisch? – ___, sehr gern! | Doch | Ja | Nein',
    ]],
  ],
  'a1-es-gibt': [
    ['es gibt কখনো বদলায় না, প্রশ্নে gibt es।', 'es gibt never changes; in a question it is gibt es.', [
      'Hier ___ es viele Läden. | gibt | geben | gebt | sind', '___ es hier eine Toilette? | Gibt | Geben | Ist | Hat', 'Was gibt ___ heute zu essen? | es | er | man | das', 'In Koblenz gibt ___ zwei Flüsse. | es | sie | man | er',
    ]],
    ['es gibt + Akkusativ: einen, eine, ein।', 'es gibt + Akkusativ: einen, eine, ein.', [
      'Es gibt hier ___ Park. (der) | einen | ein | einem | eine', 'Gibt es hier ___ Apotheke? (die) | eine | einen | ein | einer', 'Es gibt ___ Problem. (das) | ein | einen | eine | einem', 'Heute gibt es ___ Film im Kino. (der) | einen | ein | einer | eine',
    ]],
    ['না থাকলে kein: keinen, keine, kein।', 'If there is none: keinen, keine, kein.', [
      'Es gibt hier ___ Bahnhof. {না~no} (der) | keinen | kein | keine | nicht', 'Es gibt heute ___ Suppe. {না~no} (die) | keine | keinen | kein | nicht', 'Im Zimmer gibt es ___ Telefon. {না~no} (das) | kein | keinen | keine | nicht', 'Hier gibt es ___ Geschäfte. {না, বহুবচন~no, plural} | keine | kein | keinen | nicht',
    ]],
    ['কোথাও আছে কি না: es gibt। চেনা জিনিস কোথায়: sein। নিজের কাছে: haben।', 'It exists: es gibt. Where a known thing is: sein. What you own: haben.', [
      'Wo ist die Bank? – Die Bank ___ dort. | ist | gibt es | hat | sind', 'Ich ___ zwei Kinder. | habe | gibt | bin | hat', 'Meine Schlüssel ___ auf dem Tisch. | sind | gibt es | haben | ist',
    ]],
    ['man = সবাই সাধারণত। ক্রিয়া er এর মতো।', 'man = people in general. The verb is like er.', [
      'Hier spricht ___ Englisch. {সবাই~people} | man | Mann | du | wir', 'Hier ___ man nicht parken. | darf | dürfen | darfst | dürft', 'Wie ___ man das? | schreibt | schreiben | schreibst | schreibe', 'In Deutschland ___ man viel Brot. | isst | essen | esst | esse', 'Hier ___ man gut einkaufen. | kann | können | kannst | könnt', 'Wie sagt ___ das auf Deutsch? {সাধারণভাবে~in general} | man | Mann | ich | jemand',
    ]],
  ],
  'a1-gern-lieber': [
    ['কিছু করতে ভালো লাগে: ক্রিয়া + gern।', 'To like doing something: verb + gern.', [
      'Ich koche ___. {ভালো লাগে~like it} | gern | mag | gut', 'Meine Mutter ___ gern Tee. | trinkt | ist | hat', 'Was ___ du gern am Wochenende? | machst | bist | hast', 'Er tanzt ___ gern. {না~not} | nicht | kein | keine', 'Wir ___ gern Fußball. | spielen | sind | haben',
    ]],
    ['দুইটার মধ্যে একটা বেশি: lieber।', 'One of two is preferred: lieber.', [
      'Ich mag Kaffee, aber ich trinke noch ___ Tee. | lieber | gern | am liebsten', 'Ich fahre nicht gern Bus. Ich gehe ___ zu Fuß. | lieber | mag | liebsten', 'Was möchtest du ___, Reis oder Nudeln? | lieber | mag | sehr', 'Lina liest gern, aber sie schläft noch ___. | lieber | gern | am liebsten',
    ]],
    ['সবার ওপরে: am liebsten।', 'The top of all: am liebsten.', [
      'Ich esse alles gern, aber ___ esse ich Reis. | am liebsten | liebsten | mag', 'Welche Musik hörst du am ___? | liebsten | lieber | gern', 'Am ___ bin ich zu Hause. | liebsten | lieber | gern', 'Von allen Städten mag ich Koblenz ___ liebsten. | am | im | zum',
    ]],
    ['শুধু জিনিস বা মানুষ পছন্দ: mögen। এখন চাই: möchte।', 'Just liking a thing or person: mögen. Wanting it now: möchte.', [
      'Ich ___ Fisch. {পছন্দ~like} | mag | gern | lieber', '___ du Katzen? | Magst | Gern | Mag', 'Er ___ seine Arbeit. {পছন্দ~likes} | mag | magst | gern', 'Im Café: Ich ___ einen Tee, bitte. | möchte | mag | gern', 'Wir ___ jetzt bezahlen. | möchten | mögen | gern', 'Die Kinder ___ Schokolade. {পছন্দ~like} | mögen | mag | gern', 'Möchtest du Tee? – Ja, ___! | gern | mag | lieber',
    ]],
  ],
  'a1-datum': [
    ['১৯ পর্যন্ত -te, ২০ থেকে -ste। আলাদা: erste, dritte, siebte, achte।', 'Up to 19 -te, from 20 on -ste. Special: erste, dritte, siebte, achte.', [
      'Heute ist der ___ Mai. (1.) | erste | eins | einte | ersten', 'Heute ist der ___ Mai. (2.) | zweite | zwei | zweiten', 'Heute ist der ___ Mai. (3.) | dritte | dreite | dritten', 'Heute ist der ___ Mai. (7.) | siebte | siebten | sieben', 'Heute ist der ___ Mai. (10.) | zehnte | zehnste | zehn | zehnten', 'Heute ist der ___ Mai. (20.) | zwanzigste | zwanzigte | zwanzig | zwanzigsten', 'Heute ist der ___ Mai. (31.) | einunddreißigste | einunddreißigte | einunddreißigsten',
    ]],
    ['কবে? am + -en।', 'When? am + -en.', [
      'Der Kurs beginnt am ___ Juni. (1.) | ersten | erste | eins', 'Ich komme am ___ Juni. (2.) | zweiten | zweite | zwei', 'Wir fahren am ___ Juni. (3.) | dritten | dritte | drei', 'Tom kommt am ___ Juni. (7.) | siebten | siebte | sieben', 'Lina hat am ___ Juni Geburtstag. (10.) | zehnten | zehnte | zehn', 'Die Party ist am ___ Juni. (20.) | zwanzigsten | zwanzigste | zwanzigten', 'Ich habe am ___ Juli frei. (31.) | einunddreißigsten | einunddreißigste | einunddreißigten',
    ]],
    ['তারিখের আগে am, মাসের আগে im।', 'am before a date, im before a month.', [
      'Mein Geburtstag ist ___ vierten April. | am | im | um', 'Er kommt ___ August. | im | am | um', 'Wann ___ du Geburtstag? | hast | bist | ist',
    ]],
    ['বারো মাস ক্রমে।', 'The twelve months in order.', [
      'Nach Januar kommt ___. | Februar | März | Dezember', 'Nach Februar kommt ___. | März | Mai | April', 'Nach Juni kommt ___. | Juli | Januar | August', 'Nach September kommt ___. | Oktober | November | August', 'Der letzte Monat im Jahr ist ___. | Dezember | Januar | November',
    ]],
  ],
  'a1-uhrzeit': [
    ['nach = বেজে গেছে, vor = বাজতে বাকি।', 'nach = the hour is over, vor = it is still coming.', [
      '3:05 = fünf ___ drei | nach | vor | halb', '3:20 = zwanzig ___ drei | nach | vor | halb', '3:40 = zwanzig vor ___ | vier | drei | fünf', '3:55 = fünf ___ vier | vor | nach | halb', '9:10 = zehn nach ___ | neun | zehn | acht', '11:50 = zehn vor ___ | zwölf | elf | eins',
    ]],
    ['Viertel nach = সোয়া, Viertel vor = পৌনে।', 'Viertel nach = quarter past, Viertel vor = quarter to.', [
      '3:15 = Viertel ___ drei | nach | vor | halb', '3:45 = Viertel vor ___ | vier | drei | fünf', '7:15 = ___ nach sieben | Viertel | halb | Uhr', '12:45 = Viertel vor ___ | eins | zwölf | zwei',
    ]],
    ['halb + পরের ঘণ্টা।', 'halb + the next hour.', [
      '3:30 = halb ___ | vier | drei | fünf', '10:30 = halb ___ | elf | zehn | zwölf', '1:30 = halb ___ | zwei | eins | drei', '6:30 = ___ sieben | halb | Viertel | nach',
    ]],
    ['কয়টা বাজে: Wie spät. কয়টায়: um. কতক্ষণ: Stunden।', 'What time is it: Wie spät. At what time: um. How long: Stunden.', [
      'Wie ___ ist es? – Es ist drei Uhr. | spät | lange | viel', 'Der Film beginnt ___ acht Uhr. | um | am | im', 'Die Fahrt dauert zwei ___. | Stunden | Uhr | Uhren', 'Es ist jetzt fünf ___. | Uhr | Stunden | Stunde', 'Wie ___ dauert der Kurs? – Eine Stunde. | lange | spät | viel', '___ ist zehn Uhr. | Es | Um | Am', '___ beginnt der Kurs? – Um neun. | Wann | Wo | Wie lange',
    ]],
  ],
  'a1-adjektiv': [
    ['sein এর পরে শেষে কিছু লাগে না।', 'After sein there is no ending.', [
      'Die Wohnung ist ___. | klein | kleine | kleines', 'Der Film ist ___. | gut | guter | guten', 'Die Schuhe sind ___. | neu | neue | neuen', 'Das Wasser ist ___. | kalt | kaltes | kalte',
    ]],
    ['বিপরীত জোড়া।', 'Opposites.', [
      'Das Haus ist nicht groß, es ist ___. | klein | kurz | leise', 'Das Handy ist nicht teuer, es ist ___. | billig | kurz | jung', 'Der Bus ist nicht schnell, er ist ___. | langsam | leicht | kurz', 'Die Musik ist nicht leise, sie ist ___. | laut | leicht | jung', 'Der Koffer ist nicht leicht, er ist ___. | schwer | schnell | jung', 'Mein Auto ist nicht neu, es ist ___. | alt | jung | leicht',
    ]],
    ['Nominativ: der → -er, die → -e, das → -es।', 'Nominativ: der → -er, die → -e, das → -es.', [
      'Das ist ein ___ Tisch. (der, neu) | neuer | neues | neuen | neu', 'Das ist eine ___ Lampe. (die, neu) | neue | neuer | neues | neu', 'Das ist ein ___ Bett. (das, neu) | neues | neuer | neue | neu', 'Tom ist ein ___ Freund. (der, gut) | guter | gutes | guten | gut', 'Koblenz ist eine ___ Stadt. (die, schön) | schöne | schöner | schönes | schön', 'Das ist ein ___ Kind. (das, klein) | kleines | kleiner | kleine | klein',
    ]],
    ['Akkusativ: শুধু der বদলায়: einen … -en।', 'Akkusativ: only der changes: einen … -en.', [
      'Ich kaufe einen ___ Tisch. (neu) | neuen | neuer | neues | neu', 'Wir haben eine ___ Küche. (klein) | kleine | kleinen | kleiner | klein', 'Sie sucht ein ___ Zimmer. (billig) | billiges | billiger | billigen | billig', 'Er hat einen ___ Bruder. (klein) | kleinen | kleiner | kleines | klein', 'Ich möchte einen ___ Kaffee. (groß) | großen | großer | großes | groß', 'Lina trägt ein ___ Kleid. (schön) | schönes | schöner | schönen | schön',
    ]],
  ],
};
