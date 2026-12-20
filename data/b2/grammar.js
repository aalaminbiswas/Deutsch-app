// B2 grammar topics.
const q = (q, options, answer, bn, en) => ({ q, options, answer, explain: { bn, en } });
const ex = (de, bn, en) => ({ de, bn, en });

export default [
  {
    id: 'b2-g-konj1', de: 'Konjunktiv I: indirekte Rede', title: { bn: 'পরোক্ষ উক্তি: Konjunktiv I', en: 'Reported speech' },
    explain: {
      bn: 'খবর, রিপোর্ট আর অফিসিয়াল লেখায় অন্যের কথা নিরপেক্ষভাবে জানাতে **Konjunktiv I** ব্যবহার হয়: Der Minister sagte, er **sei** zufrieden।\n\nগঠন: Infinitiv-এর stem + ending: **-e, -est, -e, -en, -et, -en**। সবচেয়ে বেশি দেখা যায় er/sie/es-রূপ: er **habe**, er **komme**, er **könne**, er **sei**।\n\nKonjunktiv I যদি Präsens-এর মতো দেখায় (যেমন sie haben), তখন **Konjunktiv II** ব্যবহার হয়: sie **hätten**।\n\nঅতীত: **habe/sei + Partizip II** → Er sagte, er **habe** das nicht **gewusst**।',
      en: 'News, reports and formal texts use **Konjunktiv I** to report others\' words neutrally: Der Minister sagte, er **sei** zufrieden.\n\nForm: infinitive stem + **-e, -est, -e, -en, -et, -en**. Most common is the er/sie/es form: er **habe**, er **komme**, er **könne**, er **sei**.\n\nIf Konjunktiv I looks like the present (sie haben), use **Konjunktiv II**: sie **hätten**.\n\nPast: **habe/sei + Partizip II**.',
    },
    table: { head: ['Infinitiv', 'er/sie/es (Konj. I)', 'Vergangenheit'], rows: [['sein', 'sei', 'sei gewesen'], ['haben', 'habe', 'habe gehabt'], ['werden', 'werde', 'sei geworden'], ['können', 'könne', 'habe gekonnt'], ['kommen', 'komme', 'sei gekommen'], ['wissen', 'wisse', 'habe gewusst']] },
    examples: [
      ex('Die Polizei teilte mit, der Fahrer sei verletzt worden.', 'পুলিশ জানিয়েছে, চালক আহত হয়েছেন।', 'The police said the driver had been injured.'),
      ex('Der Chef sagte, er habe keine Zeit.', 'বস বললেন, তাঁর সময় নেই।', 'The boss said he had no time.'),
      ex('Die Experten meinen, die Preise würden weiter steigen.', 'বিশেষজ্ঞরা মনে করেন দাম আরও বাড়বে।', 'Experts think prices will keep rising.'),
    ],
    tip: { bn: 'B2 Lesen ও Hören-এ খবরের লেখায় এটা চিনতে পারা জরুরি; নিজে বলার সময় "dass + Indikativ"-ও চলে।', en: 'Recognising it in news texts matters most; in speech "dass + indicative" is fine.' },
    exercises: [
      q('Sie sagte, sie ___ krank.', ['ist', 'sei', 'wäre gewesen'], 1, 'sein → sei।', 'sein → sei.'),
      q('Er behauptet, er ___ das Geld nie gesehen.', ['habe', 'hat', 'hätte gehabt'], 0, 'অতীত: habe + gesehen।', 'Past: habe + gesehen.'),
      q('Die Mieter sagen, sie ___ keine Informationen bekommen.', ['haben', 'hätten', 'habe'], 1, 'sie haben = Präsens-এর মতো → hätten।', 'Looks like present → hätten.'),
      q('Der Sprecher erklärte, die Firma ___ neue Mitarbeiter einstellen.', ['wolle', 'will', 'wollte'], 0, 'wollen → wolle।', 'wollen → wolle.'),
    ],
  },
  {
    id: 'b2-g-passiversatz', de: 'Passiv mit Modalverben & Passiversatz', title: { bn: 'Passiv ও তার বিকল্প', en: 'Passive with modals & alternatives' },
    explain: {
      bn: '**Modalverb + Passiv:** Das Problem **muss gelöst werden**। অতীত: Das Problem **musste gelöst werden**। Perfekt: Das Problem **hat gelöst werden müssen**।\n\n**Passiv-এর বিকল্প (Passiversatz):**\n**sein + zu + Infinitiv** (= kann/muss … werden): Der Antrag **ist** bis Montag **abzugeben**।\n**sich lassen + Infinitiv** (= kann … werden): Das Fenster **lässt sich** nicht **öffnen**।\n**-bar / -lich** বিশেষণ: Das ist **machbar** (= kann gemacht werden)।\n**man**: **Man** muss das Formular ausfüllen।',
      en: '**Modal + passive:** Das Problem **muss gelöst werden**. Past: **musste gelöst werden**. Perfekt: **hat gelöst werden müssen**.\n\n**Alternatives:**\n**sein + zu + infinitive**: Der Antrag **ist** bis Montag **abzugeben**.\n**sich lassen + infinitive**: Das Fenster **lässt sich** nicht **öffnen**.\n**-bar / -lich** adjectives: **machbar**.\n**man**: **Man** muss das Formular ausfüllen.',
    },
    table: { head: ['Passiv', 'Ersatzform'], rows: [['Das kann repariert werden.', 'Das lässt sich reparieren. / Das ist reparierbar.'], ['Das muss bezahlt werden.', 'Das ist zu bezahlen.'], ['Das kann nicht verstanden werden.', 'Das ist unverständlich.'], ['Hier darf nicht geraucht werden.', 'Hier ist nicht zu rauchen.']] },
    examples: [
      ex('Die Unterlagen sind bis Freitag einzureichen.', 'কাগজপত্র শুক্রবারের মধ্যে জমা দিতে হবে।', 'The documents must be submitted by Friday.'),
      ex('Dieses Problem lässt sich leicht lösen.', 'এই সমস্যাটা সহজে সমাধান করা যায়।', 'This problem can be solved easily.'),
      ex('Die Brücke hätte schon längst renoviert werden müssen.', 'সেতুটা অনেক আগেই সংস্কার করা উচিত ছিল।', 'The bridge should have been renovated long ago.'),
    ],
    tip: { bn: 'অফিসের চিঠি ও নিয়মকানুনে "ist … zu + Infinitiv" খুব কমন।', en: '"ist … zu + infinitive" is very common in official letters and rules.' },
    exercises: [
      q('Die Rechnung ___ innerhalb von 14 Tagen zu bezahlen.', ['wird', 'ist', 'muss'], 1, 'sein + zu।', 'sein + zu.'),
      q('Der Fehler lässt sich leicht ___.', ['korrigiert', 'korrigieren', 'zu korrigieren'], 1, 'sich lassen + Infinitiv।', 'sich lassen + infinitive.'),
      q('Das Projekt muss bis Mai abgeschlossen ___.', ['werden', 'worden', 'sein zu'], 0, 'Modal + Partizip + werden।', 'Modal + participle + werden.'),
      q('Diese Handschrift kann man nicht lesen. = Die Handschrift ist ___.', ['unlesbar', 'lesbar', 'ungelesen'], 0, 'পড়া যায় না = unlesbar।', 'Cannot be read = unlesbar.'),
    ],
  },
  {
    id: 'b2-g-partizip', de: 'Partizipien als Adjektive', title: { bn: 'Partizip বিশেষণ হিসেবে', en: 'Participles as adjectives' },
    explain: {
      bn: '**Partizip I** (Infinitiv + **d**) = চলমান/সক্রিয় অর্থ: das **weinende** Kind (যে বাচ্চা কাঁদছে)।\n**Partizip II** = সম্পন্ন/কর্মবাচ্য অর্থ: das **reparierte** Auto (যে গাড়ি মেরামত করা হয়েছে)।\n\nদুটোই সাধারণ বিশেষণের মতো ending নেয়।\n\nলিখিত ভাষায় লম্বা **Partizipialattribut** হয়: die **seit Jahren steigenden** Mieten = die Mieten, die seit Jahren steigen।',
      en: '**Partizip I** (infinitive + **d**) = ongoing/active: das **weinende** Kind.\n**Partizip II** = completed/passive: das **reparierte** Auto.\n\nBoth take normal adjective endings.\n\nWritten German builds long **participial attributes**: die **seit Jahren steigenden** Mieten = die Mieten, die seit Jahren steigen.',
    },
    table: { head: ['Relativsatz', 'Partizip'], rows: [['der Zug, der gerade ankommt', 'der gerade ankommende Zug'], ['die Briefe, die gestern geschrieben wurden', 'die gestern geschriebenen Briefe'], ['die Preise, die steigen', 'die steigenden Preise'], ['das Problem, das oft diskutiert wird', 'das oft diskutierte Problem']] },
    examples: [
      ex('Die steigenden Energiepreise belasten viele Familien.', 'বাড়তে থাকা জ্বালানির দাম অনেক পরিবারকে চাপে ফেলছে।', 'Rising energy prices burden many families.'),
      ex('Das gestern bestellte Paket ist schon angekommen.', 'গতকাল অর্ডার করা পার্সেলটা এসে গেছে।', 'The parcel ordered yesterday has already arrived.'),
    ],
    tip: { bn: 'Lesen B2-তে লম্বা Partizip পেলে পেছন থেকে পড়ো: বিশেষ্য → Partizip → বাকি তথ্য।', en: 'In B2 reading, decode long participles backwards: noun → participle → details.' },
    exercises: [
      q('Das ___ Baby schläft endlich. (weinen, vorher)', ['geweinte', 'weinende', 'weinend'], 1, 'চলমান অর্থ → Partizip I।', 'Ongoing → Partizip I.'),
      q('Die ___ Wohnung ist sehr schön. (renovieren, abgeschlossen)', ['renovierende', 'renovierte', 'renoviert'], 1, 'সম্পন্ন → Partizip II + ending।', 'Completed → Partizip II.'),
      q('die Kinder, die im Garten spielen = die im Garten ___ Kinder', ['spielenden', 'gespielten', 'spielende'], 0, 'Partizip I + -en (die … Kinder)।', 'Partizip I + -en.'),
    ],
  },
  {
    id: 'b2-g-nominal', de: 'Nominalisierung & Nominalstil', title: { bn: 'ক্রিয়াকে বিশেষ্যে রূপান্তর', en: 'Nominalisation' },
    explain: {
      bn: 'অফিসিয়াল ও একাডেমিক জার্মানে ক্রিয়ার বদলে **বিশেষ্য** বেশি ব্যবহার হয় (**Nominalstil**)।\n\nweil er krank war → **wegen seiner Krankheit**\nnachdem sie angekommen war → **nach ihrer Ankunft**\nwenn man den Vertrag kündigt → **bei Kündigung des Vertrags**\n\nসাধারণ suffix: **-ung** (bewerben → die Bewerbung), **-heit/-keit** (krank → die Krankheit), **-tion**, আর Infinitiv-কে বিশেষ্য: das Lernen।',
      en: 'Formal and academic German prefers **nouns** over verbs (**Nominalstil**).\n\nweil er krank war → **wegen seiner Krankheit**\nnachdem sie angekommen war → **nach ihrer Ankunft**\nwenn man den Vertrag kündigt → **bei Kündigung des Vertrags**\n\nCommon suffixes: **-ung**, **-heit/-keit**, **-tion**, and nominalised infinitives: das Lernen.',
    },
    table: { head: ['Verbalstil', 'Nominalstil'], rows: [['bevor die Prüfung beginnt', 'vor Beginn der Prüfung'], ['während er studierte', 'während seines Studiums'], ['obwohl es regnete', 'trotz des Regens'], ['um Kosten zu sparen', 'zur Kostenersparnis'], ['wenn es brennt', 'im Brandfall']] },
    examples: [
      ex('Nach Abschluss der Ausbildung erhalten Sie ein Zertifikat.', 'প্রশিক্ষণ শেষ হলে আপনি একটা সার্টিফিকেট পাবেন।', 'After completing the training you receive a certificate.'),
      ex('Bei Fragen wenden Sie sich bitte an die Rezeption.', 'প্রশ্ন থাকলে রিসেপশনে যোগাযোগ করুন।', 'If you have questions please contact reception.'),
    ],
    tip: { bn: 'B2 Schreiben-এ (বিশেষ করে formal চিঠিতে) কয়েকটা Nominalstil বাক্য রাখলে ভাষা উঁচু মানের দেখায়।', en: 'A few nominal-style phrases raise the level of a B2 formal letter.' },
    exercises: [
      q('weil das Wetter schlecht war → ___ des schlechten Wetters', ['wegen', 'trotz', 'während'], 0, 'কারণ → wegen।', 'Cause → wegen.'),
      q('nachdem er angekommen war → nach seiner ___', ['Ankommen', 'Ankunft', 'Ankommung'], 1, 'ankommen → die Ankunft।', 'ankommen → die Ankunft.'),
      q('bevor der Kurs beginnt → vor ___ des Kurses', ['Beginn', 'Beginnung', 'Begann'], 0, 'beginnen → der Beginn।', 'beginnen → der Beginn.'),
    ],
  },
  {
    id: 'b2-g-futur2', de: 'Futur I & II: Vermutungen', title: { bn: 'অনুমান প্রকাশ: Futur I/II', en: 'Expressing assumptions' },
    explain: {
      bn: '**Futur I** ভবিষ্যৎ ছাড়াও **বর্তমান নিয়ে অনুমান** বোঝায়: Er **wird** wohl krank **sein**। (সম্ভবত সে অসুস্থ)\n\n**Futur II** = werden + Partizip II + haben/sein: (১) ভবিষ্যতে কোনো কাজ শেষ হয়ে যাবে: Bis Juni **werde** ich die Prüfung **bestanden haben**। (২) **অতীত নিয়ে অনুমান**: Sie **wird** den Bus **verpasst haben**। (হয়তো সে বাস মিস করেছে)\n\nঅনুমানের সাথে প্রায়ই **wohl, wahrscheinlich, sicher, vermutlich** বসে।',
      en: '**Futur I** also expresses **assumptions about the present**: Er **wird** wohl krank **sein**.\n\n**Futur II** = werden + Partizip II + haben/sein: (1) completed by a future point: Bis Juni **werde** ich die Prüfung **bestanden haben**. (2) **assumption about the past**: Sie **wird** den Bus **verpasst haben**.\n\nOften with **wohl, wahrscheinlich, sicher, vermutlich**.',
    },
    table: { head: ['Form', 'Bedeutung', 'Beispiel'], rows: [['Futur I', 'Zukunft', 'Ich werde morgen anrufen.'], ['Futur I + wohl', 'Vermutung (jetzt)', 'Er wird wohl im Stau stehen.'], ['Futur II', 'abgeschlossen in Zukunft', 'Bis 18 Uhr werde ich fertig gewesen sein / es geschafft haben.'], ['Futur II + wohl', 'Vermutung (Vergangenheit)', 'Sie wird den Termin vergessen haben.']] },
    examples: [
      ex('Das Handy klingelt nicht – der Akku wird wohl leer sein.', 'ফোন বাজছে না, হয়তো চার্জ শেষ।', 'The phone isn\'t ringing – the battery is probably empty.'),
      ex('Er ist nicht gekommen. Er wird den Termin vergessen haben.', 'সে আসেনি। হয়তো অ্যাপয়েন্টমেন্টের কথা ভুলে গেছে।', 'He didn\'t come. He has probably forgotten the appointment.'),
    ],
    tip: { bn: 'কথ্য ভাষায় Futur II কম শোনা যায়; বদলে "Er hat den Termin wohl vergessen" বলা হয়।', en: 'In speech people often say "Er hat den Termin wohl vergessen" instead.' },
    exercises: [
      q('Bis Ende des Jahres ___ ich die Ausbildung abgeschlossen haben.', ['werde', 'würde', 'wurde'], 0, 'Futur II: werde … haben।', 'Futur II: werde … haben.'),
      q('Sie antwortet nicht. Sie wird schon ___.', ['schlafen', 'geschlafen', 'schläft'], 0, 'বর্তমান অনুমান → Futur I।', 'Present assumption → Futur I.'),
      q('Der Zug ist weg. Er wird pünktlich ___ sein.', ['abfahren', 'abgefahren', 'abgefahren haben'], 1, 'Futur II + sein: abgefahren sein।', 'Futur II with sein.'),
    ],
  },
  {
    id: 'b2-g-konnektoren', de: 'Konnektoren B2: indem, sodass, falls, ohne dass, anstatt dass', title: { bn: 'উচ্চতর সংযোজক', en: 'Advanced connectors' },
    explain: {
      bn: '**indem** = উপায় (কীভাবে?): Man spart Geld, **indem** man selbst kocht।\n**sodass / so …, dass** = ফলাফল: Es regnete stark, **sodass** das Spiel ausfiel।\n**falls / sofern** = যদি (শর্ত): **Falls** du Hilfe brauchst, ruf an।\n**ohne dass / ohne … zu** = না করে: Er ging, **ohne** sich **zu** verabschieden।\n**(an)statt dass / statt … zu** = এর বদলে: **Statt** zu lernen, sah er fern।\n**zumal** = বিশেষত কারণ, **wohingegen/während** = অথচ (বৈপরীত্য), **insofern als** = এই অর্থে যে।',
      en: '**indem** = by (means): Man spart Geld, **indem** man selbst kocht.\n**sodass** = so that (result).\n**falls / sofern** = in case/if.\n**ohne dass / ohne … zu** = without.\n**(an)statt dass / statt … zu** = instead of.\n**zumal** = especially since, **wohingegen/während** = whereas.',
    },
    table: { head: ['Konnektor', 'Funktion', 'Beispiel'], rows: [['indem', 'Mittel', 'Ich lerne Wörter, indem ich Karten schreibe.'], ['sodass', 'Folge', 'Der Bus kam spät, sodass ich zu spät war.'], ['falls', 'Bedingung', 'Falls es regnet, bleiben wir drinnen.'], ['ohne … zu', 'fehlende Handlung', 'Er unterschrieb, ohne den Vertrag zu lesen.'], ['statt … zu', 'Alternative', 'Statt zu jammern, sollten wir handeln.'], ['wohingegen', 'Gegensatz', 'Er mag Kaffee, wohingegen sie Tee mag.']] },
    examples: [
      ex('Sie verbesserte ihr Deutsch, indem sie jeden Tag Nachrichten hörte.', 'সে প্রতিদিন খবর শুনে তার জার্মান উন্নত করেছে।', 'She improved her German by listening to the news every day.'),
      ex('Falls Sie Fragen haben, stehe ich Ihnen gern zur Verfügung.', 'কোনো প্রশ্ন থাকলে আমি আপনার জন্য আছি।', 'If you have questions, I am happy to help.'),
    ],
    tip: { bn: 'Sprachbausteine (telc B2)-এ এই সংযোজকগুলো প্রায়ই আসে।', en: 'These connectors often appear in telc B2 Sprachbausteine.' },
    exercises: [
      q('Man kann Energie sparen, ___ man das Licht ausmacht.', ['indem', 'sodass', 'ohne'], 0, 'উপায় → indem।', 'Means → indem.'),
      q('Er verließ den Raum, ___ ein Wort zu sagen.', ['statt', 'ohne', 'indem'], 1, 'না বলে → ohne … zu।', 'Without → ohne … zu.'),
      q('Es war sehr laut, ___ ich nicht schlafen konnte.', ['sodass', 'falls', 'indem'], 0, 'ফলাফল → sodass।', 'Result → sodass.'),
      q('___ du später kommst, ruf mich bitte an.', ['Falls', 'Indem', 'Zumal'], 0, 'শর্ত → falls।', 'Condition → falls.'),
    ],
  },
  {
    id: 'b2-g-relativ', de: 'Relativsätze mit wer, was, wo(r)-', title: { bn: 'wer/was/wo দিয়ে Relativsatz', en: 'Relative clauses with wer, was, wo-' },
    explain: {
      bn: '**wer … (der)** = যে কেউ: **Wer** zu spät kommt, (**der**) muss draußen warten।\n**was** ব্যবহার হয় **alles, nichts, etwas, vieles, das** বা পুরো বাক্যের পরে: Das ist **alles, was** ich weiß। Er hat die Prüfung bestanden, **was** mich sehr freut।\nসর্বোচ্চ বাচক বিশেষণের পরেও **was**: Das ist **das Beste, was** mir passiert ist।\n**wo** স্থান বোঝাতে: die Stadt, **wo** ich wohne।\nপ্রিপোজিশন + was → **wo(r)- + Präposition**: Das ist etwas, **worüber** ich mich freue।',
      en: '**wer … (der)** = whoever.\n**was** after **alles, nichts, etwas, vieles, das** or a whole clause.\nAlso after superlatives: **das Beste, was** …\n**wo** for places.\nPreposition + was → **wo(r)- + preposition**: etwas, **worüber** ich mich freue.',
    },
    table: { head: ['Bezug', 'Relativwort', 'Beispiel'], rows: [['Person allgemein', 'wer', 'Wer Hilfe braucht, kann sich melden.'], ['alles/nichts/etwas', 'was', 'Es gibt nichts, was ich bereue.'], ['ganzer Satz', 'was', 'Sie kam pünktlich, was selten ist.'], ['Superlativ', 'was', 'Das Schönste, was ich je gesehen habe.'], ['Ort', 'wo', 'das Dorf, wo ich geboren bin'], ['was + Präp.', 'wo(r)+Präp.', 'alles, wofür ich mich interessiere']] },
    examples: [
      ex('Wer viel liest, lernt schneller.', 'যে বেশি পড়ে, সে দ্রুত শেখে।', 'Whoever reads a lot learns faster.'),
      ex('Ich habe die Stelle bekommen, was mich sehr überrascht hat.', 'আমি চাকরিটা পেয়েছি, যা আমাকে খুব অবাক করেছে।', 'I got the job, which surprised me a lot.'),
    ],
    tip: { bn: '"Das ist alles, das ich weiß" ভুল; সঠিক "alles, was"।', en: '"alles, das" is wrong; use "alles, was".' },
    exercises: [
      q('Das ist das Einzige, ___ ich dir sagen kann.', ['das', 'was', 'wer'], 1, 'das Einzige (সর্বনাম জাতীয়) → was।', 'After das Einzige → was.'),
      q('___ Fragen hat, kann mich anrufen.', ['Der', 'Wer', 'Was'], 1, 'যে কেউ → wer।', 'Whoever → wer.'),
      q('Es gibt vieles, ___ ich mich freue.', ['worüber', 'über was', 'darüber'], 0, 'sich freuen über + was → worüber।', 'über + was → worüber.'),
    ],
  },
  {
    id: 'b2-g-nvv', de: 'Nomen-Verb-Verbindungen', title: { bn: 'বিশেষ্য-ক্রিয়ার স্থির জোড়া', en: 'Noun-verb collocations' },
    explain: {
      bn: 'অফিসিয়াল জার্মানে অনেক সময় একটা ক্রিয়ার বদলে **বিশেষ্য + ক্রিয়া** জোড়া ব্যবহার হয়। এগুলো একসাথে মুখস্থ করো:\n\n**eine Entscheidung treffen** (= entscheiden), **einen Antrag stellen** (= beantragen), **Kritik üben** (= kritisieren), **in Frage kommen** (সম্ভব হওয়া), **zur Verfügung stehen** (হাতের কাছে থাকা), **Rücksicht nehmen auf** (বিবেচনা করা), **in Kraft treten** (কার্যকর হওয়া), **Bescheid geben/sagen** (জানানো), **eine Rolle spielen** (ভূমিকা রাখা), **Maßnahmen ergreifen** (পদক্ষেপ নেওয়া)।',
      en: 'Formal German often uses **noun + verb** instead of a single verb. Learn them as chunks:\n\n**eine Entscheidung treffen**, **einen Antrag stellen**, **Kritik üben**, **in Frage kommen**, **zur Verfügung stehen**, **Rücksicht nehmen auf**, **in Kraft treten**, **Bescheid geben**, **eine Rolle spielen**, **Maßnahmen ergreifen**.',
    },
    table: { head: ['Nomen-Verb-Verbindung', 'einfaches Verb', 'বাংলা'], rows: [['eine Entscheidung treffen', 'entscheiden', 'সিদ্ধান্ত নেওয়া'], ['einen Antrag stellen', 'beantragen', 'আবেদন করা'], ['Kritik üben an', 'kritisieren', 'সমালোচনা করা'], ['zur Verfügung stehen', 'verfügbar sein', 'হাতের কাছে থাকা'], ['in Kraft treten', 'gültig werden', 'কার্যকর হওয়া'], ['einen Beitrag leisten', 'beitragen', 'অবদান রাখা'], ['in Anspruch nehmen', 'nutzen', 'সুবিধা নেওয়া']] },
    examples: [
      ex('Ich habe bei der Stadt einen Antrag auf Wohngeld gestellt.', 'আমি শহর কর্তৃপক্ষের কাছে আবাসন ভাতার আবেদন করেছি।', 'I applied to the city for housing benefit.'),
      ex('Das neue Gesetz tritt am 1. Januar in Kraft.', 'নতুন আইন ১ জানুয়ারি থেকে কার্যকর হবে।', 'The new law comes into force on 1 January.'),
    ],
    tip: { bn: 'B2 formal চিঠিতে: "Für Rückfragen stehe ich Ihnen gern zur Verfügung." — এই বাক্যটা মুখস্থ রাখো!', en: 'Memorise for formal letters: "Für Rückfragen stehe ich Ihnen gern zur Verfügung."' },
    exercises: [
      q('Wir müssen bis Freitag eine Entscheidung ___.', ['machen', 'treffen', 'nehmen'], 1, 'eine Entscheidung treffen।', 'eine Entscheidung treffen.'),
      q('Für Fragen stehe ich Ihnen gern zur ___.', ['Hilfe', 'Verfügung', 'Antwort'], 1, 'zur Verfügung stehen।', 'zur Verfügung stehen.'),
      q('Bitte nehmen Sie ___ auf Ihre Nachbarn.', ['Rücksicht', 'Kritik', 'Bescheid'], 0, 'Rücksicht nehmen auf।', 'Rücksicht nehmen auf.'),
      q('Geld spielt für mich keine große ___.', ['Rolle', 'Frage', 'Bedeutung'], 0, 'eine Rolle spielen।', 'eine Rolle spielen.'),
    ],
  },
  {
    id: 'b2-g-konj2vgh', de: 'Konjunktiv II Vergangenheit mit Modalverben', title: { bn: 'অতীতে কী করা উচিত ছিল', en: 'Past conditional with modals' },
    explain: {
      bn: 'অতীতে যা করা উচিত ছিল / যেতে পারত, তা বলতে: **hätte + Infinitiv + Modalverb (Infinitiv)**।\n\nIch **hätte** früher **anrufen sollen**। (আমার আগে ফোন করা উচিত ছিল)\nDu **hättest** mich **fragen können**। (তুমি আমাকে জিজ্ঞেস করতে পারতে)\nWir **hätten** nicht so viel **essen dürfen**।\n\nশেষে দুইটা Infinitiv পাশাপাশি বসে (**Doppelinfinitiv**), Modalverb সবসময় একদম শেষে। উপবাক্যে: …, dass ich früher **hätte anrufen sollen**।',
      en: 'To say what should/could have happened: **hätte + infinitive + modal infinitive**.\n\nIch **hätte** früher **anrufen sollen**.\nDu **hättest** mich **fragen können**.\n\nThe two infinitives stand together at the end (**double infinitive**). In a subordinate clause: …, dass ich früher **hätte anrufen sollen**.',
    },
    table: { head: ['Bedeutung', 'Beispiel'], rows: [['Vorwurf/Reue (sollen)', 'Ich hätte mehr lernen sollen.'], ['verpasste Möglichkeit (können)', 'Wir hätten den früheren Zug nehmen können.'], ['Notwendigkeit (müssen)', 'Er hätte zum Arzt gehen müssen.'], ['Erlaubnis (dürfen)', 'Das hättest du nicht sagen dürfen.']] },
    examples: [
      ex('Ich hätte mich früher bewerben sollen.', 'আমার আরও আগে আবেদন করা উচিত ছিল।', 'I should have applied earlier.'),
      ex('Du hättest mir Bescheid sagen können!', 'তুমি আমাকে জানাতে পারতে!', 'You could have let me know!'),
    ],
    tip: { bn: 'Sprechen B2-এ নিজের অভিজ্ঞতা নিয়ে আফসোস বা পরামর্শ বলতে এটা খুব উপকারী।', en: 'Great for expressing regret or advice in B2 speaking.' },
    exercises: [
      q('Ich hätte das nicht ___ sollen.', ['sagen', 'gesagt', 'zu sagen'], 0, 'Doppelinfinitiv: sagen sollen।', 'Double infinitive.'),
      q('Wir ___ früher losfahren müssen.', ['hätten', 'wären', 'würden'], 0, 'Modal সবসময় haben → hätten।', 'Modals take haben.'),
      q('Er sagt, dass er mehr ___.', ['hätte lernen sollen', 'lernen sollen hätte', 'hätte gelernt sollen'], 0, 'উপবাক্যে hätte দুই Infinitiv-এর আগে।', 'In the subclause hätte precedes the infinitives.'),
    ],
  },
  {
    id: 'b2-g-praepgen', de: 'Präpositionen mit Genitiv (B2)', title: { bn: 'Genitiv-প্রিপোজিশন (উচ্চতর)', en: 'Genitive prepositions' },
    explain: {
      bn: 'লিখিত ও অফিসিয়াল ভাষায় আরও কিছু Genitiv প্রিপোজিশন:\n\n**aufgrund** (কারণে), **infolge** (ফলস্বরূপ), **angesichts** (বিবেচনায়), **bezüglich** (সংক্রান্ত), **hinsichtlich** (বিষয়ে), **innerhalb/außerhalb** (ভেতরে/বাইরে), **mithilfe** (সাহায্যে), **anlässlich** (উপলক্ষে), **zugunsten** (পক্ষে), **unweit** (কাছেই)।',
      en: 'More genitive prepositions in formal writing: **aufgrund, infolge, angesichts, bezüglich, hinsichtlich, innerhalb/außerhalb, mithilfe, anlässlich, zugunsten, unweit**.',
    },
    table: { head: ['Präposition', 'Bedeutung', 'Beispiel'], rows: [['aufgrund', 'because of', 'aufgrund des Streiks'], ['infolge', 'as a result of', 'infolge des Unfalls'], ['angesichts', 'in view of', 'angesichts der hohen Preise'], ['bezüglich', 'regarding', 'bezüglich Ihrer Anfrage'], ['innerhalb', 'within', 'innerhalb einer Woche'], ['mithilfe', 'with the help of', 'mithilfe eines Wörterbuchs']] },
    examples: [
      ex('Bezüglich Ihrer Anfrage vom 3. Mai teilen wir Ihnen mit, …', '৩ মে-র আপনার অনুরোধের বিষয়ে আমরা জানাচ্ছি, …', 'Regarding your enquiry of 3 May, we inform you …'),
      ex('Aufgrund der Bauarbeiten bleibt die Straße gesperrt.', 'নির্মাণকাজের কারণে রাস্তা বন্ধ থাকবে।', 'Due to construction the road remains closed.'),
    ],
    tip: { bn: 'formal চিঠির শুরুতে "Bezüglich …" বা "In Bezug auf …" দারুণ কাজ করে।', en: '"Bezüglich …" makes a great formal opening.' },
    exercises: [
      q('___ des schlechten Wetters wurde der Flug gestrichen.', ['Aufgrund', 'Mithilfe', 'Innerhalb'], 0, 'কারণ → aufgrund।', 'Cause → aufgrund.'),
      q('Bitte antworten Sie ___ einer Woche.', ['innerhalb', 'angesichts', 'bezüglich'], 0, 'সময়ের মধ্যে → innerhalb।', 'Within → innerhalb.'),
      q('___ eines Übersetzers konnte ich den Vertrag verstehen.', ['Infolge', 'Mithilfe', 'Zugunsten'], 1, 'সাহায্যে → mithilfe।', 'With help → mithilfe.'),
    ],
  },
];
