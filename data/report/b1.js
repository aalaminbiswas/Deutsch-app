// B1 in the progress report. Format: data/report.js
import { both, list, situation, gap, can, mark } from './shape.js';

export default {
  basis: { words: 1162, grammar: 25, exams: 2, reading: 4, listening: 4 }, // see contentOf() in js/report.js
  exam: { now: 80, goal: 85 },
  life: { now: 63, goal: 66 },
  usable: { now: 66, goal: 68 },
  grammarShare: 95, // percent of the exam syllabus
  // Words of the B1 exam lists that were compared with levels A2 and B1 of the app.
  vocabulary: { checked: 1757, met: 1698, taught: 947 },
  summary: both([
    'A2 আর B1 মন দিয়ে শেষ করলে চেনা পরিস্থিতিতে নিজের কথা বলতে আর অন্যের কথা বুঝতে পারবে। পরীক্ষায় পাস সম্ভব, তবে এখনো নিশ্চিত নয়। গ্রামার প্রায় পুরোটা আছে, ২৭টা চিট শিট আর তাদের বড় টেস্টে বারবার ঝালিয়ে নেওয়া যায়। পরীক্ষার শব্দও এখন প্রায় সব গল্পে আসে। শোনা আর বলার অনুশীলনও প্রতিটা ইউনিটে আছে, আর ফোন, অফিস ও আড্ডার জন্য আছে ১২টা সরাসরি কথোপকথন। এখন সবচেয়ে বড় ফাঁক নিজে লেখা, আর আসল মানুষের সাথে কথা বলার অভ্যাস।',
    'If you finish A2 and B1 with care, you can speak for yourself and understand others in familiar situations. Passing the exam is possible, but not certain yet. Grammar is almost complete, and 27 cheat sheets with big tests let you go over it again and again. Nearly all exam words now appear in the stories. Every unit also has listening and speaking practice, and there are 12 live talks for phone calls, offices and groups. The biggest gaps now are writing on your own and the habit of talking to real people.',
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
  ], can),
  // Likely marks in the exams; 60 is the pass line.
  marks: list([
    ['Sprachbausteine (telc)', [67, 77], [70, 80]],
    ['Lesen', [55, 65], [65, 75]],
    ['Hören', [58, 68], [65, 75]],
    ['Schreiben', [48, 63], [56, 70]],
    ['Sprechen', [50, 65], [55, 70]],
  ], mark),
  examNotes: list([
    ['**telc তুলনামূলক সহজ হবে।** লিখিত অংশের নম্বর যোগ হয়, তাই Sprachbausteine এর ভালো নম্বর দুর্বল Schreiben কে টেনে তুলতে পারে। মৌখিক অংশে আলাদা করে ৬০% লাগে।', '**telc will be a little easier.** The written marks are added up, so good Sprachbausteine can make up for weak Schreiben. The oral part needs its own 60%.'],
    ['**Goethe একটু কঠিন হবে।** চারটা মডিউলের প্রতিটায় আলাদা করে ৬০ লাগে, তবে শুধু আটকে যাওয়া মডিউলটা আবার দেওয়া যায়।', '**Goethe will be a little harder.** Each of the four modules needs 60, but you can retake just the one you failed.'],
  ], both),
  // Everyday life: how many of 100 such situations you manage without much help; and what stays hard.
  situations: list([
    ['দোকান, রেস্টুরেন্ট', 'Shops, restaurants', 75, 77, 'অভিযোগ বা ফেরত নিয়ে তর্ক', 'arguing about a complaint or refund'],
    ['ডাক্তার, ফার্মেসি', 'Doctor, pharmacy', 65, 68, 'ডাক্তারের লম্বা ব্যাখ্যা', 'long explanations by the doctor'],
    ['একজনের সাথে আড্ডা', 'Small talk with one person', 68, 72, 'ঠাট্টা, আঞ্চলিক কথা', 'jokes, dialect'],
    ['বাস ও ট্রেনের ঘোষণা', 'Bus and train announcements', 60, 64, 'খারাপ স্পিকার, হঠাৎ বদল', 'bad speakers, sudden changes'],
    ['কাজের জায়গা', 'At work', 58, 61, 'মিটিং, পেশার বিশেষ শব্দ', 'meetings, technical words'],
    ['সরকারি অফিস', 'Offices and authorities', 63, 67, 'চিঠির ভাষা, নিয়মের শব্দ', 'the language of letters and rules'],
    ['ফোনে কথা', 'On the phone', 64, 67, 'মুখ দেখা যায় না, অন্যজন দ্রুত বলে', 'no face to see, fast speech'],
    ['কয়েকজনের দ্রুত আড্ডা', 'Fast talk in a group', 50, 50, 'একসাথে অনেকে বলে', 'many people talk at once'],
  ], situation),
  // state: 'doing' | 'planned' | 'open' (not decided) | 'you' (the app cannot do it)
  gaps: list([
    ['open', 'Goethe আর telc এর আরও পুরো মক টেস্ট (আপাতত বন্ধ রাখা)', 'More full practice exams for Goethe and telc (put off for now)'],
    ['open', 'আরও লম্বা পড়া আর শোনার অনুশীলন (আপাতত বন্ধ রাখা)', 'More long texts to read and listen to (put off for now)'],
    ['you', 'সপ্তাহে একবার কারও সাথে জার্মানে কথা, আর পরীক্ষার আগে ৫ থেকে ৬টা লেখা শিক্ষককে দেখানো', 'Speak German with someone once a week, and show 5 or 6 texts to a teacher before the exam'],
  ], gap),
};
