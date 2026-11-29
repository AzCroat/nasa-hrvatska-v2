// src/data/drills/b1/rentingFlatDrill.ts
//
// B1 RENTING AN APARTMENT — the drill for the `renting-flat` lesson
// (B1 position 47).
//
// Three modes, nine items each:
//   oglas   — reading the ad: namješten, garsonijera, dvosoban, najamnina, režije, polog,
//             ugovor o najmu, podstanar
//   oblik   — the forms the ad and the phone call need: u vezi s + instrumental, na
//             trećem katu, blizu + genitive, kvadrata, režije iznose, na godinu dana,
//             kad se iselite, do petog
//   pitanje — calling the owner: which question gets which answer, Vi, the conditional
//             for a polite question
//
// Book pages (printed numbers):
//   Razgovarajte s nama! A2–B1 textbook — 18 ("Stanujem blizu fakulteta u stanu s jednom
//   simpatičnom Hrvaticom. Zadovoljna sam stanom i cimericom."), 29 (booking a place to
//   stay: "Imate li slobodan apartman za dvije osobe?", "Koliko košta noćenje…?"), 67
//   ("Hrvati češće kupuju stanove nego kuće…", "Uglavnom ne vole biti podstanari.
//   Unajmljuju stanove samo dok ne kupe svoj stan."), 68 (kuća ili stan: "bučni susjedi",
//   "povoljna cijena", "lako održavanje"), 108 ("Kad budem tražila stan, pazit ću da bude
//   lijep…"), 138 ("na deseti kat", "liftova").
//
// Where the book and the lesson differ:
//   - The book talks about where Croats live and about a dream house, but it has no
//     rental ad and no viewing. Najamnina, režije, polog, ugovor o najmu, garsonijera,
//     dvosoban and the questions to the owner all come from the lesson.
//   - The book has unajmiti for what the tenant does ("Unajmljuju stanove"); the lesson
//     has iznajmljuje se for what the owner does. In everyday speech iznajmiti is used
//     for both sides, so no item sets unajmiti against iznajmiti.
//   - Najamnina and stanarina, polog and jamčevina, lift and dizalo are pairs of
//     standard words; no item offers one of a pair as wrong.
//   - The book counts rooms plainly ("četiri sobe"); the lesson explains that a dvosoban
//     stan is a living room plus one bedroom. One item asks exactly that.
//   - Grammar-order fence: every earlier B1 lesson may be used (numbers with nouns,
//     time clauses, the instrumental, genitive plural). Nothing from B2; "iznajmljuje
//     se" and "potpisuje se" are the impersonal se taught at A2.

import type { ModeDrillItem } from '../../../components/practice/ModeDrill';

export const RENTING_FLAT_MODE_LABELS: Record<string, string> = {
  oglas: '🏠 Čitamo oglas',
  oblik: '🔤 Kat, kvadrati, euri',
  pitanje: '📞 Zovemo vlasnika',
};

export const RENTING_FLAT_DRILL_DATA: ModeDrillItem[] = [
  // ── oglas ─────────────────────────────────────────────────────────────────
  {
    mode: 'oglas',
    q: 'Stan je ____: ima krevet, stol, ormar i opremljenu kuhinju.',
    en: 'The apartment is furnished: it has a bed, a table, a closet and a fitted kitchen.',
    opts: ['namješten', 'nenamješten', 'dvosoban', 'slobodan'],
    answer: 'namješten',
    tip: 'Namješten is "furnished", and the list of furniture proves it. Nenamješten is the opposite. Dvosoban tells you the number of rooms, and slobodan means the apartment is still available.',
  },
  {
    mode: 'oglas',
    q: 'Najamnina je 500 eura plus ____: struja, voda i grijanje.',
    en: 'The rent is 500 euros plus utilities: electricity, water and heating.',
    opts: ['režije', 'polog', 'kvadrati', 'ugovor'],
    answer: 'režije',
    tip: 'Režije are the utilities, paid on top of the rent. The polog is the deposit, kvadrati are square meters, and the ugovor is the contract.',
  },
  {
    mode: 'oglas',
    q: 'Kad se useljavate, vlasniku dajete ____, a on Vam ga vraća na kraju najma.',
    en: 'When you move in you give the owner a deposit, and he gives it back at the end of the lease.',
    opts: ['polog', 'režije', 'oglas', 'kat'],
    answer: 'polog',
    tip: 'The polog is the deposit: money held by the owner and returned at the end. Režije are utilities, which nobody returns. The oglas is the ad and a kat is a floor.',
  },
  {
    mode: 'oglas',
    q: '____ je mali stan s jednom sobom, u kojoj je i kuhinja.',
    en: 'A studio is a small apartment with one room, which has the kitchen in it too.',
    opts: ['Garsonijera', 'Dvosoban stan', 'Najamnina', 'Jamčevina'],
    answer: 'Garsonijera',
    tip: 'A garsonijera is a studio: one room for everything. A dvosoban stan has two rooms. Najamnina is the rent and jamčevina is the deposit; neither is an apartment.',
  },
  {
    mode: 'oglas',
    q: 'Što ima „dvosoban stan“?',
    en: 'What does a "dvosoban stan" have?',
    opts: [
      'A living room and one bedroom.',
      'Two bedrooms and a living room.',
      'Two bathrooms.',
      'Two floors.',
    ],
    answer: 'A living room and one bedroom.',
    tip: 'Croatian counts every room, the living room included. Dvosoban is two rooms in all: a living room plus one bedroom, what an American ad calls a one-bedroom. Bathrooms and floors are not counted.',
  },
  {
    mode: 'oglas',
    q: 'Prije useljenja potpisujemo ____ o najmu.',
    en: 'Before moving in we sign a lease.',
    opts: ['ugovor', 'oglas', 'polog', 'kat'],
    answer: 'ugovor',
    tip: 'The ugovor o najmu is the lease, and a contract is what you sign. An oglas is the ad, the polog is the deposit you pay, and a kat is a floor.',
  },
  {
    mode: 'oglas',
    q: '„____ se dvosoban stan blizu centra.“',
    en: '"For rent: a two-room apartment near the center."',
    opts: ['Iznajmljuje', 'Useljava', 'Plaća', 'Potpisuje'],
    answer: 'Iznajmljuje',
    tip: 'Iznajmljuje se is how an ad says "for rent". Useljavati se is to move in, plaćati se is what the rent does, and potpisivati se is what the contract does.',
  },
  {
    mode: 'oglas',
    q: 'Plaćam najamninu jer stan nije moj: ja sam ____.',
    en: 'I pay rent because the apartment is not mine: I am a tenant.',
    opts: ['podstanar', 'vlasnik', 'gost', 'prodavač'],
    answer: 'podstanar',
    tip: 'A podstanar lives in an apartment that belongs to someone else and pays rent. The vlasnik is the owner, a gost is a guest and pays nothing, and a prodavač is a seller.',
  },
  {
    mode: 'oglas',
    q: 'Je li stan još ____? — Nažalost, nije, jučer smo ga iznajmili.',
    en: 'Is the apartment still available? — Unfortunately not, we rented it out yesterday.',
    opts: ['slobodan', 'namješten', 'skup', 'velik'],
    answer: 'slobodan',
    tip: 'Slobodan is "free, available". The reply (it was rented out yesterday) only answers that question. Namješten is "furnished", skup "expensive", velik "big".',
  },

  // ── oblik ─────────────────────────────────────────────────────────────────
  {
    mode: 'oblik',
    q: 'Zovem u vezi s ____ za stan.',
    en: 'I am calling about the ad for the apartment.',
    opts: ['oglasom', 'oglas', 'oglasa', 'oglasu'],
    answer: 'oglasom',
    tip: 'U vezi s + the instrumental: s oglasom. Oglas is the nominative and accusative, oglasa the genitive, oglasu the dative and locative.',
  },
  {
    mode: 'oblik',
    q: 'Stan je na trećem ____, bez lifta.',
    en: 'The apartment is three floors up, with no elevator.',
    opts: ['katu', 'kat', 'kata', 'katom'],
    answer: 'katu',
    tip: 'Where something is: na + the locative, and trećem already shows it, na trećem katu. Kat would need treći, kata would need trećeg, and katom would need trećim.',
  },
  {
    mode: 'oblik',
    q: 'Tražim namješten jednosoban stan blizu ____.',
    en: 'I am looking for a furnished one-room apartment near the center.',
    opts: ['centra', 'centar', 'centru', 'centrom'],
    answer: 'centra',
    tip: 'Blizu takes the genitive: blizu centra, blizu fakulteta. Centar is the nominative and accusative, centru the dative and locative, centrom the instrumental.',
  },
  {
    mode: 'oblik',
    q: 'Stan ima četrdeset pet ____ i veliki balkon.',
    en: 'The apartment has forty-five square meters and a big balcony.',
    opts: ['kvadrata', 'kvadrat', 'kvadrati', 'kvadratu'],
    answer: 'kvadrata',
    tip: 'The last word of the number decides, and after pet the noun is in the genitive plural: četrdeset pet kvadrata. Kvadrat is the form after one, kvadrati is the nominative plural, and kvadratu is the dative and locative.',
  },
  {
    mode: 'oblik',
    q: 'Režije zimi ____ oko sto eura mjesečno.',
    en: 'In winter the utilities come to about a hundred euros a month.',
    opts: ['iznose', 'iznosi', 'iznosim', 'iznosimo'],
    answer: 'iznose',
    tip: 'Režije is a plural noun, so the verb is plural: režije iznose. Iznosi is singular (najamnina iznosi), and iznosim and iznosimo are "I" and "we".',
  },
  {
    mode: 'oblik',
    q: 'Ugovor o najmu potpisuje se ____ godinu dana.',
    en: 'The lease is signed for a term of one year.',
    opts: ['na', 'od', 'u', 'po'],
    answer: 'na',
    tip: 'A term you agree on in advance is na + the accusative: na godinu dana, na šest mjeseci. Od takes the genitive (godine), and u and po do not give a term.',
  },
  {
    mode: 'oblik',
    q: 'Polog Vam vraćamo kad se ____.',
    en: 'We return the deposit to you when you move out.',
    opts: ['iselite', 'iseliti', 'iselili', 'iselit ćete'],
    answer: 'iselite',
    tip: 'After kad, a future event takes the present of a svršeni verb: kad se iselite. The ordinary future (iselit ćete) does not stand in a time clause. Iseliti is an infinitive, and iselili has no helping verb.',
  },
  {
    mode: 'oblik',
    q: 'Stanarina se plaća do ____ u mjesecu.',
    en: 'The rent is paid by the fifth of the month.',
    opts: ['petog', 'peti', 'petom', 'petim'],
    answer: 'petog',
    tip: 'Do takes the genitive, and a date is an ordinal number: do petog. Peti is the nominative, petom the locative, petim the instrumental.',
  },
  {
    mode: 'oblik',
    q: 'Polog je jedna ____ najamnina.',
    en: 'The deposit is one month’s rent.',
    opts: ['mjesečna', 'mjesečni', 'mjesečno', 'mjesečnu'],
    answer: 'mjesečna',
    tip: 'The adjective agrees with najamnina, feminine nominative: jedna mjesečna najamnina. Mjesečni is masculine, mjesečno is neuter and the adverb "monthly", and mjesečnu is the accusative.',
  },

  // ── pitanje ───────────────────────────────────────────────────────────────
  {
    mode: 'pitanje',
    q: 'Želite znati plaćate li struju i vodu posebno. Što pitate?',
    en: 'You want to know whether you pay for electricity and water separately. What do you ask?',
    opts: [
      'Jesu li režije uključene?',
      'Koliki je polog?',
      'Je li stan namješten?',
      'Ima li stan balkon?',
    ],
    answer: 'Jesu li režije uključene?',
    tip: 'Electricity and water are režije, and uključene means "included" in the rent. Koliki je polog? asks about the deposit, Je li stan namješten? about furniture, and Ima li stan balkon? about a balcony.',
  },
  {
    mode: 'pitanje',
    q: 'Želite znati koliko dugo vrijedi ugovor. Što pitate?',
    en: 'You want to know how long the contract runs. What do you ask?',
    opts: [
      'Na koliko dugo je ugovor?',
      'Koliko je najamnina?',
      'Kada bih se mogao useliti?',
      'Mogu li pogledati stan?',
    ],
    answer: 'Na koliko dugo je ugovor?',
    tip: 'Na koliko dugo asks for the term. Koliko je najamnina? asks the price, Kada bih se mogao useliti? asks the move-in date, and Mogu li pogledati stan? asks for a viewing.',
  },
  {
    mode: 'pitanje',
    lead: 'Prvi put zovete vlasnika stana.',
    q: 'Kako počinjete razgovor?',
    en: 'How do you open the call?',
    opts: [
      'Dobar dan, zovem zbog oglasa za stan. Je li još slobodan?',
      'Bok, imaš li još onaj stan?',
      'Ej, koliko košta stan?',
      'Daj mi reci je li stan slobodan.',
    ],
    answer: 'Dobar dan, zovem zbog oglasa za stan. Je li još slobodan?',
    tip: 'Greet, say why you are calling, then ask. Bok and imaš are ti, for people you know. Ej… skips the greeting, and Daj mi reci is a ti command.',
  },
  {
    mode: 'pitanje',
    lead: 'Pita Ana.',
    q: 'Koje je pitanje najpristojnije?',
    en: 'Which question is the most polite?',
    opts: [
      'Kada bih se mogla useliti?',
      'Kad se useljavam?',
      'Hoću se useliti sutra.',
      'Useljavam se sutra, jasno?',
    ],
    answer: 'Kada bih se mogla useliti?',
    tip: 'The conditional (bih se mogla) asks what would be possible and leaves the owner the decision. Kad se useljavam? takes the deal for granted, Hoću… is a demand, and jasno? is an order.',
  },
  {
    mode: 'pitanje',
    lead: '— Je li dopušteno držati kućne ljubimce? — Nažalost, vlasnik to ne dopušta.',
    q: 'Što je podstanar saznao?',
    en: 'What did the tenant find out?',
    opts: [
      'He may not keep a pet in the apartment.',
      'Pets are welcome.',
      'The owner has a dog.',
      'He must pay extra for a pet.',
    ],
    answer: 'He may not keep a pet in the apartment.',
    tip: 'Kućni ljubimci are pets, and ne dopušta is "does not allow". Nažalost ("unfortunately") signals the no. Nothing is said about the owner having a pet or about extra money.',
  },
  {
    mode: 'pitanje',
    q: 'Mogu li doći ____ stan sutra poslijepodne?',
    en: 'Can I come and see the apartment tomorrow afternoon?',
    opts: ['pogledati', 'pogledao', 'pogledaj', 'pogleda'],
    answer: 'pogledati',
    tip: 'After mogu both verbs stay in the infinitive: mogu li doći pogledati. Pogledao is a participle, pogledaj is a command, and pogleda is the form for on / ona.',
  },
  {
    mode: 'pitanje',
    lead: 'Oglas: „Iznajmljuje se garsonijera, 28 m², 2. kat, namještena. Najamnina 400 € + režije. Polog: dvije najamnine.“',
    q: 'Koliki je polog?',
    en: 'How much is the deposit?',
    opts: ['800 eura', '400 eura', '28 eura', '1200 eura'],
    answer: '800 eura',
    tip: 'Polog: dvije najamnine means the deposit is two monthly rents, and the rent is 400 euros. 400 is one rent, 28 is the size in square meters, and 1200 would be three rents.',
  },
  {
    mode: 'pitanje',
    lead: 'Vlasnica odgovara čovjeku koji je nazvao zbog oglasa.',
    q: 'Koja je rečenica primjerena?',
    en: 'Which sentence is appropriate?',
    opts: [
      'Stan možete vidjeti sutra u pet.',
      'Dođi sutra, ako baš moraš.',
      'Ne smetaj, zauzeta sam.',
      'Stan je moj, što te briga.',
    ],
    answer: 'Stan možete vidjeti sutra u pet.',
    tip: 'Owner and caller are strangers, so she says Vi: možete. Dođi, ne smetaj and te are all ti, and the last two are rude as well.',
  },
  {
    mode: 'pitanje',
    lead: '— Koliko je najamnina? — …',
    q: 'Koji odgovor ima smisla?',
    en: 'Which answer makes sense?',
    opts: [
      'Pet stotina eura mjesečno, plus režije.',
      'U Ilici, kod tržnice.',
      'Od prvog lipnja.',
      'Dvije sobe i balkon.',
    ],
    answer: 'Pet stotina eura mjesečno, plus režije.',
    tip: 'Najamnina is the rent, so the answer is a sum of money. U Ilici answers "where", od prvog lipnja answers "from when", and dvije sobe i balkon answers "how big".',
  },
];
