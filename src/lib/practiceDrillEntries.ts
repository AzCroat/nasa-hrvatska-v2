/**
 * practiceDrillEntries — pool entries for the PRACTICE PROGRAMME drills
 * (2026-08-29), split out of sessionPools.ts for max-lines.
 *
 * Same reason and same shape as `drillPoolEntries` (the C-level tranches) and
 * `categoryRoutes` (the routing maps): sessionPools.ts sits at its 800-line lint
 * cap, and this programme has 111 drills still to add. Adding them inline would
 * breach the cap immediately and repeatedly.
 *
 * Every entry here was authored for a specific curriculum lesson that taught
 * something the app never drilled. `practiceProgrammeDrills.test.ts` holds each
 * one to its lesson, its route, its pool tag and its skill group.
 */
import type { CefrPoolEntry } from './drillPoolEntries';

export const PRACTICE_PROGRAMME_ENTRIES: CefrPoolEntry[] = [
  // ── A1 ────────────────────────────────────────────────────────────────────
  // Wave 1: the plural — the commonest noun operation in the language, taught
  // at A1 and drilled at no level.
  // Tranche 2: one drill per A1 lesson that led nowhere.
  // Tranche 3: the four remaining A1 lessons whose subject is a RULE rather
  // than a topic. `vrijemea1` is deliberately separate from the existing
  // `datumi` drill, which is C1 (ordinal declension, dates in the genitive) and
  // so is neither reachable nor useful to a learner who has just met the days
  // of the week.
  // ── A2 ────────────────────────────────────────────────────────────────────
  // Tranche 1. Four of the five sit above an existing drill that was gated one
  // or two levels too high for the lesson that needed it (`svojmoj` B1,
  // `clitic` B2, `kolicina` B2, `stupnjevanje` B2) — the same hole as the A1
  // verb gap, one level up. `a1objectpronouns` carries no new category: it is wired as
  // CATEGORY_EASIER_SCREEN.clitics, which also gives every learner below B2 a
  // clitics drill for the first time.
  {
    id: 'a1objectpronouns',
    label: 'Object pronouns',
    screen: 'a1objectpronouns',
    cefr: 'A1',
    category: 'clitics',
  },
  {
    id: 'b1comparativesa2',
    label: '⚖️ Komparativ',
    screen: 'b1comparativesa2',
    cefr: 'B1',
    category: 'b1-comparatives-a2',
  },
  // ── B1 ────────────────────────────────────────────────────────────────────
  // Tranche 1, and the same finding as A2 with a twist. Every one of these five
  // lessons had a drill already — `infinitivda` (C1), `neizravni` (B2),
  // `bezlicne` (B2), `vremenske` (B2), `uzrocne` (B2) — but here the CEFR gate
  // is only half the problem: four of those five are tagged with a category that
  // is ALREADY routed somewhere else, and three share `subordination`, whose
  // easier route is `relpron`. Reusing the tags would have sent three different
  // lessons to one drill and `reported-speech` to relative pronouns. Each gets
  // its own pool-only category instead; the B2/C1 drills are untouched.
  {
    id: 'b1infinitivevsda',
    label: '🔤 Infinitiv ili da',
    screen: 'b1infinitivevsda',
    cefr: 'B1',
    category: 'b1-infinitive-vs-da',
  },
  {
    id: 'b1reportedspeech',
    label: '💬 Neizravni govor',
    screen: 'b1reportedspeech',
    cefr: 'B1',
    category: 'b1-reported-speech',
  },
  {
    id: 'b1timeclauses',
    label: '⏱️ Vremenske rečenice',
    screen: 'b1timeclauses',
    cefr: 'B1',
    category: 'b1-time-clauses',
  },
  {
    id: 'b1causepurpose',
    label: '🎯 Uzrok i namjera',
    screen: 'b1causepurpose',
    cefr: 'B1',
    category: 'b1-cause-purpose',
  },
  // ── B2 ────────────────────────────────────────────────────────────────────
  // Tranche 1, and a fourth pattern again. At A2 and B1 the matching drill sat
  // one or two levels ABOVE the lesson and could be rescued with an easier
  // route; at C2 the drills were present but buried under overloaded tags. B2
  // is the level where neither move works: `isklonidba` (C1), `gerunddrill`
  // (C2), `zelje` (C1), `modalnost` (C2) and `prijedlozni` (C1) all sit above
  // the lesson, and CATEGORY_EASIER_SCREEN only routes DOWNWARD — there was no
  // lower drill to fall back to. So these five are authored.
  {
    id: 'isklonidbab2',
    label: 'I-declension',
    screen: 'isklonidbab2',
    cefr: 'B2',
    category: 'i-declension',
  },
  // ── C1 ────────────────────────────────────────────────────────────────────
  // Tranche 1, and the only level where the survey's first answer was wrong in
  // BOTH directions. Two C1 drills were reachable and merely buried under a
  // catch-all tag, so they are retags (`kolokacije`, `pitchaccent`). Two more
  // looked like retags and are not: `stupnjevanje` (B2) builds comparatives,
  // which is not what `comparison-advanced` teaches, and the B1 `diminutives`
  // screen carries no augmentative content while half the lesson is
  // augmentatives. `tvorbarijeci` is the plain C2 gate. So four are authored.
  {
    id: 'usporedbec1',
    label: 'Advanced comparison',
    screen: 'usporedbec1',
    cefr: 'C1',
    category: 'advanced-comparison',
  },
  {
    id: 'tvorbac1',
    label: 'Word formation',
    screen: 'tvorbac1',
    cefr: 'C1',
    category: 'word-formation',
  },
  {
    id: 'deminutivi',
    label: 'Diminutives & augmentatives',
    screen: 'deminutivi',
    cefr: 'C1',
    category: 'diminutives',
  },
  {
    id: 'sazimanje',
    label: 'Summarizing & paraphrase',
    screen: 'sazimanje',
    cefr: 'C1',
    category: 'summarising',
  },

  // ── A1, the TOPICAL block (2026-08-29) ────────────────────────────────────
  // The six lessons this programme deliberately left alone the longest, because
  // the only available partner was a topic-blind vocabulary game. Each of these
  // banks pairs the topic with the STRUCTURE its lesson teaches, which is what
  // makes the coupling say something true.

  // ── A2, the TOPICAL block (2026-08-29) ────────────────────────────────────
  // Ten lessons, and a THIRD variant of "check whether the drill already
  // exists". At A2 tranche 1 the drill existed one level up; at B1 it existed
  // but its category was spoken for. Here five of the ten look served —
  // `clothes`, `bodydesc`, `professions`, `countries`, `lifeevents` are all in
  // the pool with matching names — and every one of them carries
  // `reference: true`: a browse list with no self-grading, which auto-completes
  // on view. Routing a coupling at one would resolve, send the learner to a
  // word list, and never clear, which is exactly the `idioms` dead end. So all
  // ten are authored, and the five reference screens are untouched.

  // ── B1, the TOPICAL block (2026-08-30) ────────────────────────────────────
  // Ten lessons, and the survey found only ONE near-miss: `techvoc` (B2,
  // Tech Vocabulary) is the drill the `technology-internet` lesson wants and
  // sits a level above it. It could not be rescued the A2 way either — its tag
  // `vocab-b2` is an ALL_CATEGORIES member already routed to `znam`, so
  // retagging it would move an adaptive category's only pool member for an
  // unrelated reason, and CATEGORY_EASIER_SCREEN only routes DOWNWARD from a
  // route that does not exist. So all ten are authored, and `techvoc` is
  // untouched.
  {
    id: 'b1opinionsagreeing',
    label: '🗣️ Mišljenje i slaganje',
    screen: 'b1opinionsagreeing',
    cefr: 'B1',
    category: 'b1-opinions-agreeing',
  },
  {
    id: 'b1feelingsinnerlife',
    label: '💗 Osjećaji',
    screen: 'b1feelingsinnerlife',
    cefr: 'B1',
    category: 'b1-feelings-inner-life',
  },
  {
    id: 'b1complaintsproblems',
    label: '😤 Žalbe i problemi',
    screen: 'b1complaintsproblems',
    cefr: 'B1',
    category: 'b1-complaints-problems',
  },
  {
    id: 'b1bureaucracy',
    label: '🏛️ Šalter i uredi',
    screen: 'b1bureaucracy',
    cefr: 'B1',
    category: 'b1-bureaucracy',
  },
  {
    id: 'b1rentingflat',
    label: '🏠 Najam stana',
    screen: 'b1rentingflat',
    cefr: 'B1',
    category: 'b1-renting-flat',
  },
  {
    id: 'b1jobinterview',
    label: '💼 Razgovor za posao',
    screen: 'b1jobinterview',
    cefr: 'B1',
    category: 'b1-job-interview',
  },
  {
    id: 'b1medianews',
    label: '📰 Mediji i vijesti',
    screen: 'b1medianews',
    cefr: 'B1',
    category: 'b1-media-news',
  },
  {
    id: 'b1technologyinternet',
    label: '💻 Tehnologija i internet',
    screen: 'b1technologyinternet',
    cefr: 'B1',
    category: 'b1-technology-internet',
  },
  {
    id: 'b1environmentnature',
    label: '🌿 Okoliš i priroda',
    screen: 'b1environmentnature',
    cefr: 'B1',
    category: 'b1-environment-nature',
  },
  {
    id: 'b1foodcooking',
    label: '🍳 Hrana i kuhanje',
    screen: 'b1foodcooking',
    cefr: 'B1',
    category: 'b1-food-cooking',
  },

  // ── B2, the FUNCTIONAL block (2026-08-30) ─────────────────────────────────
  // Twelve lessons — B2's whole second half, orders 18-30 minus formal-email,
  // which was already coupled. The survey found NO reusable drill this time,
  // and the reason is uniform rather than varied: every plausible partner is
  // both CEFR-gated above B2 and already claimed by a C1/C2 lesson.
  // `preciznost` (C2) is spoken for by `precizno-nijansiranje`, `register`
  // (C1) by `razgovorni-stil`, `nominalization` (C1) by two lessons,
  // `idiomdrill` (C1) by `idioms-register`. Retagging any of them would take
  // a drill away from the lesson it was written for. So all twelve are
  // authored.
  {
    id: 'ograde',
    label: 'Hedging & precision',
    screen: 'ograde',
    cefr: 'B2',
    category: 'hedging',
  },
  {
    id: 'apstraktno',
    label: 'Abstract topics',
    screen: 'apstraktno',
    cefr: 'B2',
    category: 'abstract',
  },
  {
    id: 'registri',
    label: 'Writing registers',
    screen: 'registri',
    cefr: 'B2',
    category: 'registers',
  },
  {
    id: 'izlaganje',
    label: 'Presentations',
    screen: 'izlaganje',
    cefr: 'B2',
    category: 'presenting',
  },
  {
    id: 'humor',
    label: 'Humor & tone',
    screen: 'humor',
    cefr: 'B2',
    category: 'humour',
  },
  {
    id: 'povijestjezika',
    label: 'Language history',
    screen: 'povijestjezika',
    cefr: 'B2',
    category: 'language-history',
  },

  // ── C1, the FUNCTIONAL block (2026-08-30) ─────────────────────────────────
  // Twelve lessons: orders 20-30 plus `discourse-particles` (15). That last one
  // closes a gap this repo has had on record — the C1 `discourse` drill covers
  // CONNECTORS (stoga, međutim) while the lesson teaches ATTITUDE particles
  // (pa, ma, baš, valjda), so it could never honestly be coupled there and was
  // left unmapped instead.
  //
  // Every other plausible partner is at C2 AND already claimed by a C2 lesson:
  // `kalkovi` by nothing but tagged `register` (owned by `razgovorni-stil`),
  // `lektor` by `uredjivanje-teksta`, `novinski` by `publicisticki-stil`,
  // `administrativni` by `administrativni-stil`. Same finding as B2, one level
  // up. So all twelve are authored.
  {
    id: 'cestice',
    label: 'Discourse particles',
    screen: 'cestice',
    cefr: 'C1',
    category: 'particles',
  },
  {
    id: 'debata',
    label: 'Debate & persuasion',
    screen: 'debata',
    cefr: 'C1',
    category: 'debate',
  },
  {
    id: 'govor',
    label: 'Formal speech',
    screen: 'govor',
    cefr: 'C1',
    category: 'formal-speech',
  },
  {
    id: 'prevodjenje',
    label: 'Translation traps',
    screen: 'prevodjenje',
    cefr: 'C1',
    category: 'translation',
  },
  {
    id: 'lektura',
    label: 'Proofreading',
    screen: 'lektura',
    cefr: 'C1',
    category: 'proofreading',
  },
  {
    id: 'analizamedija',
    label: 'Media analysis',
    screen: 'analizamedija',
    cefr: 'C1',
    category: 'media-analysis',
  },
  {
    id: 'pravo',
    label: 'Legal & administrative',
    screen: 'pravo',
    cefr: 'C1',
    category: 'legal',
  },
  {
    id: 'znanost',
    label: 'Science & technology',
    screen: 'znanost',
    cefr: 'C1',
    category: 'science',
  },
  {
    id: 'umjetnost',
    label: 'Arts & culture',
    screen: 'umjetnost',
    cefr: 'C1',
    category: 'arts',
  },
  {
    id: 'regionalizmi',
    label: 'Regional varieties',
    screen: 'regionalizmi',
    cefr: 'C1',
    category: 'regional',
  },
  {
    id: 'identitet',
    label: 'Language identity',
    screen: 'identitet',
    cefr: 'C1',
    category: 'identity',
  },
  {
    id: 'dijaspora',
    label: 'Diaspora & heritage',
    screen: 'dijaspora',
    cefr: 'C1',
    category: 'diaspora',
  },

  // ── C2 (2026-08-30) ───────────────────────────────────────────────────────
  // The last block of the practice programme: the seventeen C2 lessons that
  // still taught something the app never drilled. Every category here is
  // pool-only — none is in ALL_CATEGORIES — so the adaptive picker is
  // unchanged and these are reachable through the coupling and the P3 fill.
  { id: 'norma', label: 'Norm & usage', screen: 'norma', cefr: 'C1', category: 'norm' },
  // The next four are gated C1: their lessons moved C2 → C1 in the 2026-11-12 restructure,
  // and a drill gated above its lesson can never resolve the coupling.
  {
    id: 'sklonidbaizn',
    label: 'Declension exceptions',
    screen: 'sklonidbaizn',
    cefr: 'C1',
    category: 'declension-exceptions',
  },
  {
    id: 'brojevinorma',
    label: 'Numbers in the norm',
    screen: 'brojevinorma',
    cefr: 'C1',
    category: 'number-norm',
  },
  {
    id: 'slaganjec2',
    label: 'Agreement subtleties',
    screen: 'slaganjec2',
    cefr: 'C1',
    category: 'agreement-subtleties',
  },
  {
    id: 'padezisupt',
    label: 'Case subtleties',
    screen: 'padezisupt',
    cefr: 'C1',
    category: 'case-subtleties',
  },
  {
    id: 'naciniobveze',
    label: 'Modality',
    screen: 'naciniobveze',
    cefr: 'C1',
    category: 'modality',
  },
  { id: 'ritam', label: 'Sentence rhythm', screen: 'ritam', cefr: 'C1', category: 'rhythm' },
  { id: 'ironija', label: 'Irony & subtext', screen: 'ironija', cefr: 'C1', category: 'irony' },
  { id: 'humorjezik', label: 'Wordplay', screen: 'humorjezik', cefr: 'C1', category: 'wordplay' },
  {
    id: 'knjizevni',
    label: 'Literary style',
    screen: 'knjizevni',
    cefr: 'C1',
    category: 'literary-style',
  },
  {
    id: 'staritekstovi',
    label: 'Older texts',
    screen: 'staritekstovi',
    cefr: 'C1',
    category: 'old-texts',
  },
  {
    id: 'rekonstrukcija',
    label: 'Reconstructing an argument',
    screen: 'rekonstrukcija',
    cefr: 'C1',
    category: 'reconstruction',
  },
  {
    id: 'spontano',
    label: 'Spontaneous speech',
    screen: 'spontano',
    cefr: 'C1',
    category: 'spontaneous',
  },
  {
    id: 'prevodjenjestr',
    label: 'Specialist translation',
    screen: 'prevodjenjestr',
    cefr: 'C1',
    category: 'specialist-translation',
  },
  {
    id: 'frazemi',
    label: 'Phraseology in depth',
    screen: 'frazemi',
    cefr: 'C1',
    category: 'phraseology',
  },
  {
    id: 'dijalektic2',
    label: 'The three dialects',
    screen: 'dijalektic2',
    cefr: 'C1',
    category: 'dialects-deep',
  },
  {
    id: 'jezikdrustvo',
    label: 'Language & society',
    screen: 'jezikdrustvo',
    cefr: 'C1',
    category: 'language-society',
  },

  // ── The debt block (2026-08-30) ───────────────────────────────────────────
  // The thirteen lessons the programme left uncoupled because no drill
  // existed for them at ANY level — the remainder after the per-level blocks
  // closed. Every category here is pool-only, so the adaptive picker is
  // unchanged; each is new rather than a retag, because in every case the
  // nearest existing drill was both CEFR-gated above the lesson and carrying
  // a category already routed elsewhere.
  {
    id: 'b1conjunctions',
    label: '🔗 Veznici',
    screen: 'b1conjunctions',
    cefr: 'B1',
    category: 'b1-conjunctions',
  },
  {
    id: 'b1relativekoji',
    label: '🧲 Odnosna rečenica s koji',
    screen: 'b1relativekoji',
    cefr: 'B1',
    category: 'b1-relative-koji',
  },
  {
    id: 'b1indefinites',
    label: '❓ Neodređene zamjenice',
    screen: 'b1indefinites',
    cefr: 'B1',
    category: 'b1-indefinites',
  },
  {
    id: 'b1genitivedeep',
    label: '🔑 Genitiv: čiji, čega, bez',
    screen: 'b1genitivedeep',
    cefr: 'B1',
    category: 'genitive',
  },
  {
    id: 'b1aspectimperfective',
    label: '⏳ Nesvršeni vid',
    screen: 'b1aspectimperfective',
    cefr: 'B1',
    category: 'aspect-imperfective',
  },
  {
    id: 'b1aspectperfective',
    label: '✅ Svršeni vid',
    screen: 'b1aspectperfective',
    cefr: 'B1',
    category: 'aspect-perfective',
  },
  {
    id: 'b1timeduration',
    label: '⏳ Trajanje',
    screen: 'b1timeduration',
    cefr: 'B1',
    category: 'b1-time-duration',
  },
  {
    id: 'b1positionplacement',
    label: '📍 Položaj',
    screen: 'b1positionplacement',
    cefr: 'B1',
    category: 'b1-position-placement',
  },
  {
    id: 'b1realconditions',
    label: '🔀 Stvarni uvjeti',
    screen: 'b1realconditions',
    cefr: 'B1',
    category: 'b1-real-conditions',
  },
  {
    id: 'modalninijanse',
    label: 'Modal nuance',
    screen: 'modalninijanse',
    cefr: 'B2',
    category: 'modal-nuance',
  },
  {
    id: 'dvopadezni',
    label: 'Two-case prepositions',
    screen: 'dvopadezni',
    cefr: 'B2',
    category: 'two-case-prepositions',
  },
];
