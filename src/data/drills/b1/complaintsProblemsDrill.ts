// src/data/drills/b1/complaintsProblemsDrill.ts
//
// B1 WHEN SOMETHING GOES WRONG — the drill for the `complaints-problems` lesson
// (B1 position 45).
//
// Three modes, nine items each:
//   kvar  — reporting the fault, not a culprit: ne radi, pokvarila se, nema + genitive,
//           došlo je do + genitive, nije u redu s + instrumental, ovo nije ono što
//   molba — asking for a fix: možete li, biste li mogli, htjela bih, da + present for
//           someone else, uložiti žalbu, hvala na + locative
//   ton   — polite or rude: how to open, how to stay in Vi, how to ask for the manager,
//           how to close
//
// Book pages (printed numbers):
//   Razgovarajte s nama! A2–B1 textbook — 47 ("Oprostite što kasnimo.", "Sve je u
//   redu."), 58 ("Sada je problem u mojem šefu."), 81 ("Imam problema s autom. Odvezao sam
//   ga jutros k automehaničaru.", "nešto s kočnicama nije u redu"), 85 (the role play kod
//   automehaničara), 88 ("Molim vas, mogu li razgovarati s gospođom Pejić?", "Oprostite,
//   pogriješio / pogriješila sam broj.", "Veza je loša."), 104 ("popraviti sve pokvarene
//   stvari"), 119 (IZRAŽAVANJE NEZADOVOLJSTVA: "Nisam baš zadovoljna.", "Posao je loše
//   napravljen.").
//
// Where the book and the lesson differ:
//   - The book has no complaint at a hotel desk, in a shop or in a restaurant. Those
//     situations, and the words žalba, voditelj, račun nije točan and došlo je do greške,
//     come from the lesson. From the book the drill takes the car that will not behave
//     (page 81), the wrong number (page 88) and one phrase of dissatisfaction (page 119).
//   - The book's list of dissatisfaction phrases belongs to the satisfaction-
//     disappointment lesson; only one item here uses one.
//   - Možete li…? and Biste li mogli…? are both polite, and so are Htio bih… and Želio
//     bih…; they are never offered against each other. Where the item asks for the
//     softest request, the other options are commands, not Možete li.
//   - Naručio sam juhu, a dobio sam salatu: ali would also be correct there, so ali is
//     not among the options.
//   - Grammar-order fence: everything up to reported speech is behind this lesson and
//     may be used (the conditional, da + present, jer, već + present). Nothing from B2:
//     no passive participles are tested and no past conditional.

import type { ModeDrillItem } from '../../../components/practice/ModeDrill';

export const COMPLAINTS_PROBLEMS_MODE_LABELS: Record<string, string> = {
  kvar: '🔧 Što nije u redu?',
  molba: '🙏 Možete li…?',
  ton: '🎚️ Pristojno ili grubo',
};

export const COMPLAINTS_PROBLEMS_DRILL_DATA: ModeDrillItem[] = [
  // ── kvar ──────────────────────────────────────────────────────────────────
  {
    mode: 'kvar',
    q: 'Oprostite, u sobi nema tople ____.',
    en: 'Excuse me, there is no hot water in the room.',
    opts: ['vode', 'voda', 'vodu', 'vodom'],
    answer: 'vode',
    tip: 'Nema takes the genitive, and tople already shows it: nema tople vode. Voda is the nominative, vodu the accusative, vodom the instrumental.',
  },
  {
    mode: 'kvar',
    q: 'Klima ____ već dva dana.',
    en: 'The air conditioning has not been working for two days.',
    opts: ['ne radi', 'ne raditi', 'neće raditi', 'ne radila'],
    answer: 'ne radi',
    tip: 'Something that started in the past and still goes on is već + the present: ne radi već dva dana. Neće raditi is the future, ne raditi is an infinitive, and ne radila has no helping verb.',
  },
  {
    mode: 'kvar',
    q: 'Perilica ____ pokvarila i voda curi po podu.',
    en: 'The washing machine has broken down and water is leaking over the floor.',
    opts: ['se', 'je', 'su', 'ju'],
    answer: 'se',
    tip: 'A thing breaks by itself with pokvariti se: perilica se pokvarila (after se, the helping verb je is left out). With je alone, the machine would have broken something else. Su is plural, and ju means "her, it".',
  },
  {
    mode: 'kvar',
    q: 'Mislim da je došlo ____ greške u računu.',
    en: 'I think there has been a mistake in the bill.',
    opts: ['do', 'na', 'u', 'od'],
    answer: 'do',
    tip: 'Došlo je do + the genitive: something happened, and nobody is blamed. Na and u do not take greške here, and od would mean "away from the mistake".',
  },
  {
    mode: 'kvar',
    q: 'Auto ima samo tri godine, a nešto nije u redu s ____.',
    en: 'The car is only three years old, and something is wrong with the brakes.',
    opts: ['kočnicama', 'kočnice', 'kočnica', 'kočnicu'],
    answer: 'kočnicama',
    tip: 'Nije u redu s + the instrumental: s kočnicama. Kočnice is the nominative and accusative plural, kočnica the genitive plural, kočnicu the accusative singular.',
  },
  {
    mode: 'kvar',
    q: 'Ovo nije ono ____ sam naručio.',
    en: 'This is not what I ordered.',
    opts: ['što', 'tko', 'da', 'jer'],
    answer: 'što',
    tip: '"What I ordered" is ono što: ono points at the thing and što opens the clause. Tko is for people, da would need a full statement after it, and jer gives a reason.',
  },
  {
    mode: 'kvar',
    q: 'Naručio sam juhu, ____ dobio sam salatu.',
    en: 'I ordered soup, and what I got was salad.',
    opts: ['a', 'jer', 'ako', 'da'],
    answer: 'a',
    tip: 'A sets two facts side by side and lets the mismatch speak for itself. Jer ("because") would make the soup the cause of the salad, ako is "if", and da does not join two finished events.',
  },
  {
    mode: 'kvar',
    q: 'Račun nije ____.',
    en: 'The bill is not correct.',
    opts: ['točan', 'točno', 'točna', 'točni'],
    answer: 'točan',
    tip: 'The adjective agrees with račun, masculine singular: točan. Točno is the neuter form and the adverb, točna is feminine, and točni is plural.',
  },
  {
    mode: 'kvar',
    q: 'Grijanje ne radi već ____ jutra.',
    en: 'The heating has not been working since this morning.',
    opts: ['od', 'do', 'za', 'na'],
    answer: 'od',
    tip: 'Od + the genitive gives the starting point: od jutra, "since the morning". Do jutra would mean "until the morning". Za and na do not take jutra.',
  },

  // ── molba ─────────────────────────────────────────────────────────────────
  {
    mode: 'molba',
    lead: 'Gost govori recepcionaru.',
    q: '____ li to provjeriti, molim Vas?',
    en: 'Could you check that, please?',
    opts: ['Možete', 'Možeš', 'Moći', 'Mogli'],
    answer: 'Možete',
    tip: 'Molim Vas shows the guest is saying Vi, so the verb is možete. Možeš is the ti form. Moći is the infinitive, and mogli is a participle with no helping verb.',
  },
  {
    mode: 'molba',
    lead: 'Govori Ana.',
    q: 'Htjela ____ zamijeniti ovu jaknu jer ima rupu na rukavu.',
    en: 'I would like to exchange this jacket because it has a hole in the sleeve.',
    opts: ['bih', 'bi', 'bismo', 'biste'],
    answer: 'bih',
    tip: 'The conditional for ja is bih: htjela bih. Bi is for ti and for on / ona, bismo for mi, and biste for vi.',
  },
  {
    mode: 'molba',
    q: 'Možete li mi pomoći s ____?',
    en: 'Could you help me with this?',
    opts: ['ovim', 'ovo', 'ovog', 'ovi'],
    answer: 'ovim',
    tip: 'Pomoći s + the instrumental: s ovim. Ovo is the nominative and accusative, ovog the genitive, and ovi is the plural "these".',
  },
  {
    mode: 'molba',
    q: 'Htio bih uložiti ____.',
    en: 'I would like to file a complaint.',
    opts: ['žalbu', 'žalba', 'žalbi', 'žalbom'],
    answer: 'žalbu',
    tip: 'Uložiti takes a direct object in the accusative: uložiti žalbu. Žalba is the nominative, žalbi the dative and locative, žalbom the instrumental.',
  },
  {
    mode: 'molba',
    q: 'Možete li poslati nekoga ____ to pogleda?',
    en: 'Could you send someone to take a look at it?',
    opts: ['da', 'što', 'jer', 'kad'],
    answer: 'da',
    tip: 'When someone else is to do the second action, Croatian uses da + the present: poslati nekoga da to pogleda. Što does not open a purpose, jer gives a reason, and kad would mean "when he looks at it".',
  },
  {
    mode: 'molba',
    q: '____ li mi mogli poslati novi račun e-poštom?',
    en: 'Could you possibly send me a new bill by e-mail?',
    opts: ['Biste', 'Bih', 'Bismo', 'Budete'],
    answer: 'Biste',
    tip: 'The softest request is the conditional in Vi: biste li mogli. Bih is "I would" and bismo "we would". Budete is the form for futur II and does not make a request.',
  },
  {
    mode: 'molba',
    lead: 'Gost pita recepcionara.',
    q: 'Kada ____ to popraviti?',
    en: 'When will you fix it?',
    opts: ['ćete', 'ste', 'biste', 'budete'],
    answer: 'ćete',
    tip: 'The future is ću, ćeš, će… + the infinitive, and to a stranger it is Vi: kada ćete to popraviti. Ste, biste and budete all need a participle (popravili), not the infinitive popraviti.',
  },
  {
    mode: 'molba',
    q: 'Hvala Vam ____ razumijevanju.',
    en: 'Thank you for your understanding.',
    opts: ['na', 'za', 'o', 'u'],
    answer: 'na',
    tip: 'Hvala na + the locative: na razumijevanju, na pomoći. Za takes the accusative (razumijevanje), not razumijevanju. O and u do not follow hvala.',
  },
  {
    mode: 'molba',
    q: 'Molim Vas, ____ mi drugu sobu.',
    en: 'Please give me a different room.',
    opts: ['dajte', 'daj', 'dati', 'dali'],
    answer: 'dajte',
    tip: 'Vas shows Vi, so the command is the form in -te: dajte. Daj is the ti command and clashes with Vas. Dati is the infinitive, and dali is a participle with no helping verb.',
  },

  // ── ton ───────────────────────────────────────────────────────────────────
  {
    mode: 'ton',
    q: 'Kako pristojno počinjete žalbu na recepciji?',
    en: 'How do you open a complaint politely at the front desk?',
    opts: [
      'Oprostite, imam problem.',
      'Hej, vi tamo!',
      'Ovo je katastrofa!',
      'Tko je ovdje glavni?',
    ],
    answer: 'Oprostite, imam problem.',
    tip: 'Open with Oprostite and name the problem calmly. Hej, vi tamo! is a shout, Ovo je katastrofa! starts with an accusation, and Tko je ovdje glavni? is a challenge.',
  },
  {
    mode: 'ton',
    q: 'Koja rečenica javlja kvar, a nikoga ne optužuje?',
    en: 'Which sentence reports the fault without blaming anyone?',
    opts: [
      'Klima ne radi.',
      'Vi ste pokvarili klimu.',
      'Zašto niste popravili klimu?',
      'Opet ste zaboravili klimu!',
    ],
    answer: 'Klima ne radi.',
    tip: 'Croatian reports the fault with the thing as the subject: klima ne radi. The other three make the staff the subject (vi ste…, niste…, ste zaboravili) and so blame them.',
  },
  {
    mode: 'ton',
    q: 'Koja je molba najblaža?',
    en: 'Which request is the softest?',
    opts: [
      'Smijem li Vas zamoliti da to provjerite?',
      'Provjerite to.',
      'Provjerite to odmah!',
      'Morate to provjeriti.',
    ],
    answer: 'Smijem li Vas zamoliti da to provjerite?',
    tip: 'A question that asks leave to ask (Smijem li Vas zamoliti…) gives the other person room to answer. Provjerite to is a bare command, odmah! makes it sharper, and morate ("you must") is an order.',
  },
  {
    mode: 'ton',
    q: 'Na računu je jedna kava previše. Što kažete konobaru?',
    en: 'There is one coffee too many on the check. What do you say to the waiter?',
    opts: [
      'Oprostite, čini mi se da je na računu greška.',
      'Vi me varate!',
      'Ovo neću platiti.',
      'Ne znate računati.',
    ],
    answer: 'Oprostite, čini mi se da je na računu greška.',
    tip: 'Say that you think there is a mistake and let the waiter look. Vi me varate! ("you are cheating me") and Ne znate računati are accusations, and Ovo neću platiti is a refusal before anyone has looked.',
  },
  {
    mode: 'ton',
    q: 'Koja je molba od početka do kraja u obliku „Vi“?',
    en: 'Which request stays in the Vi form from start to finish?',
    opts: [
      'Možete li mi pomoći? Hvala Vam.',
      'Možete li mi pomoći? Hvala ti.',
      'Možeš li mi pomoći? Hvala Vam.',
      'Pomozi mi, molim Vas.',
    ],
    answer: 'Možete li mi pomoći? Hvala Vam.',
    tip: 'Možete and Vam are both Vi. The other three mix the two: možete with ti, možeš with Vam, and the ti command pomozi with Vas. Once you say Vi, every form stays Vi.',
  },
  {
    mode: 'ton',
    q: 'Recepcionar je obećao poslati majstora. Kako završavate razgovor?',
    en: 'The desk clerk has promised to send a repairman. How do you end the conversation?',
    opts: [
      'Hvala Vam na pomoći. Doviđenja!',
      'Napokon! Bilo je i vrijeme.',
      'Dobro, ali požurite.',
      'Ajde bog, stari.',
    ],
    answer: 'Hvala Vam na pomoći. Doviđenja!',
    tip: 'A complaint that was dealt with ends with thanks. Napokon! Bilo je i vrijeme ("about time") and Dobro, ali požurite are grudging, and Ajde bog, stari is how you leave a friend, not a hotel desk.',
  },
  {
    mode: 'ton',
    q: 'Recepcionar Vam ne može pomoći. Što kažete?',
    en: 'The desk clerk cannot help you. What do you say?',
    opts: [
      'Mogu li, molim Vas, razgovarati s voditeljem?',
      'Zovite šefa, odmah!',
      'Vi ništa ne znate.',
      'Dajte mi šefa.',
    ],
    answer: 'Mogu li, molim Vas, razgovarati s voditeljem?',
    tip: 'Mogu li… razgovarati s… is the polite way to ask for another person. Zovite šefa, odmah! and Dajte mi šefa are orders, and Vi ništa ne znate insults the clerk.',
  },
  {
    mode: 'ton',
    q: 'Nazvali ste servis, ali javio se netko drugi: krivi broj. Što kažete?',
    en: 'You called the repair shop, but someone else answered: wrong number. What do you say?',
    opts: [
      'Oprostite, pogriješio sam broj.',
      'Tko si ti?',
      'Zašto se Vi javljate?',
      'Veza je loša.',
    ],
    answer: 'Oprostite, pogriješio sam broj.',
    tip: 'The mistake is yours, so you apologize: Oprostite, pogriješio sam broj. Tko si ti? is ti to a stranger and rude, Zašto se Vi javljate? blames the other person, and Veza je loša means the line is bad, which is not the problem.',
  },
  {
    mode: 'ton',
    lead: 'Majstor je bio jučer, ali perilica opet curi. Govori Ana.',
    q: 'Kako to kaže pristojno, ali jasno?',
    en: 'How does she say it politely but clearly?',
    opts: [
      'Nažalost, nisam zadovoljna: perilica opet ne radi.',
      'Vi ste najgori majstor na svijetu.',
      'Baš me briga, neću platiti.',
      'Sjajno! Samo tako naprijed!',
    ],
    answer: 'Nažalost, nisam zadovoljna: perilica opet ne radi.',
    tip: 'Say you are not satisfied and name the fault: clear, and nobody is insulted. Vi ste najgori majstor is an insult, Baš me briga is slang for "I could not care less", and Sjajno! Samo tako naprijed! is praise.',
  },
];
