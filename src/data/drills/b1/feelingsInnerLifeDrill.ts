// src/data/drills/b1/feelingsInnerLifeDrill.ts
//
// B1 FEELINGS AND INNER LIFE — the drill for the `feelings-inner-life` lesson
// (B1 position 30).
//
// Three modes, nine items each:
//   meni  — the feeling happens to you: žao mi je, hladno mi je, dosadno joj je, ništa
//           nam se ne radi, draže mi je, stalo mi je do, sram me je, nedostaješ mi
//   padez — the case after a verb of feeling: bojati se and sramiti se + genitive,
//           nadati se, veseliti se and čuditi se + dative, brinuti se za + accusative,
//           čežnja za + instrumental, žao mi je + genitive
//   sto   — what you say when: sympathy, meeting someone, a hope, a fear, not minding,
//           and the lesson's three words inat, snalaziti se and crven kao rak
//
// Book pages (printed numbers):
//   Razgovarajte s nama! A2–B1 textbook — 17 ("Drago mi je.", "Žao mi je, ne sjećam
//   se."), 31 ("Malo se bojim doći u hladnu kuću", "Ne moramo se brinuti"), 33 ("Drago mi
//   je što ćete doći k nama"), 42 ("Martina se brine za malu Danijelu"), 81 ("Baš mi je
//   drago da smo se sreli!", "Nadam se da će se tvojoj mami svidjeti Zagreb", "Veselimo se
//   prijateljima"), 89 ("Spava ti se.", "Ništa mi se ne radi."), 92 ("Nadamo se pobjedi.",
//   "Veselimo se novoj knjizi.", "Čudimo se priči."), 100 ("Svejedno mi je."), 134 (sjećati
//   se, bojati se, sramiti se… + genitive: "Alen se boji pasa.", "Navijač se srami
//   poraza."), 138 ("Bojim se zatvorenih prostora", "Boji se potresa"), 167 ("Žao mi je što
//   nisam…", "Jako mi je žao što…").
//
// Where the book and the lesson differ:
//   - The book spreads these phrases over many lessons and never sets them out as one
//     pattern. Hladno mi je, dosadno mi je, muka mi je, stalo mi je do, sram me je,
//     nedostaješ mi, draže mi je, and the words čežnja, inat and snalaziti se come from
//     the lesson.
//   - After drago mi je the book prints both što ("Drago mi je što te opet vidim") and da
//     ("Baš mi je drago da smo se sreli"). Both are standard, so no item sets them
//     against each other.
//   - Brinuti se takes za + accusative in the book and in the lesson; brinuti se o +
//     locative is standard too. The one item on it gives the noun in the accusative, so
//     only za fits, and the tip says so.
//   - Hladno mi je and zima mi je, vruće mi je and vrućina mi je are all in use; only the
//     lesson's forms appear, and the others are never offered as wrong.
//   - Grammar-order fence: the genitive, the dative and the instrumental after verbs
//     were all taught earlier. No relative koji, no indefinites, no reported speech; da
//     and što clauses appear only as given text.

import type { ModeDrillItem } from '../../../components/practice/ModeDrill';

export const FEELINGS_INNER_LIFE_MODE_LABELS: Record<string, string> = {
  meni: '💭 Žao mi je, hladno mi je',
  padez: '🔤 Čega se bojiš?',
  sto: '💬 Što kažeš kad…',
};

export const FEELINGS_INNER_LIFE_DRILL_DATA: ModeDrillItem[] = [
  // ── meni ──────────────────────────────────────────────────────────────────
  {
    mode: 'meni',
    q: '____ mi je, otvori prozor.',
    en: 'I am hot, open the window.',
    opts: ['Vruće', 'Vruć', 'Vruća', 'Vrući'],
    answer: 'Vruće',
    tip: 'The feeling stands in the neuter form and the person in the dative: vruće mi je. Vruć, vruća and vrući are adjectives that need a noun (vruć čaj, vruća juha).',
  },
  {
    mode: 'meni',
    q: 'Koja rečenica znači „I feel cold“?',
    opts: ['Hladno mi je.', 'Ja sam hladan.', 'Ja imam hladno.', 'Hladno sam.'],
    answer: 'Hladno mi je.',
    tip: 'The cold happens to you: hladno + mi (dative) + je. Ja sam hladan means you are cold to the touch or cold-hearted. Ja imam hladno and Hladno sam copy other languages and are not Croatian.',
  },
  {
    mode: 'meni',
    q: 'Ana ne zna što bi radila: dosadno ____ je.',
    en: 'Ana does not know what to do: she is bored.',
    opts: ['joj', 'ju', 'ona', 'njom'],
    answer: 'joj',
    tip: 'The person who feels it is in the dative: dosadno joj je. Ju is the accusative, ona the nominative, and njom the instrumental.',
  },
  {
    mode: 'meni',
    q: 'Žao ____ je što si tužan.',
    en: 'I am sorry that you are sad.',
    opts: ['mi', 'me', 'ja', 'sam'],
    answer: 'mi',
    tip: 'Žao takes the dative of the person: žao mi je. Me is the accusative, ja the nominative, and sam would make "I am", which žao does not use.',
  },
  {
    mode: 'meni',
    q: 'Ništa ____ se danas ne radi, ostajemo kod kuće.',
    en: 'We do not feel like doing anything today; we are staying home.',
    opts: ['nam', 'nas', 'mi', 'smo'],
    answer: 'nam',
    tip: '"To feel like doing" is the verb in the third person + the dative + se: ne radi nam se. Nas is the accusative, mi here would be the nominative "we", and smo is a helping verb the pattern does not take.',
  },
  {
    mode: 'meni',
    q: 'Koja rečenica znači „I miss you“?',
    opts: ['Nedostaješ mi.', 'Nedostajem ti.', 'Nedostajem te.', 'Nedostaješ me.'],
    answer: 'Nedostaješ mi.',
    tip: 'The person who is missed is the subject (ti: nedostaješ) and the one who misses is in the dative (mi). Nedostajem ti turns it round: "you miss me". Te and me are accusatives, which nedostajati never takes.',
  },
  {
    mode: 'meni',
    q: '____ mi je more nego planine.',
    en: 'I prefer the sea to the mountains.',
    opts: ['Draže', 'Drago', 'Dragi', 'Najdraži'],
    answer: 'Draže',
    tip: 'A preference is the comparative + mi je + nego: draže mi je more nego planine. Drago is not a comparative, so it cannot take nego. Dragi and najdraži are masculine forms that do not agree with more.',
  },
  {
    mode: 'meni',
    q: 'Stalo mi je ____ tebe.',
    en: 'I care about you.',
    opts: ['do', 'za', 'na', 'o'],
    answer: 'do',
    tip: 'Stalo mi je do + the genitive: do tebe. Za, na and o do not follow stalo mi je; "about" here is not o.',
  },
  {
    mode: 'meni',
    q: 'Sram ____ je zbog onoga što sam rekao.',
    en: 'I am ashamed of what I said.',
    opts: ['me', 'te', 'ja', 'sam'],
    answer: 'me',
    tip: 'Sram takes the accusative of the person who feels it: sram me je. (Žao, drago and hladno take the dative mi.) Te is the accusative of ti, but the speaker is ashamed, not you. Ja is the nominative, and sam does not belong in the phrase.',
  },

  // ── padez ─────────────────────────────────────────────────────────────────
  {
    mode: 'padez',
    q: 'Alen se boji ____.',
    en: 'Alen is afraid of dogs.',
    opts: ['pasa', 'psi', 'pse', 'psima'],
    answer: 'pasa',
    tip: 'Bojati se takes the genitive, here in the plural: pasa. Psi is the nominative, pse the accusative, psima the dative.',
  },
  {
    mode: 'padez',
    q: 'Navijač se srami ____.',
    en: 'The fan is ashamed of the defeat.',
    opts: ['poraza', 'poraz', 'porazu', 'porazom'],
    answer: 'poraza',
    tip: 'Sramiti se takes the genitive, like bojati se and sjećati se: poraza. Poraz is the nominative and accusative, porazu the dative, porazom the instrumental.',
  },
  {
    mode: 'padez',
    q: 'Nadamo se ____.',
    en: 'We are hoping for a victory.',
    opts: ['pobjedi', 'pobjedu', 'pobjede', 'pobjedom'],
    answer: 'pobjedi',
    tip: 'Nadati se takes the dative: pobjedi. Pobjedu is the accusative, pobjede the genitive (the case after bojati se, not nadati se), and pobjedom the instrumental.',
  },
  {
    mode: 'padez',
    q: 'Veselim se tvom ____!',
    en: 'I am looking forward to your arrival!',
    opts: ['dolasku', 'dolazak', 'dolaska', 'dolaskom'],
    answer: 'dolasku',
    tip: 'Veseliti se takes the dative, and tvom already shows it: tvom dolasku. Dolazak is the nominative and accusative, dolaska would need tvog, and dolaskom would need tvojim.',
  },
  {
    mode: 'padez',
    q: 'Martina se brine ____ malu Danijelu.',
    en: 'Martina takes care of little Danijela.',
    opts: ['za', 'o', 'na', 'od'],
    answer: 'za',
    tip: 'Malu Danijelu is the accusative, and the preposition that takes it after brinuti se is za. O also goes with brinuti se, but with the locative (o maloj Danijeli). Na and od do not follow this verb.',
  },
  {
    mode: 'padez',
    q: 'Čudim se ____.',
    en: 'I am surprised at you.',
    opts: ['tebi', 'tebe', 'tobom', 'tvoj'],
    answer: 'tebi',
    tip: 'Čuditi se takes the dative: tebi. Tebe is the genitive and accusative, tobom the instrumental, and tvoj means "your".',
  },
  {
    mode: 'padez',
    q: 'Žao mi je ____.',
    en: 'I feel sorry for him.',
    opts: ['njega', 'njemu', 'on', 'njim'],
    answer: 'njega',
    tip: 'The person you feel sorry for is in the genitive: žao mi je njega. Njemu is the dative (žao mu je would mean he is the one who is sorry), on is the nominative, njim the instrumental.',
  },
  {
    mode: 'padez',
    q: 'Dosadno mi je bez ____.',
    en: 'I am bored without you.',
    opts: ['tebe', 'tebi', 'ti', 'tobom'],
    answer: 'tebe',
    tip: 'Bez always takes the genitive: bez tebe. Tebi is the dative, ti the nominative, and tobom the instrumental, the form after s.',
  },
  {
    mode: 'padez',
    q: 'Čežnja za ____ ne prolazi.',
    en: 'The longing for the homeland does not pass.',
    opts: ['domovinom', 'domovinu', 'domovine', 'domovini'],
    answer: 'domovinom',
    tip: 'Čežnja za and čeznuti za take the instrumental: za domovinom. This is not the za + accusative of brinuti se za. Domovine is the genitive and domovini the dative.',
  },

  // ── sto ───────────────────────────────────────────────────────────────────
  {
    mode: 'sto',
    q: 'Prijatelj vam kaže da je izgubio posao. Što kažete?',
    en: 'A friend tells you he has lost his job. What do you say?',
    opts: ['Žao mi je.', 'Drago mi je.', 'Svejedno mi je.', 'Dosadno mi je.'],
    answer: 'Žao mi je.',
    tip: 'Žao mi je is "I am sorry". Drago mi je is "I am glad", svejedno mi je is "it is all the same to me", and dosadno mi je is "I am bored"; each would hurt him.',
  },
  {
    mode: 'sto',
    lead: 'Nova kolegica: „Dobar dan, ja sam Maja.“',
    q: 'Što kažete?',
    en: 'What do you say?',
    opts: [
      'Drago mi je. Ja sam Tom.',
      'Žao mi je. Ja sam Tom.',
      'Muka mi je. Ja sam Tom.',
      'Nedostaješ mi. Ja sam Tom.',
    ],
    answer: 'Drago mi je. Ja sam Tom.',
    tip: 'Drago mi je is what you say when you meet someone: "pleased to meet you". Žao mi je is "I am sorry", muka mi je is "I feel sick", and nedostaješ mi is "I miss you".',
  },
  {
    mode: 'sto',
    lead: '— Hoćemo li u kino ili u kazalište? — …',
    q: 'Kako kažete da vam nije važno što ćete izabrati?',
    en: 'How do you say you do not mind which one you pick?',
    opts: ['Svejedno mi je.', 'Žao mi je.', 'Bojim se.', 'Sram me je.'],
    answer: 'Svejedno mi je.',
    tip: 'Svejedno mi je: both are fine with me. Žao mi je is "I am sorry", bojim se is "I am afraid", and sram me je is "I am ashamed".',
  },
  {
    mode: 'sto',
    q: 'Prijateljica sutra ima važan ispit. Što joj kažete?',
    en: 'A friend has an important exam tomorrow. What do you say to her?',
    opts: [
      'Nadam se da ćeš položiti!',
      'Bojim se da ćeš položiti!',
      'Žao mi je što ćeš položiti!',
      'Čudim se što ćeš položiti!',
    ],
    answer: 'Nadam se da ćeš položiti!',
    tip: 'Nadam se da is "I hope that". Bojim se da would say you fear she will pass, žao mi je što that you are sorry about it, and čudim se što that you are surprised.',
  },
  {
    mode: 'sto',
    q: 'Vlak polazi za pet minuta, a vi ste još u tramvaju. Što kažete?',
    en: 'The train leaves in five minutes and you are still on the streetcar. What do you say?',
    opts: [
      'Bojim se da ćemo zakasniti na vlak.',
      'Veselim se što ćemo zakasniti na vlak.',
      'Drago mi je što ćemo zakasniti na vlak.',
      'Nadam se da ćemo zakasniti na vlak.',
    ],
    answer: 'Bojim se da ćemo zakasniti na vlak.',
    tip: 'Bojim se da + a clause is the fear that something bad will happen. Veselim se, drago mi je and nadam se all say that missing the train is good news.',
  },
  {
    mode: 'sto',
    lead: 'Kad su ga pohvalili pred svima, bio je crven kao rak.',
    q: 'Kako se osjećao?',
    en: 'How did he feel?',
    opts: ['He was embarrassed and blushed.', 'He was furious.', 'He was bored.', 'He was cold.'],
    answer: 'He was embarrassed and blushed.',
    tip: 'Crven kao rak ("red as a crab") is a deep blush. Here the cause is praise in front of everyone, so it is embarrassment. Nothing in the sentence points to anger, boredom or cold.',
  },
  {
    mode: 'sto',
    lead: 'Svi su mu rekli da ide kući, ali on je iz inata ostao do kraja.',
    q: 'Zašto je ostao?',
    en: 'Why did he stay?',
    opts: [
      'Out of defiance, just because they told him to go.',
      'Because he was having a great time.',
      'Because he was afraid to leave.',
      'Because he had lost track of time.',
    ],
    answer: 'Out of defiance, just because they told him to go.',
    tip: 'Iz inata means out of stubborn defiance: doing a thing because others want the opposite. It is not about enjoying yourself, about fear or about forgetting the time.',
  },
  {
    mode: 'sto',
    lead: '— Kako ti je u novom gradu? — Snalazim se pomalo.',
    q: 'Što znači odgovor?',
    en: 'What does the answer mean?',
    opts: [
      'I am slowly finding my way and coping.',
      'I am lost and want to go home.',
      'I am bored there.',
      'I am ashamed of the city.',
    ],
    answer: 'I am slowly finding my way and coping.',
    tip: 'Snalaziti se is to manage and find your way in a new or hard situation, and pomalo is "little by little". Being lost is the opposite, and boredom and shame are other feelings: dosadno mi je, sram me je.',
  },
  {
    mode: 'sto',
    lead: 'Na brodu su veliki valovi i Ivanu nije dobro.',
    q: 'Što Ivan kaže?',
    en: 'What does Ivan say?',
    opts: ['Muka mi je.', 'Drago mi je.', 'Dosadno mi je.', 'Svejedno mi je.'],
    answer: 'Muka mi je.',
    tip: 'Muka mi je is "I feel sick". Drago mi je is "I am glad", dosadno mi je is "I am bored", and svejedno mi je is "I do not mind".',
  },
];
