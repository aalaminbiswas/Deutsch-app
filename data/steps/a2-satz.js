// Explanations of the A2 cheat sheets: sentences. Format: index.js.
import { U, M, B, p, s, g, ol, t, skip, diff, tip, ask } from './helpers.js';

export default {
  'a2-nebensatz': {
    goal: ['Ich bleibe hier, weil ich müde [verb|bin].', 'আমি এখানেই থাকছি, কারণ আমি ক্লান্ত।', 'I am staying here because I am tired.'],
    parts: [
      U('একটাই নিয়ম: ক্রিয়া শেষে', 'One rule: the verb goes last',
        g('Ich|আমি|I', '[verb|bin]|হই|am', 'müde|ক্লান্ত|tired'),
        g('weil|কারণ|because', 'ich|আমি|I', 'müde|ক্লান্ত|tired', '[verb|bin]|হই|am'),
        p('সাধারণ বাক্যে ক্রিয়া থাকে দুই নম্বরে। **weil, dass, wenn** এলে ক্রিয়া চলে যায় **একদম শেষে**।', 'In a normal sentence the verb is in second place. After **weil, dass, wenn** it goes to the **very end**.'),
        p('বাংলায় ক্রিয়া এমনিতেই শেষে থাকে: কারণ আমি বাড়ি **যাচ্ছি**। তাই এই অংশে জার্মান আর বাংলার ক্রম প্রায় একই!', 'English keeps the order: because I **am** tired. German moves the verb: weil ich müde **bin**.'),
        ask('Ich lerne Deutsch, weil ich hier ___.', 'Ich lerne Deutsch, weil ich hier ___.', ['arbeite', 'arbeiten', 'gearbeitet'], 'ঠিক। ich, তাই arbeite, আর সেটা একদম শেষে।', 'Right. ich, so arbeite, and it stands at the very end.', 'মানুষটা ich। ich এর সাথে ক্রিয়ার শেষে কী হয়?', 'The person is ich. What ending does the verb have?')),
      U('দুইটা ক্রিয়া থাকলে?', 'What if there are two verbs?',
        p('যে ক্রিয়াটা দুই নম্বরে ছিল, শুধু **সেটাই** শেষে যায়: Ich **muss** arbeiten. হয় weil ich arbeiten **muss**।', 'Only the verb **from second place** moves to the end: Ich **muss** arbeiten. becomes weil ich arbeiten **muss**.')),
      U('বাক্য wenn দিয়ে শুরু হলে', 'When the sentence begins with wenn',
        s('Wenn es [verb|regnet], [verb|bleiben] wir zu Hause.', 'বৃষ্টি হলে আমরা বাড়িতে থাকবো।', 'If it rains, we stay at home.'),
        p('পুরো প্রথম অংশটা এক নম্বর জায়গা নেয়। তাই কমার পরেই আসে ক্রিয়া: **regnet, bleiben**।', 'The whole first part counts as place one. So right after the comma comes the verb: **regnet, bleiben**.')),
      U('weil আর denn', 'weil and denn', diff),
      M('weil, dass, wenn: মানে', 'weil, dass, wenn: meaning', p('শুধু এই ৩টা শব্দ আর তাদের মানে।', 'Just these 3 words and their meaning.'), t(0)),
      M('৪টা নমুনা', '4 models', p('ডান পাশ ঢেকে বাম পাশ দেখে নিজে বলার চেষ্টা করো।', 'Cover the right side and try to say it from the left side.'), t(1), tip),
      B('নিজে বাক্য বানাও', 'Build a sentence yourself',
        p('বলতে চাও: **আমার মনে হয় সে অসুস্থ।**', 'You want to say: **I think that he is ill.**'),
        ol(['আমার মনে হয় = Ich glaube, কমা।', 'I think = Ich glaube, then a comma.'], ['যে = **dass**।', 'That = **dass**.'], ['সে অসুস্থ = er **ist** krank। ist যায় শেষে।', 'He is ill = er **ist** krank. ist goes to the end.']),
        s('Ich glaube, dass er krank [verb|ist].', 'আমার মনে হয় যে সে অসুস্থ।', 'I think that he is ill.')),
    ],
  },

  'a2-konnektoren': {
    goal: ['Es regnet, deshalb [verb|nehme] ich den Bus.', 'বৃষ্টি হচ্ছে, তাই আমি বাস নিচ্ছি।', 'It is raining, so I am taking the bus.'],
    parts: [
      U('দুইটা বাক্য জোড়া লাগানো', 'Joining two sentences',
        p('**deshalb** = তাই, **trotzdem** = তবুও, **sonst** = নইলে। এগুলোর ঠিক **পরেই ক্রিয়া** বসে।', '**deshalb** = that is why, **trotzdem** = anyway, **sonst** = or else. The **verb comes right after** them.'),
        g('deshalb|১|1', '[verb|nehme]|২: ক্রিয়া|2: verb', 'ich|৩|3', 'den Bus|৪|4'),
        p('কেন? জার্মান বাক্যে ক্রিয়া সবসময় **দুই নম্বর** জায়গায়। deshalb এক নম্বর জায়গা নিয়ে ফেলেছে, তাই ich ক্রিয়ার **পরে** যায়।', 'Why? In German the verb is always in **second place**. deshalb already takes place one, so ich goes **behind** the verb.'),
        ask('Ich bin krank, trotzdem ___ arbeiten.', 'Ich bin krank, trotzdem ___ arbeiten.', ['gehe ich', 'ich gehe'], 'ঠিক। trotzdem এর পরেই ক্রিয়া।', 'Right. The verb comes right after trotzdem.', 'দুই নম্বর জায়গায় কী বসে?', 'What stands in second place?')),
      U('und, aber, denn, oder আলাদা', 'und, aber, denn, oder are different',
        p('এই চারটা কোনো জায়গা নেয় না, শুধু মাঝখানে জোড়া লাগায়। পরের বাক্যটা একদম স্বাভাবিক থাকে: aber **ich habe** keine Zeit।', 'These four take no place at all; they only connect. The next sentence stays quite normal: aber **ich habe** keine Zeit.')),
      U('weil নাকি deshalb?', 'weil or deshalb?', diff),
      M('ঠিক পরেই ক্রিয়া', 'The verb right after it', t(0), tip),
      M('পরের বাক্য স্বাভাবিক', 'The next sentence stays normal', p('শুধু ৪টা: **und, aber, denn, oder**।', 'Only 4: **und, aber, denn, oder**.'), t(1)),
      B('নিজে বাক্য বানাও', 'Build a sentence yourself',
        p('বলতে চাও: **বৃষ্টি হচ্ছে, তবুও আমরা হাঁটতে যাচ্ছি।**', 'You want to say: **It is raining, but we are going for a walk anyway.**'),
        ol(['বৃষ্টি হচ্ছে = Es regnet, কমা।', 'It is raining = Es regnet, then a comma.'], ['তবুও = **trotzdem**।', 'Anyway = **trotzdem**.'], ['এরপরেই ক্রিয়া, তারপর মানুষ: **gehen wir**।', 'Then the verb, then the person: **gehen wir**.']),
        s('Es regnet, trotzdem [verb|gehen] wir spazieren.', 'বৃষ্টি হচ্ছে, তবুও আমরা হাঁটতে যাচ্ছি।', 'It is raining, but we are going for a walk anyway.')),
    ],
  },

  'a2-indirekt': {
    goal: ['Können Sie mir sagen, wo der Bahnhof [verb|ist]?', 'স্টেশনটা কোথায়, একটু বলবেন?', 'Can you tell me where the station is?'],
    parts: [
      U('ভদ্রভাবে জিজ্ঞেস করা', 'Asking politely',
        s('Wo ist der Bahnhof?', 'স্টেশন কোথায়?', 'Where is the station?'),
        p('এটা ঠিক আছে, তবে একটু সরাসরি। সামনে "একটু বলবেন" লাগালে ভদ্র হয়:', 'This is fine but a bit direct. Put "can you tell me" in front and it is polite:'),
        s('Können Sie mir sagen, wo der Bahnhof [verb|ist]?', 'স্টেশনটা কোথায়, একটু বলবেন?', 'Can you tell me where the station is?'),
        p('খেয়াল করো: **ist** সরে গেছে **একদম শেষে**। weil এর পরে যেমন হয়, ঠিক তেমন।', 'Look: **ist** has moved to the **very end**, just as it does after weil.')),
      U('ob কখন লাগে?', 'When do we need ob?',
        p('প্রশ্নে wo, wann, was থাকলে সেই শব্দটাই থাকে। না থাকলে (উত্তর হ্যাঁ বা না) বসে **ob** = কি না।', 'If the question has wo, wann, was, that word stays. If not (the answer is yes or no), use **ob** = whether.'),
        diff,
        ask('(Hat er Zeit?) Weißt du, ___ er Zeit hat?', '(Hat er Zeit?) Weißt du, ___ er Zeit hat?', ['ob', 'wenn', 'wo'], 'ঠিক। উত্তর হ্যাঁ বা না, তাই ob।', 'Right. The answer is yes or no, so ob.', 'আসল প্রশ্নে কি wo, wann, was আছে?', 'Is there a wo, wann or was in the question?')),
      M('সরাসরি আর ভদ্র, পাশাপাশি', 'Direct and polite side by side', p('শুধু **শুরুগুলো** মুখস্থ করো: **Können Sie mir sagen**, **Wissen Sie** আর **Ich möchte wissen**।', 'Memorise only the **beginnings**: **Können Sie mir sagen**, **Wissen Sie** and **Ich möchte wissen**.'), t(0), tip),
      M('কোন শব্দ দিয়ে জোড়া', 'Which word connects', t(1)),
      B('নিজে বাক্য বানাও', 'Build a sentence yourself',
        p('বলতে চাও: **বাস কখন আসে, জানেন?**', 'You want to say: **Do you know when the bus comes?**'),
        ol(['শুরু: **Wissen Sie,**', 'The beginning: **Wissen Sie,**'], ['প্রশ্নের শব্দ আছে: **wann**।', 'There is a question word: **wann**.'], ['der Bus, তারপর ক্রিয়া শেষে: **kommt**।', 'der Bus, then the verb at the end: **kommt**.']),
        s('Wissen Sie, wann der Bus [verb|kommt]?', 'আপনি কি জানেন বাস কখন আসে?', 'Do you know when the bus comes?')),
    ],
  },
};
