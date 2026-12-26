// "Progress report" (#/report): what the learner can do after finishing A2, B1 and B2.
// RULE: every change that adds content or a feature updates this report in the same pull request:
//   1. the percentages and gaps of the levels it touches (data/report/), 2. a line on top of `log` with date and time:
//   TZ=Europe/Berlin date +%FT%H:%M   The top line is also the time shown as "last updated".
// Counts of units, words, tasks … come from the content by themselves. The percentages are estimates by hand.
// tests/report.test.mjs fails when the content has moved away from `basis`, so that the report is not forgotten.
// In each level:
//   exam        how much of the exam syllabus is covered: grammar, words and kinds of tasks
//   life        everyday communication: the average of `situations`
//   usable      how much the learner can use without help
//   marks       likely marks in the exam; situations: how many of 100 such situations go well
//   now, goal   the app as it is today, and with everything that is 'doing' or 'planned' in `gaps`
//   vocabulary  words of the exam lists that were compared with the app; leave it out if nobody has compared them
// Ranges are [from, to] in percent. Texts are [Bengali, English].
import a2 from './report/a2.js';
import b1 from './report/b1.js';
import b2 from './report/b2.js';

// Newest first: [date and time in Berlin, levels, Bengali, English].
const log = [
  ['2026-12-26T20:22', ['a2', 'b1', 'b2'], 'Wörter নতুন করে সাজানো: রঙিন কার্ড আর ছোট খেলার রাউন্ড, ক্রিয়ার কাল একটা একটা করে, আর শব্দের বাগান', 'The word tab is new: rounds of colourful cards and small games, verb tenses one at a time, and a word garden'],
  ['2026-12-26T20:20', ['a2', 'b1', 'b2'], 'রিপোর্টে এখন তারিখের সাথে সময়ও থাকে', 'The report now shows the time as well as the date'],
  ['2026-12-26T20:14', ['a2', 'b1', 'b2'], 'লেখার পর ধাপে ধাপে যাচাই: অ্যাপ সন্দেহের জায়গা দেখায়, তুমি নিজে ঠিক করো; গল্পের ছোট লেখাতেও ইঙ্গিত আসে', 'Step-by-step check after writing: the app points at doubtful places and you correct them; short texts in the stories get hints too'],
  ['2026-12-26T20:02', ['a2', 'b1', 'b2'], 'এই রিপোর্টে এখন তিনটা লেভেল আলাদা, রোজকার কথা আর পরীক্ষা পাশাপাশি', 'This report now shows all three levels, everyday life next to the exam'],
  ['2026-12-26T20:02', ['a2', 'b1', 'b2'], 'প্রতিটা ইউনিটে নতুন ধাপ "কানে শোনা": স্টেশন, ফোন বা ভিড়ের শব্দের মধ্যে কথা বোঝা, মুখের ছোট রূপ চেনা, Diktat; আর সব ভয়েসে গতি বদলানো যায়', 'A new listening step in every unit: conversations in noisy places, spoken short forms and Diktat; the speed of every recording can be changed'],
  ['2026-12-26T20:02', ['a2', 'b1', 'b2'], 'প্রতিটা ইউনিটে নতুন ধাপ "মুখে বলা": শুনে বলা, কথোপকথনে অংশ নেওয়া, নিজের কথা বলা; ফোন কতটুকু বুঝল দেখায়', 'A new speaking step in every unit: repeat, take part in a conversation, talk freely, and see what the phone understood'],
  ['2026-12-26T20:02', ['b1'], 'শেষ ৪টা পার্শ্বগল্পে ১২৮টা শব্দ: পরীক্ষার তালিকার প্রায় সব শব্দ এখন অ্যাপে আছে', '128 words in the last 4 side stories: nearly every word of the exam lists is now in the app'],
  ['2026-12-26T20:02', ['b1'], 'আরও ৩টা পার্শ্বগল্পে ৯৬টা শব্দ: সম্মেলন ও ব্যবসা, বৃদ্ধাশ্রম ও স্বাধীনতা, কম্পিউটার ও সাবস্ক্রিপশন', '96 more words in 3 more side stories: conferences and trade, retirement home and freedom, computers and subscriptions'],
  ['2026-12-26T19:42', ['b1'], 'আরও ৩টা পার্শ্বগল্পে ৯৬টা শব্দ: দ্বীপ ও উপকূল, বই ও ভাষা, খেলাধুলা ও অভ্যাস', '96 more words in 3 more side stories: island and coast, books and language, sport and habits'],
  ['2026-12-26T19:42', ['b1'], 'আরও ৩টা পার্শ্বগল্পে ৯৬টা শব্দ: শহর ও প্রতিবাদ, ডাক ও ব্যাংক, বিজ্ঞান ও প্রযুক্তি', '96 more words in 3 more side stories: town and protest, post and bank, science and technology'],
  ['2026-12-26T19:11', ['b1'], 'আরও ৩টা পার্শ্বগল্পে ৯৬টা শব্দ: বিয়ে ও পরিবার, ঘরের কাজ, অফিস ও ইন্টার্নশিপ', '96 more words in 3 more side stories: weddings and family, work at home, office and internships'],
  ['2026-12-26T18:43', ['b1'], 'আরও ৩টা পার্শ্বগল্পে ৯৬টা শব্দ: নাটক, শরীর ও চিকিৎসা, গাড়ি ও প্রকৃতি', '96 more words in 3 more side stories: theatre, body and health, cars and nature'],
  ['2026-12-26T18:08', ['b1'], '৩টা পার্শ্বগল্পে ৯৬টা নতুন পরীক্ষার শব্দ যোগ হলো', '96 new exam words in 3 side stories'],
  ['2026-12-26T15:35', ['a2', 'b1', 'b2'], 'লাইব্রেরির প্রতিটা বিষয়ে ৯০% পাসের টেস্ট এলো', 'A test with a 90% pass line for every library topic'],
  ['2026-12-26T14:08', ['b1'], 'Goethe আর telc এর পুরো দৈর্ঘ্যের মক আর চেকলিস্ট এলো', 'Full-length Goethe and telc practice exams, and checklists'],
  ['2026-12-26T13:13', ['b1'], '১৩টা নতুন গ্রামার বিষয় আর লেখার কাজ: গ্রামার কভার প্রায় ৭০% থেকে ৯৫%', '13 new grammar topics and written tasks: grammar covered went from about 70% to 95%'],
].map(([date, levels, bn, en]) => ({ date, levels, bn, en }));

export default {
  updated: log[0].date,
  levels: { a2, b1, b2 },
  log,
};
