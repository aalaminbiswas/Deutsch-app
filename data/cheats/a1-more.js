// More A1 cheat sheets: the small basics of every day. Format: index.js; their cards are in data/steps/a1-mehr.js.
const T = (bn, en) => ({ bn, en });
const q = (text, options, answer, bn, en) => ({ q: text, options, answer, explain: { bn, en } });

export default [
  {
    id: 'a1-ja-nein', lvl: 'a1', group: 'satz', de: 'Ja/Nein-Fragen', forms: 'ja · nein · doch', title: T('হ্যাঁ বা না দিয়ে উত্তর', 'Questions answered with yes or no'),
    tables: [
      { title: T('ক্রিয়া চলে আসে সবার আগে', 'The verb moves to the front'), heads: ['Satz|সাধারণ বাক্য|statement', 'Frage|প্রশ্ন|question'], c: ['', 'verb'], rows: [
        ['', 'Du kommst heute.|তুমি আজ আসছো।|You are coming today.', 'Kommst du heute?|তুমি কি আজ আসছো?|Are you coming today?'],
        ['', 'Sie sprechen Englisch.|আপনি ইংরেজি বলেন।|You speak English.', 'Sprechen Sie Englisch?|আপনি কি ইংরেজি বলেন?|Do you speak English?'],
        ['', 'Er ist zu Hause.|সে বাসায় আছে।|He is at home.', 'Ist er zu Hause?|সে কি বাসায় আছে?|Is he at home?'],
        ['', 'Du kannst schwimmen.|তুমি সাঁতার পারো।|You can swim.', 'Kannst du schwimmen?|তুমি কি সাঁতার পারো?|Can you swim?'],
      ] },
      { title: T('কোন প্রশ্নে কোন উত্তর', 'Which answer to which question'), heads: ['Frage|প্রশ্ন|question', 'stimmt|কথাটা সত্যি|it is true', 'stimmt nicht|কথাটা সত্যি না|it is not true'], c: ['', 'verb', 'verb'], rows: [
        ['', 'Hast du Zeit?|তোমার কি সময় আছে?|Do you have time?', 'Ja.|হ্যাঁ, আছে।|Yes, I do.', 'Nein.|না, নেই।|No, I don’t.'],
        ['', 'Hast du keine Zeit?|তোমার কি সময় নেই?|Don’t you have time?', 'Nein.|না, নেই।|No, I don’t.', 'Doch!|আছে তো!|Yes, I do!'],
      ] },
    ],
    diff: T('**ja** আর **doch** দুটোই "হ্যাঁ"। সাধারণ প্রশ্নে **ja**। প্রশ্নের ভেতরেই "না" (nicht, kein) থাকলে **doch**।', 'Both **ja** and **doch** mean yes. After a normal question: **ja**. If the question has nicht or kein in it: **doch**.'),
    examples: [['[verb|Hast] du Hunger? Ja, ein bisschen.', 'তোমার কি ক্ষুধা পেয়েছে? হ্যাঁ, একটু।', 'Are you hungry? Yes, a little.'], ['[verb|Wohnen] Sie in Koblenz? Nein, in Bonn.', 'আপনি কি কোবলেঞ্জে থাকেন? না, বনে।', 'Do you live in Koblenz? No, in Bonn.'], ['Kommst du nicht mit? [verb|Doch], ich komme!', 'তুমি কি আসছো না? আসছি তো!', 'Aren’t you coming? Yes, I am!']],
    tip: T('প্রশ্নে "না" শুনলে, আর তুমি বলতে চাও "আরে হ্যাঁ!", তাহলেই **doch**।', 'You hear a "not" in the question and want to say "but yes!": that is **doch**.'),
    quiz: [
      q('___ du aus Dhaka?', ['Kommst', 'Du kommst', 'Wo kommst'], 0, 'হ্যাঁ-না প্রশ্নে ক্রিয়া সবার আগে।', 'In a yes/no question the verb comes first.'),
      q('Hast du kein Auto? – ___, ich habe eins.', ['Ja', 'Doch', 'Nein'], 1, 'প্রশ্নে kein আছে, আর উত্তরটা হ্যাঁ: doch।', 'The question has kein and the answer is yes: doch.'),
      q('Sind Sie müde? – ___, sehr.', ['Doch', 'Nein', 'Ja'], 2, 'প্রশ্নে কোনো "না" নেই: ja।', 'There is no "not" in the question: ja.'),
      q('Trinkst du keinen Kaffee? – ___, nur Tee.', ['Nein', 'Doch', 'Ja'], 0, 'কথাটা ঠিক, কফি খায় না: nein।', 'That is right, no coffee: nein.'),
      q('___ er Deutsch sprechen?', ['Er kann', 'Kann', 'Können'], 1, 'er → kann, আর ক্রিয়া সবার আগে।', 'er → kann, and the verb comes first.'),
    ],
    more: { rules: [] }, find: /(?<=^|\s)Doch(?=[,!])/,
  },
  {
    id: 'a1-es-gibt', lvl: 'a1', group: 'satz', de: 'es gibt und man', forms: 'es gibt · man', title: T('"আছে" আর "মানুষ সাধারণত" বলা', 'Saying "there is" and "people do"'),
    tables: [
      { title: T('es gibt + Akkusativ', 'es gibt + Akkusativ'), by: 'row', c: ['akk', 'akk', 'akk', 'akk'], heads: ['ja|আছে|there is', 'nein|নেই|there is no'], rows: [
        ['der|der|der', 'Es gibt einen Park.|একটা পার্ক আছে।|There is a park.', 'Es gibt keinen Park.|কোনো পার্ক নেই।|There is no park.'],
        ['die|die|die', 'Es gibt eine Bank.|একটা ব্যাংক আছে।|There is a bank.', 'Es gibt keine Bank.|কোনো ব্যাংক নেই।|There is no bank.'],
        ['das|das|das', 'Es gibt ein Café.|একটা ক্যাফে আছে।|There is a café.', 'Es gibt kein Café.|কোনো ক্যাফে নেই।|There is no café.'],
        ['Plural|বহুবচন|plural', 'Es gibt viele Läden.|অনেক দোকান আছে।|There are many shops.', 'Es gibt keine Läden.|কোনো দোকান নেই।|There are no shops.'],
      ] },
      { title: T('man + ক্রিয়া er এর মতো', 'man + verb as with er'), heads: ['Beispiel|উদাহরণ|example'], c: ['verb'], rows: [
        ['allgemein|সবাই যা করে|what people do', 'Hier spricht man Deutsch.|এখানে জার্মান বলা হয়।|People speak German here.'], ['Erlaubnis|অনুমতি|permission', 'Hier darf man parken.|এখানে গাড়ি রাখা যায়।|You may park here.'],
        ['Verbot|নিষেধ|not allowed', 'Hier darf man nicht rauchen.|এখানে ধূমপান করা যায় না।|You must not smoke here.'], ['Frage|প্রশ্ন|question', 'Wie schreibt man das?|এটা কীভাবে লেখে?|How do you spell that?'],
      ] },
    ],
    diff: T('**es gibt** = কোথাও আদৌ আছে কি না: Es gibt hier eine Bank। চেনা জিনিসটা **কোথায়**, সেটা বললে **sein**: Die Bank **ist** dort।', '**es gibt** = it exists here at all: Es gibt hier eine Bank. To say **where** a known thing is, use **sein**: Die Bank **ist** dort.'),
    examples: [['Gibt es hier [akk|einen Supermarkt]?', 'এখানে কি কোনো সুপারমার্কেট আছে?', 'Is there a supermarket here?'], ['Heute gibt es [akk|Suppe].', 'আজ স্যুপ আছে।', 'There is soup today.'], ['Wie sagt [nom|man] das auf Deutsch?', 'এটা জার্মানে কীভাবে বলে?', 'How do you say that in German?']],
    tip: T('**es gibt** কখনো বদলায় না, একটা হোক বা একশটা। **man** এক n দিয়ে, ছোট হাতের: der Mann না।', '**es gibt** never changes, whether it is one thing or a hundred. **man** has one n and a small m: it is not der Mann.'),
    quiz: [
      q('Es gibt hier ___ Bahnhof.', ['ein', 'einen', 'einem'], 1, 'es gibt + Akkusativ, der Bahnhof: einen।', 'es gibt + Akkusativ, der Bahnhof: einen.'),
      q('___ es hier viele Restaurants?', ['Gibt', 'Geben', 'Sind'], 0, 'বহুবচনেও es gibt: gibt বদলায় না।', 'es gibt also with the plural: gibt never changes.'),
      q('Hier ___ man nicht telefonieren.', ['dürfen', 'darfst', 'darf'], 2, 'man এর সাথে er এর রূপ: darf।', 'man takes the er form: darf.'),
      q('Wie schreibt ___ das?', ['Mann', 'man', 'es'], 1, 'সাধারণভাবে সবাই: man, ছোট হাতের, এক n।', 'People in general: man, small letter, one n.'),
      q('Wo ist die Post? – Die Post ___ dort.', ['gibt es', 'es gibt', 'ist'], 2, 'চেনা জিনিস কোথায়: sein।', 'Where a known thing is: sein.'),
    ],
    more: { rules: ['akk'] }, find: /(?<=^|\s)([Ee]s gibt|[Gg]ibt es)(?=[\s.,!?])/,
  },
  {
    id: 'a1-gern-lieber', lvl: 'a1', group: 'satz', de: 'gern, lieber, am liebsten', forms: 'gern · lieber · am liebsten', title: T('কী করতে ভালো লাগে, আর কোনটা বেশি', 'What you like doing, and what you prefer'),
    tables: [
      { title: T('তিন ধাপ', 'Three steps'), heads: ['Wort|শব্দ|word', 'Beispiel|উদাহরণ|example'], c: ['verb', ''], rows: [
        ['', 'gern|ভালো লাগে|like', 'Ich trinke gern Tee.|আমার চা খেতে ভালো লাগে।|I like drinking tea.'], ['', 'lieber|আরও বেশি ভালো লাগে|prefer', 'Ich trinke lieber Kaffee.|আমার কফি বেশি ভালো লাগে।|I prefer coffee.'],
        ['', 'am liebsten|সবচেয়ে ভালো লাগে|like best', 'Ich trinke am liebsten Wasser.|আমার পানি সবচেয়ে ভালো লাগে।|I like water best.'], ['', 'nicht gern|ভালো লাগে না|do not like', 'Ich trinke nicht gern Bier.|আমার বিয়ার খেতে ভালো লাগে না।|I do not like beer.'],
      ] },
      { title: T('gern, mögen নাকি möchte?', 'gern, mögen or möchte?'), heads: ['Beispiel|উদাহরণ|example'], c: [''], rows: [
        ['gern + Verb|কাজ করতে ভালো লাগে|like doing', 'Ich koche gern.|আমার রান্না করতে ভালো লাগে।|I like cooking.'], ['mag + Nomen|জিনিস বা মানুষ পছন্দ|like a thing or person', 'Ich mag Fisch.|আমার মাছ পছন্দ।|I like fish.'],
        ['möchte|এখন চাই|want now', 'Ich möchte Fisch, bitte.|আমি মাছ চাই, প্লিজ।|I would like fish, please.'],
      ] },
    ],
    diff: T('**gern** একা থাকে না, সাথে একটা **কাজ** লাগে: Ich **spiele** gern। শুধু জিনিসটা পছন্দ হলে **mag**: Ich mag Fußball।', '**gern** always needs something you **do**: Ich **spiele** gern. If you just like the thing, use **mag**: Ich mag Fußball.'),
    examples: [['Ich lese [verb|gern].', 'আমার পড়তে ভালো লাগে।', 'I like reading.'], ['Trinkst du [verb|lieber] Tee oder Kaffee?', 'তুমি চা বেশি পছন্দ করো, নাকি কফি?', 'Do you prefer tea or coffee?'], ['[verb|Am liebsten] esse ich Reis.', 'আমার ভাত খেতে সবচেয়ে ভালো লাগে।', 'I like eating rice best.']],
    tip: T('সিঁড়ির মতো ভাবো: **gern** ১ ধাপ, **lieber** ২ ধাপ, **am liebsten** সবার ওপরে।', 'Think of stairs: **gern** is step 1, **lieber** step 2, **am liebsten** the top.'),
    quiz: [
      q('Ich ___ gern Musik.', ['bin', 'höre', 'habe'], 1, 'gern এর সাথে একটা কাজ লাগে: hören।', 'gern needs something you do: hören.'),
      q('Ich mag Tee, aber ich trinke noch ___ Kaffee.', ['lieber', 'gern', 'am liebsten'], 0, 'দুইটার মধ্যে একটা বেশি: lieber।', 'One of two is preferred: lieber.'),
      q('Was isst du ___ liebsten?', ['im', 'am', 'zum'], 1, 'সবসময় am liebsten।', 'Always am liebsten.'),
      q('Ich ___ Fisch. (পছন্দ / like)', ['gern', 'mag', 'lieber'], 1, 'শুধু জিনিসের নাম: mag।', 'Only the name of the thing: mag.'),
      q('Ich koche nicht ___.', ['gern', 'mag', 'liebsten'], 0, 'ভালো লাগে না: nicht gern।', 'Do not like doing: nicht gern.'),
    ],
    more: { rules: [] }, find: /(?<=\s)(gern|lieber|am liebsten)(?=[\s.,!?])/,
  },
  {
    id: 'a1-datum', lvl: 'a1', group: 'wort', de: 'Datum und Ordinalzahlen', forms: 'der erste · am ersten', title: T('তারিখ আর জন্মদিন বলা', 'Saying the date and your birthday'),
    tables: [
      { title: T('সংখ্যা থেকে তারিখ', 'From number to date'), heads: ['Heute ist der …|আজ …|Today is the …', 'am …|… তারিখে|on the …'], c: ['nom', 'dat'], rows: [
        ['1.', 'erste|পহেলা|first', 'ersten|পহেলা তারিখে|on the first'], ['2.', 'zweite|দোসরা|second', 'zweiten|দোসরা তারিখে|on the second'], ['3.', 'dritte|তেসরা|third', 'dritten|তেসরা তারিখে|on the third'],
        ['7.', 'siebte|সাত তারিখ|seventh', 'siebten|সাত তারিখে|on the seventh'], ['10.', 'zehnte|দশ তারিখ|tenth', 'zehnten|দশ তারিখে|on the tenth'], ['20.', 'zwanzigste|বিশ তারিখ|twentieth', 'zwanzigsten|বিশ তারিখে|on the twentieth'], ['31.', 'einunddreißigste|একত্রিশ তারিখ|thirty-first', 'einunddreißigsten|একত্রিশ তারিখে|on the thirty-first'],
      ] },
      { title: T('১২ মাস', 'The 12 months'), heads: ['1–4|১–৪|1–4', '5–8|৫–৮|5–8', '9–12|৯–১২|9–12'], c: ['', '', ''], rows: [
        ['', 'Januar|জানুয়ারি|January', 'Mai|মে|May', 'September|সেপ্টেম্বর|September'], ['', 'Februar|ফেব্রুয়ারি|February', 'Juni|জুন|June', 'Oktober|অক্টোবর|October'],
        ['', 'März|মার্চ|March', 'Juli|জুলাই|July', 'November|নভেম্বর|November'], ['', 'April|এপ্রিল|April', 'August|আগস্ট|August', 'Dezember|ডিসেম্বর|December'],
      ] },
    ],
    diff: T('আজ **কত** তারিখ: **der** erste, শেষে -e। **কবে**: **am** ersten, শেষে -en। am শুনলেই একটা n যোগ করো।', '**What** is the date: **der** erste, ending in -e. **When**: **am** ersten, ending in -en. After am add an n.'),
    examples: [['Heute ist [nom|der dritte] Mai.', 'আজ মে মাসের তিন তারিখ।', 'Today is the third of May.'], ['Ich habe [dat|am zehnten] Juli Geburtstag.', 'জুলাইয়ের দশ তারিখে আমার জন্মদিন।', 'My birthday is on the tenth of July.'], ['Der Kurs beginnt [dat|am ersten] März.', 'কোর্সটা মার্চের এক তারিখে শুরু হয়।', 'The course starts on the first of March.']],
    tip: T('**১৯ পর্যন্ত -te**, **২০ থেকে -ste**। আলাদা শুধু চারটা: **erste, dritte, siebte, achte**।', 'Up to **19: -te**, from **20: -ste**. Only four are special: **erste, dritte, siebte, achte**.'),
    quiz: [
      q('Heute ist der ___ Juni. (1.)', ['eins', 'erste', 'ersten'], 1, 'der এর পরে: erste।', 'After der: erste.'),
      q('Ich komme am ___ August. (5.)', ['fünfte', 'fünf', 'fünften'], 2, 'am এর পরে -en: fünften।', 'After am: -en, fünften.'),
      q('Heute ist der ___ April. (3.)', ['dritte', 'dreite', 'dritten'], 0, 'drei বদলে dritte হয়।', 'drei becomes dritte.'),
      q('Die Party ist am ___ Mai. (20.)', ['zwanzigten', 'zwanzigste', 'zwanzigsten'], 2, '২০ থেকে -st-, আর am এর পরে -en।', 'From 20 on -st-, and -en after am.'),
      q('Nach März kommt ___.', ['Mai', 'April', 'Februar'], 1, 'März, April, Mai।', 'März, April, Mai.'),
    ],
    more: { rules: [] },
  },
  {
    id: 'a1-uhrzeit', lvl: 'a1', group: 'wort', de: 'Uhrzeit', forms: 'halb drei · Viertel vor acht', title: T('ঘড়ি দেখে সময় বলা', 'Telling the time'),
    tables: [
      { title: T('ঘড়ির চারপাশে', 'Around the clock'), heads: ['so sagt man es|মুখে বলা হয়|people say'], c: ['verb'], rows: [
        ['3:00', 'drei Uhr|তিনটা|three o’clock'], ['3:05', 'fünf nach drei|তিনটা বেজে পাঁচ|five past three'], ['3:15', 'Viertel nach drei|সোয়া তিনটা|quarter past three'], ['3:20', 'zwanzig nach drei|তিনটা বেজে বিশ|twenty past three'],
        ['3:30', 'halb vier|সাড়ে তিনটা|half past three'], ['3:40', 'zwanzig vor vier|চারটা বাজতে বিশ|twenty to four'], ['3:45', 'Viertel vor vier|পৌনে চারটা|quarter to four'], ['3:55', 'fünf vor vier|চারটা বাজতে পাঁচ|five to four'],
      ] },
      { title: T('প্রশ্ন আর উত্তর', 'Question and answer'), heads: ['Frage|প্রশ্ন|question', 'Antwort|উত্তর|answer'], c: ['', ''], rows: [
        ['', 'Wie spät ist es?|কয়টা বাজে?|What time is it?', 'Es ist halb vier.|সাড়ে তিনটা বাজে।|It is half past three.'], ['', 'Wann beginnt der Film?|সিনেমা কখন শুরু হয়?|When does the film start?', 'Um acht Uhr.|আটটায়।|At eight o’clock.'],
        ['', 'Wie lange dauert er?|কতক্ষণ চলে?|How long is it?', 'Zwei Stunden.|দুই ঘণ্টা।|Two hours.'],
      ] },
    ],
    diff: T('**Es ist** drei Uhr = তিনটা বাজে। **Um** drei Uhr = তিনটা**য়**, কিছু একটা হবে। আর **Uhr** = ঘড়ির সময়, **Stunde** = কত ঘণ্টা।', '**Es ist** drei Uhr = it is three. **Um** drei Uhr = **at** three, something happens. **Uhr** = the time on the clock, **Stunde** = an hour long.'),
    examples: [['Es ist [verb|Viertel nach neun].', 'সোয়া নয়টা বাজে।', 'It is quarter past nine.'], ['Der Zug fährt um [verb|halb sieben].', 'ট্রেন সাড়ে ছয়টায় ছাড়ে।', 'The train leaves at half past six.'], ['Wir essen um [verb|zehn vor eins].', 'আমরা একটা বাজতে দশে খাই।', 'We eat at ten to one.']],
    tip: T('বাংলায় সাড়ে **তিন**, জার্মানে halb **vier**। সবসময় এক ঘণ্টা বেশি বলো।', 'English says half past **three**, German says halb **vier**. Always name the next hour.'),
    quiz: [
      q('7:30 = ?', ['halb sieben', 'halb acht', 'acht halb'], 1, 'পরের ঘণ্টা বলো: halb acht।', 'Name the next hour: halb acht.'),
      q('9:45 = ?', ['Viertel vor zehn', 'Viertel nach neun', 'Viertel vor neun'], 0, 'দশটা বাজতে পনেরো: Viertel vor zehn।', 'Fifteen minutes to ten: Viertel vor zehn.'),
      q('Wie ___ ist es? – Zwei Uhr.', ['lange', 'viel', 'spät'], 2, 'কয়টা বাজে: Wie spät ist es?', 'What time is it: Wie spät ist es?'),
      q('Der Kurs dauert zwei ___.', ['Uhr', 'Stunden', 'Zeit'], 1, 'কতক্ষণ: Stunden।', 'How long: Stunden.'),
      q('Ich komme ___ sechs Uhr.', ['um', 'am', 'ist'], 0, 'কয়টায়: um।', 'At what time: um.'),
    ],
    more: { rules: [] }, find: /(?<=\s)(halb (ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf)s?|Viertel (vor|nach) [a-zäöü]+)(?=[\s.,!?])/,
  },
  {
    id: 'a1-adjektiv', lvl: 'a1', group: 'wer', de: 'Adjektive', forms: 'groß · ein großer · eine große', title: T('বিশেষণ: জিনিস আর মানুষ কেমন', 'Adjectives: what things and people are like'),
    tables: [
      { title: T('বিপরীত জোড়া', 'Opposites'), heads: ['Adjektiv|বিশেষণ|adjective', 'Gegenteil|বিপরীত|opposite'], c: ['', ''], rows: [
        ['', 'groß|বড়|big', 'klein|ছোট|small'], ['', 'neu|নতুন|new', 'alt|পুরোনো, বয়স্ক|old'], ['', 'teuer|দামি|expensive', 'billig|সস্তা|cheap'], ['', 'schnell|দ্রুত|fast', 'langsam|ধীর|slow'], ['', 'warm|গরম|warm', 'kalt|ঠান্ডা|cold'],
        ['', 'schön|সুন্দর|beautiful', 'hässlich|কুৎসিত|ugly'], ['', 'leicht|সহজ, হালকা|easy, light', 'schwer|কঠিন, ভারী|difficult, heavy'], ['', 'laut|জোরে|loud', 'leise|আস্তে, চুপচাপ|quiet'],
      ] },
      { title: T('ein এর পরে', 'After ein'), heads: ['maskulin|der|der', 'feminin|die|die', 'neutral|das|das'], by: 'row', c: ['nom', 'akk'], rows: [
        ['Nominativ|কে? কী?|who? what?', 'ein neuer Tisch|একটা নতুন টেবিল|a new table', 'eine neue Lampe|একটা নতুন বাতি|a new lamp', 'ein neues Bett|একটা নতুন বিছানা|a new bed'],
        ['Akkusativ|কাকে? কী?|whom? what?', 'einen neuen Tisch|একটা নতুন টেবিল|a new table', 'eine neue Lampe|একটা নতুন বাতি|a new lamp', 'ein neues Bett|একটা নতুন বিছানা|a new bed'],
      ] },
    ],
    diff: T('Der Tisch ist **neu**: sein এর পরে কিছু লাগে না। ein neu**er** Tisch: জিনিসের ঠিক আগে থাকলে শেষে কিছু লাগে।', 'Der Tisch ist **neu**: nothing is added after sein. ein neu**er** Tisch: right before a noun it gets an ending.'),
    examples: [['Die Wohnung ist [verb|klein], aber [verb|schön].', 'বাসাটা ছোট, কিন্তু সুন্দর।', 'The flat is small but nice.'], ['Das ist [nom|ein guter Film].', 'এটা একটা ভালো সিনেমা।', 'That is a good film.'], ['Ich suche [akk|eine billige Wohnung].', 'আমি একটা সস্তা বাসা খুঁজছি।', 'I am looking for a cheap flat.']],
    tip: T('শেষটা আর্টিকেলের মতো শোনায়: d**er**, neu**er**। di**e**, neu**e**। da**s**, neue**s**।', 'The ending sounds like the article: d**er**, neu**er**. di**e**, neu**e**. da**s**, neue**s**.'),
    quiz: [
      q('Der Kaffee ist ___.', ['kalter', 'kalt', 'kalten'], 1, 'sein এর পরে শেষে কিছু লাগে না।', 'No ending after sein.'),
      q('Das ist ein ___ Auto.', ['neues', 'neuer', 'neu'], 0, 'das Auto: ein neues।', 'das Auto: ein neues.'),
      q('groß ↔ ___', ['kurz', 'alt', 'klein'], 2, 'বড় আর ছোট।', 'Big and small.'),
      q('Ich kaufe einen ___ Tisch.', ['großer', 'großen', 'große'], 1, 'der Tisch, Akkusativ: einen großen।', 'der Tisch, Akkusativ: einen großen.'),
      q('Das ist eine ___ Stadt.', ['schöne', 'schönes', 'schön'], 0, 'die Stadt: eine schöne।', 'die Stadt: eine schöne.'),
    ],
    more: { rules: [] }, find: /(?<=\s)(ein|eine|einen) (neu|gut|groß|klein|alt|schön|lang)e[rsn]? (?=[A-ZÄÖÜ])/,
  },
];
