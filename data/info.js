// "Prüfungsinfo" section: free-form info pages written in simple Markdown.
// To add a page, copy one object below and change id, title and md.
// Supported Markdown: ## heading, ### subheading, - bullet, 1. numbered,
// | table | rows |, **bold**, [link text](https://…)
export default [
  {
    id: 'pruefungsguide',
    icon: 'cap',
    de: 'Goethe & telc Prüfungsguide',
    title: { bn: 'Goethe ও telc পরীক্ষা গাইড: A2, B1, B2', en: 'Goethe & telc exam guide: A2, B1, B2' },
    updated: '2026-12-20',
    md: `## এক নজরে
Koblenz-এ থেকে B1 বা B2 দিতে চাইলে **telc** সবচেয়ে সহজ: শহরেই প্রতি মাসে পরীক্ষা হয়, ফি 195 €। **Goethe** দিতে Bonn বা Frankfurt যেতে হবে, দাম বেশি (B1 259 €, B2 289 €), তবে module আলাদা করে দেওয়া যায়।

- **Niederlassungserlaubnis বা Einbürgerung:** B1 লাগে। telc B1 (Zertifikat Deutsch) বা Integrationskurs-এর DTZ B1 সবচেয়ে নিরাপদ।
- **দক্ষ চাকরি বা Ausbildung:** B2 (telc বা Goethe)।
- **ইউনিভার্সিটি:** সাধারণত C1, তাই B2-এর পরে আরও এক ধাপ।
- **A2:** সাধারণত নিজের অগ্রগতি যাচাইয়ের জন্য; বেশিরভাগ অফিসিয়াল কাজে লাগে না।

## Goethe-Zertifikat: A2, B1, B2 এর গঠন
Goethe-Zertifikat-এ চারটি অংশ থাকে: Lesen (পড়া), Hören (শোনা), Schreiben (লেখা), Sprechen (বলা)। প্রতিটি module ১০০ পয়েন্টে মাপা হয়, আর পাস করতে অন্তত **৬০ পয়েন্ট (৬০%)** লাগে। B1 আর B2 **modular**: চাইলে চারটি module একসাথে, অথবা আলাদা আলাদা দিতে পারেন। ফেল করা module শুধু আবার দিলেই চলে।

| Level | Lesen | Hören | Schreiben | Sprechen | মোট সময় (প্রায়) |
|---|---|---|---|---|---|
| A2 | ~30 মিনিট | ~30 মিনিট | ~30 মিনিট | ~15 মিনিট (জোড়ায়) | ~১ ঘণ্টা ৪৫ মিনিট |
| B1 | 65 মিনিট | ~40 মিনিট | 60 মিনিট | ~15 মিনিট (জোড়ায়) | ~৩ ঘণ্টা |
| B2 | 65 মিনিট | ~40 মিনিট | 75 মিনিট | ~15 মিনিট (জোড়ায়) | ~৩ ঘণ্টা ১৫ মিনিট |

- **পয়েন্ট থেকে গ্রেড:** 90–100 sehr gut, 80–89 gut, 70–79 befriedigend, 60–69 ausreichend, 0–59 nicht bestanden ([Goethe result info](https://www.goethe.de/en/m/spr/prf/pes/pab1.html))।
- **B1 module-গুলো:** Lesen-এ blog, email, পত্রিকার লেখা, বিজ্ঞাপন; Schreiben-এ ব্যক্তিগত ও formal email আর একটা forum post (মতামত); Hören-এ ঘোষণা, ছোট বক্তৃতা, radio আলোচনা; Sprechen-এ partner-এর সাথে একসাথে পরিকল্পনা আর একটা ছোট Präsentation ([Goethe B1 info](https://www.goethe.de/ins/jp/de/spr/prf/gzb1/inf.html))।
- **A2:** নিজের সম্পর্কে প্রশ্ন-উত্তর, দৈনন্দিন জীবন নিয়ে কথা, partner-এর সাথে কিছু পরিকল্পনা ([Goethe A2 info](https://www.goethe.de/ins/bo/de/spr/prf/gzsd2/inf.html))। A2 সাধারণত পুরো পরীক্ষা একসাথে দিতে হয় (modular নয়)।
- **B2:** সময়গুলো [Goethe B2 info](https://www.goethe.de/ins/ie/de/spr/prf/gzb2/wi9.html) পাতা থেকে।
- Goethe সার্টিফিকেটের কোনো মেয়াদ শেষের তারিখ লেখা থাকে না। তবে অনেক অফিস (যেমন Einbürgerung বা চাকরি) নতুন সার্টিফিকেট চাইতে পারে।

## telc Deutsch: A2, B1, B2 এর গঠন
telc পরীক্ষা দুই ভাগে হয়: **schriftliche Prüfung** (লিখিত: Lesen, Sprachbausteine, Hören, Schreiben) আর **mündliche Prüfung** (মৌখিক, জোড়ায়)। B1 আর B2-তে পাস করতে লিখিত আর মৌখিক **দুটো অংশেই আলাদাভাবে ৬০%** লাগে। Goethe-র মতো চারটা আলাদা module নয়, তাই পুরো পরীক্ষা একদিনে দিতে হয়।

| পরীক্ষা | লিখিত অংশ | মৌখিক অংশ | Teilprüfung |
|---|---|---|---|
| [telc Deutsch A2](https://telc.net/en/language-examinations/certificate-exams/german/start-german-2-telc-german-a2) | Hören ~20 মিনিট, Lesen 50 মিনিট, Schreiben (২ অংশ) | ~15 মিনিট, প্রস্তুতি নেই | না |
| [telc Deutsch B1](https://www.telc.net/en/language-examinations/certificate-exams/german/certificate-german-telc-german-b1/) | Lesen + Sprachbausteine 90 মিনিট, Hören ~30 মিনিট, Schreiben 30 মিনিট | ~15 মিনিট, আগে 20 মিনিট প্রস্তুতি | হ্যাঁ |
| [telc Deutsch B2](https://telc.net/en/language-examinations/certificate-exams/german/telc-german-b2) | Lesen + Sprachbausteine 90 মিনিট, Hören ~20 মিনিট, Schreiben 30 মিনিট | ~15 মিনিট, আগে 20 মিনিট প্রস্তুতি | হ্যাঁ |
| [DTZ (A2–B1)](https://www.bamf.de/EN/Themen/Integration/ZugewanderteTeilnehmende/Integrationskurse/Abschlusspruefung/abschlusspruefung-node.html) | Hören, Lesen, ছোট চিঠি মিলিয়ে 100 মিনিট | ~15 মিনিট | প্রযোজ্য নয় |

- **Sprachbausteine** (ব্যাকরণ ও শব্দের ফাঁকা পূরণ) শুধু telc-এ আছে, Goethe-তে নেই। এই অংশের জন্য আলাদা অনুশীলন দরকার।
- **Teilprüfung:** B1 থেকে উপরে, লিখিত বা মৌখিক একটা অংশ পাস করলে শুধু ফেল করা অংশটা আবার দেওয়া যায়। এটা একই বা পরের ক্যালেন্ডার বছরের মধ্যে করতে হয় ([telc B1 Übungstest](https://shop.telc.net/media/catalog/product/file/telc_deutsch_b1_zd_uebungstest_1.pdf))।
- **ফলাফল:** telc-এ সাধারণত ৪–৬ সপ্তাহ লাগে। Goethe-তে সাধারণত ২ সপ্তাহের মধ্যে আসে।
- **DTZ:** মূলত Integrationskurs-এর শেষ পরীক্ষা। একই পরীক্ষায় ফল A2 বা B1 আসে। B1 পেতে Sprechen পাস করতে হয়, সাথে Hören+Lesen বা Schreiben-এর অন্তত একটা।
- **telc B1 পয়েন্ট:** মোট 300; লিখিত অংশে অন্তত 135 আর মৌখিক অংশে অন্তত 45 (দুটোই 60%)। গ্রেড: 270–300 sehr gut, 240–269,5 gut, 210–239,5 befriedigend, 180–209,5 ausreichend। B2-তেও একই 60% নিয়ম প্রচলিত, তবে B2-এর পয়েন্ট সংখ্যা অফিসিয়ালভাবে নিশ্চিত করা যায়নি।

## Goethe vs telc: কোনটা কোন কাজে
দুটো সার্টিফিকেটই ALTE-সদস্য প্রতিষ্ঠানের, আর জার্মানিতে Ausländerbehörde, Einbürgerungsbehörde ও চাকরিদাতা সাধারণত দুটোই মানে। পার্থক্য মূলত পরীক্ষার ধরন, দাম আর কোথায় দেওয়া যায় তাতে।

| বিষয় | Goethe-Zertifikat | telc Deutsch |
|---|---|---|
| গঠন | চারটা আলাদা module, প্রতিটিতে ৬০/১০০ | লিখিত + মৌখিক, দুটোতেই ৬০% |
| ফেল করলে | B1/B2: শুধু ফেল করা module আবার | B1/B2: শুধু ফেল করা অংশ আবার |
| বাড়তি অংশ | নেই | Sprachbausteine (ব্যাকরণ) |
| দাম (জার্মানি) | A2 175 €, B1 259 €, B2 289 € | প্রায় 189–209 € (সেন্টার অনুযায়ী) |
| Koblenz-এ? | না, কাছের Goethe-Institut Bonn বা Frankfurt | হ্যাঁ, একাধিক সেন্টার |
| ফলাফল | সাধারণত ২ সপ্তাহ, অনলাইনে সার্টিফিকেট | সাধারণত ৪–৬ সপ্তাহ |

### কোন কাজে কোন লেভেল লাগে
| উদ্দেশ্য | সাধারণত লাগে | কোন পরীক্ষা ভালো |
|---|---|---|
| Niederlassungserlaubnis (স্থায়ী বসবাস) | B1 | DTZ B1, telc B1 বা Goethe B1 |
| Einbürgerung (নাগরিকত্ব) | B1, সাধারণত ৫ বছর বসবাস + Einbürgerungstest | telc B1 সবচেয়ে নিরাপদ; Goethe B1 হলে চারটা module-ই পাস থাকা ভালো |
| সহজ চাকরি | B1 | যেকোনোটা |
| দক্ষ চাকরি, Ausbildung | B2 | telc B2 বা Goethe B2; পেশাভিত্তিক হলে telc B1·B2 Beruf |
| ইউনিভার্সিটি | সাধারণত C1 (কখনো B2) | পরে telc C1 Hochschule, TestDaF বা DSH |

2025 সালের ৩০ অক্টোবর থেকে ৩ বছরের "Turbo-Einbürgerung" বাতিল। কোন সার্টিফিকেট চলবে তা শেষ পর্যন্ত Ausländerbehörde Koblenz বা Einbürgerungsbehörde ঠিক করে, তাই আগে জিজ্ঞেস করে নিন।

## Koblenz ও আশেপাশের পরীক্ষা কেন্দ্র (২০২৭)
Koblenz-এই telc B1 আর B2 প্রায় প্রতি মাসে একাধিকবার হয়, ফি **195 €**। Goethe-এর জন্য সবচেয়ে কাছের কেন্দ্র Goethe-Institut **Bonn**। জনপ্রিয় তারিখগুলো আগেই ভরে যায়, তাই ৪–৬ সপ্তাহ আগে বুক করুন।

| কেন্দ্র | শহর | পরীক্ষা | ফি | 2027-এর তারিখ |
|---|---|---|---|---|
| [iSL Sprachschule](https://isl-sprachschule.de/en/exams/telc-exams.html) | Koblenz | telc A2, B1, DTZ, B2, C1 Hochschule | B1/B2 195 € (দেরিতে +50 €) | B1: 27.01 (পূর্ণ), 10.02, 23.02, 10.03 · B2: 13.01 ও 11.02 (পূর্ণ), 17.02, 11.03 |
| [German Studios Cologne](https://www.germanstudios-cologne.de/en/telc-dates) | Köln | telc A2 (digital), B1, B2 | A2 189 €, B1/B2 199 € | জানুয়ারি–এপ্রিল প্রায় প্রতি সপ্তাহে |
| [iQ Lingua Mainz](https://www.iq-lingua.de/en/language-courses/mainz/telc-exam/) | Mainz | telc B1, B2, C1 | B1/B2 209 € | প্রতি মাসে শনিবার |
| [Goethe-Institut Bonn](https://www.goethe.de/ins/de/de/m/prf.html) | Bonn | Goethe A2, B1, B2 | A2 175 €, B1 259 € (module 82 €), B2 289 € (module 92 €) | প্রতি সপ্তাহে (নির্দিষ্ট তারিখ ওয়েবসাইটে দেখুন) |
| [Goethe-Institut Frankfurt](https://www.goethe.de/ins/de/de/m/prf.html) | Frankfurt | Goethe A2, B1, B2 | Bonn-এর মতোই | Bonn-এর মতোই |

- Goethe-এর দাম সারা জার্মানিতে একই ([Goethe মূল্যতালিকা](https://www.goethe.de/ins/de/de/m/prf/pre.html))। গত ৬ মাসে Goethe-Institut-এ কোর্স করলে ২০% ছাড়।
- Koblenz-এর VHS-তেও telc ও DTZ হতে পারে।
- সিট খালি আছে কিনা প্রতিদিন বদলায়; বুক করার আগে আবার দেখে নিন।

## কীভাবে রেজিস্ট্রেশন করবেন
দুটো পরীক্ষাতেই কেন্দ্রের ওয়েবসাইটে অনলাইনে বুক করে আগে টাকা দিতে হয়। telc নিজে সরাসরি পরীক্ষা নেয় না, লাইসেন্সপ্রাপ্ত ভাষা-স্কুল বা VHS নেয়।

1. **লেভেল ও পরীক্ষা ঠিক করুন:** কী কাজে লাগবে তা আগে দেখুন। নাগরিকত্বের জন্য হলে Ausländerbehörde-কে জিজ্ঞেস করুন কোন সার্টিফিকেট নেবে।
2. **কেন্দ্র বেছে নিন:** telc-এর জন্য কেন্দ্রের পাতায় শহর আর পরীক্ষা ফিল্টার করুন। Goethe-এর জন্য প্রতিটি পরীক্ষার পাতায় "Buchen Sie hier Ihren Prüfungstermin" লিংক আছে।
3. **তারিখ বুক করুন:** নাম, জন্মতারিখ, জন্মস্থান পাসপোর্টের সাথে হুবহু মিলিয়ে লিখুন, কারণ এগুলোই সার্টিফিকেটে ছাপা হবে।
4. **টাকা দিন:** সাধারণত অনলাইনে। iSL Koblenz-এ বাতিল বা তারিখ বদলানো যায় না; পরীক্ষার দিন অসুস্থ হলে ডাক্তারের সার্টিফিকেট দিয়ে 25 €-এ নতুন তারিখ পাওয়া যায়।
5. **শেষ তারিখ মনে রাখুন:** iSL Koblenz-এ পরীক্ষার ~৩ সপ্তাহ আগে, Köln-এ ~২ সপ্তাহ আগে।
6. **পরীক্ষার দিন:** বৈধ পাসপোর্ট বা Aufenthaltstitel সাথে আনুন। মৌখিক পরীক্ষা অনেক সময় লিখিতের পরে একই দিনে হয়।

## ফ্রি অফিসিয়াল অনুশীলন (Modelltest)
Goethe প্রতি লেভেলে পুরো Modellsatz (PDF + উত্তর), Hören-এর অডিও আর অনলাইন training ফ্রি দেয়। telc প্রতি লেভেলে একটা ফ্রি Übungstest PDF দেয়।

| Level | Goethe (ফ্রি) | telc (ফ্রি PDF) |
|---|---|---|
| A2 | [Modellsatz](https://www.goethe.de/pro/relaunch/prf/materialien/A2/A2_Modellsatz_Erwachsene.pdf) · [Übungssatz](https://www.goethe.de/pro/relaunch/prf/materialien/A2/A2_Uebungssatz_Erwachsene.pdf) · [Wortliste](https://www.goethe.de/pro/relaunch/prf/de/Goethe-Zertifikat_A2_Wortliste.pdf) · [Online training](https://bfu.goethe.de/a2_mod_2MX5/) | [Übungstest A2](https://shop.telc.net/media/catalog/product/file/t/e/telc_deutsch_a2_uebungstest_1-1_20241212_5090-b00-010107.pdf) |
| B1 | [Modellsatz](https://www.goethe.de/pro/relaunch/prf/materialien/B1/b1_modellsatz_erwachsene.pdf) · [Übungssatz](https://www.goethe.de/pro/relaunch/prf/materialien/B1/B1_Uebungssatz_Erwachsene.pdf) · [Wortliste](https://www.goethe.de/pro/relaunch/prf/de/Goethe-Zertifikat_B1_Wortliste.pdf) · [Online training](https://bfu.goethe.de/b1_mod/index.php) | [Übungstest B1](https://shop.telc.net/media/catalog/product/file/telc_deutsch_b1_zd_uebungstest_1.pdf) |
| B2 | [Modellsatz](https://www.goethe.de/pro/relaunch/prf/materialien/B2/b2_modellsatz_erwachsene.pdf) · [Online training](https://bfu.goethe.de/b2_mod_2MX6/index.php) | [Übungstest B2](https://shop.telc.net/media/catalog/product/file/201904225023B00010201BiB.pdf) |

- সব Goethe প্রস্তুতি এক জায়গায়: [Goethe Prüfungstrainings](https://www.goethe.de/de/spr/prf/ueb.html)। Sprechen-এর উদাহরণ ভিডিওও ওই পাতাগুলোতে আছে।

## যা নিশ্চিত করা যায়নি
- Goethe-Institut Bonn ও Frankfurt-এর 2027-এর নির্দিষ্ট তারিখ।
- iQ Lingua Mainz ও VHS Koblenz-এর 2027-এর তারিখ।
- Koblenz-এ telc A2 ও DTZ-এর তারিখ ও ফি।
- telc B2-এর নির্দিষ্ট পয়েন্ট সংখ্যা, আর telc A2-এর পাস নিয়ম।
- ফি নতুন বছরে বাড়তে পারে; উপরের দাম ডিসেম্বর 2026-এ দেখা।`,
  },
];
