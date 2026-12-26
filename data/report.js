// "Progress report" (#/report): what the learner can do after finishing a level.
// Counts of units, words, tasks … come from the content by themselves. The percentages are estimates by hand:
// whoever adds content that changes them updates `updated`, `now`, `goal`, `basis` and `log`.
// tests/report.test.mjs fails when the content has moved away from `basis`, so that the report is not forgotten.
//   now   if the learner finishes everything that is in the app today
//   goal  if everything with the state 'doing' or 'planned' in `gaps` is in the app too
// Ranges are [from, to] in percent. Texts are [Bengali, English].
const both = ([bn, en]) => ({ bn, en });
const list = (rows, f) => rows.map(f);

export default {
  b1: {
    updated: '2026-12-26',
    basis: { words: 1162, grammar: 25, exams: 2, reading: 4, listening: 4 }, // see contentOf() in js/report.js
    covered: { now: 79, goal: 82 },
    usable: { now: 62, goal: 65 },
    // Words of the B1 exam lists that were compared with levels A2 and B1 of the app.
    vocabulary: { checked: 1757, met: 1698, taught: 947 },
    summary: both([
      'A2 আর B1 মন দিয়ে শেষ করলে চেনা পরিস্থিতিতে নিজের কথা বলতে আর অন্যের কথা বুঝতে পারবে। পরীক্ষায় পাস সম্ভব, তবে এখনো নিশ্চিত নয়। গ্রামার প্রায় পুরোটা আছে, পরীক্ষার শব্দও এখন প্রায় সব গল্পে আসে। শোনা আর বলার অনুশীলনও প্রতিটা ইউনিটে আছে। এখন সবচেয়ে বড় ফাঁক নিজে লেখা, আর আসল মানুষের সাথে কথা বলার অভ্যাস।',
      'If you finish A2 and B1 with care, you can speak for yourself and understand others in familiar situations. Passing the exam is possible, but not certain yet. Grammar is almost complete, and nearly all exam words now appear in the stories. Every unit also has listening and speaking practice. The biggest gaps now are writing on your own and the habit of talking to real people.',
    ]),
    // What you will be able to do: [Bengali, English, unit]. Gets a tick when the unit is passed.
    can: list([
      ['ফোনে অ্যাপয়েন্টমেন্ট নেওয়া আর মেসেজ রেখে দেওয়া', 'make an appointment and leave a message on the phone', 'b1-v-telefon'],
      ['ডাক্তারকে সমস্যা বোঝানো আর পরামর্শ বোঝা', 'explain a problem to a doctor and follow the advice', 'b1-v-arzt'],
      ['কাউকে দাওয়াত দেওয়া, দাওয়াত নেওয়া বা ভদ্রভাবে না বলা', 'invite people, accept an invitation or say no politely', 'b1-v-einladung'],
      ['ব্যাংক আর দোকানে নিজের কাজ সারা', 'get things done at the bank and in shops', 'b1-v-geld'],
      ['সহকর্মীর সাথে রোজকার কাজের কথা বলা', 'talk about everyday work with colleagues', 'b1-v-buero'],
      ['বাসার সমস্যা জানানো আর মেরামতের ব্যবস্থা করা', 'report a problem in the flat and arrange a repair', 'b1-v-reparatur'],
      ['সরকারি অফিসে ফর্ম আর কাগজপত্রের কথা বলা', 'handle forms and documents at an office', 'b1-v-behoerden'],
      ['নিজের অনুভূতি বোঝানো', 'say how you feel', 'b1-v-gefuehle'],
      ['মতামত দেওয়া আর কারণ দেখানো', 'give your opinion and reasons for it', 'b1-v-meinung'],
      ['চাকরির আবেদন আর ইন্টারভিউতে নিজের কথা বলা', 'talk about yourself in a job application and interview', 'b1-v-beruf'],
      ['ভ্রমণের পরিকল্পনা করা আর পথে সমস্যা সামলানো', 'plan a trip and deal with problems on the way', 'b1-v-reisen'],
      ['পরিবেশ আর সমাজ নিয়ে আলোচনায় অংশ নেওয়া', 'join a discussion about the environment and society', 'b1-v-umwelt'],
    ], ([bn, en, unit]) => ({ bn, en, unit })),
    // Likely marks in the exams; 60 is the pass line.
    exam: list([
      ['Sprachbausteine (telc)', [65, 75], [70, 80]],
      ['Lesen', [55, 65], [65, 75]],
      ['Hören', [58, 68], [65, 75]],
      ['Schreiben', [45, 60], [50, 65]],
      ['Sprechen', [50, 65], [55, 70]],
    ], ([de, now, goal]) => ({ de, now, goal })),
    examNotes: list([
      ['**telc তুলনামূলক সহজ হবে।** লিখিত অংশের নম্বর যোগ হয়, তাই Sprachbausteine এর ভালো নম্বর দুর্বল Schreiben কে টেনে তুলতে পারে। মৌখিক অংশে আলাদা করে ৬০% লাগে।', '**telc will be a little easier.** The written marks are added up, so good Sprachbausteine can make up for weak Schreiben. The oral part needs its own 60%.'],
      ['**Goethe একটু কঠিন হবে।** চারটা মডিউলের প্রতিটায় আলাদা করে ৬০ লাগে, তবে শুধু আটকে যাওয়া মডিউলটা আবার দেওয়া যায়।', '**Goethe will be a little harder.** Each of the four modules needs 60, but you can retake just the one you failed.'],
    ], both),
    // Everyday life: how many of 100 such situations you manage without much help; and what stays hard.
    life: list([
      ['দোকান, রেস্টুরেন্ট', 'Shops, restaurants', 75, 85, 'অভিযোগ বা ফেরত নিয়ে তর্ক', 'arguing about a complaint or refund'],
      ['ডাক্তার, ফার্মেসি', 'Doctor, pharmacy', 65, 75, 'ডাক্তারের লম্বা ব্যাখ্যা', 'long explanations by the doctor'],
      ['একজনের সাথে আড্ডা', 'Small talk with one person', 65, 75, 'ঠাট্টা, আঞ্চলিক কথা', 'jokes, dialect'],
      ['বাস ও ট্রেনের ঘোষণা', 'Bus and train announcements', 55, 70, 'খারাপ স্পিকার, হঠাৎ বদল', 'bad speakers, sudden changes'],
      ['কাজের জায়গা', 'At work', 55, 65, 'মিটিং, পেশার বিশেষ শব্দ', 'meetings, technical words'],
      ['সরকারি অফিস', 'Offices and authorities', 50, 60, 'চিঠির ভাষা, নিয়মের শব্দ', 'the language of letters and rules'],
      ['ফোনে কথা', 'On the phone', 50, 60, 'মুখ দেখা যায় না, অন্যজন দ্রুত বলে', 'no face to see, fast speech'],
      ['কয়েকজনের দ্রুত আড্ডা', 'Fast talk in a group', 35, 45, 'একসাথে অনেকে বলে', 'many people talk at once'],
    ], ([bn, en, now, goal, hardBn, hardEn]) => ({ title: { bn, en }, now, goal, hard: { bn: hardBn, en: hardEn } })),
    // state: 'doing' | 'planned' | 'open' (not decided) | 'you' (the app cannot do it)
    gaps: list([
      ['doing', 'লেখার পর ধাপে ধাপে নিজে যাচাই', 'Step-by-step self-check after writing'],
      ['open', 'Goethe আর telc এর আরও পুরো মক টেস্ট', 'More full practice exams for Goethe and telc'],
      ['open', 'আরও লম্বা পড়া আর শোনার অনুশীলন', 'More long texts to read and listen to'],
      ['you', 'সপ্তাহে একবার কারও সাথে জার্মানে কথা, আর পরীক্ষার আগে ৫ থেকে ৬টা লেখা শিক্ষককে দেখানো', 'Speak German with someone once a week, and show 5 or 6 texts to a teacher before the exam'],
    ], ([state, bn, en]) => ({ state, bn, en })),
    log: list([
      ['2026-12-26', 'প্রতিটা ইউনিটে নতুন ধাপ "কানে শোনা": স্টেশন, ফোন বা ভিড়ের শব্দের মধ্যে কথা বোঝা, মুখের ছোট রূপ চেনা, Diktat; আর সব ভয়েসে গতি বদলানো যায়', 'A new listening step in every unit: conversations in noisy places, spoken short forms and Diktat; the speed of every recording can be changed'],
      ['2026-12-26', 'প্রতিটা ইউনিটে নতুন ধাপ "মুখে বলা": শুনে বলা, কথোপকথনে অংশ নেওয়া, নিজের কথা বলা; ফোন কতটুকু বুঝল দেখায়', 'A new speaking step in every unit: repeat, take part in a conversation, talk freely, and see what the phone understood'],
      ['2026-12-26', 'শেষ ৪টা পার্শ্বগল্পে ১২৮টা শব্দ: পরীক্ষার তালিকার প্রায় সব শব্দ এখন অ্যাপে আছে', '128 words in the last 4 side stories: nearly every word of the exam lists is now in the app'],
      ['2026-12-26', 'আরও ৩টা পার্শ্বগল্পে ৯৬টা শব্দ: সম্মেলন ও ব্যবসা, বৃদ্ধাশ্রম ও স্বাধীনতা, কম্পিউটার ও সাবস্ক্রিপশন', '96 more words in 3 more side stories: conferences and trade, retirement home and freedom, computers and subscriptions'],
      ['2026-12-26', 'আরও ৩টা পার্শ্বগল্পে ৯৬টা শব্দ: দ্বীপ ও উপকূল, বই ও ভাষা, খেলাধুলা ও অভ্যাস', '96 more words in 3 more side stories: island and coast, books and language, sport and habits'],
      ['2026-12-26', 'আরও ৩টা পার্শ্বগল্পে ৯৬টা শব্দ: শহর ও প্রতিবাদ, ডাক ও ব্যাংক, বিজ্ঞান ও প্রযুক্তি', '96 more words in 3 more side stories: town and protest, post and bank, science and technology'],
      ['2026-12-26', 'আরও ৩টা পার্শ্বগল্পে ৯৬টা শব্দ: বিয়ে ও পরিবার, ঘরের কাজ, অফিস ও ইন্টার্নশিপ', '96 more words in 3 more side stories: weddings and family, work at home, office and internships'],
      ['2026-12-26', 'আরও ৩টা পার্শ্বগল্পে ৯৬টা শব্দ: নাটক, শরীর ও চিকিৎসা, গাড়ি ও প্রকৃতি', '96 more words in 3 more side stories: theatre, body and health, cars and nature'],
      ['2026-12-26', '৩টা পার্শ্বগল্পে ৯৬টা নতুন পরীক্ষার শব্দ যোগ হলো', '96 new exam words in 3 side stories'],
      ['2026-12-26', 'লাইব্রেরির প্রতিটা বিষয়ে ৯০% পাসের টেস্ট এলো', 'A test with a 90% pass line for every library topic'],
      ['2026-12-26', 'Goethe আর telc এর পুরো দৈর্ঘ্যের মক আর চেকলিস্ট এলো', 'Full-length Goethe and telc practice exams, and checklists'],
      ['2026-12-26', '১৩টা নতুন গ্রামার বিষয় আর লেখার কাজ: গ্রামার কভার প্রায় ৭০% থেকে ৯৫%', '13 new grammar topics and written tasks: grammar covered went from about 70% to 95%'],
    ], ([date, bn, en]) => ({ date, bn, en })),
  },
};
