// src/data/drills/b1/aspectImperfectiveDrill.ts
//
// B1 THE IMPERFECTIVE — the drill for the `aspect-imperfective` lesson
// (B1 position 6).
//
// Three modes, nine items each:
//   traje  — still going on at a given moment, now or in the past: upravo and sada in
//            the present, još uvijek, već + a stretch of time
//   proces — the process and not the result: how long it lasted, what was tried and
//            not finished, a process planned for the future
//   navika — reading the nesvršeni verb as a habit, as "used to" and as something that
//            is always true
//
// Book pages (printed numbers):
//   Razgovarajte s nama! A2–B1 textbook — 63 ("Mladi… rade na zaštiti okoliša, uređuju
//   botaničke vrtove"), 64 (the box GLAGOLSKI VID: "Nesvršenim glagolima izražava se
//   RADNJA U PROCESU, u trajanju", and the pairs piti — popiti, pisati — napisati, učiti
//   — naučiti, uređivati — urediti), 81 ("Tom upravo čeka tramvaj", "Sandra joj pokazuje
//   grad"), 90 ("Malo sam razmišljala: što da radim?"), 91 (the two columns Nesvršeni
//   glagoli / Svršeni glagoli: razmišljati — razmisliti, vraćati se — vratiti se, raditi
//   — napraviti / uraditi), 113 ("Imaju mnogo prijatelja i s njima se viđaju i izvan
//   ureda"), 114 ("Tom i Sandra vraćaju se kasno s posla"), 124 ("Anita je (jučer) čitala
//   knjigu": a process that lasted, and we do not know whether it reached its end;
//   "Anita će (sutra) čitati knjigu"; the pair viđati se — vidjeti se), 128 ("Što radiš?
//   Pospremaš?"), 130 (često, ponekad, rijetko, svaki dan; "Vrijeme liječi sve rane"),
//   133 (Pavao Pavličić: "Kad sam bio dječak, pokušavao sam pisati", "Za domaću zadaću
//   pisao sam pjesmice", "u kino smo išli jedanput tjedno", "Penjali smo se po drveću",
//   "U gimnaziji sam igrao košarku", "svirao sam violinu, četiri godine").
//
// Where the book and the lesson differ:
//   - The book gives one definition (a process, something lasting) and no list of uses.
//     The four rules (habit, background, general truth, attempt) and the trigger words
//     come from the lesson; the book supplies the sentences.
//   - The lesson says uvijek, često and svaki dan "almost always" take the nesvršeni
//     verb. The book prints svršeni presents for habits: "Kada volontiram, uvijek naučim
//     nešto novo" (65), "Svatko ponekad pročita neki članak" (135). Both are standard,
//     so no item sets the two aspects against each other in a habit. The navika mode
//     asks what a nesvršeni verb says; its two gap items are forced by a stretch of time
//     (godinama, cijelo ljeto), not by the habit word.
//   - The lesson teaches "I was doing X when Y happened" with the nesvršeni verb. A
//     svršeni verb is also standard there with another meaning (Kad si nazvao, skuhao
//     sam ručak), and both aspects occur after dok. So the gap items never rest on kad
//     or dok alone: they carry još uvijek or već + a stretch of time.
//   - Deliberately never offered as wrong: a svršeni verb after bare još (it also means
//     "more": još je popila kavu), a svršeni past after upravo (upravo je pročitao = has
//     just read), a svršeni present after uvijek, često, svaki dan or svaki put kad.
//   - Grammar-order fence: the svršeni partners offered as wrong are ones the learner
//     already knows as pairs from A2 and from the book's lists; no item asks what a
//     prefix means (verb-prefixes is two lessons later). No futur II, no čim / dok ne
//     (time-clauses), no ako. Nothing from B2: no negated command, no aspect after
//     početi or prestati, no building of -ivati / -avati verbs. Habit items use subotom,
//     not svake subote (time-genitive comes later).

import type { ModeDrillItem } from '../../../components/practice/ModeDrill';

export const ASPECT_IMPERFECTIVE_MODE_LABELS: Record<string, string> = {
  traje: '⏳ Još traje',
  proces: '🔨 Proces, ne rezultat',
  navika: '🔁 Navika i pravilo',
};

export const ASPECT_IMPERFECTIVE_DRILL_DATA: ModeDrillItem[] = [
  // ── traje ─────────────────────────────────────────────────────────────────
  {
    mode: 'traje',
    q: 'Tom je na stanici. Upravo ____ tramvaj.',
    en: 'Tom is at the stop. He is waiting for the streetcar right now.',
    opts: ['čeka', 'dočeka', 'pričeka', 'čekati'],
    answer: 'čeka',
    tip: 'Upravo says it is going on right now, so the nesvršeni verb in the present: čeka. Dočeka and pričeka are svršeni, and a svršeni present cannot say what is happening at this moment. Čekati is an infinitive.',
  },
  {
    mode: 'traje',
    q: 'Tomova mama stigla je iz Amerike. Sandra joj sada ____ grad.',
    en: 'Tom’s mom has arrived from America. Sandra is showing her the city now.',
    opts: ['pokazuje', 'pokaže', 'pokazala', 'pokazati'],
    answer: 'pokazuje',
    tip: 'Sada + something in progress takes the nesvršeni present: pokazuje. Pokaže is the svršeni present, which cannot mean "is showing". Pokazala has no helping verb, and pokazati is an infinitive.',
  },
  {
    mode: 'traje',
    q: 'Kad je Marin došao kući, Tanja je još uvijek ____ sobu.',
    en: 'When Marin came home, Tanja was still cleaning up her room.',
    opts: ['pospremala', 'pospremila', 'pospremiti', 'pospremi'],
    answer: 'pospremala',
    tip: 'Još uvijek ("still") says the work was not over at that moment, so the nesvršeni verb: pospremala. Pospremila would mean the room was done. Pospremiti is an infinitive, and pospremi is a present that cannot follow je.',
  },
  {
    mode: 'traje',
    q: 'U osam navečer još uvijek smo se ____ s posla.',
    en: 'At eight in the evening we were still on our way back from work.',
    opts: ['vraćali', 'vratili', 'vratiti', 'vratimo'],
    answer: 'vraćali',
    tip: 'Still on the way at eight: the action was in progress, so the nesvršeni verb vraćali. Vratili would mean we were already back, which još uvijek rules out. Vratiti is an infinitive, and vratimo is a present that cannot follow smo.',
  },
  {
    mode: 'traje',
    q: 'Kad je Ana stigla, Klara je već pola sata ____ kavu i čitala novine.',
    en: 'When Ana arrived, Klara had already been drinking coffee and reading the paper for half an hour.',
    opts: ['pila', 'popila', 'piti', 'popije'],
    answer: 'pila',
    tip: 'Već pola sata measures how long it had been going on, and only a nesvršeni verb can last: pila. Popila is one finished coffee and cannot stretch over half an hour. Piti is an infinitive, and popije is a present that cannot follow je.',
  },
  {
    mode: 'traje',
    q: 'Barbara već tri godine ____ hrvatski, ali još ne govori tečno.',
    en: 'Barbara has been studying Croatian for three years, but she does not speak it fluently yet.',
    opts: ['uči', 'nauči', 'naučila', 'učiti'],
    answer: 'uči',
    tip: 'English "has been studying" is the Croatian present of a nesvršeni verb with već + the time: već tri godine uči. Nauči is svršeni and would mean the learning is complete. Naučila has no helping verb, and učiti is an infinitive.',
  },
  {
    mode: 'traje',
    q: 'Ne mogu doći na kavu, još uvijek ____ zadaću.',
    en: 'I cannot come for coffee, I am still writing my homework.',
    opts: ['pišem', 'napišem', 'napisao', 'napisati'],
    answer: 'pišem',
    tip: 'Still at it right now: the nesvršeni present pišem. Napišem is a svršeni present and cannot describe an action in progress. Napisao has no helping verb and would mean it is done, and napisati is an infinitive.',
  },
  {
    mode: 'traje',
    lead: 'Kad je Boris ušao, Anna je pisala pismo.',
    q: 'Što je s pismom u trenutku kad Boris ulazi?',
    opts: [
      'It is not finished; she is in the middle of writing it.',
      'It is already finished.',
      'She starts it only after he comes in.',
      'She writes one every time he comes in.',
    ],
    answer: 'It is not finished; she is in the middle of writing it.',
    tip: 'The nesvršeni pisala is the background that was going on when the svršeni event ušao happened. A finished letter would be napisala. A letter begun afterward would be a chain of svršeni verbs, and "every time" would need a word like uvijek.',
  },
  {
    mode: 'traje',
    q: 'Koja rečenica kaže da posao u tom trenutku još nije bio gotov?',
    en: 'Which sentence says the job was not done yet at that moment?',
    opts: [
      'U podne sam još uvijek kuhala ručak.',
      'U podne sam već skuhala ručak.',
      'Do podneva sam skuhala ručak.',
      'U podne ću skuhati ručak.',
    ],
    answer: 'U podne sam još uvijek kuhala ručak.',
    tip: 'The nesvršeni kuhala with još uvijek shows the cooking in progress at noon. Već skuhala and do podneva skuhala both say lunch was ready. Ću skuhati is a promise for the future.',
  },

  // ── proces ────────────────────────────────────────────────────────────────
  {
    mode: 'proces',
    q: 'Jakov je ključeve ____ pola sata, ali ih nije našao.',
    en: 'Jakov looked for his keys for half an hour, but he did not find them.',
    opts: ['tražio', 'potražio', 'tražiti', 'potraži'],
    answer: 'tražio',
    tip: 'Pola sata says how long the search lasted, and there was no result: the nesvršeni tražio. Potražio is one quick, finished look and cannot last half an hour. Tražiti is an infinitive, and potraži is a present that cannot follow je.',
  },
  {
    mode: 'proces',
    q: 'Pavao Pavličić je četiri godine ____ violinu.',
    en: 'Pavao Pavličić played the violin for four years.',
    opts: ['svirao', 'odsvirao', 'zasvirao', 'svirati'],
    answer: 'svirao',
    tip: 'Četiri godine answers "how long?", so the nesvršeni verb: svirao. Odsvirao means he played one piece through to the end, and zasvirao that he struck up a tune; neither can last four years. Svirati is an infinitive.',
  },
  {
    mode: 'proces',
    q: 'Anita će sutra cijelo popodne ____ knjigu.',
    en: 'Tomorrow Anita will be reading a book all afternoon.',
    opts: ['čitati', 'pročitati', 'čitala', 'pročita'],
    answer: 'čitati',
    tip: 'A process that will last all afternoon: će + the nesvršeni infinitive čitati. We are not told whether she will reach the end. Pročitati is the finished result and does not go with cijelo popodne. Čitala and pročita cannot follow će.',
  },
  {
    mode: 'proces',
    q: 'Katarina je dugo ____ o koferu, ali nije ništa odlučila.',
    en: 'Katarina thought about the suitcase for a long time, but she did not decide anything.',
    opts: ['razmišljala', 'razmislila', 'razmisliti', 'razmisli'],
    answer: 'razmišljala',
    tip: 'Dugo and no outcome: the nesvršeni razmišljala. Razmislila means she thought it through and was done, which does not fit dugo or "nije ništa odlučila". Razmisliti is an infinitive, and razmisli is a present that cannot follow je.',
  },
  {
    mode: 'proces',
    lead: 'Marin je jučer popravljao auto.',
    q: 'Može li se auto opet voziti?',
    opts: [
      'We do not know; the sentence only says he worked on it.',
      'Yes, the car is fixed.',
      'No, he never started the job.',
      'Yes, and the job took him an hour.',
    ],
    answer: 'We do not know; the sentence only says he worked on it.',
    tip: 'A nesvršeni verb in the past reports the activity and leaves the result open. A fixed car would be the svršeni popravio je. The sentence does say he worked on it, and it gives no time.',
  },
  {
    mode: 'proces',
    q: 'Koja rečenica govori samo o tome koliko je posao trajao?',
    en: 'Which sentence only says how long the work lasted?',
    opts: [
      'Pisac je roman pisao dvije godine.',
      'Pisac je roman napisao za dvije godine.',
      'Pisac je napokon napisao roman.',
      'Pisac će do ljeta napisati roman.',
    ],
    answer: 'Pisac je roman pisao dvije godine.',
    tip: 'Pisao dvije godine: the nesvršeni verb and a plain stretch of time give the length of the process and nothing about the end. Napisao za dvije godine, napokon napisao and će napisati all speak of a finished novel.',
  },
  {
    mode: 'proces',
    q: 'Volonteri su tri tjedna ____ stari park, a posao još nije gotov.',
    en: 'The volunteers worked on fixing up the old park for three weeks, and the job is still not done.',
    opts: ['uređivali', 'uredili', 'urediti', 'urede'],
    answer: 'uređivali',
    tip: 'Three weeks of work with no finished result: the nesvršeni uređivali. Uredili would say the park is done, but the sentence says it is not. Urediti is an infinitive, and urede is a present that cannot follow su.',
  },
  {
    mode: 'proces',
    q: 'Što si ____ cijelo popodne? — Gledao sam utakmicu.',
    en: 'What were you doing all afternoon? — I was watching the game.',
    opts: ['radio', 'napravio', 'obavio', 'raditi'],
    answer: 'radio',
    tip: 'The question is about how the afternoon was spent, an activity that lasted: the nesvršeni radio. Napravio and obavio ask for one finished result and do not go with cijelo popodne. Raditi is an infinitive and cannot follow si.',
  },
  {
    mode: 'proces',
    q: 'Pavao je kao dječak ____ roman o životu na Dunavu, ali ga nikad nije završio.',
    en: 'As a boy Pavao was writing a novel about life on the Danube, but he never finished it.',
    opts: ['pisao', 'napisao', 'napisati', 'napiše'],
    answer: 'pisao',
    tip: 'An attempt that never reached its end is the nesvršeni verb: pisao. Napisao would mean the novel exists, and the sentence says it was never finished. Napisati is an infinitive, and napiše is a present that cannot follow je.',
  },

  // ── navika ────────────────────────────────────────────────────────────────
  {
    mode: 'navika',
    lead: 'U gimnaziji sam igrao košarku.',
    q: 'Što govori ova rečenica?',
    opts: [
      'He played basketball regularly in those years.',
      'He played exactly one game in high school.',
      'He is playing basketball right now.',
      'He won a game and that was the end of it.',
    ],
    answer: 'He played basketball regularly in those years.',
    tip: 'A nesvršeni verb with a whole period (u gimnaziji) is read as something done again and again: he used to play. One finished game would be the svršeni odigrao sam utakmicu. Sam igrao is the past, not now, and nothing is said about winning.',
  },
  {
    mode: 'navika',
    lead: 'Kad sam bio dječak, pokušavao sam pisati.',
    q: 'Što nam govori glagol „pokušavao“?',
    opts: [
      'He tried again and again over a period.',
      'He tried exactly once.',
      'He is trying now.',
      'He tried once and succeeded.',
    ],
    answer: 'He tried again and again over a period.',
    tip: 'Pokušavati is nesvršeni: with a whole period (kad sam bio dječak) it means repeated attempts. One single try would be the svršeni pokušao sam. The verb is in the past, and it says nothing about success.',
  },
  {
    mode: 'navika',
    q: 'Koja rečenica govori o navici?',
    en: 'Which sentence is about a habit?',
    opts: [
      'U kino smo išli jedanput tjedno.',
      'Sinoć smo otišli u kino.',
      'U subotu ćemo otići u kino.',
      'Jučer smo napokon otišli u kino.',
    ],
    answer: 'U kino smo išli jedanput tjedno.',
    tip: 'Išli + jedanput tjedno: a nesvršeni verb and "once a week" make a habit. Sinoć and jučer napokon with the svršeni otišli are single visits, and ćemo otići is one plan for Saturday.',
  },
  {
    mode: 'navika',
    lead: 'Vrijeme liječi sve rane.',
    q: 'Zašto je glagol u ovoj poslovici nesvršen?',
    opts: [
      'It says what is always true, not one event.',
      'It describes something happening only at this moment.',
      'It reports one finished event.',
      'It is a promise about tomorrow.',
    ],
    answer: 'It says what is always true, not one event.',
    tip: 'A general truth is stated with the present of a nesvršeni verb: liječi. Nothing limits it to this moment, there is no single finished event (that would be izliječilo je), and a promise would be the future.',
  },
  {
    mode: 'navika',
    lead: 'Hrvati imaju mnogo prijatelja na poslu i s njima se viđaju i izvan ureda.',
    q: 'Što govori glagol „viđaju se“?',
    opts: [
      'They get together regularly.',
      'They met once, by chance.',
      'They will meet tomorrow for the first time.',
      'They have stopped meeting.',
    ],
    answer: 'They get together regularly.',
    tip: 'Viđati se is the nesvršeni partner of vidjeti se and means meeting again and again. One meeting would be vidjeli su se. The verb is in the present, not the future, and nothing says the meetings have ended.',
  },
  {
    mode: 'navika',
    q: 'Koja riječ NE govori o ponavljanju?',
    en: 'Which word does NOT speak of repetition?',
    opts: ['odjednom', 'ponekad', 'obično', 'rijetko'],
    answer: 'odjednom',
    tip: 'Odjednom ("suddenly") points at one single moment. Ponekad (sometimes), obično (usually) and rijetko (rarely) all say how often something happens, and that is where the nesvršeni verb describes a habit.',
  },
  {
    mode: 'navika',
    q: 'Godinama smo subotom ____ na tržnicu.',
    en: 'For years we went to the market on Saturdays.',
    opts: ['išli', 'otišli', 'otići', 'odemo'],
    answer: 'išli',
    tip: 'Godinama ("for years") stretches the habit over a long time, so the nesvršeni verb: išli. Otišli is one departure and cannot last for years. Otići is an infinitive, and odemo is a present that cannot follow smo.',
  },
  {
    mode: 'navika',
    q: 'Kad smo bili djeca, cijelo smo se ljeto ____ po drveću.',
    en: 'When we were children, we climbed trees all summer long.',
    opts: ['penjali', 'popeli', 'popeti', 'popnemo'],
    answer: 'penjali',
    tip: 'Cijelo ljeto: something done over and over through a whole summer is the nesvršeni penjali. Popeli is one climb to the top and does not go with cijelo ljeto. Popeti is an infinitive, and popnemo is a present that cannot follow smo.',
  },
  {
    mode: 'navika',
    q: 'Koja rečenica opisuje ono što se u prošlosti ponavljalo?',
    en: 'Which sentence describes something that used to happen again and again?',
    opts: [
      'Za domaću zadaću pisao sam pjesmice.',
      'Jučer sam napisao jednu pjesmicu.',
      'Sutra ću napisati pjesmicu.',
      'Napokon sam napisao pjesmicu.',
    ],
    answer: 'Za domaću zadaću pisao sam pjesmice.',
    tip: 'Pisao sam pjesmice: the nesvršeni verb and the plural show homework after homework. Jučer napisao jednu and napokon napisao are single finished poems, and ću napisati is one plan for tomorrow.',
  },
];
