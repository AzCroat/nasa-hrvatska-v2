// src/lib/teachPractice.ts
//
// TEACH → PRACTICE COUPLING (recommender audit, 2026-08-20).
//
// The audit's systemic finding: finishing a lesson changed nothing about what
// the learner was offered next. An A1 learner could complete
// `present-tense-verbs` and the daily session would carry on serving vocabulary
// and case drills, because the session builder had no idea a lesson had
// happened. That is also WHY the A1 verb hole stayed invisible for so long —
// nothing connected "taught this" to "never practiced it".
//
// This module is the connective tissue:
//   1. A lesson finishes  → recordLessonTaught(id) queues the category it taught.
//   2. The next session   → buildSessionActivities claims a slot for that
//                           category's drill (Priority 1.5, ahead of the
//                           adaptive scheduler's guess — a concept the learner
//                           just met beats a statistical estimate).
//   3. That drill finishes → recordCategoryPractised() clears the queue entry.
//
// DESIGN NOTES
// * The map is deliberately CONSERVATIVE. A lesson only appears here when the
//   practice category is unambiguous. `adjective-agreement` and `basic-questions`
//   are omitted on purpose: no drill teaches exactly those, and a wrong pairing
//   would send the learner somewhere confusing right after a lesson — worse than
//   the current behaviour of doing nothing.
// * Entries EXPIRE (TAUGHT_TTL_DAYS). A lesson finished three weeks ago is not a
//   pending intention any more, and a stale queue would quietly outrank the
//   adaptive scheduler forever.
// * Storage is best-effort throughout: private mode / storage-disabled must
//   degrade to today's behaviour, never throw into a completion path.

import type { SkillCategory } from './adaptive';
import { CEFR_EXERCISE_POOL } from './sessionPools';
import { CATEGORY_SCREEN_MAP, CATEGORY_EASIER_SCREEN } from './categoryRoutes';
import { stampDrilled } from './drillStamps';

/**
 * Every category the pool actually uses. Derived rather than hand-listed so it
 * cannot drift: a retagged pool entry updates this automatically.
 */
const KNOWN_CATEGORIES: ReadonlySet<string> = new Set(CEFR_EXERCISE_POOL.map((e) => e.category));

const KEY = 'nh_taught_pending';
export const TAUGHT_TTL_DAYS = 14;
/** Queue cap — the coupling is a nudge, not a backlog to grind through. */
export const TAUGHT_MAX = 5;

/**
 * Lesson completion key → the category whose drill practises it.
 *
 * Two id spaces intentionally share one map:
 *   * server content lessons (functions/api/content/_data/lessons.js), whose ids
 *     reach us through AnimatedLesson;
 *   * the dedicated lesson SCREENS, which complete through completeExercise with
 *     their screenId as the key.
 * They never collide, and one map means one place to look.
 */
export const LESSON_TAUGHT_CATEGORY: Readonly<Record<string, SkillCategory>> = {
  // ── verbs: present ────────────────────────────────────────────────────────
  'present-tense-verbs': 'a1-present-tense-verbs',
  present: 'present-tense',
  'modal-verbs-a2': 'a2-modal-verbs-a2',
  // Teaches biti + personal pronouns; presentdrill carries the biti items.
  'pronouns-biti': 'a1-pronouns-biti',
  // A1 modals and reflexives are both present-tense conjugation in practice,
  // and presentdrill is the A1-reachable drill for it — the same reasoning that
  // already pairs modal-verbs-a2 with this category.
  'modals-basic': 'a1-modals-basic',
  'reflexive-verbs': 'a1-reflexive-verbs',
  // ── verbs: other tenses ───────────────────────────────────────────────────
  'past-tense': 'past-tense',
  // The A2 lesson on asking and denying in the past. `cloze` is A2, so unlike
  // the vocab route this resolves for exactly the learners it is written for.
  'past-questions-negation': 'past-tense',
  // B1 narration is past-tense production; cloze (A2) carries the items.
  'telling-a-story': 'b1-telling-story',
  // The two C1 literary tenses used to route to `cloze`, which has no aorist, imperfect
  // or pluperfect item at all (book-vs-app fix, 2026-11-13). Each now has its own drill.
  'aorist-imperfekt': 'c1-aorist-imperfect',
  pluskvamperfekt: 'c1-pluperfect',
  tenses: 'past-tense', // TensesScreen
  'future-tense': 'future-tense',
  future_tense_lesson: 'future-tense',
  // B2 #36 and #47 had been routed to the cloze drill, which contains no conditional at
  // all (B2 book comparison, 2026-11-13). Each now has its own bank.
  conditional: 'b2-conditional',
  'unreal-conditions': 'b2-unreal-conditions',
  // C2 second conditional (bio bih došao) is the same mood one step further;
  // the conditional drill is where it is practised.
  'kondicional-drugi': 'conditional',
  // ── aspect ────────────────────────────────────────────────────────────────
  // The A2 aspect lesson has its own category and drill. `aspect-imperfective` stays with the B1
  // and B2 aspect lessons, the adaptive picker and the written-mistake rotation.
  aspect: 'a2-aspect',
  'aspect-imperfective': 'aspect-imperfective',
  'aspect-perfective': 'aspect-perfective',
  'aspect-negation': 'aspect-negation',
  // C2 aspect edges: the negated imperative is the lesson's central rule and is
  // exactly what the aspect-negation drill tests.
  'motion-verbs': 'b1-motion-verbs',
  // B1 verb prefixes: a prefix is what makes a verb perfective, so aspectdrill
  // (B1) is practising exactly what the lesson taught.
  'verb-prefixes': 'b1-verb-prefixes',
  // B2 secondary imperfectives (-ivati / -avati): aspectdrill is the pair drill,
  // and making a perfective imperfective again is exactly what it tests.
  'aspect-suffixes': 'b2-aspect-suffixes',
  // C1 aspect nuance is about CHOOSING between two grammatical aspects; the
  // perfective side is the one the lesson argues for most often, and aspectdrill
  // (B1) is the pair drill a C1 learner opens without a gate.
  'aspect-nuance': 'aspect-perfective',
  // ── cases ─────────────────────────────────────────────────────────────────
  // The umbrella `cases` lesson introduces the system; nominative is where a
  // learner starts using it, and nomdrill is available from A1.
  cases: 'a1-cases',
  declension: 'genitive',
  'genitive-deep': 'genitive',
  'genitive-intro': 'a1-genitive-intro',
  'accusative-deep': 'accusative',
  'accusative-intro': 'a1-accusative-intro',
  'dative-locative': 'dative-locative',
  // The A1 locative lesson keeps the combined dative-locative category (same arrangement as
  // instrumental): the category's route is the A2 drill, and CATEGORY_EASIER_SCREEN drops an A1
  // learner to the A1 book drill, so the lesson's practice resolves at A1 and the category is
  // reached by the course gate at A1.
  'locative-intro': 'dative-locative',
  // The A2 dative lesson routes to the same category: dative and locative share
  // their singular endings, which is exactly why CATEGORY_SCREEN_MAP already
  // sends the combined category to the locative drill.
  'dative-intro': 'a1-dative-intro',
  'vocative-intro': 'vocative',
  instrumental: 'b1-instrumental',
  'instrumental-intro': 'instrumental',
  // C1 verb government — which case each verb demands. Mappable as of
  // 2026-08-28: the `rekcija` pool entry was retagged from 'dative-locative'
  // to 'verb-government' (owner decision), so the coupling now lands on
  // RekcijaDrill, which teaches exactly this, instead of the locative drill.
  'verb-government': 'verb-government',
  // ── syntax / structure ────────────────────────────────────────────────────
  'word-order-emphasis': 'word-order',
  clitics: 'clitics',
  'clitics-advanced': 'clitics',
  'complex-sentences': 'b2-complex-sentences',
  // B1 relative clauses. CATEGORY_SCREEN_MAP now routes this category, and
  // CATEGORY_EASIER_SCREEN drops it to `relpron` (B1) — the drill that teaches
  // exactly relative pronouns — so it resolves for the level it is written for.
  'relative-deep': 'b1-relative-deep',
  // B2 concession: its core is unatoč / usprkos + DATIVE, which neither the
  // subordination drill nor the relative-pronoun screen practises (B2 book
  // comparison, 2026-11-13). It has its own bank now.
  'concession-contrast': 'b2-concession-contrast',
  // C1 clause types names and builds every subordinate clause Croatian uses —
  // the `subordination` screen is that inventory as a drill.
  'clause-types': 'subordination',
  'passive-voice': 'b2-passive-voice',
  // C1 passive CHOICES: participial vs se-passive vs impersonal. The passive
  // drill is where those alternatives are contrasted.
  'passive-choices': 'passive',
  // The B2 participial-adjective lesson builds the passive participle, which is
  // the ingredient the passive drill is made of.
  'participial-adjectives': 'b2-participial-adjectives',
  'verbal-nouns': 'nominalization',
  // C1 condensation IS nominalization applied: compressing a clause into a
  // phrase is exactly what the nominalization drill asks for.
  condensation: 'nominalization',
  // ── vocabulary / other ────────────────────────────────────────────────────
  // The A1 gender lesson. `genderdrill` is A1 and drills exactly what the lesson
  // teaches (sort by gender, make it plural, adjective agreement) — the pool has
  // said so in a comment for a long time, but the coupling could not express it
  // while the drill shared the 'vocab-a2' tag, which routes to `znam` (A2). The
  // drill now carries its own pool-only category (owner decision, 2026-08-28).
  //
  // The completion key is 'gender', not 'genderdrill' — categoryForScreen's
  // documented "the key IS a category" fallback is what makes the clear path
  // work, and it only works because the category is now named in the pool.
  gender: 'gender',
  // A1 plural formation. `pluraldrill` is A1 and was authored FOR this lesson
  // (practice programme wave 1) — the lesson had no drill anywhere before it.
  'plural-nouns': 'a1-plural-nouns',
  negation: 'a1-negation',
  'adjectives-basic': 'a1-adjectives-basic',
  demonstratives: 'a1-demonstratives',
  'imati-nemati': 'a1-imati-nemati',
  'imperative-basic': 'a1-imperative-basic',
  possessives: 'possessives',
  // A1 tranche 3 (2026-08-29). `basic-questions` is one of the two lessons this
  // file has named for months as unmapped "because no drill teaches exactly
  // those" — that was true until the drill was written. `greetings-farewells`
  // looks like the topical block and is not: which greeting you use is decided
  // by the hour and by the relationship, which is a rule a drill can test.
  'basic-questions': 'a1-basic-questions',
  'prepositions-place': 'a1-prepositions-place',
  'time-calendar': 'a1-time-calendar',
  'greetings-farewells': 'a1-greetings-farewells',
  // A2 tranche 1 (2026-08-29). `object-pronouns` is the entry CLAUDE.md singled
  // out as unmappable because the only clitic drill was B2; the A2 drill is
  // wired as the easier route for the same category, so the mapping is now
  // honest at the level the lesson is written for.
  svoj: 'a2-svoj',
  'object-pronouns': 'clitics',
  'plural-cases': 'a2-plural-cases',
  quantity: 'a1-quantity',
  'comparatives-a2': 'b1-comparatives-a2',
  // B1 tranche 1 (2026-08-29). `reported-speech` is the entry this file recorded
  // as the notable one — the pool HAS a reported-speech drill, but it is B2 and
  // the easier route for its category was taken by `relpron`, so mapping it
  // would have sent a B1 learner to relative pronouns. Each of these now has its
  // own category and its own B1 drill, so nothing is shared or displaced.
  'infinitive-vs-da': 'b1-infinitive-vs-da',
  'reported-speech': 'b1-reported-speech',
  impersonal: 'a2-impersonal',
  'time-clauses': 'b1-time-clauses',
  'cause-purpose': 'b1-cause-purpose',
  // C2 tranche 1 (2026-08-29). `precizno-nijansiranje` is the entry this file
  // recorded as the near miss worth writing down: the `preciznost` drill IS
  // precision of expression, but its pool entry was tagged `idioms`, so the
  // mapping would have delivered the idiom drill instead of the one whose name
  // matched. Retagging was called its own decision; this is that decision, and
  // seven more of exactly the same shape.
  // B2 tranche 1 (2026-08-29). `degrees-intensity` deliberately does NOT map to
  // `stupnjevanje` despite the close names: that drill builds comparatives,
  // which the A2 `comparatives-a2` lesson already owns via `komparacija`. This
  // lesson is about GRADING — sve + comparative, the intensifier register, and
  // pre- meaning "too" — so pairing the two would be the wrong-drill mistake.
  // C1 tranche 1 (2026-08-29). `comparison-advanced` deliberately does NOT map
  // to `stupnjevanje`, which is reachable from C1: two of that drill's three
  // modes build comparatives, which the A2 lesson already owns, while this
  // lesson is about the CONSTRUCTIONS (kao vs poput, za razliku od) and the case
  // each governs. `diminutives-augmentatives` likewise does not map to the B1
  // `diminutives` screen, which has no augmentative content while half the
  // lesson is augmentatives — one side covered, both sides claimed.
  // A1 topical block (2026-08-29). These six were the longest-standing entries
  // in every DELIBERATELY_UNMAPPED list, and the reason was sound: the only
  // partner available was a topic-blind vocabulary game. They leave the list the
  // only honest way — a drill written for each lesson's actual subject.
  'family-people': 'a1-family-people',
  'countries-languages': 'a1-countries-languages',
  'food-drink': 'a1-food-drink',
  'directions-town': 'a1-directions-town',
  'weather-seasons': 'a1-weather-seasons',
  'declension-review': 'a2-declension-review',
  'relational-adjectives': 'a2-relational-adjectives',
  'possessive-adjectives-cases': 'a2-possessive-adjectives-cases',
  'official-forms': 'a2-official-forms',
  'accusative-adjectives': 'a2-accusative-adjectives',
  'clitic-order': 'a2-clitic-order',
  'verbs-nuti': 'a2-verbs-nuti',
  'weekend-plans': 'a2-weekend-plans',
  'grocery-shopping': 'a2-grocery-shopping',
  'visiting-customs': 'a2-visiting-customs',
  'locative-adjectives': 'a2-locative-adjectives',
  'quality-of-life': 'a2-quality-of-life',
  'problems-at-work': 'a2-problems-at-work',
  'informal-email': 'a2-informal-email',
  'aspect-pairs': 'a2-aspect-pairs',
  'aspect-in-past': 'a2-aspect-in-past',
  'conditional-forms': 'a2-conditional-forms',
  'conditional-wishes': 'a2-conditional-wishes',
  'conditional-if': 'a2-conditional-if',
  'imperative-review': 'a2-imperative-review',
  'vocative-review': 'a2-vocative-review',
  volunteering: 'a2-volunteering',
  'agreeing-disagreeing': 'a2-agreeing-disagreeing',
  'dative-adjectives': 'a2-dative-adjectives',
  'possessive-dative': 'a2-possessive-dative',
  'verbs-with-dative-a2': 'a2-verbs-with-dative-a2',
  'impersonal-feelings': 'a2-impersonal-feelings',
  'car-and-traffic': 'a2-car-and-traffic',
  'public-transport': 'a2-public-transport',
  'phone-calls-a2': 'a2-phone-calls-a2',
  'superlatives-irregular': 'b1-superlatives-irregular',
  'comparative-adverbs': 'b1-comparative-adverbs',
  'character-traits': 'b1-character-traits',
  'appearance-compliments': 'b1-appearance-compliments',
  'future-ii': 'b1-future-ii',
  'instrumental-adjectives': 'b1-instrumental-adjectives',
  'verbs-with-instrumental': 'b1-verbs-with-instrumental',
  'job-application': 'b1-job-application',
  'satisfaction-disappointment': 'b1-satisfaction-disappointment',
  'genitive-adjectives': 'b1-genitive-adjectives',
  'genitive-plural-special': 'b1-genitive-plural-special',
  'time-genitive': 'b1-time-genitive',
  'verbs-with-genitive': 'b1-verbs-with-genitive',
  'nouns-en-et': 'b1-nouns-en-et',
  'verbs-peci-sti': 'b1-verbs-peci-sti',
  'names-and-meanings': 'b1-names-and-meanings',
  'love-and-marriage': 'b1-love-and-marriage',
  'foreign-nouns-declension': 'b1-foreign-nouns-declension',
  'verbs-vati-jem': 'b1-verbs-vati-jem',
  'croats-abroad': 'b1-croats-abroad',
  'noun-peculiarities-a': 'b2-noun-peculiarities-a',
  'present-ati-tricky': 'b2-present-ati-tricky',
  'false-friends': 'b2-false-friends',
  'literacy-and-language': 'b2-literacy-and-language',
  'noun-peculiarities-e': 'b2-noun-peculiarities-e',
  'present-ivati-nuti': 'b2-present-ivati-nuti',
  'internet-society': 'b2-internet-society',
  internationalisms: 'b2-internationalisms',
  'human-rights': 'b2-human-rights',
  'relative-pronouns-cases': 'b2-relative-pronouns-cases',
  'predicate-instrumental': 'b2-predicate-instrumental',
  'comparative-idioms': 'b2-comparative-idioms',
  'reading-culture': 'b2-reading-culture',
  'indefinite-pronouns-cases': 'b2-indefinite-pronouns-cases',
  'body-part-nouns': 'b2-body-part-nouns',
  colloquialisms: 'b2-colloquialisms',
  'health-prevention': 'b2-health-prevention',
  'agreement-special-nouns': 'b2-agreement-special-nouns',
  'quantity-agreement': 'b2-quantity-agreement',
  'family-changes': 'b2-family-changes',
  'reflexive-sebe': 'b2-reflexive-sebe',
  'verbal-nouns-intro': 'b2-verbal-nouns-intro',
  'higher-education': 'b2-higher-education',
  'iterative-conditional': 'b2-iterative-conditional',
  'word-formation-agents': 'b2-word-formation-agents',
  'perfective-present': 'b2-perfective-present',
  'coordinate-clauses': 'b2-coordinate-clauses',
  'consumerism-advertising': 'b2-consumerism-advertising',
  'dependent-clauses-b2': 'b2-dependent-clauses-b2',
  'film-and-music': 'b2-film-and-music',
  'genitive-of-negation': 'b2-genitive-of-negation',
  'climate-environment': 'b2-climate-environment',
  'reported-speech-b2': 'b2-reported-speech-b2',
  interjections: 'b2-interjections',
  'travel-and-sport': 'b2-travel-and-sport',
  'i-nouns-mati-kci': 'c1-i-nouns-mati-kci',
  'accusative-measure-manner': 'c1-accusative-measure-manner',
  'coordinate-conclusive-clauses': 'c1-coordinate-conclusive-clauses',
  abbreviations: 'c1-abbreviations',
  'collective-nouns': 'c1-collective-nouns',
  'temporal-accusative': 'c1-temporal-accusative',
  'adversative-clauses': 'c1-adversative-clauses',
  'comma-basics': 'c1-comma-basics',
  'collective-plural': 'c1-collective-plural',
  'temporal-locative-idioms': 'c1-temporal-locative-idioms',
  'disjunctive-gradational-clauses': 'c1-disjunctive-gradational-clauses',
  'irregular-nouns-doba-dio': 'c1-irregular-nouns-doba-dio',
  'rare-genitive-prepositions': 'c1-rare-genitive-prepositions',
  'comma-dependent-clauses': 'c1-comma-dependent-clauses',
  'emphatic-genitive-stalo': 'c1-emphatic-genitive-stalo',
  'multi-subject-agreement': 'c1-multi-subject-agreement',
  'cause-consequence-clauses': 'c1-cause-consequence-clauses',
  ethnonyms: 'c1-ethnonyms',
  'objective-genitive': 'c1-objective-genitive',
  'capitals-names-geography': 'c1-capitals-names-geography',
  'hypocoristics-dvojica': 'c1-hypocoristics-dvojica',
  'ethical-dative': 'c1-ethical-dative',
  'capitals-institutions': 'c1-capitals-institutions',
  'indefinite-adjectives': 'c1-indefinite-adjectives',
  'exclamatory-dative': 'c1-exclamatory-dative',
  depersonalization: 'c1-depersonalization',
  'prefixed-verbs': 'c1-prefixed-verbs',
  'comparative-clauses': 'c1-comparative-clauses',
  'direct-speech-spelling': 'c1-direct-speech-spelling',
  'text-connectors': 'c1-text-connectors',
  'sounds-palatals': 'a1-sounds-palatals',
  'biti-questions-negation': 'a1-biti-questions-negation',
  'plural-irregular': 'a1-plural-irregular',
  'jobs-professions': 'a1-jobs-professions',
  nationalities: 'a1-nationalities',
  'numbers-11-1000': 'a1-numbers-11-1000',
  'zvati-se': 'a1-zvati-se',
  'masculine-plural-ovi': 'a1-masculine-plural-ovi',
  sibilarization: 'a1-sibilarization',
  'fleeting-a': 'a1-fleeting-a',
  colours: 'a1-colours',
  'possessive-adjectives': 'a1-possessive-adjectives',
  'verbs-ati-irati': 'a1-verbs-ati-irati',
  'accusative-animate': 'a1-accusative-animate',
  'at-the-hotel': 'a1-at-the-hotel',
  'trebati-need': 'a1-trebati-need',
  'smjeti-permission': 'a1-smjeti-permission',
  'money-exchange': 'a1-money-exchange',
  'ici-going': 'a1-ici-going',
  'u-na-motion': 'a1-u-na-motion',
  'za-accusative': 'a1-za-accusative',
  'accusative-pronouns': 'a1-accusative-pronouns',
  'travel-agency': 'a1-travel-agency',
  'jesti-piti': 'a1-jesti-piti',
  'at-the-restaurant': 'a1-at-the-restaurant',
  'verbs-iti-jeti': 'a1-verbs-iti-jeti',
  'locative-pronouns': 'a1-locative-pronouns',
  'verbs-ovati': 'a1-verbs-ovati',
  months: 'a1-months',
  'flat-rooms': 'a1-flat-rooms',
  'phone-call': 'a1-phone-call',
  'past-irregular': 'a1-past-irregular',
  'past-story': 'a1-past-story',
  'future-plans': 'a1-future-plans',
  'dative-prepositions': 'a1-dative-prepositions',
  'giving-and-sending': 'a1-giving-and-sending',
  'verbs-with-dative': 'a1-verbs-with-dative',
  'postcards-wishes': 'a1-postcards-wishes',
  'daily-routine': 'a1-daily-routine',
  'reflexive-past-future': 'a1-reflexive-past-future',
  'school-education': 'a1-school-education',
  'instrumental-means': 'a1-instrumental-means',
  'instrumental-place': 'a1-instrumental-place',
  'instrumental-pronouns': 'a1-instrumental-pronouns',
  'genitive-partitive': 'a1-genitive-partitive',
  'nemati-genitive': 'a1-nemati-genitive',
  'genitive-prepositions': 'a1-genitive-prepositions',
  'genitive-pronouns': 'a1-genitive-pronouns',
  'numbers-genitive': 'a1-numbers-genitive',
  'dates-years': 'a1-dates-years',
  boljeti: 'a1-boljeti',
  'i-nouns-intro': 'a1-i-nouns-intro',
  'pluralia-tantum': 'a1-pluralia-tantum',
  'sports-free-time': 'a1-sports-free-time',
  'abstract-ost': 'a1-abstract-ost',
  feelings: 'a1-feelings',
  'imperative-negative': 'a1-imperative-negative',
  'infinitive-ci': 'a1-infinitive-ci',
  'formal-address': 'a1-formal-address',
  'travel-croatia': 'a1-travel-croatia',
  'likes-preferences': 'a1-likes-preferences',
  // A2 topical block (2026-08-29), the last ten topical lessons at A2. Five of
  // them had a same-named screen already in the pool and none of those five
  // could have served: `clothes`, `bodydesc`, `professions`, `countries` and
  // `lifeevents` are reference/browse entries with no completion, so a mapping
  // to one would resolve and then never clear.
  'house-home': 'a2-house-home',
  'body-health': 'a1-body-health',
  'clothes-appearance': 'a1-clothes-appearance',
  'describing-people': 'a2-describing-people',
  'work-jobs': 'a2-work-jobs',
  'school-studies': 'a2-school-studies',
  'hobbies-free-time': 'a2-hobbies-free-time',
  'travel-transport': 'a2-travel-transport',
  'plans-invitations': 'a2-plans-invitations',
  'celebrations-holidays': 'a2-celebrations-holidays',
  // B1 topical block (2026-08-30). The last ten topical lessons at B1; the
  // three B1 lessons still unmapped after this are grammar (time-duration,
  // position-placement, real-conditions), none of which has a drill anywhere.
  'opinions-agreeing': 'b1-opinions-agreeing',
  'feelings-inner-life': 'b1-feelings-inner-life',
  'complaints-problems': 'b1-complaints-problems',
  bureaucracy: 'b1-bureaucracy',
  'renting-flat': 'b1-renting-flat',
  'job-interview': 'b1-job-interview',
  'media-news': 'b1-media-news',
  'technology-internet': 'b1-technology-internet',
  'environment-nature': 'b1-environment-nature',
  'food-cooking': 'b1-food-cooking',
  // B2 functional block (2026-08-30): the level's second half. The three B2
  // lessons still unmapped after this are grammar (wishes-regrets,
  // modal-nuance, prepositions-advanced).
  'argument-structure': 'b2-argument-structure',
  'hedging-precision': 'hedging',
  'abstract-topics': 'abstract',
  'writing-registers': 'registers',
  presentations: 'presenting',
  'meetings-negotiation': 'b2-meetings-negotiation',
  'business-economy': 'b2-business-economy',
  'politics-society': 'b2-politics-society',
  'small-talk-fluency': 'b2-small-talk-fluency',
  'humour-irony': 'humour',
  'language-history': 'language-history',
  'literature-canon': 'b2-literature-canon',
  // C1 functional block (2026-08-30). `discourse-particles` is the notable one:
  // it was uncoupled because the `discourse` drill covers CONNECTORS while the
  // lesson teaches ATTITUDE particles, which is a real distinction and not a
  // wiring oversight. It now has a drill written for it.
  'discourse-particles': 'particles',
  'debate-persuasion': 'debate',
  'formal-speech': 'formal-speech',
  'translation-pitfalls': 'translation',
  'proofreading-editing': 'proofreading',
  'media-analysis': 'media-analysis',
  'law-administration': 'legal',
  'science-technology': 'science',
  'arts-culture': 'arts',
  'regional-varieties': 'regional',
  'language-identity': 'identity',
  'diaspora-identity': 'diaspora',
  'norma-i-uzus': 'norm',
  'sklonidba-iznimke': 'declension-exceptions',
  'brojevi-norma': 'number-norm',
  'slaganje-suptilnosti': 'agreement-subtleties',
  'padezne-suptilnosti': 'case-subtleties',
  'ritam-recenice': 'rhythm',
  'ironija-podtekst': 'irony',
  'humor-jezicni': 'wordplay',
  'knjizevni-stil': 'literary-style',
  'stari-tekstovi': 'old-texts',
  'rekonstrukcija-argumenta': 'reconstruction',
  'spontani-govor': 'spontaneous',
  'jezik-i-drustvo': 'language-society',
  'vi-vs-ti': 'a2-vi-vs-ti',
  'prepositions-action': 'a2-prepositions-action',
  'adjective-agreement': 'a2-adjective-agreement',
  adverbs: 'a2-adverbs',
  conjunctions: 'b1-conjunctions',
  'relative-koji': 'b1-relative-koji',
  indefinites: 'b1-indefinites',
  'time-duration': 'b1-time-duration',
  'position-placement': 'b1-position-placement',
  'real-conditions': 'b1-real-conditions',
  'wishes-regrets': 'b2-wishes-regrets',
  'modal-nuance': 'modal-nuance',
  'prepositions-advanced': 'two-case-prepositions',
  // The last uncoupled lesson (2026-08-30). AlphabetScreen's quiz IS what this
  // lesson teaches; it was blocked on the clearing path, not on content.
  alphabet: 'alphabet',
  collocations: 'collocations',
  'accent-prosody': 'prosody',
  'comparison-advanced': 'advanced-comparison',
  'tvorba-rijeci': 'word-formation',
  'diminutives-augmentatives': 'diminutives',
  'summarising-paraphrase': 'summarising',
  'i-declension': 'i-declension',
  'verbal-adverbs': 'b2-verbal-adverbs',
  'negation-advanced': 'b2-negation-advanced',
  'aspect-with-verbs': 'b2-aspect-with-verbs',
  'degrees-intensity': 'b2-degrees-intensity',
  'pravopis-dvojbe': 'orthography',
  'publicisticki-stil': 'journalistic-style',
  'stilske-figure': 'figures-of-speech',
  'precizno-nijansiranje': 'precision',
  'numbers-time': 'numerals',
  'numbers-nouns': 'b1-numbers-nouns',
  // C1 collective numerals: its own drill (2026-11-13). `numerals` routes to the clock
  // drill, which practises nothing this lesson teaches.
  'collective-numbers': 'c1-collective-numbers',
  'shopping-prices': 'numerals',
  'ordinals-dates': 'numerals',
  'idioms-register': 'idioms',
  // C2 colloquial register. RegisterDrill is literally standard-vs-colloquial,
  // and 'register' is not in ALL_CATEGORIES, so routing it (CATEGORY_SCREEN_MAP)
  // touches the coupling and nothing the adaptive picker does.
  // B2 formal correspondence is written production; CATEGORY_SCREEN_MAP.writing
  // routes to the guided-writing teaching screen.
  'formal-email': 'writing',
  // C1 academic writing is written production against a rubric; guided writing
  // is the teaching screen for it.
  'academic-writing': 'writing',
  // C2 synthesis across sources is written production against a structure;
  // guided writing is the teaching screen for it.
  'sinteza-izvora': 'writing',
  // NOTHING IS DELIBERATELY UNMAPPED ANY MORE. This map went TOTAL over the
  // curriculum on 2026-08-30 — all 180 lessons, 30 at every level.
  //
  // Do not restate that as a list here. A hand-maintained census went stale
  // repeatedly while the practice programme shipped, and once made a merged
  // tranche report the wrong coverage figure, because a list of judgements is
  // not a count of lessons. `practiceProgrammeDrills.test.ts` derives the count
  // per level and NAMES any uncoupled id in its failure message, so the
  // authoritative answer is one test run away and cannot drift from this map.
  //
  // A NEW LESSON MUST ARRIVE WITH ITS COUPLING. The per-level curriculum tests
  // assert their level is fully coupled, so adding a lesson without an entry
  // here fails immediately — which is the intended prompt to decide what
  // practises it, not an obstacle to route around.
  //
  //   The last one in was A1 `alphabet`, and it is worth knowing why it took
  //   two changes rather than one. AlphabetScreen's quiz was always exactly
  //   what the lesson teaches; it never called `recordScreenPractised`, AND its
  //   pool entry was tagged `vocab-a2`, which routes to `znam` at A2. Adding a
  //   route alone would have queued a category an A1 learner cannot open — the
  //   `gender → vocab-a2` trap. Reachability, clearing and the pool tag are
  //   three separate paths, and this lesson needed two of them fixed.
  //
  // Everything that ever sat on the old unmapped list is resolved, and every one came
  // off it the same honest way — by making the drill it names actually teach
  // it, never by loosening the pairing. The distinction the whole programme
  // turned on is that "no honest pairing exists" and "no drill exists yet"
  // look identical from inside a list of ids, and only the first is a
  // judgement:
  //   `verb-government` (2026-08-28) — retagged the `rekcija` pool entry.
  //   `object-pronouns` (2026-08-29) — clitics had a drill, B2-gated; `objekt`
  //     gives the category an A2-reachable easier route.
  //   `reported-speech` (2026-08-29) — recorded here by name as "wrong drill,
  //     so no drill": `neizravni` is B2 and `subordination`'s easier route was
  //     already taken. Fixed with its own category and its own bank.
  //   `precizno-nijansiranje` (2026-08-29) — retagged `preciznost` off
  //     `idioms`, which had been routing it to the idiom drill.
  //   `padezne-suptilnosti` (2026-08-30) — left unmapped because no case drill
  //     practised "case meaning where nothing governs anything". True of every
  //     case drill the app HAD; `padezisupt` was authored for exactly it.
  //   The DEBT BLOCK (2026-08-30) — the last thirteen, 7 A2 / 3 B1 / 3 B2.
  //     Two are worth remembering because of HOW they were blocked, not that
  //     they were: `vi-vs-ti` looked served by `tivicompare`, which is at the
  //     same level and named for the lesson but is `reference: true` — no
  //     graded finish, so it could never clear; and `modal-nuance` was blocked
  //     by `naciniobveze`, the C2 drill authored one block earlier. Closing a
  //     level can create the collision that blocks a lower one.
  //
  // `idioms-register` is mapped but is the one live DEAD END: `idioms` routes
  // to IdiomsScreen, a reference list with no completion. It needs a C1 idiom
  // drill (`frazeologija` is C2), not a remapping.
};

interface TaughtEntry {
  /** category */
  c: SkillCategory;
  /** epoch ms when the lesson was completed */
  at: number;
}

function read(): TaughtEntry[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (e): e is TaughtEntry =>
        !!e &&
        typeof (e as TaughtEntry).c === 'string' &&
        typeof (e as TaughtEntry).at === 'number',
    );
  } catch {
    return [];
  }
}

function write(entries: TaughtEntry[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(entries.slice(-TAUGHT_MAX)));
  } catch {
    /* storage unavailable — coupling degrades to today's behaviour */
  }
}

function fresh(entries: TaughtEntry[], now: number): TaughtEntry[] {
  const cutoff = now - TAUGHT_TTL_DAYS * 86400000;
  return entries.filter((e) => e.at >= cutoff);
}

/**
 * A lesson was completed. Queues the category it taught, if we know one.
 * Idempotent per category: re-reading a lesson refreshes its timestamp rather
 * than stacking duplicates.
 */
export function recordLessonTaught(lessonKey: string, now = Date.now()): void {
  const category = LESSON_TAUGHT_CATEGORY[lessonKey];
  if (!category) return; // unmapped lesson — no coupling, no harm
  const entries = fresh(read(), now).filter((e) => e.c !== category);
  entries.push({ c: category, at: now });
  write(entries);
}

/** A drill in this category was completed — the coupling is satisfied. */
export function recordCategoryPractised(category: SkillCategory, now = Date.now()): void {
  const entries = fresh(read(), now);
  const next = entries.filter((e) => e.c !== category);
  if (next.length !== entries.length) write(next);
}

/**
 * Every category whose coupling drill IS this screen, according to the app's
 * own routing. Both maps count: `CATEGORY_EASIER_SCREEN` is where the learner
 * is actually sent when the main drill is CEFR-locked, so a coupling satisfied
 * via the easier route must clear too.
 */
function categoriesRoutedTo(screenKey: string): SkillCategory[] {
  const out = new Set<SkillCategory>();
  for (const map of [CATEGORY_SCREEN_MAP, CATEGORY_EASIER_SCREEN]) {
    for (const [category, screen] of Object.entries(map)) {
      if (screen === screenKey) out.add(category as SkillCategory);
    }
  }
  return [...out];
}

/**
 * A screen was completed — discharge every coupling it satisfies.
 *
 * WHY THIS IS ROUTE-BASED AND NOT TAG-BASED (2026-08-28).
 *
 * The obvious implementation — clear the pool tag of the screen just finished —
 * was the implementation, and it silently failed for 18 of 62 mappings. A pool
 * entry carries ONE category, but several categories legitimately route to the
 * same screen: `cloze` is the drill for both 'past-tense' and 'conditional'
 * while being tagged 'vocab-a2'; `aspectdrill` serves all three aspect
 * categories under one tag; `writing_guided` has no pool entry at all, so no
 * retag could ever have fixed it. In every one of those cases the coupling
 * resolved perfectly, sent the learner to the right drill, and then never
 * cleared — so the entry sat for its full 14-day TTL and re-claimed a session
 * slot every single day, serving the same drill over and over.
 *
 * The queue is a list of INTENTIONS ("taught this, not yet practiced"), and the
 * coupling's own definition of practising X is "do the drill CATEGORY_SCREEN_MAP
 * points at for X". So if the app's own router says the drill for X is screen S
 * and the learner finished S, the intention is discharged by construction. This
 * claims nothing about content or accuracy — it reads the app's routing table,
 * not the learner's performance — so it stays on the right side of the
 * never-state-what-you-did-not-measure rule.
 *
 * The pool tag is still honoured, because a screen can be reached without the
 * coupling having sent you there, and finishing a genitive drill should clear a
 * pending genitive intention whichever way you arrived.
 *
 * ONE DELIBERATE OVER-CLEAR: when two queued categories route to the SAME
 * screen (past-tense and conditional both → cloze), finishing it clears both.
 * That is correct rather than sloppy — the app has no other drill to offer
 * either of them, so keeping one queued would serve that same screen again
 * tomorrow for a category whose only drill the learner just did. The
 * alternative is a loop.
 *
 * This function touches ONLY the coupling queue. The adaptive store and the
 * mastery ledger keep recording the pool tag, which remains the honest
 * statement about what content was practised.
 */
export function recordScreenPractised(screenKey: string, now = Date.now()): void {
  const satisfied = new Set<SkillCategory>(categoriesRoutedTo(screenKey));
  const tag = categoryForScreen(screenKey);
  if (tag) satisfied.add(tag);
  if (satisfied.size === 0) return;
  // A drill finished at the pass mark counts (2026-11-19) — see lib/drillStamps.
  stampDrilled(satisfied);

  const entries = fresh(read(), now);
  const next = entries.filter((e) => !satisfied.has(e.c));
  if (next.length !== entries.length) write(next);
}

/**
 * Categories taught but not yet practised, oldest first — the order the session
 * builder should honour so nothing waits behind a newer lesson.
 */
/**
 * How many whole days ago the lesson that queued `category` was finished, or
 * null when nothing is queued for it.
 *
 * WHY THIS EXISTS. The queue entry carries `at`, and `pendingTaughtCategories`
 * drops it — so the reason line said "You just finished a lesson on X" for an
 * entry that can legitimately be up to TAUGHT_TTL_DAYS old. The entry exists
 * PRECISELY BECAUSE the learner has not practised it yet, so any gap in usage
 * makes it stale: a learner who returns after a week is told they just finished
 * a lesson they finished last Tuesday. The app held the age all along.
 */
export function taughtAgeDays(category: SkillCategory, now = Date.now()): number | null {
  const entry = fresh(read(), now).find((e) => e.c === category);
  if (!entry) return null;
  return Math.floor((now - entry.at) / 86400000);
}

export function pendingTaughtCategories(now = Date.now()): SkillCategory[] {
  return fresh(read(), now)
    .sort((a, b) => a.at - b.at)
    .map((e) => e.c);
}

/**
 * The category a finished exercise practised, from its completion key.
 *
 * Two shapes reach us, because completion keys were never standardised:
 *   * some drills key on the category itself (NominativeDrill → 'nominative',
 *     PresentTenseDrill → 'present-tense');
 *   * others key on their screen id (e.g. 'locdrill'), which the pool maps.
 * Checking the pool first and falling back to "the key IS a category" covers
 * both without forcing a rename of every drill's completion key.
 */
export function categoryForScreen(key: string): SkillCategory | undefined {
  const entry = CEFR_EXERCISE_POOL.find((e) => e.screen === key || e.id === key);
  if (entry) return entry.category;
  return KNOWN_CATEGORIES.has(key) ? (key as SkillCategory) : undefined;
}

/** Test/diagnostic helper — clears the queue. */
export function clearTaughtQueue(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* no-op */
  }
}
