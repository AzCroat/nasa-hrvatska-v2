// src/data/drills/b1/environmentNatureDrill.ts
//
// B1 NATURE AND THE ENVIRONMENT — the drill for the `environment-nature` lesson
// (B1 position 49).
//
// Three modes, nine items each:
//   krajolik — the landscape in sentences: jezera su, dva jezera, tri planine, osam
//              parkova, uvala, slap, špilja, and a for a side-by-side contrast
//   vrijeme  — wind and weather: puše bura, jugo and its headache, suša, poplava, tako
//              jak da, the climate of a region
//   okolis   — talking about protecting it: otpad se odvaja, trebamo + infinitive,
//              zaštita + genitive, više + genitive, kako bismo + participle
//
// Book pages (printed numbers):
//   Razgovarajte s nama! A2–B1 textbook — 15 ("Hrvatska ima kontinentalnu, planinsku i
//   mediteransku klimu.", "Hrvatska ima 8 nacionalnih parkova — 4 na moru i 4 na
//   kopnu."), 18 ("Hrvatska ima očuvanu prirodu."; otok Mljet, Kornati), 36 (more ili
//   planine: "planinski zrak", "može biti jako hladno čak i ljeti"), 48 (Gorski kotar:
//   "Šume čine 63 posto površine."), 63 ("Mladi iz Hrvatske i svijeta rade na zaštiti
//   okoliša"), 80 ("Manje automobila — manje gužve na cestama… i čistiji zrak!"), 93
//   ("Lika se nalazi između tri planine", "Klima je planinska, s puno snijega zimi.",
//   "Krasna priroda… privlači mnoge turiste", "Plitvička jezera su najpoznatiji i
//   najstariji hrvatski nacionalni park"), 100 ("Najveće zemlje najviše zagađuju
//   prirodu."), 106 (records of nature: the longest river, the fastest wind), 125
//   (Dalmatia: "ljeta su topla i suha, a zime vlažne"; Modra špilja).
//
// Where the book and the lesson differ:
//   - The book describes the regions and has one line on protecting nature, but it has
//     no winds and no vocabulary of waste. Bura, jugo, uvala, slap, otpad, spremnik,
//     reciklirati, onečišćenje and klimatske promjene come from the lesson.
//   - The book says "zagađuju prirodu"; the lesson says onečišćenje. Zagađenje and
//     onečišćenje are both standard, and neither is offered as wrong.
//   - The book says "vodopadi" (page 106), the lesson slap; both are standard and never
//     meet in one item. The same goes for mediteranska and sredozemna klima.
//   - The book prints "čistiji zrak"; the comparative čišći is also standard, so no item
//     tests the comparative of čist.
//   - Grammar-order fence: every earlier B1 lesson may be used, including numbers with
//     nouns, kako bismo for purpose (cause-purpose) and tako… da. Nothing from B2.

import type { ModeDrillItem } from '../../../components/practice/ModeDrill';

export const ENVIRONMENT_NATURE_MODE_LABELS: Record<string, string> = {
  krajolik: '🏞️ More, otoci, planine',
  vrijeme: '🌬️ Bura i jugo',
  okolis: '♻️ Čuvamo okoliš',
};

export const ENVIRONMENT_NATURE_DRILL_DATA: ModeDrillItem[] = [
  // ── krajolik ──────────────────────────────────────────────────────────────
  {
    mode: 'krajolik',
    q: 'Plitvička jezera ____ najpoznatiji hrvatski nacionalni park.',
    en: 'The Plitvice Lakes are the best-known Croatian national park.',
    opts: ['su', 'je', 'ste', 'smo'],
    answer: 'su',
    tip: 'Jezera is a plural (neuter: jezero, jezera), so the verb is su. Je would go with one lake. Ste is "you are" and smo is "we are".',
  },
  {
    mode: 'krajolik',
    q: 'Na otoku Mljetu nalaze se dva slana ____ usred šume.',
    en: 'On the island of Mljet there are two saltwater lakes in the middle of a forest.',
    opts: ['jezera', 'jezero', 'jezeru', 'jezerima'],
    answer: 'jezera',
    tip: 'After dva, tri and četiri a neuter noun ends in -a: dva jezera. Jezero is the form after one, jezeru is the dative and locative singular, and jezerima is the dative, locative and instrumental plural.',
  },
  {
    mode: 'krajolik',
    q: 'Lika se nalazi između tri ____: Velebita, Plješivice i Kapele.',
    en: 'Lika lies between three mountains: Velebit, Plješivica and Kapela.',
    opts: ['planine', 'planina', 'planinama', 'planinu'],
    answer: 'planine',
    tip: 'After dva / dvije, tri and četiri a feminine noun ends in -e: tri planine. Planina is the form after five and above (pet planina), planinama is the dative, locative and instrumental plural, and planinu is the accusative singular.',
  },
  {
    mode: 'krajolik',
    q: 'Hrvatska ima osam nacionalnih ____: četiri na moru i četiri na kopnu.',
    en: 'Croatia has eight national parks: four by the sea and four inland.',
    opts: ['parkova', 'parka', 'parkovi', 'parkove'],
    answer: 'parkova',
    tip: 'After five and above the noun is in the genitive plural, and nacionalnih already shows it: osam nacionalnih parkova. Parka is the form after two, three and four, parkovi is the nominative plural, and parkove the accusative plural.',
  },
  {
    mode: 'krajolik',
    q: 'Brod je ušao u malu, mirnu ____ s plažom i tamo se sakrio od vjetra.',
    en: 'The boat entered a small, quiet cove with a beach and sheltered there from the wind.',
    opts: ['uvalu', 'špilju', 'sušu', 'planinu'],
    answer: 'uvalu',
    tip: 'An uvala is a cove, a small bay where a boat can shelter. A špilja is a cave, a suša is a drought, and a planina is a mountain; a boat does not sail into those.',
  },
  {
    mode: 'krajolik',
    q: 'Rijeka Krka pada preko stijena i stvara ____ koji privlače tisuće posjetitelja.',
    en: 'The Krka river drops over the rocks and forms waterfalls that draw thousands of visitors.',
    opts: ['slapove', 'špilje', 'otoke', 'suše'],
    answer: 'slapove',
    tip: 'A slap is a waterfall: water dropping over rock. Špilje are caves, otoci are islands, and suše are droughts; a falling river makes none of them.',
  },
  {
    mode: 'krajolik',
    q: 'Šume čine 63 posto ____ Gorskog kotara.',
    en: 'Forests make up 63 percent of the area of Gorski kotar.',
    opts: ['površine', 'površina', 'površinu', 'površinom'],
    answer: 'površine',
    tip: 'A percentage of something takes the genitive: 63 posto površine. Površina is the nominative, površinu the accusative, površinom the instrumental.',
  },
  {
    mode: 'krajolik',
    q: 'Na otoku Biševu čamcem se ulazi u Modru ____, gdje more svijetli plavo.',
    en: 'On the island of Biševo you enter the Blue Cave by boat; inside, the sea glows blue.',
    opts: ['špilju', 'planinu', 'obalu', 'šumu'],
    answer: 'špilju',
    tip: 'A špilja is a cave; this one is filled by the sea, so you go in by boat. A planina is a mountain, the obala is the coast, and a šuma is a forest; you do not row into any of them.',
  },
  {
    mode: 'krajolik',
    q: 'Ljeti je more toplo, ____ zimi hladno.',
    en: 'In summer the sea is warm, and in winter it is cold.',
    opts: ['a', 'jer', 'ako', 'da'],
    answer: 'a',
    tip: 'A sets two facts side by side as a contrast: toplo ljeti, a hladno zimi. Jer ("because") would make winter the cause, ako is "if", and da does not join two statements like these.',
  },

  // ── vrijeme ───────────────────────────────────────────────────────────────
  {
    mode: 'vrijeme',
    q: 'Danas ____ jaka bura, trajekti ne voze.',
    en: 'A strong bura is blowing today; the ferries are not running.',
    opts: ['puše', 'pada', 'sja', 'ide'],
    answer: 'puše',
    tip: 'Wind blows: puše bura, puše jugo. Pada is for rain and snow (pada kiša), sja is for the sun, and ide is not said of wind.',
  },
  {
    mode: 'vrijeme',
    q: 'Hladan, suh vjetar koji puše sa sjeveroistoka, s kopna prema moru, zove se ____.',
    en: 'The cold, dry wind that blows from the northeast, from the land toward the sea, is called…',
    opts: ['bura', 'jugo', 'maestral', 'suša'],
    answer: 'bura',
    tip: 'The bura is cold, dry and comes from the northeast. The jugo is warm and damp and comes from the south, the maestral is a mild summer breeze from the sea, and a suša is a drought, not a wind.',
  },
  {
    mode: 'vrijeme',
    q: 'Kad puše ____, toplo je i vlažno, a mnoge ljude boli glava.',
    en: 'When the jugo blows it is warm and damp, and many people get a headache.',
    opts: ['jugo', 'bura', 'maestral', 'poplava'],
    answer: 'jugo',
    tip: 'The jugo is the warm, damp south wind, and people blame it for headaches and bad moods. The bura is cold and dry, the maestral is the pleasant summer breeze, and a poplava is a flood.',
  },
  {
    mode: 'vrijeme',
    q: 'Kad se vrijeme naglo promijeni, boli ____ glava i ne mogu raditi.',
    en: 'When the weather changes suddenly I get a headache and cannot work.',
    opts: ['me', 'mi', 'ja', 'sam'],
    answer: 'me',
    tip: 'With boljeti the person is in the accusative: boli me glava. Mi is the dative, ja the nominative, and sam is a helping verb that boli does not take.',
  },
  {
    mode: 'vrijeme',
    q: 'Tri mjeseca nije pala kiša: ____ je uništila velik dio uroda u Slavoniji.',
    en: 'No rain fell for three months: the drought destroyed a large part of the harvest in Slavonia.',
    opts: ['suša', 'poplava', 'bura', 'uvala'],
    answer: 'suša',
    tip: 'A suša (from suh, dry) is a drought: a long time with no rain. A poplava is a flood, the opposite. The bura is a wind, and an uvala is a cove.',
  },
  {
    mode: 'vrijeme',
    q: 'Rijeka se izlila i voda je ušla u kuće: bila je to velika ____.',
    en: 'The river overflowed and water came into the houses: it was a big flood.',
    opts: ['poplava', 'suša', 'bura', 'špilja'],
    answer: 'poplava',
    tip: 'A poplava is a flood: too much water. A suša is too little. The bura is a wind, and a špilja is a cave.',
  },
  {
    mode: 'vrijeme',
    q: 'Vjetar je bio tako jak ____ je katamaran ostao u luci.',
    en: 'The wind was so strong that the catamaran stayed in port.',
    opts: ['da', 'što', 'jer', 'ako'],
    answer: 'da',
    tip: 'Tako + an adjective + da gives the result: tako jak da. Što does not follow tako here, jer would make the catamaran the cause of the wind, and ako is "if".',
  },
  {
    mode: 'vrijeme',
    q: 'U Lici je klima planinska, s puno ____ zimi.',
    en: 'In Lika the climate is a mountain one, with a lot of snow in winter.',
    opts: ['snijega', 'snijeg', 'snijegu', 'snijegom'],
    answer: 'snijega',
    tip: 'Puno takes the genitive: puno snijega. The s before puno does not change that. Snijeg is the nominative and accusative, snijegu the dative and locative, snijegom the instrumental.',
  },
  {
    mode: 'vrijeme',
    q: 'U Dalmaciji su ljeta topla i ____, a zime vlažne.',
    en: 'In Dalmatia the summers are warm and dry, and the winters are wet.',
    opts: ['suha', 'suhe', 'suho', 'suhi'],
    answer: 'suha',
    tip: 'Ljeta is a neuter plural, so the adjective ends in -a, like topla: ljeta su topla i suha. Suhe is feminine plural (zime su suhe), suho is neuter singular, and suhi is masculine plural.',
  },

  // ── okolis ────────────────────────────────────────────────────────────────
  {
    mode: 'okolis',
    q: 'Otpad ____ odvaja u različite spremnike.',
    en: 'Waste is sorted into different containers.',
    opts: ['se', 'je', 'su', 'ga'],
    answer: 'se',
    tip: 'When nobody in particular does it, the verb takes se: otpad se odvaja. Je and su are helping verbs and do not go with the present odvaja, and ga would mean "it" as an object.',
  },
  {
    mode: 'okolis',
    q: 'Trebamo bolje ____ obalu.',
    en: 'We need to protect the coast better.',
    opts: ['zaštititi', 'zaštitimo', 'zaštitili', 'zaštiti'],
    answer: 'zaštititi',
    tip: 'Trebamo + the infinitive: trebamo zaštititi. Zaštitimo is a present form and cannot follow trebamo directly, zaštitili is a participle, and zaštiti is the form for on / ona.',
  },
  {
    mode: 'okolis',
    q: 'Mladi iz Hrvatske i svijeta rade na zaštiti ____.',
    en: 'Young people from Croatia and the world work on protecting the environment.',
    opts: ['okoliša', 'okoliš', 'okolišu', 'okolišem'],
    answer: 'okoliša',
    tip: 'The protection of something is zaštita + the genitive: zaštita okoliša. Okoliš is the nominative and accusative, okolišu the dative and locative, okolišem the instrumental.',
  },
  {
    mode: 'okolis',
    q: 'Trebamo reciklirati više ____.',
    en: 'We need to recycle more plastic.',
    opts: ['plastike', 'plastika', 'plastiku', 'plastikom'],
    answer: 'plastike',
    tip: 'Više takes the genitive: više plastike. Plastika is the nominative, plastiku the accusative, plastikom the instrumental.',
  },
  {
    mode: 'okolis',
    q: 'Recikliramo kako ____ smanjili onečišćenje.',
    en: 'We recycle in order to reduce pollution.',
    opts: ['bismo', 'smo', 'ćemo', 'budemo'],
    answer: 'bismo',
    tip: 'A purpose is kako + the conditional: kako bismo smanjili. Smo would make it the past ("how we reduced"), ćemo cannot stand with the participle smanjili, and budemo is the form for futur II.',
  },
  {
    mode: 'okolis',
    q: 'More je ovdje čisto jer se otpad redovito ____.',
    en: 'The sea is clean here because the waste is taken away regularly.',
    opts: ['odvozi', 'odvoze', 'odvoziti', 'odvozio'],
    answer: 'odvozi',
    tip: 'With se the verb agrees with the thing, and otpad is singular: otpad se odvozi. Odvoze is plural, odvoziti is an infinitive, and odvozio is a participle with no helping verb.',
  },
  {
    mode: 'okolis',
    q: 'Najveće zemlje najviše ____ prirodu.',
    en: 'The biggest countries pollute nature the most.',
    opts: ['zagađuju', 'zagađuje', 'zagađujem', 'zagađivati'],
    answer: 'zagađuju',
    tip: 'The subject zemlje is plural, so the verb is zagađuju. Zagađuje is singular, zagađujem is "I pollute", and zagađivati is the infinitive.',
  },
  {
    mode: 'okolis',
    q: 'Hrvatska ima ____ prirodu. Nema puno zemalja koje to imaju.',
    en: 'Croatia has well-preserved nature. Not many countries have that.',
    opts: ['očuvanu', 'očuvana', 'očuvane', 'očuvanom'],
    answer: 'očuvanu',
    tip: 'Prirodu is the object of ima, in the accusative, and the adjective agrees: očuvanu prirodu. Očuvana is the nominative, očuvane the genitive, očuvanom the instrumental.',
  },
  {
    mode: 'okolis',
    q: 'Ledenjaci se tope, ljeta su sve toplija, a oluje sve jače: to su ____.',
    en: 'Glaciers are melting, summers are getting hotter and storms stronger: this is climate change.',
    opts: ['klimatske promjene', 'nacionalni parkovi', 'spremnici za otpad', 'ekološki proizvodi'],
    answer: 'klimatske promjene',
    tip: 'Klimatske promjene is climate change (a plural in Croatian: to su). Nacionalni parkovi are national parks, spremnici za otpad are waste containers, and ekološki proizvodi are organic products.',
  },
];
