// src/data/drills/b1/genitiveDeepDrill.ts
//
// B1 THE GENITIVE: POSSESSION AND ABSENCE — the drill for the `genitive-deep` lesson
// (B1 position 21).
//
// Three modes (nine, ten and nine items):
//   pripada   — whose and of what: the owner or the object in the genitive, a first
//               name with a surname or a title, the owner that keeps its genitive when
//               the first noun changes case, and Marinova against a bare name
//   nema      — what is missing, what is here and how much: nema, evo / eno with a noun
//               and with a short pronoun, pun, puno, malo, dosta, manje
//   prijedlog — the prepositions of the book's list: iznad, ispod, ispred, iza, kraj,
//               oko, izvan, with umjesto and bez; and telling them from their twins
//               that take the instrumental (nad, pod, pred, za)
//
// Book pages (printed numbers):
//   Razgovarajte s nama! A2–B1 textbook — 33 ("Marinova i Tanjina vikendica je blizu
//   Ogulina"), 52 ("dosta novca te dosta vremena za odmor"), 63 ("rade na zaštiti
//   okoliša", "Hrvatska matica iseljenika", "u Arboretumu kraj Dubrovnika"), 67 ("Nema
//   susjeda!"), 68 ("mnogo prostora", "nema vrta"), 80 ("Manje automobila — manje gužve
//   na cestama"), 81 ("O, evo, stiže nam tramvaj", "I ti si bez auta?!"), 88 ("Molim
//   samo malo mjesta"), 90 ("Bio je pun eura!", "Na sjedalu pokraj mojega sjedala"), 93
//   ("s puno snijega zimi", "oko Plitvičkih jezera", "Nikola Tesla… rođen je u Lici"),
//   113 ("za veću plaću bez prijatelja"), 123 ("Split se ponosi… Dioklecijanovom
//   palačom"), 126 (the contents of lesson 7: genitiv imenica, funkcije genitiva,
//   genitiv pripadnosti i objekta, evo, eto, eno + genitiv), 128 ("Stol mi je uvijek pun
//   papira i knjiga", "u restauriranju dvorca Eltz"), 131 ("dvorac poznate obitelji,
//   život ovog kraja"), 132 ("ne može živjeti bez nje", "Sjedim iza njega"), 137 ("Što
//   je iznad pisaćeg stola?"; "iznad, ispod, ispred, iza, blizu, kraj, pokraj, pored,
//   između, izvan, kod, oko… + GENITIV"; "EVO, ETO, ENO + GENITIV. Eno moje drage
//   Klare!"), 138 ("svjetska prvakinja u bacanju kladiva"), 145 ("Umjesto toga"), 155
//   ("Izvan Hrvatske živi oko dva milijuna Hrvata"), 156 ("U šupi iza kuće").
//
// Where the book and the lesson differ:
//   - The book teaches the whole genitive in one lesson (7): nouns, adjectives, the
//     time genitive, the odd plurals and the verbs. The course splits these over the
//     next lessons, so this drill keeps to nouns and to the uses.
//   - The lesson's table of prepositions is od, do, iz, bez, kod, za, s, blizu. The A1
//     drills already cover those. The book's list on page 137 (iznad, ispod, ispred,
//     iza, kraj, izvan, oko…) is the new material here; the lesson only shows oko and
//     umjesto in its examples. The lesson's za + genitive (za života) is not drilled.
//   - The lesson teaches numbers here (five and up, two to four). Numbers have their
//     own lesson three places later, so no item needs a number.
//   - Both the lesson and the book give evo, eto, eno + genitive. A nominative is also
//     standard after them (Evo ti knjiga), so a nominative is never offered as wrong in
//     those items; the wrong options are the dative, the accusative and the
//     instrumental. Evo and eto are never set against each other.
//   - The lesson says a single name usually takes the possessive adjective (Anin
//     ključ); the book prints Marinova i Tanjina vikendica. The bare genitive of one
//     name (vikendica Marina) and the colloquial od are not offered as wrong.
//   - Also never offered as wrong: novaca beside novca; pred, pod, nad and za where the
//     noun form does not decide (pred hotelom is as good as ispred hotela, so the item
//     gives hotela); kraj, pokraj, pored and blizu against one another; Ima li tko
//     beside Ima li koga; the accusative after nemam (Nemam auto).
//   - Grammar-order fence: the instrumental and ponositi se were taught earlier and
//     are used as the wrong road. Adjectives stand only in the given text, already in
//     their form; no item asks for an adjective ending. Plurals are regular only
//     (susjeda, iseljenika, prijatelja, jezera). No numbers, no time in the genitive,
//     no sjećati se or bojati se, no zbog (cause-purpose comes later), no koji.

import type { ModeDrillItem } from '../../../components/practice/ModeDrill';

export const GENITIVE_DEEP_MODE_LABELS: Record<string, string> = {
  pripada: '🏰 Čiji? Čega?',
  nema: '👉 Nema, evo, puno',
  prijedlog: '📍 Iznad, ispod, umjesto',
};

export const GENITIVE_DEEP_DRILL_DATA: ModeDrillItem[] = [
  // ── pripada ───────────────────────────────────────────────────────────────
  {
    mode: 'pripada',
    q: 'Mladi volonteri rade na zaštiti ____.',
    en: 'The young volunteers work on protecting the environment.',
    opts: ['okoliša', 'okoliš', 'okolišu', 'okolišem'],
    answer: 'okoliša',
    tip: 'The protection "of" something: the second noun goes in the genitive, okoliš → okoliša. Okoliš is the nominative. Okolišu would copy the locative of zaštiti, and okolišem is the instrumental.',
  },
  {
    mode: 'pripada',
    q: 'Klara želi sudjelovati u restauriranju ____ Eltz.',
    en: 'Klara wants to take part in the restoration of Eltz Castle.',
    opts: ['dvorca', 'dvorac', 'dvorcu', 'dvoraca'],
    answer: 'dvorca',
    tip: 'The restoration of the castle: genitive singular, dvorac → dvorca (the a drops out). Dvorac is the nominative. Dvorcu would copy the locative of restauriranju, and dvoraca is the genitive plural, but Eltz is one castle.',
  },
  {
    mode: 'pripada',
    q: 'U Lici je rodna kuća Nikole ____.',
    en: 'In Lika there is the house where Nikola Tesla was born.',
    opts: ['Tesle', 'Tesla', 'Tesli', 'Teslu'],
    answer: 'Tesle',
    tip: 'Both the first name and the surname of the owner go in the genitive, and a man’s name in -a changes like žena: Nikole Tesle. Tesla is the nominative, Tesli the dative and Teslu the accusative.',
  },
  {
    mode: 'pripada',
    q: 'Vikendica pripada Marinu. Kako se to obično kaže?',
    en: 'The weekend house belongs to Marin. How is that usually said?',
    opts: ['Marinova vikendica', 'vikendica Marin', 'Marinu vikendica', 'Marinom vikendica'],
    answer: 'Marinova vikendica',
    tip: 'With one single name Croatian usually makes a possessive adjective: Marin → Marinova vikendica. Vikendica Marin leaves the owner in the nominative. Marinu is the dative and Marinom the instrumental; neither shows an owner.',
  },
  {
    mode: 'pripada',
    q: 'Ovo je ured ____ Horvata.',
    en: 'This is Mr. Horvat’s office.',
    opts: ['gospodina', 'gospodin', 'gospodinu', 'gospodinov'],
    answer: 'gospodina',
    tip: 'When the owner is two words, both go in the genitive: gospodina Horvata. Gospodin is the nominative and gospodinu the dative. A possessive adjective like gospodinov works only for a single word and cannot stand before Horvata.',
  },
  {
    mode: 'pripada',
    q: 'Volonterski program organizira Hrvatska matica ____.',
    en: 'The volunteer program is organized by the Croatian Heritage Foundation (word for word: the Croatian center of emigrants).',
    opts: ['iseljenika', 'iseljenici', 'iseljenike', 'iseljenicima'],
    answer: 'iseljenika',
    tip: 'A center "of" many people: genitive plural, iseljenici → iseljenika. Iseljenici is the nominative plural, iseljenike the accusative, and iseljenicima the dative, locative or instrumental.',
  },
  {
    mode: 'pripada',
    q: 'Novinarka i pisac razgovaraju o životu ____.',
    en: 'The journalist and the writer are talking about the life of a boy.',
    opts: ['dječaka', 'dječak', 'dječaku', 'dječakom'],
    answer: 'dječaka',
    tip: 'Životu is in the locative after o, but the owner does not follow it: the owner stays in the genitive, dječak → dječaka. Dječaku would copy the locative. Dječak is the nominative and dječakom the instrumental.',
  },
  {
    mode: 'pripada',
    q: 'Split se ponosi palačom cara ____.',
    en: 'Split is proud of the palace of Emperor Diocletian.',
    opts: ['Dioklecijana', 'Dioklecijan', 'Dioklecijanom', 'Dioklecijanu'],
    answer: 'Dioklecijana',
    tip: 'Palačom is in the instrumental after ponositi se, but the owner keeps the genitive: cara Dioklecijana. Dioklecijanom would copy the instrumental. Dioklecijan is the nominative and Dioklecijanu the dative.',
  },
  {
    mode: 'pripada',
    q: 'Ivana Brkljačić je svjetska prvakinja u bacanju ____.',
    en: 'Ivana Brkljačić is the world champion in the hammer throw.',
    opts: ['kladiva', 'kladivo', 'kladivu', 'kladivom'],
    answer: 'kladiva',
    tip: 'The throwing "of" the hammer: the thing thrown goes in the genitive, kladivo → kladiva. Kladivo is the nominative or accusative. Kladivu would copy the locative of bacanju, and kladivom is the instrumental.',
  },

  // ── nema ──────────────────────────────────────────────────────────────────
  {
    mode: 'nema',
    q: 'Elanina kuća iz snova je kućica na stablu. Nema ____!',
    en: 'Elana’s dream house is a little tree house. No neighbors!',
    opts: ['susjeda', 'susjedi', 'susjede', 'susjedima'],
    answer: 'susjeda',
    tip: 'Nema always takes the genitive, here in the plural: susjedi → susjeda. Susjedi is the nominative plural, susjede the accusative, and susjedima the dative, locative or instrumental.',
  },
  {
    mode: 'nema',
    q: 'Stan je jeftiniji od kuće, ali u njemu nema ____.',
    en: 'An apartment is cheaper than a house, but it has no yard.',
    opts: ['vrta', 'vrt', 'vrtu', 'vrtom'],
    answer: 'vrta',
    tip: 'What is missing goes in the genitive after nema: vrt → vrta. Vrt is the nominative, the form English leads you to. Vrtu is the locative and vrtom the instrumental.',
  },
  {
    mode: 'nema',
    q: 'Marin gleda preko ulice: „Eno moje drage ____!“',
    en: 'Marin looks across the street: "There is my dear Klara!"',
    opts: ['Klare', 'Klaru', 'Klari', 'Klarom'],
    answer: 'Klare',
    tip: 'The pointing words evo, eto and eno take the genitive: Eno Klare. Klaru is the accusative, the case English "there is" seems to ask for. Klari is the dative and Klarom the instrumental.',
  },
  {
    mode: 'nema',
    q: 'Gdje je Marin? — ____, upravo ulazi u dvorište.',
    en: 'Where is Marin? — There he is, he is just coming into the yard.',
    opts: ['Eno ga', 'Eno mu', 'Eno njemu', 'Eno njim'],
    answer: 'Eno ga',
    tip: 'After eno a pronoun takes its short genitive form: on → ga, Eno ga. Mu and njemu are the dative, and njim is the instrumental, which needs a preposition like s.',
  },
  {
    mode: 'nema',
    q: 'Trebaš olovku? Imam je u ruci i dajem ti je: „____ olovke!“',
    en: 'Do you need a pencil? I have one in my hand and I am giving it to you: "Here is a pencil!"',
    opts: ['Evo', 'Eno', 'Nema', 'Kod'],
    answer: 'Evo',
    tip: 'Evo points at something right here by the speaker. Eno points at something far from both people. Nema would say there is no pencil, and kod is a preposition ("at") that cannot hand anything over.',
  },
  {
    mode: 'nema',
    q: 'Tanjin stol je uvijek pun ____ i knjiga.',
    en: 'Tanja’s desk is always full of papers and books.',
    opts: ['papira', 'papiri', 'papire', 'papirima'],
    answer: 'papira',
    tip: 'Pun ("full of") takes the genitive, here the plural: papiri → papira, like knjiga next to it. Papiri is the nominative plural, papire the accusative, and papirima the instrumental that English "with" might suggest.',
  },
  {
    mode: 'nema',
    q: 'Manje automobila znači manje ____ na cestama.',
    en: 'Fewer cars means less congestion on the roads.',
    opts: ['gužve', 'gužva', 'gužvu', 'gužvom'],
    answer: 'gužve',
    tip: 'Manje and više work like puno and malo: the thing counted or measured goes in the genitive, gužva → gužve. Gužva is the nominative, gužvu the accusative and gužvom the instrumental.',
  },
  {
    mode: 'nema',
    q: 'U Lici je klima planinska, s puno ____ zimi.',
    en: 'In Lika the climate is a mountain one, with a lot of snow in winter.',
    opts: ['snijega', 'snijegom', 'snijeg', 'snijegu'],
    answer: 'snijega',
    tip: 'The quantity word decides the case, not the preposition before it: puno + genitive, snijeg → snijega. Snijegom would follow s if puno were not there. Snijeg is the nominative and snijegu the locative.',
  },
  {
    mode: 'nema',
    q: 'Daniel želi dobar posao, dosta ____ i dosta vremena za odmor.',
    en: 'Daniel wants a good job, enough money and enough time to rest.',
    opts: ['novca', 'novac', 'novcu', 'novcem'],
    answer: 'novca',
    tip: 'Dosta ("enough") is a quantity word and takes the genitive: novac → novca, like vremena after the second dosta. Novac is the nominative or accusative, which želi alone would take. Novcu is the dative and novcem the instrumental.',
  },
  {
    mode: 'nema',
    q: 'U punom tramvaju kažemo „Samo malo!“ To znači: molim samo malo ____.',
    en: 'In a full streetcar we say "Samo malo!" It means: just a little room, please.',
    opts: ['mjesta', 'mjesto', 'mjestu', 'mjestom'],
    answer: 'mjesta',
    tip: 'Malo + genitive: mjesto → mjesta. Mjesto is the nominative or accusative, which molim alone would take, but the quantity word comes first. Mjestu is the locative and mjestom the instrumental.',
  },

  // ── prijedlog ─────────────────────────────────────────────────────────────
  {
    mode: 'prijedlog',
    q: 'Slika visi ____ pisaćeg stola.',
    en: 'The picture hangs above the desk.',
    opts: ['iznad', 'nad', 'na', 'u'],
    answer: 'iznad',
    tip: 'Pisaćeg stola is in the genitive, and "above" with the genitive is iznad. Nad means the same but takes the instrumental: nad pisaćim stolom. Na and u would need the locative here, and neither means "above".',
  },
  {
    mode: 'prijedlog',
    q: 'Kofer je bio ispod ____, ne na njemu.',
    en: 'The suitcase was under the seat, not on it.',
    opts: ['sjedala', 'sjedalom', 'sjedalu', 'sjedalo'],
    answer: 'sjedala',
    tip: 'Ispod takes the genitive: sjedalo → sjedala. Sjedalom is the instrumental, which goes with the shorter pod (pod sjedalom). Sjedalu is the locative that follows na, and sjedalo is the nominative.',
  },
  {
    mode: 'prijedlog',
    q: 'Taksi vas čeka ____ hotela.',
    en: 'The taxi is waiting for you in front of the hotel.',
    opts: ['ispred', 'pred', 'na', 'uz'],
    answer: 'ispred',
    tip: 'Hotela is in the genitive, so "in front of" is ispred. Pred means the same but takes the instrumental: pred hotelom. Na would need the locative (na hotelu, on top of it), and uz takes the accusative (uz hotel).',
  },
  {
    mode: 'prijedlog',
    q: 'Šupa nije ispred kuće, nego ____ nje, u vrtu.',
    en: 'The shed is not in front of the house but behind it, in the yard.',
    opts: ['iza', 'za', 'kroz', 'uz'],
    answer: 'iza',
    tip: 'Nje is the genitive of ona, and "behind" with the genitive is iza. Za in this sense takes the instrumental (za njom). Kroz and uz take the accusative (kroz nju, uz nju) and mean "through" and "alongside".',
  },
  {
    mode: 'prijedlog',
    q: 'Tom danas ne ide autom. ____ auta uzima tramvaj.',
    en: 'Tom is not going by car today. Instead of the car, he is taking the streetcar.',
    opts: ['Umjesto', 'Kod', 'Između', 'Iznad'],
    answer: 'Umjesto',
    tip: 'Umjesto means "instead of" and takes the genitive: umjesto auta. Kod means "at", između "between" (it needs two things) and iznad "above"; all three take the genitive too, but none of them swaps one thing for another.',
  },
  {
    mode: 'prijedlog',
    q: 'Ljudi radije rade za manju plaću s prijateljima nego za veću plaću bez ____.',
    en: 'People would rather work for lower pay with friends than for higher pay without friends.',
    opts: ['prijatelja', 'prijateljima', 'prijatelje', 'prijatelji'],
    answer: 'prijatelja',
    tip: 'Bez always takes the genitive, here the plural: prijatelji → prijatelja. Prijateljima is the instrumental that went with s earlier in the sentence; bez does not copy it. Prijatelje is the accusative and prijatelji the nominative.',
  },
  {
    mode: 'prijedlog',
    q: 'Turisti najviše dolaze u kraj oko Plitvičkih ____.',
    en: 'Most tourists come to the area around the Plitvice Lakes.',
    opts: ['jezera', 'jezero', 'jezerima', 'jezeru'],
    answer: 'jezera',
    tip: 'Oko ("around") takes the genitive, and Plitvičkih shows the plural: jezera. Jezero is the nominative singular. Jezerima is the locative plural you know from na Plitvičkim jezerima, and jezeru is the locative singular.',
  },
  {
    mode: 'prijedlog',
    q: '____ Hrvatske živi oko dva milijuna Hrvata.',
    en: 'About two million Croats live outside Croatia.',
    opts: ['Izvan', 'Iz', 'Između', 'Ispod'],
    answer: 'Izvan',
    tip: 'Izvan means "outside" and takes the genitive: izvan Hrvatske. Iz means "out of, from" and goes with coming, not with living. Između ("between") needs two things, and ispod means "under".',
  },
  {
    mode: 'prijedlog',
    q: 'Volonteri su radili u Arboretumu kraj ____.',
    en: 'The volunteers worked at the Arboretum near Dubrovnik.',
    opts: ['Dubrovnika', 'Dubrovnik', 'Dubrovniku', 'Dubrovnikom'],
    answer: 'Dubrovnika',
    tip: 'Kraj ("next to, near") takes the genitive: kraj Dubrovnika. Dubrovniku would copy the locative of u Arboretumu, but the nearer preposition decides. Dubrovnik is the nominative and Dubrovnikom the instrumental.',
  },
];
