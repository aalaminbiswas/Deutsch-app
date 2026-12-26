// B2 in the progress report. Format: data/report.js
import { both, list, situation, gap, can, mark } from './shape.js';

export default {
  basis: { words: 450, grammar: 10, exams: 0, reading: 4, listening: 4 }, // see contentOf() in js/report.js
  exam: { now: 45, goal: 47 },
  life: { now: 51, goal: 53 },
  usable: { now: 41, goal: 42 },
  grammarShare: 65, // percent of the exam syllabus
  summary: both([
    'B2 এর ২৫টা গল্প তোমাকে কাজ, খবর আর আলোচনার ভাষা চেনাবে, আর কথা অনেক স্বাভাবিক হবে। কিন্তু পুরো B2 এর অর্ধেকের মতো কভার হয়। শুধু অ্যাপ দিয়ে B2 পরীক্ষায় পাস আশা করা ঠিক হবে না।',
    'The 25 stories of B2 introduce the language of work, news and discussion, and you will sound more natural. But only about half of B2 is covered. Do not expect to pass a B2 exam with the app alone.',
  ]),
  can: list([
    ['বন্ধুদের আড্ডায় চলতি কথা বোঝা', 'understand casual talk among friends', 'b2-v-umgangssprache'],
    ['ভুল বোঝাবুঝি মেটানো', 'clear up a misunderstanding', 'b2-v-beziehungen'],
    ['মিটিংয়ে নিজের কথা রাখা', 'speak up in a meeting', 'b2-v-meeting'],
    ['বেতন নিয়ে কথা বলা', 'negotiate your salary', 'b2-v-arbeitswelt'],
    ['কারিগরি সমস্যা বোঝানো', 'explain a technical problem', 'b2-v-technik'],
    ['খবর নিয়ে আলোচনা করা', 'discuss the news', 'b2-v-nachrichten'],
    ['অফিসের সিদ্ধান্তে আপত্তি জানানো', 'object to an official decision', 'b2-v-recht'],
    ['পক্ষে আর বিপক্ষে যুক্তি দেওয়া', 'argue for and against something', 'b2-v-umwelt'],
  ], can),
  marks: list([
    ['Lesen', [40, 52], [41, 53]],
    ['Hören', [42, 54], [42, 54]],
    ['Schreiben', [38, 52], [40, 54]],
    ['Sprechen', [42, 56], [42, 56]],
  ], mark),
  examNotes: list([
    ['**এখনো পাসের সীমার নিচে।** B2 পরীক্ষার লেখা আর অডিও লম্বা, আর অনেক বেশি শব্দ লাগে।', '**Still below the pass line.** Texts and recordings in B2 exams are long and need many more words.'],
    ['**মক টেস্ট এখনো ছোট।** Goethe আর telc এর একটা করে আছে।', '**The practice exams are still short.** There is one for Goethe and one for telc.'],
  ], both),
  situations: list([
    ['বন্ধুদের সাথে লম্বা আড্ডা', 'Long talks with friends', 62, 63, 'একসাথে অনেকে বলা, ঠাট্টা', 'many people at once, jokes'],
    ['সহকর্মী আর মিটিং', 'Colleagues and meetings', 54, 56, 'পেশার বিশেষ শব্দ', 'technical words'],
    ['ফোনে অভিযোগ আর দরাদরি', 'Complaints and negotiations on the phone', 50, 51, 'দ্রুত উত্তর দেওয়া', 'answering quickly'],
    ['অফিস আর আইনের বিষয়', 'Offices and legal matters', 46, 48, 'চিঠির কঠিন ভাষা', 'the difficult language of letters'],
    ['মতামত নিয়ে তর্ক', 'Debates', 50, 52, 'সূক্ষ্ম পার্থক্য বোঝানো', 'fine differences'],
    ['টিভি, খবর, পডকাস্ট', 'TV, news, podcasts', 45, 48, 'স্বাভাবিক গতির লম্বা কথা', 'long speech at natural speed'],
  ], situation),
  gaps: list([
    ['planned', 'গল্পে চাপ দেওয়া শব্দ "+" দিয়ে নিজের রিভিউতে রাখা', 'A "+" to keep a tapped story word for your own review'],
    ['open', 'অনেক বেশি শব্দ: B2 তে এখন ৪৫০টা শেখানো হয়, দরকার অন্তত কয়েক গুণ', 'Many more words: B2 teaches 450 now and needs several times as many'],
    ['open', 'কয়েকটা গ্রামার বিষয়, যেমন subjektive Modalverben (soll, will, dürfte), „als ob“ আর Wortbildung', 'Some grammar topics, such as modal verbs for guesses and claims (soll, will, dürfte), "als ob" and word formation'],
    ['open', 'লম্বা পড়া আর শোনা, আর পুরো দৈর্ঘ্যের মক টেস্ট', 'Long texts and recordings, and full-length practice exams'],
    ['you', 'জার্মান খবর আর পডকাস্ট নিয়মিত শোনা, আর লেখা শিক্ষককে দেখানো', 'Listen to German news and podcasts regularly, and show your texts to a teacher'],
  ], gap),
};
