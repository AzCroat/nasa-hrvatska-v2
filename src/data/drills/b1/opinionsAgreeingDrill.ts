// src/data/drills/b1/opinionsAgreeingDrill.ts
//
// B1 OPINIONS AND AGREEING — the drill for the `opinions-agreeing` lesson
// (B1 position 38).
//
// Three modes, nine items each:
//   stav     — opening an opinion and the grammar inside it: mislim da, čini mi se da,
//              po mom mišljenju, rekao bih da, siguran / sigurna sam da, ovisiti o
//   slaganje — agreeing and disagreeing: slažem se, slagati se s + instrumental, imati
//              pravo, djelomično… međutim, s druge strane, baš naprotiv
//   ton      — how strong and how polite: sure or hedged, gentle or blunt, Vi or ti,
//              dodging an answer, asking for an example
//
// Book pages (printed numbers):
//   Razgovarajte s nama! A2–B1 textbook — 52 ("Ja mislim da samo dinamičan i aktivan život
//   može biti kvalitetan"), 53 and 81 ("Imaš pravo."), 59 (IZRAŽAVANJE MIŠLJENJA: "Po
//   meni…", "Smatram da…", "Siguran/sigurna sam da…", "Gotovo sam siguran…", "Mislim
//   da…", "Čini mi se da…"), 68 (kuća ili stan, for and against), 69 (IZRAŽAVANJE
//   SLAGANJA: "Slažem se. Potpuno se slažem.", "Tako je.", "Točno tako.", "Imaš/imate
//   pravo.", "I ja mislim tako."; NESLAGANJA: "Ne slažem se.", "Ne mogu se složiti s
//   Vama.", "Ne bih se složila s Vama.", "To je pogrešno.", "Nemate pravo.", "Ne dijelim
//   Vaše mišljenje."; ODGOVARANJE NA ARGUMENTE: "Da, ali…", "Baš naprotiv…", "Možete li
//   nam dati primjer?"), 100 (a neutral answer instead of an opinion: "Teško je reći…"),
//   114 ("Čini mi se da je stigla i naša večera!").
//
// Where the book and the lesson differ:
//   - The book says "Po meni…"; the lesson says "Po mom mišljenju…". Both are standard
//     (so is po mojem mišljenju), and they are never set against each other.
//   - The lesson teaches imati pravo for "to be right" and notes that biti u pravu is
//     also said. Both are standard; biti u pravu is never offered as a wrong answer.
//   - Rekao bih da, djelomično se slažem, s druge strane and "Razumijem, ali…" are the
//     lesson's; the book does not have them. The book's Smatram da and Vjerujem da are
//     not in the lesson and are not tested.
//   - The book lists "To je pogrešno." and "Nemate pravo." as plain ways to disagree; the
//     lesson says to disagree gently first. The drill treats those two as correct
//     Croatian that is blunt, never as wrong forms.
//   - Grammar-order fence: the conditional (A2), comparatives, the instrumental and
//     relative clauses are behind this lesson and are used. Infinitive against da,
//     cause and purpose, and reported speech come later; no item depends on them.

import type { ModeDrillItem } from '../../../components/practice/ModeDrill';

export const OPINIONS_AGREEING_MODE_LABELS: Record<string, string> = {
  stav: '💬 Mislim da…',
  slaganje: '🤝 Slažem se, ali…',
  ton: '🎚️ Blago ili oštro',
};

export const OPINIONS_AGREEING_DRILL_DATA: ModeDrillItem[] = [
  // ── stav ──────────────────────────────────────────────────────────────────
  {
    mode: 'stav',
    q: 'Mislim ____ je učenje jezika lakše kad si mlad.',
    en: 'I think that learning a language is easier when you are young.',
    opts: ['da', 'što', 'jer', 'ako'],
    answer: 'da',
    tip: 'Every opinion opener takes da + a clause: mislim da, čini mi se da, siguran sam da. English can drop "that"; Croatian cannot drop da. Što, jer ("because") and ako ("if") do not introduce what you think.',
  },
  {
    mode: 'stav',
    q: 'Čini ____ se da to ovisi o osobi.',
    en: 'It seems to me that it depends on the person.',
    opts: ['mi', 'me', 'ja', 'sam'],
    answer: 'mi',
    tip: 'Čini mi se: "it seems to me", with the person in the dative. Me is the accusative, ja the nominative, and sam is a helping verb the phrase does not take.',
  },
  {
    mode: 'stav',
    q: 'Po mom ____, praksa je važnija od teorije.',
    en: 'In my opinion, practice is more important than theory.',
    opts: ['mišljenju', 'mišljenje', 'mišljenja', 'mišljenjem'],
    answer: 'mišljenju',
    tip: 'Po takes the locative, and mom already shows it: po mom mišljenju. Mišljenje is the nominative and accusative, mišljenja would need mog, and mišljenjem would need mojim.',
  },
  {
    mode: 'stav',
    lead: 'Govori Ivana.',
    q: '____ sam da je to najbolje rješenje.',
    en: 'I am sure that it is the best solution.',
    opts: ['Sigurna', 'Siguran', 'Sigurno', 'Sigurni'],
    answer: 'Sigurna',
    tip: 'The adjective agrees with the speaker. Ivana is a woman: sigurna sam. Siguran is what a man says, sigurno is the adverb "certainly", and sigurni is plural.',
  },
  {
    mode: 'stav',
    q: 'Rekao ____ da je Split ljeti prepun turista.',
    en: 'I would say that Split is packed with tourists in summer.',
    opts: ['bih', 'bi', 'sam', 'ću'],
    answer: 'bih',
    tip: 'The cautious opener is the conditional: rekao bih da. Bi is the form for ti and on. Rekao sam is the past, "I said", not "I would say", and ću cannot stand with the participle rekao.',
  },
  {
    mode: 'stav',
    q: 'To ovisi ____ osobi.',
    en: 'It depends on the person.',
    opts: ['o', 'na', 'za', 'u'],
    answer: 'o',
    tip: 'Ovisiti o + the locative: o osobi, o cijeni, o vremenu. English says "on", but na does not follow ovisiti, and neither do za and u.',
  },
  {
    mode: 'stav',
    q: 'Zanimljivo, nisam o ____ razmišljao.',
    en: 'Interesting, I had not thought about that.',
    opts: ['tome', 'to', 'toga', 'tim'],
    answer: 'tome',
    tip: 'Razmišljati o + the locative: o tome. To is the nominative and accusative, toga the genitive, and tim the instrumental.',
  },
  {
    mode: 'stav',
    q: 'Mislim da bi grad ____ imati više biciklističkih staza.',
    en: 'I think the city should have more bike lanes.',
    opts: ['trebao', 'trebala', 'trebali', 'trebati'],
    answer: 'trebao',
    tip: '"Should" is the conditional of trebati, and the participle agrees with the subject. Grad is masculine singular: bi trebao. Trebala is feminine, trebali is plural, and trebati is the infinitive, which cannot follow bi.',
  },
  {
    mode: 'stav',
    q: 'Nisam siguran, ____ mislim da je vlak jeftiniji.',
    en: 'I am not sure, but I think the train is cheaper.',
    opts: ['ali', 'da', 'jer', 'ili'],
    answer: 'ali',
    tip: 'A hedge is followed by ali: Nisam siguran, ali… Da would make the next clause the thing you are unsure of, jer would give a reason for not being sure, and ili means "or".',
  },

  // ── slaganje ──────────────────────────────────────────────────────────────
  {
    mode: 'slaganje',
    q: 'Potpuno ____ slažem.',
    en: 'I completely agree.',
    opts: ['se', 'sam', 'me', 'mi'],
    answer: 'se',
    tip: 'Slagati se is a verb with se: slažem se, ne slažem se. Sam would copy English "I am agree", and me and mi are forms of "I" that the verb does not take.',
  },
  {
    mode: 'slaganje',
    lead: 'Razgovarate s prijateljem.',
    q: 'Ne slažem se s ____ u vezi s tim.',
    en: 'I do not agree with you about that.',
    opts: ['tobom', 'tebe', 'tebi', 'ti'],
    answer: 'tobom',
    tip: 'Slagati se s + the instrumental: s tobom. Tebe is the genitive and accusative, tebi the dative, and ti the nominative.',
  },
  {
    mode: 'slaganje',
    lead: 'Razgovarate s profesoricom.',
    q: 'Ne mogu se složiti s ____.',
    en: 'I cannot agree with you.',
    opts: ['Vama', 'Vas', 'Vi', 'Vaš'],
    answer: 'Vama',
    tip: 'S + the instrumental of Vi: s Vama. Vas is the genitive and accusative, Vi the nominative, and Vaš means "your".',
  },
  {
    mode: 'slaganje',
    q: '____ pravo, trebali smo krenuti ranije.',
    en: 'You are right, we should have left earlier.',
    opts: ['Imaš', 'Jesi', 'Znaš', 'Budi'],
    answer: 'Imaš',
    tip: 'Being right is something you have: imati pravo, imaš pravo. Jesi pravo copies English word for word and is not Croatian. Znaš pravo and budi pravo are not phrases.',
  },
  {
    mode: 'slaganje',
    q: 'Djelomično se slažem, ____ cijena je previsoka.',
    en: 'I partly agree; however, the price is too high.',
    opts: ['međutim', 'zato', 'jer', 'dakle'],
    answer: 'međutim',
    tip: 'Međutim ("however") brings in the objection after half-agreeing. Zato ("that is why") and dakle ("so") would draw a conclusion, and jer ("because") would give a reason for agreeing.',
  },
  {
    mode: 'slaganje',
    q: 'To je točno, ali s druge ____, vlak je jeftiniji od auta.',
    en: 'That is true, but then again, the train is cheaper than the car.',
    opts: ['strane', 'stranu', 'strana', 'stranom'],
    answer: 'strane',
    tip: 'S druge strane is a fixed phrase with the genitive, literally "from the other side". Stranu is the accusative, strana the nominative, and stranom would need drugom.',
  },
  {
    mode: 'slaganje',
    lead: '— Mislim da je bolje stanovati u centru. — … I ja mislim tako.',
    q: 'Što ide na prazno mjesto?',
    en: 'What goes in the gap?',
    opts: ['Slažem se.', 'Ne slažem se.', 'Baš naprotiv.', 'To je pogrešno.'],
    answer: 'Slažem se.',
    tip: 'I ja mislim tako ("I think so too") can only follow agreement: Slažem se. Ne slažem se, Baš naprotiv ("quite the opposite") and To je pogrešno ("that is wrong") all disagree.',
  },
  {
    mode: 'slaganje',
    lead: '— Stan je bolji od kuće: lako ga je održavati. — …, kuća ima više prostora i privatnosti.',
    q: 'Koji početak pokazuje da se drugi govornik ne slaže?',
    en: 'Which opening shows that the second speaker disagrees?',
    opts: ['Baš naprotiv', 'Tako je', 'Točno tako', 'Istina je'],
    answer: 'Baš naprotiv',
    tip: 'Baš naprotiv ("quite the opposite") turns the argument round. Tako je, Točno tako and Istina je are three ways of saying "that is right".',
  },
  {
    mode: 'slaganje',
    q: 'Slažeš li se ____ mnom?',
    en: 'Do you agree with me?',
    opts: ['sa', 'iz', 'za', 'o'],
    answer: 'sa',
    tip: 'Slagati se takes s / sa + the instrumental, and before mnom the form is sa: sa mnom. Iz, za and o do not go with slagati se.',
  },

  // ── ton ───────────────────────────────────────────────────────────────────
  {
    mode: 'ton',
    q: 'Koji izraz pokazuje da govornik NIJE sasvim siguran?',
    en: 'Which opener shows the speaker is NOT entirely sure?',
    opts: ['Čini mi se da…', 'Siguran sam da…', 'Znam da…', 'Jasno je da…'],
    answer: 'Čini mi se da…',
    tip: 'Čini mi se da ("it seems to me that") is the soft opener. Siguran sam da, Znam da ("I know that") and Jasno je da ("it is clear that") all claim certainty.',
  },
  {
    mode: 'ton',
    q: 'Koji je odgovor najblaži način da se ne složite?',
    en: 'Which reply is the gentlest way to disagree?',
    opts: ['Razumijem, ali nisam siguran u to.', 'To je pogrešno.', 'Nemaš pravo.', 'A, ne!'],
    answer: 'Razumijem, ali nisam siguran u to.',
    tip: 'Grant the other person something first (Razumijem), then add your doubt after ali. To je pogrešno, Nemaš pravo and A, ne! are correct Croatian, but they contradict flatly.',
  },
  {
    mode: 'ton',
    lead: 'Na sastanku razgovarate s direktoricom koju slabo poznajete.',
    q: 'Kako ćete se pristojno ne složiti?',
    en: 'How do you disagree politely?',
    opts: [
      'Ne bih se složio s Vama.',
      'Ne slažem se s tobom.',
      'Nemaš ti pojma.',
      'Ma daj, to je glupost.',
    ],
    answer: 'Ne bih se složio s Vama.',
    tip: 'Two softeners at once: the conditional (ne bih se složio) and Vi (s Vama). S tobom is the ti form, for friends. Nemaš ti pojma and Ma daj… are ti and insulting.',
  },
  {
    mode: 'ton',
    q: 'Prijatelj je rekao nešto s čim se potpuno slažete. Što mu kažete?',
    en: 'A friend has said something you fully agree with. What do you say to him?',
    opts: ['Imaš pravo.', 'Imate pravo, gospodine.', 'Ne dijelim Vaše mišljenje.', 'Možda, ali…'],
    answer: 'Imaš pravo.',
    tip: 'To a friend you say ti: imaš pravo. Imate pravo, gospodine is the Vi form, for a stranger. Ne dijelim Vaše mišljenje disagrees, and Možda, ali… only half agrees.',
  },
  {
    mode: 'ton',
    q: 'Koji izraz pokazuje najjače slaganje?',
    en: 'Which phrase shows the strongest agreement?',
    opts: ['Potpuno se slažem.', 'Djelomično se slažem.', 'Možda, ali…', 'Nisam siguran u to.'],
    answer: 'Potpuno se slažem.',
    tip: 'Potpuno is "completely". Djelomično is "partly", Možda, ali… is "maybe, but", and Nisam siguran u to is a polite doubt.',
  },
  {
    mode: 'ton',
    q: 'Ne želite reći svoje pravo mišljenje. Što kažete?',
    en: 'You do not want to give your real opinion. What do you say?',
    opts: ['Teško je reći…', 'Potpuno se slažem.', 'To je pogrešno.', 'Siguran sam da je tako.'],
    answer: 'Teško je reći…',
    tip: 'Teško je reći ("it is hard to say") is the neutral answer that commits you to nothing. The other three all take a side: full agreement, flat disagreement, and certainty.',
  },
  {
    mode: 'ton',
    q: 'Koji je izraz najslužbeniji?',
    en: 'Which opener is the most formal?',
    opts: ['Po mom mišljenju…', 'Mislim da…', 'Čini mi se da…', 'Ma ja mislim…'],
    answer: 'Po mom mišljenju…',
    tip: 'Po mom mišljenju ("in my opinion") belongs to meetings and writing. Mislim da is neutral, Čini mi se da is softer, and Ma ja mislim… is chatty, for friends.',
  },
  {
    mode: 'ton',
    lead: 'U raspravi je gospođa rekla nešto vrlo općenito, a Vi želite dokaz.',
    q: 'Što pitate?',
    en: 'What do you ask?',
    opts: ['Možete li nam dati primjer?', 'Imate pravo.', 'Točno tako.', 'I ja mislim tako.'],
    answer: 'Možete li nam dati primjer?',
    tip: 'Asking for an example is the polite way to test an argument, and Možete keeps it in Vi. Imate pravo, Točno tako and I ja mislim tako all accept what she said.',
  },
  {
    mode: 'ton',
    q: 'Koja rečenica prvo priznaje tuđi argument, a onda dodaje svoj?',
    en: 'Which sentence first accepts the other argument and then adds its own?',
    opts: [
      'Slažem se, ali odrasli imaju više strpljenja.',
      'Ne slažem se.',
      'Tako je. Točno tako.',
      'To je pogrešno.',
    ],
    answer: 'Slažem se, ali odrasli imaju više strpljenja.',
    tip: 'Agree, then add after ali: that is how a discussion moves on. Ne slažem se and To je pogrešno only reject, and Tako je. Točno tako. only agrees and adds nothing.',
  },
];
