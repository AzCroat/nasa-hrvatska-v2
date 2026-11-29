// src/data/drills/b1/mediaNewsDrill.ts
//
// B1 NEWS AND MEDIA — the drill for the `media-news` lesson
// (B1 position 29).
//
// Three modes, nine items each:
//   mediji — the words of papers and television in their sentences: dnevnik, naslov,
//            članak, sapunica, žuti tisak, glavni lik, objaviti against javiti / izjaviti
//   izvor  — saying where the news comes from: prema + dative, iz + genitive, čuti na,
//            pisalo je, a verb of saying + da, vjerovati + dative, navodno, je li
//   naslov — reading a headline and judging a report: the dropped je / su, what navodno
//            and prema… tell you, what a tabloid headline looks like
//
// Book pages (printed numbers):
//   Razgovarajte s nama! A2–B1 textbook — 37 (vjerovati + dative: "Martina vjeruje
//   Tanji"), 127 ("izvor: novine 24 sata"), 133 (the journalist's interview with Pavao
//   Pavličić: "Piše romane, priče, feljtone…", "Objavio je više od 50 knjiga", "Hvala Vam
//   na razgovoru"), 135 (two tabloid stories: "Saznali smo iz pouzdanih izvora da su se…
//   posvađale", "(prema novinama 24 sata)", "(prema portalu Dnevnik.hr)"; ŽUTI TISAK for
//   and against: "Žuti tisak često piše neistine", "Svatko ponekad pročita neki članak o
//   poznatim ljudima"), 136 (Hrvatski medijski prostor: "Danas postoji više televizija i
//   one se bore za gledatelje", "orijentirane su na zabavni program — humoristične serije,
//   sapunice, reklame", "Danas ima mnogo više dnevnih novina i časopisa nego prije
//   petnaest godina"), 138 ("prema časopisu Story"), 144 ("Čitala sam na internetu da su
//   sada najpopularnija imena Filip i Ema"), 167 ("To ne može biti istina"), 168 (novine
//   has only plural forms: novine, novina, novinama).
//
// Where the book and the lesson differ:
//   - The book has the tabloid stories and the text on the media, but nothing on how a
//     headline is built and no navodno, dnevnik, izvještaj or naslov. Those come from
//     the lesson.
//   - The contents page of the book says "žuta štampa", the page itself "žuti tisak".
//     The drill uses only žuti tisak and never offers the other as a wrong answer.
//   - The source is named with prema + dative in the book and in the lesson. Po + locative
//     (po izvještaju) is also standard, so po is never offered in those items. Na
//     vijestima and u vijestima are both standard, so they never meet in one item.
//   - Grammar-order fence: the lesson teaches a verb of saying + da, and that is as far
//     as the drill goes. Reported speech (the tense inside the clause, reported questions
//     and commands) is a later lesson and no item depends on it. No relative koji is
//     required, and nitko / netko appear only in given text. The genitive plural
//     (novina, izvora) was taught earlier and is used.

import type { ModeDrillItem } from '../../../components/practice/ModeDrill';

export const MEDIA_NEWS_MODE_LABELS: Record<string, string> = {
  mediji: '📰 Novine i televizija',
  izvor: '🗣️ Tko to kaže?',
  naslov: '🔎 Naslov i vijest',
};

export const MEDIA_NEWS_DRILL_DATA: ModeDrillItem[] = [
  // ── mediji ────────────────────────────────────────────────────────────────
  {
    mode: 'mediji',
    q: 'Nove televizije orijentirane su na zabavni program: humoristične serije, ____ i reklame.',
    en: 'The new TV stations go for entertainment: comedy series, soap operas and commercials.',
    opts: ['sapunice', 'feljtone', 'naslove', 'izvore'],
    answer: 'sapunice',
    tip: 'A sapunica is a soap opera, entertainment made for television. A feljton is a serialized feature in a newspaper, a naslov is a headline, and an izvor is a source.',
  },
  {
    mode: 'mediji',
    q: 'Pavao Pavličić ____ je više od 50 knjiga.',
    en: 'Pavao Pavličić has published more than 50 books.',
    opts: ['objavio', 'javio', 'izjavio', 'najavio'],
    answer: 'objavio',
    tip: 'Objaviti is to publish. Javiti is to report or let someone know, izjaviti is to state something for the record, and najaviti is to announce something that is still to come.',
  },
  {
    mode: 'mediji',
    q: '____ često piše neistine o poznatim osobama.',
    en: 'The tabloid press often prints untruths about celebrities.',
    opts: ['Žuti tisak', 'Dnevnik', 'Feljton', 'Glavni lik'],
    answer: 'Žuti tisak',
    tip: 'Žuti tisak is the tabloid press, the papers that live on celebrity stories. Dnevnik is the evening news on television, a feljton is one serialized feature, and a glavni lik is the main character of a book or series.',
  },
  {
    mode: 'mediji',
    q: 'Svaku večer u pola osam gledamo ____ na televiziji.',
    en: 'Every evening at 7:30 we watch the news bulletin on TV.',
    opts: ['dnevnik', 'članak', 'naslov', 'časopis'],
    answer: 'dnevnik',
    tip: 'Dnevnik is the main TV news bulletin. A članak is an article and a naslov is a headline: both are read, not watched. A časopis is a magazine.',
  },
  {
    mode: 'mediji',
    q: 'Pročitala sam samo ____, nisam imala vremena za cijeli članak.',
    en: 'I only read the headline; I did not have time for the whole article.',
    opts: ['naslov', 'izvor', 'emisiju', 'sapunicu'],
    answer: 'naslov',
    tip: 'The naslov is the headline, the line above the article. An izvor is where the news comes from. An emisija is a TV or radio program and a sapunica is a soap opera, and neither is read.',
  },
  {
    mode: 'mediji',
    q: 'Cijeli roman govori o mladom novinaru: on je ____ lik.',
    en: 'The whole novel is about a young journalist: he is the main character.',
    opts: ['glavni', 'sporedni', 'žuti', 'dnevni'],
    answer: 'glavni',
    tip: 'The glavni lik is the main character. A sporedni lik is a minor one, which does not fit a novel that is all about him. Žuti goes with tisak, and dnevni with novine.',
  },
  {
    mode: 'mediji',
    q: 'Danas ima mnogo više dnevnih ____ nego prije petnaest godina.',
    en: 'Today there are many more daily papers than fifteen years ago.',
    opts: ['novina', 'novine', 'novinama', 'novini'],
    answer: 'novina',
    tip: 'Mnogo više takes the genitive, and novine exists only in the plural: novine, novina, novinama. Dnevnih already shows the genitive plural. Novine is the nominative and accusative, novinama the dative, locative and instrumental, and novini is not a form at all.',
  },
  {
    mode: 'mediji',
    q: 'Novinarka je napravila ____ s piscem i na kraju rekla: „Hvala Vam na razgovoru.“',
    en: 'The journalist did an interview with the writer and said at the end: "Thank you for talking to us."',
    opts: ['intervju', 'izvještaj', 'naslov', 'feljton'],
    answer: 'intervju',
    tip: 'An intervju is a conversation with someone, made s + the instrumental: intervju s piscem. An izvještaj is a report on an event, a naslov is a headline, and a feljton is a serialized feature; none of them is made "with" a person.',
  },
  {
    mode: 'mediji',
    q: 'Danas postoji više televizija i one se bore za ____.',
    en: 'Today there are several TV stations and they compete for viewers.',
    opts: ['gledatelje', 'čitatelje', 'slušatelje', 'likove'],
    answer: 'gledatelje',
    tip: 'Television is watched, so its public are gledatelji. Čitatelji read papers and books, slušatelji listen to the radio, and likovi are the characters in a story.',
  },

  // ── izvor ─────────────────────────────────────────────────────────────────
  {
    mode: 'izvor',
    q: '____ izvještaju, nema žrtava.',
    en: 'According to the report, there are no casualties.',
    opts: ['Prema', 'Navodno', 'Kažu', 'Zbog'],
    answer: 'Prema',
    tip: 'Prema + the dative names the source: prema izvještaju. Navodno is an adverb and does not take a noun. Kažu needs da and a clause, and zbog takes the genitive and means "because of".',
  },
  {
    mode: 'izvor',
    q: 'Prema ____ iz policije, nitko nije stradao.',
    en: 'According to police sources, no one was hurt.',
    opts: ['izvorima', 'izvori', 'izvore', 'izvora'],
    answer: 'izvorima',
    tip: 'Prema takes the dative, here in the plural: prema izvorima. Izvori is the nominative, izvore the accusative, izvora the genitive.',
  },
  {
    mode: 'izvor',
    q: 'Ne vjerujem svakom ____ na internetu.',
    en: 'I do not believe every article on the internet.',
    opts: ['članku', 'članak', 'članka', 'člankom'],
    answer: 'članku',
    tip: 'Vjerovati takes the dative, and svakom already shows it: svakom članku. Članak is the nominative and accusative, članka the genitive, člankom the instrumental.',
  },
  {
    mode: 'izvor',
    q: '____ je požar izbio u ranim jutarnjim satima, ali to još nitko nije potvrdio.',
    en: 'Apparently the fire broke out in the early morning hours, but no one has confirmed it yet.',
    opts: ['Navodno', 'Prema', 'Sigurno', 'Zato'],
    answer: 'Navodno',
    tip: 'Navodno marks news as second-hand: someone says so, and you are not vouching for it. Prema needs a noun after it. Sigurno ("certainly") clashes with "no one has confirmed it", and zato means "that is why".',
  },
  {
    mode: 'izvor',
    q: 'Čula sam ____ radiju da je u centru velika gužva.',
    en: 'I heard on the radio that there is heavy traffic downtown.',
    opts: ['na', 'o', 'iz', 'od'],
    answer: 'na',
    tip: 'You hear something na + the locative: na radiju, na vijestima, na televiziji. O radiju would mean "about the radio". Iz and od take the genitive (radija), not radiju.',
  },
  {
    mode: 'izvor',
    q: '____ je u novinama da će biti izbori.',
    en: 'It said in the paper that there will be elections.',
    opts: ['Pisalo', 'Pisao', 'Pisala', 'Pisali'],
    answer: 'Pisalo',
    tip: 'The sentence has no subject, so the verb is neuter singular: pisalo je. Pisao and pisala would need a man or a woman who wrote, and pisali is plural and cannot stand with je.',
  },
  {
    mode: 'izvor',
    q: 'Novinari tvrde ____ je ministar znao za problem.',
    en: 'Journalists claim that the minister knew about the problem.',
    opts: ['da', 'što', 'koji', 'jer'],
    answer: 'da',
    tip: 'A verb of saying + da + what was said: tvrde da, javlja da, izjavio je da. Što means "what" here, koji ("which") needs a noun before it, and jer gives a reason, not the claim itself.',
  },
  {
    mode: 'izvor',
    q: 'Saznali smo iz pouzdanih ____ da su se vlasnica salona i pjevačica posvađale.',
    en: 'We learned from reliable sources that the salon owner and the singer had a fight.',
    opts: ['izvora', 'izvori', 'izvorima', 'izvore'],
    answer: 'izvora',
    tip: 'Iz takes the genitive, and pouzdanih already shows the genitive plural: iz pouzdanih izvora. Izvori is the nominative, izvore the accusative, and izvorima is the form after prema.',
  },
  {
    mode: 'izvor',
    q: 'Nisam siguran ____ to točno.',
    en: 'I am not sure whether that is true.',
    opts: ['je li', 'ako je', 'kad je', 'jer je'],
    answer: 'je li',
    tip: '"Whether" is je li: nisam siguran je li to točno. Ako is "if" for a condition, not for a doubt. Kad je would ask about the time, and jer je would give a reason.',
  },

  // ── naslov ────────────────────────────────────────────────────────────────
  {
    mode: 'naslov',
    lead: 'Vlada najavila nove mjere za mlade obitelji',
    q: 'Koja riječ nedostaje u ovom naslovu?',
    en: 'Which word has been left out of this headline?',
    opts: ['je', 'su', 'će', 'se'],
    answer: 'je',
    tip: 'A headline drops the helping verb of the past tense. The full sentence is Vlada je najavila. Su is plural and vlada is one. Će would need the infinitive najaviti, and najaviti is not a verb with se.',
  },
  {
    mode: 'naslov',
    lead: 'Nova pravila na snazi od siječnja',
    q: 'Kako glasi cijela rečenica?',
    en: 'What is the full sentence?',
    opts: [
      'Nova pravila su na snazi od siječnja.',
      'Nova pravila je na snazi od siječnja.',
      'Nova pravila bila na snazi od siječnja.',
      'Nova pravila sam na snazi od siječnja.',
    ],
    answer: 'Nova pravila su na snazi od siječnja.',
    tip: 'The headline left out the verb biti. Pravila is plural, so the verb is su. Je is singular, bila on its own has no helping verb, and sam is "I am".',
  },
  {
    mode: 'naslov',
    lead: 'Navodno su već donijeli odluku.',
    q: 'Što govornik kaže o toj vijesti?',
    opts: [
      'He heard it from someone and is not vouching for it.',
      'He is certain, because he saw it himself.',
      'He does not believe a word of it.',
      'He is announcing his own decision.',
    ],
    answer: 'He heard it from someone and is not vouching for it.',
    tip: 'Navodno ("apparently, reportedly") passes news on without taking responsibility for it. It does not say the speaker saw it, and it does not say the news is false. The decision is theirs (su donijeli), not his.',
  },
  {
    mode: 'naslov',
    q: 'Koji naslov odgovara vijesti „Gradonačelnik je izjavio da će radovi trajati do proljeća“?',
    en: 'Which headline fits this news item?',
    opts: [
      'Gradonačelnik: Radovi do proljeća',
      'Gradonačelnik radi do proljeća',
      'Radovi gotovi prije proljeća',
      'Proljeće bez gradonačelnika',
    ],
    answer: 'Gradonačelnik: Radovi do proljeća',
    tip: 'A headline names the source, then a colon, then the claim with no verb. The second says the mayor himself works until spring, the third says the work ends before spring, and the fourth is about a spring with no mayor.',
  },
  {
    mode: 'naslov',
    q: 'Koja rečenica prenosi vijest kao nepotvrđenu?',
    en: 'Which sentence passes the news on as unconfirmed?',
    opts: [
      'Navodno je ministar znao za problem.',
      'Ministar je znao za problem.',
      'Sigurno je ministar znao za problem.',
      'Svi znaju da je ministar znao za problem.',
    ],
    answer: 'Navodno je ministar znao za problem.',
    tip: 'Navodno is the one word that marks news as second-hand. The plain sentence states it as a fact, sigurno says the speaker is certain, and svi znaju da says everybody knows it.',
  },
  {
    mode: 'naslov',
    lead: 'Glumica Doris Pinčić udala se prošle subote. Imala je ružičastu vjenčanicu. (prema portalu Dnevnik.hr)',
    q: 'Što znači napomena u zagradi?',
    en: 'What does the note in parentheses mean?',
    opts: [
      'The news is taken from that website.',
      'The actress works for that website.',
      'The website denies the news.',
      'The wedding was held at the website.',
    ],
    answer: 'The news is taken from that website.',
    tip: 'Prema + the dative names the source: "according to the Dnevnik.hr website". It says nothing about where she works or where the wedding was, and it does not deny anything: it only says who published the story.',
  },
  {
    mode: 'naslov',
    q: 'Koji je naslov tipičan za žuti tisak?',
    en: 'Which headline is typical of the tabloid press?',
    opts: [
      'Pjevačica se posvađala s frizerkom!',
      'Vlada najavila nove mjere',
      'Prema izvještaju, nema žrtava',
      'Izbori u svibnju',
    ],
    answer: 'Pjevačica se posvađala s frizerkom!',
    tip: 'Žuti tisak writes about the private lives of celebrities and goes into details such as what they eat and what their pets are called. The government, a report on casualties and an election date are ordinary news.',
  },
  {
    mode: 'naslov',
    lead: 'Policija javlja da nema žrtava.',
    q: 'Što je jasno iz ove vijesti?',
    en: 'What is clear from this news item?',
    opts: [
      'The police are the source, and they report no casualties.',
      'A journalist saw that there were casualties.',
      'Nobody knows who said it.',
      'The police have not said anything yet.',
    ],
    answer: 'The police are the source, and they report no casualties.',
    tip: 'Javlja da: the subject of the verb of saying (policija) is the source, and the da clause is what it reports. Nema žrtava means there are none. The source is named, and it has spoken.',
  },
  {
    mode: 'naslov',
    lead: 'Prijatelj: „Pisalo je na internetu da će kava u svim kafićima biti besplatna!“',
    q: 'Kako pokazujete da sumnjate u tu vijest?',
    en: 'How do you show that you doubt this news?',
    opts: [
      'To ne može biti istina. Tko je izvor?',
      'Sigurno je tako, pisalo je!',
      'Hvala na informaciji, idem odmah.',
      'Točno, čuo sam i ja na vijestima.',
    ],
    answer: 'To ne može biti istina. Tko je izvor?',
    tip: 'To ne može biti istina says you doubt it, and asking for the izvor (source) is the right next step. The other three accept the news: sigurno ("certainly"), thanking and going, and saying you heard it too.',
  },
];
