// A2 in the progress report. Format: data/report.js
import { both, list, situation, gap, can, mark } from './shape.js';

export default {
  basis: { words: 500, grammar: 22, exams: 0, reading: 5, listening: 5 }, // see contentOf() in js/report.js
  exam: { now: 71, goal: 74 },
  life: { now: 69, goal: 72 },
  usable: { now: 64, goal: 66 },
  grammarShare: 95, // percent of the exam syllabus
  summary: both([
    'A2 শেষ করলে দোকান, ডাক্তার, অফিস আর বন্ধুদের সাথে সহজ কথা চালাতে পারবে। A2 পরীক্ষার প্রায় সব গ্রামার আর প্রায় ১০টার মধ্যে ৯টা শব্দ অ্যাপে আছে। পরীক্ষার আসল মাপের অনুশীলন এখনো ছোট।',
    'After A2 you can manage simple talk in shops, at the doctor, at offices and with friends. The app has nearly all A2 exam grammar and about 9 of 10 words. Practice at the real length of the exam is still short.',
  ]),
  can: list([
    ['নিজের পরিবার নিয়ে সহজ কথা বলা', 'talk about your family in simple words', 'a2-v-familie'],
    ['রেস্টুরেন্টে অর্ডার দেওয়া আর বিল চাওয়া', 'order in a restaurant and ask for the bill', 'a2-v-essen'],
    ['দোকানে মাপ, রং আর দাম জিজ্ঞেস করা', 'ask about size, colour and price in a shop', 'a2-v-einkaufen'],
    ['ডাক্তারকে কোথায় ব্যথা সেটা বলা', 'tell a doctor where it hurts', 'a2-v-gesundheit'],
    ['টিকিট কেনা আর পথ জিজ্ঞেস করা', 'buy a ticket and ask for the way', 'a2-v-reisen'],
    ['বাসা দেখতে গিয়ে ভাড়া আর ঘর নিয়ে কথা বলা', 'talk about rent and rooms when viewing a flat', 'a2-v-wohnen'],
    ['বন্ধুর সাথে সময় ঠিক করা', 'arrange a time with a friend', 'a2-v-freizeit'],
    ['কাজ আর সাধারণ দিন নিয়ে বলা', 'talk about your work and a normal day', 'a2-v-arbeit'],
    ['রাস্তায় ভদ্রভাবে জিজ্ঞেস করা: Wissen Sie, wo …?', 'ask politely in the street: Wissen Sie, wo …?', 'a2-s-stadttour'],
    ['দুর্ঘটনা বা হাসপাতালে কী হয়েছে বলা', 'say what happened after an accident or in hospital', 'a2-s-tomaten'],
  ], can),
  marks: list([
    ['Lesen', [65, 75], [68, 78]],
    ['Hören', [60, 72], [64, 74]],
    ['Schreiben', [62, 74], [64, 76]],
    ['Sprechen', [62, 75], [64, 76]],
  ], mark),
  examNotes: list([
    ['**মক টেস্ট এখনো ছোট।** Goethe আর telc এর একটা করে আছে, আসল পরীক্ষার চেয়ে কম প্রশ্ন নিয়ে।', '**The practice exams are still short.** There is one for Goethe and one for telc, with fewer questions than the real ones.'],
  ], both),
  situations: list([
    ['দোকান, রেস্টুরেন্ট', 'Shops, restaurants', 79, 81, 'অভিযোগ জানানো', 'making a complaint'],
    ['একজনের সাথে সহজ আলাপ', 'Simple talk with one person', 74, 77, 'মতামত আর কারণ বলা', 'giving opinions and reasons'],
    ['ডাক্তার', 'Doctor', 70, 72, 'ডাক্তারের পরামর্শ বোঝা', "understanding the doctor's advice"],
    ['ট্রেন, পথ', 'Trains, directions', 72, 74, 'হঠাৎ বদলের ঘোষণা', 'announcements of sudden changes'],
    ['ছোট মেসেজ আর ফর্ম', 'Short messages and forms', 66, 69, 'অফিসের চিঠি', 'official letters'],
    ['ফোনে কথা', 'On the phone', 53, 59, 'দ্রুত কথা, নাম আর নম্বর', 'fast speech, names and numbers'],
  ], situation),
  gaps: list([
    ['open', 'পুরো দৈর্ঘ্যের মক টেস্ট (আপাতত বন্ধ রাখা)', 'Full-length practice exams (put off for now)'],
    ['open', 'ফোন, অফিস আর আড্ডায় সাথে সাথে উত্তর দেওয়ার অনুশীলন, B1 এর মতো', 'Answering at once on the phone, at offices and in groups, as in B1'],
    ['open', 'আরও পড়া আর শোনার টেক্সট: এখন ৫টা করে', 'More reading and listening texts: there are 5 of each now'],
  ], gap),
};
