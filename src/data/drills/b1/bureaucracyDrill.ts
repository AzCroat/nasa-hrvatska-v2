// src/data/drills/b1/bureaucracyDrill.ts
//
// B1 OFFICES AND PAPERWORK — the drill for the `bureaucracy` lesson
// (B1 position 46).
//
// Three modes, nine items each:
//   salter     — what you do at the counter, verb and noun together: ispuniti obrazac,
//                podići novac, otvoriti račun, uzeti broj, čekati u redu, podnijeti
//                zahtjev
//   oblik      — the cases the paperwork needs: potvrda o + locative, preslika +
//                genitive, na šalteru, prije + genitive, za + accusative for "in",
//                šest mjeseci, tiskanim slovima
//   obavijest  — the notice on the wall and the talk at the window: impersonal se,
//                potrebno je, Vi throughout, and what a notice asks you to do
//
// Book pages (printed numbers):
//   Razgovarajte s nama! A2–B1 textbook — 17 (DAVANJE SLUŽBENIH PODATAKA: "Ime oca je…",
//   "Moje djevojačko prezime je…", "Rođen(a) sam…", "Ja sam državljanin/državljanka
//   Njemačke.", "Broj moje putovnice je…", "Imam privremeni/stalni boravak"; "Možete li,
//   molim Vas, ponoviti…?"), 85 (vozačka dozvola), 120 (the attachments to an
//   application: "preslika diplome", "potvrda o nekažnjavanju"), 162 ("Godine 2002. dobio
//   je hrvatsko državljanstvo").
//
// Where the book and the lesson differ:
//   - The book gives only the sentences for stating official data (page 17) and two
//     document names. It has no scene at a counter. Šalter, red, broj, obrazac, pečat,
//     pristojba, OIB and the notice register (Obrazac se predaje…, Potrebno je…) all
//     come from the lesson.
//   - The book says "privremeni / stalni boravak"; the lesson says boravišna dozvola and
//     prebivalište. All are current official terms and none is offered as wrong.
//   - Ispuniti and popuniti obrazac, preslika and kopija are both in use; only the
//     lesson's word appears, and the other is never a wrong option.
//   - Podići means to withdraw (novac) and to collect (dozvolu); both uses are the
//     lesson's and both appear.
//   - Grammar-order fence: every earlier B1 lesson may be used (numbers with nouns, time
//     with the genitive, ako, da + present). Nothing from B2: "Potrebno je" + infinitive
//     is as far as the official register goes here, and no passive participle is tested.

import type { ModeDrillItem } from '../../../components/practice/ModeDrill';

export const BUREAUCRACY_MODE_LABELS: Record<string, string> = {
  salter: '🏢 Na šalteru',
  oblik: '🔤 Potvrda o…',
  obavijest: '📋 Obavijest i razgovor',
};

export const BUREAUCRACY_DRILL_DATA: ModeDrillItem[] = [
  // ── salter ────────────────────────────────────────────────────────────────
  {
    mode: 'salter',
    q: 'Prije šaltera trebate ____ obrazac: upišite ime, prezime i adresu.',
    en: 'Before you go to the counter you need to fill out a form: write in your name and address.',
    opts: ['ispuniti', 'prozvati', 'otvoriti', 'vrijediti'],
    answer: 'ispuniti',
    tip: 'A form is filled out: ispuniti obrazac. Prozvati is to call out a name or number, otvoriti goes with račun, and vrijediti ("to be valid") is what a document does, not what you do to it.',
  },
  {
    mode: 'salter',
    q: 'Trebam ____ novac s računa.',
    en: 'I need to withdraw money from my account.',
    opts: ['podići', 'predati', 'ispuniti', 'priložiti'],
    answer: 'podići',
    tip: 'Money is withdrawn with podići: podići novac. Predati is to hand something in, ispuniti is to fill out a form, and priložiti is to attach a document.',
  },
  {
    mode: 'salter',
    q: 'Htio bih ____ račun u Vašoj banci.',
    en: 'I would like to open an account at your bank.',
    opts: ['otvoriti', 'ispuniti', 'prozvati', 'priložiti'],
    answer: 'otvoriti',
    tip: 'An account is opened: otvoriti račun. Ispuniti goes with obrazac, prozvati is to call out a name or number, and priložiti is to attach a paper to a request.',
  },
  {
    mode: 'salter',
    q: 'Uzmite ____ i pričekajte da Vas prozovu.',
    en: 'Take a number and wait to be called.',
    opts: ['broj', 'red', 'pečat', 'šalter'],
    answer: 'broj',
    tip: 'At the door you take a broj, the ticket with your number. Red is the line you stand in, a pečat is the stamp on a document, and the šalter is the counter itself.',
  },
  {
    mode: 'salter',
    q: 'Čekao sam u ____ više od sat vremena.',
    en: 'I waited in line for more than an hour.',
    opts: ['redu', 'broju', 'pečatu', 'obrascu'],
    answer: 'redu',
    tip: 'Čekati u redu is to wait in line. A broj is the number you hold, a pečat is a stamp, and an obrazac is a form; you cannot wait in any of them.',
  },
  {
    mode: 'salter',
    q: 'Na potvrdi nedostaje ____: bez njega ne vrijedi.',
    en: 'The certificate is missing a stamp; without it, it is not valid.',
    opts: ['pečat', 'šalter', 'red', 'ured'],
    answer: 'pečat',
    tip: 'The pečat is the official stamp that makes a paper valid. The šalter is the counter, red is the line, and the ured is the office.',
  },
  {
    mode: 'salter',
    q: 'Zahtjev se ____ osobno, na šalteru broj pet.',
    en: 'The application is submitted in person, at counter number five.',
    opts: ['podnosi', 'otvara', 'proziva', 'podiže'],
    answer: 'podnosi',
    tip: 'A request is submitted with podnijeti / podnositi: zahtjev se podnosi. Otvarati goes with račun, prozivati with a name or number, and podizati is for collecting money or a finished document, not for handing one in.',
  },
  {
    mode: 'salter',
    q: 'Koji dokument pokazuje gdje i kada ste došli na svijet?',
    en: 'Which document shows where and when you were born?',
    opts: ['rodni list', 'vozačka dozvola', 'boravišna dozvola', 'potvrda o prebivalištu'],
    answer: 'rodni list',
    tip: 'The rodni list is the birth certificate. A vozačka dozvola is a driver’s license, a boravišna dozvola is a residence permit, and a potvrda o prebivalištu shows where you live now.',
  },
  {
    mode: 'salter',
    q: 'Koji osobni broj trebate za gotovo svaki službeni posao u Hrvatskoj?',
    en: 'Which personal number do you need for almost every official matter in Croatia?',
    opts: ['OIB', 'broj u redu', 'poštanski broj', 'broj šaltera'],
    answer: 'OIB',
    tip: 'The OIB is the personal identification number: a bank account, a contract and a tax form all ask for it. The broj u redu is your ticket in the line, a poštanski broj is a zip code, and the broj šaltera is the number of the counter.',
  },

  // ── oblik ─────────────────────────────────────────────────────────────────
  {
    mode: 'oblik',
    q: 'Dobar dan, trebam potvrdu o ____.',
    en: 'Good afternoon, I need a certificate of residence.',
    opts: ['prebivalištu', 'prebivalište', 'prebivališta', 'prebivalištem'],
    answer: 'prebivalištu',
    tip: 'Potvrda o + the locative: o prebivalištu, o nekažnjavanju. Prebivalište is the nominative and accusative, prebivališta the genitive, prebivalištem the instrumental.',
  },
  {
    mode: 'oblik',
    q: 'Trebate priložiti presliku ____.',
    en: 'You need to attach a copy of your passport.',
    opts: ['putovnice', 'putovnica', 'putovnicu', 'putovnicom'],
    answer: 'putovnice',
    tip: 'A copy of something is preslika + the genitive: preslika putovnice, preslika diplome. Putovnica is the nominative, putovnicu the accusative, putovnicom the instrumental.',
  },
  {
    mode: 'oblik',
    q: 'Obrazac se predaje ____ šalteru broj dva.',
    en: 'The form is handed in at counter number two.',
    opts: ['na', 'u', 'o', 'za'],
    answer: 'na',
    tip: 'At the counter is na + the locative: na šalteru. U would put you inside the counter, o šalteru means "about the counter", and za does not take the form šalteru.',
  },
  {
    mode: 'oblik',
    q: 'Ja sam državljanka ____.',
    en: 'I am a citizen of Germany.',
    opts: ['Njemačke', 'Njemačka', 'Njemačku', 'Njemačkoj'],
    answer: 'Njemačke',
    tip: 'A citizen of a country is državljanin / državljanka + the genitive: Njemačke. Njemačka is the nominative, Njemačku the accusative, and Njemačkoj the dative and locative (u Njemačkoj).',
  },
  {
    mode: 'oblik',
    q: 'Potrebno je platiti pristojbu prije ____ zahtjeva.',
    en: 'The fee must be paid before the application is handed in.',
    opts: ['predaje', 'predaju', 'predaja', 'predajom'],
    answer: 'predaje',
    tip: 'Prije takes the genitive: prije predaje. Predaja is the nominative, predaju the accusative, predajom the instrumental.',
  },
  {
    mode: 'oblik',
    lead: '— Kada mogu podići boravišnu dozvolu?',
    q: '— ____ otprilike tri tjedna.',
    en: 'In about three weeks.',
    opts: ['Za', 'Od', 'Pod', 'Prije'],
    answer: 'Za',
    tip: '"In" for a time counted from now is za + the accusative: za tri tjedna. Prije tri tjedna is "three weeks ago". Od is "from, since", and pod is "under".',
  },
  {
    mode: 'oblik',
    q: 'Potvrda vrijedi šest ____.',
    en: 'The certificate is valid for six months.',
    opts: ['mjeseci', 'mjesec', 'mjeseca', 'mjesecima'],
    answer: 'mjeseci',
    tip: 'After five and above the noun is in the genitive plural: šest mjeseci. Mjesec is the form after one, mjeseca after two, three and four, and mjesecima is the dative, locative and instrumental plural.',
  },
  {
    mode: 'oblik',
    q: 'Molimo ispunite obrazac tiskanim ____.',
    en: 'Please fill out the form in block letters.',
    opts: ['slovima', 'slova', 'slovo', 'slovu'],
    answer: 'slovima',
    tip: 'The means is the instrumental with no preposition, and tiskanim already shows the plural: tiskanim slovima. Slova is the nominative, accusative and genitive, slovo is one letter, and slovu is the dative and locative singular.',
  },
  {
    mode: 'oblik',
    q: 'Broj ____ putovnice je 012345678.',
    en: 'My passport number is 012345678.',
    opts: ['moje', 'moja', 'moju', 'mojoj'],
    answer: 'moje',
    tip: 'The number of my passport: putovnice is a genitive, and moj agrees with it, moje putovnice. Moja is the nominative, moju the accusative, mojoj the dative and locative.',
  },

  // ── obavijest ─────────────────────────────────────────────────────────────
  {
    mode: 'obavijest',
    q: 'Koja rečenica zvuči kao službena obavijest na zidu ureda?',
    en: 'Which sentence sounds like an official notice on an office wall?',
    opts: [
      'Dokumenti se predaju u sobi broj dva.',
      'Daj mi dokumente ovdje.',
      'Ja predajem dokumente tebi.',
      'Hej, dokumenti idu tamo!',
    ],
    answer: 'Dokumenti se predaju u sobi broj dva.',
    tip: 'A notice does not say who does it: the verb takes se and the thing is the subject. Daj mi is a ti command, Ja predajem… tebi is one person talking to another, and Hej… is a shout.',
  },
  {
    mode: 'obavijest',
    q: '____ je priložiti presliku osobne iskaznice.',
    en: 'A copy of the ID card must be attached.',
    opts: ['Potrebno', 'Potreban', 'Potrebna', 'Potrebni'],
    answer: 'Potrebno',
    tip: 'With no subject, "it is necessary" is neuter: potrebno je + the infinitive. Potreban, potrebna and potrebni are forms that need a noun to agree with (potreban je obrazac).',
  },
  {
    mode: 'obavijest',
    lead: 'Na šalteru službenica govori stranki.',
    q: 'Koja je rečenica primjerena?',
    en: 'Which sentence is appropriate?',
    opts: [
      'Trebate li potvrdu? Uzmite broj.',
      'Trebaš li potvrdu? Uzmi broj.',
      'Trebate li potvrdu? Uzmi broj.',
      'Hoćeš potvrdu? Čekaj.',
    ],
    answer: 'Trebate li potvrdu? Uzmite broj.',
    tip: 'An office speaks in Vi from start to finish: trebate, uzmite. The second and fourth are ti, and the third begins in Vi and falls into the ti command uzmi.',
  },
  {
    mode: 'obavijest',
    q: 'Pristojba ____ plaća na pošti ili u banci.',
    en: 'The fee is paid at the post office or the bank.',
    opts: ['se', 'je', 'su', 'ju'],
    answer: 'se',
    tip: 'The notice register: the thing + se + the verb, with nobody named. Pristojba se plaća. Je and su are helping verbs that do not go with the present plaća, and ju means "her, it".',
  },
  {
    mode: 'obavijest',
    lead: 'Molimo pričekajte da Vas prozovu.',
    q: 'Što trebate učiniti?',
    en: 'What are you supposed to do?',
    opts: [
      'Wait until your number or name is called.',
      'Call the clerk on the phone.',
      'Go straight to the counter.',
      'Come back tomorrow.',
    ],
    answer: 'Wait until your number or name is called.',
    tip: 'Pričekajte is "wait", and da Vas prozovu is "for them to call you out". Nothing is said about phoning, about going up at once or about another day.',
  },
  {
    mode: 'obavijest',
    q: 'Kako na šalteru pristojno počinjete?',
    en: 'How do you begin politely at the counter?',
    opts: [
      'Dobar dan, koje dokumente trebam za boravišnu dozvolu?',
      'Bok, daj mi dozvolu.',
      'Dozvolu, brzo!',
      'Ej, ti, treba mi papir.',
    ],
    answer: 'Dobar dan, koje dokumente trebam za boravišnu dozvolu?',
    tip: 'A greeting, then a clear question. Bok and daj mi are for friends, Dozvolu, brzo! is an order, and Ej, ti is rude to anyone.',
  },
  {
    mode: 'obavijest',
    q: 'Niste razumjeli službenicu. Što kažete?',
    en: 'You did not understand the clerk. What do you say?',
    opts: [
      'Možete li, molim Vas, ponoviti?',
      'Što?',
      'Ponovi!',
      'Ne razumijem te, govori sporije.',
    ],
    answer: 'Možete li, molim Vas, ponoviti?',
    tip: 'Možete li… ponoviti? with molim Vas is the polite request in Vi. Što? on its own is abrupt, Ponovi! is a ti command, and te and govori are ti forms as well.',
  },
  {
    mode: 'obavijest',
    lead: 'Službenik: „Kakav boravak imate u Hrvatskoj?“',
    q: 'Koji je odgovor potpun i službeni?',
    en: 'Which answer is complete and official?',
    opts: ['Imam privremeni boravak.', 'Tu sam malo, pa idem.', 'Ne znam ja to.', 'Kako kad.'],
    answer: 'Imam privremeni boravak.',
    tip: 'The official terms are privremeni boravak (temporary residence) and stalni boravak (permanent residence). The other three are chat: "I am here for a bit", "I would not know", "it depends".',
  },
  {
    mode: 'obavijest',
    lead: 'Dokumenti se podižu osobno, uz osobnu iskaznicu.',
    q: 'Što znači ova obavijest?',
    en: 'What does this notice mean?',
    opts: [
      'You must collect the documents yourself and show your ID.',
      'The documents will be mailed to you.',
      'Someone else can collect them without ID.',
      'You must leave your ID at the office.',
    ],
    answer: 'You must collect the documents yourself and show your ID.',
    tip: 'Podići is "to collect", osobno is "in person", and uz osobnu iskaznicu is "with your ID card on you". The notice says nothing about mail, and it rules out sending someone else.',
  },
];
