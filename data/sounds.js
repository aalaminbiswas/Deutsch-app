// The pronunciation game (#/sounds): words that differ in one sound only. Lesson: js/screens/sounds.js, rules: js/sounds.js.
// Group: { id, de, title, how, pairs }   how = how the mouth makes the sound; pairs = [[word, Bengali, English], [word, Bengali, English]]
// Every word is recorded by all four voices (scripts/audio/texts.mjs), because one ear has to understand many people.
const both = ([bn, en]) => ({ bn, en });
const group = (id, de, title, how, pairs) => ({ id, de, title: both(title), how: both(how), pairs });

export const VOICES = ['lena', 'tom', 'mia', 'jonas'];

export default [
  group('ue', 'u · ü', ['Mutter নাকি Mütter?', 'Mutter or Mütter?'],
    ['**u** হলো বাংলা "উ"। **ü** বলতে মুখে "ই" বলো, তারপর জিভ না নাড়িয়ে ঠোঁট দুটো "উ" এর মতো গোল করো।', '**u** is like "oo" in food. For **ü** say "ee", keep your tongue still and round your lips as for "oo".'], [
      [['Mutter', 'মা', 'mother'], ['Mütter', 'মায়েরা', 'mothers']], [['Bruder', 'ভাই', 'brother'], ['Brüder', 'ভাইয়েরা', 'brothers']],
      [['Kuchen', 'কেক', 'cake'], ['Küchen', 'রান্নাঘরগুলো', 'kitchens']], [['fuhr', 'গিয়েছিল', 'went, drove'], ['für', 'জন্য', 'for']],
      [['musste', 'করতে হয়েছিল', 'had to'], ['müsste', 'করা উচিত ছিল', 'would have to']], [['durfte', 'অনুমতি ছিল', 'was allowed to'], ['dürfte', 'করতে পারি কি (ভদ্র)', 'might, may (polite)']],
      [['wurde', 'হয়েছিল', 'became'], ['würde', 'করতাম', 'would']], [['drucken', 'ছাপানো', 'to print'], ['drücken', 'চাপ দেওয়া', 'to press']],
    ]),
  group('oe', 'o · ö', ['schon নাকি schön?', 'schon or schön?'],
    ['**o** হলো বাংলা "ও"। **ö** বলতে মুখে "এ" বলো, তারপর জিভ না নাড়িয়ে ঠোঁট দুটো "ও" এর মতো গোল করো।', '**o** is like "o" in more. For **ö** say "e" as in bed, keep your tongue still and round your lips as for "o".'], [
      [['schon', 'এরই মধ্যে', 'already'], ['schön', 'সুন্দর', 'beautiful']], [['konnte', 'পেরেছিল', 'was able to'], ['könnte', 'পারত', 'could']],
      [['Tochter', 'মেয়ে (সন্তান)', 'daughter'], ['Töchter', 'মেয়েরা (সন্তান)', 'daughters']], [['Boden', 'মেঝে', 'floor'], ['Böden', 'মেঝেগুলো', 'floors']],
      [['Vogel', 'পাখি', 'bird'], ['Vögel', 'পাখিরা', 'birds']], [['große', 'বড়', 'big'], ['Größe', 'মাপ', 'size']],
      [['Ofen', 'চুলা, ওভেন', 'oven'], ['Öfen', 'ওভেনগুলো', 'ovens']], [['hohe', 'উঁচু', 'high'], ['Höhe', 'উচ্চতা', 'height']],
    ]),
  group('ie-ue', 'i · ü, e · ö', ['Tier নাকি Tür?', 'Tier or Tür?'],
    ['জিভ একই জায়গায় থাকে, বদলায় শুধু ঠোঁট। **i** আর **e** তে ঠোঁট ছড়ানো, যেন হাসছো। **ü** আর **ö** তে ঠোঁট গোল।', 'The tongue stays where it is, only the lips change. For **i** and **e** they are wide, as in a smile. For **ü** and **ö** they are round.'], [
      [['vier', 'চার', 'four'], ['für', 'জন্য', 'for']], [['Tier', 'প্রাণী', 'animal'], ['Tür', 'দরজা', 'door']],
      [['liegen', 'শুয়ে থাকা', 'to lie (in bed)'], ['lügen', 'মিথ্যা বলা', 'to tell a lie']], [['Kissen', 'বালিশ', 'pillow'], ['küssen', 'চুমু দেওয়া', 'to kiss']],
      [['spielen', 'খেলা', 'to play'], ['spülen', 'থালাবাসন ধোয়া', 'to wash up']], [['Kiste', 'বাক্স', 'box'], ['Küste', 'সমুদ্রের তীর', 'coast']],
      [['kennen', 'চেনা', 'to know (somebody)'], ['können', 'পারা', 'can']], [['lesen', 'পড়া', 'to read'], ['lösen', 'সমাধান করা', 'to solve']],
    ]),
  group('lang', 'lang · kurz', ['Staat নাকি Stadt?', 'Staat or Stadt?'],
    ['লম্বা স্বর টেনে বলো, ছোটটা চট করে কেটে দাও। বানান দেখে বোঝা যায়: **aa, ee, ie, ah** লম্বা, আর দুইটা ব্যঞ্জনের আগে (**tt, ff, ll**) ছোট।', 'Hold the long vowel, cut the short one off. The spelling tells you: **aa, ee, ie, ah** are long, and before two consonants (**tt, ff, ll**) the vowel is short.'], [
      [['Staat', 'রাষ্ট্র', 'state'], ['Stadt', 'শহর', 'city']], [['Beet', 'ফুলের বা সবজির ক্ষেত', 'flower bed'], ['Bett', 'বিছানা', 'bed']],
      [['Ofen', 'চুলা, ওভেন', 'oven'], ['offen', 'খোলা', 'open']], [['Miete', 'ভাড়া', 'rent'], ['Mitte', 'মাঝখান', 'middle']],
      [['bieten', 'প্রস্তাব দেওয়া', 'to offer'], ['bitten', 'অনুরোধ করা', 'to ask for']], [['Höhle', 'গুহা', 'cave'], ['Hölle', 'নরক', 'hell']],
      [['fühlen', 'অনুভব করা', 'to feel'], ['füllen', 'ভরা', 'to fill']], [['beten', 'প্রার্থনা করা', 'to pray'], ['Betten', 'বিছানাগুলো', 'beds']],
    ]),
  group('ch', 'ch · sch · k', ['Kirche নাকি Kirsche?', 'Kirche or Kirsche?'],
    ['**ch** দুই রকম। **a, o, u** এর পরে গলার ভেতর থেকে, "খ" এর মতো কিন্তু বাতাস আটকায় না। **e, i** এর পরে নরম, যেন হাসিমুখে ফিসফিস করে "হ্য" বলছো। **sch** হলো "শ", **k** আর **ck** হলো "ক"।', 'There are two **ch**. After **a, o, u** it comes from the throat, as in Scottish loch. After **e, i** it is soft, like the h in huge. **sch** is "sh", **k** and **ck** are "k".'], [
      [['Kirche', 'গির্জা', 'church'], ['Kirsche', 'চেরি ফল', 'cherry']], [['Löcher', 'গর্তগুলো', 'holes'], ['Löscher', 'আগুন নেভানোর যন্ত্র', 'extinguisher']],
      [['Fichte', 'এক রকম পাইন গাছ', 'spruce tree'], ['fischte', 'মাছ ধরেছিল', 'was fishing']], [['dich', 'তোমাকে', 'you'], ['dick', 'মোটা', 'fat, thick']],
      [['Nacht', 'রাত', 'night'], ['nackt', 'কাপড় ছাড়া', 'naked']], [['lachen', 'হাসা', 'to laugh'], ['Laken', 'বিছানার চাদর', 'bed sheet']],
      [['acht', 'আট', 'eight'], ['Akt', 'কাজ, নাটকের অঙ্ক', 'act']], [['doch', 'তবু, আছে তো', 'yet, yes (after a "no")'], ['Dock', 'জাহাজ সারানোর জায়গা', 'dock']],
    ]),
  group('w', 'w · f · b', ['wir নাকি vier?', 'wir or vier?'],
    ['**w** বলতে ওপরের দাঁত নিচের ঠোঁটে রাখো আর গলা কাঁপাও, ইংরেজি v এর মতো। **f** আর বেশিরভাগ **v** তে গলা কাঁপে না। **b** তে দুই ঠোঁট বন্ধ হয়।', 'German **w** sounds like English v: teeth on the lower lip, with voice. **f** and most **v** are said without voice. For **b** both lips close.'], [
      [['wir', 'আমরা', 'we'], ['vier', 'চার', 'four']], [['Welt', 'পৃথিবী', 'world'], ['Feld', 'মাঠ', 'field']],
      [['Wort', 'শব্দ', 'word'], ['fort', 'চলে গেছে', 'away, gone']], [['Wand', 'দেয়াল', 'wall'], ['fand', 'খুঁজে পেয়েছিল', 'found']],
      [['Wein', 'ওয়াইন', 'wine'], ['Bein', 'পা', 'leg']], [['wir', 'আমরা', 'we'], ['Bier', 'বিয়ার', 'beer']],
      [['Wald', 'বন', 'forest'], ['bald', 'শিগগির', 'soon']], [['Wecker', 'অ্যালার্ম ঘড়ি', 'alarm clock'], ['Bäcker', 'রুটির দোকানদার', 'baker']],
    ]),
  group('z', 'z · s', ['Zeit নাকি seit?', 'Zeit or seit?'],
    ['**z** মানে "ট" আর "স" একসাথে, খুব জোরে: "ৎস"। শব্দের শুরুতে **s** এ গলা কাঁপে, ইংরেজি zoo এর z এর মতো।', '**z** is "ts" as in cats, also at the start of a word. **s** at the start of a word has voice, like the z in English zoo.'], [
      [['Zeit', 'সময়', 'time'], ['seit', 'থেকে (সময়)', 'since']], [['Zoo', 'চিড়িয়াখানা', 'zoo'], ['so', 'এমন, এত', 'so']],
      [['Zoll', 'শুল্ক বিভাগ', 'customs'], ['soll', 'করা উচিত', 'should']], [['Zahl', 'সংখ্যা', 'number'], ['Saal', 'বড় হল', 'hall']],
      [['heizen', 'ঘর গরম করা', 'to heat'], ['heißen', 'নাম হওয়া', 'to be called']], [['ganz', 'পুরো', 'whole, quite'], ['Gans', 'রাজহাঁস', 'goose']],
      [['kurz', 'ছোট, অল্প সময়', 'short'], ['Kurs', 'কোর্স', 'course']], [['Katze', 'বিড়াল', 'cat'], ['Kasse', 'ক্যাশ কাউন্টার', 'checkout']],
    ]),
  group('ss', 's · ß, ss', ['reisen নাকি reißen?', 'reisen or reißen?'],
    ['দুই স্বরের মাঝে একটা **s**: গলা কাঁপে, মৌমাছির মতো "জ়জ়জ়"। **ß** আর **ss**: গলা কাঁপে না, সাপের মতো "সসস"। গলায় আঙুল রেখে দেখো।', 'One **s** between two vowels has voice: "zzz" like a bee. **ß** and **ss** have none: "sss" like a snake. Put a finger on your throat to feel it.'], [
      [['reisen', 'ভ্রমণ করা', 'to travel'], ['reißen', 'ছেঁড়া', 'to tear']], [['weise', 'জ্ঞানী', 'wise'], ['weiße', 'সাদা', 'white']],
      [['Nase', 'নাক', 'nose'], ['nasse', 'ভেজা', 'wet']], [['Hasen', 'খরগোশগুলো', 'hares'], ['hassen', 'ঘৃণা করা', 'to hate']],
      [['Wiesen', 'ঘাসের মাঠগুলো', 'meadows'], ['wissen', 'জানা', 'to know']], [['Rasen', 'বাগানের ঘাস', 'lawn'], ['Rassen', 'জাতগুলো (কুকুর, বিড়াল)', 'breeds']],
    ]),
  group('ei', 'ei · ie', ['Wein নাকি Wien?', 'Wein or Wien?'],
    ['**ei** বলতে হয় "আই"। **ie** বলতে হয় লম্বা "ঈ"। সহজ উপায়: ইংরেজিতে **দ্বিতীয়** অক্ষরটার যে নাম, সেটাই বলো।', '**ei** sounds like "eye", **ie** like a long "ee". A trick: say the English name of the **second** letter.'], [
      [['Wein', 'ওয়াইন', 'wine'], ['Wien', 'ভিয়েনা শহর', 'Vienna']], [['Reise', 'ভ্রমণ', 'journey'], ['Riese', 'দৈত্য', 'giant']],
      [['schreiben', 'লেখা', 'to write'], ['schrieben', 'লিখেছিল', 'wrote']], [['bleiben', 'থাকা', 'to stay'], ['blieben', 'থেকেছিল', 'stayed']],
      [['heißen', 'নাম হওয়া', 'to be called'], ['hießen', 'নাম ছিল', 'were called']], [['Leid', 'কষ্ট', 'sorrow'], ['Lied', 'গান', 'song']],
      [['zeigen', 'দেখানো', 'to show'], ['Ziegen', 'ছাগলগুলো', 'goats']], [['meine', 'আমার', 'my'], ['Miene', 'মুখের ভাব', 'facial expression']],
    ]),
  group('er', '-e · -er', ['eine নাকি einer?', 'eine or einer?'],
    ['শেষের **-e** খুব হালকা "এ"। শেষের **-er** এ র শোনা যায় না, শুধু ছোট একটা "আ"। ছোট পার্থক্য, কিন্তু গ্রামার বদলে যায়: ein**e** Frau, mit ein**er** Frau।', 'The **-e** at the end is a very weak "uh". In **-er** you hear no r, only a short "ah". A small difference, but it changes the grammar: ein**e** Frau, mit ein**er** Frau.'], [
      [['eine', 'একটা (die)', 'a (die)'], ['einer', 'একটা (Dativ)', 'a (Dativ)']], [['jede', 'প্রতিটা (die)', 'every (die)'], ['jeder', 'প্রতিটা (der)', 'every (der)']],
      [['diese', 'এই (die)', 'this (die)'], ['dieser', 'এই (der)', 'this (der)']], [['meine', 'আমার (die)', 'my (die)'], ['meiner', 'আমার (Dativ)', 'my (Dativ)']],
      [['gute', 'ভালো (die)', 'good (die)'], ['guter', 'ভালো (der)', 'good (der)']], [['bitte', 'প্লিজ', 'please'], ['bitter', 'তেতো', 'bitter']],
      [['Liebe', 'ভালোবাসা', 'love'], ['lieber', 'বরং', 'rather']], [['Lehre', 'হাতে কলমে কাজ শেখা', 'apprenticeship'], ['Lehrer', 'শিক্ষক', 'teacher']],
    ]),
];
