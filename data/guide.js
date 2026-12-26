// "How to use this app" (#/howto): a short animated tour, the daily routine and what each section is for.
//   slides    id = the little animation in js/screens/howto.js; tab = the tab that is lit up in the picture
//   sections  [icon, link, German or both-language name, what it is, when to use it]
const both = ([bn, en]) => ({ bn, en });

export default {
  slides: [
    ['start', null, ['তিনটা কথা মনে রাখলেই হবে', 'Three things are enough to know'], ['প্রতিদিন **Heute** খোলো। যা দেখায়, ওপর থেকে নিচে শেষ করো। আটকে গেলে **Mehr** এ খোঁজো। বাকিটা অ্যাপ সামলায়।', 'Open **Heute** every day. Do what it shows, from top to bottom. If you get stuck, look in **Mehr**. The app takes care of the rest.']],
    ['level', 'path', ['প্রথম দিন: লেভেল বেছে নাও', 'First day: choose your level'], ['**Lernweg** এর ওপরে A2, B1 বা B2 চাপো। সহজ কথা বুঝতে কষ্ট হলে A2 থেকে শুরু করো। দিনে কত মিনিট পড়বে, সেটা সেটিংসে ঠিক করা যায়।', 'Tap A2, B1 or B2 at the top of **Lernweg**. If simple German is still hard, start with A2. Your minutes per day can be set in the settings.']],
    ['today', 'today', ['প্রতিদিন: Heute থেকে শুরু', 'Every day: start with Heute'], ['অ্যাপ নিজেই আজকের পরিকল্পনা বানায়: আগে পুরোনো পড়ার রিভিউ আর ভুল, তারপর নতুন পাঠ, শেষে শোনা বা বলা। ওপর থেকে একটা একটা করে শেষ করো।', 'The app plans your day: first review and mistakes, then a new lesson, then listening or speaking. Do them one by one from the top.']],
    ['path', 'path', ['নতুন শেখা: Lernweg এর গল্প', 'Learning: the stories in Lernweg'], ['প্রতিটা ইউনিট একটা গল্প। ধাপগুলো পরপর খোলে: গল্প, শব্দ, গ্রামার, লেখা, কানে শোনা, মুখে বলা, শেষে চ্যালেঞ্জ। চ্যালেঞ্জে ৮০% পেলে ইউনিট শেষ।', 'Every unit is a story. Its steps open one after the other: story, words, grammar, writing, listening, speaking and a challenge. With 80% in the challenge the unit is finished.']],
    ['tap', null, ['না বুঝলে শব্দে চাপ দাও', 'Tap a word you do not know'], ['অর্থ সাথে সাথে দেখাবে। **+** চাপলে শব্দটা তোমার রিভিউতে থাকবে। 🔊 চাপলে শোনাবে। উত্তর ভুল হলে **কেন?** চাপো, বাক্যটা কেন এভাবে হয় দেখাবে।', 'Its meaning appears at once. Tap **+** to keep the word for your review. Tap 🔊 to hear it. After a wrong answer tap **Why?** to see why the sentence is built that way.']],
    ['say', 'path', ['কানে শোনো, তারপর জোরে বলো', 'Listen, then speak aloud'], ['**কানে শোনা** ধাপে আসল জায়গার শব্দের মধ্যে কথা শোনো। গতি বদলাতে ওপরে **1×** চাপো। **মুখে বলা** ধাপে 🎙️ চাপ দিয়ে জার্মানে বলো। কোন শব্দ বোঝা গেছে, সবুজ দেখাবে। বাসে থাকলে বাদ দাও, পরে করো।', 'In the **Listening** step you hear people in noisy places. Tap **1×** at the top to change the speed. In the **Speaking** step tap 🎙️ and speak German. The words that were clear turn green. On the bus, skip it and do it later.']],
    ['review', 'today', ['রিভিউ বাদ দিও না', 'Never skip the review'], ['শেখা শব্দ কাল, কয়েক দিন পর, তারপর আরও পরে ফিরে আসে, ঠিক ভুলে যাওয়ার আগে। এটাই মনে রাখার সবচেয়ে কাজের উপায়।', 'What you learned comes back tomorrow, some days later and then later still, just before you would forget it. Nothing helps you remember better.']],
    ['words', 'daily', ['২ মিনিট সময়? Wörter খেলো', 'Two spare minutes? Play Wörter'], ['একটা রাউন্ডে প্রায় ৮টা কার্ড আর ছোট খেলা। আগে মনে করো, তারপর কার্ড উল্টাও। জানলে ডানে সরাও, না জানলে বামে। **der** নীল, **die** গোলাপি, **das** সবুজ। যত মনে রাখবে, শব্দ চারা থেকে তত গাছ হবে।', 'A round has about 8 cards and small games. Remember first, then turn the card. Swipe right if you knew it, left if not. **der** is blue, **die** pink, **das** green. The better you remember a word, the closer it grows to a tree.']],
    ['test', 'more', ['ইউনিটের পর বড় টেস্ট', 'After a unit: the big test'], ['**Mehr → লাইব্রেরি** তে প্রতিটা বিষয়ের টেস্ট আছে। ৯০% পেলে পাস। কম পেলে শুধু ভুলগুলো আবার করো।', '**Mehr → Library** has a test for every topic. 90% is a pass. With less, repeat just the ones you got wrong.']],
    ['exam', 'exam', ['পরীক্ষার আগে: Prüfung', 'Before the exam: Prüfung'], ['লেভেলের অর্ধেক শেষ হলে একটা মক টেস্ট দাও। Goethe আর telc এর জন্য কোন অংশে তুমি কতটা তৈরি, এখানে দেখা যায়। লেখার পর নমুনা খোলার আগে **লেখাটা ধাপে ধাপে যাচাই করো** চাপো।', 'Take a practice exam when you are halfway through the level. It shows how ready you are in each part, for Goethe and telc. After writing, tap **Check your text step by step** before you open the model answer.']],
  ].map(([id, tab, title, text]) => ({ id, tab, title: both(title), text: both(text) })),

  sections: [
    ['📅', '#/', 'Heute', ['আজকের পরিকল্পনা', 'your plan for today'], ['প্রতিদিন, সবার আগে', 'every day, first']],
    ['🛤️', '#/path', 'Lernweg', ['গল্প দিয়ে নতুন পাঠ', 'new lessons told as stories'], ['প্রতিদিন, পরিকল্পনার অংশ হিসেবে', 'every day, as part of the plan']],
    ['🌳', '#/daily', 'Wörter', ['রঙিন কার্ড, শব্দের খেলা আর তোমার শব্দের বাগান', 'colourful cards, word games and your word garden'], ['হাতে ২ মিনিট থাকলে, যেমন বাসে', 'when you have 2 spare minutes, on the bus for example']],
    ['🎓', '#/pruefung', 'Prüfung', ['মক টেস্ট, লেখা আর বলার কাজ', 'practice exams, writing and speaking tasks'], ['লেভেলের মাঝামাঝি থেকে', 'from the middle of a level']],
    ['📚', '#/library', ['লাইব্রেরি', 'Library'], ['সব বিষয় একসাথে, প্রতিটার টেস্টসহ', 'all topics, each with a test'], ['একটা ইউনিট শেষ হলে, বা একটা বিষয় আবার পড়তে', 'after a unit, or to repeat one topic']],
    ['📋', '#/cheats', ['চিট শিট', 'Cheat sheets'], ['এক পাতায় এক গ্রামার', 'one grammar topic on one page'], ['দ্রুত মনে করতে চাইলে', 'to look something up quickly']],
    ['🧩', '#/rules', ['বাক্যের নিয়ম', 'Sentence rules'], ['বাক্যে কোন শব্দ কোথায় বসে', 'where each word goes in a sentence'], ['শব্দের জায়গা নিয়ে ভুল হলে', 'when you mix up the word order']],
    ['🔤', '#/verbs', ['ক্রিয়ারূপ টেবিল', 'Verb tables'], ['ক্রিয়ার সব রূপ', 'all forms of a verb'], ['লেখার সময় রূপ মনে না পড়লে', 'when you need a form while writing']],
    ['📓', '#/mistakes', ['ভুলের খাতা', 'Mistake notebook'], ['তোমার সব ভুল, নিয়মসহ', 'all your mistakes, with the rule'], ['Heute বললে, আর পরীক্ষার আগে', 'when Heute says so, and before an exam']],
    ['📈', '#/report', ['অগ্রগতি রিপোর্ট', 'Progress report'], ['লেভেল শেষে কতটুকু পারবে', 'what you can do after the level'], ['সপ্তাহে একবার', 'once a week']],
    ['ℹ️', '#/info', ['পরীক্ষার তথ্য', 'Exam info'], ['ফি, জায়গা, নিয়ম', 'fees, places, rules'], ['পরীক্ষা বুক করার আগে', 'before you book an exam']],
  ].map(([icon, href, name, what, when]) => ({ icon, href, name: Array.isArray(name) ? both(name) : name, what: both(what), when: both(when) })),
};
