// src/data/drills/b1/aspectPerfectiveDrill.ts
//
// B1 THE PERFECTIVE — the drill for the `aspect-perfective` lesson
// (B1 position 7).
//
// Three modes, nine items each:
//   rezultat — the action is done and its result is there: već, napokon, a deadline
//              with do, a state that holds now; and why a svršeni verb cannot say what
//              is going on at this moment
//   prica    — the events that move a story on: onda, odjednom, tada, one event after
//              another, against a background that only describes
//   dvovidni — verbs that are both aspects at once (ručati, vjenčati se, čestitati,
//              telefonirati), and the false pair tražiti / naći
//
// Book pages (printed numbers):
//   Razgovarajte s nama! A2–B1 textbook — 64 (the box GLAGOLSKI VID: "Svršenim glagolima
//   izražava se gotova, tj. izvršena radnja. Ta radnja ima REZULTAT"; the pair uzimati —
//   uzeti), 81 ("Priprema ispite"), 90 (Fantastična priča: "Malo sam razmišljala…
//   Otvorila sam kofer", "izišla sam iz vlaka i otišla na kavu", "Prišao mi je zgodan
//   muškarac", "Onda sam shvatila da je to glumac", "Pogledala sam nebo i ono je
//   izgledalo nekako čudno"), 91 (the two columns Nesvršeni glagoli / Svršeni glagoli:
//   otvarati — otvoriti, izlaziti — izići / izaći, odlaziti — otići, prilaziti — prići,
//   shvaćati — shvatiti; potražiti in the exercise under them), 114 ("napokon je
//   vikend!", "Nisam imala vremena ni ručati"), 124 (DVOVIDNI GLAGOLI: "čuti, vidjeti,
//   doručkovati, ručati, večerati, čestitati, vjenčati… telefonirati, operirati,
//   filozofirati, studirati"; the table GLAGOLSKI VID U RAZLIČITIM VREMENIMA: "Svršeni
//   glagoli upotrebljavaju se u perfektu i futuru", "U jednostavnim rečenicama u
//   prezentu ne mogu se rabiti svršeni glagoli"; the pair voljeti — zavoljeti), 127
//   (Boris and Anna: "Boris je otišao u rat", "Slučajno su se sreli u rodnom selu nakon
//   60 godina", "Boris se nakon rata vjenčao s drugom ženom"), 128 ("Moram malo
//   pospremiti ovaj nered", "Stol mi je uvijek pun papira"), 130 ("Zar je već toliko
//   sati?!", "Zakasnili smo."), 133 ("Ona me je odvela u knjižnicu… Tada sam zavolio
//   knjižnicu i knjige"), 136 ("hrvatski medijski prostor jako se promijenio").
//
// Where the book and the lesson differ:
//   - The book gives one definition (a finished action with a result). The rules for a
//     chain of events in a story, for result states and for the future come from the
//     lesson; the book supplies the stories.
//   - The book says a svršeni verb cannot stand in a simple present-tense sentence, yet
//     it prints svršeni presents for habits ("Svatko ponekad pročita neki članak", 135;
//     "Kada volontiram, uvijek naučim nešto novo", 65). The lesson says the svršeni
//     present belongs after kad, ako or da. So the one item on this calls a svršeni
//     present impossible only with sada, for an action in progress.
//   - The book's list of two-aspect verbs is longer than the lesson's and adds čuti,
//     vidjeti and the meals. The lesson adds that most -irati verbs belong here. The
//     items use only verbs that the book lists.
//   - Tražiti → potražiti and nalaziti → naći as two separate pairs is the lesson's
//     point; the book only has potražiti in an exercise list.
//   - Deliberately never offered as wrong: izašla beside izišla (both standard); a
//     nesvršeni verb in "X when Y happened", after dok, with a bare "u tom trenutku" or
//     in a habit; pitao beside upitao; vikao beside viknuo. Za + a time is not used as
//     a signal, because with the future it can also mean "two days from now".
//   - Grammar-order fence: the nesvršeni partners offered as wrong are known pairs from
//     A2 and from the book's lists (plus pospremati, polagati, počinjati, bacati,
//     ulaziti, sretati); no item asks what a prefix means or how a pair is built (verb-prefixes
//     is the next lesson, the suffixes are B2). No futur II, no čim / dok ne, no ako.
//     Nothing from B2: no negated command, no aspect after početi or prestati; "počeo
//     pisati" stands in one question only as given text.

import type { ModeDrillItem } from '../../../components/practice/ModeDrill';

export const ASPECT_PERFECTIVE_MODE_LABELS: Record<string, string> = {
  rezultat: '✅ Gotovo je',
  prica: '📖 Priča ide dalje',
  dvovidni: '🎭 Jedan glagol, oba vida',
};

export const ASPECT_PERFECTIVE_DRILL_DATA: ModeDrillItem[] = [
  // ── rezultat ──────────────────────────────────────────────────────────────
  {
    mode: 'rezultat',
    q: 'Soba je napokon čista: Tanja je ____ sav nered.',
    en: 'The room is finally clean: Tanja has cleaned up the whole mess.',
    opts: ['pospremila', 'pospremala', 'pospremiti', 'posprema'],
    answer: 'pospremila',
    tip: 'A clean room is a result, so the svršeni verb: pospremila. Pospremala only says she was busy cleaning and leaves the result open. Pospremiti is an infinitive, and posprema is a present that cannot follow je.',
  },
  {
    mode: 'rezultat',
    q: 'Ne moraš ići u pekarnicu, kruh sam već ____.',
    en: 'You do not have to go to the bakery, I have already bought bread.',
    opts: ['kupila', 'kupovala', 'kupiti', 'kupujem'],
    answer: 'kupila',
    tip: 'Već + a result that counts now (the bread is here): the svršeni kupila. Kupovala describes the shopping as an activity and does not say the bread was bought. Kupiti is an infinitive, and kupujem is a present that cannot follow sam.',
  },
  {
    mode: 'rezultat',
    q: 'Zar je već toliko sati?! Film je sigurno već ____.',
    en: 'Is it that late already?! The movie has surely started already.',
    opts: ['počeo', 'počinjao', 'početi', 'počne'],
    answer: 'počeo',
    tip: 'The start is one moment that is already behind us, so the svršeni verb: počeo. Počinjao would be a start repeated or dragged out. Početi is an infinitive, and počne is a present that cannot follow je.',
  },
  {
    mode: 'rezultat',
    q: 'Kofer više nije zatvoren. Katarina ga je ____.',
    en: 'The suitcase is no longer closed. Katarina has opened it.',
    opts: ['otvorila', 'otvarala', 'otvoriti', 'otvara'],
    answer: 'otvorila',
    tip: 'The new state (no longer closed) is the result of one finished act: otvorila. Otvarala would mean she was opening it, or opened it at some point, with no result that holds now. Otvoriti is an infinitive, and otvara is a present that cannot follow je.',
  },
  {
    mode: 'rezultat',
    q: 'Tanja je ____ sve stare papire u smeće i sad joj je stol prazan.',
    en: 'Tanja threw all the old papers in the trash, and now her desk is empty.',
    opts: ['bacila', 'bacala', 'baciti', 'baci'],
    answer: 'bacila',
    tip: 'All the papers are gone and the desk is empty: a finished action with a result, the svršeni bacila. Bacala would show her in the middle of it, with papers still left. Baciti is an infinitive, and baci is a present that cannot follow je.',
  },
  {
    mode: 'rezultat',
    q: 'Tanja se nada da će do ljeta ____ sve ispite.',
    en: 'Tanja hopes that she will pass all her exams by summer.',
    opts: ['položiti', 'polagati', 'položila', 'polaže'],
    answer: 'položiti',
    tip: 'Do ljeta sets a deadline for a result, so će + the svršeni infinitive: položiti, to pass. Polagati only means to take an exam, with no word about the outcome. Položila and polaže cannot follow će.',
  },
  {
    mode: 'rezultat',
    q: 'Sandra je cijeli tjedan čekala vikend. Napokon je ____!',
    en: 'Sandra waited for the weekend all week. It has finally come!',
    opts: ['došao', 'dolazio', 'doći', 'dolazi'],
    answer: 'došao',
    tip: 'Napokon marks the moment the waiting ends: one finished arrival, the svršeni došao. Dolazio would be an arrival still on its way or repeated. Doći is an infinitive, and dolazi is a present that cannot follow je.',
  },
  {
    mode: 'rezultat',
    q: 'Što radiš upravo sada? — ____ poruku.',
    en: 'What are you doing right now? — I am writing a message.',
    opts: ['Pišem', 'Napišem', 'Napisao sam', 'Napisati'],
    answer: 'Pišem',
    tip: 'The question asks what is going on right now, so the answer is the nesvršeni present: Pišem. A svršeni present such as Napišem cannot say what is in progress now. Napisao sam is the past, and Napisati is an infinitive.',
  },
  {
    mode: 'rezultat',
    lead: 'Hrvatski medijski prostor jako se promijenio.',
    q: 'Što govori svršeni glagol „promijenio se“?',
    opts: [
      'The change is complete: things are different now.',
      'The change was tried, but nothing came of it.',
      'The change happens again every day.',
      'The change is planned for the future.',
    ],
    answer: 'The change is complete: things are different now.',
    tip: 'A svršeni verb in the past gives the finished change and the state it left behind. An attempt with no outcome or a daily repetition would be the nesvršeni mijenjao se, and a plan would be the future, promijenit će se.',
  },

  // ── prica ─────────────────────────────────────────────────────────────────
  {
    mode: 'prica',
    q: 'Katarina je malo razmišljala, a onda je ____ iz vlaka i otišla na kavu.',
    en: 'Katarina thought for a bit, and then she got off the train and went for coffee.',
    opts: ['izišla', 'izlazila', 'izići', 'izlazi'],
    answer: 'izišla',
    tip: 'A onda starts a chain of finished steps, each one a svršeni verb: izišla, otišla. Izlazila would show her still on her way out, so the next step could not follow. Izići is an infinitive, and izlazi is a present that cannot follow je.',
  },
  {
    mode: 'prica',
    q: 'Katarina je pila kavu. Odjednom joj je ____ zgodan muškarac.',
    en: 'Katarina was drinking coffee. Suddenly a handsome man came up to her.',
    opts: ['prišao', 'prilazio', 'prići', 'prilazi'],
    answer: 'prišao',
    tip: 'Pila is the background; odjednom brings one sudden event, so the svršeni verb: prišao. Prilazio would be a slow approach still in progress, which odjednom does not allow. Prići is an infinitive, and prilazi is a present that cannot follow je.',
  },
  {
    mode: 'prica',
    q: 'Boris nije odmah znao tko je ta žena. Onda je ____: to je Anna!',
    en: 'Boris did not know right away who the woman was. Then he realized: it was Anna!',
    opts: ['shvatio', 'shvaćao', 'shvatiti', 'shvati'],
    answer: 'shvatio',
    tip: 'Onda + the moment it clicks: one finished event, the svršeni shvatio. Shvaćao would be a slow or repeated understanding with no moment of arrival. Shvatiti is an infinitive, and shvati is a present that cannot follow je.',
  },
  {
    mode: 'prica',
    q: 'Tri dana nakon vjenčanja Boris je ____ u rat i 60 godina nije vidio Annu.',
    en: 'Three days after the wedding Boris left for the war, and he did not see Anna for 60 years.',
    opts: ['otišao', 'odlazio', 'otići', 'odlazi'],
    answer: 'otišao',
    tip: 'One departure on one day, with everything that followed from it: the svršeni otišao. Odlazio would mean he kept leaving, or was only on his way out. Otići is an infinitive, and odlazi is a present that cannot follow je.',
  },
  {
    mode: 'prica',
    q: 'Pisac je sjeo za stol, ____ olovku i počeo pisati.',
    en: 'The writer sat down at the desk, picked up a pencil and started to write.',
    opts: ['uzeo', 'uzimao', 'uzeti', 'uzima'],
    answer: 'uzeo',
    tip: 'Three steps one after another, and every step in the chain is a svršeni verb: sjeo, uzeo, počeo. Uzimao would stretch the middle step out, so the next one could not follow it. Uzeti is an infinitive, and uzima is the present in a story told in the past.',
  },
  {
    mode: 'prica',
    q: 'Tanja je pospremala sobu. Tada je ____ Marin i rekao: „Znaš li koga sam sreo u gradu?“',
    en: 'Tanja was cleaning up her room. Then Marin came in and said: "Do you know who I ran into in town?"',
    opts: ['ušao', 'ulazio', 'ući', 'ulazi'],
    answer: 'ušao',
    tip: 'The cleaning is the background (nesvršeni pospremala). Marin coming in and speaking are two finished events in a row, so the svršeni verb: ušao i rekao. Ulazio would leave him in the doorway. Ući is an infinitive, and ulazi is a present that cannot follow je.',
  },
  {
    mode: 'prica',
    lead: 'Pogledala sam nebo. Izgledalo je nekako čudno.',
    q: 'Koji glagol pomiče priču naprijed, a koji samo opisuje?',
    opts: [
      '„Pogledala“ is the event; „izgledalo“ is the description.',
      '„Izgledalo“ is the event; „pogledala“ is the description.',
      'Both are events that follow one another.',
      'Both only describe the background.',
    ],
    answer: '„Pogledala“ is the event; „izgledalo“ is the description.',
    tip: 'Pogledala is svršeni: one finished look, a step in the story. Izgledalo is nesvršeni: how the sky looked, with no beginning or end, so the two are not the other way around. They are not both events and not both background: a story mixes the two, events in svršeni verbs and the setting in nesvršeni ones.',
  },
  {
    mode: 'prica',
    q: 'Majka je malog Pavla odvela u knjižnicu. Tada je ____ knjige.',
    en: 'His mother took little Pavao to the library. That was when he came to love books.',
    opts: ['zavolio', 'volio', 'zavoljeti', 'voli'],
    answer: 'zavolio',
    tip: 'Tada marks the moment a new feeling began, and that turning point is the svršeni verb: zavolio, "came to love". Volio only describes a feeling that was already there. Zavoljeti is an infinitive, and voli is a present that cannot follow je.',
  },
  {
    mode: 'prica',
    q: 'Boris i Anna slučajno su se ____ u rodnom selu nakon 60 godina.',
    en: 'Boris and Anna ran into each other by chance in their home village after 60 years.',
    opts: ['sreli', 'sretali', 'sresti', 'sretnu'],
    answer: 'sreli',
    tip: 'One chance meeting after 60 years is a single finished event: the svršeni sreli. Sretali would mean they kept running into each other. Sresti is an infinitive, and sretnu is a present that cannot follow su.',
  },

  // ── dvovidni ──────────────────────────────────────────────────────────────
  {
    mode: 'dvovidni',
    q: 'Koji je od ovih glagola dvovidan, to jest i nesvršen i svršen?',
    en: 'Which of these verbs is two-aspect, that is, both imperfective and perfective?',
    opts: ['ručati', 'pisati', 'popiti', 'kupovati'],
    answer: 'ručati',
    tip: 'Ručati has no partner: the one verb serves as both aspects. Pisati is nesvršeni (its partner is napisati), popiti is svršeni (partner piti), and kupovati is nesvršeni (partner kupiti).',
  },
  {
    mode: 'dvovidni',
    q: 'Koji od ovih glagola NIJE dvovidan?',
    en: 'Which of these verbs is NOT two-aspect?',
    opts: ['učiti', 'večerati', 'telefonirati', 'čestitati'],
    answer: 'učiti',
    tip: 'Učiti is only nesvršeni; for the result it needs its partner naučiti. Večerati, telefonirati and čestitati are on the list of two-aspect verbs: each one is used for the process and for the finished act.',
  },
  {
    mode: 'dvovidni',
    lead: 'Boris se nakon rata vjenčao s drugom ženom.',
    q: 'Kako ovdje razumijemo dvovidni glagol „vjenčati se“?',
    opts: [
      'As one finished event: the wedding took place.',
      'As a habit: he got married regularly.',
      'As a process that is still going on now.',
      'As something that is always true.',
    ],
    answer: 'As one finished event: the wedding took place.',
    tip: 'A two-aspect verb takes its aspect from the sentence. One dated event in a story (nakon rata) is the svršeni reading. A habit would need a word like često, "still going on" would need the present, and a general truth is not told about one man.',
  },
  {
    mode: 'dvovidni',
    q: 'U kojoj rečenici dvovidni glagol „ručati“ govori o navici?',
    en: 'In which sentence does the two-aspect verb "ručati" speak of a habit?',
    opts: [
      'Radnim danom ručamo u uredu.',
      'Danas smo ručali i odmah krenuli na put.',
      'Sandra je ručala i vratila se na sastanak.',
      'Sutra ćemo ručati i onda otići u kino.',
    ],
    answer: 'Radnim danom ručamo u uredu.',
    tip: 'Radnim danom ("on workdays") and the present make a habit, the nesvršeni reading. In the other three, ručati is one finished step in a chain (i odmah krenuli, i vratila se, i onda otići), which is the svršeni reading.',
  },
  {
    mode: 'dvovidni',
    q: 'Glagoli telefonirati, operirati i filozofirati u knjizi su na popisu ____ glagola.',
    en: 'In the book the verbs telefonirati, operirati and filozofirati are on the list of ____ verbs.',
    opts: ['dvovidnih', 'svršenih', 'nesvršenih', 'povratnih'],
    answer: 'dvovidnih',
    tip: 'Most international verbs in -irati are two-aspect: one form for the process and for the finished act. They are not only svršeni or only nesvršeni, and povratni (reflexive) verbs are the ones with se, which has nothing to do with aspect.',
  },
  {
    mode: 'dvovidni',
    q: 'Koji je glagol svršen i znači „to have a look for something“?',
    en: 'Which verb is perfective and means "to have a look for something"?',
    opts: ['potražiti', 'tražiti', 'naći', 'nalaziti'],
    answer: 'potražiti',
    tip: 'The svršeni partner of tražiti is potražiti. Tražiti itself is nesvršeni. Naći and nalaziti mean "to find" and are a different pair; looking and finding are two verbs in Croatian, not two aspects of one.',
  },
  {
    mode: 'dvovidni',
    q: 'Glagol „naći“ nije par glagola „tražiti“. Koji je njegov nesvršeni parnjak?',
    en: 'The verb "naći" is not the partner of "tražiti". Which verb is its imperfective partner?',
    opts: ['nalaziti', 'potražiti', 'pronaći', 'tražiti'],
    answer: 'nalaziti',
    tip: 'Naći (to find, once) pairs with nalaziti (to find again and again). Potražiti is the svršeni partner of tražiti. Pronaći is another svršeni verb, and tražiti means "to look for", a different verb altogether.',
  },
  {
    mode: 'dvovidni',
    q: 'Jakov je ključeve tražio pola sata i na kraju ih je ____ u hladnjaku.',
    en: 'Jakov looked for his keys for half an hour, and in the end he found them in the fridge.',
    opts: ['našao', 'nalazio', 'potražio', 'tražio'],
    answer: 'našao',
    tip: 'Na kraju brings the one finished event that ends the search, and "to find" is naći: našao. Nalazio would mean he kept finding them. Potražio and tražio both mean "looked for", not "found".',
  },
  {
    mode: 'dvovidni',
    q: 'Zašto glagol „čestitati“ nema parnjaka kao „pisati — napisati“?',
    en: 'Why does the verb "čestitati" have no partner the way "pisati — napisati" does?',
    opts: [
      'The one verb serves as both aspects, and the sentence shows which.',
      'It is only imperfective and can never show a result.',
      'It is only perfective and has no present tense.',
      'It is used only in the infinitive.',
    ],
    answer: 'The one verb serves as both aspects, and the sentence shows which.',
    tip: 'Čestitati is a two-aspect verb: Uvijek mi čestita rođendan is a habit, Čestitao mi je i otišao is one finished act. It can show a result, it has a full present tense, and it is used in every form.',
  },
];
