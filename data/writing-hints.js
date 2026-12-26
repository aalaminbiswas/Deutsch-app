// Texts for checking an own text step by step (js/screens/write-check.js). All texts are [Bengali, English].
const both = ([bn, en]) => ({ bn, en });
const all = (list) => Object.fromEntries(Object.entries(list).map(([k, v]) => [k, both(v)]));

// What a finding of js/german-checks.js means. The answer is not given away; {fix} is only used in ANSWERS.
export const NOTES = all({
  verb_last: ['weil, dass, wenn এর পরে ক্রিয়াটা কোথায় থাকার কথা?', 'Where does the verb go after weil, dass, wenn?'],
  after_clause: ['শুরুতে ছোট বাক্যটা শেষ হলে কমার ঠিক পরে কী আসে: কর্তা, নাকি ক্রিয়া?', 'After an opening clause, what comes right after the comma: subject or verb?'],
  verb_second: ['বাক্য অন্য শব্দ দিয়ে শুরু হয়েছে। তাহলে ২ নম্বর জায়গায় কে বসবে?', 'The sentence starts with something else. What has to be in position 2?'],
  indirect: ['প্রশ্নটা এখন আরেক বাক্যের ভেতরে। ক্রিয়া কোথায় যাবে?', 'The question is now part of another sentence. Where does the verb go?'],
  second_part: ['ক্রিয়ার দুইটা টুকরা আছে। দ্বিতীয় টুকরা কোথায় থাকে?', 'The verb has two parts. Where does the second part go?'],
  verb_form: ['কর্তার সাথে ক্রিয়ার রূপ মিলছে তো?', 'Does the verb form fit its subject?'],
  dative: ['এই preposition এর পরে সবসময় Dativ। article কী হবে?', 'This preposition always takes the dative. What is the article?'],
  accusative: ['এই preposition এর পরে সবসময় Akkusativ। article কী হবে?', 'This preposition always takes the accusative. What is the article?'],
  object: ['কী আছে, কী কিনেছ, কী চাও: সেটা Akkusativ। article কি বদলাবে?', 'What you have, buy or want is in the accusative. Does the article change?'],
  gender: ['শব্দটা der, die নাকি das? শব্দের আগের অংশটা কি মেলে?', 'Is the noun der, die or das? Does the word before it fit?'],
  n_noun: ['এই শব্দটার শেষে কিছু একটা যোগ হয়। কী?', 'This noun gets an ending here. Which one?'],
  sentence_start: ['বাক্যের প্রথম অক্ষর দেখো।', 'Look at the first letter of the sentence.'],
  after_greeting: ['সম্বোধনের পরে কমা, তারপর নতুন লাইন কোন হাতের অক্ষরে শুরু হয়?', 'After the greeting and its comma: does the next line start with a small or a capital letter?'],
  small_ich: ['ich বাক্যের মাঝখানে কেমন করে লেখে?', 'How is ich written in the middle of a sentence?'],
  noun_capital: ['এটা একটা নামপদ (Nomen)। প্রথম অক্ষর?', 'This is a noun. What about its first letter?'],
  typo: ['অ্যাপ শব্দটা চেনে না। বানানটা ঠিক আছে?', 'The app does not know this word. Is it spelled right?'],
  use_sie: ['এটা অফিসিয়াল লেখা। এখানে du মানায়?', 'This is a formal text. Does du fit here?'],
  use_du: ['বন্ধু বা পরিচিত কাউকে লিখছ। এখানে Sie মানায়?', 'You are writing to a friend. Does Sie fit here?'],
});
// Shown after a try that did not help.
export const ANSWERS = all({
  verb_last: ['ক্রিয়াটা একদম শেষে নাও: weil ich keine Zeit **habe**.', 'Move the verb to the very end: weil ich keine Zeit **habe**.'],
  after_clause: ['কমার পরে আগে ক্রিয়া, তারপর কর্তা: Wenn ich Zeit habe, **komme ich**.', 'After the comma the verb comes first: Wenn ich Zeit habe, **komme ich**.'],
  verb_second: ['আগে ক্রিয়া, তারপর কর্তা: Heute **gehe ich** ins Kino.', 'Verb first, then the subject: Heute **gehe ich** ins Kino.'],
  indirect: ['ক্রিয়া শেষে যায়: Ich weiß nicht, wo der Bahnhof **ist**.', 'The verb goes last: Ich weiß nicht, wo der Bahnhof **ist**.'],
  second_part: ['দ্বিতীয় টুকরা একদম শেষে: Ich habe ein Auto **gekauft**.', 'The second part goes last: Ich habe ein Auto **gekauft**.'],
  verb_form: ['সম্ভবত: **{fix}**', 'Probably: **{fix}**'],
  dative: ['Dativ: dem (der, das), der (die), einem, einer।', 'Dative: dem (der, das), der (die), einem, einer.'],
  accusative: ['Akkusativ: den (der), die, das, einen, eine, ein।', 'Accusative: den (der), die, das, einen, eine, ein.'],
  object: ['Akkusativ এ der হয় den, ein হয় einen: **{fix}**', 'In the accusative der becomes den and ein becomes einen: **{fix}**'],
  gender: ['শব্দটা **{fix}**।', 'It is **{fix}**.'],
  n_noun: ['ঠিক রূপ: **{fix}**', 'The form is **{fix}**'],
  sentence_start: ['বড় হাতের অক্ষরে: **{fix}**', 'With a capital letter: **{fix}**'],
  after_greeting: ['কমার পরে ছোট হাতের অক্ষর: **{fix}**', 'Small letter after the comma: **{fix}**'],
  small_ich: ['ছোট হাতের অক্ষরে: **{fix}**', 'With a small letter: **{fix}**'],
  noun_capital: ['বড় হাতের অক্ষরে: **{fix}**', 'With a capital letter: **{fix}**'],
  typo: ['হয়তো বোঝাতে চেয়েছ: **{fix}**?', 'Did you mean **{fix}**?'],
  use_sie: ['du, dir, dein এর বদলে Sie, Ihnen, Ihr।', 'Sie, Ihnen, Ihr instead of du, dir, dein.'],
  use_du: ['Sie, Ihnen, Ihr এর বদলে du, dir, dein।', 'du, dir, dein instead of Sie, Ihnen, Ihr.'],
});

// The steps: title and what to look for with one's own eyes, because the app does not find everything.
export const STEPS = Object.fromEntries(Object.entries({
  points: ['pin', ['সব পয়েন্ট আছে?', 'Is every point there?'], ['যে বাক্যে এই পয়েন্টের উত্তর দিয়েছ, সেটায় চাপ দাও।', 'Tap the sentence that answers this point.']],
  tone: ['chat', ['শুরু, শেষ, du বা Sie', 'Opening, ending, du or Sie'], ['সবখানে কি একই রকম, শুধু du বা শুধু Sie?', 'Is it the same everywhere, only du or only Sie?']],
  verb: ['puzzle', ['ক্রিয়া ঠিক জায়গায়?', 'Is the verb in its place?'], ['রঙিন শব্দের পরে শুরু হওয়া অংশে ক্রিয়া কি একদম শেষে?', 'In the part after each marked word, is the verb at the very end?']],
  form: ['loop', ['ক্রিয়া কর্তার সাথে মেলে?', 'Does the verb fit its subject?'], ['প্রতিটা রঙিন শব্দের ক্রিয়াটা খুঁজে বের করো। রূপ ঠিক আছে?', 'Find the verb of each marked word. Is its form right?']],
  article: ['grammar', ['der, die, das আর শেষের অক্ষর', 'der, die, das and endings'], ['রঙিন অংশগুলো পড়ো: Nominativ, Akkusativ নাকি Dativ?', 'Read the marked parts: nominative, accusative or dative?']],
  spell: ['words', ['বানান আর বড় হাতের অক্ষর', 'Spelling and capital letters'], ['সব নামপদ কি বড় হাতের অক্ষরে শুরু?', 'Do all nouns start with a capital letter?']],
  flow: ['path', ['বাক্যগুলো জোড়া লাগাও', 'Link your sentences'], ['ছোট ছোট আলাদা বাক্য থাকলে দুইটা জুড়ে দাও: weil, deshalb, außerdem, obwohl।', 'Join two short sentences: weil, deshalb, außerdem, obwohl.']],
}).map(([id, [icon, title, look]]) => [id, { icon, title: both(title), look: both(look) }]));

// Points to look for when the task has no list of its own: [German, Bengali, English].
export const POINTS = {
  opinion: [['Meine Meinung', 'আমার মত', 'My opinion'], ['Ein Grund oder Beispiel', 'একটা কারণ বা উদাহরণ', 'A reason or example'], ['Noch ein Grund', 'আরেকটা কারণ', 'Another reason'], ['Mein Schluss', 'শেষ কথা', 'My conclusion']],
  formal: [['Entschuldigung', 'দুঃখ প্রকাশ', 'An apology'], ['Grund', 'কারণ', 'The reason']],
  figures: [['Entwicklung', 'কী বদলেছে, সংখ্যাসহ', 'What has changed, with figures'], ['Gründe', 'কারণ', 'Reasons'], ['Folgen', 'ফলাফল', 'Consequences'], ['Meine Meinung', 'আমার মত', 'My opinion']],
};
