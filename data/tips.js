// What the couple tells the learner during lessons: something about the unit's subject, its grammar or real spoken German.
// Keyed by unit id, three or more for each: [kind, Bengali, English]; **bold** marks the German. German stays German.
//   gram   the unit's grammar in one line      trick  a way to remember, or a mistake to avoid
//   say    an expression from everyday life    fact   something about life in Germany
// GENERAL is for word rounds and reviews, which belong to no unit. Tips about single words are made in js/tips.js.
export const GENERAL = [
  ['trick', 'শব্দ সবসময় আর্টিকেলসহ শেখো: শুধু Tisch না, **der Tisch**। পরে আলাদা করে আর্টিকেল শেখা দ্বিগুণ খাটুনি।', 'Always learn a word with its article: not Tisch but **der Tisch**. Learning the article later is twice the work.'],
  ['trick', 'জোড়া শব্দের আর্টিকেল আসে **শেষ** অংশ থেকে: der Kaffee + die Tasse = **die** Kaffeetasse।', 'A compound takes the article of its **last** part: der Kaffee + die Tasse = **die** Kaffeetasse.'],
  ['trick', '**-ung, -heit, -keit, -schaft, -ion** দিয়ে শেষ হলে সবসময় **die**।', 'Words in **-ung, -heit, -keit, -schaft, -ion** are always **die**.'],
  ['trick', '**-chen** আর **-lein** সবকিছু ছোট করে দেয়, আর সবসময় **das**: das Kätzchen।', '**-chen** and **-lein** make things small and are always **das**: das Kätzchen.'],
  ['trick', 'সকালে শেখা শব্দ রাতে একবার মনে করো। ভুলে যাওয়ার ঠিক আগে মনে করলেই সবচেয়ে বেশি টেকে।', 'Recall in the evening what you learned in the morning. Remembering just before you forget works best.'],
  ['say', '**Genau!** মানে „ঠিক তাই“। কথার ফাঁকে জার্মানরা এটা সারাক্ষণ বলে, তুমিও বলো।', '**Genau!** means "exactly". Germans say it all the time in conversation, so should you.'],
  ['say', 'বুঝতে পারোনি? **Wie bitte?** বললেই আবার বলবে। শুধু Was? বললে একটু রুক্ষ শোনায়।', 'Did not understand? Say **Wie bitte?** and they will repeat it. A bare Was? sounds a bit rude.'],
  ['trick', '**ch** দুই রকম: ich-এ নরম, a, o, u-এর পরে গলা থেকে: **ach, Buch**।', '**ch** has two sounds: soft in ich, from the throat after a, o, u: **ach, Buch**.'],
  ['trick', 'সব নাউন **বড় হাতের অক্ষরে** শুরু হয়। তাই লেখা পড়ার সময় নাউন চেনা সবচেয়ে সহজ।', 'Every noun starts with a **capital letter**, so nouns are the easiest thing to spot in a text.'],
  ['say', 'মুখে **habe ich** হয়ে যায় **hab ich**, আর **etwas** হয়ে যায় **was**। শুনতে গেলে এটা জানা চাই।', 'In speech **habe ich** becomes **hab ich** and **etwas** becomes **was**. Good to know when you listen.'],
];

export default {
  // ---------- A2 ----------
  'a2-v-familie': [
    ['gram', '**sein** আর **haben** কথাতেও Präteritum হয়: Ich **war** krank, ich **hatte** keine Zeit।', '**sein** and **haben** use the Präteritum even in speech: Ich **war** krank, ich **hatte** keine Zeit.'],
    ['trick', '**Groß-** যোগ করলে এক প্রজন্ম ওপরে, **Urgroß-** যোগ করলে আরও এক: Großvater, Urgroßvater।', '**Groß-** goes up one generation, **Urgroß-** one more: Großvater, Urgroßvater.'],
    ['say', '**Geschwister** মানে ভাইবোন একসাথে। প্রশ্নটা হলো: **Hast du Geschwister?**', '**Geschwister** means brothers and sisters together. The question is: **Hast du Geschwister?**'],
  ],
  'a2-s-zoo': [
    ['gram', '**ihr** Hund মানে তার (মেয়ের) কুকুর, **Ihr** Hund মানে আপনার কুকুর। একটা বড় হাতের I, পুরো অর্থ আলাদা!', '**ihr** Hund is her dog, **Ihr** Hund is your dog (formal). One capital letter changes everything!'],
    ['say', '**Da steppt der Bär!** ভালুক নাচছে মানে পার্টি জমে গেছে।', '**Da steppt der Bär!** The bear is dancing: the party is great.'],
    ['fact', '**Kindergarten** শব্দটা জার্মান। ইংরেজরাও শব্দটা হুবহু নিয়ে নিয়েছে।', '**Kindergarten** is a German word that English took over unchanged.'],
  ],
  'a2-v-essen': [
    ['gram', 'Ich **will** einen Kaffee শুনতে রুক্ষ। বলো: Ich **hätte gern** einen Kaffee।', 'Ich **will** einen Kaffee sounds rude. Say: Ich **hätte gern** einen Kaffee.'],
    ['fact', 'বকশিশ টেবিলে ফেলে আসে না। টাকা দেওয়ার সময় মুখে বলে: **Stimmt so!** (বাকিটা রাখুন)।', 'You do not leave the tip on the table. You say it while paying: **Stimmt so!** (keep the change).'],
    ['say', '**Das ist mir Wurst.** সসেজের কথা না! মানে „আমার কিছু যায় আসে না“।', '**Das ist mir Wurst.** Not about sausage! It means "I do not care".'],
  ],
  'a2-s-fruehstueck': [
    ['gram', 'নাউনের না = **kein**, বাকি সবকিছুর না = **nicht**: **keine** Butter, aber **nicht** frisch।', 'No with a noun = **kein**, with everything else = **nicht**: **keine** Butter, aber **nicht** frisch.'],
    ['fact', 'জার্মানিতে রুটির তিন হাজারেরও বেশি রকম আছে। তাই সকালে শুধু „ein Brot“ চাইলে দোকানি জিজ্ঞেস করবেই: কোনটা?', 'Germany has more than three thousand kinds of bread. Ask for just "ein Brot" and they will ask: which one?'],
    ['trick', '**das Brötchen**: Brot + **-chen** = ছোট রুটি। -chen দেখলেই **das**।', '**das Brötchen**: Brot + **-chen** = small bread. With -chen it is always **das**.'],
  ],
  'a2-v-alltag': [
    ['gram', 'দুই টুকরা ক্রিয়ার প্রথম অংশ লাফ দিয়ে শেষে চলে যায়: Ich **stehe** um sieben **auf**।', 'The first part of a separable verb jumps to the end: Ich **stehe** um sieben **auf**.'],
    ['fact', 'নতুন বাসায় উঠলে দুই সপ্তাহের মধ্যে **Anmeldung** করতে হয়।', 'After moving in you have to register within two weeks: the **Anmeldung**.'],
    ['say', '**Alles klar!** মানে „বুঝেছি, ঠিক আছে“। অফিসে, ফোনে, সবখানে চলে।', '**Alles klar!** means "got it, all right". It works in offices, on the phone, everywhere.'],
  ],
  'a2-s-postkarte': [
    ['gram', 'ঘড়ির সময়ে **um**, দিনে **am**, মাসে **im**: **um** acht Uhr, **am** Montag, **im** Mai।', 'Clock time takes **um**, days **am**, months **im**: **um** acht Uhr, **am** Montag, **im** Mai.'],
    ['trick', '**leihen** দুই দিকেই চলে: Ich leihe **dir** ein Buch (ধার দিই), Ich leihe **mir** ein Buch (ধার নিই)।', '**leihen** goes both ways: Ich leihe **dir** ein Buch (lend), Ich leihe **mir** ein Buch (borrow).'],
    ['fact', 'জার্মান **Postleitzahl** সবসময় পাঁচ অঙ্কের। কোবলেনৎসেরটা শুরু হয় 560 দিয়ে।', 'A German **Postleitzahl** always has five digits. In Koblenz it starts with 560.'],
  ],
  'a2-v-einkaufen': [
    ['gram', 'বড়-ছোট তুলনায় **als**, সমান হলে **so … wie**: billiger **als**, **so** teuer **wie**।', 'Different: **als**. Equal: **so … wie**. billiger **als**, **so** teuer **wie**.'],
    ['fact', 'রবিবারে প্রায় সব দোকান বন্ধ। শনিবারেই বাজার সেরে রাখো!', 'Almost every shop is closed on Sunday. Do your shopping on Saturday!'],
    ['say', 'দোকানে শুধু দেখছ? বলো: **Ich schaue nur.** বিক্রেতা আর পিছু নেবে না।', 'Just looking? Say **Ich schaue nur.** and the shop assistant leaves you alone.'],
  ],
  'a2-s-anzug': [
    ['gram', '**welcher** আর **dieser** ঠিক der, die, das-এর মতো শেষ হয়: **der** Anzug, **welcher** Anzug, **dieser** Anzug।', '**welcher** and **dieser** end like der, die, das: **der** Anzug, **welcher** Anzug, **dieser** Anzug.'],
    ['say', '**Kleider machen Leute.** পোশাকই মানুষকে মানুষ বানায়। স্যুট কেনার ভালো অজুহাত!', '**Kleider machen Leute.** Clothes make the man. A good excuse to buy a suit!'],
    ['trick', '**sich umziehen** = কাপড় বদলানো, **umziehen** = বাসা বদলানো। sich ভুলে গেলে পুরো বাসা নিয়ে যেতে হবে!', '**sich umziehen** = change clothes, **umziehen** = move house. Forget sich and you have to pack everything!'],
  ],
  'a2-v-wohnen': [
    ['gram', '**Wohin?** হলে Akkusativ, **Wo?** হলে Dativ: auf **den** Tisch legen, auf **dem** Tisch liegen।', '**Wohin?** takes the accusative, **Wo?** the dative: auf **den** Tisch legen, auf **dem** Tisch liegen.'],
    ['fact', '**2-Zimmer-Wohnung** মানে দুটো রুম মিলিয়েই সব। রান্নাঘর আর বাথরুম গোনায় ধরে না।', 'A **2-Zimmer-Wohnung** has two rooms in all. Kitchen and bathroom are not counted.'],
    ['trick', '**Kaltmiete** শুধু ভাড়া, **Warmmiete** খরচসহ। বাসা দেখার সময় সবসময় warm জিজ্ঞেস করো।', '**Kaltmiete** is the bare rent, **Warmmiete** includes costs. Always ask for the warm price.'],
  ],
  'a2-s-sessel': [
    ['gram', '**mit, nach, aus, zu, von, bei** সবসময় Dativ। **für, ohne, durch, gegen, um** সবসময় Akkusativ।', '**mit, nach, aus, zu, von, bei** always take the dative. **für, ohne, durch, gegen, um** always the accusative.'],
    ['trick', 'যন্ত্রের নাম **-er** দিয়ে শেষ হলে সাধারণত **der**: der Staubsauger, der Fernseher, der Drucker।', 'Machines in **-er** are usually **der**: der Staubsauger, der Fernseher, der Drucker.'],
    ['say', '**Passt!** এক শব্দে „ঠিক আছে, হয়ে যাবে“। সোফা মাপতেও চলে, দেখা করার সময় ঠিক করতেও চলে।', '**Passt!** One word for "fine, that works", for sofas and for appointments.'],
  ],
  'a2-v-freizeit': [
    ['gram', 'এক জায়গা থেকে আরেক জায়গায় গেলে Perfekt হয় **sein** দিয়ে: Ich **bin** gelaufen, aber ich **habe** gespielt।', 'Going from A to B makes the Perfekt with **sein**: Ich **bin** gelaufen, aber ich **habe** gespielt.'],
    ['trick', '**-ieren** ক্রিয়ায় ge- বসে না: fotografieren, **fotografiert**। এক ঝামেলা কম!', 'Verbs in **-ieren** take no ge-: fotografieren, **fotografiert**. One thing less to worry about!'],
    ['say', '**Hast du Lust?** মানে „ইচ্ছা আছে?“ উত্তর: **Klar!** বা **Heute nicht.**', '**Hast du Lust?** means "do you feel like it?" Answer: **Klar!** or **Heute nicht.**'],
  ],
  'a2-s-cricket': [
    ['gram', 'ক্রিয়া আর তার preposition একসাথে শেখো: warten **auf**, denken **an**, sich interessieren **für**।', 'Learn the verb with its preposition: warten **auf**, denken **an**, sich interessieren **für**.'],
    ['say', '**Ich drücke dir die Daumen!** ইংরেজিতে আঙুল ক্রস করে, জার্মানরা বুড়ো আঙুল চেপে ধরে।', '**Ich drücke dir die Daumen!** The English cross their fingers, Germans press their thumbs.'],
    ['fact', 'প্রায় প্রতিটা ছোট শহরেই একটা **Sportverein** আছে। নতুন বন্ধু পাওয়ার সবচেয়ে সহজ জায়গা।', 'Almost every small town has a **Sportverein**, the easiest place to find friends.'],
  ],
  'a2-v-gesundheit': [
    ['gram', 'হুকুম দিতে du বাদ যায়: du trinkst, **Trink!** কিন্তু Sie থাকে: **Trinken Sie!**', 'For a command, du disappears: du trinkst, **Trink!** But Sie stays: **Trinken Sie!**'],
    ['fact', 'রাতে বা ছুটির দিনে ডাক্তার লাগলে **116 117**। জীবন-মরণ অবস্থায় **112**।', 'Need a doctor at night or on a holiday? **116 117**. If it is life-threatening: **112**.'],
    ['say', 'অসুস্থ কাউকে বলো **Gute Besserung!** আর হাঁচি দিলে **Gesundheit!**', 'Say **Gute Besserung!** to someone ill and **Gesundheit!** when they sneeze.'],
  ],
  'a2-s-tomaten': [
    ['gram', '**mich** কাকে, **mir** কার কাছে: Er sieht **mich**. Er hilft **mir**.', '**mich** is whom, **mir** is to whom: Er sieht **mich**. Er hilft **mir**.'],
    ['say', '**Hast du Tomaten auf den Augen?** চোখে টমেটো? মানে „চোখের সামনের জিনিস দেখছ না?“', '**Hast du Tomaten auf den Augen?** Tomatoes on your eyes? It means "can you not see what is right there?"'],
    ['trick', '**helfen** সবসময় Dativ নেয়। তাই Ich helfe **dich** না, Ich helfe **dir**।', '**helfen** always takes the dative: not Ich helfe **dich** but Ich helfe **dir**.'],
  ],
  'a2-v-reisen': [
    ['gram', 'যানবাহনে **mit + Dativ**: mit **dem** Zug, mit **der** Bahn। হেঁটে গেলে: **zu Fuß**।', 'Transport takes **mit + dative**: mit **dem** Zug, mit **der** Bahn. Walking is **zu Fuß**.'],
    ['trick', 'শহর আর দেশে **nach**: nach Köln। কিন্তু আর্টিকেলওয়ালা দেশে **in**: in **die** Türkei।', 'Cities and countries take **nach**: nach Köln. Countries with an article take **in**: in **die** Türkei.'],
    ['say', '**Ich verstehe nur Bahnhof.** শুধু „স্টেশন“ বুঝলাম, মানে কিছুই বুঝিনি!', '**Ich verstehe nur Bahnhof.** I only understand "station": I understand nothing at all!'],
  ],
  'a2-s-stadttour': [
    ['gram', 'ভদ্র প্রশ্নে ক্রিয়া শেষে যায়: Können Sie mir sagen, wo der Bahnhof **ist**?', 'In a polite question the verb goes last: Können Sie mir sagen, wo der Bahnhof **ist**?'],
    ['fact', '**Deutsches Eck** ঠিক সেই জায়গা যেখানে মোজেল নদী রাইনে এসে মেশে।', 'The **Deutsches Eck** is exactly where the Moselle flows into the Rhine.'],
    ['say', 'রাস্তায় কাউকে থামাতে: **Entschuldigung, darf ich Sie kurz etwas fragen?**', 'To stop someone in the street: **Entschuldigung, darf ich Sie kurz etwas fragen?**'],
  ],
  'a2-v-wetter': [
    ['gram', '**weil** এলে ক্রিয়া দৌড়ে শেষে: Ich bleibe zu Hause, weil es **regnet**।', 'After **weil** the verb runs to the end: Ich bleibe zu Hause, weil es **regnet**.'],
    ['trick', 'দিন, মাস, ঋতু সব **der**: der Montag, der Mai, der Sommer। একসাথে ২৩টা শব্দ শেখা শেষ!', 'Days, months and seasons are all **der**: der Montag, der Mai, der Sommer. That is 23 words in one go!'],
    ['say', '**Es gibt kein schlechtes Wetter, nur falsche Kleidung.** বৃষ্টিতেও হাঁটতে যাওয়ার জার্মান অজুহাত।', '**Es gibt kein schlechtes Wetter, nur falsche Kleidung.** The German reason to go for a walk in the rain.'],
  ],
  'a2-s-ziege': [
    ['gram', '**denn** জায়গা নেয় না, **deshalb** নেয়: denn **ich habe** Hunger, deshalb **esse ich**।', '**denn** takes no position, **deshalb** does: denn **ich habe** Hunger, deshalb **esse ich**.'],
    ['say', '**Null Bock!** Bock মানে পাঁঠা, তবে কথাটার মানে „একদম ইচ্ছা নেই“। শুধু বন্ধুদের সাথে!', '**Null Bock!** Bock is a billy goat, but this means "no way, I do not feel like it". Only among friends!'],
    ['trick', '**trotzdem** মানে „তবুও“: Es regnet. **Trotzdem** gehe ich raus। ক্রিয়া সাথে সাথে পেছনে।', '**trotzdem** means "even so": Es regnet. **Trotzdem** gehe ich raus. The verb follows at once.'],
  ],
  'a2-s-uni': [
    ['gram', 'Relativsatz-এ der, die, das আবার আসে, আর ক্রিয়া শেষে যায়: der Mann, **der** dort **steht**।', 'In a relative clause der, die, das return and the verb goes last: der Mann, **der** dort **steht**.'],
    ['trick', '**studieren** শুধু বিশ্ববিদ্যালয়ে। ঘরে বসে জার্মান পড়লে সেটা **lernen**।', '**studieren** is only for university. Working on your German at home is **lernen**.'],
    ['say', '**Übung macht den Meister.** অনুশীলনই ওস্তাদ বানায়। তাই এগিয়ে চলো!', '**Übung macht den Meister.** Practice makes perfect, so keep going!'],
  ],
  'a2-v-arbeit': [
    ['gram', 'সামনে কিছু আসছে: sich freuen **auf**। হয়ে গেছে: sich freuen **über**।', 'Something to come: sich freuen **auf**. It has happened: sich freuen **über**.'],
    ['say', 'কাজ শেষে সহকর্মীকে বলো: **Schönen Feierabend!**', 'When work is over, say to your colleagues: **Schönen Feierabend!**'],
    ['trick', 'ein-এর পরে বিশেষণ আর্টিকেলের চিহ্ন দেখায়: ein gut**er** Job (d**er**), ein gut**es** Team (da**s**)।', 'After ein the adjective shows the article: ein gut**er** Job (d**er**), ein gut**es** Team (da**s**).'],
  ],
  // ---------- B1 ----------
  'b1-v-smalltalk': [
    ['gram', '**etwas, nichts, viel**-এর পরে বিশেষণ নাউন হয়ে যায়: etwas **Neues**। বড় হাতের অক্ষর আর -es!', 'After **etwas, nichts, viel** an adjective becomes a noun: etwas **Neues**, with a capital and -es!'],
    ['say', '**Na?** দুই অক্ষরেই পুরো প্রশ্ন: „কী খবর?“ উত্তরও দিতে পারো: **Na!**', '**Na?** Two letters for a whole question: "how are things?" You may even answer: **Na!**'],
    ['trick', 'প্রশ্নে **eigentlich** দিলে কথাটা নরম শোনায়: Wo wohnst du **eigentlich**?', '**eigentlich** makes a question sound softer: Wo wohnst du **eigentlich**?'],
    ['fact', 'আবহাওয়া দিয়ে শুরু করলে জার্মানিতে কখনো ভুল হয় না। বেতন দিয়ে শুরু করলে হয়!', 'In Germany you never go wrong starting with the weather. You do if you start with salaries!'],
  ],
  'b1-v-verben-alltag': [
    ['gram', 'দুই টুকরা ক্রিয়ায় **zu** মাঝখানে ঢোকে: Vergiss nicht, mich an**zu**rufen!', 'With a separable verb **zu** goes in the middle: Vergiss nicht, mich an**zu**rufen!'],
    ['trick', 'Modalverb-এর সাথে zu **কখনো না**: Ich muss **gehen**। কিন্তু: Ich habe keine Lust **zu** gehen।', '**Never** zu with a modal verb: Ich muss **gehen**. But: Ich habe keine Lust **zu** gehen.'],
    ['say', '**Das schaffst du!** মানে „তুমি পারবে!“ আজকের লেসনের জন্যও খাটে।', '**Das schaffst du!** means "you can do it!" That goes for this lesson too.'],
  ],
  'b1-v-telefon': [
    ['gram', 'হ্যাঁ-না প্রশ্ন জুড়তে **ob** লাগে: Ich weiß nicht, **ob** er da **ist**।', 'To embed a yes-or-no question you need **ob**: Ich weiß nicht, **ob** er da **ist**.'],
    ['say', 'ফোনে Auf Wiedersehen না, **Auf Wiederhören**। কেউ তো কাউকে দেখছে না!', 'On the phone it is **Auf Wiederhören**, not Auf Wiedersehen. After all, nobody can see you!'],
    ['trick', 'ফোনে **zwei** আর **drei** গুলিয়ে যায়, তাই অনেকে বলে **zwo**।', 'On the phone **zwei** and **drei** sound alike, so many people say **zwo**.'],
  ],
  'b1-s-lkw': [
    ['trick', '**der LKW** মানে **L**ast**k**raft**w**agen, **der PKW** মানে সাধারণ গাড়ি। Wagen **der**, তাই দুটোই der।', '**der LKW** is a **L**ast**k**raft**w**agen, **der PKW** a car. Wagen is **der**, so both are.'],
    ['fact', 'হলুদ বোর্ডে **Umleitung** দেখলে রাস্তা বন্ধ, ঘুরে যেতে হবে।', 'A yellow sign saying **Umleitung** means the road is closed and you must go round.'],
    ['say', '**Ich stehe im Stau.** দেরির সবচেয়ে বিশ্বাসযোগ্য কারণ!', '**Ich stehe im Stau.** The most believable excuse for being late!'],
  ],
  'b1-v-einladung': [
    ['gram', '**irgend-** যোগ করলে „যেকোনো একটা“: **irgendwo, irgendwer, irgendwas**।', '**irgend-** makes it "some … or other": **irgendwo, irgendwer, irgendwas**.'],
    ['fact', 'দাওয়াত আটটায় মানে আটটাই। আধা ঘণ্টা দেরি করলে আগে ফোন করে দাও।', 'Invited for eight means eight. If you will be half an hour late, call first.'],
    ['say', 'দাওয়াতে জিজ্ঞেস করো: **Soll ich etwas mitbringen?** সালাদ আনতে বললে সত্যিই এনো!', 'Ask your host: **Soll ich etwas mitbringen?** If they say salad, really bring one!'],
  ],
  'b1-s-dieb': [
    ['say', '**Da ist etwas faul.** এখানে কিছু একটা পচা, মানে সন্দেহজনক।', '**Da ist etwas faul.** Something is rotten here, so something is suspicious.'],
    ['fact', 'পুলিশের নম্বর **110**। ফায়ার সার্ভিস আর অ্যাম্বুলেন্স **112**।', 'The police number is **110**. Fire brigade and ambulance: **112**.'],
    ['trick', '**stehlen, stahl, gestohlen**: e, a, o। ঠিক একই ছন্দ **nehmen, nahm, genommen**-এ।', '**stehlen, stahl, gestohlen**: e, a, o. The same rhythm as **nehmen, nahm, genommen**.'],
  ],
  'b1-v-arzt': [
    ['gram', 'পরামর্শ দিতে **sollte**: Sie **sollten** mehr schlafen। হুকুমের চেয়ে অনেক নরম।', 'For advice use **sollte**: Sie **sollten** mehr schlafen. Much softer than a command.'],
    ['fact', 'অসুস্থ হলে অফিসকে **প্রথম দিনেই** জানাতে হয়: **sich krankmelden**।', 'If you are ill you have to tell your employer **on the first day**: **sich krankmelden**.'],
    ['say', '**Mir ist schlecht** মানে বমি বমি লাগছে। „আমি খারাপ মানুষ“ না!', '**Mir ist schlecht** means "I feel sick", not "I am a bad person"!'],
  ],
  'b1-v-unterwegs': [
    ['gram', 'অতীতে একবার ঘটলে **als**, বারবার হলে **wenn**: **Als** ich klein war … Immer **wenn** es regnet …', 'Once in the past: **als**. Again and again: **wenn**. **Als** ich klein war … Immer **wenn** es regnet …'],
    ['say', '**Ist hier noch frei?** ট্রেনে বসার আগে এই চারটা শব্দই যথেষ্ট।', '**Ist hier noch frei?** Four words are all you need before you sit down on a train.'],
    ['trick', 'স্টেশনে **Gleis 5** মানে ৫ নম্বর লাইন। আর **heute abweichend von Gleis 7** শুনলে দৌড় দাও!', '**Gleis 5** is platform 5. When you hear **heute abweichend von Gleis 7**: run!'],
  ],
  'b1-s-flohmarkt': [
    ['say', 'দামাদামি করতে: **Was ist Ihr letzter Preis?** বা **Geht da noch was?**', 'To bargain: **Was ist Ihr letzter Preis?** or **Geht da noch was?**'],
    ['trick', 'কী দিয়ে তৈরি? **aus** + জিনিস, আর্টিকেল ছাড়া: **aus Holz, aus Glas, aus Gold**।', 'What is it made of? **aus** + material without an article: **aus Holz, aus Glas, aus Gold**.'],
    ['fact', '**Flohmarkt** মানে সত্যিই „মাছির (Floh) বাজার“। ইংরেজিতেও flea market।', '**Flohmarkt** really is a market of fleas (Floh), just like flea market in English.'],
  ],
  'b1-v-geld': [
    ['gram', 'সবচেয়ে কম দাম: am billig**sten**। নাউনের আগে: der billig**ste** Laden।', 'The cheapest: am billig**sten**. Before a noun: der billig**ste** Laden.'],
    ['trick', 'জার্মানরা কমা আর ফুলস্টপ উল্টো লেখে: **1.000,50 €** মানে এক হাজার ইউরো পঞ্চাশ সেন্ট।', 'Germans swap the comma and the point: **1.000,50 €** is one thousand euros and fifty cents.'],
    ['say', '**Ich bin pleite.** ব্যাংক খালি, পকেট খালি। মাসের শেষের সবচেয়ে সত্যি কথা।', '**Ich bin pleite.** Broke: the truest sentence at the end of the month.'],
  ],
  'b1-s-streik': [
    ['trick', '**-schaft** দিয়ে শেষ হলে সবসময় **die**: die Gewerk**schaft**, die Mann**schaft**।', 'Words in **-schaft** are always **die**: die Gewerk**schaft**, die Mann**schaft**.'],
    ['fact', 'বছরে কমপক্ষে চার সপ্তাহ ছুটি আইনেই লেখা আছে: **Bundesurlaubsgesetz**। শব্দটাই একটা ব্যায়াম!', 'At least four weeks of holiday a year are written in the law: the **Bundesurlaubsgesetz**. The word alone is a workout!'],
    ['say', '**So geht das nicht weiter!** মানে „এভাবে আর চলতে পারে না!“ ধর্মঘটেও চলে, বাসনের ঝগড়াতেও।', '**So geht das nicht weiter!** "It cannot go on like this!" Good for strikes and for arguments about the dishes.'],
  ],
  'b1-v-buero': [
    ['gram', '**werden** + infinitive শুধু ভবিষ্যৎ না, অনুমানও: Er **wird** im Stau **stehen** (নিশ্চয়ই জ্যামে)।', '**werden** + infinitive is also a guess: Er **wird** im Stau **stehen** (he is probably stuck in traffic).'],
    ['say', 'দুপুরে অফিসে সবাই সবাইকে বলে **Mahlzeit!** উত্তরও একই: **Mahlzeit!**', 'At noon people at work greet each other with **Mahlzeit!** The answer is the same.'],
    ['trick', 'ইমেইলের শেষে **Mit freundlichen Grüßen**, তারপর কমা **বসে না**।', 'End an email with **Mit freundlichen Grüßen**, and put **no** comma after it.'],
  ],
  'b1-s-kochduell': [
    ['say', '**Viele Köche verderben den Brei.** বেশি রাঁধুনি মানেই ঝোল নষ্ট। আমাদের রান্নাঘরে দুজনই অনেক!', '**Viele Köche verderben den Brei.** Too many cooks spoil the broth. In our kitchen two are too many!'],
    ['trick', '**schmecken** Dativ নেয়: Das schmeckt **mir**। খাবারটা আমাকে ভালো লাগায়।', '**schmecken** takes the dative: Das schmeckt **mir**.'],
    ['fact', 'টোস্ট করার সময় চোখে চোখ রেখে **Prost!** বলতে হয়। না তাকালে অনেকেই মজা করে খোঁচা দেবে।', 'Look each other in the eye when you say **Prost!** Otherwise someone will tease you about it.'],
  ],
  'b1-v-familie': [
    ['gram', 'Relativpronomen-এ preposition আগে বসে: die Frau, **mit der** ich spreche।', 'The preposition comes before the relative pronoun: die Frau, **mit der** ich spreche.'],
    ['fact', '**Kita** এসেছে **Ki**nder**ta**gesstätte থেকে। জার্মানরাও পুরোটা বলতে আলসেমি করে।', '**Kita** is short for **Ki**nder**ta**gesstätte. Even Germans are too lazy to say it all.'],
    ['trick', '**Schwieger-** মানে শ্বশুরবাড়ির দিক: Schwiegermutter, Schwiegervater। শব্দটা শুনলেই সোজা হয়ে বসো!', '**Schwieger-** means in-law: Schwiegermutter, Schwiegervater. Sit up straight when you hear it!'],
  ],
  'b1-s-hochzeit': [
    ['say', 'বিয়েতে বলো: **Herzlichen Glückwunsch zur Hochzeit!** আর হাসিমুখে: **Alles Gute für euch beide!**', 'At a wedding say **Herzlichen Glückwunsch zur Hochzeit!** and with a smile: **Alles Gute für euch beide!**'],
    ['fact', '**Polterabend**: বিয়ের আগে বন্ধুরা এসে বাসন ভাঙে। ভাঙা বাসন নাকি সৌভাগ্য আনে!', '**Polterabend**: before the wedding, friends come and smash dishes. It is said to bring luck!'],
    ['trick', '**heiraten**-এর পরে mit নেই: Ich heirate **dich**। কিন্তু: Ich **bin mit** dir **verheiratet**।', 'No mit after **heiraten**: Ich heirate **dich**. But: Ich **bin mit** dir **verheiratet**.'],
  ],
  'b1-v-freizeit': [
    ['gram', '**falls** মানে „যদি এমন হয়“: **Falls** es regnet, bleiben wir hier। ক্রিয়া শেষে, তারপর মূল ক্রিয়া সাথে সাথে।', '**falls** means "in case": **Falls** es regnet, bleiben wir hier. Verb last, then the main verb at once.'],
    ['trick', '**Sport machen** বা **Sport treiben**, কিন্তু খেলা হলে **spielen**: Fußball spielen।', '**Sport machen** or **Sport treiben**, but games take **spielen**: Fußball spielen.'],
    ['say', '**Der innere Schweinehund**: ভেতরের যে শুয়োর-কুকুরটা জিমে যেতে দেয় না। আলসেমির আসল নাম!', '**Der innere Schweinehund**: the "inner pig-dog" that keeps you from the gym. The true name of laziness!'],
  ],
  'b1-s-krimidinner': [
    ['fact', 'রবিবার রাত সোয়া আটটায় কোটি মানুষ **Tatort** দেখে। ওই সময় জার্মানদের ফোন কোরো না!', 'On Sunday at a quarter past eight millions watch **Tatort**. Do not call a German then!'],
    ['say', 'মঞ্চে ওঠার আগে বলে **Toi, toi, toi!** Danke বলা নাকি অশুভ!', 'Before a performance people say **Toi, toi, toi!** Answering Danke is said to bring bad luck!'],
    ['trick', '**scheinen** + zu: Er **scheint** zu **schlafen**. মনে হয় ঘুমাচ্ছে। নাকি অভিনয় করছে?', '**scheinen** + zu: Er **scheint** zu **schlafen**. He seems to be asleep. Or is he acting?'],
  ],
  'b1-v-wohnen': [
    ['gram', 'Passiv = **werden** + Partizip: Die Heizung **wird repariert**. কে করছে, সেটা জরুরি না।', 'Passive = **werden** + participle: Die Heizung **wird repariert**. Who does it does not matter.'],
    ['fact', '**Ruhezeit**: রাত দশটার পর আর রবিবারে জোরে শব্দ না। রবিবারে ড্রিল মেশিন মানেই প্রতিবেশীর চিঠি!', '**Ruhezeit**: no noise after ten at night and on Sundays. A drill on Sunday means a letter from your neighbour!'],
    ['say', '**Könnten Sie bitte etwas leiser sein?** ভদ্রভাবে ঝগড়া শুরু করার উপায়।', '**Könnten Sie bitte etwas leiser sein?** The polite way to start an argument.'],
  ],
  'b1-s-haus': [
    ['trick', '**bauen, umbauen, einbauen, abbauen**: একটা ক্রিয়া, সামনে ছোট্ট অংশ বদলালেই নতুন অর্থ।', '**bauen, umbauen, einbauen, abbauen**: one verb, and a new little prefix changes the meaning.'],
    ['say', '**Das ist noch Zukunftsmusik.** ওটা এখনো ভবিষ্যতের গান, মানে এখনো স্বপ্ন।', '**Das ist noch Zukunftsmusik.** Music of the future: it is still only a dream.'],
    ['fact', 'অনেক শহরে **Mehrgenerationenhaus** আছে: দাদু থেকে নাতি, সবাই এক ছাদের নিচে সময় কাটায়।', 'Many towns have a **Mehrgenerationenhaus**, where all ages spend time under one roof.'],
  ],
  'b1-v-reparatur': [
    ['gram', 'নিজে না করে করালে **lassen**: Ich **lasse** mein Auto **reparieren**।', 'If someone else does it for you, use **lassen**: Ich **lasse** mein Auto **reparieren**.'],
    ['say', '**Das Ding ist im Eimer.** জিনিসটা বালতিতে, মানে একদম শেষ।', '**Das Ding ist im Eimer.** It is in the bucket: completely broken.'],
    ['trick', '**kaputt** শুধু জিনিসের জন্য না: Ich bin **kaputt** মানে আমি ভীষণ ক্লান্ত।', '**kaputt** is not only for things: Ich bin **kaputt** means I am exhausted.'],
  ],
  'b1-s-schrank': [
    ['trick', '**stellen** দাঁড় করানো, **legen** শোয়ানো, **hängen** ঝোলানো। আলমারি কিন্তু **stellen**, শোয়ালে বিপদ!', '**stellen** puts upright, **legen** lays flat, **hängen** hangs. A wardrobe you **stellen**, please!'],
    ['say', '**Nicht alle Tassen im Schrank haben**: আলমারিতে সব কাপ নেই, মানে মাথার তার কাটা।', '**Nicht alle Tassen im Schrank haben**: not all the cups in the cupboard, so a bit crazy.'],
    ['fact', '**Handwerker** আসবে „zwischen 8 und 14 Uhr“ মানে সত্যিই ছয় ঘণ্টা অপেক্ষা।', 'If the **Handwerker** comes "zwischen 8 und 14 Uhr", you really do wait six hours.'],
  ],
  'b1-v-behoerden': [
    ['gram', '**nicht brauchen** + **zu** = দরকার নেই: Sie **brauchen** nicht **zu** kommen।', '**nicht brauchen** + **zu** = no need to: Sie **brauchen** nicht **zu** kommen.'],
    ['trick', '**beantragen** মানে আবেদন করা, আর যেটা জমা দাও সেটা **der Antrag**। দুটোতেই trag আছে।', 'You **beantragen** something with **der Antrag**. Both contain trag.'],
    ['fact', 'কাগজের একটা **Kopie** সবসময় রেখে দাও। আমলারা কাগজ ভালোবাসে, হারাতেও ভালোবাসে!', 'Always keep a **Kopie**. Offices love paper, and they love losing it!'],
  ],
  'b1-s-brief': [
    ['trick', '**das Konto** বহুবচনে **die Konten**: -o চলে যায়। তেমনই das Risiko, **die Risiken**।', '**das Konto** becomes **die Konten**: the -o goes. Likewise das Risiko, **die Risiken**.'],
    ['fact', '**Einschreiben** চিঠিতে সই লাগে। চুক্তি বাতিলের মতো জরুরি চিঠি এভাবেই পাঠায়।', 'An **Einschreiben** is registered mail. Important letters, such as cancellations, go this way.'],
    ['say', '**Das ist zu schön, um wahr zu sein.** এত ভালো যে সত্যি হতে পারে না। সোনালি চিঠি পেলে মনে রেখো!', '**Das ist zu schön, um wahr zu sein.** Too good to be true. Remember it when a golden letter arrives!'],
  ],
  'b1-v-gefuehle': [
    ['gram', '**so … dass**: Ich bin **so** müde, **dass** ich nichts mehr **sehe**. ফলটা dass-এর পরে।', '**so … dass**: Ich bin **so** müde, **dass** ich nichts mehr **sehe**. The result follows dass.'],
    ['say', '**Ich bin nicht sauer!** sauer মানে টক, আবার রাগও। এই বাক্য যে বলে, সে সাধারণত sauer-ই।', '**Ich bin nicht sauer!** sauer means sour and also angry. Whoever says this usually is.'],
    ['trick', '**Ich mag dich** পছন্দ করি, **Ich hab dich lieb** স্নেহ, **Ich liebe dich** ভালোবাসি। গুলিয়ে ফেললে বিপদ!', '**Ich mag dich**, **Ich hab dich lieb**, **Ich liebe dich**: like, fond of, love. Do not mix them up!'],
  ],
  'b1-s-film': [
    ['fact', 'জার্মানিতে বিদেশি সিনেমা সাধারণত জার্মানে ডাবিং করা। আসল ভাষা চাইলে খোঁজো **OV** বা **OmU**।', 'Foreign films in Germany are usually dubbed. For the original look for **OV** or **OmU**.'],
    ['say', '**Ich glaub, ich bin im falschen Film!** যখন চারপাশে সবকিছু অবিশ্বাস্য লাগে।', '**Ich glaub, ich bin im falschen Film!** For when everything around you seems unreal.'],
    ['trick', '**spannend** মানে উত্তেজনাকর, **spannen** মানে টান দেওয়া। যে গল্প তোমাকে টান টান রাখে!', '**spannend** means exciting, from **spannen**, to stretch: a story that keeps you tense!'],
  ],
  'b1-v-gefuehle2': [
    ['gram', 'বিশেষণেরও নিজের preposition আছে: stolz **auf**, zufrieden **mit**, neidisch **auf**।', 'Adjectives have their own prepositions too: stolz **auf**, zufrieden **mit**, neidisch **auf**.'],
    ['say', '**Ich freu mich wie ein Schneekönig!** তুষারের রাজার মতো খুশি, মানে ভীষণ খুশি।', '**Ich freu mich wie ein Schneekönig!** Happy as a snow king: very happy indeed.'],
    ['trick', '**Mir ist langweilig** (আমার বিরক্ত লাগছে), কিন্তু **Ich bin langweilig** মানে আমি নিজেই বিরক্তিকর!', '**Mir ist langweilig** is "I am bored", but **Ich bin langweilig** is "I am boring"!'],
  ],
  'b1-s-wette': [
    ['say', '**Wetten, dass …?** মানে „বাজি ধরবে?“ **Wetten, dass du das schaffst?**', '**Wetten, dass …?** means "want to bet?" **Wetten, dass du das schaffst?**'],
    ['trick', '**gewohnt** আর **gewöhnt**: Ich bin es **gewohnt**, aber ich habe mich **daran gewöhnt**।', '**gewohnt** and **gewöhnt**: Ich bin es **gewohnt**, but ich habe mich **daran gewöhnt**.'],
    ['fact', 'অভ্যাস গড়তে গড়ে প্রায় দুই মাস লাগে। তাই একদিন বাদ গেলে হাল ছেড়ো না!', 'A new habit takes about two months on average, so do not give up after one missed day!'],
  ],
  'b1-v-charakter': [
    ['gram', '**alles, etwas, nichts**-এর পরে **was**: Das ist alles, **was** ich weiß। জায়গা হলে **wo**।', 'After **alles, etwas, nichts** comes **was**: Das ist alles, **was** ich weiß. For places: **wo**.'],
    ['trick', '**-lich, -ig, -isch, -sam** দিয়ে শেষ মানেই বিশেষণ: freund**lich**, geduld**ig**, spar**sam**।', '**-lich, -ig, -isch, -sam** are adjective endings: freund**lich**, geduld**ig**, spar**sam**.'],
    ['say', '**Stille Wasser sind tief.** চুপচাপ মানুষের ভেতরে অনেক কিছু। আর যে সারাক্ষণ বকবক করে? থাক!', '**Stille Wasser sind tief.** Still waters run deep. And those who never stop talking? Never mind!'],
  ],
  'b1-s-konferenz': [
    ['say', 'বক্তৃতার শুরু: **Schön, dass Sie da sind!** শেষ: **Vielen Dank für Ihre Aufmerksamkeit!**', 'Begin a talk with **Schön, dass Sie da sind!** and end with **Vielen Dank für Ihre Aufmerksamkeit!**'],
    ['trick', '**-tion, -tät, -enz** সবসময় **die**: die Produk**tion**, die Quali**tät**, die Konfer**enz**।', '**-tion, -tät, -enz** are always **die**: die Produk**tion**, die Quali**tät**, die Konfer**enz**.'],
    ['fact', 'জার্মানরা বিশ্ববিদ্যালয়ে বক্তৃতা শেষে হাততালি না দিয়ে টেবিলে **টোকা** দেয়।', 'After a university lecture Germans do not clap, they **knock** on the table.'],
  ],
  'b1-v-meinung': [
    ['gram', 'জোড়া শব্দ ভেঙো না: **sowohl … als auch**, **entweder … oder**, **weder … noch**।', 'Never split a pair: **sowohl … als auch**, **entweder … oder**, **weder … noch**.'],
    ['say', 'ভদ্রভাবে না বলা: **Das sehe ich anders.** ঝগড়া নেই, তবু নিজের মত আছে।', 'To disagree politely: **Das sehe ich anders.** No quarrel, but a clear opinion.'],
    ['trick', '**meiner Meinung nach** দিয়ে শুরু করলে ক্রিয়া সাথে সাথে: Meiner Meinung nach **ist** das falsch।', 'After **meiner Meinung nach** the verb follows at once: Meiner Meinung nach **ist** das falsch.'],
  ],
  'b1-s-bruecke': [
    ['fact', 'কোবলেনৎসের **Balduinbrücke** চৌদ্দ শতকের পাথরের সেতু, মোজেল নদীর ওপর।', 'The **Balduinbrücke** in Koblenz is a stone bridge over the Moselle from the fourteenth century.'],
    ['trick', '**protestieren gegen** + Akkusativ, **kämpfen für** + Akkusativ। gegen আর für দুই ভাই, দুজনেই Akkusativ।', '**protestieren gegen** and **kämpfen für** both take the accusative, like all gegen and für.'],
    ['say', '**Eine Brücke bauen** মানে মিটমাটের রাস্তা করে দেওয়া। ঝগড়ার পরে কাজে লাগে।', '**Eine Brücke bauen**: to build someone a bridge, to make peace easy. Useful after a quarrel.'],
  ],
  'b1-v-konnektoren': [
    ['gram', '**ohne … zu**: Er geht, **ohne** „Tschüs“ **zu sagen**. একই কর্তা হলে zu, আলাদা হলে **ohne dass**।', '**ohne … zu**: Er geht, **ohne** "Tschüs" **zu sagen**. Different subjects need **ohne dass**.'],
    ['trick', '**seit** এখনো চলছে, **vor** শেষ হয়ে গেছে: **seit** zwei Jahren hier, **vor** zwei Jahren gekommen।', '**seit** still goes on, **vor** is over: **seit** zwei Jahren hier, **vor** zwei Jahren gekommen.'],
    ['say', 'কথায় একটু সময় কিনতে: **Also …**, **Na ja …**, **Sagen wir mal …** শুনতে একদম জার্মান লাগবে।', 'To win time: **Also …**, **Na ja …**, **Sagen wir mal …** You will sound very German.'],
  ],
  'b1-s-roman': [
    ['fact', 'বই ছাপা যন্ত্রকে বদলে দিয়েছিলেন মাইনৎসের **Gutenberg**। রাইনের তীরের আরেক শহর!', '**Gutenberg**, who changed book printing, came from Mainz, another city on the Rhine!'],
    ['say', '**Das ist ein Roman für sich.** ওটা নিজেই একটা উপন্যাস: লম্বা কাহিনি!', '**Das ist ein Roman für sich.** That is a novel in itself: a very long story!'],
    ['trick', '**lesen, las, gelesen**। **vor-** যোগ করলে পড়ে শোনানো: Lies mir bitte **vor**!', '**lesen, las, gelesen**. Add **vor-** to read aloud to someone: Lies mir bitte **vor**!'],
  ],
  'b1-v-verben-praep': [
    ['gram', 'জিনিস হলে **darauf**, মানুষ হলে **auf ihn**: Ich warte **darauf** / Ich warte **auf ihn**।', 'Things: **darauf**. People: **auf ihn**. Ich warte **darauf** / Ich warte **auf ihn**.'],
    ['trick', 'স্বরবর্ণ মুখোমুখি হলে মাঝে **r** বসে: da + auf = da**r**auf, wo + an = wo**r**an।', 'If two vowels meet, an **r** goes between them: da + auf = da**r**auf, wo + an = wo**r**an.'],
    ['say', '**Es kommt darauf an.** মানে „নির্ভর করে“। যেকোনো কঠিন প্রশ্নের নিরাপদ উত্তর!', '**Es kommt darauf an.** "It depends": the safe answer to every difficult question!'],
  ],
  'b1-s-insel': [
    ['trick', 'সমুদ্র দুই রকম: **die See** সাগর, **der See** হ্রদ। আর্টিকেল ভুল হলে জাহাজ হ্রদে গিয়ে পড়বে!', '**die See** is the sea, **der See** a lake. The wrong article puts your ship in a pond!'],
    ['fact', 'উত্তর সাগরে ভাটার সময় হেঁটে দ্বীপে যাওয়া যায়: **Wattwanderung**।', 'At low tide you can walk to some islands in the North Sea: a **Wattwanderung**.'],
    ['say', 'উত্তরে সারা দিনই বলে **Moin!** সকাল, দুপুর, রাত, সবসময়।', 'In the north people say **Moin!** all day long: morning, noon and night.'],
  ],
  'b1-v-gesundheit': [
    ['gram', 'Partizip বিশেষণ হয়: das **schlafende** Kind (ঘুমাচ্ছে), der **gebrochene** Arm (ভেঙে গেছে)।', 'Participles work as adjectives: das **schlafende** Kind (is sleeping), der **gebrochene** Arm (is broken).'],
    ['say', '**Ein Apfel am Tag …** জার্মানরাও জানে! আরেকটা: **Lachen ist die beste Medizin.**', '**Lachen ist die beste Medizin.** Laughing is the best medicine. So we are helping your health!'],
    ['trick', '**die Krankenkasse** বীমা, **das Krankenhaus** হাসপাতাল, **der Krankenwagen** অ্যাম্বুলেন্স। শেষ অংশ আর্টিকেল দেয়।', '**die Krankenkasse** insurance, **das Krankenhaus** hospital, **der Krankenwagen** ambulance: the last part gives the article.'],
  ],
  'b1-s-patient': [
    ['say', '**Hals- und Beinbruch!** ঘাড় আর পা ভাঙুক? না, মানে „শুভকামনা!“', '**Hals- und Beinbruch!** Break your neck and leg? No: it means good luck!'],
    ['trick', 'শরীরের অঙ্গে mein না, Dativ: **Mir** tut **der** Rücken weh।', 'With parts of the body use the dative, not mein: **Mir** tut **der** Rücken weh.'],
    ['fact', '**Rezept** ডাক্তারেরও হয়, রান্নারও হয়। কোনটা, সেটা গন্ধেই বোঝা যায়!', 'A **Rezept** can come from a doctor or from a cook. You can tell by the smell!'],
  ],
  'b1-v-beruf': [
    ['gram', 'কিছু der-শব্দে -(e)n লাগে: der Kollege, **den Kollegen**, **dem Kollegen**। শুধু Nominativ-এ লাগে না।', 'Some der-nouns add -(e)n: der Kollege, **den Kollegen**, **dem Kollegen**. Everywhere but the nominative.'],
    ['say', 'ইন্টারভিউয়ে: **Ich arbeite gern im Team.** তারপর একটা উদাহরণ দাও, তবেই বিশ্বাস করবে।', 'In an interview: **Ich arbeite gern im Team.** Then give an example, or nobody believes you.'],
    ['trick', '**sich bewerben um** + চাকরি, **bei** + কোম্পানি: Ich bewerbe mich **bei** Bosch **um** eine Stelle।', '**sich bewerben um** the job, **bei** the company: Ich bewerbe mich **bei** Bosch **um** eine Stelle.'],
  ],
  'b1-s-praktikant': [
    ['trick', '**-ant, -ent, -ist** মানুষ বোঝালে **der**, আর n-Deklination: der Praktik**ant**, **den** Praktikant**en**।', 'People in **-ant, -ent, -ist** are **der** and take -en: der Praktik**ant**, **den** Praktikant**en**.'],
    ['say', '**Darf ich dich kurz stören?** অফিসে কারও কাছে যাওয়ার আগে এই বাক্য দরজার চাবি।', '**Darf ich dich kurz stören?** The key that opens every office door.'],
    ['fact', 'অফিসে কখন du? সাধারণত যার বয়স বা পদ বেশি, সে-ই বলে: **Wollen wir uns duzen?**', 'When may you say du? Usually the older or senior person offers it: **Wollen wir uns duzen?**'],
  ],
  'b1-v-reisen': [
    ['gram', 'গল্প লিখতে Präteritum: es **ging**, sie **kam**, wir **sahen**। মুখে বলতে বেশিরভাগ সময় Perfekt।', 'Stories are written in the Präteritum: es **ging**, sie **kam**, wir **sahen**. In speech mostly the Perfekt.'],
    ['trick', 'সমুদ্রে **ans Meer**, পাহাড়ে **in die Berge**, দ্বীপে **auf die Insel**। তিনটায় তিন preposition।', '**ans Meer**, **in die Berge**, **auf die Insel**: three places, three prepositions.'],
    ['say', '**Ich bin reif für die Insel!** দ্বীপে যাওয়ার জন্য পেকে গেছি: ছুটি চাই!', '**Ich bin reif für die Insel!** Ripe for the island: I need a holiday!'],
  ],
  'b1-s-panne': [
    ['say', '**Eine Panne haben** গাড়ির জন্য, আর মানুষের ভুলের জন্যও চলে: **So eine Panne!**', '**Eine Panne haben** is a breakdown, and it works for people too: **So eine Panne!**'],
    ['trick', '**hin** আমার থেকে দূরে, **her** আমার দিকে: Geh **hin**! Komm **her**!', '**hin** is away from me, **her** towards me: Geh **hin**! Komm **her**!'],
    ['fact', 'গাড়ি খারাপ হলে **Warnweste** আর **Warndreieck** লাগে। দুটোই গাড়িতে রাখা বাধ্যতামূলক।', 'If your car breaks down you need a **Warnweste** and a **Warndreieck**. Both must be in the car by law.'],
  ],
  'b1-v-medien': [
    ['gram', '**indem** মানে „কীভাবে?“: Ich lerne Deutsch, **indem** ich Filme **schaue**।', '**indem** answers "how?": Ich lerne Deutsch, **indem** ich Filme **schaue**.'],
    ['trick', '**das Handy** ইংরেজি মনে হয়, কিন্তু ইংরেজরা বোঝে না! ওদের কাছে handy মানে „কাজের“।', '**das Handy** looks English, but the English do not say it. To them handy means useful!'],
    ['say', '**Hast du Empfang?** মানে নেটওয়ার্ক আছে? ট্রেনে সবচেয়ে বেশি শোনা প্রশ্ন।', '**Hast du Empfang?** Do you have a signal? The most common question on trains.'],
  ],
  'b1-s-erfindung': [
    ['fact', 'গাড়ির প্রথম লম্বা যাত্রা করেছিলেন **Bertha Benz**, ১৮৮৮ সালে, স্বামীকে না বলেই!', '**Bertha Benz** made the first long car journey in 1888, without telling her husband!'],
    ['trick', '**erfinden** নতুন বানানো, **entdecken** আগে থেকেই ছিল, খুঁজে পাওয়া।', 'You **erfinden** something new, but you **entdecken** what was already there.'],
    ['say', '**Mir geht ein Licht auf!** মাথায় বাতি জ্বলল: এতক্ষণে বুঝলাম!', '**Mir geht ein Licht auf!** A light goes on: now I understand!'],
  ],
  'b1-v-umwelt': [
    ['gram', '**wegen, trotz, während** + Genitiv: **wegen des** Regen**s**। মুখে অনেকে Dativও বলে।', '**wegen, trotz, während** + genitive: **wegen des** Regen**s**. In speech many use the dative.'],
    ['fact', 'বোতল ফেলো না! **Pfand** ফেরত পাওয়া যায়, একটা প্লাস্টিক বোতলে সাধারণত ২৫ সেন্ট।', 'Do not throw bottles away! You get the **Pfand** back, usually 25 cents for a plastic bottle.'],
    ['trick', 'পৃথিবী, সূর্য **die**: die Erde, die Sonne। কিন্তু চাঁদ **der**: der Mond।', 'Earth and sun are **die**: die Erde, die Sonne. But the moon is **der**: der Mond.'],
  ],
  'b1-s-socken': [
    ['trick', '**kündigen** Dativও নেয়: **einen Vertrag** kündigen (চুক্তি), **jemandem** kündigen (কাউকে চাকরি থেকে)।', '**einen Vertrag** kündigen ends a contract, **jemandem** kündigen ends someone’s job.'],
    ['fact', 'অনলাইনে কেনা জিনিস সাধারণত ১৪ দিনের মধ্যে ফেরত দেওয়া যায়: **Widerrufsrecht**।', 'Things bought online can usually be returned within 14 days: the **Widerrufsrecht**.'],
    ['say', '**Sich auf die Socken machen**: মোজার ওপর উঠে পড়া, মানে রওনা দেওয়া।', '**Sich auf die Socken machen**: to get onto your socks, that is, to set off.'],
  ],
  'b1-v-gesellschaft': [
    ['gram', 'অতীতের আগের অতীত: **hatte / war** + Partizip: Als ich kam, **war** der Bus schon **weggefahren**।', 'The past before the past: **hatte / war** + participle: Als ich kam, **war** der Bus schon **weggefahren**.'],
    ['fact', '**Ehrenamt**: কোটি কোটি মানুষ বিনা বেতনে কাজ করে। ভাষা শেখারও দারুণ উপায়!', '**Ehrenamt**: millions of people volunteer. It is also a great way to learn the language!'],
    ['say', '**Gemeinsam sind wir stark.** একসাথে আমরা শক্তিশালী। এমনকি আমরা দুজনও!', '**Gemeinsam sind wir stark.** Together we are strong. Even the two of us!'],
  ],
  'b1-s-tante': [
    ['trick', '**das Alter** বয়স, **das Altersheim** বৃদ্ধাশ্রম। Heim **das**, তাই পুরোটাই das।', '**das Alter** age, **das Altersheim** old people’s home. Heim is **das**, so the whole word is.'],
    ['say', '**Man ist so alt, wie man sich fühlt.** যত বয়স মনে হয়, বয়স ততটাই!', '**Man ist so alt, wie man sich fühlt.** You are as old as you feel!'],
    ['fact', 'রবিবার বিকেলে **Kaffee und Kuchen**: কেক আর কফি, দাদি-নানিদের পবিত্র সময়।', '**Kaffee und Kuchen** on Sunday afternoon: a sacred hour for grandmothers.'],
  ],
  // ---------- B2 ----------
  'b2-v-umgangssprache': [
    ['say', '**Keinen Bock**, **krass**, **voll gut**: বন্ধুদের সাথে দারুণ, বসের সাথে বিপজ্জনক!', '**Keinen Bock**, **krass**, **voll gut**: great with friends, dangerous with the boss!'],
    ['trick', 'মুখে শব্দ গিলে ফেলে: haben wir হয়ে যায় **hamwa**, hast du হয়ে যায় **haste**।', 'Speech swallows sounds: haben wir becomes **hamwa**, hast du becomes **haste**.'],
    ['trick', 'ছোট শব্দেই আবেগ: **doch, halt, eben, mal**। Komm **mal** her শুনতে নরম, Komm her হুকুম।', 'Little words carry feeling: **doch, halt, eben, mal**. Komm **mal** her is friendly, Komm her an order.'],
  ],
  'b2-v-redewendungen': [
    ['say', '**Alles in Butter!** সব মাখনে, মানে সব ঠিকঠাক।', '**Alles in Butter!** Everything in butter: all is well.'],
    ['trick', 'বাগধারা শব্দ ধরে অনুবাদ কোরো না। ছবিটা মনে আঁকো, অর্থ নিজেই মনে থাকবে।', 'Never translate an idiom word by word. Picture it, and you will remember the meaning.'],
    ['say', '**Da liegt der Hund begraben.** কুকুরটা এখানেই পোঁতা: আসল সমস্যা এটাই।', '**Da liegt der Hund begraben.** That is where the dog is buried: the heart of the matter.'],
  ],
  'b2-v-beziehungen': [
    ['gram', 'আফসোস: **hätte / wäre** + Partizip: **Hätte** ich bloß nichts **gesagt**! স্বামীদের প্রিয় বাক্য।', 'Regret: **hätte / wäre** + participle: **Hätte** ich bloß nichts **gesagt**! Every husband’s favourite sentence.'],
    ['say', '**Unter dem Pantoffel stehen**: চপ্পলের নিচে থাকা, মানে বউ যা বলে তাই!', '**Unter dem Pantoffel stehen**: to be under the slipper, so the partner is in charge!'],
    ['trick', '**sich streiten mit** (কার সাথে) **über** (কী নিয়ে): Wir streiten uns **über** den Müll।', '**sich streiten mit** someone **über** something: Wir streiten uns **über** den Müll.'],
  ],
  'b2-v-verben': [
    ['trick', '**ver-** অনেক সময় মানে ভুল দিকে: sich **ver**laufen পথ হারানো, sich **ver**sprechen মুখ ফসকানো।', '**ver-** often means going wrong: sich **ver**laufen get lost, sich **ver**sprechen a slip of the tongue.'],
    ['trick', '**be-** ক্রিয়াকে সরাসরি Akkusativ দেয়: auf die Frage antworten = die Frage **be**antworten।', '**be-** gives a verb a direct object: auf die Frage antworten = die Frage **be**antworten.'],
    ['say', '**Das haut mich um!** এটা আমাকে ফেলে দিল: এত অবাক!', '**Das haut mich um!** That knocks me over: I am amazed!'],
  ],
  'b2-v-adjektive': [
    ['gram', 'লম্বা বাক্য ছোট করো: das Zimmer, das renoviert wurde = das **renovierte** Zimmer।', 'Shorten your sentences: das Zimmer, das renoviert wurde = das **renovierte** Zimmer.'],
    ['trick', '**-bar** মানে „করা যায়“: mach**bar**, ess**bar**, un**les**bar। ইংরেজি -able।', '**-bar** means "can be done": mach**bar**, ess**bar**, un**les**bar, like English -able.'],
    ['say', '**Nicht schlecht!** জার্মানের মুখে এটা কিন্তু বড় প্রশংসা!', '**Nicht schlecht!** From a German, this is high praise!'],
  ],
  'b2-v-konnektoren': [
    ['gram', '**dennoch** আর **allerdings** ১ নম্বর জায়গা নেয়: Dennoch **bleibe ich** hier।', '**dennoch** and **allerdings** take position 1: Dennoch **bleibe ich** hier.'],
    ['trick', '**je …, desto …**: Je mehr ich **übe**, desto besser **werde** ich। প্রথমটায় ক্রিয়া শেষে, পরেরটায় সাথে সাথে।', '**je …, desto …**: Je mehr ich **übe**, desto besser **werde** ich. Verb last, then verb early.'],
    ['say', '**Wie dem auch sei …** মানে „সে যা-ই হোক“। তর্ক থামানোর ভদ্র উপায়।', '**Wie dem auch sei …** "Be that as it may": the elegant way to end an argument.'],
  ],
  'b2-v-meeting': [
    ['say', '**Darf ich kurz einhaken?** মিটিংয়ে ভদ্রভাবে কথা কাটার চাবি।', '**Darf ich kurz einhaken?** The polite way to interrupt a meeting.'],
    ['trick', '**eine Entscheidung treffen**, eine Entscheidung machen না! ইংরেজি থেকে অনুবাদ করলে ধরা পড়বে।', 'It is **eine Entscheidung treffen**, not machen! Translating from English gives you away.'],
    ['fact', 'জার্মান মিটিংয়ে আগে এজেন্ডা, পরে গল্প। **Tagesordnung** ছাড়া কেউ আসতে চায় না।', 'In German meetings the agenda comes first. Without a **Tagesordnung** nobody likes to come.'],
  ],
  'b2-v-technik': [
    ['say', '**Hast du es schon mal aus- und wieder eingeschaltet?** সব সমস্যার প্রথম ওষুধ।', '**Hast du es schon mal aus- und wieder eingeschaltet?** The first cure for everything.'],
    ['trick', 'ইংরেজি ক্রিয়াও জার্মান হয়: **downloaden, ich habe downgeloadet**। বেশি সুন্দর: **herunterladen**।', 'English verbs become German: **ich habe downgeloadet**. More elegant: **herunterladen**.'],
    ['trick', '**das Gerät, die Geräte**; **der Akku** ছোট হয়েছে **Akkumulator** থেকে, তাই der।', '**der Akku** is short for **Akkumulator**, and that is why it is der.'],
  ],
  'b2-v-wohnen': [
    ['fact', 'বাসা খোঁজার শব্দ: **EBK** = রান্নাঘর ফিট করা, **NK** = বাড়তি খরচ, **KT** = জামানত।', 'Flat adverts: **EBK** = fitted kitchen, **NK** = extra costs, **KT** = deposit.'],
    ['say', '**Mir fällt die Decke auf den Kopf!** ছাদ মাথায় পড়ছে: ঘরে বসে আর ভালো লাগছে না।', '**Mir fällt die Decke auf den Kopf!** The ceiling is falling on me: I must get out of the house.'],
    ['trick', '**einziehen** ঢোকা, **ausziehen** বেরোনো, **umziehen** বদলানো। সামনের অংশেই পুরো গল্প।', '**einziehen** in, **ausziehen** out, **umziehen** from one to another. The prefix tells the story.'],
  ],
  'b2-v-mobilitaet': [
    ['trick', '**der Verkehr** রাস্তার ভিড়, **das Verkehrsmittel** যানবাহন। Mittel **das**, তাই পুরোটা das।', '**der Verkehr** is traffic, **das Verkehrsmittel** a means of transport: Mittel is **das**.'],
    ['fact', 'ট্রেন ৬০ মিনিট দেরি করলে টিকিটের দামের ২৫ শতাংশ ফেরত চাওয়া যায়।', 'If your train is 60 minutes late you can claim back 25 percent of the fare.'],
    ['say', '**Der Weg ist das Ziel.** পথটাই গন্তব্য। দেরির ট্রেনে বসে বলার জন্য চমৎকার।', '**Der Weg ist das Ziel.** The journey is the destination. Perfect for a delayed train.'],
  ],
  'b2-v-arbeitswelt': [
    ['gram', 'ক্রিয়াকে নাউন বানাও: weil die Preise steigen = **wegen des Anstiegs** der Preise। লেখায় B2-র স্বাদ।', 'Turn verbs into nouns: weil die Preise steigen = **wegen des Anstiegs** der Preise. That tastes of B2.'],
    ['say', '**Ich bin im Homeoffice.** ইংরেজরা home office বললে বোঝে মন্ত্রণালয়!', '**Ich bin im Homeoffice.** To the British, the Home Office is a ministry!'],
    ['trick', '**die Kündigung, die Beförderung, die Bewerbung**: ক্রিয়া + **-ung** = die। অফিসের অর্ধেক শব্দ শেষ!', '**die Kündigung, die Beförderung, die Bewerbung**: verb + **-ung** = die. Half of office German done!'],
  ],
  'b2-v-verben-praep': [
    ['trick', '**bestehen auf** জেদ করা, **bestehen aus** তৈরি হওয়া, **bestehen** পাশ করা। একটা ক্রিয়া, তিন জীবন!', '**bestehen auf** insist, **bestehen aus** consist of, **bestehen** pass. One verb, three lives!'],
    ['trick', 'preposition-টা বাক্য হিসেবে মুখস্থ করো: **Ich verlasse mich auf dich.** একা auf মনে থাকে না।', 'Learn the preposition inside a sentence: **Ich verlasse mich auf dich.** auf alone will not stick.'],
    ['say', '**Darauf kannst du Gift nehmen!** এর ওপর বিষ খেতে পারো: একশো ভাগ নিশ্চিত!', '**Darauf kannst du Gift nehmen!** You can take poison on it: absolutely certain!'],
  ],
  'b2-v-abstrakt': [
    ['trick', '**der Vorteil, der Nachteil** der, কিন্তু **das Urteil, das Gegenteil** das। Teil নিজেই দুই রকম!', '**der Vorteil, der Nachteil**, but **das Urteil, das Gegenteil**. Teil itself has two genders!'],
    ['say', '**Einerseits …, andererseits …** দুই দিকই বললে পরীক্ষকও খুশি।', '**Einerseits …, andererseits …** Show both sides and the examiner is happy too.'],
    ['trick', 'বিমূর্ত শব্দ -heit, -keit, -ung: die Möglich**keit**, die Frei**heit**। তাই যুক্তির ভাষা প্রায় পুরোটাই **die**।', 'Abstract words end in -heit, -keit, -ung, so the language of argument is mostly **die**.'],
  ],
  'b2-v-persoenlichkeit': [
    ['say', '**Aus Fehlern wird man klug.** ভুল থেকেই মানুষ চালাক হয়। আমি তাহলে জিনিয়াস!', '**Aus Fehlern wird man klug.** Mistakes make you wise. Then I must be a genius!'],
    ['trick', '**selbstbewusst** আত্মবিশ্বাসী। ইংরেজি self-conscious কিন্তু উল্টো, মানে লাজুক!', '**selbstbewusst** means confident. English self-conscious is almost the opposite!'],
    ['trick', '**un-** দিয়ে উল্টো বানাও: geduldig, **un**geduldig; sicher, **un**sicher। এক শব্দে দুই শব্দ।', 'Use **un-** for the opposite: geduldig, **un**geduldig; sicher, **un**sicher. Two words for one.'],
  ],
  'b2-v-kultur': [
    ['gram', '**dessen** ছেলের, **deren** মেয়ের বা অনেকের: der Mann, **dessen** Bild hier hängt।', '**dessen** is whose for him, **deren** for her or them: der Mann, **dessen** Bild hier hängt.'],
    ['fact', 'জার্মানিতে সরকারি অর্থে চলা শতাধিক থিয়েটার আছে। ছোট শহরেও নাটক দেখা যায়।', 'Germany has well over a hundred publicly funded theatres, even in small towns.'],
    ['say', '**Über Geschmack lässt sich nicht streiten.** রুচি নিয়ে ঝগড়া চলে না। আমরা তবু করি!', '**Über Geschmack lässt sich nicht streiten.** There is no arguing about taste. We do it anyway!'],
  ],
  'b2-v-bildung': [
    ['trick', '**die Prüfung ablegen** দেওয়া, **bestehen** পাশ করা, **durchfallen** ফেল করা।', '**die Prüfung ablegen** take an exam, **bestehen** pass, **durchfallen** fail.'],
    ['fact', '**Ausbildung**: কাজ শেখা আর স্কুল একসাথে, সাথে বেতনও। জার্মানিতে খুব সম্মানের পথ।', '**Ausbildung**: work and school together, with pay. A highly respected path in Germany.'],
    ['say', '**Man lernt nie aus.** শেখা কখনো শেষ হয় না। দুঃসংবাদ, কিন্তু সত্যি!', '**Man lernt nie aus.** You never stop learning. Bad news, but true!'],
  ],
  'b2-v-medizin': [
    ['trick', '**die Untersuchung** পরীক্ষা, **die Behandlung** চিকিৎসা, **die Heilung** সেরে ওঠা। তিনটাই -ung, তিনটাই die।', '**die Untersuchung** examination, **die Behandlung** treatment, **die Heilung** recovery: all -ung, all die.'],
    ['say', 'ব্যথা বোঝাতে: **stechend** খোঁচা, **dumpf** চাপা, **pochend** দপদপ। ডাক্তার খুশি হবে।', 'To describe pain: **stechend** stabbing, **dumpf** dull, **pochend** throbbing. Your doctor will be pleased.'],
    ['fact', 'অনেক ডাক্তারখানা বুধবার বা শুক্রবার বিকেলে বন্ধ। আগে ফোন করে নাও।', 'Many practices are closed on Wednesday or Friday afternoons. Call before you go.'],
  ],
  'b2-v-gesundheit': [
    ['gram', 'Passiv ছাড়াও বলা যায়: Das kann gelöst werden = Das **lässt sich lösen** = Das **ist zu lösen**।', 'Ways around the passive: Das kann gelöst werden = Das **lässt sich lösen** = Das **ist zu lösen**.'],
    ['say', '**Mein Akku ist leer.** ফোনের ব্যাটারি না, আমারটা!', '**Mein Akku ist leer.** My battery is empty. Not the phone’s, mine!'],
    ['trick', '**abschalten** মানে মেশিন বন্ধ করা, আবার মাথাকেও বিশ্রাম দেওয়া: Ich kann nicht **abschalten**।', '**abschalten** is to switch off a machine, and your mind: Ich kann nicht **abschalten**.'],
  ],
  'b2-v-nvv': [
    ['gram', 'নাউন আর ক্রিয়া জোড়া বেঁধে থাকে: **in Betracht ziehen**, **zur Verfügung stellen**। জোড়া ভেঙে শিখো না।', 'Noun and verb come as a pair: **in Betracht ziehen**, **zur Verfügung stellen**. Do not learn them apart.'],
    ['trick', 'সহজ ক্রিয়াই ভেতরে লুকানো: eine **Frage** stellen = **fragen**, Hilfe leisten = **helfen**।', 'The simple verb hides inside: eine **Frage** stellen = **fragen**, Hilfe leisten = **helfen**.'],
    ['fact', 'সরকারি চিঠির ভাষার নাম **Beamtendeutsch**। জার্মানরাও মাথা চুলকায়!', 'The language of official letters is called **Beamtendeutsch**. Germans scratch their heads too!'],
  ],
  'b2-v-nachrichten': [
    ['gram', 'খবরে অন্যের কথা Konjunktiv I: Er sagt, er **habe** nichts gewusst। মানে: সে বলেছে, আমি না!', 'News reports speech in the Konjunktiv I: Er sagt, er **habe** nichts gewusst. His words, not mine!'],
    ['fact', 'রাত আটটার **Tagesschau** ১৯৫২ সাল থেকে চলছে। শোনার চর্চার জন্যও ভালো।', 'The **Tagesschau** at eight has been on since 1952. It is good listening practice too.'],
    ['trick', '**laut** + Dativ মানে „অনুসারে“: **laut** Polizei। জোরে শব্দ করার laut না!', '**laut** can mean "according to": **laut** Polizei. Not the laut that means loud!'],
  ],
  'b2-v-medien': [
    ['gram', 'ভবিষ্যতে শেষ হয়ে যাবে: Bis morgen **werde** ich das **gelesen haben**। Futur II, প্রতিজ্ঞার ভাষা।', 'Finished in the future: Bis morgen **werde** ich das **gelesen haben**. Futur II, the tense of promises.'],
    ['trick', '**die Daten** ডেটা, আর **das Datum** তারিখ। বহুবচনে দুটোই Daten!', '**die Daten** is data, **das Datum** a date. In the plural both are Daten!'],
    ['say', '**Nicht alles glauben, was im Netz steht!** নেটে যা লেখা, সব বিশ্বাস কোরো না।', '**Nicht alles glauben, was im Netz steht!** Do not believe everything on the net.'],
  ],
  'b2-v-wirtschaft': [
    ['say', '**Rote Zahlen** মানে লোকসান, **schwarze Zahlen** মানে লাভ। মাসের শেষে আমরা লাল!', '**Rote Zahlen** are losses, **schwarze Zahlen** profits. At the end of the month we are red!'],
    ['trick', '**steigen um** কতটুকু, **steigen auf** কত পর্যন্ত: **um** 2 Prozent **auf** 10 Prozent।', '**steigen um** says by how much, **steigen auf** to what level: **um** 2 Prozent **auf** 10 Prozent.'],
    ['trick', 'সাবধান: **eine Milliarde** = ইংরেজি billion। আর জার্মান **Billion** = trillion!', 'Careful: **eine Milliarde** is a billion, and a German **Billion** is a trillion!'],
  ],
  'b2-v-recht': [
    ['gram', '**aufgrund, innerhalb, außerhalb** এর পরে Genitiv বসে: **innerhalb einer Woche** (এক সপ্তাহের মধ্যে)।', '**aufgrund, innerhalb, außerhalb** + genitive: **innerhalb einer** Woche.'],
    ['trick', '**Recht haben** ঠিক বলা, **das Recht** অধিকার, **rechts** ডান। বাসায় Recht সবসময় ওর!', '**Recht haben** be right, **das Recht** law, **rechts** on the right. At home she always has Recht!'],
    ['say', '**Das ist mein gutes Recht!** মানে „এটা আমার অধিকার!“', '**Das ist mein gutes Recht!** I have every right to do that!'],
  ],
  'b2-v-umwelt': [
    ['fact', 'গরমে পানি কমে গেলে রাইনে জাহাজ কম মাল নিয়ে চলে। শব্দটা **Niedrigwasser**।', 'When the Rhine is low in summer, ships carry less. The word is **Niedrigwasser**.'],
    ['trick', '**umweltfreundlich, kinderfreundlich, benutzerfreundlich**: **-freundlich** লাগালেই নতুন বিশেষণ।', '**umweltfreundlich, kinderfreundlich, benutzerfreundlich**: add **-freundlich** for a new adjective.'],
    ['say', '**Nach uns die Sintflut!** আমাদের পরে মহাপ্লাবন হোক: যে পরের কথা ভাবে না, তাকে নিয়ে বলে।', '**Nach uns die Sintflut!** After us the flood: said about people who ignore the future.'],
  ],
  'b2-v-gesellschaft': [
    ['trick', '**die Mehrheit** বেশিরভাগ, **die Minderheit** সংখ্যালঘু। -heit, তাই die।', '**die Mehrheit** the majority, **die Minderheit** the minority. -heit, so die.'],
    ['fact', '**Genossenschaft**: সদস্যরাই মালিক, আর প্রত্যেকের সাধারণত একটাই ভোট।', 'In a **Genossenschaft** the members are the owners, and each usually has one vote.'],
    ['say', '**Ende gut, alles gut!** শেষ ভালো যার, সব ভালো তার। এত দূর এসেছ, দারুণ!', '**Ende gut, alles gut!** All is well that ends well. You have come this far, well done!'],
  ],
};
