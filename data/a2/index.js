// A2 content (sample items for the design preview; full content follows).
export default {
  grammar: [
    {
      id: 'a2-g-perfekt', de: 'Das Perfekt', title: { bn: 'অতীত কাল: Perfekt', en: 'Past tense: Perfekt' },
      explain: {
        bn: 'কথ্য জার্মানে অতীতের কথা বলতে সবচেয়ে বেশি **Perfekt** ব্যবহার হয়। গঠন: **haben/sein** (বর্তমান রূপ) + বাক্যের শেষে **Partizip II**।\n\nচলাচল বা অবস্থার পরিবর্তন বোঝালে **sein** (gehen, fahren, kommen, aufstehen), বাকিগুলোতে **haben**।',
        en: 'In spoken German the **Perfekt** is the most common past tense. Form: **haben/sein** (present) + **Partizip II** at the end.\n\nVerbs of movement or change of state take **sein** (gehen, fahren, kommen, aufstehen); most others take **haben**.',
      },
      table: { head: ['Infinitiv', 'Hilfsverb', 'Partizip II'], rows: [['machen', 'haben', 'gemacht'], ['kaufen', 'haben', 'gekauft'], ['fahren', 'sein', 'gefahren'], ['aufstehen', 'sein', 'aufgestanden'], ['besuchen', 'haben', 'besucht']] },
      examples: [
        { de: 'Ich habe gestern Pizza gegessen.', bn: 'আমি গতকাল পিৎজা খেয়েছি।', en: 'I ate pizza yesterday.' },
        { de: 'Wir sind nach Berlin gefahren.', bn: 'আমরা বার্লিনে গিয়েছিলাম।', en: 'We went to Berlin.' },
      ],
      tip: { bn: '-ieren দিয়ে শেষ হওয়া ক্রিয়ায় ge- লাগে না: studiert, telefoniert।', en: 'Verbs ending in -ieren have no ge-: studiert, telefoniert.' },
      exercises: [
        { q: 'Ich ___ um 7 Uhr aufgestanden.', options: ['habe', 'bin', 'hat'], answer: 1, explain: { bn: 'aufstehen অবস্থার পরিবর্তন, তাই sein।', en: 'aufstehen is a change of state, so sein.' } },
        { q: 'Er hat das Buch ___.', options: ['gelest', 'gelesen', 'lesen'], answer: 1, explain: { bn: 'lesen → gelesen (অনিয়মিত)।', en: 'lesen → gelesen (irregular).' } },
      ],
    },
  ],
  vocab: [
    { id: 'a2-v-wohnen', de: 'Wohnen', title: { bn: 'বাসা ও থাকা', en: 'Housing' }, words: [
      ['die Wohnung, -en', 'flat, apartment', 'ফ্ল্যাট', 'Die Wohnung hat drei Zimmer.'],
      ['der Vermieter, -', 'landlord', 'বাড়িওয়ালা', 'Der Vermieter wohnt im Erdgeschoss.'],
      ['die Miete, -n', 'rent', 'ভাড়া', 'Die Miete ist 600 Euro warm.'],
      ['das Schlafzimmer, -', 'bedroom', 'শোবার ঘর', 'Das Schlafzimmer ist klein.'],
      ['umziehen', 'to move (house)', 'বাসা বদলানো', 'Wir ziehen im Mai um.'],
    ] },
  ],
  reading: [
    { id: 'a2-r-1', de: 'Eine E-Mail von Lena', title: { bn: 'লেনার ইমেইল', en: "Lena's email" },
      text: 'Liebe Sara,\nwie geht es dir? Ich bin jetzt endlich in Köln! Meine neue Wohnung ist klein, aber sehr hell. Am Samstag mache ich eine Party. Hast du Zeit? Die Party beginnt um 19 Uhr. Bring bitte einen Salat mit!\nViele Grüße\nLena',
      questions: [
        { q: 'Lenas Wohnung ist groß.', options: ['Richtig', 'Falsch'], answer: 1 },
        { q: 'Wann beginnt die Party?', options: ['Um 17 Uhr', 'Um 19 Uhr', 'Am Sonntag'], answer: 1 },
      ] },
  ],
  listening: [
    { id: 'a2-l-1', de: 'Beim Arzt', title: { bn: 'ডাক্তারের কাছে', en: 'At the doctor' },
      lines: [
        { s: 'A', t: 'Praxis Dr. Weber, guten Tag.' },
        { s: 'B', t: 'Guten Tag, hier ist Ahmed Karim. Ich brauche einen Termin. Ich habe Halsschmerzen.' },
        { s: 'A', t: 'Können Sie morgen um halb neun kommen?' },
        { s: 'B', t: 'Ja, das passt. Vielen Dank!' },
      ],
      questions: [{ q: 'Wann ist der Termin?', options: ['Heute um 8.30 Uhr', 'Morgen um 8.30 Uhr', 'Morgen um 9.30 Uhr'], answer: 1 }] },
  ],
  writing: [
    { id: 'a2-w-1', type: 'write', exam: 'goethe', de: 'Einladung absagen', title: { bn: 'দাওয়াত না নিতে পারার ইমেইল', en: 'Declining an invitation' },
      task: 'Ihr Freund Tom hat Sie zu seinem Geburtstag eingeladen. Sie können nicht kommen. Schreiben Sie: Dank, warum Sie nicht kommen, Vorschlag für ein Treffen. (30–40 Wörter)',
      tips: { bn: 'তিনটা পয়েন্টই লিখতে হবে। শুরু ও শেষের সম্বোধন ভুলবে না।', en: 'Cover all three points. Do not forget greeting and closing.' },
      model: 'Lieber Tom,\nvielen Dank für die Einladung! Leider kann ich am Samstag nicht kommen, denn meine Eltern besuchen mich. Wollen wir nächste Woche zusammen essen gehen?\nViele Grüße\nAmin' },
  ],
  redemittel: [
    { id: 'a2-rm-1', de: 'Sich vorstellen', title: { bn: 'নিজের পরিচয় দেওয়া', en: 'Introducing yourself' }, phrases: [
      ['Ich heiße … und komme aus …', 'My name is … and I come from …', 'আমার নাম … আর আমি … থেকে এসেছি।'],
      ['Ich wohne seit zwei Jahren in …', 'I have lived in … for two years.', 'আমি দুই বছর ধরে …-তে থাকি।'],
      ['In meiner Freizeit … ich gern.', 'In my free time I like to …', 'অবসরে আমি … করতে ভালোবাসি।'],
    ] },
  ],
  exams: [
    { id: 'a2-goethe-1', provider: 'goethe', de: 'Goethe-Zertifikat A2 · Modelltest 1', sections: [
      { id: 'lesen', name: 'Lesen', minutes: 30, parts: [
        { title: 'Teil 1', instr: { bn: 'টেক্সট পড়ে সঠিক উত্তর বেছে নাও।', en: 'Read the text and choose the right answer.' },
          text: 'Stadtbibliothek: Ab 1. März neue Öffnungszeiten! Montag geschlossen. Dienstag bis Freitag 10–19 Uhr, Samstag 10–14 Uhr.',
          questions: [{ q: 'Am Montag ist die Bibliothek …', options: ['geöffnet', 'geschlossen', 'bis 14 Uhr offen'], answer: 1, explain: { bn: '"Montag geschlossen" লেখা আছে।', en: 'The text says "Montag geschlossen".' } }] },
      ] },
    ] },
  ],
};
