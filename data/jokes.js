// What the cartoon couple says. h = he, w = she, '' = nobody (both act). Both languages; German stays German.
// The poses are the names in js/couple.js (POSE), "his/hers". Add a scene here and it turns up everywhere by itself.
//   SCENES  little plays for "Heute", the map and the other pages, by mood: fight, tease, laugh, sulk (they make up at the end).
//           A line is [who, Bengali, English, 'his/hers', effect]
//   HELLO   how Herr Brezel and Frau Jilapi introduce themselves when the app is opened
//   ENDS    how a play ends: a few more lines, the last value is how many seconds one stays; ENDS_OF: which ones fit which mood
//   RIGHT, WRONG  one line after an answer in a lesson
//   ASIDE   a single remark, when motion is switched off on the phone
//   WOW     the answer of the other one to a tip in a lesson
export const SCENES = {
  fight: [
    [ // der or die?
      ['h', 'der Wohnung!', 'der Wohnung!', 'proud/bored'],
      ['w', 'ভুল! die Wohnung!', 'Wrong! die Wohnung!', 'oh/scold', 'angry'],
      ['h', 'আমি একশো ভাগ শিওর!', 'I am a hundred percent sure!', 'shout/sulk', 'angry'],
      ['w', 'তাহলে বইটা খুলে দেখো!', 'Then look it up!', 'grr/shout', 'angry'],
      ['h', 'ওহ... die Wohnung।', 'Oh… die Wohnung.', 'ashamed/win', 'ha'],
    ],
    [ // five minutes
      ['h', 'Ich komme in fünf Minuten!', 'Ich komme in fünf Minuten!', 'proud/sulk'],
      ['w', 'পঞ্চাশ মিনিট আগেও এটাই বলেছ!', 'You said that fifty minutes ago!', 'oh/scold', 'angry'],
      ['h', 'Der Bus war schuld!', 'Der Bus war schuld!', 'explain/grr'],
      ['w', 'তুমি তো সোফায় বসে আছ!', 'You are sitting on the sofa!', 'caught/shout', 'angry'],
      ['h', 'উপস...', 'Ups…', 'ashamed/laugh', 'ha'],
    ],
    [ // who cooks
      ['w', 'আজ রান্না করবে কে?', 'Who is cooking today?', 'whistle/scold'],
      ['h', 'Ich kann nur Wasser kochen.', 'Ich kann nur Wasser kochen.', 'proud/bored'],
      ['w', 'গতবার সেটাও পুড়িয়েছ!', 'You even burnt that last time!', 'caught/laugh', 'ha'],
    ],
    [ // half three
      ['w', 'Um halb drei, ja?', 'Um halb drei, ja?', 'listen/ask'],
      ['h', 'সাড়ে তিনটায়, বুঝেছি!', 'Half past three, got it!', 'proud/oh'],
      ['w', 'halb drei মানে আড়াইটা!', 'halb drei is half past two!', 'caught/shout', 'angry'],
      ['h', 'তাহলে আমি এক ঘণ্টা লেট!', 'Then I am an hour late!', 'panic/sulk'],
    ],
    [ // the remote
      ['h', 'রিমোটটা কোথায়?', 'Where is the remote?', 'lost/whistle'],
      ['w', 'Auf dem Sofa.', 'Auf dem Sofa.', 'squint/bored'],
      ['h', 'সোফায় তো তুমি বসে আছ!', 'But you are sitting on the sofa!', 'explain/oh'],
      ['w', 'এই জন্যই তো ওটা আমার!', 'That is why it is mine!', 'huff/win', 'ha'],
    ],
    [ // phone
      ['w', 'ফোনে কার সাথে হাসছ?', 'Who are you laughing with on the phone?', 'caught/scold', 'angry'],
      ['h', 'Mit dem Finanzamt!', 'Mit dem Finanzamt!', 'whistle/oh'],
      ['w', 'Finanzamt কবে থেকে জোকস বলে?', 'Since when does the tax office tell jokes?', 'panic/shout', 'angry'],
      ['h', 'আচ্ছা, আম্মুর সাথে!', 'All right, with my mum!', 'ashamed/laugh', 'ha'],
    ],
    [ // boss
      ['h', 'Zu Hause bin ich der Chef!', 'Zu Hause bin ich der Chef!', 'proud/listen'],
      ['w', 'কী বললে?', 'What did you say?', 'freeze/scold', 'angry'],
      ['h', 'Der Chef... vom Abwasch!', 'Der Chef… vom Abwasch!', 'ashamed/win', 'ha'],
    ],
    [ // the window
      ['w', 'Fenster auf! Lüften!', 'Fenster auf! Lüften!', 'listen/shout'],
      ['h', 'Fenster zu! বাইরে মাইনাস পাঁচ!', 'Fenster zu! It is minus five outside!', 'shout/grr', 'angry'],
      ['w', 'জার্মানিতে Lüften না করলে ভিসা বাতিল!', 'No Lüften, no visa in Germany!', 'grr/shout', 'angry'],
      ['h', 'তাহলে কম্বলটা আমার!', 'Then the blanket is mine!', 'freeze/laugh', 'ha'],
    ],
  ],
  tease: [
    [ // the stolen glasses
      ['w', 'চশমাটা একটু দাও তো!', 'Give me your glasses!', 'listen/grab'],
      ['h', 'এই! কিছুই দেখছি না!', "Hey! I can't see a thing!", 'blind/thief', 'ha'],
      ['w', 'Wie viele Finger?', 'Wie viele Finger?', 'lost/fingers'],
      ['h', 'উম... সাতটা?', 'Um… seven?', 'squint/fingersOh'],
      ['w', 'হা হা! নাও, নাও!', 'Ha ha! Here, take them!', 'huff/giveBack', 'ha'],
    ],
    [ // sweet talk
      ['w', 'Ich liebe dich!', 'Ich liebe dich!', 'melt/sweet', 'love'],
      ['h', 'Wie viel kostet es?', 'Wie viel kostet es?', 'suspicious/oh'],
      ['w', 'কী করে বুঝলে?!', 'How did you know?!', 'huff/panic'],
      ['h', 'অভিজ্ঞতা থেকে!', 'From experience!', 'win/laugh', 'ha'],
    ],
    [ // snoring
      ['w', 'তুমি রাতে নাক ডাকো!', 'You snore at night!', 'listen/scold'],
      ['h', 'Nein! Ich übe das deutsche R!', 'Nein! Ich übe das deutsche R!', 'proud/oh'],
      ['w', 'তাহলে তুমি এখন C2!', 'Then you are C2 by now!', 'win/laugh', 'ha'],
    ],
    [ // pfand
      ['w', 'এত খালি বোতল জমিয়েছ কেন?', 'Why do you collect empty bottles?', 'whistle/scold'],
      ['h', 'Das ist Pfand! Das ist Geld!', 'Das ist Pfand! Das ist Geld!', 'proud/oh'],
      ['w', 'আমাকে ফেরত দিলে কত পাব?', 'How much do I get for returning you?', 'freeze/tease'],
      ['', '', '', 'huff/laugh', 'ha'],
    ],
    [ // the mirror
      ['h', 'Ich bin schön, oder?', 'Ich bin schön, oder?', 'proud/think'],
      ['w', 'schon না schön?', 'schon or schön?', 'oh/tease'],
      ['h', 'দুইটাই!', 'Both!', 'win/bored'],
      ['w', 'schon alt!', 'schon alt!', 'ashamed/win', 'ha'],
    ],
    [ // the diet
      ['h', 'Ab morgen mache ich Diät!', 'Ab morgen mache ich Diät!', 'proud/bored'],
      ['w', 'কাল মানে কোন সালে?', 'Tomorrow in which year?', 'oh/tease'],
      ['h', 'আগে বিরিয়ানিটা শেষ করি!', 'Let me finish the biryani first!', 'whistle/laugh', 'ha'],
    ],
    [ // the ending
      ['h', 'জার্মান শব্দ এত লম্বা কেন?', 'Why are German words so long?', 'panic/listen'],
      ['w', 'Donaudampfschifffahrtsgesellschaft!', 'Donaudampfschifffahrtsgesellschaft!', 'oh/proud'],
      ['h', 'এটা শব্দ, নাকি তোমার বাজারের লিস্ট?', 'Is that a word or your shopping list?', 'lost/laugh', 'ha'],
    ],
    [ // the beard
      ['w', 'তোমার দাড়িতে কী যেন আছে!', 'There is something in your beard!', 'oh/grab'],
      ['h', 'Was? Wo?', 'Was? Wo?', 'panic/think'],
      ['w', 'গত সপ্তাহের বিরিয়ানি!', "Last week's biryani!", 'caught/laugh', 'ha'],
      ['h', 'ওটা রাতের নাস্তার জন্য রাখা!', 'I am saving it for a midnight snack!', 'proud/laugh', 'ha'],
    ],
  ],
  laugh: [
    [ // the Berliner
      ['h', 'আজ একটা Berliner খেয়ে ফেলেছি!', 'I ate a Berliner today!', 'talk/listen'],
      ['w', 'কী! মানুষ খেয়েছ?!', 'What! You ate a person?!', 'listen/panic'],
      ['h', 'আরে না! Berliner মানে মিষ্টি ডোনাট!', 'No! A Berliner is a jam doughnut!', 'explain/oh'],
      ['', '', '', 'laugh/laugh', 'ha'],
    ],
    [ // Ich bin kalt
      ['h', 'Ich bin kalt!', 'Ich bin kalt!', 'freeze/listen'],
      ['w', 'মানে তোমার মনটাই ঠান্ডা?', 'So you have a cold heart?', 'oh/tease'],
      ['w', 'বলতে হয়: Mir ist kalt!', 'You say: Mir ist kalt!', 'think/explain'],
      ['h', 'Mir ist kalt! এবার চা দাও!', 'Mir ist kalt! Now tea, please!', 'beg/laugh', 'ha'],
    ],
    [ // the butterfly
      ['w', 'Butterfly জার্মানে কী?', 'What is butterfly in German?', 'think/ask'],
      ['h', 'SCHMETTERLING!!!', 'SCHMETTERLING!!!', 'shout/freeze', 'angry'],
      ['w', 'চিৎকার করছ কেন?', 'Why are you shouting?', 'oh/scold'],
      ['h', 'শব্দটাই তো রেগে থাকে!', 'The word itself is angry!', 'explain/laugh', 'ha'],
    ],
    [ // the train
      ['h', 'ট্রেন কি সময়মতো আসবে?', 'Will the train be on time?', 'ask/listen'],
      ['w', 'Klar! Morgen.', 'Klar! Morgen.', 'oh/tease'],
      ['', '', '', 'laugh/laugh', 'ha'],
    ],
    [ // Sunday
      ['w', 'আজ বাজারে যাই?', 'Shall we go shopping today?', 'listen/happy'],
      ['h', 'Heute ist Sonntag!', 'Heute ist Sonntag!', 'explain/oh'],
      ['w', 'জার্মানিতে রবিবারে শুধু ঝগড়া খোলা!', 'On Sundays only arguments are open here!', 'oh/shout'],
      ['h', 'আর ডিসকাউন্টও নেই!', 'And there is no discount!', 'win/laugh', 'ha'],
    ],
    [ // rice
      ['h', 'Was gibt es heute?', 'Was gibt es heute?', 'ask/proud'],
      ['w', 'Kartoffelsalat!', 'Kartoffelsalat!', 'oh/happy'],
      ['h', 'আর ভাত কখন?', 'And when is the rice?', 'beg/bored'],
      ['w', 'আলুই তো জার্মান ভাত!', 'Potatoes are the German rice!', 'ashamed/laugh', 'ha'],
    ],
    [ // weather
      ['h', 'ছাতা লাগবে না, রোদ উঠেছে!', 'No umbrella, the sun is out!', 'proud/bored'],
      ['w', 'Das ist Deutschland. Warte fünf Minuten.', 'Das ist Deutschland. Warte fünf Minuten.', 'oh/explain'],
      ['h', 'Es regnet!!!', 'Es regnet!!!', 'freeze/win', 'ha'],
    ],
    [ // the recycling
      ['h', 'এটা কোন বিনে ফেলব?', 'Which bin does this go in?', 'lost/listen'],
      ['w', 'Gelb, blau, braun oder schwarz?', 'Gelb, blau, braun oder schwarz?', 'panic/fingers2'],
      ['h', 'ময়লা ফেলতেও B2 লাগে!', 'You need B2 to throw rubbish away!', 'huff/laugh', 'ha'],
    ],
    [ // Handy
      ['h', 'Mein Handy ist weg!', 'Mein Handy ist weg!', 'panic/oh'],
      ['w', 'কী দিয়ে আলো জ্বালিয়ে খুঁজছ?', 'What are you using as a torch?', 'lost/bored'],
      ['h', 'Mit meinem Handy...', 'Mit meinem Handy…', 'caught/laugh', 'ha'],
    ],
    [ // separable verbs
      ['h', 'Ich rufe dich...', 'Ich rufe dich…', 'talk/listen'],
      ['w', 'তারপর? বাক্যটা শেষ করো!', 'And? Finish the sentence!', 'think/panic'],
      ['h', '...an!', '…an!', 'win/huff'],
      ['w', 'জার্মান মানেই সিরিয়ালের শেষ পর্ব!', 'German: the ending comes in the last episode!', 'laugh/explain', 'ha'],
    ],
  ],
  sulk: [
    [ // sulking and a flower
      ['h', 'Bist du sauer?', 'Bist du sauer?', 'ask/pout'],
      ['w', 'না! একদমই না!', 'No! Not at all!', 'oh/fume', 'angry'],
      ['h', 'Entschuldigung, mein Schatz!', 'Entschuldigung, mein Schatz!', 'flower/soften'],
      ['w', 'আচ্ছা যাও, মাফ করলাম।', 'All right, I forgive you.', 'flowerHappy/hug', 'love'],
    ],
    [ // Nichts
      ['h', 'Was ist los?', 'Was ist los?', 'ask/pout'],
      ['w', 'Nichts.', 'Nichts.', 'listen/fume'],
      ['h', 'Nichts মানে অনেক কিছু!', 'Nichts means a lot!', 'panic/fume', 'angry'],
      ['h', 'Kaffee und Kuchen?', 'Kaffee und Kuchen?', 'beg/oh'],
      ['w', 'Ja, bitte!', 'Ja, bitte!', 'happy/win', 'love'],
    ],
    [ // Gift
      ['h', 'তোমার জন্য একটা Gift এনেছি!', 'I brought you a Gift!', 'flower/happy', 'love'],
      ['w', 'জার্মানে Gift মানে বিষ!', 'In German, Gift means poison!', 'oh/panic', 'angry'],
      ['h', 'Geschenk! Geschenk! ভুল হয়ে গেছে!', 'Geschenk! Geschenk! My mistake!', 'beg/laugh', 'ha'],
    ],
    [ // du or Sie
      ['h', 'Können Sie mir bitte helfen?', 'Können Sie mir bitte helfen?', 'beg/bored'],
      ['w', 'আমাকে Sie বলছ কেন?', 'Why do you call me Sie?', 'oh/scold'],
      ['h', 'রেগে থাকলে তুমি তো বস!', 'When you are angry you are the boss!', 'whistle/oh'],
      ['w', 'তাহলে বেতন কাটব!', 'Then I will cut your pay!', 'panic/win', 'ha'],
    ],
    [ // das Mädchen
      ['w', 'Mädchen শব্দটা das কেন?', 'Why is it das Mädchen?', 'think/ask'],
      ['h', 'ওটা জিজ্ঞেস কোরো না, জার্মানরাও জানে না!', "Don't ask, even Germans don't know!", 'panic/oh'],
      ['w', '-chen থাকলেই das!', 'With -chen it is always das!', 'oh/proud'],
      ['h', 'তাহলে তুমি আমার das Schätzchen!', 'Then you are my das Schätzchen!', 'flowerHappy/hug', 'love'],
    ],
    [ // sorry contest
      ['w', 'Du hast recht.', 'Du hast recht.', 'oh/bored'],
      ['h', 'আবার বলো! রেকর্ড করি!', 'Say it again! I will record it!', 'happy/oh', 'ha'],
      ['w', 'Zu spät! একবারই বলি, বছরে!', 'Zu spät! I say it once a year!', 'lost/win', 'ha'],
    ],
    [ // the haircut
      ['w', 'আমার মধ্যে নতুন কী, বলো তো?', 'What is new about me?', 'listen/proud'],
      ['h', 'Äh... neue Schuhe?', 'Äh… neue Schuhe?', 'think/pout'],
      ['w', 'Neue Frisur! তিন দিন আগের!', 'Neue Frisur! For three days!', 'caught/fume', 'angry'],
      ['h', 'এত সুন্দর যে কথাই হারিয়ে ফেলেছিলাম!', 'So beautiful that I was speechless!', 'flower/soften'],
      ['w', 'ভালো বাঁচা বাঁচলে!', 'Nice save!', 'flowerHappy/hug', 'love'],
    ],
    [ // the last piece of cake
      ['w', 'কেকের শেষ টুকরাটা কে খেয়েছে?', 'Who ate the last piece of cake?', 'whistle/scold'],
      ['h', 'Das war der Hund!', 'Das war der Hund!', 'caught/pout'],
      ['w', 'আমাদের তো কুকুরই নেই!', "We don't even have a dog!", 'oh/fume', 'angry'],
      ['h', 'Entschuldigung! কাল পুরো কেক আনব!', 'Entschuldigung! A whole cake tomorrow!', 'beg/soften'],
      ['w', 'দুইটা! তাহলে কথা বলব।', 'Two! Then I will talk to you.', 'happy/win', 'love'],
    ],
    [ // not talking
      ['w', 'Ich rede nicht mit dir!', 'Ich rede nicht mit dir!', 'oh/fume'],
      ['h', 'এই তো বললে!', 'You just did!', 'tease/pout'],
      ['w', 'এটাই শেষ কথা! আর এটাও! আর এটাও!', 'That was the last word! And this! And this!', 'listen/fume', 'angry'],
      ['h', 'তোমার শেষ কথা তো কোনোদিন শেষ হয় না!', 'Your last word never ends!', 'explain/laugh', 'ha'],
    ],
  ],
};

// After a right answer: [who, Bengali, English]
export const RIGHT = [
  ['h', 'এটা আমি শিখিয়েছি!', 'I taught you that!'], ['w', 'ওর চেয়ে তুমি ভালো পারো!', 'You are better than him!'],
  ['w', 'দেখলে? এভাবে করতে হয়!', 'See? That is how it is done!'], ['h', 'Wahnsinn! আমিও পারতাম না!', "Wahnsinn! I couldn't have done it!"],
  ['h', 'এই খুশিতে বিরিয়ানি হোক!', 'This calls for biryani!'], ['w', 'Super! আজ ও বাসন মাজবে!', 'Super! He does the dishes today!'],
  ['h', 'জার্মানরা এখন ভয় পাবে!', 'The Germans are getting nervous!'], ['w', 'Genau! ওকে একটু শেখাও না!', 'Genau! Teach him, please!'],
  ['h', 'তোমাকে Kanzler বানাব!', 'You should be Kanzler!'], ['w', 'এত ভালো? চা খেয়ে এসেছ নাকি?', 'So good? Did you have tea first?'],
  ['h', 'Toll! আমি নাচছি, দেখো না!', "Toll! I'm dancing, don't look!"], ['w', 'আমার ফোনের চেয়েও স্মার্ট!', 'Smarter than my phone!'],
  ['h', 'গুগলও তোমাকে জিজ্ঞেস করবে!', 'Google will ask you next!'], ['w', 'Prima! ও এখন হিংসা করছে!', 'Prima! Now he is jealous!'],
  ['h', 'হাই ফাইভ! আস্তে, চশমা আছে!', 'High five! Careful, my glasses!'], ['w', 'আমি আগেই জানতাম পারবে!', 'I knew you could do it!'],
  ['h', 'Perfekt! না, Präsens-এও ভালো!', 'Perfekt! And good in Präsens too!'], ['w', 'এই গতিতে কাল Goethe স্যার হবে!', 'At this rate you will be Goethe tomorrow!'],
  ['h', 'ভুল ধরার সুযোগই দিলে না!', 'You left me nothing to correct!'], ['w', 'ওর মুখটা দেখো, হাঁ হয়ে গেছে!', 'Look at his face!'],
];
// After a wrong answer. They laugh at each other, never at the learner.
export const WRONG = [
  ['w', 'ও কানে কানে ভুল বলেছে!', 'He whispered the wrong answer!'], ['h', 'আমি না! ও বলেছে!', 'Not me! She said it!'],
  ['h', 'আরে, আমিও এটাই ভাবতাম!', 'I thought so too!'], ['w', 'চিন্তা নেই, ও রোজ ভুল করে!', "Don't worry, he is wrong every day!"],
  ['h', 'Ups! দোষটা der, die, das-এর!', 'Ups! Blame der, die, das!'], ['w', 'এটা ওর চশমার দোষ!', 'It was his glasses!'],
  ['h', 'আমি জার্মান ভাষার নামে মামলা করব!', 'I will sue the German language!'], ['w', 'আবার আসবে, তখন ধরে ফেলো!', 'It comes back, catch it then!'],
  ['h', 'Kein Problem! আমার তো দশবার লেগেছে!', 'Kein Problem! It took me ten tries!'], ['w', 'ওর কথা শুনলে এমনই হয়!', 'That happens when you listen to him!'],
  ['h', 'ঝগড়ার শব্দে মন সরে গেছে, না?', 'Our quarrel distracted you, right?'], ['w', 'প্রায়! আরেকটু চা, তারপর আবার!', 'Almost! More tea, then again!'],
  ['h', 'শব্দটা লুকোচুরি খেলছে!', 'That word is playing hide and seek!'], ['w', 'Macht nichts! ওকে বকা দিচ্ছি!', 'Macht nichts! I am scolding him!'],
  ['h', 'বইয়েরও তো ভুল হতে পারে... না?', 'Maybe the book is wrong… no?'], ['w', 'না, এবার বইটাই ঠিক।', 'No, the book is right this time.'],
];
export const ASIDE = [
  ['h', 'আমি জানি! কিন্তু বলব না!', "I know it! But I won't tell!"], ['w', 'ও জানে না, ভাব নিচ্ছে!', "He doesn't know, he's bluffing!"],
  ['w', 'ওর দিকে তাকিও না, হাসি পাবে!', "Don't look at him, you'll laugh!"], ['h', 'Pssst! ও রেগে আছে!', "Pssst! She's angry!"],
  ['h', 'তাড়া নেই, আমার চা এখনো গরম!', 'No hurry, my tea is still hot!'], ['w', 'আস্তে ভাবো, ও ঘুমাচ্ছে!', 'Think quietly, he is asleep!'],
  ['h', 'বাজি ধরবে? আমি হারব!', 'Want to bet? I will lose!'], ['w', 'Ruhe bitte! এখানে পড়া চলছে!', 'Ruhe bitte! Someone is learning!'],
  ['h', 'আমার দাড়িও এটা জানে!', 'Even my beard knows this!'], ['w', 'ওর দাড়িতে উত্তর লেখা নেই!', 'The answer is not in his beard!'],
  ['h', 'এটা পারলে আজ আমি রান্না করব!', 'Get it right and I will cook!'], ['w', 'প্লিজ ভুল কোরো, ওর রান্না খেয়েছ?', 'Have you tried his cooking? Careful!'],
  ['h', 'Los, los! আমরা গুনছি না!', "Los, los! We're not counting!"], ['w', 'মাথা ঠান্ডা রাখো, আমি ওকে সামলাচ্ছি!', "Stay cool, I'll handle him!"],
  ['h', 'হিন্ট লাগবে? আমারও লাগবে!', 'Need a hint? Me too!'], ['w', 'তুমি ভাবো, আমরা ঝগড়া করি!', 'You think, we argue!'],
];
// What the other one says to a tip about German (js/tips.js): [Bengali, English]
export const WOW = [
  ['সত্যি? আমি তো জানতাম না!', "Really? I didn't know that!"], ['এটা তো আমিই তোমাকে শিখিয়েছি!', 'I taught you that!'], ['লিখে রাখো, কাল ভুলে যাবে!', "Write it down, you'll forget it!"],
  ['Echt? তাহলে এত দিন ভুল বলেছি!', 'Echt? Then I always said it wrong!'], ['Genau! একদম ঠিক।', 'Genau! Exactly.'], ['আবার বলো, আমি চা আনছিলাম!', 'Say that again, I was getting tea!'],
  ['Aha! এখন সব পরিষ্কার!', 'Aha! Now it all makes sense!'], ['প্রফেসর সাহেব শুরু করলেন!', 'Here comes the professor!'], ['বাহ, আজ তুমি কাজের কথা বললে!', 'Wow, something useful from you!'],
  ['Moment! আরেকবার, আস্তে!', 'Moment! Once more, slowly!'], ['এটা পরীক্ষায় আসবেই!', 'That will be in the exam!'], ['Krass! ভাষাটা পাগল!', 'Krass! What a crazy language!'],
];

export const HELLO = [
  [
    ['h', 'Hallo! Ich bin Herr Brezel.', 'Hallo! Ich bin Herr Brezel.', 'proud/bored'],
    ['w', 'আর আমি Frau Jilapi। ওর চেয়ে মিষ্টি!', 'And I am Frau Jilapi. Sweeter than him!', 'oh/win'],
    ['h', 'আমার গায়ে কিন্তু লবণ আছে!', 'But I come with salt!', 'explain/laugh', 'ha'],
    ['w', 'তাই তো কেউ দুইটা খায় না!', 'That is why nobody eats two!', 'ashamed/tease', 'ha'],
  ],
  [
    ['w', 'আমি Frau Jilapi। আড়াই প্যাঁচ!', 'I am Frau Jilapi. Two and a half twists!', 'listen/proud'],
    ['h', 'Und ich bin Herr Brezel. তিন প্যাঁচ!', 'Und ich bin Herr Brezel. Three twists!', 'proud/oh'],
    ['w', 'তোমার প্যাঁচ শুধু জুতার ফিতায়!', 'Your only twist is in your shoelaces!', 'caught/laugh', 'ha'],
  ],
  [
    ['h', 'Herr Brezel. Ich bin der Chef hier.', 'Herr Brezel. Ich bin der Chef hier.', 'proud/listen'],
    ['w', 'Frau Jilapi. Ich bin die Chefin vom Chef.', 'Frau Jilapi. Ich bin die Chefin vom Chef.', 'oh/proud'],
    ['h', 'ঠিক আছে, আমি চা বানাই...', 'Fine, I will make the tea…', 'ashamed/win', 'ha'],
  ],
  [
    ['h', 'Herr Brezel! শব্দটা die Brezel, কিন্তু আমি পুরুষ!', 'Herr Brezel! The word is die Brezel, but I am a man!', 'explain/listen'],
    ['w', 'জার্মান ভাষা তোমাকে চিনে ফেলেছে!', 'The German language has seen through you!', 'oh/tease', 'ha'],
    ['h', 'আর Frau Jilapi? der, die না das?', 'And Frau Jilapi? der, die or das?', 'ask/think'],
    ['w', 'die Königin!', 'die Königin!', 'bored/proud', 'love'],
  ],
  [
    ['w', 'আমি Frau Jilapi। গরম গরম রাগ করি!', 'I am Frau Jilapi. I get angry while still hot!', 'listen/proud'],
    ['h', 'আমি Herr Brezel। ঠান্ডা হলেও শক্ত থাকি!', 'I am Herr Brezel. Even cold, I stay tough!', 'proud/bored'],
    ['w', 'শক্ত না, বাসি!', 'Not tough. Stale!', 'caught/shout', 'angry'],
    ['h', 'Willkommen! দেখলে কী সহ্য করি?', 'Willkommen! See what I live with?', 'explain/laugh', 'ha'],
  ],
  [
    ['h', 'Guten Tag! Herr Brezel, Bart und Brille.', 'Guten Tag! Herr Brezel, Bart und Brille.', 'proud/listen'],
    ['w', 'দাড়ি আর চশমা বাদ দিলে কী থাকে?', 'Take away beard and glasses, what is left?', 'oh/tease'],
    ['h', 'শুধু ক্ষুধা!', 'Only hunger!', 'laugh/laugh', 'ha'],
    ['w', 'আমি Frau Jilapi। বুদ্ধিটা আমার দায়িত্বে।', 'I am Frau Jilapi. The brains are my department.', 'ashamed/proud'],
  ],
  [
    ['w', 'আমাকে চেনো? Frau Jilapi!', 'Do you know me? Frau Jilapi!', 'listen/happy'],
    ['h', 'আমার নাম বলো না কেন?', 'Why do you not say my name?', 'sulk/whistle'],
    ['w', 'আচ্ছা! আর এটা আমার Herr Brezel, নাশতার সময় কিনেছি।', 'All right! And this is my Herr Brezel, I bought him at breakfast.', 'oh/tease', 'ha'],
    ['h', 'Im Angebot war ich nicht!', 'Im Angebot war ich nicht!', 'shout/laugh', 'angry'],
  ],
  [
    ['h', 'Herr Brezel hier! আজ আমি ভুল করব না।', 'Herr Brezel here! Today I will make no mistakes.', 'proud/listen'],
    ['w', 'Frau Jilapi hier! এটাই তোমার প্রথম ভুল।', 'Frau Jilapi here! That was your first one.', 'oh/win', 'ha'],
    ['h', 'Los geht’s, bevor sie weiterzählt!', 'Los geht’s, bevor sie weiterzählt!', 'panic/laugh', 'ha'],
  ],
];

export const ENDS = {
  punch: [['', '', '', 'ashamed/windup', '', 0.7], ['', '', '', 'hit/punch', 'pow', 0.9], ['h', 'এতগুলো তারা কোথা থেকে এলো?', 'Where do all these stars come from?', 'dizzy/punchDone', 'dizzy', 3]],
  propose: [['h', 'Willst du mich heiraten?', 'Willst du mich heiraten?', 'kneel/wow', '', 2.4], ['w', 'আমরা তো বিবাহিত!', 'We are already married!', 'kneel/moved', '', 2.2], ['h', 'Dann noch einmal!', 'Dann noch einmal!', 'kneelHappy/meltFar', 'love', 2.6]],
  slipper: [['w', 'আমার জুতা কোথায়?', 'Where is my slipper?', 'caught/aim', 'angry', 1.8], ['', '', '', 'duck/thrown', 'shoe', 1.1], ['h', 'Daneben!', 'Daneben!', 'win/grr', 'spark', 2]],
  dance: [['', '', '', 'dance/danceShut', 'music', 1.5], ['', '', '', 'danceShut/dance', 'music', 1.5]],
  selfie: [['h', 'Bitte lächeln!', 'Bitte lächeln!', 'selfie/model', '', 1.7], ['', '', '', 'selfie/model', 'flash', 0.4], ['w', 'আমার চোখ বন্ধ ছিল! আবার!', 'My eyes were shut! Again!', 'ashamed/scold', '', 2.2]],
  rain: [['', '', '', 'soaked/pout', 'rain', 2.6]],
  tongue: [['w', 'Ätsch!', 'Ätsch!', 'oh/tongue', '', 2.2]],
  treat: [['h', 'শেষ জিলাপিটা তোমার!', 'The last jilapi is yours!', 'treat/wow', '', 2.2], ['w', 'Endlich ein kluger Mann!', 'Endlich ein kluger Mann!', 'treat/meltFar', 'love', 2.4]],
  beard: [['h', 'Aua! Mein Bart!', 'Aua! Mein Bart!', 'pulled/pull', 'spark', 2.4]],
  hug: [['', '', '', 'hug/hug', 'love', 2.4]],
  five: [['', '', '', 'five/five', 'stars', 1.8]],
  bow: [['', '', '', 'bow/bow', '', 1.8]],
};
export const ENDS_OF = {
  fight: ['punch', 'slipper', 'rain', 'beard', 'propose', 'tongue'], tease: ['punch', 'tongue', 'slipper', 'selfie', 'beard'],
  laugh: ['dance', 'selfie', 'five', 'bow', 'treat', 'hug'], sulk: ['propose', 'treat', 'hug', 'dance', 'rain'], hello: ['bow', 'five', 'dance', 'punch', 'selfie'],
};
