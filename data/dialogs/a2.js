export default {
  'a2-v-familie': {
    title: { bn: 'পরিবারের ছবি', en: 'A family photo' },
    lines: [
      ['Mia', 'Wer ist das auf dem Foto?', 'ছবিতে এটা কে?', 'Who is that in the photo?'],
      ['du', 'Das ist meine Schwester mit ihrem Mann.', 'এটা আমার বোন আর তার স্বামী।', 'That is my sister with her husband.'],
      ['Mia', 'Schön! Wo war die Hochzeit?', 'সুন্দর! বিয়েটা কোথায় হয়েছিল?', 'Lovely! Where was the wedding?'],
      ['du', 'Die Hochzeit war in Dhaka.', 'বিয়েটা ঢাকায় হয়েছিল।', 'The wedding was in Dhaka.'],
      ['Mia', 'Hast du noch mehr Geschwister?', 'তোমার কি আরও ভাইবোন আছে?', 'Do you have any more brothers or sisters?'],
      ['du', 'Ja, ich habe noch einen Bruder.', 'হ্যাঁ, আমার আরও এক ভাই আছে।', 'Yes, I also have a brother.'],
      ['Mia', 'Und ist er auch verheiratet?', 'সে-ও কি বিবাহিত?', 'And is he married too?'],
      ['du', 'Nein, er ist noch ledig.', 'না, সে এখনো অবিবাহিত।', 'No, he is still single.'],
    ],
    q: [
      { q: 'Wer ist auf dem Foto?', options: ['Die Schwester und ihr Mann', 'Die Eltern', 'Der Bruder'], answer: 0 },
      { q: 'Wo war die Hochzeit?', options: ['In Dhaka', 'In Berlin', 'In Köln'], answer: 0 },
    ],
  },
  'a2-v-essen': {
    title: { bn: 'রেস্তোরাঁয়', en: 'At the restaurant' },
    lines: [
      ['Kellner', 'Guten Abend! Haben Sie reserviert?', 'শুভ সন্ধ্যা! আপনি কি বুক করেছেন?', 'Good evening! Do you have a reservation?'],
      ['du', 'Ja, einen Tisch für zwei Personen.', 'হ্যাঁ, দুজনের জন্য একটা টেবিল।', 'Yes, a table for two.'],
      ['Kellner', 'Hier bitte. Was möchten Sie trinken?', 'এই যে। কী পান করবেন?', 'Here you are. What would you like to drink?'],
      ['du', 'Ich hätte gern ein Wasser, bitte.', 'আমাকে একটা পানি দিন, প্লিজ।', 'I would like a water, please.'],
      ['Kellner', 'Und was möchten Sie essen?', 'আর কী খাবেন?', 'And what would you like to eat?'],
      ['du', 'Haben Sie auch vegetarische Gerichte?', 'আপনাদের কি নিরামিষ খাবারও আছে?', 'Do you have vegetarian dishes too?'],
      ['Kellner', 'Natürlich, hier auf der zweiten Seite.', 'অবশ্যই, এই দ্বিতীয় পাতায়।', 'Of course, here on the second page.'],
      ['du', 'Danke. Dann nehme ich die Suppe.', 'ধন্যবাদ। তাহলে আমি স্যুপটা নেব।', "Thanks. Then I'll have the soup."],
    ],
    q: [
      { q: 'Für wie viele Personen ist der Tisch?', options: ['Für zwei', 'Für drei', 'Für vier'], answer: 0 },
      { q: 'Was nimmt der Gast?', options: ['Die Suppe', 'Das Hähnchen', 'Ein Eis'], answer: 0 },
    ],
  },
};
