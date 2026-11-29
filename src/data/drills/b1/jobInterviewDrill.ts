// src/data/drills/b1/jobInterviewDrill.ts
//
// B1 APPLYING FOR A JOB — the drill for the `job-interview` lesson
// (B1 position 16).
//
// Three modes, nine items each:
//   fraze — the words of a job hunt in their collocations: natječaj, životopis, radno
//           iskustvo, dobiti posao, dobiti odbijenicu, posao na određeno vrijeme
//   oblik — the grammar those phrases carry: javljati se na + accusative, zadužen za,
//           zadovoljan + instrumental, raditi kao + nominative, the participle that
//           shows the writer's gender
//   ton   — the interview itself: Vi, the conditional for a wish, who asks what, how
//           to answer and how to leave
//
// Book pages (printed numbers):
//   Razgovarajte s nama! A2–B1 textbook — 65 ("Kada tražim stalni posao u svojoj zemlji,
//   trebam imati radno iskustvo"), 114–115 (Tom and Sandra: "Danas sam imala tri
//   sastanka: s poslovnim partnerima iz Njemačke…", "zadovoljni su novim projektom"),
//   116 (working hours and vacation; "Posao se može tražiti na internetu, ali nisu svi
//   poslovi oglašeni"), 118 (stalni or honorarni posao, for and against; "Već deset godina
//   radim kao zubar. Jako sam zadovoljan ovim poslom."), 119 (zadovoljan + instrumental),
//   120 (the sample prijava na natječaj: "Poštovani, obraćam vam se prijavom na natječaj
//   za biologa/biologinju…", "Unaprijed zahvaljujem.", "Srdačan pozdrav", Prilozi:
//   životopis, preslika diplome), 122 (the collocations: dobiti posao, izgubiti posao,
//   dobiti odbijenicu, dati / dobiti otkaz, posao na određeno vrijeme, posao s punim
//   radnim vremenom, prijava na natječaj, Sizifov posao), 133 ("Hvala Vam na razgovoru").
//
// Where the book and the lesson differ:
//   - The book has the written application and the vocabulary of work but no job
//     interview. The interview questions (Recite nam nešto o sebi, Koje su Vaše prednosti?,
//     Kakva su Vaša očekivanja?) and zadužen za come from the lesson.
//   - The book's letter closes with "Srdačan pozdrav"; the lesson closes with "Unaprijed
//     zahvaljujem na razmatranju" and the next lesson with "S poštovanjem". All three are
//     standard, so no two of them are offered in one item.
//   - Natječaj and oglas za posao, zamolba and motivacijsko pismo are pairs the lesson
//     treats as near-equals; no item sets one of a pair against the other.
//   - The book prints "obraćam vam se" with a small v; the lesson writes Vaš, Vam with a
//     capital. The drill writes the capital and never tests it.
//   - Grammar-order fence: the instrumental (three lessons earlier), jer, the past tense
//     and the A2 conditional are used. No genitive-plural or number rules are tested (pet
//     godina appears only as given text), no relative koji, no reported speech, and the
//     letter itself (greeting, u prilogu, na raspolaganju) is left to job-application, the
//     next lesson.

import type { ModeDrillItem } from '../../../components/practice/ModeDrill';

export const JOB_INTERVIEW_MODE_LABELS: Record<string, string> = {
  fraze: '📄 Natječaj i životopis',
  oblik: '🔤 Oblici u prijavi',
  ton: '🤝 Na razgovoru',
};

export const JOB_INTERVIEW_DRILL_DATA: ModeDrillItem[] = [
  // ── fraze ─────────────────────────────────────────────────────────────────
  {
    mode: 'fraze',
    q: 'Tvrtka je u novinama objavila ____ za biologa.',
    en: 'The firm has published a vacancy for a biologist in the paper.',
    opts: ['natječaj', 'životopis', 'otkaz', 'odbijenicu'],
    answer: 'natječaj',
    tip: 'A natječaj is the vacancy a firm advertises. A životopis is the résumé the candidate sends. Otkaz is a dismissal from a job you already have, and an odbijenica is the letter that turns you down.',
  },
  {
    mode: 'fraze',
    q: 'Uz prijavu šaljem ____ i presliku diplome.',
    en: 'With the application I am sending my résumé and a copy of my diploma.',
    opts: ['životopis', 'oglas', 'odbijenicu', 'plaću'],
    answer: 'životopis',
    tip: 'The životopis is the résumé: it goes out with every application. The oglas is the ad the firm placed, the odbijenica is what the firm sends back when the answer is no, and plaća is the pay.',
  },
  {
    mode: 'fraze',
    q: 'Već deset godina radim ____ zubar.',
    en: 'I have been working as a dentist for ten years.',
    opts: ['kao', 'za', 'po', 'od'],
    answer: 'kao',
    tip: 'Raditi kao + the nominative names your job: radim kao zubar. Za would need the accusative (za zubara) and would mean you work for a dentist. Po and od do not join a job title to raditi.',
  },
  {
    mode: 'fraze',
    lead: '— … — Brzo učim i volim raditi s ljudima.',
    q: 'Koje pitanje ide prije ovog odgovora?',
    en: 'Which question comes before this answer?',
    opts: [
      'Koje su Vaše prednosti?',
      'Kakva su Vaša očekivanja?',
      'Imate li pitanja za nas?',
      'Gdje se vidite za pet godina?',
    ],
    answer: 'Koje su Vaše prednosti?',
    tip: 'Prednosti are strengths, and the answer names two of them. Očekivanja are what you expect from the job, Imate li pitanja za nas? invites your questions, and Gdje se vidite za pet godina? asks about the future.',
  },
  {
    mode: 'fraze',
    q: 'Kada tražim stalni posao, trebam imati radno ____.',
    en: 'When I look for a permanent job, I need to have work experience.',
    opts: ['iskustvo', 'vrijeme', 'mjesto', 'pismo'],
    answer: 'iskustvo',
    tip: 'Radno iskustvo is work experience, the thing an employer asks for. Radno vrijeme is working hours, radno mjesto is the position itself (what you are looking for, not what you bring), and radno pismo is not a phrase.',
  },
  {
    mode: 'fraze',
    q: 'Koja rečenica zatvara zamolbu?',
    en: 'Which sentence closes a cover letter?',
    opts: [
      'Unaprijed zahvaljujem na razmatranju.',
      'Javljam se na Vaš oglas.',
      'Recite nam nešto o sebi.',
      'Diplomirala sam na Filozofskom fakultetu.',
    ],
    answer: 'Unaprijed zahvaljujem na razmatranju.',
    tip: 'Thanking in advance is the standard last line. Javljam se na Vaš oglas opens the letter, Diplomirala sam… belongs in the middle, and Recite nam nešto o sebi is what the interviewer says, not the candidate.',
  },
  {
    mode: 'fraze',
    q: 'Nakon tri razgovora napokon sam ____ posao!',
    en: 'After three interviews I finally got the job!',
    opts: ['dobio', 'izgubio', 'tražio', 'dao'],
    answer: 'dobio',
    tip: 'Dobiti posao is to get a job. Izgubiti posao is to lose one. Tražio is "was looking for", which does not go with napokon, and dati posao is what the employer does.',
  },
  {
    mode: 'fraze',
    q: 'Nisu me primili. Jučer sam dobila ____.',
    en: 'They did not take me. Yesterday I got a rejection letter.',
    opts: ['odbijenicu', 'otkaz', 'preporuku', 'plaću'],
    answer: 'odbijenicu',
    tip: 'Dobiti odbijenicu: the firm says no to your application. Otkaz ends a job you already have, so a candidate cannot get one. A preporuka is a reference in your favor, and plaća is pay.',
  },
  {
    mode: 'fraze',
    q: 'Ugovor je samo na šest mjeseci: to je posao na ____ vrijeme.',
    en: 'The contract is for six months only: it is a fixed-term job.',
    opts: ['određeno', 'puno', 'slobodno', 'radno'],
    answer: 'određeno',
    tip: 'Posao na određeno vrijeme is a job with an end date. Puno radno vrijeme is full time: it is about hours a week, not about how long the contract lasts. Slobodno vrijeme is free time, and radno vrijeme is working hours.',
  },

  // ── oblik ─────────────────────────────────────────────────────────────────
  {
    mode: 'oblik',
    q: 'Javljam se ____ Vaš oglas za mjesto prevoditelja.',
    en: 'I am applying for your advertised translator position.',
    opts: ['na', 'za', 'u', 'o'],
    answer: 'na',
    tip: 'Javljati se na + the accusative: na oglas, na natječaj. Za names the position (za mjesto prevoditelja), not the ad. U and o do not follow javljati se here.',
  },
  {
    mode: 'oblik',
    lead: 'Piše Ana Horvat.',
    q: '____ sam na Filozofskom fakultetu u Zagrebu.',
    en: 'I graduated from the Faculty of Humanities in Zagreb.',
    opts: ['Diplomirala', 'Diplomirao', 'Diplomirali', 'Diplomirati'],
    answer: 'Diplomirala',
    tip: 'The participle shows who is writing. Ana is a woman: diplomirala sam. Diplomirao is what a man writes, diplomirali is plural, and diplomirati is the infinitive and cannot stand with sam.',
  },
  {
    mode: 'oblik',
    q: 'Jako sam zadovoljan ovim ____.',
    en: 'I am very satisfied with this job.',
    opts: ['poslom', 'posao', 'posla', 'poslu'],
    answer: 'poslom',
    tip: 'Zadovoljan takes the instrumental, and ovim already shows it: ovim poslom. Posao is the nominative and accusative, posla the genitive, poslu the dative and locative.',
  },
  {
    mode: 'oblik',
    q: 'Trenutno sam zadužen ____ odnose s klijentima.',
    en: 'I am currently responsible for client relations.',
    opts: ['za', 'na', 'o', 'od'],
    answer: 'za',
    tip: 'Zadužen za + the accusative: za odnose. Na and o do not go with zadužen, and od takes the genitive (odnosa), not odnose.',
  },
  {
    mode: 'oblik',
    q: 'Želim raditi ovdje jer volim raditi s ____.',
    en: 'I want to work here because I like working with people.',
    opts: ['ljudima', 'ljudi', 'ljude', 'čovjek'],
    answer: 'ljudima',
    tip: 'S + the instrumental for company: s ljudima. Ljudi is the nominative and genitive, ljude is the accusative, and čovjek is one person in the nominative.',
  },
  {
    mode: 'oblik',
    q: 'Radila sam tri godine kao ____ u maloj tvrtki.',
    en: 'I worked for three years as a translator at a small firm.',
    opts: ['prevoditeljica', 'prevoditeljicu', 'prevoditeljicom', 'prevoditeljice'],
    answer: 'prevoditeljica',
    tip: 'After kao the job title stays in the nominative, the same case as the subject: radila sam kao prevoditeljica. The accusative, instrumental and genitive forms have nothing to depend on.',
  },
  {
    mode: 'oblik',
    q: 'Tom je imao sastanak s ____ partnerima iz Švedske.',
    en: 'Tom had a meeting with business partners from Sweden.',
    opts: ['poslovnim', 'poslovni', 'poslovne', 'poslovnih'],
    answer: 'poslovnim',
    tip: 'S + the instrumental, and the adjective agrees with partnerima: poslovnim, the plural ending -im. Poslovni is the nominative, poslovne the accusative, poslovnih the genitive.',
  },
  {
    mode: 'oblik',
    q: 'Zanima ____ ovo mjesto jer volim raditi u timu.',
    en: 'I am interested in this position because I like working in a team.',
    opts: ['me', 'mi', 'ja', 'sam'],
    answer: 'me',
    tip: 'With zanimati the thing is the subject and the person is in the accusative: zanima me ovo mjesto. Mi is the dative, ja is the nominative, and sam is a helping verb that zanima does not take.',
  },
  {
    mode: 'oblik',
    q: 'Za pet godina vidim se na voditeljskom ____.',
    en: 'In five years I see myself in a managerial position.',
    opts: ['mjestu', 'mjesto', 'mjesta', 'mjestom'],
    answer: 'mjestu',
    tip: 'Where you are is na + the locative, and voditeljskom already shows it: na voditeljskom mjestu. Mjesto would need voditeljsko, mjesta would need voditeljskog, and mjestom would need voditeljskim.',
  },

  // ── ton ───────────────────────────────────────────────────────────────────
  {
    mode: 'ton',
    lead: 'Voditeljica na razgovoru za posao prvi put vidi kandidata.',
    q: 'Koje je pitanje primjereno?',
    en: 'Which question is appropriate?',
    opts: [
      'Zašto se javljate na ovo mjesto?',
      'Zašto se javljaš na ovo mjesto?',
      'Što ćeš ti nama?',
      'Hej, zašto baš mi?',
    ],
    answer: 'Zašto se javljate na ovo mjesto?',
    tip: 'An interview between strangers runs in Vi: javljate. Javljaš is the ti form, for someone you know well. Što ćeš ti nama? and Hej… are both ti and rude.',
  },
  {
    mode: 'ton',
    lead: 'Voditelj: „Recite nam nešto o sebi.“',
    q: 'Koji je odgovor dobar?',
    en: 'Which answer is a good one?',
    opts: [
      'Diplomirao sam ekonomiju i imam tri godine iskustva u prodaji.',
      'Nemam ti ja što reći.',
      'A što te zanima?',
      'Reci ti meni prvo nešto o sebi.',
    ],
    answer: 'Diplomirao sam ekonomiju i imam tri godine iskustva u prodaji.',
    tip: 'The question asks for facts about your training and experience, told in the past and the present. The other three speak to the interviewer in ti (ti, te, reci) and give no answer at all.',
  },
  {
    mode: 'ton',
    q: 'Koja rečenica pristojno kaže što biste željeli raditi?',
    en: 'Which sentence says politely what you would like to do?',
    opts: [
      'Želio bih raditi s klijentima.',
      'Hoću raditi s klijentima.',
      'Dajte mi posao s klijentima.',
      'Moram raditi s klijentima.',
    ],
    answer: 'Želio bih raditi s klijentima.',
    tip: 'The conditional (želio bih) turns a wish into a polite one. Hoću is a blunt demand, dajte mi is an order, and moram means "I have to", which is not a wish.',
  },
  {
    mode: 'ton',
    q: 'Koji pozdrav stoji na kraju pisane prijave na natječaj?',
    en: 'Which sign-off stands at the end of a written job application?',
    opts: ['Srdačan pozdrav,', 'Pusa,', 'Vidimo se!', 'Ajde bog!'],
    answer: 'Srdačan pozdrav,',
    tip: 'Srdačan pozdrav, then your name, is how the sample application in the book ends. Pusa is for family and close friends, and Vidimo se! and Ajde bog! are spoken goodbyes between people who say ti.',
  },
  {
    mode: 'ton',
    lead: 'Voditeljica: „Imate li pitanja za nas?“',
    q: 'Što kandidat može pitati?',
    en: 'What can the candidate ask?',
    opts: [
      'Da, kakvo je radno vrijeme?',
      'Da, kakvo ti je radno vrijeme?',
      'Ne, baš me briga.',
      'Ne znam, pitaj ti mene.',
    ],
    answer: 'Da, kakvo je radno vrijeme?',
    tip: 'A real question about the job, with no ti in it. Kakvo ti je… and pitaj ti mene speak to the interviewer in ti, and Baš me briga ("I could not care less") is slang that ends the interview.',
  },
  {
    mode: 'ton',
    q: 'Tko na razgovoru za posao kaže: „Kakva su Vaša očekivanja?“',
    en: 'Who says this at a job interview?',
    opts: [
      'The interviewer, asking what pay and conditions you expect.',
      'The candidate, asking for a résumé.',
      'The candidate, saying goodbye.',
      'The interviewer, turning the candidate down.',
    ],
    answer: 'The interviewer, asking what pay and conditions you expect.',
    tip: 'Očekivanja are expectations: the interviewer wants to know what you expect from the job. A résumé is a životopis, a goodbye would be Doviđenja, and a refusal comes later as an odbijenica.',
  },
  {
    mode: 'ton',
    q: 'Marko piše životopis. Koja je rečenica njegova?',
    en: 'Marko is writing his résumé. Which sentence is his?',
    opts: [
      'Bio sam zadužen za organizaciju sastanaka.',
      'Bila sam zadužena za organizaciju sastanaka.',
      'Bili smo zadužene za organizaciju sastanaka.',
      'Bilo sam zaduženo za organizaciju sastanaka.',
    ],
    answer: 'Bio sam zadužen za organizaciju sastanaka.',
    tip: 'A man writes bio sam zadužen: both words carry his gender. Bila sam zadužena is what a woman writes. Bili smo zadužene mixes a masculine and a feminine plural, and bilo… zaduženo is neuter, which a person never uses for himself.',
  },
  {
    mode: 'ton',
    lead: 'Na kraju razgovora voditelj kaže: „Javit ćemo Vam se sljedeći tjedan.“',
    q: 'Što odgovarate?',
    en: 'What do you reply?',
    opts: [
      'Hvala Vam na razgovoru. Doviđenja!',
      'Ajde bog, čujemo se!',
      'Dobro, stari, javi se.',
      'Može, vidimo se, bok!',
    ],
    answer: 'Hvala Vam na razgovoru. Doviđenja!',
    tip: 'Thank the interviewer in Vi and leave with Doviđenja. Ajde bog, stari and bok are for friends, and javi se is a ti command.',
  },
  {
    mode: 'ton',
    q: 'Ivana želi sigurnost i zdravstveno osiguranje. Kakav posao traži?',
    en: 'Ivana wants security and health insurance. What kind of job is she looking for?',
    opts: ['stalni posao', 'honorarni posao', 'Sizifov posao', 'posao na crno'],
    answer: 'stalni posao',
    tip: 'A stalni posao (permanent job) gives security and includes health and pension insurance. A honorarni posao (freelance work) leaves freedom but no insurance. Sizifov posao is hard work that never ends, and work na crno is undeclared, with no insurance at all.',
  },
];
