// Self-check lists for writing and speaking tasks. The app cannot correct free texts, so the
// learner compares with what the examiners of Goethe and telc look at. [Bengali, English]
const LANGUAGE = [
  ['প্রতিটা উপবাক্যে (weil, dass, wenn, obwohl) ক্রিয়া শেষে আছে', 'In every subordinate clause (weil, dass, wenn, obwohl) the verb is last'],
  ['প্রতিটা ক্রিয়া কর্তার সাথে মেলে (ich habe, er hat)', 'Every verb fits its subject (ich habe, er hat)'],
];
const SPOKEN = [
  ['থেমে গেলেও আবার শুরু করেছি, পুরো বাক্যে কথা বলেছি', 'I kept going after pauses and spoke in full sentences'],
  ['রেকর্ড শুনে প্রতিটা শব্দ পরিষ্কার বুঝতে পারছি', 'In the recording I can understand every word'],
];
const FORMAL = [
  ['কাজে যা যা চাওয়া হয়েছে সব লিখেছি', 'Everything the task asks for is there'],
  ['Sehr geehrte … আর Mit freundlichen Grüßen লিখেছি, সবখানে Sie', 'Sehr geehrte …, Mit freundlichen Grüßen, and Sie throughout'],
  ['ভদ্রভাবে দুঃখ প্রকাশ বা অনুরোধ করেছি', 'I apologised or asked politely'],
  ['কারণটা পরিষ্কার বলেছি', 'The reason is clear'],
];
export default {
  email: [
    ['তিনটা পয়েন্টের প্রতিটায় অন্তত দুই বাক্য আছে', 'At least two sentences on each of the three points'],
    ['সম্বোধন, শুরু, শেষ আর বিদায় আছে, সবখানে du', 'Greeting, opening, ending and closing, with du throughout'],
    ['বাক্যগুলো জোড়া লেগেছে (weil, außerdem, deshalb …)', 'The sentences are linked (weil, außerdem, deshalb …)'],
    ...LANGUAGE,
  ],
  opinion: [
    ['আমার মত স্পষ্ট: পক্ষে না বিপক্ষে', 'My opinion is clear: for or against'],
    ['অন্তত দুইটা কারণ বা উদাহরণ দিয়েছি', 'At least two reasons or examples'],
    ['দেওয়া মতামতটার উত্তর দিয়েছি', 'I reacted to the opinion in the task'],
    ['শেষে একটা উপসংহার আছে', 'There is a conclusion'],
    ...LANGUAGE,
  ],
  formal: [...FORMAL, ...LANGUAGE],
  telc: [
    ['চারটা পয়েন্টই লিখেছি (একটা বাদ গেলে নম্বর কমে)', 'All four points are there (a missing one costs points)'],
    ['পয়েন্টগুলোর ক্রম মানানসই, একটার সাথে আরেকটা জোড়া', 'The points come in a sensible order and are linked'],
    ['তারিখ, সম্বোধন, শুরুর বাক্য আর শেষ আছে', 'Date, greeting, opening sentence and closing'],
    ['du বা Sie যেটা মানায়, সবখানে সেটাই', 'du or Sie, whichever fits, all the way through'],
    ...LANGUAGE,
  ],
  plan: [
    ['প্রতিটা পয়েন্ট নিয়ে কথা বলেছি', 'I talked about every point'],
    ['অন্তত দুইটা প্রস্তাব দিয়েছি (Wie wäre es, wenn …?)', 'At least two suggestions (Wie wäre es, wenn …?)'],
    ['পার্টনারের কথায় সাড়া দিয়েছি, শুধু নিজে বলিনি', 'I reacted to my partner instead of only talking'],
    ['শেষে একটা সিদ্ধান্ত হয়েছে', 'We reached a decision'],
    ...SPOKEN,
  ],
  present: [
    ['পাঁচটা অংশই বলেছি', 'I covered all five parts'],
    ['অংশ বদলের সময় জোড়া দিয়েছি (Jetzt komme ich zu …)', 'I linked the parts (Jetzt komme ich zu …)'],
    ['নিজের দেশের একটা উদাহরণ দিয়েছি', 'I gave an example from my country'],
    ['সুবিধা, অসুবিধা আর নিজের মত বলেছি', 'Advantages, disadvantages and my opinion'],
    ['কাগজ থেকে পড়িনি, নিজে বলেছি', 'I spoke freely and did not read aloud'],
    ...SPOKEN,
  ],
  discuss: [
    ['প্রেজেন্টেশন নিয়ে ভালো কিছু বলেছি, কারণসহ', 'I said what I liked, with a reason'],
    ['একটা পুরো প্রশ্ন করেছি', 'I asked a full question'],
    ['প্রশ্নের উত্তর এক বাক্যের বেশি ছিল', 'My answer was longer than one sentence'],
    ...SPOKEN,
  ],
  contact: [
    ['সব বিষয় নিয়ে কিছু বলেছি', 'I said something about every point'],
    ['শুধু উত্তর নয়, নিজেও প্রশ্ন করেছি', 'I also asked questions myself'],
    ['এক শব্দের বদলে পুরো বাক্যে উত্তর দিয়েছি', 'I answered in sentences, not single words'],
    ...SPOKEN,
  ],
  topic: [
    ['লেখাটার মূল কথা নিজের ভাষায় বলেছি', 'I gave the main points in my own words'],
    ['নিজের মত আর একটা অভিজ্ঞতা বলেছি', 'I gave my opinion and one experience'],
    ['পার্টনারকে প্রশ্ন করেছি', 'I asked my partner a question'],
    ...SPOKEN,
  ],
};
