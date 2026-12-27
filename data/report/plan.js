// The work plan in the progress report: Claude compares the learning material with everyday life and the exam syllabus,
// writes down here what is needed and what is too much, and takes the next work from the top of `next`.
// next    in the order of the work: { levels, state: 'doing' | 'planned', what, why }. Finished work is taken out.
// extra   what could go: { state: 'keep' | 'ask' | 'lighter', what, why }. Nothing is removed without the learner's yes.
// ready   is the app ready for everybody: { ok, what }
import { both } from './shape.js';

const work = ([state, levels, what, why]) => ({ state, levels, what: both(what), why: both(why) });
const extra = ([state, what, why]) => ({ state, what: both(what), why: both(why) });

export default {
  next: [
    ['doing', ['a2', 'b1'], ['রোজকার কথার রেডিমেড বাক্য: ফোন, অফিস, অভিযোগ, প্রতিবেশী, কাজ, আড্ডা', 'Ready-made phrases for everyday talk: phone, offices, complaints, neighbours, work, small talk'],
      ['এখন প্রতি লেভেলে মাত্র ৬টা বিষয়ের বাক্য আছে, ফোন আর অফিসের একটাও নেই। তৈরি বাক্য মুখস্থ থাকলে কথা বলতে গিয়ে আটকাতে হয় না।', 'Each level has phrases for only 6 topics, and none for the phone or offices. With ready phrases you get stuck less when you speak.']],
    ['planned', ['a2', 'b1'], ['আরও লেখার কাজ: মেসেজ, ইমেইল, মতামত, আবেদন', 'More writing tasks: messages, emails, opinions, requests'],
      ['লেখার নম্বর সবচেয়ে দুর্বল, অথচ A2 এ মাত্র ৩টা আর B1 এ ৪টা লেখার কাজ আছে।', 'Writing has the lowest likely marks, but A2 has only 3 writing tasks and B1 only 4.']],
    ['planned', ['a2', 'b1'], ['অফিসের ছোট চিঠি পড়া: কর, বীমা, ভাড়া, স্কুল', 'Reading short official letters: tax, insurance, rent, school'],
      ['জার্মানিতে এগুলো প্রায়ই আসে, আর দুই লেভেলেই চিঠির ভাষা কঠিন থেকে যায়।', 'They come often in Germany, and the language of letters stays hard at both levels.']],
    ['planned', ['a2', 'b1'], ['পরীক্ষার বলার অংশের আরও কাজ', 'More tasks for the speaking part of the exam'],
      ['প্রতি লেভেলে মাত্র ৩টা আছে, তাই একই বিষয় বারবার আসে।', 'There are only 3 per level, so the same topics come again and again.']],
    ['planned', ['a2', 'b1'], ['হঠাৎ বদলের ছোট ঘোষণা শোনা: ট্রেন, দোকান, অফিস', 'Listening to short announcements of sudden changes: trains, shops, offices'],
      ['ঘোষণা বোঝা এখনো দুর্বল জায়গাগুলোর একটা।', 'Understanding announcements is still one of the weaker points.']],
  ].map(work),
  extra: [
    ['ask', ['সরাসরি কথা (B1 এর ১২টা)', 'Live talks (12 in B1)'], ['কীভাবে ব্যবহার করতে হয়, তা সহজে বোঝা যায় না। নতুন করে বোঝানো যায়, অথবা বাদ দেওয়া যায়।', 'It is not easy to see how this part works. It could be explained better, or go.']],
    ['ask', ['B1 এর ২টা পুরোনো ছোট মক টেস্ট', '2 old short practice exams in B1'], ['পুরো মাপের মক টেস্ট আসার পর এগুলোর কাজ প্রায় শেষ।', 'The full-length exams do the same job better.']],
    ['lighter', ['B2 এর পাঠ', 'The B2 lessons'], ['অ্যাপের মূল ফাইলের প্রায় চার ভাগের এক ভাগ, অথচ A2 আর B1 পড়ার সময় লাগে না। বাদ নয়, শুধু দরকারের সময় লোড করা ভালো হবে।', 'About a quarter of the main file, but not needed while you learn A2 and B1. It should stay, but load only when it is opened.']],
    ['keep', ['A1 এর চিট শিট', 'The A1 cheat sheets'], ['অ্যাপে A1 নেই, তাই ভুলে যাওয়া ভিত্তি দেখার এটাই একমাত্র জায়গা।', 'The app has no A1 level, so this is the only place to look up the basics.']],
  ].map(extra),
  ready: [
    [true, ['ইন্টারনেট ছাড়া চলে, নিজে নিজে আপডেট হয়', 'Works offline and updates itself']],
    [true, ['বাংলা আর ইংরেজি ব্যাখ্যা, স্বাভাবিক কণ্ঠ', 'Explanations in Bengali and English, natural voices']],
    [false, ['কোন লেভেল থেকে শুরু করবে, তার ছোট একটা পরীক্ষা', 'A short test that tells a new learner where to start']],
    [false, ['ফোন বদলালে বা হারালে অগ্রগতি ফিরে পাওয়ার সহজ উপায় (এখন শুধু সেটিংস থেকে ফাইল)', 'An easy way to get your progress back on a new phone (now only a file from the settings)']],
    [false, ['নানা রকম আসল ফোনে পরীক্ষা', 'Tests on different real phones']],
    [false, ['জার্মান শিক্ষক বা জার্মানভাষীর চোখে পাঠ দেখানো (এখন শুধু Claude দেখেছে)', 'A check of the lessons by a German teacher or native speaker (so far only Claude has checked them)']],
  ].map(([ok, what]) => ({ ok, what: both(what) })),
};
