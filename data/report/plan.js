// The work plan in the progress report. Claude looks at the app from two sides, writes down here what is there and what is missing,
// and puts the work into an order. The learner is asked before each piece of work starts.
// teacher  as a German teacher and researcher: { ok, what, why } what makes learning work, and whether the app has it
// product  as the manager of a software team: { ok, what, why? } what somebody who wants to learn a language needs from an app
// next     in the order of the work: { levels, state: 'doing' | 'planned', what, why }. Finished work is taken out.
// extra    what could go: { state: 'keep' | 'ask' | 'lighter', what, why }. Nothing is removed without the learner's yes.
import { both } from './shape.js';

const work = ([state, levels, what, why]) => ({ state, levels, what: both(what), why: both(why) });
const extra = ([state, what, why]) => ({ state, what: both(what), why: both(why) });
const point = ([ok, what, why]) => ({ ok, what: both(what), why: why && both(why) });

export default {
  teacher: [
    [true, ['মনে করে করে শেখা, আর ঠিক সময়ে রিভিউ', 'Recalling from memory, and review at the right time'], ['শব্দ, বাক্য আর গ্রামার কয়েক দিন পরপর ফিরে আসে।', 'Words, sentences and grammar come back after some days.']],
    [true, ['বোঝা যায় এমন গল্প, একটানা কাহিনি', 'Stories you can follow, with one long plot'], ['নতুন শব্দ আলাদা তালিকায় নয়, ঘটনার ভেতরে আসে।', 'New words come inside a story, not in a list.']],
    [true, ['ভুলের কারণ সাথে সাথে জানা', 'Knowing at once why something is wrong'], ['"কেন?" বোতাম, নিয়মের কার্ড আর ভুলের খাতা।', 'The "Why?" button, rule cards and the mistake notebook.']],
    [true, ['আটকে গেলে ধাপে ধাপে ইশারা', 'Hints step by step when you are stuck'], ['প্রথমে শুরুর অক্ষর, তারপর বেছে নেওয়া, শেষে উত্তর। নিজে মনে করার চেষ্টাটা থাকে, আর প্রশ্নটা রিভিউতে ফেরে।', 'First the beginning, then a choice, then the answer. You still try to remember, and the question comes back.']],
    [false, ['পুরো বাক্য একসাথে মুখস্থ', 'Learning whole phrases'], ['তৈরি বাক্য মাথায় থাকলে কথা বলতে কম আটকায়। ফোন, অফিস বা কাজের জন্য এখনো কোনো তালিকা নেই।', 'With ready phrases you get stuck less when you speak. There is no list yet for the phone, offices or work.']],
    [false, ['উচ্চারণের কান আর মুখের ব্যায়াম', 'Pronunciation practice for ear and mouth'], ['ü আর u, ö আর o, ch আর sch: আগে পার্থক্য শুনতে শেখা, তারপর বলা। অ্যাপে এর আলাদা অনুশীলন নেই।', 'ü and u, ö and o, ch and sch: first hear the difference, then say it. The app has no practice for this.']],
    [false, ['দ্রুত বলা', 'Speaking fast'], ['একই কথা প্রতিবার কম সময়ে বললে গতি বাড়ে। গবেষণায় এটা কাজ করতে দেখা গেছে, অ্যাপে এখনো নেই।', 'Saying the same thing again in less time makes you faster. Studies found that it works; the app does not have it yet.']],
    [false, ['চেনা গল্প বারবার শোনা', 'Hearing known stories again'], ['বাসে বা রান্নার সময় শুধু কান দিয়ে। গল্পের কণ্ঠ আছে, কিন্তু একটানা শোনার ব্যবস্থা নেই।', 'On the bus or while cooking, only by ear. The recordings exist, but you cannot play a story in one go.']],
    [false, ['নিজে লেখা', 'Writing on your own'], ['লেখার নম্বর সবচেয়ে দুর্বল, অথচ A2 এ মাত্র ৩টা আর B1 এ ৪টা লেখার কাজ আছে।', 'Writing has the lowest likely marks, but A2 has only 3 writing tasks and B1 only 4.']],
  ].map(point),
  product: [
    [true, ['প্রতিদিনের পরিকল্পনা, ধাপে ধাপে পথ, শেখার খেলা', 'A plan for each day, a path step by step, learning games']],
    [true, ['মাঝপথে বের হলেও লেসন সেখান থেকেই আবার শুরু হয়', 'A lesson that was left goes on where it stopped']],
    [true, ['ইন্টারনেট ছাড়া চলে, নিজে নিজে আপডেট হয়', 'Works offline and updates itself']],
    [true, ['বাংলা আর ইংরেজি ব্যাখ্যা, স্বাভাবিক কণ্ঠ', 'Explanations in Bengali and English, natural voices']],
    [false, ['কোন লেভেল থেকে শুরু করবে, তার ছোট পরীক্ষা', 'A short test that tells a new learner where to start']],
    [false, ['সপ্তাহের ছবি: কতটুকু শেখা হলো, কোথায় দুর্বল', 'A picture of the week: how much you learned and where you are weak']],
    [false, ['ফোন বদলালে অগ্রগতি সহজে ফিরে পাওয়া (এখন শুধু সেটিংস থেকে ফাইল)', 'Getting your progress back easily on a new phone (now only a file from the settings)']],
    [true, ['সেটিংসে নিজের এক বা একাধিক লেভেল বাছলে শুধু সেগুলোই লোড হয় আর দেখা যায়', 'With your levels chosen in the settings, only those are loaded and shown']],
    [false, ['নানা রকম আসল ফোনে পরীক্ষা, আর জার্মানভাষীর চোখে পাঠ দেখানো', 'Tests on different real phones, and a check of the lessons by a native speaker']],
  ].map(point),
  next: [
    ['doing', ['a2'], ['A2 এর গ্রামার পাঠ সহজ ভাষায়: কোনটা বোঝার, কোনটা মুখস্থের, আর ব্যতিক্রম', 'The A2 grammar lessons in plain words: what to understand, what to memorise, and the exceptions'],
      ['A2 এর চিট শিট এভাবেই লেখা। একই নিয়ম দুই জায়গায় একই ভাবে বোঝালে মাথায় গুছিয়ে থাকে।', 'The A2 cheat sheets are written this way. A rule sticks better if it is explained the same way in both places.']],
    ['planned', ['a2'], ['A1 এর বাকি চিট শিট: ja/nein/doch, es gibt আর man, gern আর lieber, তারিখ, ঘড়ির সময়, বিশেষণ', 'The missing A1 cheat sheets: ja/nein/doch, es gibt and man, gern and lieber, dates, clock time, adjectives'],
      ['এগুলো একদম গোড়ার জিনিস, প্রতিদিন লাগে, আর এখনো কোনো শিটে নেই।', 'These are the very basics, needed every day, and no sheet has them yet.']],
    ['planned', ['a2', 'b1'], ['রোজকার কথার রেডিমেড বাক্য: ফোন, অফিস, অভিযোগ, প্রতিবেশী, কাজ, আড্ডা', 'Ready-made phrases for everyday talk: phone, offices, complaints, neighbours, work, small talk'],
      ['রোজকার কথা বলাই মূল লক্ষ্য, আর এতে সবচেয়ে তাড়াতাড়ি ফল আসবে।', 'Everyday talk is the main goal, and this helps soonest.']],
    ['planned', ['a2', 'b1'], ['উচ্চারণের খেলা: কোন শব্দটা শুনলে, তারপর নিজে বলো', 'A pronunciation game: which word did you hear, then say it yourself'],
      ['ঠিক উচ্চারণ না হলে জানা শব্দও অন্যরা বোঝে না। চার রকম কণ্ঠ আছে, তাই কান ভালো তৈরি হবে।', 'If the sound is wrong, people do not understand even words you know. The app has four voices, which trains the ear better.']],
    ['planned', ['a2', 'b1'], ['আরও লেখার কাজ: মেসেজ, ইমেইল, মতামত, আবেদন', 'More writing tasks: messages, emails, opinions, requests'],
      ['পরীক্ষায় সবচেয়ে বেশি নম্বর এখানেই বাড়ানো যায়।', 'This is where the most exam marks can be won.']],
    ['planned', ['a2', 'b1'], ['গল্প শোনার মোড: শেষ করা গল্প একটানা শোনা', 'Listening mode: finished stories in one go'],
      ['কণ্ঠ আগে থেকেই আছে, তাই অ্যাপ ভারী হবে না।', 'The recordings are already there, so the app does not get heavier.']],
    ['planned', ['a2', 'b1'], ['দ্রুত বলার খেলা, আর পরীক্ষার বলার অংশের আরও বিষয়', 'A fast speaking game, and more topics for the speaking exam'],
      ['প্রতি লেভেলে বলার কাজ মাত্র ৩টা, তাই একই বিষয় বারবার আসে।', 'There are only 3 speaking tasks per level, so the same topics come again and again.']],
    ['planned', ['a2', 'b1'], ['অফিসের ছোট চিঠি পড়া, হঠাৎ বদলের ঘোষণা শোনা', 'Short official letters to read, announcements of sudden changes to hear'],
      ['দুই লেভেলেই এগুলো কঠিন থেকে যায়।', 'Both stay hard at both levels.']],
    ['planned', ['b1'], ['A1 আর B1 এর চিট শিটও "বোঝো" আর "মুখস্থ করো" ভাগ করে', 'The A1 and B1 cheat sheets split into "understand" and "memorise" too'],
      ['A2 এর ২১টা শিট এখন সোজা ভাষায় লেখা, কোনটা বোঝার আর কোনটা মুখস্থের তা আলাদা করা। এভাবে পড়তে ভালো লাগলে বাকিগুলোও এভাবে লেখা হবে।', 'The 21 A2 sheets are now in plain words, with what to understand and what to memorise kept apart. If that works well for you, the others follow.']],
    ['planned', ['a2', 'b1'], ['শুরুর লেভেল পরীক্ষা আর সপ্তাহের ছবি', 'The starting test and the picture of the week'],
      ['নতুন কেউ এলে কোথা থেকে শুরু করবে জানবে, আর নিজের উন্নতি দেখলে আগ্রহ থাকে।', 'A new learner knows where to start, and seeing progress keeps you going.']],
  ].map(work),
  extra: [
    ['ask', ['সরাসরি কথা (B1 এর ১২টা)', 'Live talks (12 in B1)'], ['কীভাবে ব্যবহার করতে হয়, তা সহজে বোঝা যায় না। নতুন করে বোঝানো যায়, অথবা বাদ দেওয়া যায়।', 'It is not easy to see how this part works. It could be explained better, or go.']],
    ['ask', ['B1 এর ২টা পুরোনো ছোট মক টেস্ট', '2 old short practice exams in B1'], ['পুরো মাপের মক টেস্ট আসার পর এগুলোর কাজ প্রায় শেষ।', 'The full-length exams do the same job better.']],
    ['keep', ['B2 এর পাঠ', 'The B2 lessons'], ['সেটিংসে A2 বা B1 বাছলে এগুলো আর লোড হয় না, তাই অ্যাপ ভারী করে না।', 'With A2 or B1 chosen in the settings they are not loaded any more, so they do not slow the app down.']],
    ['keep', ['A1, A2 আর B1 এর চিট শিট', 'The A1, A2 and B1 cheat sheets'], ['অ্যাপে A1 নেই, তাই ভুলে যাওয়া ভিত্তি দেখার এটাই একমাত্র জায়গা। A2 আর B1 এর শিটগুলো পুরো গ্রামার এক পাতা করে মনে করিয়ে দেয়।', 'The app has no A1 level, so this is the only place to look up the basics. The A2 and B1 sheets bring back the whole grammar, one page at a time.']],
  ].map(extra),
};
