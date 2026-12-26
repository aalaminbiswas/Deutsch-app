// A2 in the progress report. Format: data/report.js
import { both, list, situation, gap, can, mark } from './shape.js';

export default {
  basis: { words: 180, grammar: 12, exams: 0, reading: 5, listening: 5 }, // see contentOf() in js/report.js
  exam: { now: 58, goal: 60 },
  life: { now: 63, goal: 65 },
  usable: { now: 53, goal: 54 },
  grammarShare: 80, // percent of the exam syllabus
  summary: both([
    'A2 শেষ করলে দোকান, ডাক্তার বা রেস্টুরেন্টের সহজ কথা চালাতে পারবে। তবে A2 এখনো ছোট: ১০টা ইউনিট আর অল্প শব্দ। পরীক্ষার জন্য শুধু এটুকু ভরসা করার মতো নয়।',
    'After A2 you can manage simple talk in shops, at the doctor or in a restaurant. But A2 is still small: 10 units and few words. For the exam alone it is not enough to rely on.',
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
  ], can),
  marks: list([
    ['Lesen', [55, 65], [56, 66]],
    ['Hören', [55, 65], [55, 65]],
    ['Schreiben', [53, 67], [55, 68]],
    ['Sprechen', [55, 70], [55, 70]],
  ], mark),
  examNotes: list([
    ['**মক টেস্ট এখনো ছোট।** Goethe আর telc এর একটা করে আছে, আসল পরীক্ষার চেয়ে কম প্রশ্ন নিয়ে।', '**The practice exams are still short.** There is one for Goethe and one for telc, with fewer questions than the real ones.'],
  ], both),
  situations: list([
    ['দোকান, রেস্টুরেন্ট', 'Shops, restaurants', 75, 76, 'অভিযোগ জানানো', 'making a complaint'],
    ['একজনের সাথে সহজ আলাপ', 'Simple talk with one person', 68, 70, 'মতামত আর কারণ বলা', 'giving opinions and reasons'],
    ['ডাক্তার', 'Doctor', 62, 64, 'ডাক্তারের পরামর্শ বোঝা', "understanding the doctor's advice"],
    ['ট্রেন, পথ', 'Trains, directions', 65, 67, 'হঠাৎ বদলের ঘোষণা', 'announcements of sudden changes'],
    ['ছোট মেসেজ আর ফর্ম', 'Short messages and forms', 60, 62, 'অফিসের চিঠি', 'official letters'],
    ['ফোনে কথা', 'On the phone', 50, 51, 'দ্রুত কথা, নাম আর নম্বর', 'fast speech, names and numbers'],
  ], situation),
  gaps: list([
    ['planned', 'গল্পে চাপ দেওয়া শব্দ "+" দিয়ে নিজের রিভিউতে রাখা', 'A "+" to keep a tapped story word for your own review'],
    ['open', 'আরও শব্দ: A2 তে এখন মাত্র ১৮০টা শেখানো হয়, পরীক্ষায় প্রায় ১৩০০ শব্দ ধরা হয় (A1 সহ)', 'More words: A2 teaches only 180 now, while the exam expects about 1,300 (A1 included)'],
    ['open', 'কয়েকটা গ্রামার বিষয়, যেমন Possessivartikel, Zeitangaben (am, um, seit) আর indirekte Fragen', 'Some grammar topics, such as possessives, time phrases (am, um, seit) and indirect questions'],
    ['open', 'পুরো দৈর্ঘ্যের মক টেস্ট', 'Full-length practice exams'],
  ], gap),
};
