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
  // A2
  note: [
    ['তিনটা পয়েন্টেরই উত্তর দিয়েছি, প্রতিটায় অন্তত এক বাক্য', 'All three points are answered, at least one sentence each'],
    ['শুরুতে সম্বোধন (Hallo …) আর শেষে নাম আছে', 'There is a greeting (Hallo …) and my name at the end'],
    ['সবখানে du, কোথাও Sie নয়', 'du throughout, no Sie'],
    ...LANGUAGE,
  ],
  request: [
    ['প্রতিটা পয়েন্টের উত্তর দিয়েছি, একটাও বাদ নেই', 'Every point is answered, none is missing'],
    ['Sehr geehrte … বা Liebe Frau …, আর শেষে Grüße লিখেছি', 'There is Sehr geehrte … or Liebe Frau … and a closing with Grüße'],
    ['সবখানে Sie, আর Sie, Ihnen, Ihr বড় হাতের অক্ষরে', 'Sie throughout, with capital Sie, Ihnen, Ihr'],
    ['প্রশ্ন বা অনুরোধ ভদ্রভাবে করেছি (könnten, möchte, bitte)', 'Questions and requests are polite (könnten, möchte, bitte)'],
    ...LANGUAGE,
  ],
  tell: [
    ['প্রতিটা প্রশ্নের উত্তর দিয়েছি', 'I answered every question'],
    ['আগের কথা Perfekt বা war/hatte দিয়ে বলেছি', 'I used the Perfekt or war/hatte for the past'],
    ['অন্তত ছয়টা বাক্য বলেছি', 'I said at least six sentences'],
    ['কী ভালো লাগে আর কী লাগে না, দুটোই বলেছি', 'I said what I like and what I do not like'],
    ...SPOKEN,
  ],
  // B2
  complaint: [
    ['অন্তত তিনটা পয়েন্ট লিখেছি', 'At least three of the points are there'],
    ['কী অর্ডার করেছি, কবে, আর কী ক্ষতি হয়েছে তা পরিষ্কার', 'It is clear what I ordered, when, and what is damaged'],
    ['একটা স্পষ্ট দাবি আর সময়সীমা দিয়েছি', 'There is a clear demand and a deadline'],
    ['ভাষা দৃঢ় কিন্তু ভদ্র, সবখানে Sie', 'The tone is firm but polite, with Sie throughout'],
    ...LANGUAGE,
  ],
  figures: [
    ['সংখ্যাগুলো ঠিকভাবে লিখেছি (von 28 % auf 62 % gestiegen)', 'The figures are right (von 28 % auf 62 % gestiegen)'],
    ['অন্তত দুইটা কারণ দিয়েছি', 'At least two reasons'],
    ['অন্তত দুইটা ফলাফল দিয়েছি', 'At least two consequences'],
    ['শেষে নিজের মত আছে', 'My own opinion comes at the end'],
    ...LANGUAGE,
  ],
  talk: [
    ['শুরু, মূল অংশ আর শেষ আছে', 'There is an opening, a main part and an ending'],
    ['কয়েকটা সম্ভাবনার কথা বলেছি', 'I described several possibilities'],
    ['একটার সুবিধা আর অসুবিধা ব্যাখ্যা করেছি', 'I explained advantages and disadvantages of one'],
    ['নিজের মূল্যায়ন কারণসহ বলেছি', 'I gave my own view with reasons'],
    ['প্রায় চার মিনিট বলেছি, কাগজ থেকে পড়িনি', 'I spoke for about four minutes without reading aloud'],
    ...SPOKEN,
  ],
  debate: [
    ['পক্ষে বা বিপক্ষে অন্তত দুইটা যুক্তি দিয়েছি', 'At least two arguments for or against'],
    ['পার্টনারের যুক্তির উত্তর দিয়েছি (Da haben Sie recht, aber …)', 'I reacted to my partner’s arguments (Da haben Sie recht, aber …)'],
    ['অন্তত একটা উদাহরণ দিয়েছি', 'At least one example'],
    ['শেষে সংক্ষেপে বলেছি একমত হলাম কি না', 'At the end I summed up whether we agreed'],
    ...SPOKEN,
  ],
};
