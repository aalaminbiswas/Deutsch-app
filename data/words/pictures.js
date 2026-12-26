// Pictures for the backs of the flashcards. Only words that a picture really shows are listed:
// a vague picture would teach a wrong meaning. The key is the word without its article.
const PICTURES = `
Lebenslauf 📄|Termin 📅|Geschenk 🎁|Schlüssel 🔑|Schlafzimmer 🛏️|Badezimmer 🛁|Bahnhof 🚉|Rechnung 🧾|Passwort 🔐|Hochzeit 💒|Geburtstag 🎂
Bildschirm 🖥️|Zeitschrift 📰|Dürre 🏜️|Kassenbon 🧾|Tüte 🛍️|Mantel 🧥|Kleid 👗|Überschwemmung 🌊|Tablette 💊|Fieber 🤒|Erkältung 🤧|Aufzug 🛗
Fahrkarte 🎫|Haltestelle 🚏|Flughafen ✈️|Koffer 🧳|Ampel 🚦|Konzert 🎤|Gepäck 🧳|Musikinstrument 🎸|Speisekarte 📋|Gemüse 🥦|Getränk 🥤|Gewitter ⛈️
Temperatur 🌡️|Frühling 🌷|Sommer ☀️|Herbst 🍂|Winter ❄️|Reisepass 🛂|Geldautomat 🏧|Impfung 💉|Krankenwagen 🚑|Tastatur ⌨️|Drucker 🖨️
Akku 🔋|Theaterstück 🎭|Eintrittskarte 🎟️|Freibad 🏊|Fitnessstudio 🏋️|Glühbirne 💡|Handgepäck 🎒|Dieb 🥷|Karton 📦|Vase 🏺|Spielzeug 🧸
Puppe 🪆|Geldbörse 👛|Künstler 🧑‍🎨|Messer 🔪|Schüssel 🥣|Dose 🥫|Dessert 🍰|Mikrofon 🎤|Sänger 🧑‍🎤|Richter 🧑‍⚖️|Kuss 💋|Muskel 💪|Pflaster 🩹
Spritze 💉|Couch 🛋️|Fußgänger 🚶|Tankstelle ⛽|Nebel 🌫️|Bauernhof 🚜|Landwirt 🧑‍🌾|Mücke 🦟|Gebirge 🏔️|Mechaniker 🧑‍🔧|Wanderung 🥾|Bluse 👚
Orchester 🎻|Hammer 🔨|Steckdose 🔌|Stecker 🔌|Abfalleimer 🗑️|Kugelschreiber 🖊️|Ordner 📁|Brücke 🌉|Briefumschlag ✉️|Boot ⛵
Insel 🏝️|Eisenbahn 🚂|Buchhandlung 📚|Wissenschaftler 🧑‍🔬|Labor 🧪|Bleistift ✏️|Lift 🛗|Alphabet 🔤|Ballett 🩰|Frucht 🍎|Weltmeister 🏆|Kneipe 🍻
Festplatte 💾|Strumpf 🧦|Nadel 🪡|Lkw 🚚|Laster 🚚|Lippe 👄|Pille 💊|Würfel 🎲|Schwangerschaft 🤰|Creme 🧴|Büchse 🥫|Alkohol 🍷
Statistik 📊|Grafik 📈|Tabelle 📊|Notruf 🆘|Kreis ⭕
schlafen 😴|essen 🍽️|trinken 🥤|lesen 📖|schreiben ✍️|laufen 🏃|gehen 🚶|sehen 👀|anrufen 📞|einkaufen 🛒|bezahlen 💳|denken 🤔|müde 🥱|kochen / backen 🧑‍🍳
Rad fahren 🚴|wandern 🥾|es regnet 🌧️|es schneit 🌨️|bewölkt ☁️|verliebt 😍|heiraten 💍|wütend auf 😡|traurig über 😢|überrascht 😮|joggen 🏃|trainieren 🏋️
tropfen 💧|reparieren 🔧|zelten ⛺|klatschen 👏|küssen 😘|giftig ☠️|geheim 🤫|staubsaugen 🧹|nähen 🧵|tauchen 🤿|schwanger 🤰
feiern 🎉|impfen 💉|lügen 🤥|schminken 💄|rasieren 🪒|stoppen 🛑|parken 🅿️|tanken ⛽|aufwachen ⏰|stumm 🤐|betrunken 🥴|sparen 🐖
Daumen drücken 🤞|Keine Ahnung. 🤷|Mir ist kalt. 🥶|scharf 🌶️|donnern ⛈️|erschöpft 😩|vegetarisch 🥗|lecker 😋|dankbar 🙏`;

const byWord = new Map(PICTURES.trim().split(/[|\n]/).map((x) => { const at = x.lastIndexOf(' '); return [x.slice(0, at), x.slice(at + 1)]; }));
export const PICTURED = [...byWord.keys()];
export const pictureOf = (head) => byWord.get(head.replace(/^(der|die|das)\s/, '')) || '';
