// src/data/drills/b1/technologyInternetDrill.ts
//
// B1 TECHNOLOGY AND THE INTERNET — the drill for the `technology-internet` lesson
// (B1 position 48).
//
// Three modes, nine items each:
//   radnje — what you do on a screen, the right verb for the situation: preuzeti,
//            spremiti, obrisati, podijeliti, prijaviti se, odjaviti se, isključiti
//   oblik  — the grammar around those verbs: prijaviti se na + accusative, odjaviti se s
//            + genitive, nema + genitive, the possessive dative (baterija mi je), the
//            instrumental of means (mobitelom), na internetu
//   sloj   — the two layers of the vocabulary and the situations: the native word
//            (računalo, preglednik, poveznica) beside the everyday loan, Vi in written
//            instructions, what to say when the line drops
//
// Book pages (printed numbers):
//   Razgovarajte s nama! A2–B1 textbook — 38 ("Komu pišete mejlove? Komu pišete
//   poruke?"), 64 ("Na internetu ćeš sigurno naći informacije."), 79 ("Razgovarati
//   mobitelom tijekom vožnje jako je opasno"), 87 (the phone collocations: "isključiti
//   mobitel/zvuk", "uključiti mobitel/zvuk", "prekinuti vezu"), 88 ("Halo? Halo? Ne čujem
//   Vas.", "Veza je loša.", "Veza se prekinula."), 96 ("Zvoni joj mobitel."), 99 ("bolje
//   računalo"), 104 ("Igor je kompjutoraš."), 116 ("Posao se može tražiti na internetu"),
//   127 ("pronašao preko interneta"), 137 ("Gdje je računalo?"), 144 ("Čitala sam na
//   internetu da…").
//
// Where the book and the lesson differ:
//   - The book (2013) has računalo, mobitel, internet and the phone phrases, but none of
//     the vocabulary of screens and accounts. Preglednik, poveznica, tražilica, lozinka,
//     korisničko ime, aplikacija, datoteka, and the verbs preuzeti, spremiti, obrisati,
//     prijaviti se and odjaviti se all come from the lesson.
//   - The lesson teaches two layers: the native word in writing (računalo, poveznica,
//     zaslon, preuzeti) and the loan in speech (kompjuter, link, ekran, skinuti). Both
//     are in use, so no item marks a loan as wrong; the items in the third mode ask
//     which word a written text uses, and the tips say the other is everyday speech.
//   - The book writes "mejlove" and "e-mail"; the lesson has e-pošta. No item tests it.
//   - Raditi od kuće (the lesson) and raditi kod kuće are both standard, so they are
//     never set against each other.
//   - Grammar-order fence: every earlier B1 lesson may be used (prije nego što, jer,
//     the instrumental, the genitive). Nothing from B2.

import type { ModeDrillItem } from '../../../components/practice/ModeDrill';

export const TECHNOLOGY_INTERNET_MODE_LABELS: Record<string, string> = {
  radnje: '💻 Preuzmi, spremi, prijavi se',
  oblik: '🔤 Na stranicu, s računa',
  sloj: '🗂️ Računalo ili kompjuter',
};

export const TECHNOLOGY_INTERNET_DRILL_DATA: ModeDrillItem[] = [
  // ── radnje ────────────────────────────────────────────────────────────────
  {
    mode: 'radnje',
    q: 'Datoteka je velika, a internet spor: ne mogu je ____ na svoje računalo.',
    en: 'The file is big and the internet is slow: I cannot download it to my computer.',
    opts: ['preuzeti', 'odjaviti', 'upisati', 'prijaviti'],
    answer: 'preuzeti',
    tip: 'Preuzeti is to download: to take a file from the internet onto your own machine. Odjaviti and prijaviti are about logging out and in, and upisati is to type something in.',
  },
  {
    mode: 'radnje',
    q: 'Pisao si tri sata. ____ dokument prije nego što ugasiš računalo!',
    en: 'You have been writing for three hours. Save the document before you shut down the computer!',
    opts: ['Spremi', 'Obriši', 'Podijeli', 'Preuzmi'],
    answer: 'Spremi',
    tip: 'Spremiti is to save, so the work is not lost. Obrisati would delete three hours of writing, podijeliti is to share it with others, and preuzeti is to download something you do not have yet.',
  },
  {
    mode: 'radnje',
    q: 'Upiši korisničko ime i lozinku, a zatim se ____.',
    en: 'Type in your username and password, and then log in.',
    opts: ['prijavi', 'odjavi', 'spremi', 'obriši'],
    answer: 'prijavi',
    tip: 'Prijaviti se is to log in, the step that follows the username and the password. Odjaviti se is to log out. Spremiti and obrisati are done to files, not to yourself.',
  },
  {
    mode: 'radnje',
    q: 'Satima ____ internet, ali ne mogu naći tu pjesmu.',
    en: 'I have been searching the internet for hours, but I cannot find that song.',
    opts: ['pretražujem', 'preuzimam', 'spremam', 'brišem'],
    answer: 'pretražujem',
    tip: 'Pretraživati is to search through something: pretražujem internet. Preuzimati is to download, spremati is to save, and brisati is to delete; you cannot do any of them to the whole internet while looking for a song.',
  },
  {
    mode: 'radnje',
    q: 'Ove fotografije su ružne i ne želim ih više vidjeti. ____ ih, molim te.',
    en: 'These photos are ugly and I do not want to see them again. Delete them, please.',
    opts: ['Obriši', 'Spremi', 'Preuzmi', 'Upiši'],
    answer: 'Obriši',
    tip: 'Obrisati is to delete. Spremiti would keep them, preuzeti would download them again, and upisati is to type text in.',
  },
  {
    mode: 'radnje',
    q: '____ sam fotografije s obitelji preko aplikacije: sad ih svi mogu vidjeti.',
    en: 'I shared the photos with my family through an app: now everyone can see them.',
    opts: ['Podijelila', 'Obrisala', 'Zaboravila', 'Odjavila'],
    answer: 'Podijelila',
    tip: 'Podijeliti s + the instrumental is to share with someone. If she had deleted (obrisala) or forgotten (zaboravila) the photos, nobody could see them, and odjaviti is about logging out.',
  },
  {
    mode: 'radnje',
    q: 'U kinu treba ____ mobitel ili barem zvuk.',
    en: 'At the movies you should turn off your cell phone, or at least the sound.',
    opts: ['isključiti', 'uključiti', 'preuzeti', 'prijaviti'],
    answer: 'isključiti',
    tip: 'Isključiti is to turn off; uključiti is to turn on, the last thing a movie theater wants. Preuzeti is to download, and prijaviti does not go with mobitel here.',
  },
  {
    mode: 'radnje',
    q: 'Ne znam adresu stranice, pa upisujem njezino ime u ____.',
    en: 'I do not know the address of the site, so I type its name into a search engine.',
    opts: ['tražilicu', 'tipkovnicu', 'lozinku', 'bateriju'],
    answer: 'tražilicu',
    tip: 'A tražilica (from tražiti, to look for) is a search engine. A tipkovnica is the keyboard you type on, not into. A lozinka is a password, and a baterija is a battery.',
  },
  {
    mode: 'radnje',
    q: 'Mobitel mi se ugasio. Imaš li ____?',
    en: 'My phone has died. Do you have a charger?',
    opts: ['punjač', 'miš', 'zaslon', 'preglednik'],
    answer: 'punjač',
    tip: 'A punjač (from puniti, to fill) charges the battery. A miš is a mouse, the zaslon is the screen, and a preglednik is a browser, which is a program, not a thing you lend.',
  },

  // ── oblik ─────────────────────────────────────────────────────────────────
  {
    mode: 'oblik',
    q: 'Možeš li mi poslati ____?',
    en: 'Can you send me the link?',
    opts: ['poveznicu', 'poveznica', 'poveznici', 'poveznicom'],
    answer: 'poveznicu',
    tip: 'What you send is the direct object, in the accusative: poveznicu. Poveznica is the nominative, poveznici the dative and locative, poveznicom the instrumental.',
  },
  {
    mode: 'oblik',
    q: 'Prijavi se ____ stranicu.',
    en: 'Log in to the site.',
    opts: ['na', 'u', 's', 'o'],
    answer: 'na',
    tip: 'Prijaviti se na + the accusative: na stranicu, na račun. U is not used with stranica here, s goes with odjaviti se and the genitive, and o means "about".',
  },
  {
    mode: 'oblik',
    q: 'Odjavi se s ____ kad koristiš tuđe računalo.',
    en: 'Log out of your account when you use someone else’s computer.',
    opts: ['računa', 'račun', 'računu', 'računom'],
    answer: 'računa',
    tip: 'Odjaviti se s + the genitive, "off the account": s računa. Račun is the nominative and accusative, računu the dative and locative, and s računom would mean "together with the account".',
  },
  {
    mode: 'oblik',
    q: 'Baterija ____ je pri kraju.',
    en: 'My battery is almost dead.',
    opts: ['mi', 'me', 'ja', 'moj'],
    answer: 'mi',
    tip: 'Croatian shows the owner with a short dative: baterija mi je pri kraju. Me is the accusative, ja the nominative, and moj is masculine and cannot go with baterija.',
  },
  {
    mode: 'oblik',
    q: 'Nema ____, nazvat ću te kasnije.',
    en: 'There is no signal; I will call you later.',
    opts: ['signala', 'signal', 'signalu', 'signalom'],
    answer: 'signala',
    tip: 'Nema takes the genitive: nema signala. Signal is the nominative and accusative, signalu the dative and locative, signalom the instrumental.',
  },
  {
    mode: 'oblik',
    q: 'Punjač sam zaboravio ____ kuće pa mi je baterija prazna.',
    en: 'I left my charger at home, so my battery is empty.',
    opts: ['kod', 'od', 'iz', 'na'],
    answer: 'kod',
    tip: 'At home is kod kuće. Od kuće is "from home" (radim od kuće), iz kuće is "out of the house", and na does not take kuće.',
  },
  {
    mode: 'oblik',
    q: 'Razgovarati ____ tijekom vožnje jako je opasno.',
    en: 'Talking on a cell phone while driving is very dangerous.',
    opts: ['mobitelom', 'mobitel', 'mobitela', 'mobitelu'],
    answer: 'mobitelom',
    tip: 'The means you use is the instrumental with no preposition: razgovarati mobitelom, putovati autom. Mobitel is the nominative and accusative, mobitela the genitive, mobitelu the dative and locative.',
  },
  {
    mode: 'oblik',
    q: 'Čitala sam ____ internetu da su sada najpopularnija imena Filip i Ema.',
    en: 'I read on the internet that the most popular names now are Filip and Ema.',
    opts: ['na', 'u', 'iz', 'za'],
    answer: 'na',
    tip: 'On the internet is na + the locative: na internetu. U is not used with internet, iz takes the genitive (iz interneta), and za does not take internetu.',
  },
  {
    mode: 'oblik',
    q: 'Klara je u centru. Zvoni ____ mobitel, ali ona ga ne čuje.',
    en: 'Klara is downtown. Her cell phone is ringing, but she does not hear it.',
    opts: ['joj', 'ju', 'ona', 'njom'],
    answer: 'joj',
    tip: 'The owner is a short dative: zvoni joj mobitel, "her phone is ringing". Ju is the accusative, ona the nominative, and njom the instrumental.',
  },

  // ── sloj ──────────────────────────────────────────────────────────────────
  {
    mode: 'sloj',
    q: 'Koja je hrvatska riječ za program kojim otvarate internetske stranice?',
    en: 'What is the Croatian word for the program you open web pages with?',
    opts: ['preglednik', 'tražilica', 'poveznica', 'tipkovnica'],
    answer: 'preglednik',
    tip: 'A preglednik (from pregledati, to look through) is a browser. A tražilica is a search engine, a poveznica is a link, and a tipkovnica is a keyboard.',
  },
  {
    mode: 'sloj',
    q: 'Koju ćete riječ naći u službenom priručniku i u izborniku programa?',
    en: 'Which word will you find in an official manual and in a program menu?',
    opts: ['računalo', 'kompjuter', 'komp', 'kompić'],
    answer: 'računalo',
    tip: 'Written and official Croatian uses the native word računalo (from računati, to calculate). Kompjuter is what most people say in conversation, and komp and kompić are slang.',
  },
  {
    mode: 'sloj',
    q: 'Tipkovnica je dobila ime po riječi „tipka“. Što je tipka?',
    en: 'The keyboard (tipkovnica) is named after the word "tipka". What is a tipka?',
    opts: ['a key you press', 'a screen', 'a cable', 'a message you send'],
    answer: 'a key you press',
    tip: 'A tipka is one key, and a tipkovnica is the whole board of them. The screen is the zaslon, a cable is a kabel, and a message is a poruka.',
  },
  {
    mode: 'sloj',
    lead: 'Prijatelj piše: „Ne mogu ući u svoj račun! Korisničko ime znam, ali…“',
    q: 'Što je vjerojatno zaboravio?',
    en: 'What has he probably forgotten?',
    opts: ['lozinku', 'punjač', 'zaslon', 'tipkovnicu'],
    answer: 'lozinku',
    tip: 'To log in you need a korisničko ime and a lozinka (password); he knows the first, so the second is missing. A punjač, a zaslon and a tipkovnica are hardware and are not what stops a login.',
  },
  {
    mode: 'sloj',
    q: 'Što znači „Baterija mi je pri kraju“?',
    en: 'What does this sentence mean?',
    opts: [
      'My battery is almost empty.',
      'My battery is at the back.',
      'My battery is full at last.',
      'I am buying a battery.',
    ],
    answer: 'My battery is almost empty.',
    tip: 'Pri kraju is "near the end": the battery is running out. It says nothing about where the battery is, and "full" would be puna.',
  },
  {
    mode: 'sloj',
    q: 'Razgovarate mobitelom s prijateljem i odjednom ga ne čujete. Što kažete?',
    en: 'You are talking to a friend on your cell phone and suddenly cannot hear him. What do you say?',
    opts: [
      'Halo? Veza je loša, ne čujem te.',
      'Preuzmi aplikaciju.',
      'Spremi dokument.',
      'Zaboravio sam lozinku.',
    ],
    answer: 'Halo? Veza je loša, ne čujem te.',
    tip: 'Veza je loša is "the line is bad", and ne čujem te is "I cannot hear you". The other three are about an app, a document and a password, not about a phone call.',
  },
  {
    mode: 'sloj',
    q: 'Banka na svojoj stranici korisniku govori „Vi“. Kako glasi uputa?',
    en: 'On its website a bank addresses the user as Vi. What does the instruction say?',
    opts: [
      'Upišite korisničko ime i lozinku.',
      'Upiši korisničko ime i lozinku.',
      'Upisao korisničko ime i lozinku.',
      'Daj upiši korisničko ime i lozinku.',
    ],
    answer: 'Upišite korisničko ime i lozinku.',
    tip: 'The Vi command ends in -te: upišite. Upiši is the ti command, which an app for friends might use but a bank does not. Upisao is a participle with no helping verb, and Daj upiši is chatty ti.',
  },
  {
    mode: 'sloj',
    q: 'U razgovoru često čujete „link“. Koju riječ za to koristi pisani tekst?',
    en: 'In conversation you often hear "link". Which word does a written text use for it?',
    opts: ['poveznica', 'tražilica', 'lozinka', 'datoteka'],
    answer: 'poveznica',
    tip: 'Poveznica (from povezati, to connect) is the written word for a link; link itself is everyday speech. A tražilica is a search engine, a lozinka is a password, and a datoteka is a file.',
  },
  {
    mode: 'sloj',
    q: 'Koja rečenica kaže da posao obavljate iz svojeg stana, a ne u uredu?',
    en: 'Which sentence says you do your job from your apartment and not at the office?',
    opts: ['Radim od kuće.', 'Radim na kući.', 'Radim za kuću.', 'Radim kuću.'],
    answer: 'Radim od kuće.',
    tip: 'Raditi od kuće is to work from home. Radim na kući means you are doing building work on the house, radim za kuću would be "I work for the house", and radim kuću is not a sentence.',
  },
];
